import assert from 'node:assert/strict'
import { readFileSync,writeFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { jobs, baseParams as p, g } from '../lanjutan/model.mjs'
import { simulate as original } from '../permintaan/model.mjs'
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
const earlier = new Set([...p.benih,...p.benihBaru,...previous.benihValidasi,...json('../permintaan/parameter').ASUMSI.benihValidasi])
assert.equal(new Set(plan.benihValidasi.filter(n=>!earlier.has(n))).size,plan.benihValidasi.length)
assert.equal(frozen.length,2)
const D=json('../permintaan/beku')[0]
const base={...D,rutin:true,minat:plan.minat}
assert.deepEqual(valid.filter(b=>b.name==='validasi').map(b=>b.x),[D,base,...frozen])
assert.deepEqual(valid.filter(b=>b.name==='eventAktif').map(b=>b.x),[D,base,...frozen].map(x=>({...x,batas:p.ujiLanjutan.batas})))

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
    assert.equal(options.sehat,runs.filter(t=>t.sehat).length)
    assert.equal(options.beli,sum(runs,r=>r.trials?.beli??0))
    const full = name==='validasi' && label!=='eventAktif'
    const expected = p.ukuran.flatMap(size => {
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
      if (!x.rutin) {
        const {scenario,size,seed}=t
        assert.deepEqual(t,original({scenario,size,seed,x}))
      } else {
        const v=t.trials
        const n=x.pemakaianBaru
        assert.equal(v.buku.length,v.beli)
        assert.equal(v.beli,t.need.Builder.laku+t.need.Blacksmith.laku)
        assert.equal(sum(v.buku,b=>b.hits),v.pakai)
        assert.equal(sum(v.buku,b=>b.paid),v.harga+v.rawat)
        assert.equal(v.pulih,v.buku.filter(b=>b.value>=b.paid).length)
        assert.ok(Math.abs(sum(v.buku,b=>b.value)-v.manfaat)<1e-6)
        for (const b of v.buku) {
          const s=Object.values(specs).find(s=>s.cabang.includes(b.item))
          assert.ok(s.jasa>0 && b.hits>0 && b.uses>=1 && b.uses<=t.demandFloor.capacity)
          const upkeep=Number(b.uses>n)*x.biayaMandiri+Number(b.uses>n+1)*s.jasa+Number(b.uses>2*n+1)*x.biayaMandiri
          assert.equal(b.upkeep,upkeep)
          assert.ok(b.benefit*b.uses>=b.price+upkeep && b.price>0 && b.value>=0)
        }
        assert.equal(v.pakai,t.detail.pakai.rutin??0)
        assert.equal(v.habis,t.detail.pakai.pameran??0)
        if (!x.minat || !(x.album||x.latihan||x.pameran)) assert.equal(v.beli,0)
        if (x.pameran!==undefined && !x.latihan) assert.ok(v.habis>=v.pakai)
      }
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
const blocks=name=>train.filter(b=>b.name===name)
const winner=name=>rounds.find(r=>r.name===name).options.filter(o=>o.beli).sort(rank)[0]
const types=['latihan','album','pameran','gabungan']
const winners=types.map(winner)
assert.deepEqual(winners.slice().sort(rank).slice(0,2).map(o=>o.x),frozen)
const {bahan}=winner('pameran').x
const matrix={
  kontrol:[D,base],
  latihan:plan.latihan.bonus.map(latihan=>({...base,latihan})),
  album:plan.album.bonus.map(album=>({...base,album})),
  pameran:plan.pameran.bahan.flatMap(bahan=>plan.pameran.bonus.map(pameran=>({...base,bahan,pameran}))),
  gabungan:plan.latihan.bonus.filter(Boolean).flatMap(latihan=>plan.pameran.bonus.filter(Boolean).map(pameran=>({...base,latihan,bahan,pameran})))
}
for (const [i,x] of frozen.entries()) {
  matrix['minat'+i]=plan.ujiMinat.map(minat=>({...x,minat}))
  matrix['umur'+i]=plan.umur.map(pemakaianBaru=>({...x,pemakaianBaru}))
  matrix['rentang'+i]=Object.entries({upah:Object.keys(p.upah),biaya:p.potongan,batas:p.batas})
    .flatMap(([k,vs])=>vs.filter(v=>x[k]!==v).map(v=>({...x,[k]:v})))
}
assert.deepEqual(rounds.map(r=>r.name),Object.keys(matrix))
for (const [name,xs] of Object.entries(matrix)) assert.deepEqual(blocks(name).map(b=>b.x),xs)
assert.deepEqual([frozen[0].latihan,frozen[0].bahan,frozen[0].pameran,frozen[1].bahan,frozen[1].pameran],[12,30,24,30,12])
const val=valid.filter(b=>b.name==='validasi')
const event=valid.filter(b=>b.name==='eventAktif')
const names=['D','D0','Gabungan','Pameran']
const pick=(name,o)=>trainRuns(name,o.i)
const training=types.map((name,i)=>pick(name,winners[i]))
const candidates=[training[3],training[2]]
const [old,guard,combo,expo]=val.map(b=>balanced(b.runs))
const medium=r=>group(r,'sedang')
const nTrain=all(train).length,nValid=all(valid).length
const healthy=r=>r.filter(t=>t.sehat).length
const count=(r,key)=>r.filter(t=>t.checks[key]).length
const checks=r=>Object.keys(r[0].checks).map(key=>count(r,key))
const penalty=r=>fmt(mean(r,t=>t.penalty),4)
const trials=(r,k)=>sum(r,t=>t.trials?.[k]??0)
const pairs=r=>sum(r,t=>t.pairs)
const failed=r=>sum(r,t=>t.failed)
const uses=t=>t.detail.aus/(p.pekan*t.people)
const rate=r=>fmt(sum(r,t=>t.detail.aus)/sum(r,t=>p.pekan*t.people),3)
const range=(arr,n=3)=>fmt(Math.min(...arr),n)+'–'+fmt(Math.max(...arr),n)
const sales=r=>sum(r,t=>sum(Object.values(t.need),v=>v.laku))+'/'+sum(r,t=>sum(Object.values(t.need),v=>v.produksi))
const boss=r=>sum(r,t=>t.final.boss)+'/'+sum(r,t=>t.final.minatBoss)
const payback=r=>trials(r,'pulih')+'/'+trials(r,'beli')
const sizeName=size=>sum(p.pasar[size],v=>v)
const row=(...cells)=>'| '+cells.join(' | ')+' |'
const table=(headers,rows)=>[row(...headers),row(...headers.map((_,i)=>i?'---:':'---')),...rows.map(r=>row(...r))].join('\n')
const rules=['Uang','Event','Pasar','Barang','Setara','Insentif']
const wages=p.upah[D.upah]
const wage=tier=>wages[g.keahlian.indexOf(tier)]
const stats=jobs.map(job=>{
  const teams=combo.map(t=>t.team[job])
  const groups=teams.flatMap(t=>Object.entries(t.uji))
  const lost=groups.filter(([tier,v])=>v.neto===null || v.neto<=wage(tier))
  return [job,teams.filter(v=>v.laku<v.produksi*limits.lakuMin).length,teams.filter(v=>v.tercapai<v.niat*limits.terpenuhiMin).length,
    lost.length,groups.length,lost.filter(([,v])=>v.neto===null).length,fmt(mean(teams,t=>t.perEnergi),2)]
})
assert.equal(sum(stats,s=>s[3]),failed(combo))
const defaults={...limits,cabang:2,upah:1,cakupan:1}
const thresholds={
  driftMaks:['Perubahan uang','uang',(r,v)=>Math.abs(r.drift)<=v],
  porsiEventMaks:['Anggaran event','event',(r,v)=>r.committed<=v*r.weeks[p.pekanPembuka-1]],
  porsiPasarMin:['Pangsa pasar','pasar',(r,v)=>r.share>=v],
  lakuMin:['Terjual','barang',(r,v)=>Object.values(r.team).every(j=>ratio(j.laku,j.produksi)>=v)],
  terpenuhiMin:['Rencana tercapai','barang',(r,v)=>Object.values(r.team).every(j=>ratio(j.tercapai,j.niat)>=v)],
  selisihMaks:['Selisih kas','setara',(r,v)=>r.spread<=v*mean(wages,x=>x)],
  cabang:['Cabang laku','barang',(r,v)=>jobs.every(job=>p.profesi[job].cabang.filter(i=>g.tahap.some(l=>r.goods[i+'/'+l]?.[3]>0)).length>=v)],
  upah:['Pembanding upah','insentif',(r,v)=>Object.values(r.team).every(j=>Object.entries(j.uji).every(([tier,b])=>b.neto!==null && b.neto>v*wage(tier)))],
  cakupan:['Kelompok unggul','insentif',(r,v)=>1-r.failed/r.pairs>=v]
}
function sensitivity(r,key,v) {
  const [,gate,test]=thresholds[key]
  const passes=t=>test(t,v)
  const meets=t=>gate!=='barang' ? passes(t) : Object.entries(thresholds).every(([k,[,g,f]])=>g!=='barang'||f(t,k===key?v:defaults[k]))
  const full=t=>meets(t)&&Object.entries(t.checks).every(([k,b])=>k===gate||b)
  if (v===defaults[key]) for (const t of r) {
    assert.equal(meets(t),t.checks[gate])
    assert.equal(full(t),t.sehat)
  }
  return [r.filter(passes).length,r.filter(meets).length,r.filter(full).length]
}
function thresholdRows(r,short=false) {
  return Object.keys(plan.ambang).map(key=>{
    const vs=[...new Set([...plan.ambang[key],defaults[key]])].sort((a,b)=>a-b)
    const results=vs.map(v=>sensitivity(r,key,v))
    const values=vs.map(v=>{
      const label=key==='cabang'?v:Math.round(v*100)+'%'
      return v===defaults[key]?'**'+label+'**':label
    }).join(' / ')
    const col=i=>results.map(a=>a[i]).join(' / ')
    return [thresholds[key][0],values,...(short?[col(0)]:[col(0),col(1),col(2)])]
  })
}
const first=types.slice(0,3).map(k=>blocks(k).find(b=>(k!=='pameran'||b.x.bahan===bahan)&&trials(b.runs,'beli')>0).x[k])
assert.deepEqual(first,[5,0.25,5])
assert.equal(healthy(all(train))+healthy(all(valid)),0)
const stress=[...p.skenario.slice(1).map(s=>[s, b=>b.runs.filter(t=>t.scenario===s)]),
  ...['timpang','kosong'].map(size=>[size,b=>group(b.runs,size)])]
function changes(i,type) {
  const list=[...blocks(type+i),train.find(b=>b.runs===candidates[i])]
  const key=type==='minat'?'minat':'pemakaianBaru'
  return list.sort((a,b)=>a.x[key]-b.x[key]).map(({x,runs:r})=>[
    type==='minat'?Math.round(100*x.minat)+'%':r[0].demandFloor.capacity,rate(medium(r)),trials(medium(r),'beli'),
    count(r,'barang'),count(r,'setara'),failed(r),penalty(r)])
}
const benefitLabel=x=>[x.latihan!==undefined?'+'+x.latihan+' EXP':'',x.album!==undefined?'+'+Math.round(100*x.album)+' pp':'',
  x.pameran!==undefined?x.bahan+' + '+x.pameran+' poin':''].filter(Boolean).join(', ')
const lowChecks=['D','D0','Latihan','Album','Pameran','Gabungan'].map((name,i)=>{
  const r=i<2?trainRuns('kontrol',i):training[i-2]
  return [name,i<2?'tanpa tambahan':benefitLabel(winners[i-2].x),rate(medium(r)),sales(medium(r)),count(r,'barang'),count(r,'setara'),failed(r),penalty(r)]
})
const basicRows=val.flatMap((b,i)=>p.ukuran.map(size=>{
  const r=group(b.runs,size)
  return [names[i],sizeName(size),...checks(r),failed(r)+'/'+pairs(r),sales(r),rate(r),boss(r),penalty(r)]
}))
const active=balanced(event[2].runs)
const paid=event[2].runs.filter(t=>t.scenario==='harian')
const chosen=medium(combo)
const cashLimit=mean(wages,v=>v)*limits.selisihMaks
const poorest=stats.find(s=>s[0]==='Builder')
const reasons=stats.filter(s=>['Builder','Blacksmith'].includes(s[0]))
const cashMean=fmt(mean(combo,t=>t.spread),2)
const near=combo.filter(t=>rules.slice(0,-1).every(k=>t.checks[k.toLowerCase()]))
assert.equal(near.length,1)
const close=near[0]
const closeLoss=jobs.flatMap(job=>Object.entries(close.team[job].uji)
  .filter(([tier,b])=>b.neto===null || b.neto<=wage(tier))
  .map(([tier,b])=>[job,tier,fmt(b.neto,2),wage(tier),fmt(b.neto-wage(tier),2)]))
assert.equal(closeLoss.length,close.failed)
const mode=process.argv.includes('--tulis')
function verify(name,body) {
  const path=file(name+'.md')
  if (mode) writeFileSync(path,body)
  assert.equal(readFileSync(path,'utf8').replaceAll('\r',''),body)
}
const sliceRows=(type,ixs)=>changes(0,type).filter((_,i)=>ixs.includes(i)).map(([v,u,,b,,f])=>[v,u,b,f])
const overall=[old,guard,expo,combo].map((r,i)=>[['D','D0','Pameran','Gabungan'][i],rate(medium(r)),sales(medium(r)),count(r,'barang'),count(r,'setara'),failed(r)])
const settings=frozen[0]
const single=winner('pameran').x
const workOnly=val[2].runs.filter(r=>r.scenario==='work')
const normal=combo.filter(r=>r.size==='kecil')
const report=`# Alat lebih sering dipakai, dua profesi masih tertinggal

**Belum lolos.** Gabungan latihan dan pameran memperbaiki penjualan. Namun ${failed(combo)} dari ${pairs(combo)} kelompok profesi dan tingkat belum mengalahkan upah. Blacksmith dan Builder menyumbang ${sum(reasons,r=>r[3])} kegagalan. Tunda perubahan aturan dan angka ekonomi. Pertahankan akses boss tanpa syarat alat L3 (GAME-933).

## Apa yang bisa dilakukan pemain?

**Usulan aturan Phase 2.** Semua kegiatan bisa diikuti tanpa alat tingkat tiga (L3). Alat tambahan buatan pemain lain ikut aus (GAME-163). Bonus tidak menghasilkan uang. Simulasi berlangsung lima minggu.

- **Latihan.** Saat mengambil upah sebelum Legendary, pakai alat untuk mendapat tambahan pengalaman profesi (EXP). Ujian tetap wajib. GAME-223–225 dan GAME-443.
- **Album.** Saat menyelesaikan quest harian, pakai alat untuk menaikkan peluang mendapat motif pribadi. Tanpa alat peluangnya ${Math.round(plan.album.peluangAwal*100)}%. GAME-684 dan GAME-705.
- **Pameran.** Setiap pekerjaan produksi biasa memberi ${plan.pameran.sketsa} poin sketsa. Serahkan bahan L3 yang diminta untuk menambah poin. Alat membantu membuat detail tambahan. Poin hanya untuk koleksi. GAME-763 dan GAME-771.

**Penalaan pada lima benih awal.** Pembelian pertama muncul pada tambahan ${first[0]} EXP, ${first[1]*100} poin persentase peluang motif, atau ${first[2]} poin detail bila bahan memberi ${bahan} poin. Saat diuji sendiri, nilai terbaik masing-masing ${winners[0].x.latihan} EXP, tambahan ${winners[1].x.album*100} poin persentase dan ${single.pameran} poin detail. Hasil itu bergantung pada nilai yang pemain anggap sepadan dengan harga dan perbaikan.

**Gabungan terbaik** memberi ${settings.latihan} EXP saat latihan, ${settings.bahan} poin bahan dan ${settings.pameran} poin detail saat pameran. Keduanya memakai giliran berbeda. Upah D dari Beginner sampai Legendary tetap ${wages.join('/')}, potongan ${D.biaya} per transaksi, hadiah uang event ${D.batas}. Belum ada rentang aman.

## Validasi terpisah pada sepuluh benih baru

Di pasar 50 pemain, Pakai berarti pemakaian alat L3 per pemain per minggu dan Laku berarti seluruh L3 terjual/dibuat. Barang dan Setara menghitung keberhasilan dari ${combo.length} pasar seimbang (10, 50 dan 100 pemain). Gagal menghitung kelompok yang belum mengalahkan upah. D adalah acuan lama. D0 dan semua usulan mensyaratkan perkiraan manfaat rutin menutup biaya alat.

${table(['Model','Pakai','Laku','Barang','Setara','Gagal'],overall)}

Gabungan mencapai ${range(chosen.map(uses))} pemakaian antarpercobaan di pasar 50 pemain. Dengan asumsi minat ${Math.round(plan.minat*100)}% dan umur ${chosen[0].demandFloor.capacity} kali pakai, taksiran manfaat menutup belanja dan perawatan rutin pada ${payback(chosen)} pembelian. Di pasar 10 pemain, ${boss(normal)} rencana boss terlaksana, tetapi barang lolos ${count(normal,'barang')}/${normal.length} kali.

## Seberapa besar pengaruh asumsi?

Dua tabel pertama memakai penalaan gabungan. Setiap baris mengubah satu asumsi. Pakai untuk 50 pemain. Barang dan gagal mencakup ${candidates[0].length} pasar. Umur mencakup perbaikan.

${table(['Minat','Pakai','Barang','Gagal'],sliceRows('minat',[0,1,3,5]))}

${table(['Umur (kali)','Pakai','Barang','Gagal'],sliceRows('umur',[0,1,2,3]))}

Pada umur ${changes(0,'umur')[2][0]} kali, pemakaian mencapai ${changes(0,'umur')[2][1]} tetapi barang lolos ${changes(0,'umur')[2][3]}/${candidates[0].length} kali. Mengejar angka pemakaian saja tidak cukup.

Berikut jumlah pasar yang memenuhi tiap batas secara terpisah dari ${combo.length} pasar validasi gabungan. Baca kedua kolom dari kiri ke kanan. Hanya **angka tebal** menentukan kelulusan.

${table(['Batas','Nilai uji','Memenuhi'],thresholdRows(combo,true))}

**Insentif paling menentukan.** Bahkan di satu pasar yang memenuhi lima syarat lain, ${close.failed} dari ${close.pairs} kelompok gagal. Builder Advance kehilangan ${fmt(-close.team.Builder.uji.Advance.neto,2)} per energi saat upahnya ${wage('Advance')}. Syarat setiap kelompok mengalahkan upah masuk akal agar produksi layak untuk semua profesi (GAME-062). Stok yang belum laku dalam lima minggu bisa menekan hasilnya. Selisih kas antarprofesi juga rata-rata ${cashMean} per energi, melebihi batas ${fmt(cashLimit,2)} (GAME-231).

**Saran untuk PO.** Pertahankan ambang asli. Uji dulu minat nyata pada koleksi dan biaya produksi dua profesi alat sebelum memilih kegiatan. Saat semua hanya mengambil upah, batas uang lolos ${count(workOnly,'uang')}/${workOnly.length} kali. [Log putaran](LOG-PUTARAN.md) memuat hasil per ukuran dan risiko eksploitasi.
`
verify('HASIL-PAGI',report)
const materialOnly=blocks('pameran').find(b=>b.x.bahan===bahan&&b.x.pameran===0).runs
const ablation=[trainRuns('kontrol',1),materialOnly,...[12,24].map(v=>blocks('pameran').find(b=>b.x.bahan===bahan&&b.x.pameran===v).runs),training[3]]
const labels=['D0','Bahan saja','Bahan + 12','Bahan + 24','Gabungan']
const benefitRows=types.slice(0,3).flatMap(name=>blocks(name).filter(b=>name!=='pameran'||b.x.bahan===bahan)
  .map(({runs:r,x})=>[name,benefitLabel(x),trials(r,'beli'),payback(r),rate(medium(r)),failed(r),penalty(r)]))
const riskRows=val.flatMap((b,i)=>stress.map(([label,fn])=>{
  const r=fn(b)
  return [names[i],label,r.length,...checks(r),healthy(r)]
}))
const ranges=frozen.flatMap((x,i)=>['upah','biaya','batas'].map(k=>{
  const list=[...blocks('rentang'+i).filter(b=>b.x[k]!==x[k]),train.find(b=>b.runs===candidates[i])]
  const safe=list.filter(b=>b.runs.every(r=>r.checks.uang&&r.checks.event)).map(b=>b.x[k])
  return [names[i+2],k,list.length,safe.map(v=>k==='upah'?p.upah[v].join('/'):v).join(', ')||'tidak ada']
}))
const duration=p.pekan*g.hariSeminggu
const calibration=['Nilai','Pakai','Beli','Barang','Setara','Gagal','Penalti']
const eventRows=event.flatMap((b,i)=>['campuran','harian'].map(s=>{
  const r=b.runs.filter(t=>t.scenario===s)
  return [names[i],s,r.length,...checks(r)]
}))
const logStart=readFileSync(file('LOG-PUTARAN.md'),'utf8').replaceAll('\r','').split('## 3.')[0].trimEnd()
const log=`${logStart}

## 3. Cara membaca pilihan pemain

Harga dinyatakan dalam satuan uang permainan. Angka kesediaan membayar di [parameter](parameter.json) hanya untuk memperkirakan pilihan. Pemain tidak dapat menukar hadiah dengan uang. Tiap akun lama yang tidak dibatasi pada upah memiliki peluang minat ${pct(plan.minat)}. Bobot nilai pribadi seragam antara ${range(plan.nilaiRelatif,1)} dan tetap untuk semua kegiatan akun itu. Efeknya berkorelasi. Pemain baru dan akun yang hanya mengambil upah tidak berbelanja untuk kegiatan ini. Undian minat, motif dan cabang terpisah dari acak D. Benih sama tidak menjamin urutan tindakan yang sama setelah keputusan berubah.

- Latihan bernilai ${plan.latihan.nilaiEXP} per EXP tambahan. Album bernilai ${plan.album.nilaiMotif} per motif dikali kenaikan peluang. Pameran bernilai ${plan.pameran.nilaiPoin} per poin. Kalikan dengan bobot pribadi. Pameran memilih satu dari enam cabang bahan acak. Pemain menilai poin bahan dikurangi harga, lalu menambah nilai detail. Jika menyerahkan bahan saja merugikan, kurangi nilai tambah alat sebesar kerugian itu. Pemberian bahan tanpa alat tetap terjadi bila sepadan. Semua bonus terpisah dari resep dan hadiah lama.
- Perkiraan pemakaian mencakup aksi kini ditambah sisa hari dikali rata-rata kesempatan per hari sejak awal, bulatkan ke bawah, paling banyak umur nominal. Pameran hanya menambah kesempatan bila bahan tersedia, terjangkau dan gabungannya bernilai positif. Dalam gabungan, pemain memperkirakan kesempatan mendatang senilai aksi sekarang. Ini dapat melebihkan manfaat bila latihan dan pameran berbeda nilainya.
- Pemain membeli unit termurah buatan pihak lain bila nilai tambahan per aksi dikali perkiraan pemakaian menutup harga serta seluruh perbaikan sampai pemakaian itu. Saldo setelah transaksi minimal ${p.kasRendah}. Saat alat habis daya, hitung lagi manfaat tambahan selama bagian umur yang bisa dipulihkan. Jasa untuk kegiatan rutin memakai bahan dasar. Alat tak tersedia atau keputusan tidak layak berarti kegiatan tetap berjalan tanpa alat. Tidak ada target frekuensi di skrip.
- Contoh harga acuan D untuk satu siklus penuh, sebelum premi kelangkaan. ${['Blacksmith','Builder'].map(j=>{
  const d=design(D),s=d.p.profesi[j],cost=s.harga.at(-1)+d.repair(s)
  return j+' '+s.harga.at(-1)+' + '+d.repair(s)+' untuk perbaikan, sehingga perlu nilai '+fmt(cost/d.life(D.pemakaianBaru),2)+' per pemakaian'
}).join('. ')}. Harga pasar aktual bisa berbeda. Buku per alat dalam arsip merekam harga, perkiraan saat membeli, biaya perawatan rutin dan manfaat tambahan yang diperoleh sampai hari ${duration}. Untuk album hanya motif akibat kenaikan peluang yang dihitung. Penghitungan ini mengabaikan nilai sisa serta biaya dan manfaat pemakaian lain. Jumlah pulih tidak berarti pemain menerima uang kembali.
- Penjualan aktual mengukur GAME-062. Pengeluaran rekreasi memengaruhi kas profesi GAME-231, sedangkan laba resep memakai biaya alat per siklus. Perbandingan itu peka terhadap barang yang belum terjual. Model tidak menjalankan progresi EXP penuh, waktu per detik, pergantian profesi, party, pengujian akun ganda terkoordinasi atau penilaian koleksi oleh manusia. Pengamatan mewarisi penyederhanaan TASK-024 termasuk stok awal kosong, harga berdasarkan biaya dan target produksi. Uji umur mengubah seluruh alat baru serta harga acuannya.

## 4. Penalaan dan pembekuan

Benih ${p.benih.join(', ')}. ${healthy(all(train))}/${nTrain} kasus sehat. Pakai menghitung semua penggunaan alat L3 per pemain per minggu di pasar 50 pemain. L3 menunjukkan laku/produksi seluruh L3 di pasar yang sama. Angka lain mencakup ketiga ukuran. Gagal menghitung kelompok tingkat dan profesi yang tidak mengalahkan upah, termasuk tanpa sampel. Penalti lebih kecil lebih baik. Ia merata-ratakan pelanggaran uang, hadiah, pangsa pasar, bagian syarat barang yang gagal, bagian selisih kas di atas toleransi dan bagian kelompok gagal. Lolos tetap memerlukan semua syarat di semua pasar seimbang.

${table(['Pilihan','Bonus','Pakai','L3','Barang','Setara','Gagal','Penalti'],lowChecks)}

### Manfaat dan pembelian

Pameran menuliskan poin bahan + poin detail. pp berarti poin persentase. Beli dan pulih menghitung semua ukuran selama lima minggu. Kenaikan manfaat minimum dalam kisi berarti ada yang membeli, bukan semua akun berminat. Penalaan mencakup ${blocks('pameran').length} pasangan pameran dan ${blocks('gabungan').length} gabungan. Tabel menahan poin bahan di ${bahan}. Semua baris lain ada di [ringkasan penalaan](penalaan.json).

${table(['Kegiatan','Bonus','Beli','Pulih/beli','Pakai','Gagal','Penalti'],benefitRows)}

Pisahkan pengaruh konsumsi bahan dari alat. Dengan bahan saja, kelompok gagal berubah dari ${failed(ablation[0])} menjadi ${failed(materialOnly)}. Menambah alat dan latihan ikut mengubah pembagian energi dan belanja. Jangan mengatribusikan seluruh kenaikan penjualan pada alat.

${table(['Kondisi','Bahan diserahkan','Alat dibeli','Pakai','Barang','Gagal'],ablation.map((r,i)=>[labels[i],trials(r,'habis'),trials(r,'beli'),rate(medium(r)),count(r,'barang'),failed(r)]))}

### Kepekaan perilaku dan umur

Ubah satu faktor dari pilihan beku. Pakai dan beli untuk pasar 50 pemain. Barang dan setara menghitung pasar yang memenuhi syarat dari ${training[0].length}. Umur termasuk perbaikan. Pada umur lebih panjang, pembelian juga bisa bertambah karena biaya setiap pemakaian berkurang.

${candidates.map((r,i)=>['#### '+names[i+2],'Minat pemain',table(calibration,changes(i,'minat')),'Umur alat',table(calibration,changes(i,'umur'))].join('\n\n')).join('\n\n')}

### Kepekaan angka ekonomi

Hanya kolom terakhir memenuhi uang dan anggaran event di seluruh ${training[0].length} pasar saat satu angka berubah. Tidak ada rentang aman untuk enam syarat. Hadiah nol berarti tidak ada permintaan berbayar.

${table(['Pilihan','Faktor','Jumlah nilai','Memenuhi dua syarat'],ranges)}

## 5. Validasi sesudah pembekuan

Benih ${plan.benihValidasi.join(', ')} belum digunakan di TASK-021–024 atau penalaan ini. ${healthy(all(valid))}/${nValid} kasus sehat termasuk kontrol dan pengulangan kondisi. Jumlah kasus tidak menunjukkan jumlah sampel independen. Semua kandidat memakai lima profesi dan syarat boss D. Skor gabungan ${penalty(combo)} dibanding D ${penalty(old)}. Di pasar 10 pemain penalti gabungan ${penalty(normal)} lebih buruk daripada D ${penalty(group(old,'kecil'))}. Setiap baris di bawah memuat sepuluh percobaan. Boss berarti terlaksana/direncanakan.

${table(['Model','Pemain',...rules,'Gagal','L3','Pakai','Boss','Penalti'],basicRows)}

Pada gabungan, pasar sedang mencatat ${trials(chosen,'pakai')} pemakaian rutin dari ${sum(chosen,t=>t.detail.aus)} pemakaian alat L3. Pemain membeli ${trials(chosen,'beli')} alat seharga total ${trials(chosen,'harga')} dan membayar ${trials(chosen,'rawat')} untuk perawatan rutin. Manfaat menutup biaya untuk ${trials(chosen,'pulih')} alat. Pasar ini menyerahkan ${trials(chosen,'habis')} bahan pameran. Sebagai pembanding, 0,439 dan kebutuhan bersyarat 3,06 di [TASK-024](../permintaan/HASIL-PAGI.md) berasal dari E yang mewajibkan L3 untuk boss. Keduanya tidak menjadi target D.

### Penyebab kegagalan gabungan

Kolom pertama setelah profesi menghitung pasar di bawah ambang jual, kolom kedua di bawah ambang rencana. Gagal dan tanpa sampel menghitung kelompok. Kas merupakan rata-rata kas profesi per energi, di luar upah dan termasuk belanja.

${table(['Profesi','Jual','Rencana','Gagal','Kelompok','Tanpa sampel','Kas'],stats)}

Builder berada di bawah ambang jual pada ${poorest[1]} pasar. Selisih kas antarprofesi berkisar ${range(combo.map(t=>t.spread),2)}. Hanya pasar ${close.people} pemain benih ${close.seed} memenuhi lima syarat lain. Tabel berikut menunjukkan semua kelompok gagal di sana. Penghasilan bersih per energi sudah memperhitungkan produksi yang belum laku.

${table(['Profesi','Tingkat','Bersih','Upah','Selisih'],closeLoss)}

### Kepekaan setiap ambang

Baca hasil dari kiri ke kanan pada urutan nilai yang sama. Angka tebal adalah nilai asli. Uji ulang perhitungan pada arsip yang sama tanpa menala. Sendiri menghitung batas tunggal, syarat menggabungkannya dengan batas lain dalam kelompok yang sama, semua menghitung irisan enam syarat sebagai diagnosis saja. Uang diukur setelah pekan pembuka. Anggaran memakai jumlah hadiah yang dicadangkan dibagi uang akhir pekan pembuka. Pangsa memakai hitungan transaksi barang antarorang. Selisih kas memakai upah rata-rata. Pembanding mengubah nilai upah yang harus dikalahkan. Cakupan mengubah bagian kelompok yang harus mengalahkan upah penuh. Sampel kosong tetap gagal.

${[combo,expo].map((r,i)=>names[i+2]+'\n\n'+table(['Batas','Nilai','Sendiri','Syarat','Semua'],thresholdRows(r))).join('\n\n')}

Insentif satu-satunya syarat yang selalu gagal pada gabungan dan yang sendirian menggagalkan satu pasar. Bahkan bila hanya ${pct(plan.ambang.cakupan[0])} kelompok perlu unggul, tidak satu pun memenuhi. GAME-062 melindungi setiap profesi dan tingkat dari pilihan upah yang selalu lebih menarik. Pertahankan arahnya. Jendela pendek dan kelompok kosong membatasi ketepatan pengukuran, tetapi hanya ${sum(stats,r=>r[5])} dari ${failed(combo)} kegagalan tanpa sampel. Periksa penjualan, biaya dan waktu tunggu dua profesi alat. Anggaran D nol membuat batas event mudah terpenuhi. Dengan hadiah ${p.ujiLanjutan.batas}, ${count(active,'event')}/${active.length} pasar campuran dan ${count(paid,'event')}/${paid.length} pasar event harian memenuhi anggaran.

### Skenario buruk

Baru memulai dari nol, legendary menyeragamkan tingkat tertinggi, duaTingkat menyisakan Beginner dan Legendary, ganda menambah akun, work hanya mengambil upah, jarang mengurangi pilihan mengambil upah dan harian memperpendek jarak event. Pasar timpang kekurangan Builder, kosong tanpa Builder. Harian dengan hadiah nol mengulang kondisi tanpa permintaan berbayar.

${table(['Model','Skenario','Uji',...rules,'Sehat'],riskRows)}

Uji khusus hadiah positif ${p.ujiLanjutan.batas} per permintaan.

${table(['Model','Skenario','Uji',...rules],eventRows)}

## 6. Reproduksi dan batas keputusan

Dari root worktree dengan Node.js, jalankan dua perintah ini.

\`\`\`text
node drafts/simulasi-ekonomi/kegiatan/simulasi.mjs
node drafts/simulasi-ekonomi/kegiatan/periksa.mjs
\`\`\`

Opsi --penalaan kemudian --validasi memisahkan kedua tahap. Pemeriksa biasa hanya membaca. Opsi --tulis menyusun ulang laporan dan bagian 3–6 log. Simulasi mengulang tiap kasus dua kali dengan paling banyak enam pekerja, menyisakan dua inti dan cadangan RAM sesuai ruang bebas. Arsip .json.gz menyimpan keluaran per kasus. Periksa saldo termasuk dana pesanan, stok per jenis dan tahap, keausan dan pembelian, spesialti, bahan langka, koleksi, batas hadiah, nilai nonnegatif dan determinisme. Pemeriksa menghitung kembali syarat dan mencocokkan D dengan model TASK-024.

Tidak ada keputusan baru. PO perlu menilai manfaat koleksi, risiko latihan menggeser quest dan kelayakan usulan sebelum memilih. OPEN QUESTION lama pada GAME-062, GAME-686/690/694, GAME-970/379, OQ-022 dan OQ-030 mengikuti [log sebelumnya](../permintaan/LOG-PUTARAN.md). Register tidak diubah.
`
verify('LOG-PUTARAN',log)
console.log('PASS',nTrain,'penalaan,',nValid,'validasi. Neraca, pilihan pembelian, D, matriks, benih, ambang, kandidat beku, log dan HASIL-PAGI cocok.')
