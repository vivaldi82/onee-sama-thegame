import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync} from 'node:fs'
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads'
import {syarat} from '../titipan/saring.mjs'
import {sum,mean,median} from '../titipan-tahap/uji.mjs'
import dasar from '../titipan-tahap/beku.json' with {type:'json'}
import calon from '../fase7-tetap/calon.json' with {type:'json'}
import beku from './beku.json' with {type:'json'}
import {simulate,biaya,minat50,expPraktik} from './model.mjs'

const {x,seeds}=beku
const minatTurun=suka=>({minat50:.5,rumah:{...x.rumah,suka},koleksi:{...x.koleksi,suka}})
const wajib={acak:{},termurah:{termurah:true},praktik:{praktikBebas:true},praktikMurah:{praktikBebas:true,termurah:true}}
const kasus={...wajib,jarang:{titip:.5},ikut80:minatTurun(.8),ikut70:minatTurun(.7),akun:{},besar:{}}
const jobs=['Miner','Blacksmith','Jewelcraft','Alchemy','Builder']
const map=(keys,f)=>Object.fromEntries(keys.map(k=>[k,f(k)]))
const round=n=>{assert.ok(Number.isFinite(n));return +n.toFixed(6)}
const tetap=['builder','lain','marjin','selisih','putar','mampu']
const aturan={
  lama:r=>Object.values(syarat).every(f=>f(r.data)),
  gabungan:r=>syarat.stabil(r.data)&&syarat.panjang(r.data),
  oq164:r=>r.tanpaPergi<=.1&&syarat.panjang(r.data),
  oq166:r=>r.data.drift13<=.2&&r.data.long<=1.2
}
const skor=rows=>map(Object.keys(aturan),k=>rows.filter(r=>aturan[k](r)&&tetap.every(t=>syarat[t](r.data))).length)

function hitung(id){
  const diagnosis={},rows=[],kelompok=[]
  const besar=id==='besar',alt=id==='akun'
  for(const size of besar?[200]:[50,100]) for(const minat of [.25,.65]){
    const sub=[]
    for(const [i,seed] of seeds.entries()){
      if(besar && i%2!==Number(minat===.65)) continue
      const r=simulate({size,minat,seed,x:{...x,...kasus[id]},alt,diagnosis})
      if(alt) assert.equal(r.stress.akun*10,size)
      assert.equal(r.perubahan.length,10)
      assert.ok(Math.abs(Math.max(...r.perubahan.map(Math.abs))-r.data.drift13)<1e-12)
      for(const k of ['long','builder','other','marjin','selisih','turn','able','d1','d90','minimum'])
        assert.ok(Number.isFinite(r.data[k]),k)
      sub.push(r)
    }
    kelompok.push({size,minat,...skor(sub)})
    rows.push(...sub)
  }
  assert.equal(rows.length,besar?20:80)
  const count=f=>rows.filter(f).length
  const avg=f=>round(mean(rows.map(f)))
  const akun=sum(jobs.map(j=>diagnosis[j].akun)),saldo=sum(jobs.map(j=>diagnosis[j].saldo))
  assert.equal(akun,besar?4000:6000)
  assert.equal(saldo,sum(rows.map(r=>r.money-r.dormant)))
  const profesi=map(jobs,j=>{
    const d=diagnosis[j],rc=d.saldo/d.akun
    return {akun:d.akun,saldo:d.saldo,rc:round(rc),rasio:round(rc*akun/saldo),neto:avg(r=>r.jobs[j].net),
      terendah:count(r=>r.data.selisih>.3 && r.jobs[j].net===Math.min(...jobs.map(k=>r.jobs[k].net))),
      tertinggi:count(r=>r.data.selisih>.3 && r.jobs[j].net===Math.max(...jobs.map(k=>r.jobs[k].net)))}
  })
  const kas=jobs.every(j=>4*diagnosis[j].saldo*akun>=3*diagnosis[j].akun*saldo)
  const waktu=k=>{
    const t=rows.flatMap(r=>r.cohort[k])
    return {n:t.length,hari:median(t),belum:t.filter(n=>n===181).length}
  }
  const awal=waktu('awal'),baru=waktu('baru')
  const level=syarat.level({d1:awal.hari,d90:baru.hari})
  const nilai=skor(rows)
  const gagal=map(Object.keys(syarat),k=>count(r=>!syarat[k](r.data)))
  gagal.koreksi=count(r=>r.tanpaPergi>.1)
  gagal.goyang166=count(r=>r.data.drift13>.2)
  gagal.naik166=count(r=>r.perubahan.some(v=>v>.2))
  gagal.turun166=count(r=>r.perubahan.some(v=>v<-.2))
  gagal.panjang166=count(r=>r.data.long>1.2)
  const arus=rows.flatMap(r=>r.ratios.slice(4))
  const hariAkun=sum(rows.map(r=>r.belanja.hariAkun))
  const perPekan=map(['bekal','koleksi','hiasan'],k=>round(7*sum(rows.map(r=>r.belanja[k]))/hariAkun))
  const titipan=map(['hadir','coba','isi','mahal','kurang','kosong'],k=>sum(rows.map(r=>r.titipan[k])))
  return {
    pasar:rows.length,...nilai,kas,level,
    ...(id in wajib?{lulus:nilai.oq166>=72&&kas&&level}:{}),
    gagal,kelompok,awal,baru,profesi,rc:round(saldo/akun),
    saldo60:avg(r=>r.data.m60),saldo180:avg(r=>r.data.m180),panjang:avg(r=>r.data.long),
    top10:avg(r=>r.snapshots[180].top),builder:avg(r=>r.data.builder),builderMin:round(Math.min(...rows.map(r=>r.data.builder))),
    selisih:avg(r=>r.data.selisih),keluarMasuk:{min:round(Math.min(...arus)),rata:round(mean(arus)),maks:round(Math.max(...arus))},
    perPekan,hariAkun,titipan,beliKoleksi:sum(rows.map(r=>r.koleksi.beli)),
    ...(alt?{utama:avg(r=>r.stress.saldoUtama),reguler:avg(r=>r.stress.saldoReguler)}:{}),
    sha256:createHash('sha256').update(JSON.stringify(rows)).digest('hex')
  }
}

