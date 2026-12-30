import assert from 'node:assert/strict'
import { readFileSync,writeFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { jobs, baseParams as p, g, settings } from '../lanjutan/model.mjs'
import { plan as previous, design } from '../struktur/biaya.mjs'

const file = name => new URL(name,import.meta.url)
const json = name => JSON.parse(readFileSync(file(name+'.json')))
const read = name => JSON.parse(gunzipSync(readFileSync(file(name+'.json.gz'))))
const plan=json('parameter').ASUMSI
const train = read('penalaan')
const valid = read('validasi')
const frozen = json('beku')
const limits = p.sehatSebelumUji
assert.deepEqual(limits,json('../parameter').ASUMSI.sehatSebelumUji)
assert.deepEqual(p.benih,json('../parameter').ASUMSI.benih)
const earlier = new Set([...p.benih,...p.benihBaru,...previous.benihValidasi])
assert.equal(new Set(plan.benihValidasi.filter(n=>!earlier.has(n))).size,plan.benihValidasi.length)
assert.equal(frozen.length,2)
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
    const specs = design(x).p.profesi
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
      assert.equal(end,t.start+f.work+f.quest+f.hadiah+f.event-f.pasar-f.mandiri-(f.rumah??0))
      assert.equal(end,sum(Object.values(t.team),j => j.saldo))
      assert.equal(t.drift,(end-base)/base)
      assert.equal(t.share,ratio(t.payments.pasarOrang,t.payments.jumlah))
      assert.equal(t.cap,x.batas ?? p.ujiLanjutan.batas)
      assert.equal(t.fee,x.biaya ?? p.ujiLanjutan.biaya)
      assert.equal(t.wage,x.upah ?? p.ujiLanjutan.upah)
      assert.equal(t.committed,sum(t.events,e=>(e[2]??p.kuota)*(e[3]??Math.floor(t.cap/p.kuota))))
      assert.equal(f.event,sum(t.events,e=>e[1]*(e[3]??Math.floor(t.cap/p.kuota))))
      for (const [,n,slots=p.kuota,reward=Math.floor(t.cap/p.kuota)] of t.events) {
        assert.ok(n<=slots && slots<=p.kuota && slots*reward<=t.cap)
      }
      assert.ok(f.event<=t.committed && t.committed<=t.events.length*t.cap)
      for (const [made,used,left,sold,initial=0] of Object.values(t.goods)) {
        assert.equal(made+initial-used,left)
        assert.ok(left>=0 && used>=0 && sold>=0 && sold<=made+initial)
      }
      assert.equal(sum(Object.values(t.goods),a => a[3]),t.payments.pasarAkun)
      const z = t.final
      assert.equal(z.sisa,(t.detail?.musim??0)*(x.langkaMusim??0)+z.quest*(x.langkaQuest??p.akhir.langkaQuest)+z.menang*(x.langkaBoss??p.akhir.langkaBoss)-z.karya*(x.perKarya??p.akhir.perKarya))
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
      if (label==='C') continue
      const d=t.detail
      assert.equal(d.pesan,d.bayar+d.kembali)
      assert.equal(f.rumah,d.rumah*x.biayaRumah)
      const top=Object.entries(t.goods).filter(([k])=>k.endsWith('/L3')).map(([,v])=>v)
      assert.equal(sum(top,a=>a[1]),sum(Object.values(d.pakai),n=>n)-d.aus+d.rusak+d.gabung*x.unitGabung)
      assert.equal(sum(top,a=>a[0])-d.gabung,sum(Object.values(t.need),v=>v.produksi))
      assert.equal(sum(top,a=>a[3]),sum(Object.values(t.need),v=>v.laku))
      assert.equal(sum(Object.values(d.aktif),n=>n),sum(Object.entries(t.goods),([k,v])=>k.startsWith('spesial/')?v[1]:0))
      for (const [job,v] of Object.entries(t.need)) {
        const team=t.team[job]
        let extra=0
        for (const [tier,group] of Object.entries(v.groups)) {
          const test=team.uji[tier]
          const target=test.biaya+test.energi*wages[g.keahlian.indexOf(tier)]
          let net=test.terima
          let n=0
          for (const price of group.prices) if (net<=target) {net+=price;n++}
          assert.equal(group.extra,n)
          assert.equal(group.possible,net>target)
          extra+=n
        }
        assert.equal(v.additional,Math.max(extra,Math.ceil(limits.lakuMin*team.produksi)-team.laku))
        assert.equal(v.niat,Math.max(0,Math.ceil(limits.terpenuhiMin*team.niat)-team.tercapai))
      }
      const h=t.demandFloor
      const rows=Object.values(t.need)
      assert.equal(h.capacity,(x.pemakaianBaru+p.alat.jatahMandiri*p.alat.tambahanMandiri)*(1+p.alat.jatahProfesi))
      assert.equal(h.minimum,Math.max(sum(rows,v=>v.laku+v.additional),sum(rows,v=>v.laku)+(h.transfer??0)))
      assert.equal(h.tools+h.items,sum(rows,v=>v.laku+v.additional))
    }
  }
}
const rank=(a,b)=>b.sehat-a.sehat||a.penalty-b.penalty
const rounds=json('penalaan').rounds
const byName=name=>rounds.find(r=>r.name===name)
const best=r=>r.options.slice().sort(rank)[0]
for (const r of rounds) assert.equal(best(r).i,r.best)
function trace(prefix,start,at) {
  let win=start
  const path=rounds.filter(r=>r.name.startsWith(prefix))
  for (const r of path) {
    for (const o of r.options) assert.equal(Object.keys(o.x).filter(k=>o.x[k]!==win.x[k]).length,1)
    if(rank(best(r),win)<0) win=best(r)
    else assert.equal(r,path.at(-1))
  }
  assert.deepEqual(win.x,frozen[at])
}
trace('cari',byName('perilaku').options.find(v=>v.x.mode===plan.dasar.mode),0)
trace('usulan',best(byName('aturan')),1)
for (const o of byName('aturan').options) assert.deepEqual(o.x,{...frozen[0],aturan:o.x.aturan})
const prior=read('../struktur/validasi')
const priorTraining=read('../struktur/penalaan')
assert.ok(json('../hasil').runs.every(r=>r.sehat===false))
for (const source of [prior,priorTraining,read('../lanjutan/validasi'),read('../lanjutan/penalaan')]) assert.equal(all(source).filter(r=>r.sehat).length,0)
const old=priorTraining.filter(b=>['pilihan','enam'].includes(b.name))
assert.deepEqual(old[0].runs,trainRuns('C'))
const previousModels=prior.filter(b=>b.name!=='eventAktif').map(b=>balanced(b.runs))
const [early,A,B,C]=previousModels
const [control,D,E]=valid.filter(b=>b.name!=='eventAktif').map(b=>balanced(b.runs))
const total=data=>all(data).length
const ok=data=>all(data).filter(r=>r.sehat).length
const sizes=p.ukuran
const headcount=size=>sum(p.pasar[size],n=>n)
const columns=['uang','event','pasar','barang','setara','insentif']
const count=(list,key)=>sum(list,r=>+r.checks[key])
const passes=list=>columns.map(k=>count(list,k)).join('/')
const medium=list=>group(list,'sedang')
const high=list=>list.flatMap(r=>jobs.flatMap(j=>Object.entries(r.team[j].uji)
  .filter(([key])=>g.pembanding[g.keahlian.indexOf(key)]===g.tahap.indexOf('L3'))
  .map(([key,t])=>+(t.neto>p.upah[r.wage][g.keahlian.indexOf(key)]))))
