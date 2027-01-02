import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
import beku from '../toko-onee-sama/beku.json' with {type:'json'}
import {simulate} from '../toko-onee-sama/model.mjs'
import {syarat} from '../titipan/saring.mjs'
import {mean,median,sum} from '../titipan-tahap/uji.mjs'

const {x,seeds}=beku
const expHarian=400
const bulat=n=>{assert.ok(Number.isFinite(n));return +n.toFixed(6)}
const tetap=['builder','lain','marjin','selisih','putar','mampu']
const masuk=['work','quest','hadiah','onee']
const keluar=['kosmetik','pasar','toko','pindah','ongkos']

function profil(rows){
  return Object.fromEntries(['kasual','reguler','intensif'].map((nama,i)=>{
    const data=rows.map(r=>r.stats[i])
    const pekan=sum(data.map(t=>t.days))/7
    const arus=keys=>sum(keys.map(k=>sum(data.map(t=>t[k]))))/pekan
    const m=arus(masuk),k=arus(keluar)
    return [nama,{masuk:bulat(m),keluar:bulat(k),rasio:bulat(k/m),
      tanpaModal:bulat(k/arus(['work','onee']))}]
  }))
}

function uji(suka,minat50){
  const calon={...x,expHarian,minat50,rumah:{...x.rumah,suka},koleksi:{...x.koleksi,suka}}
  const rows=[],diagnosis={}
  for(const size of [50,100]) for(const minat of [.25,.65]) for(const seed of seeds)
    rows.push(simulate({size,minat,seed,x:calon,diagnosis}))
  assert.equal(rows.length,80)
  const bagian=rows.filter(r=>seeds.indexOf(r.seed)<5)
  assert.equal(bagian.length,20)
  const dasar=rows.filter(r=>tetap.every(k=>syarat[k](r.data)))
  const lulus={
    lama:rows.filter(r=>Object.values(syarat).every(f=>f(r.data))).length,
    gabungan:dasar.filter(r=>syarat.stabil(r.data)&&syarat.panjang(r.data)).length,
    oq164:dasar.filter(r=>r.tanpaPergi<=.1&&syarat.panjang(r.data)).length,
    oq166:dasar.filter(r=>r.data.drift13<=.2&&r.data.long<=1.2).length
  }
  const profesi=Object.values(diagnosis)
  const saldo=sum(profesi.map(p=>p.saldo)),akun=sum(profesi.map(p=>p.akun))
  assert.equal(akun,6000)
  assert.equal(saldo,sum(rows.map(r=>r.money-r.dormant)))
  const kas=Math.min(...profesi.map(p=>p.saldo/p.akun*akun/saldo))
  const d1=median(rows.flatMap(r=>r.cohort.awal)),d90=median(rows.flatMap(r=>r.cohort.baru))
  const top=rows.map(r=>r.snapshots[180].top)
  return {suka,minat50,pasar:rows.length,lulus,
    gabungan:{kasTerendah:bulat(kas),kasCukup:kas>=.75,d1,d90,level:syarat.level({d1,d90})},
    rasio180per60:bulat(mean(rows.map(r=>r.data.long))),top10Hari180:bulat(mean(top)),
    pasarDiAtas30Persen:top.filter(v=>v>.3).length,
    profil20:profil(bagian),profil80:profil(rows)}
}

function cerita(peluang,bahan){
  return {peluang,aman:{bonus:1,bahan},berisiko:{bonus:bulat(peluang*x.risiko),
    bahan:bulat(peluang*bahan)},bonusJikaDua:bulat(peluang*2)}
}

const umur=peluang=>bulat(sum(peluang.map((p,i)=>p*(10+2*i)))/100)
assert.equal(new Set(seeds).size,20)
assert.equal(x.risiko,3)
const hasil={expHarian,
  ceritaPerKejadian:{tanpaKit:cerita(.35,0),kit55:cerita(.55,2),kit80:cerita(.8,2)},
  umurAlat:{dasar:umur([100,0,0]),lintas:umur([100,0,0]),lanjutan1:umur([88,10,2])},
  acak:uji(x.rumah.suka,x.minat50),
  a:uji(.8,x.minat50),b:uji(x.rumah.suka,.5),c:uji(.8,.5),d:uji(.7,.5)}
writeFileSync(new URL('hasil.json',import.meta.url),JSON.stringify(hasil,null,2)+'\n')
