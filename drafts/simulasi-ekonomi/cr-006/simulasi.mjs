// Eksperimen lokal CR-006. Hanya dua modul model S0 di memori yang diinstrumentasi.
import {registerHooks} from 'node:module'
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'

const here=p=>new URL(p,import.meta.url)
const market=here('../minat-rendah/model.mjs').href
const products=here('../bahan-mentah/barang.mjs').href
const archived=JSON.parse(gunzipSync(readFileSync(here('../minat-rendah/utama-S0.json.gz'))))
const blocks=archived.filter(b=>b.label==='utama' && [0.25,0.65].includes(b.x.minat))
const jobs=blocks.flatMap(b=>b.runs.filter(r=>r.scenario==='campuran' && ['sedang','besar'].includes(r.size))
  .map(r=>({x:b.x,baseline:r})))
assert.equal(jobs.length,40)
function edit(text,anchor,body){
  assert.equal(text.split(anchor).length,2,anchor)
  return text.replace(anchor,()=>body)
}
const hooks=registerHooks({load(url,context,next){
  const loaded=next(url,context)
  if(url!==market && url!==products)return loaded
  let src=loaded.source.toString().replaceAll('\r','')
  if(url===products){
    src=edit(src,'if (a.rak.K===before) return',`if (a.rak.K===before) {
      assert.ok(own(k) && ['Blacksmith','Jewelcraft'].includes(a.job))
      // Guliran risiko sudah tersedia sebelum pembelian dalam S0.
      if (x.uji.tanpaKit(roll,cfg.tanpaK)) {
        a.raw[k]=held+x.jumlah
        created[k]+=x.jumlah
        data.sumber[k]=(data.sumber[k]??0)+x.jumlah
        a.stats.baru.hadiah+=x.jumlah
      }
      return
    }`)
    assert.equal(src.split('stats.K.menang*x.jumlah').length,3)
    src=src.replaceAll('stats.K.menang*x.jumlah','(stats.K.menang+x.uji.gratis)*x.jumlah')
    src=edit(src,'stats[k].dibuat+=n',`stats[k].dibuat+=n
    x.uji.aksi(a,day(),k)`)
  }else{
    src=edit(src,'b.stats.laku++',`b.stats.laku++
      x.uji.jual(b.job,price-charge)`)
    src=edit(src,'spend(a,energy)\n    if (!buff)',`spend(a,energy)
    if (!buff) x.uji.aksi(a,day,'graf')
    if (!buff)`)
    src=edit(src,'a.lessons++',`a.lessons++
    x.uji.aksi(a,day,'work')`)
  }
  return {...loaded,source:src}
}})
const {simulate,random}=await import(market)
hooks.deregister()

function run({x,baseline},risk,extra){
  const {scenario,size,seed}=baseline
  assert.ok(x.jenis==='sendiri' && !x.jual && x.jumlah===2)
  const choice=random(seed^0x571bc)
  const records=new Map(),net={Miner:0,Builder:0}
  const uji={
    miss:0,attempts:0,success:0,gratis:0,
    tanpaKit(roll,odds){
      assert.equal(odds,0.35)
      this.miss++
      if(choice()>=risk)return false
      this.attempts++
      if(roll>=odds)return false
      this.success++
      if(extra)this.gratis++
      return extra
    },
    aksi(a,day,kind){
      if(a.job!=='Builder')return
      if(!records.has(a.owner))records.set(a.owner,[])
      records.get(a.owner).push([day+1,kind])
    },
    jual(job,value){if(Object.hasOwn(net,job))net[job]+=value}
  }
  const r=simulate({scenario,size,seed,x:{...x,uji}})
  delete r.need;delete r.demandFloor;delete r.trials.buku
  if(!extra||!risk)assert.deepEqual(JSON.parse(JSON.stringify(r)),baseline)
  const {sumber,stats,dipakai,dijual}=r.baru
  const total=Object.values(sumber).reduce((a,b)=>a+b,0)
  assert.equal(total,2*(stats.K.menang+uji.gratis))
  assert.equal(dijual,0)
  assert.ok(dipakai<=total && stats.K.menang<=stats.K.beli)
  assert.equal(records.size,r.team.Builder.akun)
  const people=[...records].map(([id,trace])=>({id,trace}))
  for(const k of x.barang)assert.equal(people.flatMap(a=>a.trace).filter(t=>t[1]===k).length*x['unit'+k],stats[k].dibuat)
  const row={seed,size,interest:x.minat,risk,extra,missing:uji.miss,attempts:uji.attempts,success:uji.success,
    free:uji.gratis*2,total,used:dipakai,kit:stats.K.beli,kitWin:stats.K.menang,miner:r.team.Miner.laku,
    builder:r.team.Builder.laku,minerNet:net.Miner,builderNet:net.Builder,
    healthy:r.sehat,checks:r.checks,logam:sumber['logam/dasar']??0,kristal:sumber['kristal/dasar']??0}
  return {row,people}
}

