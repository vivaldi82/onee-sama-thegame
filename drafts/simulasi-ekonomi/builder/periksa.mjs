import assert from 'node:assert/strict'
import { readFileSync,writeFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { baseParams as p, g } from '../lanjutan/model.mjs'
import {a,regular,candidates,both,select,validation,activities,control} from './rencana.mjs'
import {design} from './resep.mjs'

const file = name => new URL(name,import.meta.url)
const json = name => JSON.parse(readFileSync(file(name+'.json')))
const read = name => JSON.parse(gunzipSync(readFileSync(file(name+'.json.gz'))))
const train=read('penalaan')
const valid=read('validasi')
const split=read('kegiatan')
const limits=p.sehatSebelumUji
assert.deepEqual(limits,json('../parameter').ASUMSI.sehatSebelumUji)
assert.deepEqual(p.benih,json('../parameter').ASUMSI.benih)
const frozen=json('beku')
const {ranked,...chosen}=select(train)
assert.deepEqual(frozen,chosen)
const prior=read('../biaya/penalaan').find(b=>b.name==='semuaLokal' && b.i===16)
assert.deepEqual(prior.x,control)
assert.deepEqual(train.find(b=>b.id==='A' && b.x.minat===control.minat).runs,prior.runs)
const sum = (a,f) => a.reduce((n,r) => n+f(r),0)
const mean = (a,f) => sum(a,f)/a.length
const ratio = (a,b) => b ? a/b : 0
const fmt = (v,n=1) => v.toFixed(n).replace('.',',')
const pct = v => fmt(100*v)+'%'
const group = (b,size,scenario='campuran') => b.filter(r => r.size===size && r.scenario===scenario)
const balanced = b => b.filter(t => p.ukuran.includes(t.size) && t.scenario==='campuran')
const id = t => [t.size,t.scenario,t.seed].join('/')
const all = b => b.flatMap(t => t.runs)

for (const [data,groups,seeds] of [
  [train,[['awal',both(candidates),regular]],p.benih],
  [valid,validation(frozen),a.benihValidasi],
  [split,[['pisah',activities(frozen),regular]],a.benihValidasi]
]) {
  assert.deepEqual(data.map(({runs,...info})=>info),groups.flatMap(([label,v])=>v.map(b=>({label,...b}))))
  for (const {label,x,runs} of data) {
    const expected=groups.find(group=>group[0]===label)[2]
    assert.deepEqual(runs.map(id),expected.flatMap(s=>seeds.map(seed=>id({...s,seed}))))
    const {p:model,supplier,structure}=design(x)
    const specs=model.profesi, jobs=Object.keys(specs)
    for (const t of runs) {
      const sizes=model.pasar[t.size]
      assert.deepEqual(Object.values(t.team).map(j=>j.akun),sizes.map(n=>n+(t.scenario==='ganda'?p.akunTambahanPerProfesi:0)))
      assert.equal(t.people,sum(Object.values(t.team),j=>j.akun))
      if (t.size==='kosong') {
        assert.equal(t.team[x.induk??'Builder'].akun,0)
        assert.equal(t.final.boss+t.final.karya,0)
        assert.equal(sum(Object.values(t.team),j=>sum(j.tahap.slice(2),v=>v)),0)
      }
      assert.equal(t.weeks.length,x.pekan??p.pekan)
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
      let defects=0
      let goods = true, failed = 0, pairs = 0
      const cash = []
      for (const job of Object.keys(specs)) {
        const j = t.team[job]
        cash.push(ratio(j.kas,j.energi))
        const branch = specs[job].cabang.every(item => g.tahap.some(stage => t.goods[item+'/'+stage]?.[3]>0))
        defects+=Number(!branch)+Number(ratio(j.laku,j.produksi)<limits.lakuMin)+Number(ratio(j.tercapai,j.niat)<limits.terpenuhiMin)
        goods &&= branch && ratio(j.laku,j.produksi)>=limits.lakuMin && ratio(j.tercapai,j.niat)>=limits.terpenuhiMin
        for (const [key,v] of Object.entries(j.uji)) {
          const profit = v.energi ? (v.terima-v.biaya)/v.energi : null
          assert.equal(v.neto,profit)
          const row=t.rincian[job+'/'+key]
          assert.ok(Math.abs(row.bahan+row.alat-v.biaya)<1e-7)
          assert.equal(row.bruto-row.potongan,v.terima)
          assert.equal(row.potongan,row.laku*t.fee)
          assert.equal(row.dibuat,row.laku+row.sisa.length)
          assert.ok(row.pesanan<=row.laku && row.sisa.every(n=>n>0))
          const target=v.biaya+v.energi*wages[g.keahlian.indexOf(key)]
          if (!v.energi) assert.equal(row.tambahan,null)
          else {
            const prices=row.sisa.slice().sort((a,b)=>b-a)
            const gross=v.terima+sum(prices.slice(0,row.tambahan),n=>n)
            assert.ok(gross>target && (!row.tambahan || gross-prices[row.tambahan-1]<=target))
          }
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
      assert.equal(t.defects,defects)
      const tolerance=limits.selisihMaks*mean(wages,v=>v)
      assert.equal(t.penalty,mean([+!t.checks.uang,+!t.checks.event,+!t.checks.pasar,defects/(3*jobs.length),
        t.checks.setara?0:1-tolerance/t.spread,failed/pairs],v=>v))
      assert.equal(t.sehat,Object.values(t.checks).every(Boolean))
      {
        const v=t.trials
        assert.equal(v.buku.length,v.beli)
        assert.equal(v.beli,sum(Object.entries(t.goods),([k,r])=>k.endsWith('/L3') && supplier[k.split('/')[0]].jasa ? r[3] : 0))
        assert.equal(sum(v.buku,b=>b.hits),v.pakai)
        assert.equal(sum(v.buku,b=>b.paid),v.harga+v.rawat)
        assert.equal(v.pulih,v.buku.filter(b=>b.value>=b.paid).length)
        assert.ok(Math.abs(sum(v.buku,b=>b.value)-v.manfaat)<1e-6)
        for (const b of v.buku) {
          const s=supplier[b.item]
          assert.ok(s.jasa>0 && b.hits>0 && b.uses>=1 && b.uses<=t.demandFloor.capacity)
          const n=s.umur
          assert.ok(b.uses<=(n+1)*2)
          const upkeep=Number(b.uses>n)*x.biayaMandiri+Number(b.uses>n+1)*s.jasa+Number(b.uses>2*n+1)*x.biayaMandiri
          assert.equal(b.upkeep,upkeep)
          assert.ok(b.benefit*b.uses>=b.price+upkeep && b.price>0 && b.value>=0)
        }
        assert.equal(v.pakai,t.detail.pakai.rutin??0)
        assert.equal(v.habis,t.detail.pakai.pameran??0)
        if (!x.minat || !(x.album||x.latihan||x.pameran)) assert.equal(v.beli,0)
        if (!x.latihan) assert.equal(v.bonusEXP,0)
        if (!x.pameran) assert.equal(v.skor+v.habis,0)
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
      assert.equal(h.capacity,(Math.max(specs.Blacksmith.umur,structure.umur)+p.alat.jatahMandiri*p.alat.tambahanMandiri)*(1+p.alat.jatahProfesi))
      assert.equal(h.minimum,Math.max(sum(rows,v=>v.laku+v.additional),sum(rows,v=>v.laku)+(h.transfer??0)))
      assert.equal(h.tools+h.items+(h.campuran??0),sum(rows,v=>v.laku+v.additional))
    }
  }
}

console.log('PASS',all(train).length,'penalaan,',all(valid).length,'validasi,',all(split).length,'uji kegiatan. Kontrol A, ambang, pembekuan, benih, pasar, neraca, kelompok dan pembelian cocok.')
const output=(name,body)=>{
  const expected=body.trimEnd()+'\n'
  if (process.argv.includes('--tulis')) writeFileSync(file(name),expected)
  assert.equal(readFileSync(file(name),'utf8').replaceAll('\r\n','\n'),expected,name)
}
const table=(titles,rows)=>[titles,titles.map((_,i)=>i?'---:':'---'),...rows]
  .map(row=>'| '+row.join(' | ')+' |').join('\n')
assert.deepEqual(a.minat,[0.25,0.65])
assert.deepEqual(p.ukuran,['kecil','sedang','besar'])
assert.deepEqual([p.benih.length,a.benihValidasi.length],[5,10])
assert.equal(candidates.length,Object.values(a.buff).reduce((n,v)=>n*v.length,1)+Object.keys(a.empat.susunan).length)
const cases=valid.filter(b=>b.label==='utama')
const best=cases.filter(b=>b.id===frozen.terbaik.id)
const modes=[...best.map(b=>({...b,id:'keduanya',runs:balanced(b.runs)})),...split]
const good=(runs,k)=>sum(runs,t=>+t.checks[k])
const sale=(t,j)=>ratio(t.team[j].laku,t.team[j].produksi)
const enough=(runs,j)=>sum(runs,t=>+(sale(t,j)>=limits.lakuMin))
const groupScore=(runs,j)=>{
  const rows=runs.flatMap(t=>Object.entries(t.team[j].uji).map(([tier,r])=>r.neto===null||r.neto<=p.upah[t.wage][g.keahlian.indexOf(tier)]))
  return rows.filter(Boolean).length+'/'+rows.length
}
const failures=r=>sum(r,t=>t.failed)+'/'+sum(r,t=>t.pairs)
const averageSale=(runs,j)=>pct(mean(runs,t=>sale(t,j)))
function structureSales(t) {
  const items=Object.entries(t.goods).filter(([k])=>/^(tambang|bengkel)\//.test(k)).map(([,v])=>v)
  assert.equal(t.detail.gabung,0)
  return ratio(sum(items,v=>v[3]),sum(items,v=>v[0]))
}
const sales=r=>pct(mean(r,structureSales))
const passSales=r=>sum(r,t=>+(structureSales(t)>=limits.lakuMin))
const gap=r=>fmt(mean(r,t=>t.spread),2)
const stats=r=>[sales(r),passSales(r),failures(r),good(r,'barang'),good(r,'setara'),gap(r),fmt(mean(r,t=>t.penalty),4)]
const data=id=>all(train.filter(b=>b.id===id))
const pair=(list,id,m)=>list.find(b=>b.id===id && b.x.minat===m).runs

const rate=m=>Math.round(m*100)+'%'
const total=rows=>sum(rows,t=>+t.sehat)
const counts=rows=>Object.keys(rows[0].checks).map(k=>good(rows,k))
const shareFail=r=>pct(sum(r,t=>t.failed)/sum(r,t=>t.pairs))
const bal=(key,m)=>balanced(pair(cases,key,m))
const [low,high]=a.minat
const buff=frozen.jalur1.id,sub=frozen.jalur2.id
assert.deepEqual([buff,sub,frozen.terbaik.id],['B3','Jewelcraft','B3'])
assert.deepEqual(frozen.jalur1.changes,{umurBuilder:3})
const options=candidates.filter(c=>c.id.startsWith('B'))
const most=options.map(c=>[c.id,enough(data(c.id),'Builder')]).sort((u,v)=>v[1]-u[1])
const maximal=most.filter(r=>r[1]===most[0][1])
const uses=x=>design(x).life(x.umurBuilder)
const nMarkets=bal('A',high).length
const nTrain=data('A').length
const nStress=all(cases).filter(t=>t.size==='kosong').length
const range=p.ukuran.map(k=>sum(p.pasar[k],n=>n))
const bound=fmt(limits.selisihMaks*mean(p.upah[control.upah],n=>n),2)
const idList=['A',buff,sub]
const def=(c)=>c.changes.induk || Object.entries(c.changes).map(([k,v])=>k+' '+v).join(', ') || 'Kontrol'
const matrix=table(['Uji','Perubahan A','Laku Builder','Lolos jual','Struktur','Gagal','Barang','Setara','Selisih','Penalti'],
  candidates.filter(c=>Object.keys(c.changes).length<=1 || maximal.some(([id])=>id===c.id)).map(c=>{
    const r=data(c.id)
    const [structures,,...rest]=stats(r)
    return [c.id,def(c),c.x.induk?'n/a':averageSale(r,'Builder'),c.x.induk?'n/a':enough(r,'Builder'),structures,...rest]
  }))
const ranking=table(['Uji','Langkah bonus','Umur awal','Energi','Hasil','Laku Builder','Lolos jual','Struktur','Gagal','Sehat','Penalti'],
  ranked.filter(c=>!c.x.induk).map(({id,x,sehat,penalty})=>{
    const r=data(id)
    return [id,x.bonusStruktur??0,x.umurBuilder,x.energiBuilder??x.energiAlat,x.hasilBuilder??p.profesi.Builder.hasil,
      averageSale(r,'Builder'),enough(r,'Builder'),sales(r),failures(r),sehat,fmt(penalty,6)]
  }))
const breakdown=table(['Model','Minat','Pemain','Struktur','Lolos struktur','Gagal','Barang','Setara','Selisih','Penalti'],
  cases.flatMap(({id,x,runs})=>p.ukuran.map((k,i)=>[id,rate(x.minat),range[i],...stats(group(runs,k))])))
const jobs=Object.keys(p.profesi)
const perJob=table(['Minat','Profesi','Laku A','Laku B3','Gagal A','Gagal B3','Kas A','Kas B3'],
  a.minat.flatMap(m=>jobs.map(j=>{
    const r=bal('A',m),s=bal(buff,m)
    const cash=r=>fmt(mean(r,t=>t.team[j].perEnergi),2)
    return [rate(m),j,averageSale(r,j),averageSale(s,j),groupScore(r,j),groupScore(s,j),cash(r),cash(s)]
  })))
const distribution=table(['Model','Pemain','Miner','Blacksmith','Jewelcraft','Alchemy','Builder'],
  [control,...Object.keys(a.empat.susunan).map(induk=>({...control,induk}))].flatMap(x=>p.ukuran.map((size,i)=>{
    const v=design(x).p.pasar[size]
    assert.equal(sum(v,n=>n),range[i])
    assert.ok(Math.min(...v)>=2)
    return [x.induk??'A dan B3',range[i],...v,...(x.induk?['di induk']:[])]
  })))
const trouble=[]
for (const {label,id,x,runs} of valid) {
  const categories=new Set(runs.map(t=>p.ukuran.includes(t.size)?t.scenario:t.size))
  const key=t=>p.ukuran.includes(t.size)?t.scenario:t.size
  for (const kind of categories) {
    const z=runs.filter(t=>key(t)===kind)
    trouble.push([id,rate(x.minat),label+' '+kind,z.length,...counts(z),failures(z),sum(z,t=>t.final.boss)+'/'+sum(z,t=>t.final.minatBoss)])
  }
}
const stress=table(['Model','Minat','Skenario','N','Uang','Event','Pasar','Barang','Setara','Insentif','Gagal','Boss'],trouble)
const activity=table(['Minat','Kegiatan','Alat L3 dibeli','Bahan L3 dipakai','Laku Builder','Gagal Builder','Gagal total','Selisih'],
 a.minat.flatMap(m=>a.kegiatan.map(k=>{
   const r=pair(modes,k,m)
   return [rate(m),k,sum(r,t=>t.trials.beli),sum(r,t=>t.trials.habis),averageSale(r,'Builder'),groupScore(r,'Builder'),failures(r),gap(r)]
 })))
const raw=[train,valid,split].map(all)
assert.ok(raw.every(rows=>total(rows)===0))
for (const m of a.minat) {
  assert.ok(idList.every(id=>good(bal(id,m),'insentif')===0))
  assert.equal(enough(bal(buff,m),'Builder'),0)
  assert.ok(mean(bal('A',m),t=>t.penalty)<mean(bal(buff,m),t=>t.penalty))
  assert.ok(mean(bal(buff,m),t=>t.penalty)<mean(bal(sub,m),t=>t.penalty))
}
assert.deepEqual(pair(modes,'tanpa',low),pair(modes,'tanpa',high))
const scorecard=table(['Minat','Model','Struktur laku','Gagal vs upah','Persentase gagal','Selisih'],
 cases.map(({id,x,runs})=>{
   const r=balanced(runs)
   return [rate(x.minat),id,sales(r),failures(r),shareFail(r),gap(r)]
 }))

const small=r=>group(r,'kecil')
const ref=bal('A',high), trial=bal(buff,high), merged=bal(sub,high)
const effect=table(['Kegiatan B3','Gagal pada '+rate(low),'Gagal pada '+rate(high),'Builder gagal pada '+rate(high)],
 [...a.kegiatan].reverse().map(k=>{
   const r=pair(modes,k,high)
   return [k,failures(pair(modes,k,low)),failures(r),groupScore(r,'Builder')]
 }))
const pay=(r,j)=>groupScore(r,j).split('/')[0]
const ratioBest=sum(trial,t=>t.failed)
const volume=rows=>sum(rows,t=>t.trials.habis)
const minSale=rate(limits.lakuMin)
const samples=a.benihValidasi.length
for(const job of ['Blacksmith','Alchemy']) assert.equal(+pay(ref,job)-pay(trial,job),1)
for (const k of a.kegiatan.filter(k=>k!=='latihan')) {
  assert.ok(+pay(pair(modes,'latihan',low),'Builder') < +pay(pair(modes,k,low),'Builder'))
}
assert.equal(uses(control),10)
assert.equal(uses(frozen.jalur1.x),8)
assert.equal(enough(trial,'Builder')+enough(bal(buff,low),'Builder'),0)
const report=`# Saran untuk sore ini · Pertahankan Builder sebagai profesi

**Pertahankan lima profesi seperti pada model A dari TASK-026.** Jalur 1 memperbaiki penjualan Builder, tetapi memperlebar selisih kas antarprofesi. Belum ada buff yang cukup. Dari ${options.length} perubahan yang diuji, hasil terbaik untuk target jual Builder hanya ${most[0][1]} dari ${nTrain} pasar penalaan. Tidak satu pun dari ${all(valid).length.toLocaleString('id-ID')} kasus validasi memenuhi semua syarat ekonomi.

## Apa yang berubah bagi pemain

**Jalur 1 · Builder tetap mandiri.** Pemain tetap menjual penyangga tambang dan tungku bengkel, memperbaiki struktur dan meningkatkan rumah. Varian B3 unggul saat penalaan. Struktur biasa bertahan ${uses(frozen.jalur1.x)} kali pakai termasuk perbaikan, turun dari ${uses(control)}. Miner dan Blacksmith harus membeli pengganti lebih cepat. Pada minat ${rate(high)}, penjualan seluruh produk Builder naik dari ${averageSale(ref,'Builder')} ke ${averageSale(trial,'Builder')}. Tak satu pun pasar seimbang B3 mencapai target ${minSale} untuk Builder.

**Jalur 2 · Builder menjadi satu cabang.** Pemain mengikuti progres induk dan bisa memakai kedua cabangnya. Di Jewelcraft, pemain membuat penyangga untuk Miner atau memurnikan mineral. Blacksmith mengganti tungku dengan pengikat Alchemy. Di Alchemy, pemain membuat tungku untuk Blacksmith atau meracik ekstraktan. Miner mengganti penyangga dengan kristal potong Jewelcraft. Induk menangani perbaikan dan rumah. Keduanya menyisakan empat profesi. Jewelcraft unggul saat penalaan, tetapi penjualan induk ${averageSale(merged,sub)} pada minat ${rate(high)} menyamarkan penjualan struktur ${sales(merged)}.

## Validasi terpisah selama ${p.pekan} minggu

Setiap baris merangkum ${nMarkets} pasar seimbang, dengan ${samples} benih baru yang sama pada setiap ukuran pasar (${range.join(', ')} pemain). Kolom struktur hanya menghitung penyangga dan tungku yang laku. Angka penjualan Builder di atas juga mencakup produk spesialti. Kelompok profesi dan tingkat gagal bila laba per energi tidak melebihi upah atau tidak ada sampel. Selisih kas antarprofesi per energi harus paling tinggi ${bound} di tiap pasar.

${scorecard}

B3 membantu Builder pada minat ${rate(high)}. Kelompok gagal turun dari ${pay(ref,'Builder')} ke ${pay(trial,'Builder')}. Miner naik dari ${pay(ref,'Miner')} ke ${pay(trial,'Miner')} dan Jewelcraft dari ${pay(ref,'Jewelcraft')} ke ${pay(trial,'Jewelcraft')}. Blacksmith dan Alchemy masing-masing membaik satu kelompok. Pada ${range[0]} pemain, kegagalan total naik dari ${failures(small(ref))} ke ${failures(small(trial))}. Saat satu profesi kosong, pekerjaan lanjutan berhenti di seluruh ${nStress} kasus.

---

## Dampak latihan dan pameran

Pada B3, pemain sebelum Legendary bisa memakai alat tingkat lanjutan 3 untuk mendapat EXP tambahan saat mengambil upah. Pameran memberi poin koleksi untuk bahan dan detail tambahan bila memakai alat. Keduanya sukarela.

${effect}

Pameran saja menyerap ${volume(pair(modes,'pameran',high)).toLocaleString('id-ID')} bahan pada minat ${rate(high)}. Menambahkan latihan menurunkan kegagalan total menjadi ${ratioBest}. Pada minat ${rate(low)}, latihan saja memberi hasil terbaik bagi Builder (${groupScore(pair(modes,'latihan',low),'Builder')} gagal, dibanding ${groupScore(pair(modes,'keduanya',low),'Builder')} untuk keduanya). **Asumsi terbesar** ialah pemain yang sama menyukai kedua kegiatan dan bersedia membayar untuk EXP atau poin. Belum ada data pemain.

## Keputusan PO

1. **Pertahankan lima profesi dan ambang asli.** Jalur 1 berdampak kecil pada desain struktur. Angka aus dan perbaikan menunggu Phase 7 (GAME-163/176–182, OQ-028/035/044). Graf OS-LOOP-002 tetap. Tunda B3 karena selisih kas membesar pada kedua tingkat minat (GAME-062/231).
2. **Tunda perubahan sub-profesi.** Jalur 2 berdampak besar. Perlu CR untuk OS-LOOP-001 dan OS-LOOP-002, revisi OQ-027/052, tinjauan OQ-035/036/059 dan perubahan GAME-161–164/201/231/322–335/406/642/653/686/702/933/968. OQ-031/032 tetap berlaku.
3. **Pertahankan arah kedua kegiatan.** Ukur minat masing-masing sebelum menetapkan bonus. Untuk kedua jalur, tambahkan kegiatan ke OS-LOOP-001 lewat CR dan jelaskan efeknya pada GAME-163/223–225/443/763/771 serta OQ-050. Dampaknya sedang. Akses boss tetap sama.

[Metode, susunan pemain dan hasil per pasar](LOG-PUTARAN.md) · Usulan Phase 2
`
output('HASIL-BUILDER.md',report)

const countCases=raw.map(r=>r.length)
const log=`# TASK-027 · Catatan simulasi Builder

[Ringkasan PO](HASIL-BUILDER.md) · Eksplorasi Phase 2, 28 Desember 2026

## Catatan pelaksanaan

- Sebelum uji, Codex menetapkan kontrol A, ambang asli, lima benih penalaan dan sepuluh benih baru, kedua minat, urutan pemilihan dan pembagian pasar di [parameter](parameter.json) dan [rencana](rencana.mjs).
- Langkah 1 dan 2. Sebanyak ${countCases[0]} kasus penalaan × 2, sehat ${total(raw[0])}. Pilihan yang dibekukan di [beku.json](beku.json) ialah ${buff} dan ${sub}. Untuk langkah 4, ${frozen.terbaik.id} menang pada penalaan.
- Langkah 3. Sebanyak ${countCases[1]} kasus validasi × 2, sehat ${total(raw[1])}. Tidak ada pemilihan ulang.
- Langkah 4. Sebanyak ${countCases[2]} kasus tambahan × 2, sehat ${total(raw[2])}. Gabungan menggunakan kembali ${sum(best,b=>balanced(b.runs).length)} kasus validasi yang sama. Berhenti setelah langkah ini.
- Enam pekerja lokal. Setiap pasangan hasil identik. Neraca harian uang, barang per cabang dan tahap, barang langka, koleksi serta nonnegativitas lulus. Pemeriksa membaca ulang ketiga arsip dan membandingkan seluruh kontrol A minat ${rate(high)} penalaan dengan TASK-026 (semuaLokal 16). Kecocokan mencakup ${p.ukuran.length*p.benih.length} pasar lengkap.

## Cara mengulang dan membaca hasil

Dari direktori ini dengan Node.js v24.18.0. Perintah pertama mengulang keempat langkah secara berurutan. Untuk satu tahap tersedia --penalaan, --validasi atau --kegiatan. Perintah kedua hanya membaca dan memeriksa hasil. Opsi --tulis pada perintah kedua membangun ulang kedua laporan sesudah pemeriksaan.

~~~text
node simulasi.mjs
node periksa.mjs
~~~

Arsip [penalaan](penalaan.json.gz), [validasi](validasi.json.gz) dan [kegiatan](kegiatan.json.gz) berisi JSON terkompresi. Setiap entri memuat label, id, parameter x dan runs. Kunci kasus ialah label, id, minat, ukuran, skenario dan benih. Kasus berulang dan varian dengan benih sama tidak independen. Penalaan memakai ${p.benih.join(', ')}. Validasi dan pembandingan kegiatan memakai ${a.benihValidasi.join(', ')}. Tidak ada benih validasi yang dipakai TASK-021–026.

Model menyesuaikan [skrip biaya](../biaya/model.mjs) dan resep A. Upah ${p.upah[control.upah].join('/')}, potongan ${control.biaya}, batas hadiah ${control.batas}, uji event ${p.ujiLanjutan.batas}. Stok awal kosong, ${p.pekan} pekan, pembuka ${p.pekanPembuka} pekan. Harga mengikuti biaya, energi, upah, tambahan harga dan kelangkaan. Batas dan metode TASK-021/022 tetap. Angka sintetis, tanpa klaim rentang aman.

1. Uang setelah pekan pembuka boleh bergeser hingga ${rate(limits.driftMaks)}. Anggaran event paling banyak ${rate(limits.porsiEventMaks)} dari uang pada akhir pembuka. Transaksi barang pasar antarorang minimal ${rate(limits.porsiPasarMin)} dari jumlah transaksi uang.
2. Tiap profesi harus menjual minimal ${minSale} unit produksi termasuk spesialti, menjual kedua cabang dan memenuhi ${rate(limits.terpenuhiMin)} niat produksi di tahap sasaran. Struktur di tabel hanya menghitung penyangga dan tungku semua tahap di pasar lama tanpa hadiah. Penjualan jasa tidak menambah unit terjual.
3. Selisih kas maksimum ${bound} per energi, yaitu ${rate(limits.selisihMaks)} upah rata-rata. Kas mencakup belanja, jasa dan biaya di luar upah. Gagal berarti kelompok profesi × tingkat × pasar tidak mengalahkan upah, termasuk seri dan sampel kosong. Perhitungan atas resep pembanding membebankan biaya alat per siklus. Stok tersisa belum menghasilkan kas (GAME-062/523). Pembelian rekreasi ikut kas, di luar biaya resep.
4. Jumlah pasar sehat didahulukan, lalu penalti rata-rata terendah. Uang, event dan pasar masing-masing bernilai satu jika gagal. Barang memakai bagian pelanggaran dari tiga syarat per profesi. Kesetaraan memakai satu dikurangi batas dibagi selisih bila melampaui batas. Insentif memakai bagian kelompok gagal. Rata-rata keenam nilai hanya panduan pemilihan. Setiap pasar berbobot sama. Saat validasi, A memperoleh penalti lebih rendah pada kedua minat walau B3 mengurangi kelompok gagal.

## 1. Penalaan, Builder mandiri

${nTrain} pasar per pilihan mencakup dua minat dan tiga ukuran. Uji faktorial berawal dari A. Langkah bonus 0, 1, 2, 3, 4, 6, 9 dan 12 menambah satu EXP latihan dan dua poin detail pameran per langkah untuk struktur L3. Bonus tidak mengubah minat atau uang. Umur baru 4/3/2 memberi 10/8/6 pemakaian nominal termasuk perbaikan. Energi 2/1 dan hasil 1/2 per aksi. Setiap perubahan diterapkan juga pada produksi dasar untuk energi dan hasil. Dua masukan wajib tetap berlaku. Tidak ada yang cukup, bahkan untuk syarat penjualan Builder sendiri di semua pasar.

Tabel memuat perubahan tunggal, pemegang rekor penjualan dan kedua sub-profesi. Lolos jual menghitung pasar yang menjual minimal ${minSale} dari seluruh produksi Builder. Rekor ${maximal.map(x=>x[0]).join(', ')} hanya ${most[0][1]}/${nTrain}. Barang dan Setara menghitung pasar yang lolos masing-masing syarat. Tabel lengkap ada di akhir.

${matrix}

## 2. Dua usulan empat profesi

Masing-masing profesi memiliki dua pemasok dan dua pembeli berbeda. [Pemeriksa graf](resep.mjs) memeriksa dua cabang, dua pemasok eksternal, dua konsumen dan jalur dari tiap profesi ke seluruh profesi. Tidak ada pusat menurut ukuran ini. Itu belum menjamin pendapatan setara. Kedua cabang tetap bisa dipakai. Tidak ada profesi pengganti.

| Pemasok | Builder di Jewelcraft | Builder di Alchemy |
| --- | --- | --- |
| Miner | Logam ke Blacksmith, kristal ke Jewelcraft | Sama |
| Blacksmith | Presisi ke Jewelcraft, industri ke Alchemy | Sama |
| Jewelcraft | Mineral murni ke Alchemy, penyangga ke Miner | Mineral murni ke Alchemy, kristal potong ke Miner |
| Alchemy | Pengikat ke Blacksmith, ekstraktan ke Miner | Tungku ke Blacksmith, ekstraktan ke Miner |

- Jewelcraft mengganti Pemotongan kristal dengan Builder. Konstruksi memakai kristal dan Tempa presisi. Perbaikan memakai kristal, rumah memakai kristal dan pengikat. Blacksmith memakai logam dan pengikat. Miner mempertahankan struktur.
- Alchemy mengganti Peracikan pengikat dengan Builder. Konstruksi memakai mineral murni dan Tempa industri. Perbaikan memakai mineral murni, rumah memakai kristal potong dan logam. Miner memakai kristal potong dan ekstraktan. Blacksmith mempertahankan tungku.
- Pemain induk berbagi kas, energi, tingkat dan hasil uji antarcabang. Hanya cabang struktur mengikuti biaya energi, hasil, umur dan tambahan harga Builder A. Hadiah alat pertama untuk profesi tanpa alat berubah menjadi bahan pengganti. Profesi itu memakai struktur tersisa untuk kegiatan. Pameran mengundi lima bahan yang tersisa. Diskon spesialti Builder hilang, efek induk bertahan. Perbaikan dan rumah memakai satu energi jasa menurut pendekatan TASK-026. Ujian akhir, boss dan Mahakarya meminta satu pasokan per profesi tersisa. Efek perubahan ini melekat pada usulan, sehingga perbandingan tidak mengisolasi nama induk.
- Jalur 1 menguji parameter GAME-163/176–182/231/333/362–364. Tinjau OQ-028/035/044/046/052. Jalur 2 mengubah OS-LOOP-001 (contoh kerja, peredaran, pilar) dan OS-LOOP-002 (graf, resep, uji hapus, spesialti). Selain daftar di ringkasan, tinjau GAME-140/149/183/206–211/254/281–282/334–335/401–402/934/969 dan OQ-019/029/060. Revisi OQ-027 memerlukan keputusan PO. OQ-031/032 tidak perlu dibuka kembali.

${distribution}

Pada 10 pemain, anggota ketiga bergantian Beginner dan Legendary. Pada 50 pemain tingkat bergilir. Uji balik menukar penerima pemain sisa di kedua ukuran. Akun tambahan berarti satu akun per profesi di luar jumlah orang. Pada pasar timpang, A dan B3 memakai ${p.pasar.timpang.join('/')}, Jewelcraft ${design(frozen.jalur2.x).p.pasar.timpang.join('/')}. Pada pasar kosong, masing-masing ${p.pasar.kosong.join('/')} dan ${design(frozen.jalur2.x).p.pasar.kosong.join('/')}. Tidak ada pasokan luar.

## 3. Validasi pada benih baru

Setiap baris berikut memuat ${samples} pasar. Kolom Lolos struktur hanya menunjukkan berapa kali struktur sendiri mencapai batas, sebagai pembanding lintas susunan. Penilaian resmi tetap memakai seluruh produksi per profesi.

${breakdown}

### Dampak bagi lima profesi

Tiap pasangan minat dan profesi mencakup ${nMarkets} pasar. Nilai kas per energi dapat negatif karena mencakup pembelian di luar produksi. Selisih rata-rata dihitung dari rentang tiap pasar.

${perJob}

### Skenario buruk dan pemeriksaan pembanding

Kolom Uang sampai Insentif menghitung pasar yang memenuhi tiap syarat. Boss menunjukkan terlaksana dari seluruh niat. Harian memperpendek jeda event. Pada batas nol kondisinya berulang. Uji event menaikkan batas menjadi ${p.ujiLanjutan.batas}. Jarang mengurangi pilihan sukarela mengambil upah. Kosong menghilangkan Builder atau seluruh Jewelcraft termasuk cabang Builder. Tidak ada produksi L1–L3 pada kasus kosong. Tidak ada perdagangan pada skenario hanya upah.

${stress}

## 4. Kegiatan pada B3

Latihan menambah ${control.latihan} EXP sebelum Legendary saat memakai alat L3 untuk work. Pameran memberi sketsa, ${control.bahan} poin untuk bahan L3 dan ${control.pameran} poin tambahan dengan alat L3. Alat aus. Pemain memperkirakan sisa pemakaian dan biaya perbaikan sebelum membeli. Poin tidak dapat diuangkan dan EXP tambahan tidak langsung mengubah tingkat dalam model. Tanpa kegiatan, pembelian alat L3 spekulatif tetap nonaktif seperti A. Kedua minat memberi hasil identik dalam kondisi ini. Setiap baris memuat ${nMarkets} pasar. Alat mencakup produk Blacksmith dan Builder.

${activity}

Asumsi minat bersama dan nilai pribadi dari TASK-025 paling menentukan. Perkiraan sisa pemakaian bergantung pada jangka lima minggu. Kehadiran, keseimbangan akun, harga dan pilihan bahan sintetis. Sampel kecil lebih mudah kehilangan kelompok. Jangan menafsirkan perbedaan ini sebagai prediksi perilaku nyata. Pertanyaan lama mengenai stok GAME-062, pemakaian saat ujian GAME-686/690/694, biaya GAME-970/379, OQ-022 dan OQ-030 tetap terbuka.

## Lampiran penalaan

Urutan penalti dari kecil ke besar. Tidak ada hasil validasi dalam tabel ini.

${ranking}
`
output('LOG-PUTARAN.md',log)
console.log('PASS HASIL-BUILDER.md dan LOG-PUTARAN.md cocok dengan arsip mentah.')
