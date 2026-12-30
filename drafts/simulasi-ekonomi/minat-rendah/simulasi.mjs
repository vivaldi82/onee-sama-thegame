import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,appendFileSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {availableParallelism,freemem} from 'node:os'
import {Worker,parentPort,isMainThread} from 'node:worker_threads'
import {simulate} from './model.mjs'
import {simulate as control} from '../builder/model.mjs'
import {file,schedule,checks} from './rencana.mjs'
import {shortlist} from './nilai.mjs'
import {pass,main} from '../bahan-mentah/rencana.mjs'

if (!isMainThread) {
  parentPort.on('message',task=>{
    const r=simulate(task)
    assert.deepEqual(r,simulate(task))
    if (task.control) {
      const {baru,aksi,...rest}=structuredClone(r)
      delete rest.marketData.harga
      delete rest.detail.lakuBaru
      for (const t of Object.values(rest.team)) delete t.baru
      assert.deepEqual(rest,control(task))
    }
    delete r.demandFloor
    delete r.need
    if (r.trials) delete r.trials.buku
    parentPort.postMessage(r)
  })
} else {
  const name=process.argv[2]
  const pathFrozen=file('beku.json')
  if(name==='beku') {
    const selected=shortlist().slice(0,2)
    writeFileSync(pathFrozen,JSON.stringify(selected,null,2)+'\n',{flag:'wx'})
    console.log('Beku sebelum validasi',selected.map(b=>b.id))
    process.exit(0)
  }
  const frozen=name.includes('-')?JSON.parse(readFileSync(pathFrozen)):[]
  if(frozen.length) assert.deepEqual(frozen,shortlist().slice(0,2))
  const cases=schedule(name,frozen)
  const n=Math.max(1,Math.min(6,availableParallelism()-2,Math.floor(freemem()/2**27)-5))
  const workers=Array.from({length:n},()=>new Worker(new URL(import.meta.url)))
  const tasks=[]
  const raw=cases.map(({label,id,x,tasks:group})=>{
    const runs=Array(group.length)
    group.forEach((m,i)=>tasks.push({task:{...m,x,control:id==='A'},runs,i}))
    return {label,id,x,runs}
  })
  let next=0
  try {
    await Promise.all(workers.map(w=>new Promise((resolve,reject)=>{
      function send() {
        if (next===tasks.length) return resolve()
        const {task,runs,i}=tasks[next++]
        w.once('message',r=>{runs[i]=r;send()})
        w.postMessage(task)
      }
      w.once('error',reject)
      send()
    })))
  } finally {
    await Promise.all(workers.map(w=>w.terminate()))
  }
  const result=JSON.stringify(raw)
  const path=file(name+'.json.gz')
  if (process.argv.includes('--cocok')) assert.ok(gunzipSync(readFileSync(path)).toString()===result,name+' berbeda')
  else writeFileSync(path,gzipSync(result,{level:1}),{flag:'wx'})
  const line=name+' lulus neraca, nonnegativitas dan determinisme. '+tasks.length+' kasus × 2 dengan '+n+' pekerja.'
  console.log(line)
  if(process.argv.includes('--catat')) appendFileSync(file('LOG-PUTARAN.md'),'- '+line+'\n')
  if(name==='rapuh') for(const b of raw.filter(r=>r.id==='Y15')) {
    const r=b.runs.filter(main)
    console.log(b.label,b.x.minat,pass(r,t=>t.sehat),checks(r).join('/'))
  }
}
