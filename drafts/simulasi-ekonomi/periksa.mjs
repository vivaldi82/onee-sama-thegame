import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = name => readFileSync(new URL(name, import.meta.url), 'utf8')
const { runs, margin } = JSON.parse(read('hasil.json'))
const { ASUMSI: p, gdd: g } = JSON.parse(read('parameter.json'))
const report = read('RINGKASAN.md')
const u = p.ujiLanjutan
const limit = p.sehatSebelumUji
const total = a => a.reduce((v, x) => v + x, 0)
const mean = a => total(a) / a.length
const fmt = (n, digits = 1) => n.toFixed(digits).replace('.', ',')
const pct = n => fmt(n * 100) + '%'
const check = fragment => assert.ok(report.includes(fragment), 'Tidak cocok: ' + fragment)

function group(size = 'sedang', scenario = 'campuran', wage = u.upah, fee = u.biaya, cap = u.batas) {
  const rows = runs.filter(r => r.scenario === scenario && r.size === size && r.wage === wage && r.fee === fee && r.cap === cap)
  assert.deepEqual(rows.map(r => r.seed), p.benih)
  return rows
}
const drift = r => (r.weeks.at(-1) - r.weeks[p.pekanPembuka - 1]) / r.weeks[p.pekanPembuka - 1]
const growth = rows => pct(mean(rows.map(drift)))
const share = rows => pct(mean(rows.map(r => r.payments.pasarOrang / r.payments.jumlah)))
const concentration = rows => pct(mean(rows.map(r => r.richest)))
const passes = rows => rows.every(r => Math.abs(drift(r)) <= limit.driftMaks &&
  r.committed <= limit.porsiEventMaks * r.weeks[p.pekanPembuka - 1])

for (const r of runs) {
  const f = r.flow
  assert.equal(r.start + f.work + f.quest + f.hadiah + f.event - f.mandiri - f.pasar, r.weeks.at(-1))
  assert.equal(total(Object.values(r.team).map(t => t.saldo)), r.weeks.at(-1))
  for (const [sources, sinks, end] of Object.values(r.goods)) assert.ok(end >= 0 && sources - sinks === end)
  assert.equal(f.event, total(r.events.map(([, n]) => n)) * Math.floor(r.cap / p.kuota))
  assert.equal(r.committed, r.events.length * r.cap)
  assert.ok(r.events.every(([day, n], i) => n <= p.kuota && (!i || day - r.events[i - 1][0] >= r.gap)))
  assert.equal(Object.values(r.checks).every(Boolean), false)
}
check('Dari ' + runs.length + ' uji, tidak satu pun')
const normal = group()
const small = group('kecil')
const amount = pct(mean(normal.map(r => r.payments.nilaiOrang / r.payments.nilai)))
check(share(normal) + ' transaksi uang dan ' + amount + ' nilainya')
const top = normal.flatMap(r => Object.entries(r.goods).filter(([k]) => k.endsWith('/L3')).map(([, v]) => v))
check(total(top.map(v => v[3])) + ' dari ' + total(top.map(v => v[0])) + ' barang')
for (const job of Object.keys(p.profesi)) {
  const teams = normal.map(r => r.team[job])
  const net = mean(teams.map(t => t.kas / t.energi))
  const sell = pct(mean(teams.map(t => t.laku / t.produksi)))
  const hit = pct(mean(teams.map(t => t.tercapai / t.niat)))
  check('| ' + job + ' | ' + (net > 0 ? '+' : '') + fmt(net) + ' | ' + sell + ' | ' + hit + ' |')
}
const wages = p.ujiPerTingkat.filter(w => passes(group('sedang', 'campuran', w)))
assert.deepEqual(wages, [u.upah])
check('| ' + p.upah[u.upah].join(' / ') + ' | Hanya urutan ini')
const higher = p.ujiPerTingkat[1]
assert.deepEqual(p.upah[higher].slice(0, -1), p.upah[u.upah].slice(0, -1))
assert.equal(group('sedang', 'campuran', higher).filter(r => Math.abs(drift(r)) > limit.driftMaks).length, 1)
check('Legendary saja menjadi ' + p.upah[higher].at(-1))
const fees = p.potongan.filter(f => passes(group('sedang', 'campuran', u.upah, f)))
check('| ' + u.biaya + ' | ' + fees.join(' dan ') + '.')
check('rugi ' + fmt(-margin[fees.at(-1)][0].Miner, 2))
check('Miner Beginner ' + fmt(margin[u.biaya][0].Miner, 2))
const caps = p.batas.filter(c => passes(group('sedang', 'campuran', u.upah, u.biaya, c)))
assert.equal(caps[0], 0)
check('| ' + u.batas + ' | ' + caps.slice(1, -1).join(', ') + ' dan ' + caps.at(-1))
check('kuota ' + p.kuota + ' orang dan jeda ' + g.jeda)
check(growth(normal) + ' pada ' + normal[0].people + ' pemain dan ' + growth(group('besar')))
check('kenaikannya ' + growth(small) + ' dan masih ' + growth(group('kecil', 'campuran', u.upah, u.biaya, 0)))
check('kenaikannya ' + growth(group('sedang', 'duaTingkat')))
assert.ok(group('kosong').every(r => Object.values(r.team).every(t => total(t.tahap.slice(g.tahap.indexOf('L1'))) === 0)))
check('tinggal ' + share(group('kosong')))
check('naik ' + growth(group('sedang', 'work')) + ' tanpa perdagangan')
check('menjadi ' + growth(group('kecil', 'harian')))
check(concentration(group('kecil', 'ganda')) + ' saldo, dibandingkan ' + concentration(small))
for (const v of [limit.driftMaks, limit.porsiEventMaks, limit.porsiPasarMin, limit.lakuMin, limit.terpenuhiMin]) {
  check(v * 100 + '%')
}
console.log(`PASS ${runs.length} neraca akhir dan batas event. RINGKASAN cocok: pasar, L3, profesi, upah, potongan, hadiah, risiko.`)
