// TASK-059. Semua transaksi dan saldo di sini data uji, tanpa parameter permainan.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const wib = (hari, jam = '00:00') => Date.parse(`2026-12-${hari}T${jam}+07:00`)
const hari = 86400000
const awal = wib(25), akhir = wib(31, '16:40')
const jumlah = a => a.reduce((s, n) => s + n, 0)
const bagi = (x, y) => y ? x / y : null
const perubahan = (x, y) => y && x != null ? (x - y) / y : null
const persen = n => n == null ? 'belum ada pembanding' : (100 * n).toFixed(2) + '%'
const profesi = ['Miner', 'Blacksmith', 'Jewelcraft', 'Alchemy', 'Builder']
const [M, B, J, A, P] = profesi
const saldo = { a: 520, b: 495, c: 310, d: 495, e: 465 }
const sumber = ['upah', 'pemula', 'tujuh', 'Onee']
const biaya = ['pasar', 'permintaan', 'pindah', 'kosmetik', 'Toko']
const log = []
function catat(t, akun, jenis, nilai = 0, data = {}) {
  log.push({ t, akun, jenis, nilai, ...data })
}
const kerja = (t, akun, p, server, unit = []) => catat(t, akun, 'kerja', 0, { p, server, unit })
const logam = ['logam', 'dasar', null, null]
function bayar(t, dari, ke, p, harga, potongan, unit, jalur, barang = logam) {
  // Debit bruto, kredit bersih dan komponen biaya dalam satu pelunasan.
  catat(t, ke, jalur, harga - potongan, { dari, harga, potongan, p, unit, barang })
}
kerja(wib(18), 'a', M, 1, ['l1', 'l2', 'l3', 'l4'])
catat(wib(18), 'a', 'upah', 90)
catat(wib(20), 'b', 'Toko', -38)
kerja(akhir - 7 * hari, 'a', M, 1)
catat(akhir - 7 * hari, 'a', 'upah', 90)
catat(wib(24, '18:00'), 'b', 'kosmetik', -38)
kerja(awal - 1, 'd', A, 1)
catat(awal - 1, 'd', 'upah', 90, { selesai: awal + 1 })
bayar(awal - 1, 'b', 'a', M, 12, 2, ['l4'], 'pasar')

kerja(awal, 'a', M, 1, ['n1', 'n2'])
bayar(awal, 'b', 'a', M, 64, 2, ['l1', 'l2'], 'pasar')
kerja(wib(25, '09:00'), 'c', J, 1, ['j1'])
catat(wib(25, '09:00'), 'c', 'pemula', 38)
catat(wib(25, '10:00'), 'c', 'tujuh', 12)
kerja(wib(26), 'a', M, 2)
catat(wib(26), 'a', 'upah', 90)
bayar(wib(26), 'b', 'a', M, 38, 2, ['l3'], 'praktik')
catat(wib(26), 'b', 'sisih', 0, { cadangan: 46 })
bayar(wib(27), 'b', 'a', M, 46, 2, ['n1'], 'permintaan')
catat(wib(27), 'a', 'pindah', -12)
kerja(wib(28), 'a', P, 2, ['p1'])
catat(wib(28), 'a', 'Onee', 50, { p: P, unit: ['p1'] })
kerja(wib(28), 'e', B, 1, ['b1'])
catat(wib(29), 'e', 'pindah', -12)
bayar(wib(29), 'b', 'e', P, 64, 2, ['b1'], 'pasar', ['tempa', 'dasar', null, 'uji'])
bayar(wib(29), 'b', 'd', A, 38, 2, ['lama'], 'pasar', ['ekstraktan', 'dasar', null, null])
catat(wib(30), 'c', 'sisih', 0, { cadangan: 71 })
catat(wib(30), 'c', 'beku')
catat(wib(30), 'c', 'koreksi', 12)
catat(wib(30), 'd', 'koreksi', -2)
catat(wib(30), 'b', 'kosmetik', -38)
catat(wib(31), 'b', 'Toko', -38)
kerja(akhir, 'a', P, 2)
catat(akhir, 'a', 'upah', 90)
catat(akhir + 1, 'a', 'Toko', -38)
const audit = [[wib(27), 'quest'], [wib(28), 'maintenance'], [wib(29), 'fitur'], [wib(30), 'pengaturan']]

