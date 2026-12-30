import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const file = name => new URL(name, import.meta.url)
export const { ASUMSI: baseParams, gdd: g } = JSON.parse(readFileSync(file('parameter.json')))
export const jobs = Object.keys(baseParams.profesi)
const p = baseParams
const rule = p.sehatSebelumUji
const count = list => list.reduce((s, v) => s + v, 0)
const ratio = (a, b) => b ? a / b : 0
const average = list => count(list) / list.length
const keyed = (keys, init) => Object.fromEntries(keys.map(k => [k, init(k)]))
const key = (item, level) => item + '/' + g.tahap[level]
const keys = Object.values(p.profesi).flatMap(s => s.cabang).flatMap(i => g.tahap.map(l => i + '/' + l))
const duration = p.pekan * g.hariSeminggu
const opening = p.pekanPembuka * g.hariSeminggu
function random(seed) {
  // xorshift32. Konstanta hanya untuk pengacakan.
  return () => {
    seed ^= seed << 13
    seed ^= seed >>> 17
    seed ^= seed << 5
    return (seed >>> 0) / 2 ** 32
  }
}

export function settings(x) {
  const p = structuredClone(baseParams)
  for (const job of jobs) {
    const s = p.profesi[job]
    const factor = (x.skala ?? 1) * (x['harga'+job] ?? 1)
    s.harga = s.harga.map(v => Math.round(v * factor))
    if (s.jasa) s.jasa = Math.round(s.jasa * factor)
    s.energi = x['energi'+job] ?? (s.jasa ? x.energiAlat : undefined) ?? p.energi
    s.hasil = x['hasil'+job] ?? s.hasil
  }
  if (x.bahanBuilder) p.profesi.Builder.bahan = {potong:x.bahanBuilder, pengikat:x.bahanBuilder}
  if (x.logam) p.profesi.Blacksmith.bahan.logam = x.logam
  for (const k of Object.keys(p.alat)) p.alat[k] = x[k] ?? p.alat[k]
  for (const k of Object.keys(p.akhir)) p.akhir[k] = x[k] ?? p.akhir[k]
  p.peluangHadir = x.presence ?? p.peluangHadir
  p.kasRendah = x.kasRendah ?? p.kasRendah
  p.batasStokPerCabangTahapPerProdusen = x.stock ?? p.batasStokPerCabangTahapPerProdusen
  return p
}