const top=(list,i)=>sum(list,r=>sum(Object.entries(r.goods),([k,v])=>k.endsWith('/L3')?v[i]:0)-(i===0?(r.detail?.gabung??0):0))
const perWeek=(list,fn)=>sum(list,fn)/sum(list,r=>r.people*p.pekan)
const per=(list,fn)=>fmt(perWeek(list,fn),3)
const sales=list=>fmt(top(list,3)/sum(list,r=>r.people*p.pekan),3)
const goods=list=>top(list,3)+'/'+top(list,0)
const incentives=list=>sum(high(list),n=>n)+'/'+high(list).length
const score=list=>fmt(mean(list,r=>r.penalty),4)
const amount=(list,field)=>sum(list,r=>r.detail[field])
const minmax=(list,fn)=>[Math.min(...list.map(fn)),Math.max(...list.map(fn))].map(n=>fmt(n,3)).join('–')
const attr=(name,k)=>train.filter(b=>[name,name==='pilihan'?'rentang':'rentangAturan'].includes(b.name))
  .filter(b=>b.runs.every(r=>r.checks.uang&&r.checks.event))
  .map(b=>b.x[k])
const range=(name,k)=>[...new Set(attr(name,k).map(n=>k==='upah'?p.upah[n].join('/'):n))].sort((a,b)=>a-b).join(', ')
const active=valid.filter(b=>b.name==='eventAktif')
const cases=valid.filter(b=>b.name==='validasi')
const stress=(i,label)=>label==='aktif' ? active[i].runs.filter(t=>t.scenario==='harian'):
  cases[i].runs.filter(t=>sizes.includes(t.size)?t.scenario===label:t.size===label)