// Keadaan akun dihitung terpisah dari pengelompokan arus di bawah.
function posisi(t) {
  const uang = { ...saldo }, sisih = {}, beku = new Set()
  for (const r of log) {
    if (r.t > t) continue
    uang[r.akun] += r.nilai
    if (r.dari) uang[r.dari] -= r.harga
    if (r.jenis === 'sisih') sisih[r.akun] = r.cadangan
    if (r.jenis === 'permintaan') delete sisih[r.dari]
    if (r.jenis === 'beku') beku.add(r.akun)
  }
  let bebas = 0, dibekukan = 0
  for (const [a, nilai] of Object.entries(uang)) {
    const sisa = nilai - (sisih[a] || 0)
    assert(sisa >= 0)
    if (beku.has(a)) dibekukan += sisa
    else bebas += sisa
  }
  const tersisih = jumlah(Object.values(sisih))
  const total = jumlah(Object.values(uang))
  assert.equal(bebas + dibekukan + tersisih, total)
  return { total, uang, bebas, dibekukan, tersisih }
}

function arus(rows) {
  const pos = Object.fromEntries([...sumber, ...biaya, 'koreksi'].map(k => [k, 0]))
  for (const r of rows) {
    if (r.dari) pos[r.jenis === 'permintaan' ? 'permintaan' : 'pasar'] += r.potongan
    else if (r.jenis in pos) pos[r.jenis] += biaya.includes(r.jenis) ? -r.nilai : r.nilai
  }
  const masuk = jumlah(sumber.map(k => pos[k])), keluar = jumlah(biaya.map(k => pos[k]))
  const transfer = rows.filter(r => r.dari)
  const neto = jumlah(transfer.map(r => r.nilai))
  return { pos, masuk, keluar, koreksi: pos.koreksi, rasio: bagi(keluar, masuk),
    neto, transaksi: transfer.length, putaran: bagi(neto, neto + masuk + keluar) }
}
function cocok(delta, { masuk, keluar, koreksi }) {
  return delta === masuk - keluar + koreksi ? 'cocok' : 'Catatan uang tidak cocok'
}
function harga(rows) {
  const grup = {}
  for (const r of rows) {
    if (!r.dari || !['pasar', 'praktik'].includes(r.jenis)) continue
    const g = grup[JSON.stringify(r.barang)] ??= { bruto: 0, unit: 0, beli: 0 }
    g.bruto += r.harga
    g.unit += r.unit.length
    g.beli++
    g.rata = g.bruto / g.unit
  }
  return grup
}
function konsentrasi(nilai) {
  const n = Math.ceil(nilai.length / 10)
  return bagi(jumlah([...nilai].sort((a,b) => b-a).slice(0,n)), jumlah(nilai))
}
function laku(rows, p) {
  const dibuat = new Set(rows.filter(r => r.jenis === 'kerja' && r.p === p).flatMap(r => r.unit))
  const terjual = rows.filter(r => r.dari || r.jenis === 'Onee').flatMap(r => r.unit)
    .filter(id => asal.get(id) === p)
  const baru = new Set(terjual.filter(id => dibuat.has(id)))
  return { dibuat: dibuat.size, baru: baru.size, volume: terjual.length,
    bagian: bagi(baru.size, dibuat.size), alternatif: bagi(terjual.length, dibuat.size) }
}
const asal = new Map([['lama', A]])
for (const r of log.filter(r => r.jenis === 'kerja')) for (const id of r.unit) asal.set(id, r.p)
function laporan(dari, sampai) {
  const dalam = t => t >= dari && t <= sampai
  const rows = log.filter(r => dalam(r.t))
  const awalM = posisi(dari - 1).total, akhirM = posisi(sampai)
  const uang = arus(rows)
  const delta = akhirM.total - awalM
  assert.equal(cocok(delta, uang), 'cocok')
  const harian = []
  for (let t = dari; t <= sampai; t += hari) {
    const a = arus(rows.filter(r => r.t >= t && r.t < t + hari))
    assert.equal(posisi(Math.min(sampai, t + hari - 1)).total - posisi(t - 1).total, a.masuk - a.keluar + a.koreksi)
    harian.push([a.masuk, a.keluar, a.koreksi])
  }
  const pekerjaan = rows.filter(r => r.jenis === 'kerja')
  const aktif = new Set(pekerjaan.map(r => r.akun))
  const hasil = {}
  for (const p of profesi) {
    const akun = new Set(pekerjaan.filter(r => r.p === p).map(r => r.akun))
    const terima = jumlah(rows.filter(r => (r.dari || r.jenis === 'Onee') && r.p === p && akun.has(r.akun)).map(r => r.nilai))
    hasil[p] = { aktif: akun.size, terima, rata: bagi(terima, akun.size), laku: laku(rows, p) }
  }
  return { awalM, akhirM, delta, ...uang, harian, tumbuh: perubahan(akhirM.total, awalM),
    aktif: aktif.size, hasil, harga: harga(rows), atas: konsentrasi([...aktif].map(a => akhirM.uang[a])),
    penanda: audit.filter(([t]) => dalam(t)).map(([t, jenis]) => [new Date(t + 7 * 3600000).toISOString().slice(0,16), jenis]) }
}

