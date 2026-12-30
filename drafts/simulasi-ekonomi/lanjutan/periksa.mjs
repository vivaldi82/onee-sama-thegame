import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { jobs, baseParams as p, g, settings } from './model.mjs'

const file = name => new URL(name,import.meta.url)
const json = name => JSON.parse(readFileSync(file(name+'.json')))
const read = name => JSON.parse(gunzipSync(readFileSync(file(name+'.json.gz'))))
const train = read('penalaan')
const valid = read('validasi')
const old = json('../hasil').runs
const limits = p.sehatSebelumUji
assert.deepEqual(limits,json('../parameter').ASUMSI.sehatSebelumUji)
assert.equal(p.benih.some(s => p.benihBaru.includes(s)),false)

const sum = (a,f) => a.reduce((n,r) => n+f(r),0)
const mean = (a,f) => sum(a,f)/a.length
const ratio = (a,b) => b ? a/b : 0
const fmt = (v,n=1) => v.toFixed(n).replace('.',',')
const pct = v => fmt(100*v)+'%'
const group = (b,size,scenario='campuran') => b.filter(r => r.size===size && r.scenario===scenario)
const balanced = b => b.filter(t => p.ukuran.includes(t.size) && t.scenario==='campuran')
const trainRuns = (name,i=0) => train.find(b => b.name===name && b.i===i).runs
const id = t => [t.size,t.scenario,t.seed].join('/')
const all = b => b.flatMap(t => t.runs)

for (const [name,data,seeds] of [['penalaan',train,p.benih],['validasi',valid,p.benihBaru]]) {
  const report = json(name)
  assert.equal(report.n,all(data).length)
  assert.equal(report.rounds.flatMap(r => r.options).length,data.length)
  for (const {name:label,i,x,runs} of data) {
    const options = report.rounds.find(r => r.name===label).options[i]
    assert.deepEqual(options.x,x)
    assert.equal(options.penalty,mean(runs,t => t.penalty))
    const expected = p.ukuran.flatMap(size => {
      const scenarios = label==='validasi' ? p.skenario : label==='eventAktif' ? ['campuran','harian'] : ['campuran']
      return scenarios.map(scenario => ({size,scenario}))
    })
    if (label==='validasi') for (const size of ['timpang','kosong']) expected.push({size,scenario:'campuran'})
    assert.deepEqual(runs.map(id),expected.flatMap(s => seeds.map(seed => id({...s,seed}))))
    for (const t of runs) {
      const f = t.flow
      const end = t.weeks.at(-1)
      const base = t.weeks[p.pekanPembuka-1]
      assert.equal(end,t.start+f.work+f.quest+f.hadiah+f.event-f.pasar-f.mandiri)
      assert.equal(end,sum(Object.values(t.team),j => j.saldo))
      assert.equal(t.drift,(end-base)/base)
      assert.equal(t.share,ratio(t.payments.pasarOrang,t.payments.jumlah))
      assert.equal(t.cap,x.batas ?? p.ujiLanjutan.batas)
      assert.equal(t.fee,x.biaya ?? p.ujiLanjutan.biaya)
      assert.equal(t.wage,x.upah ?? p.ujiLanjutan.upah)
      assert.equal(t.committed,t.events.length*p.kuota*Math.floor(t.cap/p.kuota))
      assert.equal(f.event,sum(t.events,e => e[1]*Math.floor(t.cap/p.kuota)))
      assert.ok(f.event<=t.committed && t.committed<=t.events.length*t.cap)
      for (const [made,used,left,sold] of Object.values(t.goods)) {
        assert.equal(made-used,left)
        assert.ok(left>=0 && used>=0 && sold>=0 && sold<=made)
      }
      assert.equal(sum(Object.values(t.goods),a => a[3]),t.payments.pasarAkun)
      const z = t.final
      assert.equal(z.sisa,z.quest*(x.langkaQuest??p.akhir.langkaQuest)+z.menang*(x.langkaBoss??p.akhir.langkaBoss)-z.karya*(x.perKarya??p.akhir.perKarya))
      assert.ok(z.sisa>=0 && z.boss<=z.minatBoss && z.karya<=z.minatKarya && z.menang<=z.boss)
      const wages = p.upah[t.wage]
      let goods = true, failed = 0, pairs = 0
      const cash = []
      for (const job of jobs) {
        const j = t.team[job]
        cash.push(ratio(j.kas,j.energi))
        const branch = p.profesi[job].cabang.every(item => g.tahap.some(stage => t.goods[item+'/'+stage]?.[3]>0))
        goods &&= branch && ratio(j.laku,j.produksi)>=limits.lakuMin && ratio(j.tercapai,j.niat)>=limits.terpenuhiMin
        for (const [key,v] of Object.entries(j.uji)) {
          const profit = v.energi ? (v.terima-v.biaya)/v.energi : null
          assert.equal(v.neto,profit)
          pairs++
          if (profit===null || profit<=wages[g.keahlian.indexOf(key)]) failed++
        }
      }
      assert.equal(t.pairs,pairs)
      assert.equal(t.failed,failed)
      assert.equal(t.spread,Math.max(...cash)-Math.min(...cash))
      assert.deepEqual(t.checks,{
        uang: Math.abs(t.drift)<=limits.driftMaks, event:t.committed<=base*limits.porsiEventMaks,
        pasar:t.share>=limits.porsiPasarMin, barang:goods,
        setara:t.spread<=limits.selisihMaks*mean(wages,v=>v),insentif:failed===0
      })
      assert.equal(t.sehat,Object.values(t.checks).every(Boolean))
    }
  }
}
const control = trainRuns('kontrol')
for (const r of control) {
  const prior = old.find(o => id(o)===id(r) && o.wage===r.wage && o.fee===r.fee && o.cap===r.cap)
  for (const k of Object.keys(prior)) assert.deepEqual(r[k],prior[k])
}
const rate = (runs,j,num,den) => mean(runs,r => ratio(r.team[j][num],r.team[j][den]))
const floor = (runs,num,den) => Math.min(...jobs.map(j => rate(runs,j,num,den)))
const candidates = train.filter(b => b.name!=='kontrol' && !b.name.startsWith('kepekaan'))
const sorted = candidates.sort((a,b) => mean(a.runs,r=>r.penalty)-mean(b.runs,r=>r.penalty))
assert.deepEqual(sorted[0].x,p.pilihan)
const secondary = sorted.find(b => b.runs.every(r => r.checks.uang && r.checks.event) &&
  [['laku','produksi'],['tercapai','niat']].every(args => floor(b.runs,...args)>=floor(control,...args)))
