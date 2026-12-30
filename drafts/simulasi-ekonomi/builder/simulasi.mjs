import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,appendFileSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {availableParallelism, freemem} from 'node:os'
import {Worker,parentPort,isMainThread} from 'node:worker_threads'
import {baseParams as p} from '../lanjutan/model.mjs'
import {simulate} from './model.mjs'
import {a,both,candidates,regular,select,validation,activities,sum} from './rencana.mjs'

const file=name=>new URL(name,import.meta.url)
const load=name=>JSON.parse(gunzipSync(readFileSync(file(name+'.json.gz'))))
const log=s=>{
  console.log(s)
  if (process.argv.includes('--catat')) appendFileSync(file('LOG-PUTARAN.md'),'\n'+s+'\n')
}

if (!isMainThread) {
  parentPort.on('message',task=>{
    const r=simulate(task)
    assert.deepEqual(r,simulate(task))
    parentPort.postMessage(r)
  })
} else {
  const n=Math.max(1,Math.min(6,availableParallelism()-2,Math.floor(freemem()/2**29)-2))
  const workers=Array.from({length:n},()=>new Worker(new URL(import.meta.url)))
  async function batch(name,groups,seeds) {
    const tasks=[]
    const raw=[]
    for (const [label,variants,markets] of groups) for (const {id,x} of variants) {
      const runs=[]
      raw.push({label,id,x,runs})
      for (const market of markets) for (const seed of seeds) {
        tasks.push({task:{...market,seed,x},runs,index:runs.length})
        runs.push(null)
      }
    }
    let next=0
    await Promise.all(workers.map(w=>new Promise((resolve,reject)=>{
      function send() {
        if (next===tasks.length) {
          w.off('error',reject)
          return resolve()
        }
        const {task,runs,index}=tasks[next++]
        w.once('message',r=>{
          runs[index]=r
          send()
        })
        w.postMessage(task)
      }
      w.once('error',reject)
      send()
    })))
    writeFileSync(file(name+'.json.gz'),gzipSync(JSON.stringify(raw),{level:1}))
    log(name+' lulus neraca, nonnegativitas dan determinisme. '+tasks.length+' kasus × 2, '+n+' pekerja. Pasar sehat '+sum(raw,b=>sum(b.runs,t=>+t.sehat))+'.')
    return raw
  }
  try {
    const stage=process.argv.find(s=>['--penalaan','--validasi','--kegiatan'].includes(s))
    if (!stage || stage==='--penalaan') {
      const train=await batch('penalaan',[['awal',both(candidates),regular]],p.benih)
      const {ranked,...frozen}=select(train)
      writeFileSync(file('beku.json'),JSON.stringify(frozen,null,2)+'\n')
      log('Pilihan sebelum validasi untuk jalur 1 dan 2 adalah '+frozen.jalur1.id+' dan '+frozen.jalur2.id+'. Uji kegiatan memakai '+frozen.terbaik.id+'.')
    }
    if (stage!=='--penalaan') {
      const frozen=JSON.parse(readFileSync(file('beku.json')))
      const {ranked,...expected}=select(load('penalaan'))
      assert.deepEqual(frozen,expected)
      if (!stage || stage==='--validasi') await batch('validasi',validation(frozen),a.benihValidasi)
      if (!stage || stage==='--kegiatan') {
        const v=load('validasi')
        assert.deepEqual(v.filter(b=>b.label==='utama' && b.id===frozen.terbaik.id).map(b=>b.x),both([frozen.terbaik]).map(b=>b.x))
        await batch('kegiatan',[['pisah',activities(frozen),regular]],a.benihValidasi)
      }
    }
  } finally {
    await Promise.all(workers.map(w=>w.terminate()))
  }
}
