import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {pilihLot,tahapHari,tersedia,tingkat,biaya} from './model.mjs'
import beku from './beku.json' with {type:'json'}
import {validasi} from './saring.mjs'

const acuan=JSON.parse(readFileSync(new URL('hasil.json',import.meta.url)))
assert.deepStrictEqual(acuan.beku,beku)
const {minta,tarif,tangga,potongan}=beku.x
assert.deepEqual([0,1/3,2/3,1-Number.EPSILON].map(u=>tahapHari(u,minta)),['dasar','lintas','L1','L1'])
for(const [uang,persen,upah] of [[999,0,100],[1000,0,90],[1049,0,90],[1050,10,90],[1070,10,80],
  [1149,10,80],[1150,15,70],[1220,15,60],[1300,15,50],[2000,15,50]]){
  assert.equal(tingkat(uang,1000,tarif,0),persen)
  assert.equal(tingkat(uang,1000,tangga,100),upah)
}
assert.equal(tingkat(2000,0,tarif,0),0)
assert.equal(tingkat(2000,0,tangga,100),100)
assert.equal(biaya(3*11,10),4)
assert.equal(biaya(3*11,potongan),5)
const jenis=['a/dasar','a/lintas','b/lintas','a/L1']
const akun={cash:0,simpanan:{'a/dasar':2,'a/lintas':1}}
const lot={seller:'lain',n:1,price:100}
const pasar={'a/dasar':[lot],'a/lintas':[lot,{...lot,seller:akun}],'b/lintas':[{...lot}],'a/L1':[]}
const lintas=['a/lintas','b/lintas']
assert.deepEqual(tersedia(jenis,'lintas',pasar,akun,1),lintas)
assert.deepEqual(tersedia(jenis,'lintas',pasar,akun,2),jenis)
pasar['a/lintas'].push({...lot})
assert.deepEqual(tersedia(jenis,'lintas',pasar,akun,2),lintas)
pasar['a/lintas']=[{...lot,n:5}]
assert.deepEqual(tersedia(jenis,'lintas',pasar,akun,2),lintas)
assert.deepEqual(tersedia(jenis,'L1',pasar,akun,1),jenis)
// Untuk satu atau dua unit, semua pilihan termurah dapat ditemukan dengan enumerasi pasangan.
const sendiri={seller:'saya',price:1,n:2}
const contoh=[{price:10,n:1},{price:11,n:2},{price:12,n:1},{price:14,n:3},{price:15,n:1}]
for(let mask=0;mask<32;mask++){
  const jual=contoh.filter((_,i)=>mask&(1<<i))
  const pasar=[sendiri,...jual]
  for(const perlu of [1,2]) for(let dana=0;dana<=60;dana++){
    const harga=lot=>lot.n*lot.price
    const opsi=jual.flatMap((lot,i)=>lot.n>=perlu?[harga(lot)]:
      jual.slice(i+1).map(l=>harga(lot)+harga(l)))
    const min=Math.min(...opsi)
    for(const murah of [true,false]){
      const {ada,terbaik}=pilihLot(pasar,'saya',perlu,dana,murah)
      assert.equal(ada,jual.length>0)
      assert.equal(!!terbaik,min<=dana)
      if(!terbaik) continue
      const {lots,harga:total}=terbaik
      assert.equal(new Set(lots).size,lots.length)
      assert.ok(lots.every(l=>jual.includes(l)))
      assert.ok(lots.reduce((n,l)=>n+l.n,0)>=perlu)
      assert.equal(total,lots.reduce((n,l)=>n+harga(l),0))
      assert.ok(total<=dana)
      if(murah) assert.equal(total,min)
    }
  }
}
const ulang=await validasi()
assert.deepStrictEqual(ulang,acuan)
console.log('Identik untuk 800 pasar uji dan 160 pembanding model asal. Neraca uang, barang dan simpanan cocok.')
