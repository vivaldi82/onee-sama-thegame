import assert from 'node:assert/strict'
import {baseParams as p} from '../lanjutan/model.mjs'
import {control,regular,stress,events,sum,mean} from '../builder/rencana.mjs'
import config from './parameter.json' with {type:'json'}
import original from '../parameter.json' with {type:'json'}
import last from '../tangguh/parameter.json' with {type:'json'}
export {sum,mean,p}
export const a=config.ASUMSI, rule=p.sehatSebelumUji
assert.deepEqual(rule,original.ASUMSI.sehatSebelumUji)
assert.deepEqual(p.benih,original.ASUMSI.benih)
assert.equal(new Set(a.validasi).size,p.benihBaru.length)
assert.ok(Math.min(...a.validasi)>Math.max(...last.ASUMSI.validasi,...p.benih))
const base={...control,...a.standar,barang:'KBP'}
const A={id:'A',x:{...base,barang:''}}
const variants=(x)=>[{...A,x:{...x,barang:''}},...a.gabungan.map(barang=>({id:barang,x:{...x,barang}}))]
export function grid(prefix,params,origin=base) {
  let list=[origin]
  for (const [k,values] of Object.entries(params)) list=list.flatMap(x=>values.map(v=>({...x,[k]:v})))
  return list.map((x,i)=>({id:prefix+i,x}))
}
export const groups={ide:variants(base),stok:grid('S',a.stok),skala:grid('R',a.skala,{...base,...a.dasarSkala})}
groups.pesan=grid('O',a.pesan,groups.skala.find(c=>c.id==='R56').x)
groups.giliran=grid('G',a.giliran,{...groups.pesan.find(c=>c.id==='O49').x,...a.dasarGiliran})
groups.harga=grid('H',a.harga,{...groups.giliran.find(c=>c.id==='G2').x,...a.dasarHarga})
groups.riwayat=grid('J',a.riwayat,groups.harga.find(c=>c.id==='H22').x)
export const main=t=>t.scenario==='campuran' && ['sedang','besar'].includes(t.size)
export const ratio=(n,d)=>d?n/d:0
export const sales=t=>ratio(t.team.Builder.laku,t.team.Builder.produksi)
export const limit=t=>rule.selisihMaks*mean(p.upah[t.wage],v=>v)
export const lead=t=>t.team.Builder.perEnergi-Math.min(...Object.values(t.team).map(z=>z.perEnergi))
export const workGap=t=>ratio(t.flow.cerita-t.baru.stats.K.bayar,t.flow.work)
export const extra=t=>ratio(t.baru.bonusB,t.baru.dasarB)
export const warning=t=>workGap(t)>a.batasWajib || extra(t)>a.batasWajib || lead(t)>limit(t)
export const pass=(list,f)=>list.filter(f).length
export const compare=(u,v)=>v.sehat-u.sehat||v.aman-u.aman||v.syarat-u.syarat||u.risiko-v.risiko||u.penalti-v.penalti
export function rank(raw) {
  return [...new Set(raw.map(b=>b.id))].map(id=>{
    const rows=raw.filter(b=>b.id===id)
    const runs=rows.flatMap(b=>b.runs).filter(main)
    const {minat,...x}=rows[0].x
    return {id,x,sehat:pass(runs,t=>t.sehat),aman:pass(runs,t=>sales(t)>=rule.lakuMin && t.checks.uang),
      syarat:sum(runs,t=>pass(Object.values(t.checks),Boolean)),risiko:pass(runs,warning),
      penalti:mean(runs,t=>t.penalty),laku:mean(runs,sales),niat:mean(runs,t=>t.team.Builder.tercapai/t.team.Builder.niat),
      gagal:mean(runs,t=>t.failed),jarak:mean(runs,t=>t.spread)}
  }).sort(compare)
}
export function schedule(name,frozen) {
  const cases=[]
  function add(label,choices,markets=regular,patch={}) {
    for (const {id,x} of choices) for (const minat of a.minat) cases.push({label,id,x:{...x,...patch,minat},markets})
  }
  if (groups[name]) add(name,groups[name])
  else if (name==='validasi') {
    const all=[A,...frozen]
    add('utama',all,stress)
    add('event',all,events,{batas:p.ujiLanjutan.batas})
    add('tanpa',all.map(({id,x:{latihan,pameran,...x}})=>({id,x})))
  } else if (name==='urai') {
    const best=frozen[0].x
    add('ide',variants(best))
    for (const dekorasi of a.dekorasi.filter(d=>d!==best.dekorasi)) add('dekorasi',frozen,regular,{dekorasi})
  } else if (name==='panjang') {
    const best=frozen[0].x
    for (const barang of ['','B','KP','KBP']) {
      const choices=[{id:barang||'A',x:{...best,barang,pekan:a.pekanPanjang}}]
      add('alami',choices)
      if (barang.includes('B')) add('maksimal',choices,regular,{penuh:true})
    }
  } else throw Error(name)
  return {cases,seeds:groups[name]?p.benih:a.validasi}
}