const sum=(a,key)=>a.reduce((s,t)=>s+t[key],0)
const t1=[],t2=[],trace=[]
const risks=[0,0.25,0.5,1]
for(const job of jobs){
  const base=run(job,1,false)
  for(const risk of risks){
    const paired=run(job,risk,true)
    if(!risk)assert.deepEqual(paired.people,base.people)
    // Ulangi keputusan tanpa pembelian pada jejak tetap, tanpa umpan balik pasar.
    const fixed=risk===1?base:run(job,risk,false)
    assert.deepEqual(fixed.people,base.people)
    t1.push({approved:fixed.row,alternative:paired.row,fixedAdditional:fixed.row.success*2})
  }
  for(const {id,trace:seq} of base.people){
    const {seed,size,interest}=base.row
    trace.push({seed,size,interest,id,seq})
    // Indeks EXP hipotetis. Bandingkan jalur yang sama tanpa mengubah jadwal S0.
    for(const exposure of [0,0.5,1])for(const bonus of [0.1,0.25,0.5]){
      const active=random(seed^0xb055^(id*719))
      let approved=0,alternative=0,eligible=0,extra=0
      const first=[null,null],counts={K:0,B:0,P:0,R:0}
      for(const [day,k] of seq){
        const on=active()<exposure
        if(k==='graf'||k==='work'){
          const xp=1+(k==='graf'&&on?bonus:0)
          approved+=xp;alternative+=xp
        }else{
          assert.ok(Object.hasOwn(counts,k))
          counts[k]++
          eligible++
          if(on){alternative+=bonus;extra++}
        }
        if(approved>=24-1e-8)first[0]??=day
        if(alternative>=24-1e-8)first[1]??=day
      }
      assert.ok(Math.abs(alternative-approved-extra*bonus)<1e-7)
      assert.ok((first[0]??Infinity)>=(first[1]??Infinity))
      if(!exposure)assert.equal(approved,alternative)
      t2.push({seed,size,interest,id,exposure,bonus,eligible,extra,counts,approved,alternative,first})
    }
  }
}
assert.equal(trace.length,600)
const summary={t1:[],t2:[]}
for(const risk of risks){
 const group=t1.filter(o=>o.approved.risk===risk)
 const rows=group.map(o=>o.approved),alt=group.map(o=>o.alternative)
 const metrics={}
 for(const k of ['missing','attempts','success','free','total','used','kit','kitWin','miner','builder','minerNet','builderNet','healthy','logam','kristal']){
   const delta=rows.map((o,i)=>o[k]-alt[i][k])
   metrics[k]=[sum(rows,k),sum(alt,k),delta.filter(x=>x>0).length,delta.filter(x=>x<0).length]
 }
 summary.t1.push({risk,fixed:sum(group,'fixedAdditional'),...metrics})
}
for(const exposure of [0,0.5,1])for(const bonus of [0.1,0.25,0.5]){
 const rows=t2.filter(o=>o.exposure===exposure && o.bonus===bonus)
 const reached=rows.filter(o=>o.first.every(d=>d!==null))
 const days=[0,1].map(i=>reached.reduce((s,t)=>s+t.first[i],0)/reached.length)
 summary.t2.push({exposure,bonus,eligible:sum(rows,'eligible'),extra:sum(rows,'extra'),
   approved:sum(rows,'approved')/rows.length,alternative:sum(rows,'alternative')/rows.length,
   both:reached.length,onlyAlt:rows.filter(o=>o.first[0]===null&&o.first[1]!==null).length,
   earlier:reached.filter(o=>o.first[0]>o.first[1]).length,days})
}
const json=JSON.stringify({summary,t1,t2,trace})
if(process.argv.includes('--check'))assert.equal(readFileSync(here('hasil.json'),'utf8'),json)
else writeFileSync(here('hasil.json'),json,{flag:'wx'})
console.log(JSON.stringify(summary))
