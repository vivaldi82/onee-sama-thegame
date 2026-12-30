import assert from 'node:assert/strict'
import { g } from '../lanjutan/model.mjs'
import { design } from './biaya.mjs'
const count = list => list.reduce((s, v) => s + v, 0)
const ratio = (a, b) => b ? a / b : 0
const average = list => count(list) / list.length
const keyed = (keys, init) => Object.fromEntries(keys.map(k => [k, init(k)]))
const key = (item, level) => item + '/' + g.tahap[level]
function random(seed) {
  // xorshift32. Konstanta hanya untuk pengacakan.
  return () => {
    seed ^= seed << 13
    seed ^= seed >>> 17
    seed ^= seed << 5
    return (seed >>> 0) / 2 ** 32
  }
}

export function simulate({ scenario, size, seed, x }) {
  const {p,life,repair:repairs,supplier,quote} = design(x)
  const jobs = Object.keys(p.profesi)
  const rule = p.sehatSebelumUji
  const keys = Object.values(p.profesi).flatMap(s => s.cabang).flatMap(i => g.tahap.map(l => i + '/' + l))
  const duration = p.pekan * g.hariSeminggu
  const opening = p.pekanPembuka * g.hariSeminggu
  const { upah:wage, biaya:fee, batas:cap } = x
  const tool = p.alat
  const tierWage = p.upah[wage]
  const floor = g.tahap.map((_,l) => l ? tierWage[g.pembanding.lastIndexOf(l)] : tierWage.at(-1))
  const openingStock = keyed(keys,()=>0)
  const signals = keyed(keys,()=>-Infinity)
  let day = 0
  const marketData = {quotes:0, premium:0, limited:0, soldOpening:0, minGain:null}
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
        tier = (n===1 ? p.pasar.kecil.slice(0,j).filter(v=>v===1).length : i%2) ? g.keahlian.length - 1 : 0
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
  for (const a of people) if (!a.fresh && !a.only) {
    for (const item of a.spec.cabang) {
      const k = key(item,0)
      for (let i=0;i<x.modal;i++) {
        market[k].push({seller:a,price:a.spec.harga[0],prior:true})
        openingStock[k]++
      }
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
      const need = qty-own
      if (need) signals[k] = day
      if (market[k].length < need) return
      for (let i=0;i<need;i++) price += market[k][i].price
      orders.push({k,own,qty})
    }
    return {orders,price}
  }
  function buy(a,k,level,index=0) {
    const {seller:b,price,prior,gain} = market[k].splice(index,1)[0]
    assert.ok(b && a !== b)
    pay(a,b,price,false)
    sold[k]++
    if (prior) marketData.soldOpening++
    else {
      b.stats.laku++
      assert.ok(gain>0)
      marketData.minGain = Math.min(marketData.minGain??Infinity,gain)
    }
    if (b.target === level) b.test.terima += price-fee
  }
  function consume(a,cart,level) {
    for (const {k,own,qty} of cart.orders) {
      if (own) {
        a.held[k] -= own
        assert.ok(a.held[k]>=0)
      }
      for (let i=own;i<qty;i++) buy(a,k,level)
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
        assert.ok(spec.jasa-fee-cart.price>wages[b.tier]*p.energi)
        consume(b, cart, 0)
        spend(b)
        b.stats.energi += p.energi
        pay(a, b, spec.jasa, true)
        t.pro--
        t.self = x.aus ? 0 : tool.jatahMandiri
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
        signals[k] = day
        const price = market[k][0]?.price
        if (!market[k].length || price + cart.price > a.cash) return
        buy(a,k,level)
        t = a.tools[k] = newTool(k, tool.pemakaianBaru, price)
      } else if (!t.left && !repair(a, t, maker)) return
      if (cart.price > a.cash) return
      cost += (t.cost + repairs(maker)) / life(t.life)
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
    const recent = k => signals[k]>=day-1
    const limit = k => hasil*(x.adaptif ? x.cadangan+(recent(k) ? a.stats.akun : 0) :
      p.batasStokPerCabangTahapPerProdusen*a.stats.akun)
    const score = k => market[k].length-limit(k)
    const min = Math.min(...options.map(score))
    if (min>=0 && a.unlocked) {
      marketData.limited++
      return false
    }
    const ties = options.filter(k=>score(k)===min)
    const out = ties[Math.floor(rng()*ties.length)]
    let cost = 0
    if (stage) {
      // GAME-208/461. L1 boleh memakai semua hasil non-dasar, L2 dan L3 harus tepat.
      const levels = [stage-1]
      if (!x.tetap && (stage===g.tahap.indexOf('L1') || (x.luwes && stage>1))) {
        for (let l=stage;l<g.tahap.length;l++) levels.push(l)
      }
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
    const energy = a.spec.energi
    const rate = Math.max(wages[a.tier],floor[stage])
    const minPrice = quote(cost,hasil,energy,rate)
    const list = market[out]
    const pressure = recent(out) ? Math.max(0,1-list.length/Math.max(1,limit(out))) : 0
    const price = x.tetap ? a.spec.harga[stage] : minPrice+Math.round(minPrice*x.premi*pressure)
    const gain = ((price-fee)*hasil-cost)/energy-wages[a.tier]
    assert.ok(Number.isSafeInteger(price) && price>fee && gain>0)
    marketData.quotes++
    if (!x.tetap && price>minPrice) marketData.premium++
    const pos = list.findIndex(o=>o.price>price)
    const lot = {seller:a,price,gain}
    list.splice(pos<0 ? list.length : pos,0,...Array(hasil).fill(lot))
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
        signals[k] = day
        const index = market[k].findIndex(o => o.seller !== a)
        if (index >= 0) available = {k, spec, level, index, price:market[k][index].price}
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
        buy(a,k,level,index)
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
    for (const a of people) {
      assert.ok(a.quota>=0 && a.available>=0)
      for (const t of Object.values(a.tools)) assert.ok(t.left>=0 && t.pro>=0 && t.self>=0)
    }
    for (const k of keys) {
      assert.ok(stock[k] >= 0)
      assert.equal(stock[k], openingStock[k] + created[k] - removed[k], k)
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
  for (day = 0; day < duration; day++) {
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
  for (const k of keys) if (created[k] || openingStock[k]) goods[k] = [created[k], removed[k], end[k], sold[k],openingStock[k]]
  return {
    marketData, scenario, size, wage, fee, cap, seed, gap, workRate, start, weeks, flow, payments, committed, events,
    people: people.length, owners: owners.size, richest: Math.max(...owners.values()) / money(),
    extraCash: count(people.filter(a => a.alt).map(a => a.cash)),
    drift, share, final, spread, failed, pairs:gaps.length, defects, penalty, checks, sehat: Object.values(checks).every(Boolean), team, goods
  }
}