const labels=[...p.skenario.slice(1),'timpang','kosong','aktif']
const diff=(list,job,k)=>fmt(mean(medium(list),r=>r.team[job][k]),2)
const intentRate=(list,job)=>pct(mean(medium(list),r=>ratio(r.team[job].tercapai,r.team[job].niat)))
const sellRate=(list,job)=>pct(mean(medium(list),r=>ratio(r.team[job].laku,r.team[job].produksi)))
const counts=[early,A,B,C,control,D,E]
const incomeNeed=list=>sum(list,r=>sum(Object.values(r.need),v=>v.laku+sum(Object.values(v.groups),q=>q.extra)))
const missing=list=>sum(list,r=>sum(Object.values(r.need),v=>sum(Object.values(v.groups),q=>+!q.possible)))
const blocked=list=>sum(list,r=>+Object.values(r.need).some(v=>v.stock<v.additional))
const goals=list=>sum(list,r=>+Object.values(r.need).some(v=>v.niat>0))
const uses=r=>sum(Object.values(r.detail.pakai),v=>v)-r.detail.aus
const boss=list=>sum(list,r=>r.final.boss)+'/'+sum(list,r=>r.final.minatBoss)
const quantity=(list,job,k)=>sum(list,r=>r.need[job][k])
const small=list=>group(list,'kecil')
const e=medium(E)
const d=medium(D)
const wages=x=>p.upah[x.upah].join('/')
const fit=list=>list.some(r=>r.checks.barang && r.checks.insentif && r.checks.setara)
assert.equal(ok(train)+ok(valid),0)
assert.equal(boss(small(E)).split('/')[0],'0')
assert.ok([D,E].every(list=>list.length===blocked(list)&&!fit(list)))
assert.ok(e.every(r=>r.detail.gabung===0))
assert.equal(missing(e),0)
assert.equal(frozen[1].aturan,'boss')
assert.equal(frozen[0].aturan,'asal')
assert.deepEqual(frozen.map(x=>x.pemakaianBaru),[3,3])
assert.equal(frozen[0].batas,0)
assert.ok(frozen.every(x=>x.stock===3))
assert.ok(E.every(t=>t.wage===frozen[1].upah))
const passRow=(name,list)=>'| '+name+' | '+passes(list).split('/').join(' | ')+' | '+incentives(list)+' |'
const occupation=jobs.map(j=>'| '+j+' | '+[sellRate(E,j),intentRate(E,j),diff(E,j,'perEnergi'),quantity(e,j,'additional'),quantity(e,j,'stock')].join(' | ')+' |').join('\n')
assert.deepEqual(new Set(attr('pilihanAturan','upah')),new Set(['rendah','naikL','naikM','naikA','naikI']))
assert.equal(early.length,plan.benihValidasi.length*sizes.length)
assert.deepEqual(early.map(id),C.map(id))
assert.equal(range('pilihanAturan','biaya'),'1, 2')
const weeks=sum(e,r=>r.people*p.pekan)
const cycles=perWeek(e,r=>r.demandFloor.tools*r.demandFloor.capacity)
const lifeLimit=amount(e,'aus')/sum(e,r=>r.demandFloor.tools)
const report=`# Pertahankan lima profesi dan akses boss saat ini

**Belum ada rentang aman.** Dari TASK-021 sampai TASK-024, tak satu pun susunan lolos keenam syarat. Tunda penetapan upah, potongan dan hadiah. Semua angka di sini usulan Phase 2.

**Jangan wajibkan L3 untuk boss.** L3 adalah hasil pekerjaan lanjutan tingkat tiga. Di pasar 10 pemain, tiap profesi hanya punya satu pemain yang dapat membuatnya. Ia tidak bisa memakai buatannya sendiri. Dengan aturan sekarang, ${boss(small(D))} rencana pertarungan terlaksana. Jika GAME-933 mewajibkan L3, hasilnya ${boss(small(E))}.

**Ukur kebutuhan alat sebelum mengubah resep.** Dalam ${medium(C).length} percobaan pasar 50 pemain selama ${p.pekan} minggu, pemain di model C membuat ${top(medium(C),0)} unit L3 dan menjual ${top(medium(C),3)}. Batas stok C mengizinkan produksi sekalipun belum ada pembeli. D menambahkan pemakaian yang diizinkan GDD dan menyesuaikan produksi dengan pesanan, stok sendiri dan penjualan terakhir. Dalam validasi baru, C menjual ${goods(medium(control))} unit, D ${goods(d)} dan E ${goods(e)}. E mewajibkan L3 untuk boss. Angka sebelum garis miring menunjukkan jumlah yang laku.

## Berapa banyak L3 yang perlu dipakai?

Pada E dengan 50 pemain, rata-rata pembelian mencapai **${sales(e)} unit per pemain per minggu**. Agar pendapatan semua kelompok L3 melampaui upah, sedikitnya ${fmt(incomeNeed(e)/weeks,3)} unit perlu laku jika barang termahal laku dahulu. Untuk menutup juga kekurangan penjualan tiap profesi hanya lewat L3, hitungannya menjadi **${per(e,r=>r.demandFloor.minimum)} unit** (${minmax(e,r=>r.demandFloor.minimum/r.people/p.pekan)} antarpercobaan).

Angka itu belum cukup untuk lolos. Builder memerlukan ${quantity(e,'Builder','additional')} penjualan tambahan, sementara hanya ${quantity(e,'Builder','stock')} L3 tersisa. Menjual semuanya pun tidak memulihkan pekerjaan yang gagal atau menjamin pendapatan antarprofesi setara.

Agar stok pembeli tidak terus bertambah, pemain perlu menghabiskan ${per(e,r=>r.demandFloor.items)} bahan dan mengganti ${per(e,r=>r.demandFloor.tools)} alat per minggu. Dengan umur ${e[0].demandFloor.capacity} kali pakai termasuk perbaikan, alat perlu dipakai **${fmt(cycles,2)} kali** per pemain per minggu, sedangkan simulasi mencatat ${per(e,r=>r.detail.aus)} kali. Bahan yang habis mencapai ${per(e,uses)} unit. Pada laju itu, penggantian sesuai hitungan tadi menuntut alat rusak setelah rata-rata ${fmt(lifeLimit,2)} pemakaian. Pemain nyaris tidak sempat memperbaikinya.

## Hasil pasar seimbang

Enam kolom pertama setelah nama model menghitung keberhasilan dalam ${E.length} pasar, masing-masing ${plan.benihValidasi.length} percobaan pada ${sizes.map(headcount).join(', ')} pemain. Kolom terakhir menghitung kelompok profesi dan tingkat L3 yang mengalahkan upah.

| Model | Uang | Event | Pasar | Barang | Setara | Insentif | L3 unggul |
|---|---:|---:|---:|---:|---:|---:|---:|
${counts.map((l,i)=>passRow(['021 awal','022 A','022 B','023 C','024 C ulang','024 D','024 E'][i],l)).join('\n')}

TASK-023 menguji ulang model awal dan dua pilihan TASK-022. A menekan jumlah pelanggaran, B menjaga pasokan profesi terlemah. C memakai harga berdasarkan biaya. Tiga baris terakhir memakai angka awal pengacakan baru yang sama untuk membandingkan C, D dan E. Batas perubahan jumlah uang ±${pct(limits.driftMaks)} setelah pekan pembuka. Batas hadiah event ${pct(limits.porsiEventMaks)} dari saldo saat itu. Jual beli antarorang minimal ${pct(limits.porsiPasarMin)} dari jumlah transaksi uang.

Barang lolos jika kedua cabang laku, minimal ${pct(limits.lakuMin)} produksi terjual dan ${pct(limits.terpenuhiMin)} rencana produksi tercapai di tiap profesi. Selisih kas per energi antarprofesi maksimal ${pct(limits.selisihMaks)} upah rata-rata. Insentif lolos jika semua kelompok mengalahkan upah setelah biaya, termasuk produksi yang belum laku.

## Angka untuk diuji kembali

| Model | Upah dari Beginner sampai Legendary | Potongan per transaksi | Hadiah maksimum per permintaan |
|---|---|---:|---:|
${frozen.map((x,i)=>'| '+['D','E'][i]+' | '+wages(x)+' | '+x.biaya+' | '+x.batas+' |').join('\n')}

E mendapat skor terbaik dari kedua kandidat saat mencari angka. Hanya untuk syarat uang dan event, ${new Set(attr('pilihanAturan','upah')).size} susunan upah dari ${wages({upah:'rendah'})} sampai ${wages({upah:'naikI'})} lolos. Potongan ${range('pilihanAturan','biaya').replace(', ',' atau ')} dan hadiah ${range('pilihanAturan','batas').replace(/, ([^,]+)$/,', atau $1')} juga lolos ketika diuji terpisah. Saat validasi, uang E berubah ${pct(Math.min(...E.map(r=>r.drift)))} sampai ${pct(Math.max(...E.map(r=>r.drift)))}. Pasar mulai tanpa stok. Minat mingguan yang diasumsikan sebesar ${pct(p.akhir.boss)} untuk boss dan ${pct(p.akhir.karya)} untuk Mahakarya di antara pemain yang memenuhi syarat.

**Risiko di pasar buruk.** Saat semua hanya mengambil upah, uang E lolos ${count(stress(1,'work'),'uang')}/${stress(1,'work').length} kali. Saat event harian, anggaran hadiah E lolos ${count(stress(1,'harian'),'event')}/${stress(1,'harian').length} kali. Tanpa Builder, produksi lanjutan terputus.

**Saran untuk PO.** Pertahankan penilaian berdasarkan penjualan aktual untuk GAME-062. Tunda juga usulan wajib L3 pada Mahakarya, spesialti atau rumah. Tolak Perakit sebagai profesi keenam. Pada ${headcount('kecil')} pemain, lima profesi lolos batas uang ${count(small(old[0].runs),'uang')}/${p.benih.length} kali dan enam profesi ${count(small(old[1].runs),'uang')}/${p.benih.length} kali pada TASK-023. [Log putaran](LOG-PUTARAN.md) memuat hasil tiap profesi, asumsi dan pertanyaan terbuka.
`

