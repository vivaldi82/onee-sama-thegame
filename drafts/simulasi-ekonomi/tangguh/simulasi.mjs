import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,appendFileSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {availableParallelism, freemem} from 'node:os'
import {Worker,parentPort,isMainThread} from 'node:worker_threads'
import {simulate} from './model.mjs'
import {groups,schedule,seeds,sum,rank,balanced,freeze,levels} from './rencana.mjs'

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
} else if (!process.argv[2]) {
  await import('./periksa.mjs')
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
        const list=label==='batas'?levels(market.size,seed):[x.kesediaan]
        for (const kesediaan of list) {
          tasks.push({task:{...market,seed,x:{...x,kesediaan}},runs,index:runs.length,kesediaan})
          runs.push(null)
        }
      }
    }
    let next=0
    await Promise.all(workers.map(w=>new Promise((resolve,reject)=>{
      function send() {
        if (next===tasks.length) {
          w.off('error',reject)
          return resolve()
        }
        const {task,runs,index,kesediaan}=tasks[next++]
        w.once('message',r=>{
          if(name==='batas') r.kesediaan=kesediaan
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
    const name=process.argv[2]
    if (groups[name]) {
      const rows=await batch(name,schedule(name),seeds(0))
      const ranked=rank(rows)
      const best=ranked[0]
      log(name+' menguji '+ranked.length+' pilihan. '+best.id+' unggul, sehat '+best.main+'/15 pada 65% dan '+best.other+'/15 pada 25%.')
    } else if (name==='validasi1'||name==='batas') {
      const k=1
      const {group,frozen}=JSON.parse(readFileSync(file('beku'+k+'.json')))
      assert.deepEqual(freeze(load(group),load('harga')),frozen)
      const rows=await batch(name,schedule(name,frozen),seeds(k))
      for (const {label,id,x,runs} of rows) if (label==='utama'||label==='tingkat') {
        const r=runs.filter(balanced)
        log(id+' kesediaan '+x.kesediaan*100+'% minat '+x.minat*100+'% sehat '+sum(r,t=>+t.sehat)+'/'+r.length+' pasar seimbang.')
      }
    } else if (name==='beku') {
      const group='rotasi',k=1
      const frozen=freeze(load(group),load('harga'))
      assert.ok(frozen.length>0&&frozen.length<=3)
      writeFileSync(file('beku'+k+'.json'),JSON.stringify({group,frozen},null,2)+'\n')
      log('Sebelum validasi '+k+', Codex membekukan '+frozen.map(c=>c.id).join(', ')+' dari '+group+'.')
    } else throw Error('Pilih tahap di LOG-PUTARAN.md')
  } finally {
    await Promise.all(workers.map(w=>w.terminate()))
  }
}
