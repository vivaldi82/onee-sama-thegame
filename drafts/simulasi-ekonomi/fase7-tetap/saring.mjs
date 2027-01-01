// node saring.mjs rancangan.json benih|segar [perilaku,...]
import {readFileSync} from 'node:fs'
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads'
import {syarat} from '../titipan/saring.mjs'
import {simulate} from './model.mjs'
import {sum,mean,median} from '../titipan-tahap/uji.mjs'
import beku from '../titipan-tahap/beku.json' with {type:'json'}
const jobs=['Miner','Blacksmith','Jewelcraft','Alchemy','Builder']
const perilaku={acak:{},termurah:{termurah:true},sendiri:{praktikBebas:true},'sendiri+termurah':{praktikBebas:true,termurah:true},jarang:{titip:.5},tanpa:{pilihan:false}}
const lain=Object.entries(syarat).filter(([k])=>!['level','kas','stabil'].includes(k))
function hitung({nama,o,cara,benih,n}){
  const rows=[],d={}
  for(const size of [50,100]) for(const minat of [.25,.65]) for(let i=0;i<n;i++)
    rows.push(simulate({size,minat,seed:benih+i*104729,x:{...beku.x,expAlat:1.5,...o,...perilaku[cara]},diagnosis:d}))
  const c=f=>rows.filter(f).length, sisa=r=>lain.every(([,f])=>f(r.data)), m=f=>mean(rows.map(f))
  const rata=sum(jobs.map(j=>d[j].saldo))/sum(jobs.map(j=>d[j].akun))
  const gagal=Object.entries(syarat).map(([k,f])=>[k,c(r=>!f(r.data))]).filter(([,v])=>v).map(v=>v.join(':')).join(' ')
  const hari=k=>median(rows.flatMap(r=>r.cohort[k]))
  return [nama,cara,[c(r=>Object.values(syarat).every(f=>f(r.data))),c(r=>syarat.stabil(r.data)&&sisa(r)),c(r=>r.tanpaPergi<=.1&&sisa(r))].join('/'),
    // Usulan: goyangan 20% tanpa koreksi, tetapi kenaikan empat bulan paling banyak 20%.
    'usulan '+c(r=>r.data.drift13<=.2&&r.data.long<=1.2&&sisa(r)),
    'uang180/60 '+m(r=>r.data.long).toFixed(2),'saldo '+m(r=>r.data.m60).toFixed(0)+'>'+m(r=>r.data.m180).toFixed(0),'top10 '+m(r=>r.snapshots[180].top).toFixed(2),
    jobs.map(j=>(d[j].saldo/d[j].akun/rata).toFixed(2)).join(' '),'hari '+hari('awal')+'/'+hari('baru'),'tk '+m(r=>r.tingkat).toFixed(1),'goyang rata2 '+m(r=>mean(r.koreksi.map(Math.abs))).toFixed(3)+' <=20%:'+c(r=>r.tanpaPergi<=.2),'fest/bonus '+m(r=>r.hari.festival).toFixed(0)+'/'+m(r=>r.hari.bonus).toFixed(0),'gagal '+gagal].join(' | ')
}
if(!isMainThread) parentPort.postMessage(hitung(workerData))
else{
  const [,,file,mode,cara='acak']=process.argv
  const R=JSON.parse(readFileSync(file)), segar=mode==='segar'
  const antre=Object.entries(R).flatMap(([nama,o])=>cara.split(',').map(cara=>({nama,o,cara,benih:segar?510000011:620000003,n:segar?20:5}))), hasil=[]
  console.log('rancangan | perilaku | lulus lama/gabungan/penuh dari '+(segar?80:20)+' | ... | saldo '+jobs.join(' '))
  let i=0
  await Promise.all([0,1,2,3].map(async()=>{while(i<antre.length){const n=i++
    hasil[n]=await new Promise((ok,no)=>new Worker(new URL(import.meta.url),{workerData:antre[n]}).once('message',ok).once('error',no))}}))
  console.log(hasil.join('\n'))
}
