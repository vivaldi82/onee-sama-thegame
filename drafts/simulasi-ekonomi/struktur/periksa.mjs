import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { jobs, baseParams as p, g, settings } from '../lanjutan/model.mjs'
import { plan, design, capacity } from './biaya.mjs'

const file = name => new URL(name,import.meta.url)
const json = name => JSON.parse(readFileSync(file(name+'.json')))
const read = name => JSON.parse(gunzipSync(readFileSync(file(name+'.json.gz'))))
const train = read('penalaan')
const valid = read('validasi')
const frozen = json('beku')
const limits = p.sehatSebelumUji
assert.deepEqual(limits,json('../parameter').ASUMSI.sehatSebelumUji)
assert.deepEqual(p.benih,json('../parameter').ASUMSI.benih)
const earlier = new Set([...p.benih,...p.benihBaru])
assert.equal(new Set(plan.benihValidasi.filter(n=>!earlier.has(n))).size,plan.benihValidasi.length)
assert.ok(frozen.length<=2)
assert.deepEqual(valid.filter(b=>b.name==='validasi').map(b=>b.x),frozen)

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

for (const [name,data,seeds] of [['penalaan',train,p.benih],['validasi',valid,plan.benihValidasi]]) {
  const report = json(name)
  assert.equal(report.n,all(data).length)
  assert.equal(report.rounds.flatMap(r => r.options).length,data.length)
  for (const {name:label,i,x,runs} of data) {
    const options = report.rounds.find(r => r.name===label).options[i]
    assert.deepEqual(options.x,x)
    assert.equal(options.penalty,mean(runs,t => t.penalty))
    const full = name==='validasi' && label!=='eventAktif'
    const expected = (label==='rotasi' ? ['kecil'] : p.ukuran).flatMap(size => {
      const scenarios = full ? p.skenario : label==='eventAktif' ? ['campuran','harian'] : ['campuran']
      return scenarios.map(scenario => ({size,scenario}))
    })
    if (full) for (const size of ['timpang','kosong']) expected.push({size,scenario:'campuran'})
    assert.deepEqual(runs.map(id),expected.flatMap(s => seeds.map(seed => id({...s,seed}))))
    const specs = label==='lama' ? p.profesi : design(x).p.profesi
    for (const t of runs) {
      assert.deepEqual(Object.keys(t.team),Object.keys(specs))
      assert.equal(t.owners,sum(p.pasar[t.size],n=>n))
      if (t.marketData) {
        assert.ok(t.marketData.minGain===null || t.marketData.minGain>0)
        assert.equal(sum(Object.values(t.team),j=>j.laku)+t.marketData.soldOpening,t.payments.pasarAkun)
      }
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
      for (const [made,used,left,sold,initial=0] of Object.values(t.goods)) {
        assert.equal(made+initial-used,left)
        assert.ok(left>=0 && used>=0 && sold>=0 && sold<=made+initial)
      }
      assert.equal(sum(Object.values(t.goods),a => a[3]),t.payments.pasarAkun)
      const z = t.final
      assert.equal(z.sisa,z.quest*(x.langkaQuest??p.akhir.langkaQuest)+z.menang*(x.langkaBoss??p.akhir.langkaBoss)-z.karya*(x.perKarya??p.akhir.perKarya))
      assert.ok(z.sisa>=0 && z.boss<=z.minatBoss && z.karya<=z.minatKarya && z.menang<=z.boss)
      const wages = p.upah[t.wage]
      let goods = true, failed = 0, pairs = 0
      const cash = []
      for (const job of Object.keys(specs)) {
        const j = t.team[job]
        cash.push(ratio(j.kas,j.energi))
        const branch = specs[job].cabang.every(item => g.tahap.some(stage => t.goods[item+'/'+stage]?.[3]>0))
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
const prior = read('../lanjutan/penalaan')
for (const [i,old] of [[0,'kontrol'],[1,'pilihan']]) {
  assert.deepEqual(trainRuns('lama',i),prior.find(b=>b.name===old && b.i===0).runs)
}
const columns = ['uang','event','pasar','barang','setara','insentif']
const passes = list => columns.map(k=>sum(list,r=>+r.checks[k])).join('/')
const main = valid.filter(b=>b.name!=='eventAktif').map(b=>balanced(b.runs))
const current = main[3]
const winner = frozen[0]
const {p:chosen,life} = design(winner)
const six = trainRuns('enam')
const five = trainRuns('pilihan')
assert.deepEqual(six.map(id),five.map(id))
assert.deepEqual(winner,train.find(b=>b.name==='pilihan').x)
const u = p.upah[winner.upah]
const cycle = life(chosen.alat.pemakaianBaru)
const metrics = (list,j) => [
  pct(mean(list,r=>ratio(r.team[j].laku,r.team[j].produksi))),
  pct(mean(list,r=>ratio(r.team[j].tercapai,r.team[j].niat))),
  fmt(mean(list,r=>r.team[j].perEnergi),2)
]

const sizes = p.ukuran
const population = size => sum(p.pasar[size],v=>v)
const scores = list => fmt(mean(list,r=>r.penalty),4)
const range = train.filter(b=>b.name==='rentang' || b.name==='pilihan')
  .filter(b=>b.runs.every(r=>r.checks.uang && r.checks.event))
const values = key => [...new Set(range.map(b=>b.x[key]))].sort((a,b)=>a-b)
assert.deepEqual(values('upah'),[winner.upah])
const countTests = b => sum(b,r=>r.pairs)
const countFail = b => sum(b,r=>r.failed)
const countOK = data => all(data).filter(t=>t.sehat).length
const mid = group(current,'sedang')
const l3 = mid.flatMap(r=>Object.entries(r.goods).filter(([k])=>k.endsWith('/L3')).map(([,v])=>v))
const high = current.flatMap(r=>jobs.flatMap(j=>Object.entries(r.team[j].uji)))
  .filter(([k])=>g.pembanding[g.keahlian.indexOf(k)]===g.tahap.indexOf('L3'))
const above = high.filter(([k,t])=>t.neto>u[g.keahlian.indexOf(k)])
const stress = valid.find(b=>b.name==='validasi').runs
const daily = valid.find(b=>b.name==='eventAktif').runs.filter(r=>r.scenario==='harian')
assert.equal(above.length,0)
assert.equal(countOK(train)+countOK(valid),0)
assert.ok(jobs.every(j=>mean(mid,r=>r.team[j].perEnergi)>=mean(mid,r=>r.team.Builder.perEnergi)))
const digits = list => list.join('/')
const dist = list => fmt(mean(list,r=>r.spread),2)
const wage = digits(u)
const report = `# Ekonomi belum lolos uji

**Pertahankan lima profesi.** Tunda penetapan upah, potongan dan hadiah. Dalam validasi, ${countOK(valid)} dari ${all(valid).length} kasus memenuhi keenam syarat. Kasus ini mencakup pembanding dan skenario buruk. Semua parameter masih usulan Phase 2.

## Hasil pada pasar seimbang

Angka menunjukkan jumlah uji yang lolos dari ${plan.benihValidasi.length} benih baru per baris. Semua model memakai benih yang sama. Awal mengulang TASK-021. A dan B mengulang TASK-022. C memakai harga berbasis biaya dan stok.

| Pemain | Model | Uang | Event | Pasar | Barang | Setara | Insentif |
|---:|:---|---:|---:|---:|---:|---:|---:|
${sizes.flatMap(size=>main.map((list,i)=>`| ${population(size)} | ${['Awal','A','B','C'][i]} | ${passes(group(list,size)).split('/').join(' | ')} |`)).join('\n')}

Uang mengukur perubahan saldo total setelah pekan pembuka. Batas hadiah event sebesar ${pct(limits.porsiEventMaks)} dari saldo setelah pekan pembuka. Jual beli barang antarorang harus mencapai ${pct(limits.porsiPasarMin)} dari seluruh transaksi uang. Barang mensyaratkan penjualan di kedua cabang, minimal ${pct(limits.lakuMin)} hasil laku dan ${pct(limits.terpenuhiMin)} target produksi tercapai di tiap profesi.

Pada ${current.length} pasar, selisih kas rata-rata per energi turun dari ${dist(main[1])} pada A menjadi ${dist(current)} pada C. Dari ${countTests(current)} kelompok profesi dan tingkat, jumlah yang gagal mengalahkan \`work\` justru naik dari ${countFail(main[1])} menjadi ${countFail(current)}. Seluruh ${high.length} kelompok L3 gagal. Pada pasar ${population('sedang')} pemain, hanya ${sum(l3,v=>v[3])} dari ${sum(l3,v=>v[0])} unit L3 laku.

## Dampak C pada ${population('sedang')} pemain

| Profesi | Hasil laku | Target tercapai | Kas per energi |
|---|---:|---:|---:|
${jobs.map(j=>`| ${j} | ${metrics(mid,j).join(' | ')} |`).join('\n')}

Builder paling tertinggal. Kas mencakup belanja boss dan Mahakarya, tanpa upah dan hadiah. Batas selisih kas C sebesar ${fmt(limits.selisihMaks*mean(u,v=>v),2)} per energi. Insentif hanya menghitung penerimaan dari hasil yang laku. Pemain tetap menanggung biaya hasil yang tersimpan.

## Angka uji dan keputusan

**Belum ada rentang aman.** C memakai upah ${wage} per energi dari Beginner hingga Legendary, potongan ${winner.biaya} per transaksi dan batas hadiah ${winner.batas} per permintaan. Untuk uang dan event saja, semua uji penalaan satu faktor lolos pada tangga upah ini, potongan ${values('biaya').join(', ')} dan batas hadiah ${values('batas').join(', ')} dengan parameter lain tetap. Saat validasi C, uang berubah antara ${pct(Math.min(...current.map(r=>r.drift)))} dan ${pct(Math.max(...current.map(r=>r.drift)))}. Batasnya ±${pct(limits.driftMaks)}.

Harga menutup bahan, keausan, potongan dan upah bila seluruh hasil resep laku. Penjual dapat menaikkan harga hingga sekitar ${pct(winner.premi)} saat stok menipis dan ada permintaan. Model menganggap stok awal kosong, tingkat pemain tetap dan alat bertahan ${cycle} pemakaian termasuk perbaikan. Minat mingguan pemain yang memenuhi syarat sebesar ${pct(p.akhir.boss)} untuk boss solo dan ${pct(p.akhir.karya)} untuk Mahakarya.

Pada uji hanya \`work\`, uang naik rata-rata ${pct(mean(stress.filter(r=>r.scenario==='work'),r=>r.drift))}. Saat event harian dengan batas ${daily[0].cap} hanya ${sum(daily,r=>+r.checks.uang)} dari ${daily.length} uji uang yang lolos. Pada ${population('kecil')} pemain, penambahan akun menaikkan bagian pemilik terkaya dari ${pct(mean(group(current,'kecil'),r=>r.richest))} menjadi ${pct(mean(group(stress,'kecil','ganda'),r=>r.richest))}.

**Tolak usulan Perakit (GAME-201) dan dua perubahan aturan untuk saat ini.** Pada ${population('kecil')} pemain, lima profesi lolos batas uang ${sum(group(five,'kecil'),r=>+r.checks.uang)} kali dari ${p.benih.length} uji penalaan, enam profesi ${sum(group(six,'kecil'),r=>+r.checks.uang)} kali. Melonggarkan masukan GAME-461 atau menghapus pemulihan jatah perbaikan GAME-179 juga memperburuk skor keseluruhan. [Log putaran](LOG-PUTARAN.md) memuat perbandingan dan rincian resep.

PO perlu menentukan perlakuan stok tak laku untuk GAME-062, energi Mahakarya (GAME-970/379), ukuran transaksi (OQ-022) dan bukti akun independen (OQ-030). Saran saya, pertahankan ukuran penjualan aktual dan ukur kebutuhan L3 pemain sebelum mengubah resep.
`

const rows = []
for (const b of valid.filter(b=>b.name!=='lama')) {
  const cases = b.name==='validasi' ? [...p.skenario,'timpang','kosong'] : ['campuran','harian']
  for (const s of cases) {
    const list = b.runs.filter(r=>sizes.includes(r.size) ? r.scenario===s : r.size===s)
    rows.push(`| ${b.name} | ${s} | ${list.length} | ${passes(list)} | ${pct(mean(list,r=>r.drift))} |`)
  }
}
const paired = sizes.map(size => {
  const f = group(five,size), s = group(six,size)
  assert.ok(mean(f,r=>r.penalty)<mean(s,r=>r.penalty))
  return `| ${population(size)} | ${scores(f)} | ${scores(s)} | ${passes(f)} | ${passes(s)} | ${metrics(s,'Perakit').slice(0,2).join(' / ')} |`
})
const log = readFileSync(file('LOG-PUTARAN.md'),'utf8').replaceAll('\r','')
for (const row of [...rows,...paired]) assert.ok(log.includes(row),row)
for (const b of train.filter(b=>b.name==='aturan')) assert.ok(mean(b.runs,r=>r.penalty)>mean(five,r=>r.penalty))
const bounds = json('kelayakan')
for (const [key,params] of Object.entries({awal:settings({}),A:settings(p.pilihan),biaya:design(plan.awal).p,kandidat:chosen})) {
  const t = params.alat
  const uses = (1+t.jatahProfesi)*(t.pemakaianBaru+t.tambahanMandiri*t.jatahMandiri)
  for (const size of sizes) assert.deepEqual(capacity(params,size,uses),bounds[key][size])
}
assert.deepEqual(valid.filter(b=>b.name==='lama').map(b=>b.x),[{boss:0,karya:0},p.pilihan,p.pembanding])
const ranked = train.filter(b=>/^(gabungan|lokal\d+|akhir\d+)$/.test(b.name))
assert.ok(ranked.every(b=>mean(b.runs,r=>r.penalty)>=mean(five,r=>r.penalty)))
assert.equal(high.filter(([,t])=>!t.energi).length,0)
assert.equal(readFileSync(file('HASIL-PAGI.md'),'utf8').replaceAll('\r','').trim(),report.trim())
console.log('PASS',all(train).length,'penalaan,',all(valid).length,'validasi. Neraca, ambang, benih, kontrol, tabel log dan HASIL-PAGI cocok.')
