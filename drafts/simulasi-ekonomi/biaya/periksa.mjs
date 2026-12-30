import assert from 'node:assert/strict'
import { readFileSync,writeFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { jobs, baseParams as p, g } from '../lanjutan/model.mjs'
import { grid, sample, neighbors, choose, reserve } from './pilih.mjs'
import {design} from './resep.mjs'
import { plan as previous } from '../struktur/biaya.mjs'

const file = name => new URL(name,import.meta.url)
const json = name => JSON.parse(readFileSync(file(name+'.json')))
const read = name => JSON.parse(gunzipSync(readFileSync(file(name+'.json.gz'))))
const plan=json('parameter').ASUMSI
const diagnosis=read('diagnosis')
const before=json('../kegiatan/parameter').ASUMSI.benihValidasi
const train = read('penalaan')
const valid = read('validasi')
const frozen = json('beku')
const limits = p.sehatSebelumUji
assert.deepEqual(limits,json('../parameter').ASUMSI.sehatSebelumUji)
assert.deepEqual(p.benih,json('../parameter').ASUMSI.benih)
const earlier = new Set([...p.benih,...p.benihBaru,...before,...previous.benihValidasi,...json('../permintaan/parameter').ASUMSI.benihValidasi])
assert.equal(new Set(plan.benihValidasi.filter(n=>!earlier.has(n))).size,plan.benihValidasi.length)
assert.equal(frozen.length,2)
const base=json('../kegiatan/beku')[0]
const variants=plan.minat.flatMap(minat=>[base,...frozen].map(x=>({...x,minat})))
assert.deepEqual(valid.filter(b=>b.name==='validasi').map(b=>b.x),variants)
assert.deepEqual(valid.filter(b=>b.name==='eventAktif').map(b=>b.x),variants.map(x=>({...x,batas:p.ujiLanjutan.batas})))
assert.deepEqual(diagnosis.map(b=>b.x),plan.pekan.flatMap(pekan=>plan.modal.map(modal=>({...base,pekan,modal}))))
const prior=read('../kegiatan/validasi').find(b=>b.name==='validasi' && b.x.latihan)
assert.deepEqual(base,prior.x)
const sum = (a,f) => a.reduce((n,r) => n+f(r),0)
const mean = (a,f) => sum(a,f)/a.length
const ratio = (a,b) => b ? a/b : 0
const fmt = (v,n=1) => v.toFixed(n).replace('.',',')
const pct = v => fmt(100*v)+'%'
const group = (b,size,scenario='campuran') => b.filter(r => r.size===size && r.scenario===scenario)
const balanced = b => b.filter(t => p.ukuran.includes(t.size) && t.scenario==='campuran')
const id = t => [t.size,t.scenario,t.seed].join('/')
const all = b => b.flatMap(t => t.runs)

for (const [name,data,seeds] of [['diagnosis',diagnosis,before],['penalaan',train,p.benih],['validasi',valid,plan.benihValidasi]]) {
  const report = json(name)
  assert.equal(report.n,all(data).length)
  assert.equal(report.rounds.flatMap(r => r.options).length,data.length)
  for (const {name:label,i,x,runs} of data) {
    const options = report.rounds.find(r => r.name===label).options[i]
    assert.deepEqual(options.x,x)
    assert.equal(options.penalty,mean(runs,t => t.penalty))
    assert.equal(options.sehat,runs.filter(t=>t.sehat).length)
    assert.equal(options.beli,sum(runs,r=>r.trials?.beli??0))
    assert.equal(options.gagal,sum(runs,r=>r.failed))
    assert.equal(options.spread,mean(runs,r=>r.spread))
    for (const [k,n] of Object.entries(options.checks)) assert.equal(n,runs.filter(r=>r.checks[k]).length)
    for (const job of jobs) {
      const rows=runs.flatMap(r=>Object.entries(r.team[job].uji).map(([tier,v])=>v.neto===null||v.neto<=p.upah[x.upah][g.keahlian.indexOf(tier)]))
      assert.equal(options.proporsi[job],rows.filter(Boolean).length/rows.length)
    }
    const full = name==='validasi' && label!=='eventAktif'
    const expected = p.ukuran.flatMap(size => {
      const scenarios = full ? p.skenario : label==='eventAktif' ? ['campuran','harian'] : ['campuran']
      return scenarios.map(scenario => ({size,scenario}))
    })
    if (full) for (const size of ['timpang','kosong']) expected.push({size,scenario:'campuran'})
    assert.deepEqual(runs.map(id),expected.flatMap(s => seeds.map(seed => id({...s,seed}))))
    const specs = design(x).p.profesi
    for (const t of runs) {
      if (data===diagnosis && !i) {
        const {rincian,...rest}=t
        assert.deepEqual(rest,prior.runs.find(r=>id(r)===id(t)))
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
        assert.equal(v.beli,t.need.Builder.laku+t.need.Blacksmith.laku)
        assert.equal(sum(v.buku,b=>b.hits),v.pakai)
        assert.equal(sum(v.buku,b=>b.paid),v.harga+v.rawat)
        assert.equal(v.pulih,v.buku.filter(b=>b.value>=b.paid).length)
        assert.ok(Math.abs(sum(v.buku,b=>b.value)-v.manfaat)<1e-6)
        for (const b of v.buku) {
          const s=Object.values(specs).find(s=>s.cabang.includes(b.item))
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
      assert.equal(h.capacity,(Math.max(specs.Blacksmith.umur,specs.Builder.umur)+p.alat.jatahMandiri*p.alat.tambahanMandiri)*(1+p.alat.jatahProfesi))
      assert.equal(h.minimum,Math.max(sum(rows,v=>v.laku+v.additional),sum(rows,v=>v.laku)+(h.transfer??0)))
      assert.equal(h.tools+h.items,sum(rows,v=>v.laku+v.additional))
    }
  }
}

const rounds=json('penalaan').rounds
assert.deepEqual(choose(rounds),frozen)
const matrix={
  kontrol:[base],
  alat:sample([base],grid(false),plan.sampelAlat),
  alatLokal:neighbors(reserve(rounds.slice(0,2)),grid(false)),
  semua:sample(reserve(rounds.slice(0,3)),grid(true),plan.sampelSemua),
  semuaLokal:neighbors(reserve(rounds.slice(0,4)),grid(true))
}
for (const [i,x] of frozen.entries()) {
  matrix['rentang'+i]=Object.entries({upah:Object.keys(p.upah),biaya:p.potongan,batas:p.batas})
    .flatMap(([k,vs])=>vs.filter(v=>v!==x[k]).map(v=>({...x,[k]:v})))
}
assert.deepEqual(train.map(t=>t.x),Object.values(matrix).flat())
console.log('PASS',all(diagnosis).length,'diagnosis,',all(train).length,'penalaan,',all(valid).length,'validasi. Neraca, ambang, kelompok, pembelian, kontrol TASK-025, benih dan pembekuan cocok.')
const output=(name,body)=>{
  const expected=body.trimEnd()+'\n'
  if (process.argv.includes('--tulis')) writeFileSync(file(name),expected)
  assert.equal(readFileSync(file(name),'utf8').replaceAll('\r\n','\n'),expected,name)
}
const table=(titles,rows)=>[titles,titles.map((_,i)=>i?'---:':'---'),...rows]
  .map(row=>'| '+row.join(' | ')+' |').join('\n')
const cases=valid.filter(b=>b.name==='validasi')
const markets=cases.map(b=>balanced(b.runs))
const names=['Kontrol','A','B']
const label=i=>names[i%names.length]
const fail=runs=>sum(runs,r=>r.failed)
const total=runs=>sum(runs,r=>r.pairs)
const pass=(runs,key)=>runs.filter(t=>t.checks[key]).length
const score=runs=>fmt(mean(runs,r=>r.penalty),4)
const spread=runs=>fmt(mean(runs,r=>r.spread),2)
const moneyLimit=limits.selisihMaks*mean(p.upah[base.upah],v=>v)
const percent=n=>fmt(n*100,0)+'%'
const size=s=>sum(p.pasar[s],n=>n)
const checkNames=Object.keys(markets[0][0].checks)
const tests=['Uang','Event','Pasar','Barang','Setara','Insentif']
const counts=runs=>checkNames.map(k=>pass(runs,k))
const failures=(runs,job)=>runs.flatMap(t=>Object.entries(t.rincian).flatMap(([k,row])=>{
  const [j,tier]=k.split('/')
  if (job && j!==job || row.tambahan===0) return []
  const v=t.team[j].uji[tier]
  const wage=p.upah[t.wage][g.keahlian.indexOf(tier)]
  return [{...row,...v,j,tier,seed:t.seed,size:size(t.size),wage,
    rugi:v.energi ? v.biaya+wage*v.energi-v.terima : null,
    status:!v.energi ? 'kosong' : v.terima<v.biaya ? 'rugi' : 'di bawah atau sama dengan upah'}]
}))
const fields=['seed','size','j','tier','status','energi','wage','bahan','alat','bruto','potongan','terima','neto','rugi','dibuat','laku','pesanan','stok','nilai','tambahan','energiKurang','stokPenuh','masukan']
const csv=[['asal','pekan','modal','minat',...fields].join(',')]
for (const b of [...diagnosis,...cases]) {
  const runs=balanced(b.runs)
  const errors=failures(runs)
  assert.equal(errors.length,fail(runs))
  for (const e of errors) {
    const row={...e,stok:e.sisa.length,nilai:sum(e.sisa,v=>v)}
    csv.push([b.name==='diagnosis'?'TASK-025':label(b.i),b.x.pekan??p.pekan,b.x.modal,b.x.minat,
      ...fields.map(k=>row[k])].join(','))
  }
}
output('kelompok-gagal.csv',csv.join('\n'))
const timeTable=table(['Pekan','Stok','Kelompok','Rugi','Tertinggal','Kosong','Gagal','Tambahan','Selisih'],
  diagnosis.map(({x,runs})=>{
    const e=failures(runs)
    const loss=e.filter(v=>v.status==='rugi').length
    const none=e.filter(v=>!v.energi).length
    return [x.pekan,x.modal,total(runs),loss,e.length-loss-none,none,e.length,sum(e,t=>t.tambahan),spread(runs)]
  }))
const initial=diagnosis[0].runs
const groupCost=table(['Profesi','Gagal','Kosong','Bruto','Bahan','Alat','Potongan','Upah','Kurang','Stok','Tambah','Pesanan'],
  jobs.map(j=>{
    const e=failures(initial,j)
    const energy=sum(e,v=>v.energi)
    const cost=f=>fmt(sum(e,f)/energy,2)
    return [j,e.length,e.filter(v=>!v.energi).length,cost(v=>v.bruto),cost(v=>v.bahan),cost(v=>v.alat),
      cost(v=>v.potongan),cost(v=>v.wage*v.energi),cost(v=>v.rugi),sum(e,v=>v.sisa.length),sum(e,v=>v.tambahan),sum(e,v=>v.pesanan)]
  }))
const byJob=table(['Profesi','Kelompok','Kontrol','A','B','Laku kontrol','Laku A','Laku B','Kas A','Kas B'],jobs.map(j=>{
  const rows=markets.slice(0,3)
  const groups=rows.map(a=>sum(a,t=>Object.keys(t.team[j].uji).length))
  assert.ok(groups.every(n=>n===groups[0]))
  return [j,groups[0],...rows.map(a=>failures(a,j).length),...rows.map(a=>pct(mean(a,t=>t.team[j].laku/t.team[j].produksi))),
    ...rows.slice(1).map(a=>fmt(mean(a,t=>t.team[j].perEnergi),2))]
}))
const overview=table(['Minat','Model',...tests,'Gagal','Selisih','Penalti'],markets.map((runs,i)=>[
  percent(cases[i].x.minat),label(i),...counts(runs),fail(runs)+'/'+total(runs),spread(runs),score(runs)]))
const bySize=table(['Minat','Model','Pemain',...tests,'Gagal','Boss','Penalti'],markets.flatMap((m,i)=>p.ukuran.map(s=>{
  const a=group(m,s)
  return [percent(cases[i].x.minat),label(i),size(s),...counts(a),fail(a)+'/'+total(a),sum(a,r=>r.final.boss)+'/'+sum(a,r=>r.final.minatBoss),score(a)]
})))
const adverse=table(['Minat','Model','Kondisi','Uji',...tests,'Sehat'],valid.flatMap(({x,i,name,runs})=>{
  const event=name==='eventAktif'
  const scenarios=event?['campuran','harian']:[...p.skenario.slice(1),'timpang','kosong']
  return scenarios.map(k=>{
    const a=runs.filter(t=>p.ukuran.includes(t.size)?t.scenario===k:t.size===k)
    return [percent(x.minat),label(i),k+(event?' + '+x.batas:''),a.length,...counts(a),a.filter(r=>r.sehat).length]
  })
}))
const recipe=(x,j)=>{
  const {p,supplier,repair,life}=design(x)
  const s=p.profesi[j]
  const maker=supplier[s.alat]
  const material=sum(Object.entries(s.bahan),([k,n])=>supplier[k].harga.at(-2)*n)
  const tool=maker?(maker.harga.at(-2)+repair(maker))/life(maker.umur):0
  return {s,material,tool,cost:material+tool,life:s.jasa?life(s.umur):null}
}
const core=train.filter(b=>!b.name.startsWith('rentang'))
const range=(vs,format=String)=>[Math.min(...vs),Math.max(...vs)].map(format).join('–')
const recipes=table(['Profesi','Bahan','Alat','Biaya','Uji biaya','Energi','Hasil','Harga L3','Uji harga'],jobs.map(j=>{
  const {s,material,tool,cost}=recipe(frozen[0],j)
  const trials=core.map(b=>recipe(b.x,j))
  return [j,material,fmt(tool,2),fmt(cost,2),range(trials.map(v=>v.cost),n=>fmt(n,2)),s.energi,s.hasil,s.harga.at(-1),range(trials.map(v=>v.s.harga.at(-1)))]
}))
const inputs=table(['Model','Profesi','Masukan per jalur bahan','Energi','Hasil','Tambahan','Umur penuh','Biaya L3','Harga L3'],[base,...frozen].flatMap((x,i)=>jobs.map(j=>{
  const {s,life,cost}=recipe(x,j)
  return [label(i),j,Object.values(s.bahan).join(' + '),s.energi,s.hasil,percent(s.tambahan),life??'n/a',fmt(cost,2),s.harga.at(-1)]
})))
const bestRounds=table(['Putaran','Varian','Indeks','Gagal','Barang','Setara','Penalti'],rounds.slice(0,5).map(r=>{
  const o=r.options.slice().sort((a,b)=>b.sehat-a.sehat||a.penalty-b.penalty)[0]
  assert.equal(r.best,o.i)
  return [r.name,r.options.length,o.i,o.gagal,o.checks.barang,o.checks.setara,fmt(o.penalty,4)]
}))
const sensitivity=table(['Model','Faktor','Nilai uji','Lolos uang dan event di semua pasar'],frozen.flatMap((x,i)=>
  ['upah','biaya','batas'].map(k=>{
    const values=[x,...matrix['rentang'+i].filter(v=>v[k]!==x[k])]
    const adequate=v=>train.find(b=>JSON.stringify(b.x)===JSON.stringify(v)).runs.every(t=>t.checks.uang&&t.checks.event)
    const show=v=>k==='upah'?p.upah[v[k]].join('/'):v[k]
    return [label(i+1),k,values.map(show).join(', '),values.filter(adequate).map(show).join(', ')]
  })))
const oldFirst=json('../hasil').runs
const oldValidation=['lanjutan','struktur','permintaan','kegiatan'].map(dir=>{
  const runs=read('../'+dir+'/validasi')
  assert.ok(all(runs).every(t=>t.sehat===false))
  assert.ok(json('../'+dir+'/penalaan').rounds.every(r=>r.options.every(o=>o.sehat===0)))
  return runs.filter(b=>b.name==='validasi').map(b=>balanced(b.runs))
})
assert.ok(oldFirst.every(t=>t.sehat===false))
const [second,third,fourth]=oldValidation
const perakit=read('../struktur/penalaan').filter(b=>['pilihan','enam'].includes(b.name))
  .map(b=>group(b.runs,'kecil'))
const boss=fourth.map(b=>group(b,'kecil'))
const legacy=rows=>fail(rows)+'/'+total(rows)
const duel=rows=>sum(rows,r=>r.final.boss)+'/'+sum(rows,r=>r.final.minatBoss)
const approved=rows=>pass(rows,'uang')+'/'+rows.length
const baselineErrors=failures(initial)
assert.equal(baselineErrors.length,281)
assert.equal(sum(baselineErrors,e=>e.j==='Blacksmith'||e.j==='Builder'?1:0),188)
assert.ok([...all(train),...all(valid)].every(t=>!t.sehat))
const extra=baselineErrors.reduce((n,v)=>n+v.tambahan,0)
const stock=sum(baselineErrors,e=>e.sisa.length)
const withoutFees=baselineErrors.filter(e=>e.energi && e.potongan>e.rugi).length
const [control,A,B]=markets
const work=cases[1].runs.filter(t=>t.scenario==='work')
const daily=valid.find(b=>b.name==='eventAktif'&&b.i===1).runs.filter(t=>t.scenario==='harian')
const active=valid.find(b=>b.name==='eventAktif'&&b.i===1).x.batas
const paid=pass(daily,'event')
const configA=frozen[0]
const charges=p.upah[configA.upah].join('/')
const life=recipe(configA,'Builder').life
const delta=j=>percent(recipe(configA,j).s.tambahan)
const chosen=frozen.map(x=>core.find(b=>JSON.stringify(b.x)===JSON.stringify(x)))
const frozenTable=table(['Model','Asal','Indeks','Gagal',...tests,'Penalti'],chosen.map(({name,i,runs},j)=>
  [label(j+1),name,i,legacy(runs),...counts(runs),score(runs)]))
const alone=markets.map(m=>m.filter(t=>t.checks.insentif).length)
assert.ok(alone.every(n=>n===0))
for (const b of [A,B]) assert.ok(b.every(t=>t.team.Builder.laku/t.team.Builder.produksi<limits.lakuMin))
assert.ok(mean(A,t=>t.penalty)<mean(control,t=>t.penalty)&&mean(A,t=>t.penalty)<mean(B,t=>t.penalty))
assert.ok(markets[4].every(r=>!r.checks.barang))
assert.equal(approved(perakit[0]),'5/5')
assert.equal(approved(perakit[1]),'0/5')
assert.ok(frozen.every(x=>x.upah===base.upah && x.biaya===base.biaya && x.batas===base.batas))
const baselineShort=baselineErrors.filter(e=>e.energi && e.terima>=e.biaya).length
const noSample=baselineErrors.filter(e=>!e.energi).length
const costLoss=baselineErrors.length-baselineShort-noSample
const casesByInterest=table(['Minat','Model','Gagal dari '+total(A),'Barang','Setara','Selisih'],markets.map((m,i)=>
  [percent(cases[i].x.minat),label(i),fail(m),pass(m,'barang'),pass(m,'setara'),spread(m)]))
const log=`# TASK-026. Biaya produksi dan penjualan

Eksplorasi Phase 2. Claude menulis brief dan Codex menjalankan empat langkah di worktree ini. Semua perubahan angka dan kegiatan berstatus **USULAN ATURAN**. [Parameter](parameter.json), [kontrol](../kegiatan/beku.json), [model harga dan stok TASK-024](../permintaan/LOG-PUTARAN.md) dan [ambang asli](../parameter.json) menjadi acuan. Tidak ada keputusan GDD.

## 1. Mengapa produksi kalah dari upah

Codex mengulang gabungan TASK-025 untuk ${initial.length} pasar seimbang dengan benih ${before.join(', ')}. Semua keluaran lama identik setelah mengeluarkan kolom tambahan rincian. Satu kelompok berarti satu profesi dan tingkat keahlian pada satu ukuran dan benih. Perubahan tingkat saat ujian bisa menambah kelompok. Produksi lintas, L1, L2, L3 dan L3 berturut-turut menjadi pembanding Beginner hingga Legendary (GAME-062, GAME-461). Hanya penjualan aktual yang memberi penerimaan (GAME-523–524).

[CSV per kelompok gagal](kelompok-gagal.csv) memuat diagnosis dan validasi campuran seimbang. Saring asal TASK-025, pekan 5, modal 0 untuk ${baselineErrors.length} kegagalan awal. Kolom rugi mengukur kekurangan terhadap upah untuk semua energi produksi pembanding. Nilai nol masih gagal. Kolom neto menghitung penerimaan setelah potongan dikurangi bahan dan alokasi alat, dibagi energi. Kolom nilai menjumlahkan harga penawaran sisa setelah potongan hipotetis. Nilai itu tidak masuk saldo. Kolom energiKurang, stokPenuh dan masukan menghitung percobaan produksi pembanding yang terhenti karena energi, batas stok atau ketersediaan dan keterjangkauan masukan. Satu akun dapat mencoba berulang kali.

${groupCost}

Kolom Bruto sampai Kurang memakai jumlah uang dibagi total energi kelompok gagal yang berproduksi. Kurang = bahan + alat + potongan + upah pembanding dikurangi bruto, sebelum pembulatan. Biaya alat membagi harga beli dan perbaikan nominal sepanjang siklus. Builder tidak memakai alat pada resep. Sebanyak ${costLoss} kelompok rugi, ${baselineShort} menutup biaya tetapi tidak melampaui upah, ${noSample} tidak menghasilkan sampel. Jika hanya potongan penjual dihapus, ${withoutFees} kelompok akan unggul bila harga, pembelian dan biaya lain tetap. Ini hitungan pembukuan dan tidak mengubah model.

Stok menghitung unit tersisa. Tambah menunjukkan jumlah penjualan tambahan paling sedikit agar setiap kelompok bersampel unggul, mulai dari penawaran termahal. Perlu ${extra} dari ${stock} unit yang tersisa. Semua kelompok bersampel dalam diagnosis akan unggul jika seluruh hasilnya laku karena model memasang harga di atas biaya berikut upah. Ini batas optimistis, pembeli memilih yang termurah dan belum tentu ada. Pesanan menghitung penjualan kelompok melalui permintaan eksplisit yang terpenuhi (GAME-547–550), di luar pembelian langsung. Gabungan hanya membuka permintaan barang L3 nonalat. Nol pesanan terpenuhi tidak membuktikan tidak ada minat. Lihat detail.pesan, bayar dan kembali per pasar dalam arsip. Jangan menambahkan kehilangan penerimaan akibat stok ke biaya sekali lagi.

### Stok awal dan lama pengamatan

${timeTable}

Stok 1 berarti satu unit dasar per cabang per akun lama, disertakan dalam neraca awal tanpa penerbitan uang. Penjual menerima uang bila laku tetapi unit bawaan tidak dihitung sebagai produksi atau penjualan resep baru. Di sini Tambahan adalah unit, Selisih adalah rata-rata jarak kas antarprofesi per energi. Menambah stok awal tidak mengatasi kegagalan lima minggu. Memperpanjang waktu mengurangi kelompok gagal pada kedua kondisi tetapi tidak menghapusnya. Pemain memperkirakan pemakaian alat sampai akhir periode, sehingga mengubah lama pengamatan juga mengubah keputusan pembelian. Ini simulasi terpisah dengan benih sama. Hanya lima minggu tanpa stok awal dipakai untuk penilaian. Batas perubahan uang empat minggu tidak ditafsirkan untuk jangka panjang.

## 2. Penalaan sebelum validasi

Kontrol memakai gabungan latihan dan pameran, harga berdasarkan biaya, upah ${charges}, potongan ${base.biaya}, hadiah ${base.batas}, minat ${percent(base.minat)}. Lihat [keputusan pembelian dan risiko](../kegiatan/LOG-PUTARAN.md). Lima benih ${p.benih.join(', ')} berlaku di setiap ukuran. Tiap kasus menguji enam syarat dengan ambang asli. Peringkat mengutamakan jumlah pasar sehat, lalu rata-rata penalti TASK-022 yang lebih kecil. Penalti merata-ratakan kegagalan uang, event dan pangsa, bagian syarat barang yang gagal, bagian selisih kas di atas toleransi serta bagian kelompok gagal. Setiap pasar berbobot sama. Jumlah kelompok gagal gabungan memberi bobot lebih besar pada pasar besar.

Codex mengambil sampel kombinasi dengan pengacakan tetap. Setiap parameter punya peluang separuh untuk diundi dari daftarnya, selebihnya mengikuti induk. Tahap alat menyilangkan jumlah masukan, hasil, energi, tambahan harga dan daya tahan masing-masing pembuat alat. Tahap semua juga mengubah bahan, hasil, energi dan harga tiga pemasok karena kegagalan Blacksmith meningkat pada perbaikan lokal tahap pertama. Setiap tahap lokal mengubah satu parameter di sekitar maksimal ${plan.induk} induk terbaik yang memenuhi uang, event dan pangsa. Pencarian tidak mencakup semua kombinasi. Beberapa kasus mengulang kondisi yang sama.

${bestRounds}

Indeks mulai dari nol dalam [ringkasan penalaan](penalaan.json). Pemenang putaran bisa gagal syarat pemilihan. Di antara pilihan berbeda yang memenuhi uang, event dan pangsa pada seluruh pasar, A memakai peringkat utama. B meminimalkan kenaikan terburuk pada proporsi kelompok gagal per profesi dibanding kontrol, lalu jumlah kelompok gagal, lalu peringkat utama. Kandidat berbeda dari kontrol. Uji satu faktor tidak ikut memilih. Dari ${all(train).length} kasus penalaan termasuk rentang, tidak ada yang sehat.

${frozenTable}

### Angka [kandidat beku](beku.json)

${inputs}

${recipes}

Tabel kedua memakai A. Biaya dan harga dalam uang permainan. Harga acuan menghitung satu tahap masukan di bawah hasil, dengan upah tertinggi, sebelum premi kelangkaan. Biaya per resep mencakup bahan dan satu kali keausan alat bila diperlukan. Harga per unit dimulai dari potongan ditambah satu di atas pembulatan turun biaya dan upah energi dibagi jumlah hasil. Tambahan harga berlaku dari lintas sampai L3, dibulatkan ke satuan terdekat. Saat bertransaksi, pemain menggunakan biaya aktual dan upah sesuai tingkat dengan batas bawah per tahap, lalu premi kelangkaan hingga ${percent(base.premi)} sebelum pembulatan. Harga satuan berlaku juga untuk penjualan hasil resep massal per unit. Ini perilaku penjual sintetis, tanpa kewajiban harga pada GAME-522.

Kolom uji biaya dan harga menunjukkan minimum dan maksimum acuan L3 dari kontrol dan pencarian resep, tanpa uji upah, potongan atau hadiah terpisah. Harga mahal juga mencakup kombinasi yang gagal. Kebutuhan kedua jalur tetap (GAME-206–208, GAME-228, GAME-281–282, GAME-321–335, GAME-340). Alat baru dapat dipakai ${plan.alat.umurBuilder.join('/')} kali sebelum perbaikan. Satu kali perbaikan profesi dan dua pemulihan mandiri masing-masing satu penggunaan memberi umur nominal penuh. Bonus dapat mengubah pemakaian aktual (GAME-161–165, GAME-176–183). Model tidak menguji semua ciri profesi GAME-231 seperti jeda Jewelcraft.

${sensitivity}

Perubahan satu faktor dari kandidat dengan lainnya tetap. Biaya di sini potongan per transaksi. Batas adalah anggaran per permintaan, nol mematikan permintaan berbayar. Tidak ada rentang aman untuk seluruh syarat.

## 3. Validasi sesudah pembekuan

Benih baru ${plan.benihValidasi.join(', ')} terpisah dari semua benih simulasi terdahulu dan penalaan. Tidak ada pemilihan ulang. Kas mengukur aliran bersih di luar upah termasuk belanja, per energi produksi dan jasa. Kas negatif tidak berarti saldo negatif. Setara mensyaratkan selisih tertinggi dan terendah dalam satu pasar paling besar ${fmt(moneyLimit,2)}. Barang menuntut kedua cabang laku, sedikitnya ${percent(limits.lakuMin)} unit tiap profesi terjual dan ${percent(limits.terpenuhiMin)} rencana non-dasar tercapai. Insentif menuntut setiap kelompok unggul.

${overview}

Kolom syarat menghitung pasar yang memenuhi. Tabel berikut memisahkan ukuran, sepuluh pasar setiap baris. Boss menghitung pertarungan terlaksana dibanding rencana (GAME-933).

${bySize}

### Per profesi pada minat ${percent(base.minat)}

${byJob}

Kontrol, A dan B menghitung kelompok gagal. Laku dan Kas memakai rata-rata antarpercobaan. Pada A, Jewelcraft dan Alchemy lebih sering gagal daripada kontrol. Pada B, jumlah gagal membaik di semua profesi tetapi kas Builder turun paling jauh. Kedua kandidat gagal ambang penjualan Builder di setiap pasar seimbang pada minat ini.

### Skenario buruk

Baru berarti pemula, legendary menyeragamkan tingkat, duaTingkat memasangkan Beginner dan Legendary, ganda menambah akun tiap profesi, work hanya mengambil upah, jarang menurunkan peluang mengambil upah, harian mempersingkat jeda event. Timpang dan kosong menguji kekurangan dan ketiadaan Builder pada 50 pemain. Harian tanpa hadiah mengulang kondisi tanpa permintaan berbayar. Tanda + menunjukkan uji tambahan dengan anggaran positif per permintaan. Nol dari ${all(valid).length} kasus validasi sehat, termasuk kontrol dan kondisi berulang.

${adverse}

## 4. Kepekaan minat dan batas bukti

Pada benih yang sama, ketika minat turun dari ${percent(base.minat)} ke ${percent(plan.minat[1])}, kelompok gagal A berubah dari ${fail(A)} menjadi ${fail(markets[4])}, B dari ${fail(B)} menjadi ${fail(markets[5])}. Model memakai satu undian minat untuk latihan dan pameran per akun lama yang memenuhi syarat. Kedua perubahan terjadi bersamaan. Hasil tidak mengukur minat koleksi secara terpisah dari keinginan memperoleh EXP. Nilai pribadi, antisipasi pembelian, kehadiran, harga dan perbaikan bersifat sintetis. Simulasi tidak membuktikan durasi sesi, pencegahan kolusi atau keseimbangan jangka panjang.

Tidak ada OPEN QUESTION baru. Penilaian stok GAME-062, pasokan ujian GAME-686/690/694, energi dan jeda GAME-970/379, OQ-022 dan OQ-030 mengikuti [catatan sebelumnya](../permintaan/LOG-PUTARAN.md). Register tetap. Putaran berakhir di sini.

### Reproduksi

Dari root worktree, jalankan perintah berikut dengan Node.js tanpa dependensi tambahan.

    node drafts/simulasi-ekonomi/biaya/simulasi.mjs
    node drafts/simulasi-ekonomi/biaya/periksa.mjs

Opsi --penalaan menjalankan diagnosis dan penalaan lalu menyimpan kandidat. Opsi --validasi membaca dan memeriksa pilihan beku dahulu. Arsip diagnosis.json.gz, penalaan.json.gz dan validasi.json.gz menyimpan hasil mentah. Setiap kasus berjalan dua kali dengan pemeriksaan harian, maksimal enam pekerja dengan cadangan CPU dan RAM. Pemeriksa membaca ulang arsip, mencocokkan kontrol, matriks, benih, pembelian, neraca, biaya, enam syarat, penalti dan laporan. Opsi --tulis membangun ulang CSV dan kedua laporan. [Ringkasan PO](HASIL-PAGI.md) merujuk hasil TASK-021–025 dari arsip masing-masing.
`
output('LOG-PUTARAN.md',log)

const poProfessions=table(['Profesi','Kelompok','Gagal awal','Gagal A','Gagal B','Laku A'],jobs.map(j=>[
  j,sum(A,t=>Object.keys(t.team[j].uji).length),...[control,A,B].map(a=>failures(a,j).length),
  pct(mean(A,t=>t.team[j].laku/t.team[j].produksi))]))
const toolLife=recipe(base,'Builder').life
const wages=Object.values(p.upah)
const report=`# Lima profesi masih membutuhkan pembeli

**Belum lolos.** Dalam ${all(valid).length} kasus validasi TASK-026, tidak ada yang memenuhi keenam syarat. A paling dekat menurut gabungan enam syarat. Pada minat ${percent(base.minat)}, lebih banyak kelompok mengalahkan upah, tetapi Builder hanya menjual rata-rata ${pct(mean(A,t=>t.team.Builder.laku/t.team.Builder.produksi))} dari produksinya. Batasnya ${percent(limits.lakuMin)} di tiap pasar. Belum ada rentang aman.

## Hasil enam putaran

- **TASK-021–023.** Semua ${oldFirst.length} uji awal gagal. Setelah penyesuaian biaya, ${legacy(second[0])} kelompok pada pilihan utama TASK-022 tetap kalah atau seri dengan upah, termasuk yang tanpa sampel. Setelah harga mengikuti biaya dan stok, hasil TASK-023 masih ${legacy(third[0])}. Dengan 10 pemain, lima profesi lolos batas uang ${approved(perakit[0])} kali, enam dengan Perakit ${approved(perakit[1])} kali.
- **TASK-024–025.** Mewajibkan alat atau bahan lanjutan tingkat tiga (L3) untuk boss menurunkan pertarungan terlaksana dari ${duel(boss[0])} ke ${duel(boss[1])} rencana pada 10 pemain. Latihan dan pameran mendorong penjualan tanpa syarat itu. Dari ${total(initial)} kelompok, ${fail(initial)} gagal. Sebanyak ${costLoss} rugi, ${baselineShort} menutup biaya tanpa mengalahkan upah dan ${noSample} tanpa sampel.
- **TASK-026.** Dengan stok awal kosong, memperpanjang pengamatan dari ${p.pekan} ke ${plan.pekan.at(-1)} minggu masih menyisakan ${fail(diagnosis[4].runs)} kelompok gagal. Stok dasar sejak awal menyisakan ${fail(diagnosis[1].runs)} dalam lima minggu. Penalaan biaya pada lima benih menghasilkan ${all(train).filter(t=>t.sehat).length}/${all(train).length} kasus sehat. Codex membekukan A dan B sebelum validasi.

## Validasi lima minggu pada sepuluh benih baru

Setiap baris mencakup ${A.length} pasar seimbang berukuran ${p.ukuran.map(size).join(', ')} pemain. Kontrol mengulang gabungan TASK-025 pada benih baru. Satu kelompok adalah satu profesi dan tingkat dalam satu pasar. Barang menghitung pasar yang memenuhi target penjualan kedua cabang dan mencapai minimal ${percent(limits.terpenuhiMin)} rencana produksi di tiap profesi. Setara menghitung pasar dengan selisih kas antarprofesi maksimal ${fmt(moneyLimit,2)} per energi. Kolom Selisih menunjukkan rata-ratanya.

${casesByInterest}

Pada minat ${percent(base.minat)}, A memenuhi batas uang, anggaran event dan perdagangan antarpemain di semua pasar. B menyisakan lebih sedikit kegagalan, tetapi memperlebar selisih kas. Tidak ada pasar yang semua kelompoknya mengalahkan upah. Minat merupakan asumsi terbesar. Model menganggap orang yang sama menyukai latihan dan koleksi.

${poProfessions}

Pada minat ${percent(base.minat)}, Gagal awal menghitung kegagalan kontrol. A membantu kedua pembuat alat, tetapi Jewelcraft dan Alchemy lebih sering tertinggal. Saat semua hanya mengambil upah, batas uang A lolos ${approved(work)} kali.

---

## Kegiatan pemain

**Usulan Phase 2.** Pemain tetap bisa ikut tanpa alat L3. Saat mengambil upah sebelum Legendary, pemain bisa memakai alat untuk mendapat tambahan ${base.latihan} EXP profesi. Saat berproduksi, pemain mendapat sketsa. Menyerahkan bahan L3 memberi ${base.bahan} poin pameran dan memakai alat memberi ${base.pameran} poin detail tambahan. Alat ikut aus. Pemain membeli jika manfaatnya diperkirakan menutup harga dan perbaikan. Poin hanya untuk koleksi (GAME-163, GAME-223–225, GAME-443, GAME-763, GAME-771).

## Angka terbaik untuk perbandingan, kandidat A

- **Upah** Beginner hingga Legendary ${charges} per energi. Delapan susunan yang diuji merentang dari ${wages[0].join('/')} hingga ${wages[3].join('/')}.
- **Potongan pasar** ${configA.biaya} per transaksi. Nilai uji ${p.potongan.join(', ')}. **Batas hadiah uang** ${configA.batas} per permintaan event, rentang uji ${range(p.batas)}. Saat batas ${active} berlaku setiap hari, hanya ${paid}/${daily.length} pasar memenuhi anggaran (GAME-524, GAME-554–555).
- **Umur alat** naik dari ${toolLife} ke ${life} pemakaian termasuk perbaikan, diuji ${plan.alat.umurBuilder.map(n=>design(configA).life(n)).join('/')} kali. Penjual menambah ${delta('Blacksmith')} untuk Blacksmith dan ${delta('Builder')} untuk Builder pada harga berbasis biaya, sebelum penyesuaian kelangkaan. Tambahan yang diuji ${plan.alat.tambahanBuilder.map(percent).join(', ')}.

${recipes}

Bahan dan Alat menunjukkan biaya acuan satu resep L3, termasuk alokasi perbaikan. Hasil adalah jumlah unit per resep, harga per unit. Rentang uji mencakup pilihan yang gagal. Harga transaksi bisa berbeda. Pada A, setiap jalur bahan memerlukan satu unit. Kedua jalur masukan tetap berlaku (GAME-208, GAME-282, GAME-321–335).

## Tiga keputusan untuk PO, berurutan

1. **Tunda penetapan angka.** Pertahankan syarat setiap kelompok mengalahkan upah dengan penjualan nyata dan batas selisih kas (GAME-062, GAME-231, GAME-523).
2. **Ukur minat latihan dan koleksi secara terpisah** sebelum memilih kegiatan. Pada minat ${percent(plan.minat[1])}, jumlah kelompok gagal A naik dari ${fail(A)} ke ${fail(markets[4])}.
3. **Pertahankan lima profesi dan akses boss saat ini.** Tunda Perakit dan syarat wajib L3 (GAME-201, GAME-933).

[Log dan hasil tiap pasar](LOG-PUTARAN.md) · [Rincian kelompok gagal](kelompok-gagal.csv)
`
output('HASIL-PAGI.md',report)
console.log('PASS arsip TASK-021–025, kelompok-gagal.csv, LOG-PUTARAN.md dan HASIL-PAGI.md cocok.')
