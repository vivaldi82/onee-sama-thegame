import {Worker,isMainThread,parentPort} from 'node:worker_threads'
import {availableParallelism,freemem} from 'node:os'
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import cfg from './parameter.json' with {type:'json'}
import {simulate} from './model.mjs'
import {sum,mean} from './uji.mjs'

const path=name=>new URL(name,import.meta.url)
export const read=name=>JSON.parse(readFileSync(path(name+'.json')))
const save=(name,data)=>writeFileSync(path(name+'.json'),JSON.stringify(data,null,2)+'\n')
export const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex')
function grid(x,seeds){
  const tasks=[]
  for(const size of [50,100]) for(const minat of [.25,.65]) for(const seed of seeds)
    tasks.push({size,minat,seed,x})
  return tasks
}
if(!isMainThread) parentPort.on('message',({i,task})=>{
  try{parentPort.postMessage({i,t:simulate(task)})}
  catch(e){console.error(task);throw e}
})

async function batch(tasks){
  const results=[]
  const workers=Math.max(1,Math.min(5,availableParallelism()-2,Math.floor((freemem()/2**20-410)/125)))
  let pos=0
  await Promise.all(Array.from({length:workers},()=>new Promise((resolve,reject)=>{
    const w=new Worker(import.meta.filename)
    function next(){
      if(pos===tasks.length){w.terminate().then(resolve);return}
      w.postMessage({task:tasks[pos],i:pos++})
    }
    w.on('error',reject)
    w.on('message',({i,t})=>{results[i]=t;next()})
    next()
  })))
  return results
}
function aggregate(rows){
  const avg=f=>mean(rows.map(f))
  const count=f=>sum(rows.map(f))
  const stats=rows[0].stats.map((s,i)=>Object.fromEntries(Object.keys(s).map(k=>[k,count(t=>t.stats[i][k])])))
  const sumFields=k=>Object.fromEntries([...new Set(rows.flatMap(t=>Object.keys(t[k])))].sort()
    .map(f=>[f,count(t=>t[k][f]??0)]))
  const jobs=Object.fromEntries(Object.keys(rows[0].jobs).map(j=>[j,{
    made:count(t=>t.jobs[j].made),sold:count(t=>t.jobs[j].sold),net:avg(t=>t.jobs[j].net),
    kosong:[0,1].map(i=>count(t=>+(t.jobs[j].tiers[i]===null))),
    gagal:[0,1].map(i=>count(t=>+(t.jobs[j].tiers[i]!==null && t.jobs[j].tiers[i]<=[10,15][i]))),
    tools:[0,1,2].map(i=>count(t=>t.jobs[j].tools[i]))
  }]))
  const saldo=Object.fromEntries([30,60,90,180].map(d=>[d,Object.fromEntries(['mean','median','p90','top']
    .map(k=>[k,avg(t=>t.snapshots[d][k])]))]))
  const data=Object.fromEntries(Object.keys(rows[0].data).filter(k=>k!=='margin').map(k=>[k,avg(t=>t.data[k])]))
  return {n:rows.length,pass:count(t=>+t.pass),checks:rows[0].checks.map((_,i)=>count(t=>+t.checks[i])),
    data,stats,total:sumFields('total'),saldo,jobs,missing:sumFields('missing'),exam:sumFields('exam'),
    loss:sumFields('loss'),kit:count(t=>t.kit),sales:rows[0].sales.map((_,i)=>count(t=>t.sales[i])),
    money:count(t=>t.money),dormant:count(t=>t.dormant),hash:digest(rows)}
}
export async function validate(frozen){
  const {x,seeds,stress}=frozen
  assert.equal(new Set([...cfg.latih,...seeds]).size,15)
  const rows=await batch([...grid(x,seeds),{...stress,x,alt:true}])
  const abuse=rows.pop()
  const controls=await batch([{paket:1},{pilihan:false}].flatMap(v=>grid({...x,...v},cfg.latih)))
  return {validasi:aggregate(rows),minat:[.25,.65].map(m=>aggregate(rows.filter(t=>t.minat===m))),
    kontrol:{satuan:aggregate(controls.slice(0,20)),tanpa:aggregate(controls.slice(20))},
    akun:{...abuse.stress,hash:digest(abuse)},
    pasar:rows.map(t=>({size:t.size,minat:t.minat,seed:t.seed,checks:t.checks.map(Number).join(''),
      ...t.data,masuk:t.total.work+t.total.quest+t.total.hadiah+t.total.onee,
      keluar:t.total.pasar+t.total.toko+t.total.pindah+t.total.kosmetik,akhir:t.money,berhenti:t.dormant}))}
}
async function train(variants){
  const rows=await batch(Object.values(variants).flatMap(v=>grid({...cfg.utama,...v},cfg.latih)))
  const results={}
  for(const [id,v] of Object.entries(variants)){
    const t=aggregate(rows.splice(0,20))
    const {pass,checks,data,total,sales,hash}=t
    results[id]={ubah:v,pass,checks,data,total,sales,hash}
    const {drift,long,low,high,ratio,builder,turn}=data
    console.log(id,checks.join('/'),...[drift,long,low,high,ratio,builder,turn].map(n=>n.toFixed(3)),total.pasar)
  }
  return results
}

if(isMainThread && process.argv[1]===import.meta.filename){
  const mode=process.argv[2]
  if(mode!=='validasi') {
    assert.ok(!existsSync(path('beku.json')),'Penalaan sudah ditutup.')
  }
  if(mode==='awal'){
    for(const v of Object.values(cfg.pembanding)) assert.equal(Object.keys(v).length,1)
    const awal=await train({utama:{},...cfg.pembanding,tetapSatuan:{tetap:10,paket:1}})
    save('hasil',{awal})
  } else if(mode==='putaran1'){
    const h=read('hasil')
    assert.deepEqual(Object.keys(h),['awal'])
    save('hasil',{...h,putaran1:await train({persen30:{potongan:30}})})
  } else if(mode==='putaran2'){
    const h=read('hasil')
    assert.deepEqual(Object.keys(h),['awal','putaran1'])
    save('hasil',{...h,putaran2:await train({persen40:{potongan:40}})})
  } else if(mode==='beku'){
    const h=read('hasil')
    const x={...cfg.utama,...h.putaran2.persen40.ubah}
    const seeds=[7100023,7101029,7102031,7103027,7104023,7105039,7106033,7107029,7108037,7109039]
    save('beku',{x,seeds,stress:{size:100,minat:.25,seed:7199047},latih:digest(h),parameter:digest(cfg)})
  } else if(mode==='validasi'){
    const frozen=read('beku'),hasil=read('hasil')
    assert.equal(digest(hasil),frozen.latih)
    assert.equal(digest(cfg),frozen.parameter)
    const result=await validate(frozen)
    save('hasil',{...hasil,...result})
    console.log(result.validasi.checks,result.validasi.pass,result.akun)
  }
}
