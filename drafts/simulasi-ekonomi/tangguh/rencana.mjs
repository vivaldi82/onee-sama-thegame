import assert from 'node:assert/strict'
import {baseParams as p} from '../lanjutan/model.mjs'
import {control,regular,stress,events} from '../builder/rencana.mjs'
import {a as prior,seeds as oldSeeds,balanced,sum,mean} from '../builder-60/rencana.mjs'
import previous from '../builder-60/beku1.json' with {type:'json'}
import config from './parameter.json' with {type:'json'}
import {random} from './model.mjs'
export {balanced,sum,mean}
export const a=config.ASUMSI
export const M=previous.frozen[0].x
assert.deepEqual(a.minat,prior.minat)
assert.equal(a.acakKesediaan,prior.acakKesediaan)
assert.equal(a.validasi.length,oldSeeds(1).length)
assert.ok(Math.min(...a.validasi)>Math.max(...oldSeeds(1)))
assert.ok(Math.max(...a.validasi)-Math.min(...a.validasi)<a.jarak)
assert.equal(new Set(a.validasi).size,a.validasi.length)
export const seeds=n=>n ? a.validasi.map(v=>v+(n-1)*a.jarak) : p.benih
const both=(variants,levels=[a.kesediaan[0]])=>variants.flatMap(({id,x})=>levels.flatMap(kesediaan=>
  a.minat.map(minat=>({id,x:{...x,kesediaan,minat}}))))
function grid(prefix,params,base) {
  let list=[base]
  for (const [key,options] of Object.entries(params)) list=list.flatMap(x=>options.map(v=>({...x,[key]:v})))
  return list.map((x,i)=>({id:prefix+i,x}))
}
const awal=grid('P',a.awal,{...M,adaptasi:true})
const bursa=grid('B',a.bursa,{...M,...a.dasar})
const cabang=grid('C',a.cabang,{...M,...a.dasar,cabang:true,pilihan:'rasio'})
const antre=grid('D',a.antre,{...M,...a.dasar,cabang:true,pilihan:'rasio',tetapDesa:true})
const harga=grid('H',a.harga,{...antre[28].x})
const rotasi=grid('R',a.rotasi,{...harga[17].x,peran:'lima',pindah:a.pindah})
export const groups={awal,bursa,cabang,antre,harga,rotasi}
export function freeze(raw,old) {
  const best=rank(raw)[0]
  const {jedaGanti,pindah,...x}=best.x
  const h=rank(old)[0]
  assert.equal(h.id,'H17')
  return [h,best,{id:best.id+'T',x}]
}
const controls=[{id:'A',x:control},{id:'M0',x:M}]
export function levels(size,seed) {
  const draw=random(seed^a.acakKesediaan)
  const n=sum(p.pasar[size],v=>v)
  return [0,...Array.from({length:n},()=>draw()+2**-32).sort((x,y)=>x-y)]
}
export function schedule(name,frozen) {
  if (!frozen) return [['utama',both(groups[name]),regular]]
  if(name==='batas') return [['batas',both(frozen),regular]]
  const main=both([...controls,...frozen])
  return [['utama',main,stress],['event',main.map(({id,x})=>({id,x:{...x,batas:p.ujiLanjutan.batas}})),events],
    ['bantuan',main.map(({id,x})=>({id,x:{...x,bantuan:a.bantuan}})),stress.filter(t=>t.scenario==='baru')],
    ['tingkat',both([{id:'M0',x:M},...frozen],a.kesediaan.slice(1)),regular]]
}
export function rank(raw) {
  const ranked=[]
  for(let i=0;i<raw.length;i+=a.minat.length) {
    const [h,l]=raw.slice(i,i+2)
    const main=sum(h.runs,t=>+t.sehat),other=sum(l.runs,t=>+t.sehat)
    ranked.push({id:h.id,x:h.x,main,other,penalty:mean(h.runs.concat(l.runs),r=>r.penalty)})
  }
  return ranked.sort((u,v)=>v.main-u.main||v.other-u.other||u.penalty-v.penalty)
}