const trialRow=b=>['| '+b.x.mode,b.x.aturan,goods(medium(b.runs)),amount(b.runs,'bayar')+'/'+amount(b.runs,'pesan'),amount(b.runs,'pindah'),amount(b.runs,'bekerja'),boss(b.runs),score(b.runs)+' |'].join(' | ')
const nameList=['C','D','E']
const trialTable=names=>train.filter(b=>names.includes(b.name)).map(trialRow).join('\n')
const drift=list=>pct(mean(list,r=>r.drift))
const log=`## 3. Penalaan

Semua perbandingan memakai ${p.benih.length} benih lama pada ${sizes.map(headcount).join('/')} pemain. Kolom L3 hanya untuk pasar 50 pemain dan berisi jumlah laku/produksi. Kolom lain menjumlahkan ketiga ukuran kecuali penalti, yaitu rata-rata ukuran pelanggaran TASK-022. Lebih rendah lebih baik. Pesan berarti terpenuhi/dipasang. Turun dan work menghitung pengganti saat target L3 gagal. Boss berarti terlaksana/diminati.

| Kebiasaan | Aturan | L3 | Pesan | Turun | work | Boss | Penalti |
|---|---|---:|---:|---:|---:|---:|---:|
${trialTable(['perilaku'])}

Lama memakai batas stok C dengan pemakaian yang sudah dilengkapi. Sendiri membatasi satu resep per penjual dan cabang. Pesan hanya menanggapi pesanan selain ujian. Terakhir memulai satu resep lalu membatasi stok sesuai unit terjual selama tujuh hari. Campur mengutamakan pesanan, lalu membatasi stok menurut penjualan, stok pribadi dan riwayat penjual. Tanpa riwayat pasar, satu resep boleh dicoba. Angka penjualan aktual tetap terpisah dari minat.

Pembeli yang gagal memperoleh pasokan dapat memesan satu unit L3 bila tidak ada alternatif yang ditemukan, dengan dana cukup di atas cadangan. Pesanan berumur satu hari, harga acuan biaya dikali ${fmt(plan.dasar.tawar,2)} dibulatkan ke atas. Dana terkunci sampai penjual lain memenuhi seluruh unit dengan harga penawaran tidak melebihi pesanan atau sampai pengembalian. Pembeli bisa menyimpan hasilnya. Penjual mencoba tahap lebih rendah. Jika semua gagal, peluang beralih ke work ${pct(plan.dasar.alihWork)} dalam empat variasi. Niat awal tetap tercatat. Frekuensi pesanan dan hari aktif adalah asumsi, bukan pengukuran pemain.

Kebiasaan lama mengungguli campur pada skor awal walau menumpuk barang. D dan E tetap menggunakan campur sesuai rencana uji pesanan. Pilihan ini membatasi arti terbaik. Skor tidak menghukum jumlah absolut stok L3. Dari campur, pilih satu perubahan angka tiap putaran sambil mempertahankan minat. Berhenti jika tidak ada perbaikan. Skor terbaik tiap putaran termasuk langkah terakhir yang ditolak untuk D adalah ${rounds.filter(r=>r.name.startsWith('cari')).map(r=>fmt(best(r).penalty,4)).join(' → ')}. Untuk E hasilnya ${rounds.filter(r=>r.name.startsWith('usulan')).map(r=>fmt(best(r).penalty,4)).join(' → ')}.

### USULAN ATURAN

Baris pertama D. Empat baris berikutnya mewajibkan L3 satu per satu untuk boss (GAME-933), Mahakarya (GAME-968), spesialti (GAME-334) dan rumah (GAME-642). Baris terakhir E setelah penalaan ulang. Tidak ada perubahan GDD.

| Kebiasaan | Aturan | L3 | Pesan | Turun | work | Boss | Penalti |
|---|---|---:|---:|---:|---:|---:|---:|
${trialTable(['pilihan','aturan','pilihanAturan'])}

Penyerahan satu logam L3 per pemenuh ke Onee-sama mengeluarkan ${amount(trainRuns('serah'),'serah')} unit. Batas hadiah ${plan.penyerahan.batas}, maksimal ${p.kuota} orang. Acuan minimum dari ${plan.penyerahan.acuan} transaksi sejenis terakhir atau ${plan.penyerahan.hargaAcuan} sebelum cukup data. Hadiah tidak dihitung sebagai penjualan pasar. Anggaran lolos ${count(trainRuns('serah'),'event')}/${trainRuns('serah').length} kali. Skor ${score(trainRuns('serah'))}. Ini uji pemakaian GAME-552–557 yang sudah ada.

| Umur penuh alat | Penalti D | Penalti E | L3 D | L3 E |
|---:|---:|---:|---:|---:|
${plan.ruang.pemakaianBaru.map((n,i)=>{
  const a=trainRuns('umur',i),b=trainRuns('umur',i+plan.ruang.pemakaianBaru.length)
  return '| '+[n,a,b].map((v,j)=>j?score(v):a[0].demandFloor.capacity).concat([goods(medium(a)),goods(medium(b))]).join(' | ')+' |'
}).join('\n')}

Uji kepekaan tidak menentukan pemenang. Contohnya, ketika riwayat penjualan E dipersingkat menjadi satu hari, skor ${score(train.find(b=>b.name==='pekaAturan'&&b.x.riwayat===1).runs)}. Tidak ada kasus sehat. Parameter minat, kehadiran, biaya rumah, bonus dan energi Mahakarya diuji terpisah di penalaan.json. Kegagalan awal saat jasa mengambil bahan dalam keranjang kegiatan akhir diperbaiki dengan membatasi bahan jasa saat itu ke tahap dasar.

Penalaan menghasilkan ${ok(train)}/${total(train)} kasus sehat. Hanya [D dan E](beku.json) dibekukan sebelum validasi. Untuk uang dan event saja, setiap nilai berikut lolos ketika faktor lain tetap. Tidak ada rentang aman bersama.

| Model | Tangga upah | Potongan | Batas per permintaan |
|---|---|---|---|
${['pilihan','pilihanAturan'].map((name,i)=>'| '+['D','E'][i]+' | '+['upah','biaya','batas'].map(k=>range(name,k)).join(' | ')+' |').join('\n')}

## 4. Validasi terpisah

${ok(valid)}/${total(valid)} kasus sehat, termasuk kontrol C dan pengulangan kondisi. Benih baru ada di parameter.json. Tidak dipakai untuk penalaan. Setiap baris pasar seimbang memuat ${plan.benihValidasi.length} percobaan. Urutan keberhasilan untuk semua tabel berikut ialah uang, event, pasar, barang, setara dan insentif.

| Pemain | Model | Lolos per syarat | L3 laku/produksi | L3 unggul/kelompok | Boss |
|---:|---|---|---:|---:|---:|
${sizes.flatMap(size=>[control,D,E].map((list,i)=>{
  const r=group(list,size)
  return '| '+[headcount(size),nameList[i],passes(r),goods(r),incentives(r),boss(r)].join(' | ')+' |'
})).join('\n')}

Pada E, 50 pemain, rata-rata per percobaan untuk tiga kolom pertama. Kas per energi mencakup jasa dan belanja akhir, tanpa upah dan hadiah. Dua kolom terakhir menjumlahkan seluruh percobaan. Tambahan berarti kekurangan penjualan bila hanya L3 yang dapat menutupnya.

| Profesi | Hasil laku | Target tercapai | Kas per energi | Tambahan | L3 belum laku |
|---|---:|---:|---:|---:|---:|
${occupation}

### Kebutuhan per pemain per minggu

Hitung pada hasil aktual, tanpa mengubah pembeli atau menyimulasikan transaksi paksa. Tiap kelompok Master atau Legendary harus menerima lebih dari biaya ditambah energi kali upah. Untuk menghitung kebutuhan minimum, jumlahkan harga bersih stok L3 termahal dahulu sampai melewati batas. Kelompok tanpa produksi tetap gagal. Pada tiap profesi ambil yang lebih besar antara jumlah tambahan itu dan kekurangan menuju ${pct(limits.lakuMin)} hasil terjual. Tambahkan penjualan aktual. Bila stok kurang, hasil menunjukkan besarnya kekurangan pada produksi semula. Memproduksi lebih banyak juga akan menaikkan penyebut.

Untuk kesetaraan, bagi kelebihan selisih tiap pasangan profesi dengan penurunan maksimum per transaksi. Batas penurunan itu ialah harga stok tertinggi dibagi energi profesi dengan kas per energi lebih tinggi, ditambah harga bersih dibagi energi profesi dengan kas per energi lebih rendah dalam pasangan. Bulatkan ke atas dan ambil kebutuhan terbesar di antara pasangan. Satu transaksi dapat membantu beberapa pasangan. Gunakan maksimum antara batas ini ditambah penjualan semula dan kebutuhan barang serta insentif. Ini batas optimistis dengan energi tetap, tanpa jaminan pembeli, cabang, distribusi harga atau kecukupan target produksi.

| Pemain | Model | Terjual | Untuk upah L3 saja* | Bahan | Alat | Gabungan | Bahan habis | Alat dipakai | Alat rusak total |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
${sizes.flatMap(size=>[D,E].map((list,i)=>{
  const r=group(list,size)
  return '| '+[headcount(size),['D','E'][i],sales(r),missing(r)?'gagal ('+missing(r)+')':fmt(incomeNeed(r)/(r.length*headcount(size)*p.pekan),3),...['items','tools','minimum'].map(k=>per(r,t=>t.demandFloor[k])),per(r,uses),per(r,t=>t.detail.aus),per(r,t=>t.detail.rusak)].join(' | ')+' |'
})).join('\n')}

*Gagal menunjukkan jumlah kelompok yang tetap gagal setelah semua stoknya laku. Bahan dan alat adalah kebutuhan bersyarat. Empat angka terakhir membedakan kebutuhan gabungan, konsumsi bersih bahan, pemakaian alat dan kerusakan permanen. Pembelian awal alat belum berarti kerusakan. Dalam pasar stabil tanpa penggabungan atau penumpukan, kebutuhan penggunaan sama dengan penggantian dikali umur. Di E pada 50 pemain, ${amount(e,'gabung')} penggabungan L3 dan ${amount(e,'rusak')} alat L3 rusak total selama ${weeks} pekan-pemain. Efek Blacksmith dapat memperpanjang umur.

Stok L3 tersisa tidak cukup di ${blocked(D)}/${D.length} pasar D dan ${blocked(E)}/${E.length} pasar E. Target produksi tetap kurang di ${goals(D)} pasar D dan ${goals(E)} pasar E. Pembelian tambahan tidak memperbaiki niat yang gagal atau insentif tahap bawah. Tidak ada laju L3 yang terbukti cukup untuk meloloskan ketiga syarat. Hasil ini hanya berlaku pada susunan yang diuji.

Dalam uji E pada 50 pemain, kebutuhan minimum untuk memperkecil selisih kas saja mencapai ${sum(e,r=>r.demandFloor.transfer)} transaksi tambahan bila pembeli dan penjual ideal. Batas untuk pendapatan L3 mencapai ${incomeNeed(e)} penjualan termasuk yang sudah laku. Total kebutuhan gabungan mencapai ${sum(e,r=>r.demandFloor.minimum)} penjualan dibanding ${top(e,0)} unit produksi. Ambang ini tidak dapat dipenuhi dari stok yang ada. D saja juga gagal. Syarat L3 pada boss tidak mengatasi hambatan alat.

### Skenario buruk

| Skenario | Jumlah per model | D | E | Perubahan uang rata-rata D / E |
|---|---:|---|---|---|
${labels.map((k,i)=>{
  const a=stress(0,k),b=stress(1,k)
  return '| '+[['Semua baru','Semua Legendary','Dua tingkat','Akun ganda','Hanya work','Event harian','Jarang work','Timpang','Tanpa Builder','Event harian, batas '+p.ujiLanjutan.batas][i],a.length,passes(a),passes(b),drift(a)+' / '+drift(b)].join(' | ')+' |'
}).join('\n')}

D tanpa anggaran tidak membayar event harian. Uji terakhir mengaktifkannya untuk kedua model. Hanya work dapat terlihat setara ketika semua kas produksi nol. Tanpa Builder tidak ada struktur untuk memulai rantai lintas. Jumlah kasus mencakup kontrol dan kondisi berulang, bukan sampel independen.
`

const readText=name=>readFileSync(file(name),'utf8').replaceAll('\r','')
const prefix=readText('LOG-PUTARAN.md').split('## 3. Penalaan')[0].trimEnd()
const suffix=readText('LOG-PUTARAN.md').split('## 5. Asumsi')[1]
const full=prefix+'\n\n'+log+'\n## 5. Asumsi'+(suffix??'\n')
if (process.argv.includes('--tulis')) {
  writeFileSync(file('HASIL-PAGI.md'),report)
  writeFileSync(file('LOG-PUTARAN.md'),full)
}
assert.equal(readText('HASIL-PAGI.md').trim(),report.trim())
assert.equal(readText('LOG-PUTARAN.md').trim(),full.trim())
console.log('PASS',total(train),'penalaan,',total(valid),'validasi. Neraca, ambang, matriks, benih, pilihan, kebutuhan L3, log dan HASIL-PAGI cocok.')
