import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads'
import {syarat} from '../titipan/saring.mjs'
import {simulate,random} from './model.mjs'
import {lanjut} from './barang.mjs'
import {mean,median,sum} from './uji.mjs'
import beku from './beku.json' with {type:'json'}
import sumber from '../titipan-tahap/beku.json' with {type:'json'}
import acuan from '../titipan-tahap/hasil.json' with {type:'json'}
import cfg from '../rilis-pertama/parameter.json' with {type:'json'}

const tangga=[[3,4,6],[2,3,5],[3,6,12]]
const tetap=Object.entries(syarat).filter(([k])=>!['level','kas','stabil'].includes(k))
const lulus=r=>r.tanpaPergi<=.1 && tetap.every(([,f])=>f(r.data))
const peta=(keys,f)=>Object.fromEntries(keys.map(k=>[k,f(k)]))
const bulat=v=>{assert.ok(Number.isFinite(v));return +v.toFixed(6)}
const jumlah=rows=>peta(Object.keys(rows[0]),k=>sum(rows.map(r=>r[k])))

function pasar({risiko,paksa,graf,perilaku,termurah}){
  const x={...beku.x,risiko,termurah}
  const diagnosis={}, rows=[], metrik=[]
  for(const size of [50,100]) for(const minat of [.25,.65]) for(const seed of beku.seeds){
    const ukur={}
    const r=simulate({size,minat,seed,x,diagnosis,uji:{paksa,graf,perilaku},ukur})
    rows.push(r)
    metrik.push({...ukur,lulus:+lulus(r),uangAktif:r.money-r.dormant})
  }
  const sha256=createHash('sha256').update(JSON.stringify(rows)).digest('hex')
  const akun=sum(Object.values(diagnosis).map(d=>d.akun))
  const saldo=sum(metrik.map(r=>r.uangAktif))
  assert.equal(akun,6000)
  assert.equal(saldo,sum(Object.values(diagnosis).map(d=>d.saldo)))
  const rasio=peta(Object.keys(diagnosis),j=>diagnosis[j].saldo*akun/(diagnosis[j].akun*saldo))
  const kas=Object.values(rasio).every(v=>v>=.75)
  const hari=k=>median(rows.flatMap(r=>r.cohort[k]))
  const d1=hari('awal'),d90=hari('baru'), level=syarat.level({d1,d90})
  const skor=rows.filter(lulus).length
  if(risiko===3 && !graf){
    const ref=acuan.hasil[termurah?'termurah':'utama']
    assert.equal(sha256,ref.sha256)
    assert.equal(skor,termurah?77:75)
    assert.equal(skor,ref.usulan)
    assert.equal(kas && level,true)
  }
  const oq={skor,kas,rasio,d1,d90,level,stabilGagal:rows.filter(r=>r.tanpaPergi>.1).length,
    saldo180per60:bulat(mean(rows.map(r=>r.data.long)))}
  return {sha256,oq,metrik}
}

if(!isMainThread) parentPort.postMessage(pasar(workerData))

// EXP pemain tidak memengaruhi aksi atau level profesi. Putar ulang hanya keberhasilan work.
function hitung(metrik,t,perilaku){
  const perBenih=beku.seeds.map((seed,i)=>jumlah([0,20,40,60].map(offset=>{
    const m=metrik[i+offset]
    const undi=random(seed^0x9638af51)
    let exp=m.amanWork
    if(perilaku==='tanpa') exp+=m.lolosWork*t[0]
    else for(let n=0;n<m.lolosWork;n++) exp+=lanjut(t[0],t,perilaku,undi)
    return {...m,exp,expTotal:m.expLain+exp,barang:m.bahanKit+m.barangGraf}
  })))
  return {perBenih,total:jumlah(perBenih)}
}

