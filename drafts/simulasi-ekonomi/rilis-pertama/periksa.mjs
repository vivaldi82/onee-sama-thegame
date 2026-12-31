import assert from 'node:assert/strict'
import {read,digest,validate} from './jalan.mjs'

const frozen=read('beku')
const {awal,putaran1,putaran2,...expected}=read('hasil')
assert.equal(digest(read('parameter')),frozen.parameter,'Parameter berbeda dari pembekuan')
assert.equal(digest({awal,putaran1,putaran2}),frozen.latih,'Penalaan berbeda dari pembekuan')
const actual=await validate(frozen)
assert.equal(actual.pasar.length,40)
assert.equal(new Set(actual.pasar.map(t=>[t.size,t.minat,t.seed].join('/'))).size,40)
for(const t of actual.pasar){
  assert.equal(t.masuk-t.keluar,t.akhir)
  assert.ok(t.akhir>=t.berhenti && t.berhenti>0)
  assert.match(t.checks,/^[01]{9}$/)
}
assert.equal(actual.akun.akun,frozen.stress.size/10)
assert.ok(actual.akun.pindahan>0)
assert.ok(actual.validasi.sales[4]>0)
assert.ok(actual.kontrol.satuan.sales.slice(1).every(n=>n===0))
for(const k of ['kosmetik','pindah','toko']) assert.equal(actual.kontrol.tanpa.total[k],0)
assert.deepEqual(actual,expected,'Hasil pengulangan berbeda dari hasil.json')
console.log('Identik: 40 pasar validasi, 2 × 20 kontrol dan 1 pasar akun tambahan. Neraca harian cocok.')
console.log('Lulus per syarat:',actual.validasi.checks.join(', '),'| Semua:',actual.validasi.pass)
