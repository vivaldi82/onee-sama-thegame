import assert from 'node:assert/strict'
import { g } from '../lanjutan/model.mjs'
import { design, markup } from '../builder/resep.mjs'
import {products} from '../bahan-mentah/barang.mjs'
import parameters from '../barang-builder/parameter.json' with {type:'json'}
import local from '../bahan-mentah/parameter.json' with {type:'json'}
import settings from './parameter.json' with {type:'json'}
import config from '../permintaan/parameter.json' with {type:'json'}
import routine from '../kegiatan/parameter.json' with {type:'json'}
import builder from '../builder/parameter.json' with {type:'json'}
const plan = routine.ASUMSI
const cfg = config.ASUMSI
const count = list => list.reduce((s, v) => s + v, 0)
const ratio = (a, b) => b ? a / b : 0
const average = list => count(list) / list.length
const keyed = (keys, init) => Object.fromEntries(keys.map(k => [k, init(k)]))
const key = (item, level) => item + '/' + g.tahap[level]
export function random(seed) {
  // xorshift32. Konstanta hanya untuk pengacakan.
  return () => {
    seed ^= seed << 13
    seed ^= seed >>> 17
    seed ^= seed << 5
    return (seed >>> 0) / 2 ** 32
  }
}

export function simulate({ scenario, size, seed, x }) {
  const {p,life,repair:repairs,supplier,quote,structure} = design(x)
  p.mingguan=x.mingguan??p.mingguan
  assert.ok(!x.induk && !x.proyek && !x.aus)
  for (const s of Object.values(p.profesi)) if (s.jasa) assert.ok(life(s.umur)>=parameters.ASUMSI.umurMinimum)
  const materials=plan.pameran.cabang.filter(i=>supplier[i])
  const host=x.induk ?? 'Builder'
  const boost=x.bonusStruktur ?? 0
  const preference = random(seed ^ 0x582c)
  const sketch = random(seed ^ settings.ASUMSI.acakSketsa)
  const practice = random(seed ^ settings.ASUMSI.acakPraktik)
  const motif = random(seed ^ 0x8d3a)
  const material = random(seed ^ 0xc655)
  const trials = {peluang:0, minat:0, beli:0, harga:0, rawat:0, pakai:0, habis:0, biayaBahan:0,
    mahal:0, kosong:0, kas:0, nilai:0, manfaat:0, pulih:0, buku:[], bonusEXP:0, motif:0, skor:0}
  const jobs = Object.keys(p.profesi)
  const rule = p.sehatSebelumUji
  const keys = Object.values(p.profesi).flatMap(s => s.cabang).flatMap(i => g.tahap.map(l => i + '/' + l))
  const top = g.tahap.indexOf('L3')
  const special = job => 'spesial/'+job
  keys.push(...jobs.map(special))
  const detail = {pesan:0, bayar:0, kembali:0, pindah:0, bekerja:0, ujian:[0,0,0,0], harian:0, musim:0,
    rumah:0, gabung:0, serah:0, aus:0, rusak:0, pakai:{}, aktif:keyed(jobs,()=>0), hemat:0, exp:0, jeda:0, bonus:0}
  const pending = keyed(keys,()=>[])
  const history = keyed(keys,()=>[])
  const sales = keyed(keys,()=>[])
  const intent = random(seed ^ 0x51a3)
  const willing = chance => intent()<chance*x.intensitas
  const duration = p.pekan * g.hariSeminggu
  const opening = p.pekanPembuka * g.hariSeminggu
  const { upah:wage, biaya:fee, batas:cap } = x
  const tool = p.alat
  const tierWage = p.upah[wage]
  const floor = g.tahap.map((_,l) => l ? tierWage[g.pembanding.lastIndexOf(l)] : tierWage.at(-1))
  const openingStock = keyed(keys,()=>0)
  const signals = keyed(keys,()=>-Infinity)
  let day = 0, stepId=0
  const marketData = {quotes:0, premium:0, limited:0, soldOpening:0, minGain:null}
  if (x.rekam) marketData.harga={}
  function observe(k,price) {
    if (!x.rekam) return
    const range=marketData.harga[k]??=[price,price,0,0]
    range[0]=Math.min(range[0],price)
    range[1]=Math.max(range[1],price)
    range[2]++
    range[3]+=price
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
  const flow = { quest: 0, hadiah: 0, work: 0, event: 0, pasar: 0, mandiri: 0, rumah:0 }
  const payments = { jumlah: 0, nilai: 0, pasarOrang: 0, nilaiOrang: 0, pasarAkun: 0, jasa: 0 }
  const team = keyed(jobs, () => ({
    akun: 0, produksi: 0, laku: 0, niat: 0, tercapai: 0, energi: 0, kas: 0,
    upah: 0, saldo: 0, tahap: g.tahap.map(() => 0), uji: {}
  }))
  const ledger = new Map()
  const aksi = keyed(jobs,()=>({produksi:0,jasa:0,work:0,akhir:0,pribadi:0,energi:0}))
  const people = []
  function account(test) {
    if (!ledger.has(test)) ledger.set(test,{bahan:0,alat:0,bruto:0,potongan:0,dibuat:0,laku:0,
      energiKurang:0,stokPenuh:0,masukan:0,pesanan:0,sisa:[]})
    return ledger.get(test)
  }
  const extra = scenario === 'ganda' ? p.akunTambahanPerProfesi : 0
  let odd=0
  for (const [j, job] of jobs.entries()) {
    const n = p.pasar[size][j]
    for (let i = 0; i < n + extra; i++) {
      const alt = i >= n
      const fresh = alt || scenario === 'baru'
      let tier = i % g.keahlian.length
      if (size === 'kecil' || scenario === 'duaTingkat') {
        tier = (n===1 ? p.pasar.kecil.slice(0,j).filter(v=>v===1).length : i%2) ? g.keahlian.length - 1 : 0
        if (x.induk && i===n-1 && n%2) tier=odd++%2 ? g.keahlian.length-1 : 0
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
        pending:null, home:0, active:null, evidence:new Set(), cost:{}, last:{}, season:0, stock:{},
        rare:0, losses:0, works:0, collection:0, held: {}, tools: {}, quota: 0,
        interest:preference(), value:plan.nilaiRelatif[0]+preference()*(plan.nilaiRelatif[1]-plan.nilaiRelatif[0]),
        sketch:sketch()<(x.sketsa??1),
        practice:practice()<(x.mau??1), lessons:0,
        instrument:p.profesi[job].alat ?? (x.induk ? structure.cabang[0] : plan.alatBuilder[i%plan.alatBuilder.length]), chances:0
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
  const sinks=()=>flow.pasar+flow.mandiri+flow.rumah+(flow.praktik??0)
  let tuition=0, discount=false
  if (x.bebas) detail.bebas=0
  if (x.exp) {
    flow.praktik=0
    detail.praktik={beli:0,alat:0,biaya:0,upah:0,nilai:0,exp:0,minimum:null,tarif:[]}
    for (const v of Object.values(aksi)) v.praktik=0
  }
  const weeks = []
  const events = []
  let committed = 0
  let next = opening

  const productsHere=products({x,p,g,jobs,random,seed,keys,market,people,team,flow,created,removed,basket,consume,
    spend,buy,wages,account,marketData,day:()=>day,history,change,sales})
  for (const k of x.barang) {
    const key='baru/'+k
    sold[key]=openingStock[key]=0
    sales[key]=[]
    if (x.penuh && k==='B') {
      for (const a of people) a.held[key]=x.maksB
      openingStock[key]=people.length*x.maksB
    }
  }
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
    b.soldCount=(b.soldCount??0)+1
    const charge=discount && b.soldCount%discount===0 ? 0 : fee
    if (charge<fee) detail.bebas++
    change(a, -value)
    change(b, value - charge)
    a.stats.kas -= value
    b.stats.kas += value - charge
    flow.pasar += charge
    record(value)
    if (service) payments.jasa++
    else {
      payments.pasarAkun++
      if (a.owner !== b.owner) {
        payments.pasarOrang++
        payments.nilaiOrang += value
      }
    }
    return charge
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

  function demand(a,k) {
    if (x.rutin && supplier[k.split('/')[0]].jasa) return
    if (a.pending || !['campur','pesan'].includes(x.mode) || market[k].some(o=>o.seller!==a) || a.tools[k] || a.held[k]) return
    const item = k.split('/')[0]
    const value = Math.ceil(supplier[item].harga[top]*x.tawar)
    if (a.cash-value < p.kasRendah) return
    change(a,-value)
    a.pending = {buyer:a,k,value,until:day+x.masa}
    pending[k].push(a.pending)
    detail.pesan++
  }
  function settle(k,lot) {
    const line = pending[k]
    const pos = line.findIndex(o=>o.value>=lot.price && o.buyer!==lot.seller)
    if (pos<0) return
    const [{buyer:a,value}] = line.splice(pos,1)
    change(a,value)
    a.pending = null
    const item = k.split('/')[0]
    assert.ok(!a.tools[k] && !a.held[k])
    const i = market[k].indexOf(lot)
    assert.ok(i>=0)
    buy(a,k,top,i,value)
    if (supplier[item].jasa) a.tools[k]=newTool(k,supplier[item].umur,value)
    else {
      a.held[k]=1
      a.cost[k]=value
    }
    detail.bayar++
  }
  function basket(a, inputs, level) {
    const orders = []
    let price = 0
    for (const [item, qty] of Object.entries(inputs)) {
      const k = key(item, level)
      const own = a.pending?.k===k ? 0 : Math.min(qty, a.held[k] ?? 0)
      const gift = Math.min(qty-own,a.raw[k]??0)
      const need = qty-own-gift
      if (need) signals[k] = day
      if (a.pending?.k===k || market[k].length < need) return
      for (let i=0;i<need;i++) price += market[k][i].price
      orders.push({k,own,qty,gift,unit:gift ? 0 : market[k][0]?.price})
    }
    return {orders,price}
  }
  function buy(a,k,level,index=0,bid,routinePurchase=false,display=false) {
    if (x.rutin && k.endsWith('/L3') && supplier[k.split('/')[0]].jasa) {
      assert.ok(routinePurchase || display && x.puncak)
      if (display) detail.pajangAlat++
    }
    const lot = market[k].splice(index,1)[0]
    const {seller:b,price:asked,prior,gain,test} = lot
    if (lot.graph) b.stock[k]--
    assert.ok(b && a !== b)
    const price = bid ?? asked
    observe(k,price)
    const charge=pay(a,b,price,false)
    productsHere.sale(lot,price-charge)
    history[k].push(day)
    sales[k].push(price)
    b.last[k]=day
    sold[k]++
    if (lot.gift) productsHere.resale(b,price-charge)
    else if (prior) marketData.soldOpening++
    else {
      b.stats.laku++
      if (x.asal && b.job==='Builder') {
        assert.ok(Number.isInteger(lot.week))
        if (lot.week>=p.pekan-x.asal) detail.lakuBaru++
      }
      assert.ok(gain>0)
      marketData.minGain = Math.min(marketData.minGain??Infinity,gain)
    }
    if (test) {
      test.terima += price-charge
      const row=account(test)
      row.bruto+=price
      row.potongan+=charge
      row.laku++
      if (bid!==undefined) row.pesanan++
    }
  }
  function used(k,n,reason) {
    if (k.endsWith('/L3')) detail.pakai[reason]=(detail.pakai[reason]??0)+n
  }
  function consume(a,cart,level,reason) {
    for (const {k,own,qty,gift} of cart.orders) {
      if (own) {
        a.held[k] -= own
        assert.ok(a.held[k]>=0)
      }
      for (let i=own+gift;i<qty;i++) buy(a,k,level)
      if (gift) productsHere.useRaw(a,k,gift)
      removed[k] += qty
      used(k,qty,reason)
    }
  }
  function spend(a, energy = p.energi, kind='produksi') {
    aksi[a.job][kind]++
    aksi[a.job].energi+=energy
    a.available -= energy
    a.quota -= energy
    assert.ok(a.available >= 0 && a.quota >= 0)
    a.busy = true
  }
  function repair(a, t, spec, limit=null) {
    if (t.self) {
      const charge = a.active==='Builder' ? Math.max(1,tool.biayaMandiri-x.potongBiaya) : tool.biayaMandiri
      if (a.cash < charge) return false
      change(a,-charge)
      a.stats.kas -= charge
      flow.mandiri += charge
      detail.hemat += tool.biayaMandiri-charge
      record(charge)
      t.self--
      t.left = tool.tambahanMandiri
    } else {
      if (!t.pro || a.cash < spec.jasa) return false
      for (const b of people) {
        if (a === b || (b.spec !== spec && b.job!==spec.induk) || b.only || !b.unlocked || b.busy || b.available < p.energi) continue
        const deal = service(b,spec,false,limit===null ? top : 0)
        if (!deal || deal.price > (limit??a.cash)) continue
        perform(a,b,deal,'jasa')
        t.pro--
        t.self = x.aus ? 0 : tool.jatahMandiri
        t.left = t.life
        return true
      }
      return false
    }
    return true
  }

  function service(b,spec,house,max=top) {
    for (let level=house && x.aturan==='rumah' ? top : 0;level<=max;level++) {
      const cart = basket(b,house ? spec.rumah ?? spec.bahan : spec.bahanJasa,level)
      if (!cart || cart.price>b.cash) continue
      const price = Math.max(spec.jasa,quote(cart.price,1,p.energi,wages.at(-1)))
      return {cart,price,level}
    }
  }
  function perform(a,b,{cart,price,level},reason) {
    observe('jasa/'+(reason==='rumah' ? reason : b.job),price)
    consume(b,cart,level,reason)
    spend(b,p.energi,'jasa')
    b.stats.energi += p.energi
    pay(a,b,price,true)
  }
  function house(a) {
    for (const b of people) {
      if (a===b || b.job!==host || b.only || !b.unlocked || b.busy || b.available<p.energi) continue
      const deal = service(b,structure,true)
      if (!deal || deal.price+x.biayaRumah>a.cash) continue
      perform(a,b,deal,'rumah')
      change(a,-x.biayaRumah)
      a.stats.kas -= x.biayaRumah
      flow.rumah += x.biayaRumah
      record(x.biayaRumah)
      a.home++
      a.house=false
      detail.rumah++
      return
    }
  }
  function useInputs(a, level,reason,refund) {
    const { bahan, alat } = a.spec
    const cart = basket(a, bahan, level)
    if (!cart || cart.price > a.cash) return
    let wearCost=0
    let cost = cart.price + count(cart.orders.map(o=>o.own*(a.cost[o.k]??0)))
    if (alat) {
      const k = key(alat, level)
      const maker = supplier[alat]
      let t = a.tools[k]
      if (!t) {
        if (x.rutin && level===top) return
        signals[k] = day
        const price = market[k][0]?.price
        if (a.pending?.k===k || !market[k].length || price + cart.price > a.cash) return
        const combine = a.combine && level===top && market[k].length>=x.unitGabung
        const bill = combine ? count(market[k].slice(0,x.unitGabung).map(o=>o.price)) : price
        if (combine && bill+cart.price<=a.cash) {
          for (let i=0;i<x.unitGabung;i++) buy(a,k,level)
          removed[k]+=x.unitGabung
          created[k]++
          detail.gabung++
          a.combine=false
          t=a.tools[k]=newTool(k,maker.umur,bill)
          t.quality=true
        } else {
          buy(a,k,level)
          t = a.tools[k] = newTool(k, maker.umur, price)
        }
      } else if (!t.left && !repair(a, t, maker)) return
      if (cart.price > a.cash) return
      wearCost = (t.cost + repairs(maker)) / life(t.life)
      cost += wearCost
      wear(a,t,reason)
    }
    if (reason!=='spesial' && !refund) cost-=productsHere.saveInput(a,cart)
    consume(a,cart,level,reason)
    if (refund) {
      const {k,own,unit} = cart.orders[0]
      removed[k]--
      if (level===top) detail.pakai[reason]--
      a.held[k]=(a.held[k]??0)+1
      const value = own ? a.cost[k]??0 : unit
      a.cost[k]=value
      cost-=value
      detail.bonus++
    }
    return {cost,wearCost}
  }

  function wear(a,t,reason) {
    assert.ok(t.left > 0)
    const factor = (t.quality ? 1-x.bonusMutu : 1)*(a.active==='Blacksmith' ? 1-x.potongAus : 1)
    t.left=Math.max(0,t.left-factor)
    used(t.k,1,reason)
    if (t.k.endsWith('/L3')) detail.aus++
    if (!t.left && !t.self && !t.pro) {
      removed[t.k]++
      if (t.k.endsWith('/L3')) detail.rusak++
      delete a.tools[t.k]
    }
  }

  const client={}
  if (x.pengali) for (const [j,s] of Object.entries(p.profesi)) {
    for (const item of [...Object.keys(s.bahan),s.alat].filter(Boolean)) client[item]=team[j]
  }
  function premium(a,k) {
    if(!x.respons) return 0
    const averageCost=x.proporsi ? sinks()*a.stats.energi/
      Math.max(1,count(jobs.map(j=>team[j].energi))) : flow.pasar*a.stats.akun/people.length
    const loss=Math.max(0,-a.stats.kas-averageCost)
    const buyer=x.pengali && client[k.split('/')[0]]
    if (buyer) {
      const gap=ratio(buyer.kas,buyer.energi)-ratio(a.stats.kas,a.stats.energi)
      return Math.max(0,Math.min(x.plafon,Math.round(x.pengali*gap)))
    }
    if (x.cepat) return Math.min(x.plafon,Math.round(x.cepat*loss/a.stats.akun))
    return Math.min(x.plafon??local.ASUMSI.batasPremi,Math.round(x.respons*loss/Math.max(a.stats.akun,a.stats.energi)))
  }
  function relist() {
    const byJob=!x.pengali && keyed(jobs,j=>premium({stats:team[j]}))
    for (const k of keys) {
      const list=market[k]
      if (!list.length || !list[0].graph) continue
      const margin=x.pengali && premium(list[0].seller,k)
      for (const lot of list) {
        lot.price=lot.floor+(x.pengali ? margin : byJob[lot.seller.job])
        lot.gain=lot.minGain+(lot.price-lot.floor)*lot.factor
      }
      list.sort((u,v)=>u.price-v.price)
    }
  }
  function produce(a,stage,buff=false,exam=false) {
    const row=!buff && stage===a.target ? account(a.test) : null
    const recipe=k=>buff ? a.spec : supplier[k.split('/')[0]]
    if (a.available < a.spec.energi) {
      if (row) row.energiKurang++
      return false
    }
    const {cabang} = a.spec
    const bonus = !buff && a.active==='Alchemy'
    const units = s=>buff ? 1 : s.hasil+(bonus && !s.jasa ? x.bonus : 0)
    const options = buff ? [special(a.job)] : cabang.map(item=>key(item,stage))
      .filter(k=>(!exam || !a.evidence.has(k)) && a.available>=recipe(k).energi)
    if (!options.length) return false
    const recent = k => signals[k]>=day-1
    const limit = k => units(recipe(k))*(x.adaptif ? x.cadangan+(recent(k) ? a.stats.akun : 0) :
      p.batasStokPerCabangTahapPerProdusen*a.stats.akun)
    const score = k => {
      const hasil=units(recipe(k))
      if (buff) return market[k].length-(recent(k)?1:0)
      if (exam) return -Infinity
      if (x.rugi) {
        const stock=recipe(k).jasa?x.batasAlat:x.batasBahan
        const bids=stage===top?pending[k].length:0
        if (!bids && a.stock[k]>=x.rugi*hasil) return 0
        const cap=stage===top ? Math.min(stock,hasil) : stock
        return market[k].length-cap-bids
      }
      if (x.jangka && stage!==top && recipe(k).jasa) {
        const recentSales=history[k].filter(d=>day-d<x.jangka).length
        const target=Math.ceil(x.cadanganAlat*a.stats.akun)+recentSales
        return market[k].length-Math.min(target,Math.ceil(x.perAlat*a.stats.akun))
      }
      if (x.perAlat && recipe(k).jasa && stage!==top) return market[k].length-Math.ceil(x.perAlat*a.stats.akun)
      if (x.batasAlat && stage!==top) {
        const room=recipe(k).jasa ? x.batasAlat : x.batasBahan
        return market[k].length-room-Number(recent(k))
      }
      if (stage!==top || x.mode==='lama') return market[k].length-limit(k)
      const own = market[k].filter(o=>o.seller===a).length
      const bids = pending[k].filter(o=>o.buyer!==a).length
      const last = history[k].filter(d=>day-d<=x.riwayat).length
      if (x.mode==='sendiri') return own-x.stokSaya*hasil
      if (x.mode==='pesan') return -bids
      if (x.mode==='terakhir') return market[k].length-(history[k].length ? last : hasil)
      if (bids) return -bids-hasil
      if (own>=x.stokSaya*hasil) return 0
      const trial = !history[k].length || a.last[k]>=day-x.riwayat
      return market[k].length-Math.max(trial ? hasil : 0,last)
    }
    const min = Math.min(...options.map(score))
    if (min>=0 && a.unlocked) {
      if (row) row.stokPenuh++
      marketData.limited++
      return false
    }
    const ties = options.filter(k=>score(k)===min)
    const out = ties[Math.floor(rng()*ties.length)]
    const spec=recipe(out)
    const baseUnits=units(spec)
    let cost = 0, wearCost=0
    if (stage) {
      // GAME-208/461. L1 boleh memakai semua hasil non-dasar, L2 dan L3 harus tepat.
      const first = buff && x.aturan==='spesial' ? top : stage-1
      const max = stage<=g.tahap.indexOf('L1') ? top : first
      for (let l=first;l<=max;l++) {
        const receipt = useInputs(a,l,buff ? 'spesial' : exam ? 'ujian' : g.tahap[stage],bonus && spec.jasa && !exam)
        cost=receipt?.cost
        if (receipt) {wearCost=receipt.wearCost;break}
      }
      if (cost === undefined) {
        if (row) row.masukan++
        if (max===top) {
          const missing = [...Object.keys(a.spec.bahan),a.spec.alat].filter(Boolean)
          for (const item of missing) {
            const held = g.tahap.some((_,l)=>l>=first && (a.tools[key(item,l)] || a.held[key(item,l)] || market[key(item,l)].length))
            if (!held) demand(a,key(item,top))
          }
        }
        return false
      }
    }
    const extraUnits=buff ? 0 : productsHere.bonus(a,baseUnits)
    const hasil=baseUnits+extraUnits
    const energy=spec.energi-(buff ? 0 : productsHere.saveEnergy(a,spec.energi))
    spend(a,energy)
    if (!buff) {
      if (a.active==='Jewelcraft') detail.exp++
      if (a.active==='Miner' && a.prev===stepId-1 && a.since<=a.prev) detail.jeda++
      a.prev=stepId
      if (bonus && !spec.jasa) detail.bonus+=x.bonus
      if (++a.daily===x.harian) detail.harian++
      if (++a.season===x.musim) {
        a.rare+=x.langkaMusim
        detail.musim++
      }
      if (exam) a.evidence.add(out)
    }
    if (!buff && stage && ++a.works === f.targetQuest) {
      final.quest++
      a.rare += f.langkaQuest
    }
    if (!buff) a.graph = true
    a.stats.energi += energy
    if (!buff) a.stats.tahap[stage]++
    const test = !buff && stage===a.target ? a.test : null
    if (test) {
      a.test.energi += energy
      a.test.biaya += cost
      row.bahan+=cost-wearCost
      row.alat+=wearCost
      row.dibuat+=hasil
    }
    a.stats.produksi += hasil
    created[out] += hasil
    const rate = x.hematHarga ? wages[a.tier] : Math.max(wages[a.tier],floor[stage])
    const floorPrice = quote(cost,baseUnits,spec.energi,rate)
    const minPrice = stage && !buff ? markup(spec,floorPrice) : floorPrice
    const list = market[out]
    const pressure = recent(out) ? Math.max(0,1-list.length/Math.max(1,limit(out))) : 0
    const surcharge=premium(a,out)
    const price = x.tetap ? spec.harga[stage] : minPrice+Math.round(minPrice*x.premi*pressure)+surcharge
    const gain = ((price-fee)*hasil-cost)/Math.max(1,energy)-wages[a.tier]
    assert.ok(Number.isSafeInteger(price) && price>fee && gain>0)
    marketData.quotes++
    if (!x.tetap && price>minPrice) marketData.premium++
    const pos = list.findIndex(o=>o.price>price)
    const lot = {seller:a,price,gain,test,graph:!buff}
    if (x.asal) lot.week=Math.floor(day/g.hariSeminggu)
    if (x.daftar) {
      lot.floor=minPrice
      lot.factor=hasil/Math.max(1,energy)
      lot.minGain=((minPrice-fee)*hasil-cost)/Math.max(1,energy)-wages[a.tier]
    }
    if (!buff) a.stock[out]=(a.stock[out]??0)+hasil
    const lots=Array(baseUnits).fill(lot)
    if (extraUnits) lots.push(...Array(extraUnits).fill({...lot,extra:true,fromR:a.fromR}))
    list.splice(pos<0 ? list.length : pos,0,...lots)
    if (stage===top && !buff) for (const item of lots) settle(out,item)
    if (!a.unlocked) {
      mint(a, 'quest', p.langkahQuest[1])
      a.unlocked = true
    }
    return true
  }
  function supply(a,jobSpec,masterpiece,exam) {
    // GAME-969 mengikat kedua jalur resep, termasuk alat.
    const required = masterpiece && jobSpec.cabang.find(i => i === a.spec.alat || i in a.spec.bahan)
    const items = required ? [required] : jobSpec.cabang
    let available, depleted
    const requiredTop = !exam && x.aturan===(masterpiece?'karya':'boss')
    const first = exam ? g.tahap.indexOf('L1') : requiredTop ? top : 1
    for (let level=first;level<=top;level++) {
      for (const item of items) {
        const spec=supplier[item]
        const k = key(item, level)
        if (a.pending?.k===k) continue
        if (a.held[k]) return {k,spec,held:true,price:0}
        const t = a.tools[k]
        if (t?.left) return {t, k, spec, price:0}
        if (t) {
          depleted ??= {t, k, spec, price:t.self ? tool.biayaMandiri : spec.jasa}
          continue
        }
        if (x.rutin && spec.jasa && level===top) continue
        if (available && (level > available.level || market[k].length <= market[available.k].length)) continue
        signals[k] = day
        const index = market[k].findIndex(o => o.seller !== a)
        if (index >= 0) available = {k, spec, level, index, price:market[k][index].price}
      }
    }
    if (depleted && (!available || depleted.price <= available.price)) return depleted
    if (!available && !depleted) demand(a,key(items[0],top))
    return available
  }

  function finish(a,masterpiece,exam=false) {
    const cost = exam ? 0 : masterpiece ? f.energiKarya : p.energi
    if (a.available < cost) return false
    const cart = []
    let total = 0
    for (const job of jobs) {
      const order = supply(a,p.profesi[job],masterpiece,exam)
      if (!order || (total += order.price) > a.cash) return false
      cart.push(order)
    }
    // Jasa menghabiskan bahan dasar saja, di luar keranjang lintas/lanjutan.
    for (const {t,spec} of cart) if (t && !t.left && !repair(a,t,spec,spec.jasa)) return false
    const reason = exam ? 'ujian' : masterpiece ? 'karya' : 'boss'
    for (const {t,k,spec,price,level,index,held} of cart) {
      if (held) a.held[k]--
      else if (!t) {
        buy(a,k,level,index)
        final.belanja += price
        if (spec.jasa) a.tools[k] = newTool(k,spec.umur,price)
      }
      if (spec.jasa) {
        wear(a,a.tools[k],reason)
        final.aus++
      } else {
        removed[k]++
        used(k,1,reason)
        final.habis++
      }
    }
    if (exam) return true
    spend(a,cost,'akhir')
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

  function attempt(a) {
    const stage = Math.max(g.tahap.indexOf('L1'),a.target)
    const need = a.tier===g.keahlian.indexOf('Intermediate') ? a.spec.cabang.length : 1
    let acted=false
    if (a.evidence.size<need) {
      a.stats.niat++
      if (!produce(a,stage,false,true)) return false
      a.stats.tercapai++
      acted=true
    }
    if (a.evidence.size<need || (stage===top && !finish(a,false,true))) return acted
    detail.ujian[a.tier]++
    a.exam=false
    a.tier++
    a.target=g.pembanding[a.tier]
    a.test=a.stats.uji[g.keahlian[a.tier]]??={energi:0,terima:0,biaya:0}
    return acted
  }
  function optionalTool(a,benefit,reserve) {
    const item=a.instrument, k=key(item,top), spec=supplier[item]
    let t=a.tools[k]
    if (!t) {
      const index=market[k].findIndex(o=>o.seller!==a)
      if (index<0) {
        if (x.pasok) signals[k]=day
        trials.kosong++
        return false
      }
      const price=market[k][index].price
      const future=Math.floor((duration-day-1)*a.chances/(day+1))
      const n=spec.umur
      const uses=Math.min(life(n),1+future)
      const upkeep=(uses>n ? tool.biayaMandiri : 0)+(uses>n+tool.tambahanMandiri ? spec.jasa : 0)
        +(uses>2*n+tool.tambahanMandiri ? tool.biayaMandiri : 0)
      if (benefit*uses<price+upkeep) {
        trials.mahal++
        return false
      }
      if (a.cash<reserve+price) {
        trials.kas++
        return false
      }
      buy(a,k,top,index,undefined,true)
      t=a.tools[k]=newTool(k,n,price)
      t.book={item,price,uses,upkeep,benefit,paid:price,value:0,hits:0}
      trials.buku.push(t.book)
      trials.beli++
      trials.harga+=price
    } else if (!t.left) {
      const cost=t.self ? tool.biayaMandiri : spec.jasa
      const span=t.self ? tool.tambahanMandiri : t.life
      const before=a.cash
      if (cost>benefit*Math.min(span,1+Math.floor((duration-day-1)*a.chances/(day+1))) ||
          cost+reserve>a.cash || !repair(a,t,spec,spec.jasa)) return false
      assert.ok(before-a.cash<=cost)
      trials.rawat+=before-a.cash
      t.book.paid+=before-a.cash
    }
    wear(a,t,'rutin')
    t.book.hits++
    trials.pakai++
    trials.nilai+=benefit
    return t.book
  }

  function participate(a,kind) {
    if (!x.rutin || x[kind]===undefined || a.only || a.fresh) return
    trials.peluang++
    if (a.interest>=x.minat) return
    trials.minat++
    let book, realized=0
    const bonus=supplier[a.instrument]===structure ? boost : 0
    if (kind==='latihan') {
      if (a.tier===g.keahlian.indexOf('Legendary')) return
      a.chances++
      realized=(x.latihan+bonus)*plan.latihan.nilaiEXP*a.value
      book=optionalTool(a,realized,p.kasRendah)
      if (book) trials.bonusEXP+=x.latihan+bonus
    } else if (kind==='album') {
      a.chances++
      const base=plan.album.peluangAwal
      const value=plan.album.nilaiMotif*a.value
      assert.ok(base+x.album<=1)
      book=optionalTool(a,x.album*value,p.kasRendah)
      const roll=motif()
      if (roll<base || (book && roll<base+x.album)) {
        trials.motif++
        if (roll>=base) realized=value
      }
    } else {
      trials.skor+=plan.pameran.sketsa
      const list=materials
      const k=key(list[Math.floor(material()*list.length)],top)
      const i=market[k].findIndex(o=>o.seller!==a)
      if (i<0) return
      const price=market[k][i].price
      const unit=a.value*plan.pameran.nilaiPoin
      const net=unit*x.bahan-price
      const points=x.pameran+bonus*builder.ASUMSI.poinPerLangkah
      if (price+p.kasRendah>a.cash || net+points*unit<=0) return
      a.chances++
      // Bandingkan dengan pilihan terbaik tanpa alat, termasuk sketsa gratis.
      realized=points*unit+Math.min(0,net)
      book=optionalTool(a,realized,price+p.kasRendah)
      if (!book && net<0) return
      assert.equal(market[k][i].price,price)
      buy(a,k,top,i)
      removed[k]++
      used(k,1,'pameran')
      trials.habis++
      trials.biayaBahan+=price
      trials.skor+=x.bahan+(book ? points : 0)
    }
    if (book) {
      trials.manfaat+=realized
      book.value+=realized
    }
  }
  function work(a) {
    spend(a,p.energi,'work')
    a.lessons++
    a.worked=true
    const value=wages[a.tier]*p.energi
    mint(a,'work',value)
    a.stats.upah+=value
    productsHere.story(a,value)
    participate(a,'latihan')
  }
  function exhibit(a,study=false) {
    const income=j=>x.rata ? ratio(team[j].kas,team[j].akun) : ratio(team[j].kas,team[j].energi)
    const average=-ratio(sinks(),x.rata?people.length:count(jobs.map(j=>team[j].energi)))
    if (income(a.job)<average-x.batasBelanja) return
    const sellers=jobs.filter(j=>j!==a.job && (x.unggul===false || income(j)<income(a.job)))
    if (x.rotasi) {
      const start=(a.owner+stepId)%sellers.length
      sellers.push(...sellers.splice(0,start))
    } else sellers.sort((u,v)=>income(u)-income(v))
    for (const j of sellers) {
      let chosen
      const spec=p.profesi[j]
      for (const item of spec.cabang) for(let l=0;l<=(spec.jasa&&!x.puncak?top-1:top);l++) {
        const k=key(item,l)
        const list=market[k]
        if (list.length<=(study?x.sisaBelajar:x.sisa) || list[0].price+p.kasRendah+(study?tuition:0)>a.cash) continue
        if (study && a.lessons<x.jarak && list.length<=x.surplus) continue
        const gain=study ? x.exp*(1+l)*plan.latihan.nilaiEXP*a.value-list[0].price-tuition-wages[a.tier] :
          (x.poinBahan+l*(x.poinTahap??0))*x.nilaiSketsa*a.value-list[0].price
        if (gain>0 && (!chosen || gain>chosen.gain)) chosen={k,l,gain}
      }
      if (!chosen) continue
      const {k,l,gain}=chosen
      const price=market[k][0].price
      buy(a,k,l,0,undefined,false,true)
      if (study) {
        const d=detail.praktik
        d.beli++
        d.biaya+=price
        d.upah+=wages[a.tier]
        d.exp+=x.exp*(1+l)
        d.nilai+=x.exp*(1+l)*plan.latihan.nilaiEXP*a.value
        d.minimum=Math.min(d.minimum??Infinity,gain)
        if (spec.jasa) {
          a.display[k]=(a.display[k]??0)+1
          d.alat++
        } else {
          removed[k]++
          used(k,1,'praktik')
        }
        if (tuition) {
          change(a,-tuition)
          a.stats.kas-=tuition
          flow.praktik+=tuition
          record(tuition)
        }
        spend(a,p.energi,'praktik')
        a.lessons-=x.surplus && market[k].length>=x.surplus ? 1 : x.jarak
        assert.ok(a.lessons>=0 && gain>0)
        return
      }
      // Barang pajangan tetap utuh dan terpisah dari masukan produksi.
      a.display[k]=(a.display[k]??0)+1
      detail.ilustrasi++
      detail.sketsa+=x.poinBahan+l*(x.poinTahap??0)
      if (x.simpan) a.blanks--
      return
    }
  }
  function personal(a) {
    spend(a,p.energi,'pribadi')
    detail.sketsa+=x.poinDasar
    if (a.interest>=x.minat) return
    if (x.nilaiAlat) {
      a.chances++
      const value=x.nilaiAlat*a.value
      const book=optionalTool(a,value,p.kasRendah)
      if (book) {
        book.value+=value
        trials.manfaat+=value
        detail.sketsa+=x.poinAlat
        detail.dibantu++
      }
    }
    if (!x.nilaiSketsa) return
    if (x.galeri) {
      if (x.simpan) a.blanks++
      return exhibit(a)
    }
    let chosen
    for (const item of materials) {
      if (a.spec.cabang.includes(item)) continue
      for (let l=0;l<=top;l++) {
        const k=key(item,l)
        const list=market[k]
        if (list.length<=x.sisa || list[0].price+p.kasRendah>a.cash) continue
        const gain=x.poinBahan*x.nilaiSketsa*a.value-list[0].price
        if (gain>0 && (!chosen || gain>chosen.gain)) chosen={k,l,gain}
      }
    }
    if (!chosen) return
    const {k,l}=chosen
    buy(a,k,l)
    removed[k]++
    used(k,1,'pribadi')
    detail.ilustrasi++
    detail.sketsa+=x.poinBahan
  }
  function act(a) {
    if (!a.unlocked) return produce(a, 0)
    if (a.only || a.cash < p.kasRendah || rng() < workRate) {
      return work(a)
    }
    if (a.house) house(a)
    if (a.buff && !a.active) {
      const k=special(a.buff)
      signals[k]=day
      const index=market[k].findIndex(o=>o.seller!==a && o.price<=a.cash-p.kasRendah)
      if (index>=0) {
        buy(a,k,null,index)
        removed[k]++
        a.active=a.buff
        detail.aktif[a.buff]++
        a.buff=null
        a.since=stepId
        a.until=stepId+x.durasi
      }
    }
    if (a.exam && (!x.tunggu || a.test.terima>0) && attempt(a)) return
    if (a.karya && a.rare >= f.perKarya && finish(a,true)) return
    if (a.boss && finish(a,false)) return
    if (signals[special(a.job)]>=day-1 && produce(a,1,true)) return
    if (productsHere.make(a,stepId)) return
    if (x.prioritas && ['Jewelcraft','Alchemy'].includes(a.job)) {
      const input=key(a.job==='Jewelcraft'?'potong':'pengikat',0)
      if (signals[input]>=day-1 && market[input].length<x.prioritas && produce(a,0)) return
    }
    let wanted = a.target
    if (rng() < p.peluangDasar) wanted = 0
    else if (wanted > 1 && rng() >= p.peluangTahapTertinggi) wanted = 1 + Math.floor(rng() * (wanted - 1))
    if (x.tunggu && wanted) {
      const wake=x.pasok && a.spec.cabang.some(item=>g.tahap.slice(1,a.target+1).some(l=>{
        const k=item+'/'+l
        return signals[k]>=day-1 && (!market[k].length || x.batasPesan && pending[k].length) && a.available>=a.spec.energi &&
          (!x.arah || signals[k]>a.previous)
      }))
      if ((a.rest>day || day>=duration-x.pagar && a.test.terima>0) && !wake) {
        if (x.isi && !a.spec.jasa && a.spec.cabang.some(i=>signals[key(i,0)]>=day-1)) return produce(a,0)
        return
      }
      if (x.arah) a.previous=day
      let best=-Infinity
      for (let stage=1;stage<=a.target;stage++) for (const item of a.spec.cabang) {
        const k=key(item,stage)
        const cap=x.produksi && stage===top?Math.min(a.spec.hasil,x.batasBahan):a.spec.jasa?x.batasAlat:x.batasBahan
        if (market[k].length>=cap && !pending[k].length) continue
        const under=x.arah?a.test.terima<=a.test.biaya+a.test.energi*wages[a.tier]:!a.test.terima
        const score=Number(a.target===stage && under)*8+pending[k].length+
          Number(!!x.pasok && signals[k]>=day-1 && !market[k].length)*4+
          Number(signals[k]>=day-1)+Number(stage===wanted)-market[k].length/cap
        if (score>best) {best=score;wanted=stage}
      }
      if (x.produksi && best===-Infinity) {
        detail.jedaPasar=(detail.jedaPasar??0)+1
        return produce(a,0)
      }
    }
    if (wanted) a.stats.niat++
    if (x.tunggu && wanted) a.rest=day+x.tunggu
    for (let stage = wanted; stage >= 0; stage--) {
      if (!produce(a, stage)) continue
      if (x.tunggu && stage===wanted && wanted) a.rest=day+(x.arah&&a.spec.jasa?x.tunggu:x.selang??0)
      if (x.batasPesan && wanted && !stage) a.rest=day+x.selang
      if (wanted && stage === wanted) a.stats.tercapai++
      if (wanted===top && stage!==top) detail.pindah++
      return
    }
    if (wanted===top && x.mode!=='lama' && intent()<x.alihWork) {
      detail.bekerja++
      work(a)
    }
  }
  let reserved=0
  function audit() {
    const { quest, hadiah, work, event, pasar, mandiri } = flow
    for (const line of Object.values(pending)) {
      for (const order of line.slice()) {
        if (day+1<order.until && day+1<duration) continue
        line.splice(line.indexOf(order),1)
        change(order.buyer,order.value)
        order.buyer.pending=null
        detail.kembali++
      }
    }
    reserved=productsHere.escrow()+count(people.map(a=>a.pending?.value??0))
    assert.equal(money()+reserved,start+quest+hadiah+work+event-sinks())
    const stock = keyed(keys, k => market[k].length)
    for (const a of people) {
      for (const [k,n] of Object.entries(a.held)) { assert.ok(n>=0); stock[k]+=n }
      for (const [k,n] of Object.entries(a.raw)) { assert.ok(n>=0); stock[k]+=n }
      if (x.galeri) for (const [k,n] of Object.entries(a.display)) {assert.ok(n>0);stock[k]+=n}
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
    assert.equal(final.sisa, detail.musim*x.langkaMusim+final.quest*f.langkaQuest + final.menang*f.langkaBoss - final.karya*f.perKarya)
    assert.equal(count(people.map(a => a.collection)),final.karya)
    const bundles=final.boss+final.karya+detail.ujian.at(-1)
    const fixed=jobs.filter(j => p.profesi[j].jasa).length
    assert.ok(final.aus>=bundles*fixed && final.aus<=bundles*(fixed+Number(!!x.induk)))
    assert.equal(final.aus+final.habis,(final.boss+final.karya+detail.ujian.at(-1))*jobs.length)
    return stock
  }

  if (x.proyekPribadi) detail.ilustrasi=detail.sketsa=0
  if (x.galeri) for (const a of people) {a.display={};a.blanks=0}
  if (x.puncak) detail.pajangAlat=0
  if (x.asal) detail.lakuBaru=0
  if (x.nilaiAlat) detail.dibantu=0
  for (const a of people) if (a.fresh) mint(a, 'quest', p.langkahQuest[0])
  let end
  for (day = 0; day < duration; day++) {
    const dow = day % g.hariSeminggu
    if (!dow && x.exp) {
      const rise=start&&weeks.length ? Math.max(0,(weeks.at(-1)-start)/start) : 0
      discount=rise<x.ambang ? x.bebas : rise<x.penuhBiaya ? x.lanjut : 0
      tuition=Math.min(settings.ASUMSI.biayaMaks,x.tarif*Math.floor(rise/settings.ASUMSI.skalaUang))
      detail.praktik.tarif.push(tuition)
    }
    const offer = cap && day === next
    const offerKey = key(cfg.penyerahan.barang,top)
    const prices = sales[offerKey].slice(-cfg.penyerahan.acuan)
    const reference = prices.length===cfg.penyerahan.acuan ? Math.ceil(average(prices)) : cfg.penyerahan.hargaAcuan
    const prize = Math.max(x.serah ? reference : 0,Math.floor(cap/p.kuota))
    const slots = Math.min(p.kuota,Math.floor(cap/Math.max(1,prize)))
    if (offer) {
      assert.ok(slots * prize <= cap && prize > 0)
      committed += slots*prize
    }
    for (const a of people) {
      a.daily=0
      if (!dow) {
        if (!a.only && !a.fresh) {
          if (!day && a.tier<g.keahlian.length-1) a.exam=willing(x.ujian)
          a.house=a.home<x.maksRumah && willing(x.rumah)
          a.buff=willing(x.spesial) ? jobs[Math.floor(intent()*jobs.length)] : null
          a.combine=willing(x.gabung)
        }
        a.quota = p.mingguan
        a.works = 0
        a.boss = !a.only && a.tier >= g.keahlian.indexOf('Advance') && draw() < f.boss
        a.karya = !a.only && a.tier === g.keahlian.indexOf('Legendary') && draw() < f.karya
        if (a.boss) final.minatBoss++
        if (a.karya) final.minatKarya++
      }
      a.available = rng() < p.peluangHadir ? Math.min(a.quota, dow < g.hariKerja ? p.harian : Infinity) : 0
      if (day && a.available) productsHere.shop(a)
      a.claimed = false
      a.worked = false
      a.graph = false
    }
    for (let step = 0; step < p.langkahPerHari; step++) {
      stepId++
      if (x.daftar && step%x.daftar===0) relist()
      for (let i = people.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1))
        const tmp = people[j]
        people[j] = people[i]
        people[i] = tmp
      }
      for (const a of people) {
        a.busy=false
        if (a.until<=stepId) a.active=null
      }
      for (const a of people) {
        if (!a.busy && a.available >= p.energi) {
          const before=a.daily
          act(a)
          if (x.simpan && a.busy && a.blanks) exhibit(a)
          if (x.exp && !a.busy && a.unlocked && !a.only && a.lessons>=(x.surplus?1:x.jarak) &&
              (x.seminat ? a.interest<x.minat : a.practice)) exhibit(a,true)
          if (x.proyekPribadi && !a.busy && a.unlocked && !a.only && a.sketch) personal(a)
          if (a.daily>before) {
            if (a.daily===x.harian) participate(a,'album')
            participate(a,'pameran')
          }
        }
        if (a.fresh && (a.graph || a.worked) && !a.claimed && a.claims < g.hariHadiah) {
          gift(a)
          a.claimed = true
        }
      }
    }
    if (offer) {
      const winners = []
      if (x.serah) {
        const list=market[offerKey]
        for (const lot of list.slice()) {
          if (winners.length>=slots) break
          if (lot.price>prize || winners.includes(lot.seller)) continue
          list.splice(list.indexOf(lot),1)
          removed[offerKey]++
          detail.serah++
          used(offerKey,1,'serah')
          winners.push(lot.seller)
        }
      } else winners.push(...people.filter(a=>a.graph).slice(0,slots))
      for (const a of winners) mint(a,'event',prize)
      events.push([day+1,winners.length,slots,prize])
      next = day + gap
    }
    end = audit()
    if (dow === g.hariSeminggu - 1) productsHere.week()
    if (dow === g.hariSeminggu - 1) weeks.push(money()+reserved)
  }
  assert.equal(reserved,0)
  assert.equal(detail.pesan,detail.bayar+detail.kembali)
  assert.ok(flow.event <= committed)
  assert.equal(flow.pasar, fee * (payments.pasarAkun + payments.jasa-(detail.bebas??0)))
  assert.equal(count(Object.values(team).map(t => t.kas)) + sinks(), 0)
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
  const l3 = keys.filter(k=>k.endsWith('/L3'))
  assert.equal(count(l3.map(k=>removed[k])),count(Object.values(detail.pakai))-detail.aus+detail.rusak+detail.gabung*x.unitGabung)
  for (const job of jobs) assert.equal(removed[special(job)],detail.aktif[job])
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
  const rincian={}
  for (const list of Object.values(market)) for (const lot of list) {
    if (lot.test) account(lot.test).sisa.push(lot.price-fee)
  }
  for (const job of jobs) for (const [tier,test] of Object.entries(team[job].uji)) {
    const row=account(test)
    assert.equal(row.dibuat,row.laku+row.sisa.length)
    assert.equal(test.terima,row.bruto-row.potongan)
    assert.ok(row.bahan>=-1e-8 && row.alat>=0 && Math.abs(row.bahan+row.alat-test.biaya)<1e-7)
    let loss=test.biaya+test.energi*wages[g.keahlian.indexOf(tier)]-test.terima
    row.tambahan=test.energi ? 0 : null
    for (const price of row.sisa.sort((a,b)=>b-a)) {
      if (!test.energi || loss<0) break
      loss-=price
      row.tambahan++
    }
    assert.ok(!test.energi || loss<0)
    rincian[job+'/'+tier]=row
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
  const need = {}
  let maxPrice=0
  const capacity=Math.max(...Object.values(p.profesi).filter(s=>s.jasa).map(s=>life(s.umur)))
  for (const job of jobs) {
    const t=team[job]
    const s=p.profesi[job]
    const keys=s.cabang.map(i=>key(i,top))
    const offers=keys.flatMap(k=>market[k])
    const groups={}
    for (const o of offers) maxPrice=Math.max(maxPrice,o.price)
    let required=0
    for (const [tier,test] of Object.entries(t.uji)) {
      const index=g.keahlian.indexOf(tier)
      if (g.pembanding[index]!==top) continue
      const unsold=offers.filter(o=>o.test===test).map(o=>o.price-fee).sort((a,b)=>b-a)
      let left=test.biaya+test.energi*wages[index]-test.terima
      let extra=0
      for (const price of unsold) {
        if (left<0) break
        left-=price
        extra++
      }
      groups[tier]={extra,possible:left<0,prices:unsold}
      required+=extra
    }
    const laku=count(keys.map(k=>sold[k]))
    const additional=Math.max(required,Math.ceil(rule.lakuMin*t.produksi)-t.laku)
    need[job]={laku,alat:job===x.induk ? null : !!s.jasa,produksi:laku+offers.length+(s===supplier[cfg.penyerahan.barang] ? detail.serah : 0),
      additional,stock:offers.length,groups,niat:Math.max(0,Math.ceil(rule.terpenuhiMin*t.niat)-t.tercapai)}
  }
  // Satu pembelian hanya dapat memperkecil selisih kas dua profesi hingga batas ini.
  let transfer=0
  for (const hi of Object.values(team)) for (const lo of Object.values(team)) {
    const gap=hi.perEnergi-lo.perEnergi-rule.selisihMaks*average(wages)
    if (gap<=0) continue
    const limit=ratio(maxPrice,hi.energi)+ratio(Math.max(0,maxPrice-fee),lo.energi)
    transfer=Math.max(transfer,limit ? Math.ceil(gap/limit) : Infinity)
  }
  const rows=Object.values(need)
  const minimum=durable=>count(rows.filter(v=>v.alat===durable).map(v=>v.laku+v.additional))
  const tools=minimum(true), items=minimum(false)
  const impossible=rows.some(v=>v.niat || v.stock<v.additional || Object.values(v.groups).some(group=>!group.possible)) ||
    transfer>count(rows.map(v=>v.stock))
  const demandFloor={tools,items,capacity,maxPrice,transfer:Number.isFinite(transfer)?transfer:null,
    minimum:Math.max(tools+items,count(rows.map(v=>v.laku))+(Number.isFinite(transfer)?transfer:0)),impossible}
  if (x.induk) {
    // Kelompok induk mencampur alat dan bahan sehingga kebutuhan tambahannya tak bisa dipisah.
    demandFloor.campuran=need[x.induk].laku+need[x.induk].additional
    demandFloor.minimum=Math.max(demandFloor.minimum,tools+items+demandFloor.campuran)
  }
  if (x.rutin) {
    assert.equal(trials.beli+(detail.pajangAlat??0),count(l3.filter(k=>supplier[k.split('/')[0]].jasa).map(k=>sold[k])))
    assert.equal(trials.pakai,detail.pakai.rutin??0)
    assert.equal(trials.habis,detail.pakai.pameran??0)
    assert.equal(trials.harga+trials.rawat,count(trials.buku.map(b=>b.paid)))
    for (const b of trials.buku) {
      assert.ok(b.hits>0 && b.uses<=life(supplier[b.item].umur) && b.benefit*b.uses>=b.price+b.upkeep)
      if (b.value>=b.paid) trials.pulih++
    }
  }
  return {
    ...(x.catatan ? {aksi} : {}),baru:productsHere.audit(),...(x.rutin ? {trials} : {}),
    rincian, demandFloor, need, detail, marketData, scenario, size, wage, fee, cap, seed, gap, workRate, start, weeks, flow, payments, committed, events,
    people: people.length, owners: owners.size, richest: Math.max(...owners.values()) / money(),
    extraCash: count(people.filter(a => a.alt).map(a => a.cash)),
    drift, share, final, spread, failed, pairs:gaps.length, defects, penalty, checks, sehat: Object.values(checks).every(Boolean), team, goods
  }
}
