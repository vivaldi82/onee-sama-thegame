import {Worker,isMainThread,parentPort} from 'node:worker_threads'
import {availableParallelism,freemem} from 'node:os'
import {writeFileSync,readFileSync,existsSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {run} from './uji.mjs'

const path=name=>new URL(name,import.meta.url)
export const read=name=>JSON.parse(readFileSync(path(name+'.json')))
export const load=name=>JSON.parse(gunzipSync(readFileSync(path(name+'.json.gz'))))
export const train=[17,43,89,131,211]
export function grid(variants,seeds=train,cases={utama:{}},sizes=['sedang','besar']){
  const tasks=[]
  for(const [caseId,c] of Object.entries(cases)) for(const size of sizes) for(const minat of [.25,.65])
    for(const seed of seeds) for(const [id,v] of Object.entries(variants))
      tasks.push({caseId,id,params:{size,minat,seed,...v,...c}})
  return tasks
}

if(!isMainThread) parentPort.on('message',({i,task})=>{
  try{
    const t=run(task.params)
    assert.deepEqual(t,run(task.params))
    parentPort.postMessage({i,t})
  }catch(e){console.error(task);throw e}
})

export async function batch(name,tasks){
  assert.ok(!existsSync(path(name+'.json.gz')),name+' sudah ada')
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
    w.on('message',({i,t})=>{
      const {caseId,id}=tasks[i]
      results[i]={caseId,id,...t}
      next()
    })
    next()
  })))
  writeFileSync(path(name+'.json.gz'),gzipSync(JSON.stringify(results)),{flag:'wx'})
  console.log(name,results.length,'x 2, pekerja',workers)
  return results
}

if(isMainThread && process.argv[1]===import.meta.filename && process.argv[2]==='awal')
  await batch('awal',grid({V1:{}},train,{awal:{scenario:'awal'},utama:{},matang:{scenario:'matang'}}))

