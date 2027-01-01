import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads'
import {syarat,load} from '../titipan/saring.mjs'
import {simulate as asal} from '../fase7-nilai/model.mjs'
import {simulate} from './model.mjs'
import {mean,median,sum} from './uji.mjs'
import beku from './beku.json' with {type:'json'}
import rancangan from '../fase7-nilai/rancangan.json' with {type:'json'}

const jobs=['Miner','Blacksmith','Jewelcraft','Alchemy','Builder']
const byJob=f=>Object.fromEntries(jobs.map(j=>[j,f(j)]))
const round=n=>{assert.ok(Number.isFinite(n));return +n.toFixed(5)}
const lama=r=>Object.values(syarat).every(f=>f(r.data))
const tetap=Object.entries(syarat).filter(([k])=>!['level','kas','stabil'].includes(k))
const usulan=r=>r.tanpaPergi<=.1 && tetap.every(([,f])=>f(r.data))
const kasus={
  utama:{},isi20:{titip:.2},isi40:{titip:.4},isi55:{titip:.55},
  termurah:{termurah:true},praktik:{praktikBebas:true},tanpa:{pilihan:false},akun:{},
  ...Object.fromEntries(beku.cari.map(n=>['isi'+n,{titip:n/100}])),
  asal70:{},asalMurah:{termurah:true}
}

function hitung(id){
  const model=id.startsWith('asal')?asal:simulate
  const x={...beku.x,...kasus[id]}
  const rows=[], diagnosis={}, kelompok=[]
  for(const size of [50,100]) for(const minat of [.25,.65]){
    const sub=beku.seeds.map(seed=>model({size,minat,seed,x,alt:id==='akun',diagnosis}))
    rows.push(...sub)
    kelompok.push({size,minat,lama:sub.filter(lama).length,usulan:sub.filter(usulan).length})
  }
  assert.equal(rows.length,80)
  const count=f=>rows.filter(f).length
  const avg=f=>round(mean(rows.map(f)))
  const akun=sum(jobs.map(j=>diagnosis[j].akun))
  const saldo=sum(jobs.map(j=>diagnosis[j].saldo))
  assert.equal(akun,6000)
  assert.equal(saldo,sum(rows.map(r=>r.money-r.dormant)))
  const profesi=byJob(j=>{
    const d=diagnosis[j], rc=d.saldo/d.akun
    return {n:d.akun,rc:round(rc),rasio:round(rc/(saldo/akun)),bawah10:count(r=>r.kas[j]<.1),
      rataRasioPasar:avg(r=>r.akun[j]),neto:avg(r=>r.jobs[j].net)}
  })
  const kas=jobs.every(j=>4*diagnosis[j].saldo*akun>=3*diagnosis[j].akun*saldo)
  const waktu=k=>{
    const t=rows.flatMap(r=>r.cohort[k])
    return {n:t.length,hari:median(t),belum:t.filter(v=>v===181).length}
  }
  const awal=waktu('awal'),baru=waktu('baru')
  const level=syarat.level({d1:awal.hari,d90:baru.hari})
  const lulus=count(usulan)
  const t=Object.fromEntries(Object.keys(rows[0].titipan).map(k=>[k,sum(rows.map(r=>r.titipan[k]))]))
  const gagal=Object.fromEntries(Object.entries(syarat).map(([k,f])=>[k,count(r=>!f(r.data))]))
  gagal.koreksi=count(r=>r.tanpaPergi>.1)
  const arus=Object.fromEntries(Object.keys(rows[0].total).map(k=>[k,avg(r=>r.total[k])]))
  if(id==='tanpa') assert.equal(arus.toko+arus.kosmetik+arus.pindah,0)
  if(id==='akun') assert.ok(rows.every(r=>r.stress.akun*10===r.size))
  return {
    lama:count(lama),usulan:lulus,kas,level,lolos:lulus>=72 && kas && level,gagal,
    kelompok,profesi,rc:round(saldo/akun),awal,baru,
    acakGagal:round(sum(rows.map(r=>r.kasAcak))),
    stabil:{...(model===simulate?{naik:count(r=>r.koreksi.some(v=>v>.1)),turun:count(r=>r.koreksi.some(v=>v<-.1))}:{}),
      pulih:count(r=>!syarat.stabil(r.data)&&r.tanpaPergi<=.1),baruGagal:count(r=>syarat.stabil(r.data)&&r.tanpaPergi>.1)},
    panjang:avg(r=>r.data.long),top10:avg(r=>r.snapshots[180].top),selisih:avg(r=>r.data.selisih),
    terisi:round(t.isi/t.hadir),titipan:t,arus,
    ...(id==='akun'?{utama:avg(r=>r.stress.saldoUtama),reguler:avg(r=>r.stress.saldoReguler)}:{}),
    sha256:createHash('sha256').update(JSON.stringify(rows)).digest('hex')
  }
}

export async function validasi(){
  assert.equal(beku.pilihan,'dua bahan, upah lima langkah')
  assert.deepEqual(beku.x,{...load('beku.json').x,...rancangan[beku.pilihan]})
  assert.equal(beku.seeds.length,20)
  assert.equal(new Set(beku.seeds).size,20)
  assert.deepEqual(beku.cari,[45,50,60,65])
  const ids=Object.keys(kasus), antre=ids.slice(), hasil={}
  await Promise.all(Array.from({length:4},async()=>{
    while(antre.length){
      const id=antre.shift()
      hasil[id]=await new Promise((ok,no)=>{
        const worker=new Worker(new URL(import.meta.url),{workerData:id})
        worker.once('message',ok).once('error',no)
        worker.once('exit',code=>{if(code!==0) no(Error(id+' keluar '+code))})
      })
      const r=hasil[id]
      console.log(id,r.lama,r.usulan,r.kas,r.level,r.terisi,r.panjang)
    }
  }))
  return {beku,hasil:Object.fromEntries(ids.map(id=>[id,hasil[id]]))}
}

if(!isMainThread) parentPort.postMessage(hitung(workerData))
