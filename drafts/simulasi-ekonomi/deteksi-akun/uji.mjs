import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {isMainThread,parentPort,workerData,Worker} from 'node:worker_threads'
import {pasar,variasi,jumlah} from './pasar.mjs'
import {baca,kelas,fitur} from './nilai.mjs'
import {simulate} from './model.mjs'
import awal from '../toko-onee-sama/beku.json' with {type:'json'}
import arsip from '../toko-onee-sama/hasil.json' with {type:'json'}

const latihan={seeds:[14842,17805,12789,88829,98911,81477],sizes:[50,100],
  rule:{samples:10,sellers:3,factor:2,seconds:15,minimum:80,share:25,income:5,energy:12,work:85,privateDays:4,low:10},choice:'ringkas'}
const metode=['saring',...fitur,'semua',...fitur.map(k=>'tanpa-'+k),'dua','tiga','empat','pasangan','ketat','ringkas','bukti','hemat']
const round=n=>+n.toFixed(4)
const avg=xs=>xs.reduce((s,x)=>s+x,0)/xs.length
const read=name=>JSON.parse(readFileSync(new URL(name,import.meta.url),'utf8'))
function rekam(table,k,c){
  const r=table[k]??={}
  r.n??=0
  r.kuat??=0
  r.lihat??=0
  r.n++
  if(c===2) r.kuat++
  if(c===1) r.lihat++
  return r
}
function banding(seed){
  const rows=[]
  for(const size of [50,100]) for(const minat of [.25,.65]){
    const opts={size,seed,minat,x:awal.x,alt:true}
    let transfer
    const a=simulate({...opts,audit:all=>{
      transfer=avg(all.filter(p=>p.main && p.join<=60).map(p=>p.transfer))
    }}).stress
    const b=simulate({...opts,noTransfer:true}).stress
    assert.equal(a.utama,b.utama)
    assert.equal(a.pembanding,b.pembanding)
    assert.equal(b.pindahan,0)
    const utama=a.saldoUtama,umum=a.saldoReguler,utama0=b.saldoUtama,umum0=b.saldoReguler
    rows.push({utama,umum,utama0,umum0,transfer,sisa:utama0-umum0,
      pengaruhUtama:utama-utama0,pengaruhUmum:umum-umum0,efek:utama-umum-(utama0-umum0)})
  }
  return rows
}
function uji(seed,cfg,train){
  const kasus={},jujur={},ujiFitur={},contoh={},hash=createHash('sha256')
  const catat=(o,k,v)=>o[k]=(o[k]??0)+v
  const run=(size,mode,n=0)=>{
    const opts={size,seed,mode,n}
    const m=pasar(opts)
    const base=n?pasar({...opts,kontrol:true}):null
    const cases=baca(m.players,m.trades,cfg.rule)
    const id=[size,mode,n].join('/')
    const res=cases.map(c=>kelas(c,cfg.choice))
    hash.update(JSON.stringify([id,res,m.cash,m.shop,m.trades.length,base]))
    for(const [i,c] of cases.entries()){
      const label=m.label[i], cls=res[i]
      if(label==='dummy') continue
      const main=label==='utama'
      const grup=['pasangan','bergantian','kakak'].includes(label)?'keluarga':label.startsWith('teman')?'teman':label
      const tipe=main?(n>=2 && ['polos','wajar'].includes(mode)?mode:'lain'):grup
      for(const method of metode){
        const k=method+'/'+tipe
        rekam(ujiFitur,k,kelas(c,method))
      }
      if(main){
        const r=rekam(kasus,id,cls)
        const saldo=m.cash-base.cash
        const benefit=saldo+m.shop-base.shop
        Object.assign(r,{saldo,benefit,miss:cls?0:benefit,missSaldo:cls?0:saldo,missAbove:Number(!cls && benefit>4*cfg.rule.low),
          external:m.external,paid:m.paid,discount:m.discount,
          links:m.links,served:m.served,weekSales:m.weekSales,eligible:m.eligible,trades:m.trades.length})
        if(!train && (n===4 || !cls) && !contoh[mode+'/'+cls]){
          contoh[mode+'/'+cls]={seed,id,cls,benefit,...c}
        }
      }else{
        rekam(jujur,[size,label].join('/'),cls)
        if(cls || c.passed) catat(kasus[id]??={},'calonJujur',1)
        if(cls) catat(kasus[id],cls===2?'kuatJujur':'lihatJujur',1)
        catat(kasus[id]??={},'nJujur',1)
        if(!train && cls && !contoh[label+'/'+cls]) contoh[label+'/'+cls]={seed,id,cls,...c}
      }
    }
  }
  for(const size of cfg.sizes){
    for(const mode of variasi) for(const n of jumlah) run(size,mode,n)
    run(size,'sosial')
  }
  run(10,'kecil')
  return {kasus,jujur,ujiFitur,contoh,hash:hash.digest('hex')}
}
function gabung(rows,field){
  const table={}
  for(const row of rows) for(const [key,v] of Object.entries(row[field])){
    const r=table[key]??={}
    for(const [k,x] of Object.entries(v)) r[k]=(r[k]??0)+x
  }
  return table
}
function ringkas(rows,cfg){
  const kasus=gabung(rows,'kasus'),jujur=gabung(rows,'jujur'),fitur=gabung(rows,'ujiFitur')
  const lulus={utama:true,jujur:true}
  const perPelaku={},kelompok={},detail={}
  for(const [id,v] of Object.entries(kasus)){
    const [s,mode,n]=id.split('/')
    if(!+n) continue
    assert.equal(v.n,rows.length)
    if(['polos','wajar'].includes(mode) && +n>=2 && (v.kuat+v.lihat)*10<9*v.n) lulus.utama=false
    for(const [tbl,k] of [[perPelaku,mode],[detail,mode+'/'+n]]){
      const r=tbl[k]??={}
      for(const [f,x] of Object.entries(v)) r[f]=(r[f]??0)+x
    }
  }
  for(const [key,v] of Object.entries(jujur)){
    const [s,k]=key.split('/')
    const g=['pasangan','bergantian','kakak'].includes(k)?'keluarga':k.startsWith('teman')?'teman':k
    for(const id of [g,s+'/'+g]){
      const r=kelompok[id]??={}
      for(const [f,x] of Object.entries(v)) r[f]=(r[f]??0)+x
    }
  }
  for(const [key,v] of Object.entries(kelompok)){
    if(['umum','keluarga','teman'].includes(key.split('/').at(-1)) && v.kuat*100>v.n) lulus.jujur=false
  }
  for(const r of [...Object.values(detail),...Object.values(perPelaku),...Object.values(kasus)]) if(r.n){
    const m=r.n-r.kuat-r.lihat
    r.lolos=m
    r.rcPekan=round(r.benefit/(4*r.n))
    r.saldoPekan=round(r.saldo/(4*r.n))
    r.rcLolos=m?round(r.miss/(4*m)):null
    r.saldoLolos=m?round(r.missSaldo/(4*m)):null
    r.bagianLuar=r.external?round(r.external/(r.external+r.paid)):0
  }
  for(const mode of variasi.filter(m=>m.startsWith('samar')))
    assert.ok(Math.abs(perPelaku[mode].bagianLuar-Number(mode.slice(5))/100)<.005)
  const contoh={}
  for(const row of rows) for(const [k,v] of Object.entries(row.contoh)) contoh[k]??=v
  return {lulus,kelompok,jujur,perPelaku,detail,kasus,fitur,contoh,hash:rows.map(r=>r.hash)}
}
async function batch(jobs){
  const result=Array(jobs.length)
  let index=0
  await Promise.all(Array.from({length:5},async()=>{
    while(index<jobs.length){
      const i=index++
      result[i]=await new Promise((resolve,reject)=>{
        const w=new Worker(new URL(import.meta.url),{workerData:jobs[i]})
        w.once('message',resolve).once('error',reject)
        w.once('exit',code=>{if(code) reject(Error('worker '+code))})
      })
    }
  }))
  return result
}
export async function hitung(train){
  const cfg=train?latihan:read('beku.json')
  const seeds=cfg.seeds
  assert.ok(new Set([...seeds,...awal.seeds]).size===seeds.length+awal.seeds.length)
  if(!train){
    assert.ok(seeds.length>=20 && seeds.every(s=>!latihan.seeds.includes(s)))
    assert.deepEqual(cfg.sizes,[50,100])
    assert.deepEqual(cfg.latihan,latihan.seeds)
    assert.deepEqual(cfg.rule,latihan.rule)
    assert.ok(metode.includes(cfg.choice))
  }
  const rows=await batch(seeds.map(seed=>({seed,cfg,train})))
  const r=ringkas(rows,cfg)
  if(train) return r
  const paired=(await batch(awal.seeds.map(seed=>({seed})))).flat()
  const task077={n:paired.length}
  for(const k in paired[0]) task077[k]=+avg(paired.map(t=>t[k])).toFixed(6)
  assert.equal(task077.utama,arsip.hasil.akun.utama)
  assert.equal(task077.umum,arsip.hasil.akun.reguler)
  return {beku:cfg,task077,...r}
}
function tampil(r){
  console.log(r.lulus,r.kelompok)
  for(const [k,v] of Object.entries(r.perPelaku)) console.log(k,v.kuat,v.lihat,v.lolos,v.rcPekan,v.rcLolos,v.bagianLuar)
  console.log('Metode | kuat+lihat per kelompok')
  for(const method of metode){
    const f=k=>r.fitur[method+'/'+k]??{kuat:0,lihat:0}
    console.log(method,...['polos','wajar','lain','umum','keluarga','teman','tunggal','kecil'].map(k=>f(k).kuat+'+'+f(k).lihat))
  }
}
if(!isMainThread){
  const {seed,cfg,train}=workerData
  parentPort.postMessage(cfg?uji(seed,cfg,train):banding(seed))
} else if(import.meta.main){
  const arg=process.argv[2]
  assert.ok(['--latih','--simpan'].includes(arg))
  const train=arg==='--latih'
  const data=await hitung(train)
  if(!train) writeFileSync(new URL('hasil.json',import.meta.url),JSON.stringify(data,null,2)+'\n',{flag:'wx'})
  tampil(data)
}
