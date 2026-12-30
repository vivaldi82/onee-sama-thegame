import assert from 'node:assert/strict'
import {baseParams as p} from '../lanjutan/model.mjs'
import {control,regular,stress,events,a as previous} from '../builder/rencana.mjs'
import config from './parameter.json' with {type:'json'}
import original from '../parameter.json' with {type:'json'}
export const a=config.ASUMSI
assert.deepEqual(original.ASUMSI.sehatSebelumUji,p.sehatSebelumUji)
assert.deepEqual(original.ASUMSI.benih,p.benih)
assert.deepEqual(a.minat,[...previous.minat].reverse())
assert.equal(a.validasi.length,p.benihBaru.length)
assert.ok(Math.min(...a.validasi)>Math.max(...previous.benihValidasi))
assert.ok(Math.max(...a.validasi)-Math.min(...a.validasi)<a.jarak)
assert.equal(new Set(a.validasi).size,a.validasi.length)
export const seeds=n=>n ? a.validasi.map(v=>v+(n-1)*a.jarak) : p.benih
export const both=variants=>variants.flatMap(({id,x})=>a.minat.map(minat=>({id,x:{...x,minat}})))
export const sum=(list,f)=>list.reduce((s,r)=>s+f(r),0)
export const mean=(list,f)=>sum(list,f)/list.length
export const standard=[{id:'A',x:control}]
function grid(prefix,params,base=control) {
  let list=[base]
  for (const [k,values] of Object.entries(params)) list=list.flatMap(x=>values.map(v=>({...x,[k]:v})))
  return list.map((x,i)=>({id:prefix+i,x}))
}
const stok=grid('S',a.stok)
const pesanan=grid('P',a.pesanan,stok.find(c=>c.id==='S141').x)
const proyek=grid('D',a.proyek,{...control,...a.tetap,proyek:true})
const papan=grid('K',a.papan,proyek.find(c=>c.id==='D44').x)
const bersama=grid('T',a.bersama,papan.find(c=>c.id==='K85').x)
const rinci=grid('R',a.rinci,bersama.find(c=>c.id==='T47').x)
const murah=grid('M',a.murah,bersama.find(c=>c.id==='T47').x)
export const groups={diagnosis:standard,stok,pesanan,proyek,papan,bersama,rinci,murah}
export const balanced=r=>p.ukuran.includes(r.size)&&r.scenario==='campuran'
export function schedule(name,frozen) {
  if (!frozen) return [['utama',both(groups[name]),regular]]
  if (name==='kesediaan') {
    const list=a.ujiKesediaan.slice(1).map(kesediaan=>({id:frozen[0].id,x:{...frozen[0].x,kesediaan}}))
    return [['terpisah',both(list),regular]]
  }
  const choices=both([...standard,...frozen])
  return [['utama',choices,stress],['event',choices.map(({id,x})=>({id,x:{...x,batas:p.ujiLanjutan.batas}})),events]]
}
export function rank(raw) {
  const passes=t=>t.laku>=t.produksi*p.sehatSebelumUji.lakuMin&&t.produksi>0
  const ranked=[]
  for (let i=0;i<raw.length;i+=a.minat.length) {
    const [high,low]=raw.slice(i,i+2)
    const all=high.runs.concat(low.runs)
    const main=sum(high.runs,t=>+t.sehat), other=sum(low.runs,t=>+t.sehat)
    ranked.push({id:high.id,x:high.x,main,other,total:main+other,
      builder:sum(all,t=>+passes(t.team.Builder)),sales:sum(all,t=>+Object.values(t.team).every(passes)),
      penalty:mean(all,t=>t.penalty)})
  }
  return ranked.sort((u,v)=>v.main-u.main||v.other-u.other||v.sales-u.sales||u.penalty-v.penalty)
}