export function simulate({ scenario, size, seed, x }) {
  const p = settings(x)
  const { upah:wage, biaya:fee, batas:cap } = {...p.ujiLanjutan,...x}
  const tool = p.alat
  const cycle = (tool.jatahProfesi + 1) * (tool.pemakaianBaru + tool.tambahanMandiri * tool.jatahMandiri)
  const repairs = spec => tool.biayaMandiri * tool.jatahMandiri * (tool.jatahProfesi + 1) + spec.jasa * tool.jatahProfesi
  const supplier = {}
  for (const s of Object.values(p.profesi)) {
    assert.ok(s.harga.every(v => v > fee) && (!s.jasa || s.jasa > fee))
    for (const item of s.cabang) supplier[item] = s
  }
  const f = p.akhir
  assert.equal(f.unit, 1)
  const final = { minatBoss:0, minatKarya:0, boss:0, menang:0, karya:0, quest:0, sisa:0, belanja:0, aus:0, habis:0 }
  const draw = random(~seed)
  const rng = random(seed)
  const wages = p.upah[wage]
  const gap = scenario === 'harian' ? p.jedaPendek : g.jeda
  const workRate = scenario === 'jarang' ? p.peluangWorkJarang : p.peluangWork
  const market = keyed(keys, () => [])
  const created = keyed(keys, () => 0)
  const removed = keyed(keys, () => 0)
  const sold = keyed(keys, () => 0)
  const flow = { quest: 0, hadiah: 0, work: 0, event: 0, pasar: 0, mandiri: 0 }
  const payments = { jumlah: 0, nilai: 0, pasarOrang: 0, nilaiOrang: 0, pasarAkun: 0, jasa: 0 }
  const team = keyed(jobs, () => ({
    akun: 0, produksi: 0, laku: 0, niat: 0, tercapai: 0, energi: 0, kas: 0,
    upah: 0, saldo: 0, tahap: g.tahap.map(() => 0), uji: {}
  }))
  const people = []
  const extra = scenario === 'ganda' ? p.akunTambahanPerProfesi : 0
  for (const [j, job] of jobs.entries()) {
    const n = p.pasar[size][j]
    for (let i = 0; i < n + extra; i++) {
      const alt = i >= n
      const fresh = alt || scenario === 'baru'
      let tier = i % g.keahlian.length
      if (size === 'kecil' || scenario === 'duaTingkat') {
        tier = i % p.pasar.kecil[j] ? g.keahlian.length - 1 : 0
      }
      if (fresh) tier = 0
      if (scenario === 'legendary') tier = g.keahlian.length - 1
      const stats = team[job]
      stats.akun++
      const test = stats.uji[g.keahlian[tier]] ??= { energi: 0, terima: 0, biaya: 0 }
      people.push({
        job, spec: p.profesi[job], tier, stats, test, target: g.pembanding[tier],
        owner: alt ? 0 : people.length, alt, fresh, unlocked: !fresh, claims: 0,
        only: alt || scenario === 'work', cash: fresh ? 0 : p.saldoLama,
        rare:0, losses:0, works:0, collection:0, held: {}, tools: {}, quota: 0
      })
    }
  }
  const money = () => count(people.map(a => a.cash))
  const start = money()
  const weeks = []
  const events = []
  let committed = 0
  let next = opening

  function change(a, amount) {
    a.cash += amount
    assert.ok(Number.isSafeInteger(a.cash) && a.cash >= 0)
  }
  function record(value) {
    payments.jumlah++
    payments.nilai += value
  }
  function mint(a, kind, value) {
    change(a, value)
    flow[kind] += value
    record(value)
  }
  function pay(a, b, value, service) {
    assert.ok(a !== b && value > fee)
    change(a, -value)
    change(b, value - fee)
    a.stats.kas -= value
    b.stats.kas += value - fee
    flow.pasar += fee
    record(value)
    if (service) payments.jasa++
    else {
      payments.pasarAkun++
      if (a.owner !== b.owner) {
        payments.pasarOrang++
        payments.nilaiOrang += value
      }
    }
  }
  function newTool(k, life, cost) {
    return { k, left: life, life, self: tool.jatahMandiri, pro: tool.jatahProfesi, cost }
  }
  function gift(a) {
    mint(a, 'hadiah', p.bonusHarian)
    const first = a.claims++ === 0
    const item = first ? a.spec.alat ?? p.hadiahBuilder : p.bahanHadiah
    const k = key(item, 0)
    created[k]++
    if (first && a.spec.alat) {
      assert.ok(!a.tools[k])
      a.tools[k] = newTool(k, tool.pemakaianHadiah, 0)
    } else a.held[k] = (a.held[k] ?? 0) + 1
  }

  // Cek seluruh keranjang sebelum transaksi. Setiap cabang punya pemasok berbeda dari pembeli.
  function basket(a, inputs, level) {
    const orders = []
    let price = 0
    for (const [item, qty] of Object.entries(inputs)) {
      const k = key(item, level)
      const own = Math.min(qty, a.held[k] ?? 0)
      if (market[k].length < qty - own) return
      const unit = supplier[item].harga[level]
      price += (qty - own) * unit
      orders.push({ k, own, qty, unit })
    }
    return { orders, price }
  }
  function buy(a, k, price, level, index = 0) {
    const b = market[k].splice(index, 1)[0]
    assert.ok(b && a !== b)
    pay(a, b, price, false)
    sold[k]++
    b.stats.laku++
    if (b.target === level) b.test.terima += price - fee
  }
  function consume(a, cart, level) {
    for (const { k, own, qty, unit } of cart.orders) {
      if (own) {
        a.held[k] -= own
        assert.ok(a.held[k] >= 0)
      }
      for (let i = own; i < qty; i++) buy(a, k, unit, level)
      removed[k] += qty
    }
  }
  function spend(a, energy = p.energi) {
    a.available -= energy
    a.quota -= energy
    assert.ok(a.available >= 0 && a.quota >= 0)
    a.busy = true
  }
  function repair(a, t, spec) {
    if (t.self) {
      if (a.cash < tool.biayaMandiri) return false
      change(a, -tool.biayaMandiri)
      a.stats.kas -= tool.biayaMandiri
      flow.mandiri += tool.biayaMandiri
      record(tool.biayaMandiri)
      t.self--
      t.left = tool.tambahanMandiri
    } else {
      if (!t.pro || a.cash < spec.jasa) return false
      for (const b of people) {
        if (a === b || b.spec !== spec || b.only || !b.unlocked || b.busy || b.available < p.energi) continue
        const cart = basket(b, spec.bahanJasa, 0)
        if (!cart || cart.price > b.cash) continue
        consume(b, cart, 0)
        spend(b)
        b.stats.energi += p.energi
        pay(a, b, spec.jasa, true)
        t.pro--
        t.self = tool.jatahMandiri
        t.left = t.life
        return true
      }
      return false
    }
    return true
  }

  function useInputs(a, level) {
    const { bahan, alat } = a.spec
    const cart = basket(a, bahan, level)
    if (!cart || cart.price > a.cash) return
    let cost = cart.price
    if (alat) {
      const k = key(alat, level)
      const maker = supplier[alat]
      let t = a.tools[k]
      if (!t) {
        const price = maker.harga[level]
        if (!market[k].length || price + cart.price > a.cash) return
        buy(a, k, price, level)
        t = a.tools[k] = newTool(k, tool.pemakaianBaru, price)
      } else if (!t.left && !repair(a, t, maker)) return
      if (cart.price > a.cash) return
      cost += (t.cost + repairs(maker)) / cycle
      wear(a, t)
    }
    consume(a, cart, level)
    return cost
  }

  function wear(a, t) {
    assert.ok(t.left > 0)
    t.left--
    if (!t.left && !t.self && !t.pro) {
      removed[t.k]++
      delete a.tools[t.k]
    }
  }

  function produce(a, stage) {
    if (a.available < a.spec.energi) return false
    const { cabang, hasil } = a.spec
    const options = cabang.map(item => key(item, stage))
    const minStock = Math.min(...options.map(k => market[k].length))
    if (minStock >= a.stats.akun * p.batasStokPerCabangTahapPerProdusen * hasil && a.unlocked) return false
    const ties = options.filter(k => market[k].length === minStock)
    const out = ties[Math.floor(rng() * ties.length)]
    let cost = 0
    if (stage) {
      // GAME-208/461. L1 boleh memakai semua hasil non-dasar, L2 dan L3 harus tepat.
      const levels = stage === g.tahap.indexOf('L1') ? g.tahap.slice(1).map((_, i) => i + 1) : [stage - 1]
      for (const level of levels) {
        cost = useInputs(a, level)
        if (cost !== undefined) break
      }
      if (cost === undefined) return false
    }
    spend(a, a.spec.energi)
    if (stage && ++a.works === f.targetQuest) {
      final.quest++
      a.rare += f.langkaQuest
    }
    a.graph = true
    a.stats.energi += a.spec.energi
    a.stats.tahap[stage]++
    if (stage === a.target) {
      a.test.energi += a.spec.energi
      a.test.biaya += cost
    }
    a.stats.produksi += hasil
    created[out] += hasil
    for (let i = 0; i < hasil; i++) market[out].push(a)
    if (!a.unlocked) {
      mint(a, 'quest', p.langkahQuest[1])
      a.unlocked = true
    }
    return true
  }
  function supply(a, spec, masterpiece) {
    // GAME-969 mengikat kedua jalur resep, termasuk alat.
    const required = masterpiece && spec.cabang.find(i => i === a.spec.alat || i in a.spec.bahan)
    const items = required ? [required] : spec.cabang
    let available, depleted
    for (let level = 1; level < g.tahap.length; level++) {
      for (const item of items) {
        const k = key(item, level)
        const t = a.tools[k]
        if (t?.left) return {t, k, spec, price:0}
        if (t) {
          depleted ??= {t, k, spec, price:t.self ? tool.biayaMandiri : spec.jasa}
          continue
        }
        if (available && (level > available.level || market[k].length <= market[available.k].length)) continue
        const index = market[k].findIndex(b => b !== a)
        if (index >= 0) available = {k, spec, level, index, price:spec.harga[level]}
      }
    }
    if (depleted && (!available || depleted.price <= available.price)) return depleted
    return available
  }

  function finish(a, masterpiece) {
    const cost = masterpiece ? f.energiKarya : p.energi
    if (a.available < cost) return false
    const cart = []
    let total = 0
    for (const job of jobs) {
      const order = supply(a, p.profesi[job], masterpiece)
      if (!order || (total += order.price) > a.cash) return false
      cart.push(order)
    }
    // Jasa menghabiskan bahan dasar saja, di luar keranjang lintas/lanjutan.
    for (const {t,spec} of cart) if (t && !t.left && !repair(a,t,spec)) return false
    for (const {t,k,spec,price,level,index} of cart) {
      if (!t) {
        buy(a,k,price,level,index)
        final.belanja += price
        if (spec.jasa) a.tools[k] = newTool(k,tool.pemakaianBaru,price)
      }
      if (spec.jasa) {
        wear(a,a.tools[k])
        final.aus++
      } else {
        removed[k]++
        final.habis++
      }
    }
    spend(a,cost)
    if (masterpiece) {
      assert.ok(a.tier === g.keahlian.indexOf('Legendary') && a.rare >= f.perKarya)
      a.rare -= f.perKarya
      a.collection++
      final.karya++
      a.karya = false
    } else {
      assert.ok(a.tier >= g.keahlian.indexOf('Advance'))
      final.boss++
      if (draw() < Math.min(1, f.menang + f.tambahan * a.losses)) {
        a.losses = 0
        a.rare += f.langkaBoss
        final.menang++
      } else a.losses++
      a.boss = false
    }
    return true
  }

  function act(a) {
    if (!a.unlocked) return produce(a, 0)
    if (a.only || a.cash < p.kasRendah || rng() < workRate) {
      spend(a)
      a.worked = true
      const value = wages[a.tier] * p.energi
      mint(a, 'work', value)
      a.stats.upah += value
      return
    }
    if (a.karya && a.rare >= f.perKarya && finish(a,true)) return
    if (a.boss && finish(a,false)) return
    let wanted = a.target
    if (rng() < p.peluangDasar) wanted = 0
    else if (wanted > 1 && rng() >= p.peluangTahapTertinggi) wanted = 1 + Math.floor(rng() * (wanted - 1))
    if (wanted) a.stats.niat++
    for (let stage = wanted; stage >= 0; stage--) {
      if (!produce(a, stage)) continue
      if (wanted && stage === wanted) a.stats.tercapai++
      break
    }
  }
  function audit() {
    const { quest, hadiah, work, event, pasar, mandiri } = flow
    assert.equal(money(), start + quest + hadiah + work + event - pasar - mandiri)
    const stock = keyed(keys, k => market[k].length)
    for (const a of people) {
      for (const [k, n] of Object.entries(a.held)) stock[k] += n
      for (const t of Object.values(a.tools)) stock[t.k]++
    }
    for (const k of keys) {
      assert.ok(stock[k] >= 0)
      assert.equal(stock[k], created[k] - removed[k], k)
    }
    final.sisa = count(people.map(a => a.rare))
    assert.ok(people.every(a => Number.isSafeInteger(a.rare) && a.rare >= 0 && a.cash >= 0))
    assert.equal(final.sisa, final.quest*f.langkaQuest + final.menang*f.langkaBoss - final.karya*f.perKarya)
    assert.equal(count(people.map(a => a.collection)),final.karya)
    assert.equal(final.aus,(final.boss+final.karya)*jobs.filter(j => p.profesi[j].jasa).length)
    assert.equal(final.aus+final.habis,(final.boss+final.karya)*jobs.length)
    return stock
  }

  for (const a of people) if (a.fresh) mint(a, 'quest', p.langkahQuest[0])
  let end
  for (let day = 0; day < duration; day++) {
    const dow = day % g.hariSeminggu
    const offer = cap && day === next
    const prize = Math.floor(cap / p.kuota)
    if (offer) {
      assert.ok(p.kuota * prize <= cap && prize > 0)
      committed += p.kuota * prize
    }
    for (const a of people) {
      if (!dow) {
        a.quota = p.mingguan
        a.works = 0
        a.boss = !a.only && a.tier >= g.keahlian.indexOf('Advance') && draw() < f.boss
        a.karya = !a.only && a.tier === g.keahlian.indexOf('Legendary') && draw() < f.karya
        if (a.boss) final.minatBoss++
        if (a.karya) final.minatKarya++
      }
      a.available = rng() < p.peluangHadir ? Math.min(a.quota, dow < g.hariKerja ? p.harian : Infinity) : 0
      a.claimed = false
      a.worked = false
      a.graph = false
    }
    for (let step = 0; step < p.langkahPerHari; step++) {
      for (let i = people.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1))
        const tmp = people[j]
        people[j] = people[i]
        people[i] = tmp
      }
      for (const a of people) a.busy = false
      for (const a of people) {
        if (!a.busy && a.available >= p.energi) act(a)
        if (a.fresh && (a.graph || a.worked) && !a.claimed && a.claims < g.hariHadiah) {
          gift(a)
          a.claimed = true
        }
      }
    }
    if (offer) {
      const winners = people.filter(a => a.graph).slice(0, p.kuota)
      for (const a of winners) mint(a, 'event', prize)
      events.push([day + 1, winners.length])
      next = day + gap
    }
    end = audit()
    if (dow === g.hariSeminggu - 1) weeks.push(money())
  }
  assert.ok(flow.event <= committed)
  assert.equal(flow.pasar, fee * (payments.pasarAkun + payments.jasa))
  assert.equal(count(Object.values(team).map(t => t.kas)) + flow.pasar + flow.mandiri, 0)
  assert.equal(count(Object.values(sold)), payments.pasarAkun)
  if (scenario === 'work') {
    assert.equal(payments.pasarAkun + payments.jasa + flow.event + count(Object.values(created)), 0)
  }
  if (size === 'kosong') {
    for (const job of jobs) assert.equal(count(team[job].tahap.slice(g.tahap.indexOf('L1'))), 0)
  }
  if (size === 'kosong' || scenario === 'work' || scenario === 'baru') assert.equal(final.boss + final.karya, 0)
  const owners = new Map()
  for (const a of people) {
    owners.set(a.owner, (owners.get(a.owner) ?? 0) + a.cash)
    a.stats.saldo += a.cash
  }
  const base = weeks[p.pekanPembuka - 1]
  const drift = (money() - base) / base
  const share = ratio(payments.pasarOrang, payments.jumlah)
  const income = []
  const gaps = []
  let turnover = true
  let defects = 0
  for (const job of jobs) {
    const t = team[job]
    t.perEnergi = ratio(t.kas, t.energi)
    income.push(t.perEnergi)
    const branches = p.profesi[job].cabang.every(i => g.tahap.some((_, l) => sold[key(i, l)]))
    defects += Number(!branches) + Number(ratio(t.laku,t.produksi) < rule.lakuMin) + Number(ratio(t.tercapai,t.niat) < rule.terpenuhiMin)
    if (!branches || ratio(t.laku, t.produksi) < rule.lakuMin || ratio(t.tercapai, t.niat) < rule.terpenuhiMin) turnover = false
    for (const [tier, test] of Object.entries(t.uji)) {
      test.neto = test.energi ? (test.terima - test.biaya) / test.energi : null
      gaps.push(test.neto === null ? null : test.neto - wages[g.keahlian.indexOf(tier)])
    }
  }
  const checks = {
    uang: Math.abs(drift) <= rule.driftMaks,
    event: committed <= rule.porsiEventMaks * base,
    pasar: share >= rule.porsiPasarMin,
    barang: turnover,
    setara: Math.max(...income) - Math.min(...income) <= rule.selisihMaks * average(wages),
    insentif: gaps.every(v => v !== null && v > 0)
  }
  const spread = Math.max(...income) - Math.min(...income)
  const failed = gaps.filter(v => v === null || v <= 0).length
  const penalty = average([+!checks.uang,+!checks.event,+!checks.pasar,defects/(3*jobs.length),
    checks.setara ? 0 : 1 - rule.selisihMaks*average(wages)/spread, failed/gaps.length])
  const goods = {}
  for (const k of keys) if (created[k]) goods[k] = [created[k], removed[k], end[k], sold[k]]
  return {
    scenario, size, wage, fee, cap, seed, gap, workRate, start, weeks, flow, payments, committed, events,
    people: people.length, owners: owners.size, richest: Math.max(...owners.values()) / money(),
    extraCash: count(people.filter(a => a.alt).map(a => a.cash)),
    drift, share, final, spread, failed, pairs:gaps.length, defects, penalty, checks, sehat: Object.values(checks).every(Boolean), team, goods
  }
}
