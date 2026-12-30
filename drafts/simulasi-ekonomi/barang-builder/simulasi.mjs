import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,appendFileSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {availableParallelism,freemem} from 'node:os'
import {Worker,parentPort,isMainThread} from 'node:worker_threads'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {simulate} from './model.mjs'
import {simulate as control} from '../builder/model.mjs'
import {groups,schedule,sum,rank,main,pass,sales,mean,compare} from './rencana.mjs'

const file=name=>new URL(name,import.meta.url)
const load=name=>JSON.parse(gunzipSync(readFileSync(file(name+'.json.gz'))))
function log(text) {
  console.log(text)
  if (process.argv.includes('--catat')) appendFileSync(file('LOG-PUTARAN.md'),'\n'+text+'\n')
}
if (!isMainThread) {
  parentPort.on('message',task=>{
    const r=simulate(task)
    assert.deepEqual(r,simulate(task))
    if (task.control) {
      const {baru,...rest}=structuredClone(r)
      delete rest.flow.cerita
      for (const t of Object.values(rest.team)) delete t.baru
      assert.deepEqual(rest,control(task))
    }
    delete r.demandFloor
    delete r.need
    if (r.trials) delete r.trials.buku
    parentPort.postMessage(r)
  })
} else if (!process.argv[2] || process.argv[2]==='--ulang') {
  const check=process.argv[2]==='--ulang'
  for (const step of [...Object.keys(groups),'beku','validasi','urai','panjang']) {
    if (check && step==='beku') continue
    execFileSync(process.execPath,[fileURLToPath(import.meta.url),step,...(check?['--cocok']:[])],{stdio:'inherit',windowsHide:true})
  }
  await import('./periksa.mjs')
} else if (process.argv[2]==='beku') {
  const frozen=freeze()
  writeFileSync(file('beku.json'),JSON.stringify(frozen,null,2)+'\n')
  log('Sebelum validasi, Codex membekukan '+frozen.map(c=>c.id).join(', ')+'.')
} else {
  const name=process.argv[2]
  const frozen=groups[name]?null:JSON.parse(readFileSync(file('beku.json')))
  if (name==='validasi') assert.deepEqual(frozen,freeze())
  const {cases,seeds}=schedule(name,frozen)
  const n=Math.max(1,Math.min(6,availableParallelism()-2,Math.floor(freemem()/2**28)-3))
  const workers=Array.from({length:n},()=>new Worker(new URL(import.meta.url)))
  const tasks=[]
  const raw=[]
  for (const {label,id,x,markets} of cases) {
    const runs=[]
    raw.push({label,id,x,runs})
    for (const market of markets) for (const seed of seeds) {
      tasks.push({task:{...market,seed,x,control:id==='A' && ['ide','validasi'].includes(name)},runs,index:runs.length})
      runs.push(null)
    }
  }
  let next=0
  try {
    await Promise.all(workers.map(w=>new Promise((resolve,reject)=>{
      function send() {
        if (next===tasks.length) return resolve()
        const {task,runs,index}=tasks[next++]
        w.once('message',r=>{runs[index]=r;send()})
        w.postMessage(task)
      }
      w.once('error',reject)
      send()
    })))
  } finally {
    await Promise.all(workers.map(w=>w.terminate()))
  }
  const result=JSON.stringify(raw)
  if (process.argv.includes('--cocok')) {
    assert.ok(gunzipSync(readFileSync(file(name+'.json.gz'))).toString()===result,name+' berbeda')
  } else writeFileSync(file(name+'.json.gz'),gzipSync(result,{level:1}))
  log(name+' lulus neraca, nonnegativitas dan determinisme. '+tasks.length+' kasus × 2 dengan '+n+' pekerja.')
  if (groups[name]) {
    const list=rank(raw)
    const b=list[0]
    log(list.length+' pilihan. '+b.id+' teratas, sehat '+b.sehat+'/20, Builder dan uang '+b.aman+'/20, total '+b.syarat+'/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak '+sum(list,r=>r.sehat)+'.')
  } else if (name==='validasi') for (const row of raw.filter(b=>b.label==='utama')) {
    const list=row.runs.filter(main)
    log(row.id+' minat '+row.x.minat*100+'%, sehat '+pass(list,t=>t.sehat)+'/20. Rata-rata laku Builder '+(100*mean(list,sales)).toFixed(2).replace('.',',')+'%.')
  }
}
function freeze() {
  return Object.keys(groups).filter(k=>k!=='ide').map(k=>rank(load(k))[0]).sort(compare).slice(0,3)
}
