import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync} from 'node:fs'
import {run} from './uji.mjs'
import assert from 'node:assert/strict'

const path=name=>new URL(name,import.meta.url)
export function fingerprint() {
  const files=['parameter.json','peluang.mjs','pasar.mjs','uji.mjs']
  return Object.fromEntries(files.map(f=>[f,createHash('sha256')
    .update(readFileSync(path(f),'utf8').replaceAll('\r\n','\n')).digest('hex')]))
}

export function training() {
  const {mc,trade,tuning}=run(true)
  return {id:'B1',files:fingerprint(),step:tuning.step,n:mc.n,seed:mc.seed,
    checks:mc.checks.length,first:mc.checks.filter(c=>c.key.endsWith(' awal')),
    units:trade.main.map(r=>r.units)}
}

if(process.argv[1]===import.meta.filename){
  const write=(name,data)=>writeFileSync(path(name),JSON.stringify(data,null,2)+'\n',{flag:'wx'})
  if(process.argv[2]==='latih') write('beku.json',training())
  if(process.argv[2]==='validasi'){
    const frozen=JSON.parse(readFileSync(path('beku.json')))
    assert.deepEqual(frozen.files,fingerprint())
    const result=run(false)
    assert.equal(frozen.step,result.tuning.step)
    write('hasil-uji.json',result)
  }
}
