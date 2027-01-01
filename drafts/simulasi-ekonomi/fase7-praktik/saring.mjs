// Jalankan: node saring.mjs. Syarat dan calon berasal dari TASK-074, benih baru.
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads'
import {syarat} from '../titipan/saring.mjs'
import {simulate} from './model.mjs'
import {sum,median} from '../titipan-tahap/uji.mjs'
import beku from '../titipan-tahap/beku.json' with {type:'json'}
const jobs=['Miner','Blacksmith','Jewelcraft','Alchemy','Builder']
const perilaku={acak:{},termurah:{termurah:true},sendiri:{praktikBebas:true},'sendiri+termurah':{praktikBebas:true,termurah:true}}
const lain=Object.entries(syarat).filter(([k])=>!['level','kas','stabil'].includes(k))
function hitung({exp,nama}){
  const rows=[],d={}
  for(const size of [50,100]) for(const minat of [.25,.65]) for(let i=0;i<20;i++)
    rows.push(simulate({size,minat,seed:410000011+i*104729,x:{...beku.x,...perilaku[nama],expAlat:exp},diagnosis:d}))
  const n=f=>rows.filter(f).length, sisa=r=>lain.every(([,f])=>f(r.data))
  const rata=sum(jobs.map(j=>d[j].saldo))/sum(jobs.map(j=>d[j].akun))
  const hari=k=>median(rows.flatMap(r=>r.cohort[k]))
  return [exp,nama,n(r=>Object.values(syarat).every(f=>f(r.data))),n(r=>syarat.stabil(r.data)&&sisa(r)),n(r=>r.tanpaPergi<=.1&&sisa(r)),
    jobs.map(j=>(d[j].saldo/d[j].akun/rata).toFixed(2)).join(' '),hari('awal')+'/'+hari('baru')].join(' | ')
}
if(!isMainThread) parentPort.postMessage(hitung(workerData))
else{
  console.log('EXP alat | perilaku | lama | gabungan | penuh | saldo '+jobs.join(' ')+' | hari ke level 25')
  const antre=[1,1.25,1.5].flatMap(exp=>Object.keys(perilaku).map(nama=>({exp,nama}))), hasil=antre.map(()=>null)
  let i=0
  await Promise.all([0,1,2,3].map(async()=>{while(i<antre.length){const n=i++
    hasil[n]=await new Promise((ok,no)=>new Worker(new URL(import.meta.url),{workerData:antre[n]}).once('message',ok).once('error',no))}}))
  console.log(hasil.join('\n'))
}
