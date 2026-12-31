import {batch,grid,read} from './jalan.mjs'
import assert from 'node:assert/strict'

export function plan(){
  const {L,K,benih,cases}=read('beku')
  assert.equal(benih.length,10)
  assert.equal(new Set(benih).size,10)
  assert.ok(benih.every(s=>s>1000000))
  const C={free:L.free}
  const variants={V1:{},C,L,K,CK:{...C,...K},LK:{...L,...K}}
  const expOnly={form:'exp',expWin:10}
  return [...grid(variants,benih,cases),...grid(variants,benih,{kecil:{}},['kecil']),
    ...grid({E:expOnly},benih,Object.fromEntries(['matang','turun','nol'].map(k=>[k,cases[k]])))]
}
if(process.argv[1]===import.meta.filename) await batch('validasi',plan())

