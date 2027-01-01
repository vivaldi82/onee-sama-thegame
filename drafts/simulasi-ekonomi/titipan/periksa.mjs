import assert from 'node:assert/strict'
import {main,latih,tahap1,putaran1,putaran2,screen,validation,load} from './saring.mjs'

const beku=load('beku.json')
const hasil=load('hasil.json')
assert.deepEqual(hasil.main,main)
assert.deepEqual(hasil.latih,latih)
assert.deepEqual(beku.x,{...main,...putaran1.gratisTangga})
assert.equal(beku.pilihan,'putaran1.gratisTangga')
for(const [id,options] of Object.entries({tahap1,putaran1,putaran2})){
  assert.deepEqual(screen(options),hasil[id])
}
assert.deepEqual(validation(beku),hasil.validasi)
console.log('Hasil identik untuk 220 pasar penalaan dan 240 pasar uji rancangan beku.')