function periksaCalon(){
  const [nama,isi]=Object.entries(calon)[0]
  assert.equal(beku.pilihan,nama)
  assert.deepEqual(x,{...dasar.x,expAlat:1.5,...isi})
  assert.equal(seeds.length,20)
  assert.equal(new Set(seeds).size,20)
  assert.ok(seeds.every(n=>Number.isSafeInteger(n)&&n>=2040000000&&n<2147483647))
  assert.deepEqual([x.upahTetap,x.tarifTetap,x.potongan,x.titip],[100,5,5,.7])
  assert.deepEqual([1,20,21,33].map(n=>biaya(n,x.tarifTetap)),[1,1,2,2])
  for(const [i,k] of ['dasar','lintas','L1'].entries()){
    for(const j of jobs) assert.equal(expPraktik('a/'+k,j,x),(i+1)*(j==='Blacksmith'?150:100))
  }
  assert.deepEqual([49,50].map(level=>minat50({path:{level}},x)),[1,.9])
  const batas=(drift13,long)=>aturan.oq166({data:{drift13,long}})
  assert.ok(batas(.2,1.2)&&!batas(.20001,1.2)&&!batas(.2,1.20001))
}

if(!isMainThread) parentPort.postMessage(hitung(workerData))
else{
  periksaCalon()
  const file=new URL('hasil.json',import.meta.url)
  const simpan=process.argv[2]==='--simpan'
  const acuan=simpan?null:JSON.parse(readFileSync(file,'utf8'))
  if(!simpan) assert.deepStrictEqual(beku,acuan.beku)
  const ids=Object.keys(kasus),antre=ids.slice(),hasil={}
  await Promise.all(Array.from({length:5},async()=>{
    while(antre.length){
      const id=antre.shift()
      const r=await new Promise((ok,no)=>{
        const w=new Worker(new URL(import.meta.url),{workerData:id})
        w.once('message',ok).once('error',no)
        w.once('exit',code=>{if(code) no(Error(id+' keluar '+code))})
      })
      hasil[id]=r
      console.log(id,r.lama,r.gabungan,r.oq164,r.oq166,r.kas,r.level)
    }
  }))
  const pasar=sum(ids.map(k=>hasil[k].pasar))
  assert.equal(pasar,660)
  const keluaran={beku,pasar,lulus:Object.keys(wajib).every(id=>hasil[id].lulus),hasil:map(ids,k=>hasil[k])}
  if(simpan) writeFileSync(file,JSON.stringify(keluaran,null,2)+'\n',{flag:'wx'})
  else assert.deepStrictEqual(keluaran,acuan)
  console.log(simpan?'Acuan tersimpan.':'Identik dengan acuan.','Neraca uang dan barang cocok di',pasar,'pasar.')
}