const kini = laporan(awal, akhir)
const sama = laporan(awal - 7 * hari, akhir - 7 * hari)
const penuh = laporan(awal - 7 * hari, awal - 1)
const { hasil, akhirM } = kini
assert.deepEqual([kini.masuk, kini.keluar, kini.koreksi, kini.delta], [280, 110, 10, 180])
assert.equal(cocok(kini.delta, { ...kini, koreksi: 0 }), 'Catatan uang tidak cocok')
assert.equal(cocok(0, arus(log.filter(r => ['sisih','beku'].includes(r.jenis)))), 'cocok')
assert.deepEqual([kini.neto, kini.transaksi, kini.putaran], [240, 5, 240/630])
assert.deepEqual(kini.harian, [[50,2,0],[90,2,0],[0,14,0],[50,0,0],[0,16,0],[0,38,10],[90,38,0]])
assert.deepEqual([akhirM.dibekukan, akhirM.tersisih], [301, 71])
assert.equal(kini.aktif, 3)
assert.deepEqual(profesi.map(p => hasil[p].rata), [142, 0, 0, null, 50])
assert.deepEqual(kini.harga[JSON.stringify(logam)], { bruto: 102, unit: 3, beli: 2, rata: 34 })
assert.deepEqual(hasil[M].laku, { dibuat: 2, baru: 1, volume: 4, bagian: 0.5, alternatif: 2 })
assert.equal(hasil[B].laku.bagian, 1)
assert.equal(hasil[A].laku.bagian, null)
assert.equal(kini.penanda.length, 4)
assert.equal(kini.atas, akhirM.uang.a / (akhirM.uang.a + akhirM.uang.c + akhirM.uang.e))
assert.equal(konsentrasi([...Array(10).fill(1), 2]), 3/12)
assert.deepEqual([konsentrasi([0]), perubahan(0,0), perubahan(1,0), arus([]).rasio, arus([]).putaran], Array(5).fill(null))
assert.equal(persen(perubahan(1,0)), 'belum ada pembanding')
assert.deepEqual([sama.masuk, sama.keluar, penuh.masuk, penuh.keluar], [180,38,270,78])
assert.equal(laporan(awal + hari, akhir + hari).hasil[J].rata, null)
assert.equal(wib(25), Date.parse('2026-12-24T17:00:00Z'))
assert(log.some(r => r.t < awal && r.selesai > awal && r.nilai === penuh.masuk - sama.masuk))
const contoh = log.find(r => r.jenis === 'pasar' && r.t === awal)
const beda = logam.map((_, i) => ({ ...contoh, barang: logam.with(i, 'lain') }))
assert.equal(Object.keys(harga([contoh, ...beda])).length, 5)
assert.deepEqual(harga(['lelang','langsung','permintaan','terpasang'].map(jenis => ({...contoh,jenis}))), {})
assert.equal(laku([...log.filter(r => r.t >= awal), { dari: 'b', unit: ['n1'] }], M).baru, 1)
console.log('Data uji WIB', JSON.stringify(kini))
for (const k of ['masuk','keluar','aktif','atas']) {
  const a = perubahan(kini[k], sama[k]), b = perubahan(kini[k], penuh[k])
  console.log(k, kini[k], 'jam sama', sama[k], persen(a), 'penuh', penuh[k], persen(b),
    'selisih poin persen', a == null || b == null ? '-' : ((a - b)*100).toFixed(2))
}
// Periksa angka statis tanpa menjalankan skrip HTML atau mengisi potongan hari yang hilang.
const html = readFileSync(new URL('./ringkasan.dc.html', import.meta.url), 'utf8')
function seri(nama) {
  const [, pendek, panjang] = html.match(new RegExp('const ' + nama + '=few[?](\\[[0-9,]+\\]):(\\[[0-9,]+\\])'))
  const a = JSON.parse(panjang)
  return [jumlah(JSON.parse(pendek)), jumlah(a.slice(0,7)), jumlah(a.slice(7)), jumlah(a.slice(0,6))]
}
const [sedikitI, lamaI, kiniI, enamI] = seri('ins')
const [sedikitO, lamaO, kiniO, enamO] = seri('outs')
assert.deepEqual([sedikitI, sedikitO, sedikitI - sedikitO], [1900+1750+950,480,4120])
assert.deepEqual([kiniI, kiniO, kiniI - kiniO], [15240+3600+1480+840,5420+2700+2200+1960,8880])
assert.equal(128400 - kiniI + kiniO, 119520)
const implisitI = kiniI - 3020
const mungkinO = []
for (let v = enamO; v <= lamaO; v++) {
  if ((100 * perubahan(kiniO,v)).toFixed(1) === '-13.0') mungkinO.push(v)
}
assert.equal((100 * perubahan(kiniI, implisitI)).toFixed(1), '16.6')
assert.deepEqual([mungkinO[0], mungkinO.at(-1)], [14107,14123])
console.log('Sketsa 3 hari', sedikitI, sedikitO, persen(sedikitO/sedikitI))
console.log('Sketsa 25–31 vs 18–24 penuh', kiniI, kiniO, lamaI, lamaO,
  persen(perubahan(kiniI,lamaI)), persen(perubahan(kiniO,lamaO)), persen(kiniO/kiniI), persen(lamaO/lamaI))