// Hapus satu benih beserta empat pasarnya pada kedua sisi pasangan.
function banding(a,b){
  const kunci=['kit','miner','builder','exp','barang','barangGraf','bahanKit','expTotal','uangAktif']
  return peta(kunci,k=>{
    const persen=(x,y)=>100*(x-y)/y
    const x=a.total[k],y=b.total[k]
    const hapus=a.perBenih.map((r,i)=>persen(x-r[k],y-b.perBenih[i][k]))
    const pusat=mean(hapus)
    const se=Math.sqrt(19/20*sum(hapus.map(v=>(v-pusat)**2)))
    return {persen:bulat(persen(x,y)),sePoin:bulat(se)}
  })
}

function nilai(jalur,ref,t,perilaku){
  const {oq,metrik,sha256}=jalur
  const uji=hitung(metrik,t,perilaku)
  const a=uji.total,b=ref.total
  const syarat1=oq.skor>=72 && oq.kas && oq.level
  const syarat2=['kit','miner','builder'].every(k=>100*a[k]>=95*b[k])
  const syarat3=['exp','barang'].every(k=>100*a[k]<=102*b[k])
  return {oq,total:a,lakuBuilder:bulat(a.builder/a.produksi),delta:banding(uji,ref),
    syarat:[syarat1,syarat2,syarat3],aman:syarat1&&syarat2&&syarat3,sha256}
}

export async function validasi(){
  assert.deepEqual(beku,sumber)
  assert.equal(new Set(beku.seeds).size,20)
  assert.equal(cfg.cerita,.1)
  assert.equal(beku.x.risiko,3)
  const kasus=[], tugas=new Map(), jenis=['acak','termurah']
  function id(t,paksa,lingkup,perilaku,termurah){
    const risiko=t[0]
    // Pada bonus 3, 0,35 × 3 > 1. Pada bonus 2 tanpa paksaan, graf selalu aman.
    const graf=lingkup==='keduanya' && perilaku!=='pulang' && (risiko===3 || paksa)
    const opsi={risiko,paksa:paksa && risiko===2,graf:graf?t:null,perilaku:graf?perilaku:null,termurah}
    const key=JSON.stringify(opsi)
    tugas.set(key,opsi)
    return key
  }
  for(const paksa of [false,true]) for(const t of tangga){
    for(const lingkup of ['work','keduanya']) for(const perilaku of ['pulang','campur','lanjut']){
      const jalur=peta(jenis,j=>({
        ref:id(t,paksa,'tanpa',null,j==='termurah'),
        uji:id(t,paksa,lingkup,perilaku,j==='termurah')
      }))
      kasus.push({paksa,t,lingkup,perilaku,jalur})
    }
  }
  const hasil=new Map(), antre=[...tugas]
  await Promise.all(Array.from({length:8},async()=>{
    while(antre.length){
      const [k,opsi]=antre.shift()
      const r=await new Promise((ok,no)=>{
        const w=new Worker(new URL(import.meta.url),{workerData:opsi})
        w.once('message',ok).once('error',no)
        w.once('exit',code=>{if(code) no(Error('Worker '+code))})
      })
      hasil.set(k,r)
      console.log(hasil.size,k,r.oq.skor)
    }
  }))
  const pembanding={}
  const kombinasi=kasus.map(({paksa,t,lingkup,perilaku,jalur})=>{
    const dasar=t[0]+(paksa?'Semua':'Biasa')
    const nilaiPasar=peta(jenis,j=>{
      const {ref,uji}=jalur[j]
      const asal=hasil.get(ref)
      const kontrol=hitung(asal.metrik,t,'tanpa')
      pembanding[dasar]??={}
      pembanding[dasar][j]=nilai(asal,kontrol,t,'tanpa')
      const r=nilai(hasil.get(uji),kontrol,t,perilaku)
      if(perilaku==='pulang') assert.deepEqual(r,pembanding[dasar][j])
      if(lingkup==='work') assert.equal(r.sha256,asal.sha256)
      return r
    })
    return {dasar,t,lingkup,perilaku,...nilaiPasar,aman:jenis.every(j=>nilaiPasar[j].aman)}
  })
  return {beku,pasarDihitung:hasil.size*80,pembanding,kombinasi}
}