assert.deepEqual(secondary.x,p.pembanding)
const [a,b,before,eventA,eventB] = valid.map(d => d.runs)
assert.deepEqual(valid.map(d=>d.x),[p.pilihan,p.pembanding,{boss:0,karya:0},
  ...[p.pilihan,p.pembanding].map(x => ({...x,batas:p.ujiLanjutan.batas}))])
const normal = [before,a,b].map(balanced)
const medium = normal.map(d => group(d,'sedang'))
const alive = d => d.filter(t => t.sehat).length
const money = d => d.filter(t => t.checks.uang).length
const drift = d => pct(mean(d,t=>t.drift))
const metric = (d,j) => [pct(rate(d,j,'laku','produksi')),pct(rate(d,j,'tercapai','niat')),fmt(mean(d,r=>r.team[j].perEnergi),2)]
const high = d => {
  const entries = d.flatMap(r => Object.entries(r.goods).filter(([k]) => k.endsWith('/L3')).map(([,v]) => v))
  return sum(entries,e=>e[3])+'/'+sum(entries,e=>e[0])
}
const wage = p.upah[p.pilihan.upah]
const spec = settings(p.pilihan)
const row = (heading,fn) => '| '+heading+' | '+normal.map(fn).join(' | ')+' |'
const results = all(valid)
const training = all(train)
const largest = (d,scenario) => pct(mean(group(d,'kecil',scenario),r=>r.richest))
const active = group(eventA,'kecil','harian')
const missing = group(a,'kosong')
const table = jobs.map(j => {
  const [oldJob,newJob,other] = medium.map(d => metric(d,j))
  return '| '+j+' | '+oldJob[0]+' → '+newJob[0]+' | '+oldJob[1]+' → '+newJob[1]+' | '+other[1]+' | '+newJob[2]+' |'
}).join('\n')
// Skenario optimistis GAME-062 untuk Beginner tanpa hadiah. Seluruh keluaran lintas laku.
function margin(x,job) {
  const cfg = settings(x)
  const s = cfg.profesi[job]
  const source = item => Object.values(cfg.profesi).find(o => o.cabang.includes(item))
  const inputs = sum(Object.entries(s.bahan),([item,n]) => n*source(item).harga[0])
  const tool = source(s.alat)
  const life = cfg.alat
  const full = life.jatahProfesi+1
  const uses = full*(life.pemakaianBaru+life.tambahanMandiri*life.jatahMandiri)
  const cost = tool.harga[0]+life.jatahProfesi*tool.jasa+full*life.jatahMandiri*life.biayaMandiri
  return (s.hasil*(s.harga[1]-(x.biaya??p.ujiLanjutan.biaya))-inputs-cost/uses)/s.energi
}
const marginA = margin(p.pilihan,'Alchemy')
const marginB = margin(p.pembanding,'Blacksmith')
assert.ok(marginA < 0 && marginB < wage[0])
const report = `# Ekonomi belum sehat | TASK-022

**Usulan Phase 2. Jangan tetapkan angka ini sebagai patokan.** Uji akhir dengan ${p.benihBaru.length} benih baru meloloskan ${alive(results)} dari ${results.length} kasus. Pada penalaan dengan ${p.benih.length} benih lain, ${alive(training)} dari ${training.length} kasus lolos. Hitungan mencakup kontrol dan uji kepekaan yang bisa berulang.

**A** memperoleh skor penalaan terbaik. **B** menjaga pasokan lebih baik, tetapi lebih banyak kelompok gagal mengalahkan upah. Saya membekukan keduanya sebelum validasi. Kolom awal mengulang model TASK-021 pada benih baru yang sama.

| Pasar seimbang, lima pekan | Awal | A | B |
|---|---:|---:|---:|
${p.ukuran.map(size=>row('Perubahan uang, '+sum(p.pasar[size],v=>v)+' pemain',d=>drift(group(d,size)))).join('\n')}
${row('Uji dalam batas uang ±'+pct(limits.driftMaks),d=>money(d)+'/'+d.length)}
${row('Selisih kas per energi, rata-rata',d=>fmt(mean(d,r=>r.spread),2))}
${row('Kelompok gagal mengalahkan upah',d=>sum(d,t=>t.failed)+'/'+sum(d,t=>t.pairs))}
${row('Unit L3 laku, 50 pemain',d=>high(group(d,'sedang')))}

Perubahan uang membandingkan akhir pekan pertama dengan akhir pekan kelima. Setiap kelompok mewakili satu profesi dan tingkat keahlian per uji. Stok yang belum laku tidak menghasilkan uang. Kelompok tanpa produksi pembanding juga gagal (GAME-062).

## Dampak pada 50 pemain

| Profesi | Laku, awal → A | Target tercapai, awal → A | Target B | Kas/energi A |
|---|---:|---:|---:|---:|
${table}

Target berarti pemain berhasil memproduksi pada tahap non-dasar yang ia pilih pertama kali. Syaratnya ${pct(limits.terpenuhiMin)} per profesi dan ${pct(limits.lakuMin)} unit laku di kedua cabang secara gabungan, dengan penjualan di setiap cabang. Dalam A, hampir semua hasil Alchemy laku, tetapi Miner dan Builder sering kekurangan pasokan. Kas mencakup jasa dan belanja kegiatan akhir, tanpa upah dan hadiah. Batas selisih kas A dan B hanya ${fmt(limits.selisihMaks*mean(wage,v=>v),2)} per energi (GAME-231).

## Angka uji dan keputusan PO

**Belum ada rentang aman.** A dan B memakai upah ${wage.join('/')} per energi dari Beginner sampai Legendary, potongan ${p.ujiLanjutan.biaya} per paket atau jasa dan batas hadiah uang ${p.pilihan.batas} per permintaan. Perbaikan mandiri berbiaya ${spec.alat.biayaMandiri}. Alat bertahan ${spec.alat.pemakaianBaru} pemakaian sebelum perbaikan. Blacksmith dan Builder memakai ${spec.profesi.Builder.energi} energi per resep.

A memakai ${spec.profesi.Blacksmith.bahan.logam} logam per resep Blacksmith. Alchemy menghasilkan ${spec.profesi.Alchemy.hasil} unit dengan ${spec.profesi.Alchemy.energi} energi. B memakai ${settings(p.pembanding).profesi.Blacksmith.bahan.logam} logam dan menghasilkan ${settings(p.pembanding).profesi.Alchemy.hasil} unit Alchemy dengan ${settings(p.pembanding).profesi.Alchemy.energi} energi. [Log putaran](LOG-PUTARAN.md) memuat harga dan rentang yang hanya lolos uji uang.

**Harga juga bermasalah.** Sekalipun semua hasil lintas laku, laba per energi Beginner setelah bahan, potongan dan pemakaian alat hanya ${fmt(marginA,2)} untuk Alchemy di A dan ${fmt(marginB,2)} untuk Blacksmith di B. Keduanya di bawah upah ${wage[0]}.

Pada ${group(a,'kecil').at(0).people} pemain dengan A, hanya memakai \`work\` menaikkan uang ${drift(group(a,'kecil','work'))}. Akun tambahan menaikkan porsi pemilik terkaya dari ${largest(a,'campuran')} menjadi ${largest(a,'ganda')}. Event harian dengan batas ${active[0].cap} menaikkan uang ${drift(active)}. Di pasar ${missing[0].people} pemain tanpa Builder, jumlah pertarungan dan Mahakarya yang selesai sama-sama ${sum(missing,r=>r.final.boss+r.final.karya)}.

**Asumsi utama.** Harga tetap, stok awal kosong, boss solo dan mutu alat seragam. Tiap pekan, ${pct(p.akhir.boss)} pemain yang memenuhi syarat berminat melawan boss dan ${pct(p.akhir.karya)} pemain Legendary berminat membuat Mahakarya. Mereka harus mampu membeli pasokan pemain lain. Perubahan uang belum membuktikan perubahan harga.

**Keputusan PO.** Tentukan cara menilai stok tak laku (GAME-062), biaya energi Mahakarya (GAME-970/379), dasar hitung transaksi (OQ-022) dan bukti akun independen (OQ-030). Belum ada dasar untuk mengubah aturan GDD atau menambah profesi. Menambah pemasok wajib akan memperberat pasar kecil yang hanya memiliki dua pemain per profesi.
`
if (process.argv.includes('--tulis')) writeFileSync(file('HASIL-PAGI.md'),report)
assert.ok(results.every(t=>!t.sehat) && training.every(t=>!t.sehat))
const log = readFileSync(file('LOG-PUTARAN.md'),'utf8')
for (const [title,scenario] of [['Campuran','campuran'],['Pemula baru','baru'],['Legendary saja','legendary'],
  ['Beginner dan Legendary','duaTingkat'],['Akun ganda','ganda'],['Hanya work','work'],['Work lebih jarang','jarang'],
  ['Event harian dengan hadiah '+active[0].cap,'harian'],['Profesi timpang','timpang'],['Tanpa Builder','kosong']]) {
  const data = scenario==='harian' ? [eventA,eventB] : [a,b]
  const counts = data.map(d => money(d.filter(r => p.ukuran.includes(r.size)
    ? r.scenario===scenario : r.size===scenario)))
  assert.ok(log.includes('| '+title+' | '+counts.join(' | ')+' |'),title)
}
const disk = readFileSync(file('HASIL-PAGI.md'),'utf8').replaceAll('\r','')
assert.equal(disk,report)
console.log('PASS',training.length+results.length,'neraca dan ambang,',control.length,'kontrol TASK-021, pilihan A/B dan seluruh HASIL-PAGI cocok.')
