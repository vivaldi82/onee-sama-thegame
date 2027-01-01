import assert from 'node:assert/strict'
import beku from '../toko-onee-sama/beku.json' with {type: 'json'}

const {x} = beku
assert.deepEqual([x.potongan, x.tarifTetap, x.upahTetap, x.upah, x.tangga], [5, 5, 100, 15, []])

// Contoh bahan dasar Miner dalam model TASK-077. Satu baris = satu pembelian paket selesai.
const biasa = 20, mahal = 10 * biasa, toko = 2 * biasa
const potongan = p => Math.ceil(p * x.tarifTetap / 100)
const jumlah = (baris, kolom) => baris.reduce((n, b) => n + b[kolom], 0)
const riwayat = (n, penjual = 3, pembeli = 3) => Array.from({length: n}, (_, i) => ({
  jual: 'J' + (i % penjual), beli: 'B' + (i % pembeli), harga: biasa, unit: 1
}))

// Masukan hanya penjualan sejenis menurut GAME-554, termasuk praktik.
function hitung(transaksi, pengganti = toko, wajib = 1) {
  const daftar = transaksi.slice(-20)
  const n = daftar.length
  const unik = k => new Set(daftar.map(b => b[k])).size
  const urut = daftar.map(b => b.harga / b.unit).sort((a, b) => a - b)
  const tengah = Math.floor(n / 2)
  const median = n % 2 ? urut[tengah] : (urut[tengah - 1] + urut[tengah]) / 2
  const rata = jumlah(daftar, 'harga') / jumlah(daftar, 'unit')
  const beragam = unik('jual') >= 3 && unik('beli') >= 3
  const acuan = n < 20 ? [pengganti, pengganti, pengganti]
    : [rata, median, beragam ? median : pengganti]
  return {n, rata, median, acuan, batas: acuan.map(h => Math.ceil(wajib * h))}
}

function kasus(awal, k, unit = 1) {
  const beli = riwayat(k, 1, 1).map(b => ({...b, unit, harga: unit * mahal}))
  const bayar = jumlah(beli, 'harga')
  const lebih = bayar - k * unit * biasa
  const biaya = beli.reduce((s, b) => s + potongan(b.harga), 0)
  const normal = hitung([...awal, ...beli.map(b => ({...b, harga: unit * biasa}))])
  const uji = hitung([...awal, ...beli])
  const selisih = uji.acuan.map((v, i) => v - normal.acuan[i])
  return {awal: awal.length, k, unit, ...uji, selisih, bayar, lebih, biaya}
}

function jalankan() {
  const penuh = [0, 1, 3, 10, 11].map(k => kasus(riwayat(20), k))
  const tipis = [3, 8].flatMap(n => [1, 3, 11].map(k => kasus(riwayat(n), k)))
  const sempit = [[2, 3], [3, 2], [1, 1]].flatMap(([j, b]) =>
    [1, 3, 11].map(k => ({j, b, ...kasus(riwayat(20, j, b), k)})))
  const paket = kasus(riwayat(20), 1, x.paket)
  return {penuh, tipis, sempit, paket}
}

const hasil = jalankan()
assert.deepEqual(jalankan(), hasil, 'Hasil pengulangan berbeda')
const {penuh, tipis, sempit, paket} = hasil
assert.deepEqual(penuh.map(r => [...r.acuan, ...r.selisih, r.bayar, r.lebih, r.biaya]), [
  [20, 20, 20, 0, 0, 0, 0, 0, 0],
  [29, 20, 20, 9, 0, 0, 200, 180, 10],
  [47, 20, 20, 27, 0, 0, 600, 540, 30],
  [110, 110, 110, 90, 90, 90, 2000, 1800, 100],
  [119, 200, 200, 99, 180, 180, 2200, 1980, 110]
])
assert.deepEqual(tipis.map(r => [r.n, r.rata, r.median]), [
  [4, 65, 20], [6, 110, 110], [14, 2260 / 14, 200],
  [9, 40, 20], [11, 760 / 11, 20], [19, 2360 / 19, 200]
])
for (const r of tipis) {
  assert.deepEqual(r.acuan, [40, 40, 40])
  assert.deepEqual(r.selisih, [0, 0, 0])
}
for (const r of sempit) {
  const acuan = penuh.find(v => v.k === r.k).acuan
  assert.deepEqual(r.acuan, [acuan[0], acuan[1], 40])
  assert.equal(r.selisih[2], 0)
}
for (const n of [3, 8]) {
  for (const k of [0, 1, 3, 11]) {
    const daftar = [...riwayat(n), ...riwayat(k, 1, 1).map(b => ({...b, harga: mahal}))]
    assert.deepEqual(hitung(daftar, biasa).acuan, [20, 20, 20])
    assert.deepEqual(hitung(daftar, toko).acuan, [40, 40, 40])
  }
}
assert.deepEqual([paket.acuan, paket.batas, paket.bayar, paket.biaya],
  [[57.5, 20, 20], [58, 20, 20], 1000, 50])
assert.deepEqual(hitung(riwayat(20).map(b => ({...b, harga: 41, unit: 2})), toko, 2).batas, [41, 41, 41])

// Penjualan terbaru menggusur satu-satunya transaksi penjual ketiga.
const batas = riwayat(20, 2, 3)
batas[0].jual = 'J2'
assert.deepEqual(hitung(batas).acuan, [20, 20, 20])
assert.deepEqual(kasus(batas, 1).acuan, [29, 20, 40])
assert.deepEqual(hitung([...batas, ...riwayat(1)]).acuan, [20, 20, 40])
assert.deepEqual(kasus(riwayat(19), 1).acuan, [29, 20, 20])

const beragam = riwayat(20)
for (const b of beragam.slice(-9)) b.harga = 30
assert.deepEqual(hitung(beragam).acuan, [24.5, 20, 20])
assert.deepEqual(kasus(beragam, 1).acuan, [33.5, 25, 25])
console.log(JSON.stringify(hasil, null, 2))
