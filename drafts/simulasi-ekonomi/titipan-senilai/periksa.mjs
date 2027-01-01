import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {pilihLot} from './model.mjs'
import {validasi} from './saring.mjs'

const acuan=JSON.parse(readFileSync(new URL('hasil.json',import.meta.url)))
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
console.log('Identik untuk 960 pasar uji dan 160 pembanding model asal. Neraca uang dan barang cocok.')