console.log('24 Des 16.40 tersirat, belum terbukti', implisitI-enamI, mungkinO[0]-enamO, 's.d.', mungkinO.at(-1)-enamO)
// Angka yang ditambahkan Claude setelah TASK-059: potongan 24 Desember dan perputaran (OQ-022).
const laluI = enamI + 1750, laluO = enamO + 1365, awalLalu = 119520 - lamaI + lamaO
assert.deepEqual([laluI, laluO], [18140, 14115])
assert.equal((100 * perubahan(kiniO, laluO)).toFixed(1), '-13.0')
assert.equal((100 * laluO / laluI).toFixed(0), '78')
assert.equal((100 * (laluI - laluO) / awalLalu).toFixed(1), '3.5')
const terima = 12*410 + 9*520 + 8*465 + 10*495 + 3*310, antar = terima - 3600
assert.equal(antar, 15600)
assert.equal((100 * antar / (antar + kiniI + kiniO)).toFixed(0), '32')
const antar3 = 2*320 + 280 + 260 + 310 + 240
assert.equal(antar3, 1730)
assert.equal((100 * antar3 / (antar3 + sedikitI + sedikitO)).toFixed(0), '25')
for (const [a, b, p] of [[123,150,82],[27,38,71],[38,50,76],[41,52,79],[3,8,38]]) assert.equal(Math.round(100*a/b), p)
for (const v of ['18.140','14.115','15.600','1.730','123 dari 150']) assert.ok(html.includes(v), v)
console.log('Lulus. Batas kesehatan belum ditetapkan. Perputaran mengikuti keputusan OQ-022.')
