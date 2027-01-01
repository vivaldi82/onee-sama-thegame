import cfg from '../rilis-pertama/parameter.json' with {type:'json'}
import {simulate} from './model.mjs'
const avg=(r,f)=>r.reduce((s,t)=>s+f(t),0)/r.length
const segar=[8100011,8101019,8102021,8103037,8104049]
export const syarat={
  stabil:d=>d.drift13<=.1, panjang:d=>d.long<=1.5, builder:d=>d.builder>=.6, lain:d=>d.other>=.6,
  marjin:d=>d.marjin>0, selisih:d=>d.selisih<=.3, putar:d=>d.turn>=.1, mampu:d=>d.able>=.5,
  level:d=>d.d90!==null&&d.d1<181&&d.d90<=1.5*d.d1}
export function test(x,seeds=cfg.latih){
  const r=[]
  for(const size of [50,100]) for(const minat of [.25,.65]) for(const seed of seeds) r.push(simulate({size,minat,seed,x:{...cfg.utama,...x}}))
  return r
}
export function show(id,r){
  const hari=t=>t.stats.reduce((s,v)=>s+v.days,0)
  const f=(k,d=2)=>avg(r,t=>t.data[k]).toFixed(d)
  const lulus=Object.values(syarat).map(c=>r.filter(t=>c(t.data)).length)
  const semua=r.filter(t=>Object.values(syarat).every(c=>c(t.data))).length
  console.log(id.padEnd(22),`${semua}/${r.length}`,lulus.join('/').padEnd(27),'180/60',f('long'),'drift',f('drift13'),'saldo',f('m60',0),f('m90',0),f('m180',0),
    'masuk',avg(r,t=>(t.total.work+t.total.onee)/hari(t)).toFixed(1),'keluar',avg(r,t=>(t.total.pasar+t.total.toko+t.total.kosmetik+t.total.pindah+t.total.jajan)/hari(t)).toFixed(1),
    'work%',avg(r,t=>100*t.loss.workTotal/t.stats.reduce((s,v)=>s+v.energy,0)).toFixed(0),'upah%',f('level',0),'putar',f('turn'),'imbang',f('bersih'),'top',avg(r,t=>t.snapshots[180].top).toFixed(2),
    'median/p90',avg(r,t=>t.snapshots[180].median).toFixed(0),avg(r,t=>t.snapshots[180].p90).toFixed(0),'selisih',f('selisih'),'Builder',f('builder'),'kas%',Object.keys(r[0].kas).map(j=>j[0]+(100*avg(r,t=>t.kas[j])).toFixed(0)).join(' '),'titip',['Miner','Blacksmith','Jewelcraft','Alchemy','Builder'].map(j=>j[0]+avg(r,t=>t.titipan[j]??0).toFixed(0)).join(' '),'titip gagal%',(100*avg(r,t=>{const n=Object.values(t.titipan).reduce((s,v)=>s+v,0);return n?(t.titipan.gagal??0)/n:0})).toFixed(0),'neto',Object.keys(r[0].jobs).map(j=>avg(r,t=>t.jobs[j].net).toFixed(0)).join(','))
}
if(process.argv[2]) for(const [id,x] of Object.entries(JSON.parse(process.argv[2]))) show(id,test(x,process.argv[3]==='segar'?segar:undefined))
