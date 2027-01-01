import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads'
import {syarat} from '../titipan/saring.mjs'
import {simulate as asal} from '../fase7-murah/model.mjs'
import {simulate} from './model.mjs'
import {mean,median,sum} from './uji.mjs'
import beku from './beku.json' with {type:'json'}
import dasar from '../titipan-senilai/beku.json' with {type:'json'}
import rancangan from '../fase7-murah/rancangan.json' with {type:'json'}

const jobs=['Miner','Blacksmith','Jewelcraft','Alchemy','Builder']
const byJob=f=>Object.fromEntries(jobs.map(j=>[j,f(j)]))
const round=n=>{assert.ok(Number.isFinite(n));return +n.toFixed(5)}
const lama=r=>Object.values(syarat).every(f=>f(r.data))
const tetap=Object.entries(syarat).filter(([k])=>!['level','kas','stabil'].includes(k))
const lain=r=>tetap.every(([,f])=>f(r.data))
const gabungan=r=>syarat.stabil(r.data) && lain(r)
const usulan=r=>r.tanpaPergi<=.1 && lain(r)
const kasus={
  utama:{},termurah:{termurah:true},praktik:{praktikBebas:true},
  praktikMurah:{praktikBebas:true,termurah:true},tanpa:{pilihan:false},akun:{},
  ...Object.fromEntries(beku.cari.map(n=>['isi'+n,{termurah:true,titip:n/100}])),
  asal70:{},asalMurah:{termurah:true}
}

function hitung(id){
  const model=id.startsWith('asal')?asal:simulate
  const x={...beku.x,...kasus[id]}
  const rows=[], diagnosis={}, kelompok=[]
  for(const size of [50,100]) for(const minat of [.25,.65]){
    const sub=beku.seeds.map(seed=>model({size,minat,seed,x,alt:id==='akun',diagnosis}))
    rows.push(...sub)
    kelompok.push({size,minat,lama:sub.filter(lama).length,gabungan:sub.filter(gabungan).length,usulan:sub.filter(usulan).length})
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
  const skor={lama:count(lama),gabungan:count(gabungan),usulan:lulus}
  const lolos={lama:skor.lama>=72,gabungan:skor.gabungan>=72 && kas && level,usulan:lulus>=72 && kas && level}
  const t=Object.fromEntries(Object.keys(rows[0].titipan).map(k=>[k,sum(rows.map(r=>r.titipan[k]))]))
  const gagal=Object.fromEntries(Object.entries(syarat).map(([k,f])=>[k,count(r=>!f(r.data))]))
  gagal.koreksi=count(r=>r.tanpaPergi>.1)
  const arus=Object.fromEntries(Object.keys(rows[0].total).map(k=>[k,avg(r=>r.total[k])]))
  if(id==='tanpa') assert.equal(arus.toko+arus.kosmetik+arus.pindah,0)
  if(id==='akun') assert.ok(rows.every(r=>r.stress.akun*10===r.size))
  const tahap=model===asal?{}:{
    undi:['dasar','lintas','L1'].map(k=>sum(rows.map(r=>r.tahapUji.undi[k]))),
    lain:sum(rows.map(r=>r.tahapUji.lain)),sisaLain:sum(rows.map(r=>r.tahapUji.sisaLain)),
    pekan:[0,10,15].map(k=>sum(rows.map(r=>r.tahapUji.zona[k])))
  }
  return {
    ...skor,kas,level,lolos,gagal,tahap,
    kelompok,profesi,rc:round(saldo/akun),awal,baru,
    acakGagal:round(sum(rows.map(r=>r.kasAcak))),
    stabil:{naik:count(r=>r.koreksi.some(v=>v>.1)),turun:count(r=>r.koreksi.some(v=>v<-.1)),
      maks:round(Math.max(...rows.flatMap(r=>r.koreksi))),min:round(Math.min(...rows.flatMap(r=>r.koreksi))),
      pulih:count(r=>!syarat.stabil(r.data)&&r.tanpaPergi<=.1),baruGagal:count(r=>syarat.stabil(r.data)&&r.tanpaPergi>.1)},
    panjang:avg(r=>r.data.long),top10:avg(r=>r.snapshots[180].top),selisih:avg(r=>r.data.selisih),
    terisi:round(t.isi/t.hadir),titipan:t,arus,
    praktikBlacksmith:avg(r=>r.asal.Blacksmith.praktik??0),
    ...(id==='akun'?{utama:avg(r=>r.stress.saldoUtama),reguler:avg(r=>r.stress.saldoReguler)}:{}),
    sha256:createHash('sha256').update(JSON.stringify(rows)).digest('hex')
  }
}

export async function validasi(){
  assert.equal(beku.pilihan,'tahap diminta, potongan dua langkah')
  assert.deepEqual(rancangan[beku.pilihan],{minta:[1,1,1],tarif:[[105,10],[115,15]]})
  assert.deepEqual(beku.x,{...dasar.x,...rancangan[beku.pilihan]})
  assert.equal(beku.x.potongan,15)
  assert.equal(beku.x.titip,.7)
  assert.equal(beku.seeds.length,20)
  assert.equal(new Set(beku.seeds).size,20)
  assert.ok(beku.seeds.every(n=>Number.isSafeInteger(n)&&n>=1100000000&&n<2000000000))
  assert.deepEqual(beku.cari,[50,55,60,65])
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
      console.log(id,r.lama,r.gabungan,r.usulan,r.kas,r.level,r.terisi,r.panjang)
    }
  }))
  const terendah=[...beku.cari,70].find(n=>hasil[n===70?'termurah':'isi'+n].lolos.usulan)??null
  const lulus=hasil.utama.lolos.usulan && hasil.termurah.lolos.usulan
  return {beku,lulus,terendah,hasil:Object.fromEntries(ids.map(id=>[id,hasil[id]]))}
}

if(!isMainThread) parentPort.postMessage(hitung(workerData))
