import assert from 'node:assert/strict'
import {baseParams as p} from '../lanjutan/model.mjs'
import {plan} from '../struktur/biaya.mjs'
import base from '../biaya/beku.json' with {type:'json'}
import prior from '../permintaan/parameter.json' with {type:'json'}
import routine from '../kegiatan/parameter.json' with {type:'json'}
import costs from '../biaya/parameter.json' with {type:'json'}
import config from './parameter.json' with {type:'json'}
export const a=config.ASUMSI
export const control=base[0]
const old=[...p.benih,...p.benihBaru,...plan.benihValidasi,...[prior,routine,costs].flatMap(c=>c.ASUMSI.benihValidasi)]
assert.equal(new Set(a.benihValidasi.filter(n=>!old.includes(n))).size,p.benihBaru.length)
assert.equal(a.benihValidasi.length,p.benihBaru.length)

const markets=scenarios=>p.ukuran.flatMap(size=>scenarios.map(scenario=>({size,scenario})))
export const regular=markets(['campuran'])
export const stress=[...markets(p.skenario),...['timpang','kosong'].map(size=>({size,scenario:'campuran'}))]
export const events=markets(['campuran','harian'])

let grid=[{}]
for (const [key,values] of Object.entries(a.buff)) {
  grid=grid.flatMap(x=>values.map(v=>v===values[0] ? x : {...x,[key]:v}))
}
const length=x=>Object.keys(x).length
grid.sort((x,y)=>length(x)-length(y))
export const candidates=[
  ...grid.map((changes,i)=>({id:i?'B'+i:'A',x:{...control,...changes},changes})),
  ...Object.keys(a.empat.susunan).map(induk=>({id:induk,x:{...control,induk},changes:{induk}}))
]
export const both=choices=>choices.flatMap(({id,x})=>a.minat.map(minat=>({id,x:{...x,minat}})))
export const sum=(list,f)=>list.reduce((s,r)=>s+f(r),0)
export const mean=(list,f)=>sum(list,f)/list.length
export function select(train) {
  const ranked=candidates.map(c=>{
    const runs=train.filter(b=>b.id===c.id).flatMap(b=>b.runs)
    assert.equal(runs.length,regular.length*p.benih.length*a.minat.length)
    return {...c,sehat:sum(runs,t=>+t.sehat),penalty:mean(runs,t=>t.penalty)}
  }).sort((u,v)=>v.sehat-u.sehat || u.penalty-v.penalty)
  return {jalur1:ranked.find(c=>c.id.startsWith('B')),jalur2:ranked.find(c=>c.x.induk),terbaik:ranked[0],ranked}
}
export function validation({jalur1,jalur2}) {
  const cases=both([candidates[0],jalur1,jalur2])
  return [
    ['utama',cases,stress],
    ['event',cases.map(({id,x})=>({id,x:{...x,batas:p.ujiLanjutan.batas}})),events],
    ['balik',both([jalur2]).map(({id,x})=>({id,x:{...x,balik:true}})),regular.slice(0,-1)]
  ]
}
export function activities({terbaik}) {
  return a.kegiatan.slice(1).flatMap(id=>both([terbaik]).map(({x})=>{
    if (id!=='pameran') delete x.pameran
    if (id!=='latihan') delete x.latihan
    return {id,x}
  }))
}
