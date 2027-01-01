import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads'
import {readFileSync} from 'node:fs'
import {simulate} from './model.mjs'
import {mean,median} from './uji.mjs'
import beku from '../titipan-senilai/beku.json' with {type:'json'}
import {syarat} from '../titipan/saring.mjs'

const dasar=beku.x
const jobs=['Miner','Blacksmith','Jewelcraft','Alchemy','Builder']
// Dua puluh benih untuk memilih calon, dua puluh lain hanya untuk memeriksanya.
const benihDari=awal=>Array.from({length:20},(_,i)=>awal+i*1013)
const latih=benihDari(8700037), segar=benihDari(9100061)
function hitung(x,benih){
  const r=[]
  for(const size of [50,100]) for(const minat of [.25,.65]) for(const seed of benih) r.push(simulate({size,minat,seed,x:{...dasar,...x}}))
  return r
}
if(isMainThread){
  const calon=JSON.parse(readFileSync(new URL(process.argv[2],import.meta.url)))
  const benih=process.argv[3]==='segar'?segar:latih
  const antri=Object.entries(calon), hasil={}
  const f=v=>v.toFixed(2)
  await Promise.all(Array.from({length:4},async()=>{
    while(antri.length){
      const [nama,x]=antri.shift()
      hasil[nama]=await new Promise((ok,no)=>new Worker(new URL(import.meta.url),{workerData:{x,benih}}).on('message',ok).on('error',no))
    }
  }))
  console.log('calon | lulus/80 | gabungan/80 | usulan/80 | '+Object.keys(syarat).join('/')+' | 180/60 | terisi | 10% teratas | median | saldo | bagian uang '+jobs.join('/')+' | saldo per akun | stabil tanpa pemain pergi/80 | gagal kas bila setara | gagal level bila setara | median level gabungan awal/baru')
  for(const n of Object.keys(calon)) console.log(n+' | '+hasil[n].baris.map(v=>Array.isArray(v)?v.map(w=>Number.isInteger(w)?w:f(w)).join('/'):Number.isInteger(v)?v:f(v)).join(' | '))
  if(process.argv[4]) for(const n of Object.keys(calon)){console.log(n);console.table(hasil[n].asal)}
} else {
  const r=hitung(workerData.x,workerData.benih)
  // Gabungan: kas dan level dinilai pada gabungan pasar. Usulan: kestabilan juga tanpa uang pemain yang pergi.
  const lain=Object.entries(syarat).filter(([k])=>!['kas','level','stabil'].includes(k)).map(([,f])=>f)
  const avg=g=>mean(r.map(g))
  const nama=[...new Set(r.flatMap(t=>jobs.flatMap(j=>Object.keys(t.asal[j]))))].sort()
  parentPort.postMessage({baris:[r.filter(t=>Object.values(syarat).every(s=>s(t.data))).length,
    r.filter(t=>t.data.drift13<=.1&&lain.every(f=>f(t.data))).length,
    r.filter(t=>t.tanpaPergi<=.1&&lain.every(f=>f(t.data))).length,
    Object.values(syarat).map(s=>r.filter(t=>s(t.data)).length),avg(t=>t.data.long),avg(t=>t.titipan.isi/t.titipan.hadir),
    avg(t=>t.snapshots[180].top),Math.round(avg(t=>t.snapshots[180].median)),Math.round(avg(t=>t.data.m180)),
    jobs.map(j=>avg(t=>t.kas[j])),jobs.map(j=>avg(t=>t.akun[j])),r.filter(t=>t.tanpaPergi<=.1).length,avg(t=>t.kasAcak)*80,avg(t=>t.levelAcak)*80,['awal','baru'].map(k=>median(r.flatMap(t=>t.cohort[k])))],
    asal:Object.fromEntries(jobs.map(j=>[j,Object.fromEntries(nama.map(k=>[k,Math.round(avg(t=>t.asal[j][k]??0))]))]))})
}
