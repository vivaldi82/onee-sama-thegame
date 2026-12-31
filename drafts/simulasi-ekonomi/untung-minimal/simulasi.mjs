import assert from 'node:assert/strict'
import {readFileSync, writeFileSync, appendFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {registerHooks} from 'node:module'

const path = file => new URL(file, import.meta.url)
const model = path('../minat-rendah/model.mjs').href
const products = path('../bahan-mentah/barang.mjs').href
const archive = JSON.parse(gunzipSync(readFileSync(path('../minat-rendah/utama-S0.json.gz'))))
const markets = archive.filter(b => b.label === 'utama' && [0.25, 0.65].includes(b.x.minat))
  .flatMap(b => b.runs.filter(r => r.scenario === 'campuran' && ['sedang', 'besar'].includes(r.size))
    .map(r => ({x:b.x, baseline:r})))
assert.equal(markets.length, 40)

// Seperti CR-006, ubah salinan modul S0 di memori. Setiap lokasi harus unik.
const hook = registerHooks({load(url, context, next) {
  const module = next(url, context)
  if (url !== model && url !== products) return module
  let src = module.source.toString().replaceAll('\r','')
  function replace(old, body) {
    assert.equal(src.split(old).length, 2, old)
    src = src.replace(old, () => body)
  }
  if (url === products) {
    replace('function deliver(a,k,value,pos)', 'function deliver(a,k,value,pos,queued=false)')
    replace('buy(a,\'baru/\'+k,1,pos)', "buy(a,'baru/'+k,1,pos,undefined,false,false,undefined,queued)")
    replace('deliver(order.a,k,order.value,offer[k].findIndex(o=>o.seller===a))',
      'deliver(order.a,k,order.value,offer[k].findIndex(o=>o.seller===a),true)')
    return {...module,source:src}
  }
  replace('function pay(a, b, value, service)', 'function pay(a, b, value, service, direct=false)')
  replace('b.soldCount=(b.soldCount??0)+1', 'if (!direct) b.soldCount=(b.soldCount??0)+1')
  replace('const charge=discount &&', 'const charge=!direct && discount &&')
  replace('routinePurchase=false,display=false)', 'routinePurchase=false,display=false,deal,queued)')
  replace('const price = bid ?? asked', 'const price = deal?.price ?? bid ?? asked')
  replace('const charge=pay(a,b,price,false)', `const charge=pay(a,b,price,false,!!deal)
    x.trade.sold(day,a,b,k,price,charge,bid,deal,queued,lot)`)
  replace('for (let i=own+gift;i<qty;i++) buy(a,k,level)', `for (let i=own+gift;i<qty;i++)
        buy(a,k,level,0,undefined,false,false,k===cart.deal?.k && i===own+gift ? cart.deal : undefined)`)
  replace('let cost = cart.price +', 'let wearTool, attempted=false\n    let cost = cart.price +')
  replace('buy(a,k,level)\n          t = a.tools[k] = newTool(k, maker.umur, price)', `
          attempted=true
          const deal=x.trade.propose(day,a,k,market[k][0])
          if (deal===false) return x.trade.hold(market[k])
          buy(a,k,level,0,undefined,false,false,deal)
          t = a.tools[k] = newTool(k, maker.umur, deal?.price ?? price)`)
  // Penolakan tanpa perpindahan menghentikan percobaan sebelum keausan dan konsumsi.
  replace('wear(a,t,reason)\n    }\n    if (reason', `wearTool=t
    }
    if (!attempted) {
      const o=cart.orders.find(v=>v.qty>v.own+v.gift)
      if (o) {
        const lot=market[o.k][0]
        cart.deal=x.trade.propose(day,a,o.k,lot)
        if (cart.deal===false) return x.trade.hold(market[o.k])
        if (cart.deal) {
          cost-=lot.price-cart.deal.price
          if (!o.gift) o.unit=cart.deal.price
        }
      }
    }
    if (wearTool) wear(a,wearTool,reason)
    if (reason`)
  replace('assert.equal(reserved,0)', 'x.trade.stock(Object.values(market).flat())\n  assert.equal(reserved,0)')
  return {...module,source:src}
}})
const {simulate,random} = await import(model)
hook.deregister()
const {design} = await import('../builder/resep.mjs')
const stages = ['dasar','lintas','L1','L2','L3']
const total = array => array.reduce((a,b)=>a+b,0)
const limit = 3
const fee = 1
// Semua paket S0 berisi satu unit. Biaya bahan berbagi penyebut n.
function minimum(sum,n,output,margin) {
  if (margin===null) return fee+1
  return fee+Math.max(1,Math.ceil(sum*(100+margin)/(100*n*output)))
}
assert.equal(minimum(0,5,1,5),2)
assert.equal(minimum(100,5,1,5),22)
assert.equal(minimum(11,5,3,5),2)
assert.equal(minimum(101,5,1,5),23)
assert.equal(minimum(101,5,1,null),2)
assert.equal(minimum(101,5,1,0),22)

function run({baseline,x},name,margin,switchRate,percent) {
  const {scenario,size,seed} = baseline
  const {p,supplier} = design(x)
  assert.ok(x.biaya===fee && x.bengkel==='unit' && !x.modal && !x.batas && !x.jual && p.pekan===5)
  const choose = random(seed ^ 0x4701), retry = random(seed ^ 0x4702)
  const history = {}, daily = new Map()
  const revenue = Object.fromEntries(Object.keys(p.profesi).map(k=>[k,0]))
  const row = {seed,size,interest:x.minat,name,offers:0,base:0,cap:0,rejected:0,switched:0,cancel:0,
    direct:0,market:0,orders:0,unsold:0,held:0,resoldMarket:0,resoldDirect:0,remains:0,revenue}
  const stress = [5,20].map(n=>({n,eligible:0,normal:0,triple:0,regular:0,related:0,
    reference:0,inflated:0,floor:0,raised:0}))
  if (name==='bebas') {
    row.stress=stress
    row.fixed={cost:0,five:0,fallback:0}
  }
  function costs(k) {
    const [item,stage]=k.split('/')
    const level=stages.indexOf(stage)
    assert.ok(level>=0 && supplier[item])
    const spec=supplier[item]
    const inputs=level===0 ? [] : Object.entries(spec.bahan).map(([material,qty])=>{
      const key=material+'/'+stages[level-1]
      const prices=history[key]??[]
      const fallback=supplier[material].harga[level-1]*(level===1 ? 2 : 1)
      return {qty,prices,fallback}
    })
    return {inputs,output:spec.hasil}
  }
  // Setiap uji harga memakai riwayat sebelum usulan. Pembelian pembanding dan
  // pembelian antarakun menggusur transaksi tertua yang sama.
  function measure(inputs,output,price) {
    if (!inputs.length || inputs.some(i=>i.prices.length<20)) return
    for (const s of stress) {
      const n=s.n
      const sums=inputs.map(i=>total(i.prices.slice(-n)))
      const sum=total(inputs.map((i,j)=>i.qty*sums[j]))
      const floor=v=>minimum(v,n,output,5)
      s.eligible++
      s.normal+=Number(price<floor(sum))
      s.triple+=Number(price<floor(sum*3))
      const {prices,qty}=inputs[0]
      const last=prices.at(-1)
      const normal=sum+qty*(last-prices.at(-n))
      const related=normal+qty*9*last
      s.regular+=Number(price<floor(normal))
      s.related+=Number(price<floor(related))
      s.reference+=(sums[0]-prices.at(-n)+last)/n
      s.inflated+=(sums[0]-prices.at(-n)+10*last)/n
      s.floor+=floor(normal)
      s.raised+=floor(related)
    }
  }
  const trade={
    stock(lots){
      row.unsold=lots.length
      row.remains=lots.filter(o=>o.held047).length
    },
    hold(list) {
      // S0 memakai objek yang sama untuk beberapa unit hasil satu resep.
      if (list[0].held047) return
      list[0]={...list[0],held047:true}
      row.held++
    },
    propose(day,a,k,lot) {
      if (name==='S0' || choose()>=0.5) return
      const fallback=retry()<switchRate
      const b=lot.seller
      assert.ok(a!==b && a.cash>=lot.price)
      const id=day+'/'+b.owner
      if ((daily.get(id)??0)>=limit) {row.cap++;return}
      const price=Math.max(2,Math.floor(lot.price*percent/100))
      const {inputs,output}=costs(k)
      const n=5
      const sum=total(inputs.map(i=>i.qty*(i.prices.length<n ? n*i.fallback : total(i.prices.slice(-n)))))
      row.offers++
      if (!inputs.length) row.base++
      if (row.stress) {
        row.fixed.cost+=Number(price<minimum(sum,n,output,0))
        row.fixed.five+=Number(price<minimum(sum,n,output,5))
        row.fixed.fallback+=Number(inputs.some(i=>i.prices.length<n))
        measure(inputs,output,price)
      }
      const floor=minimum(sum,n,output,margin)
      if (price<floor) {
        assert.ok(inputs.length>0)
        row.rejected++
        if (fallback) {row.switched++;return}
        row.cancel++
        return false
      }
      return {k,price,floor,id,b}
    },
    sold(day,a,b,k,price,charge,bid,deal,queued,lot) {
      if (lot.held047) {
        assert.ok(bid===undefined && !queued)
        if (deal) row.resoldDirect++
        else row.resoldMarket++
      }
      revenue[b.job]+=price-charge
      if (deal) {
        assert.ok(deal.k===k && deal.b===b && bid===undefined && price>=deal.floor && charge===fee)
        assert.equal(deal.id,day+'/'+b.owner)
        daily.set(deal.id,(daily.get(deal.id)??0)+1)
        assert.ok(daily.get(deal.id)<=limit)
        row.direct++
      } else if (bid!==undefined || queued) {
        row.orders++
      } else {
        row.market++
        const prices=history[k]??=[]
        prices.push(price)
        if (prices.length>20) prices.shift()
      }
    }
  }
  const r=simulate({scenario,size,seed,x:{...x,trade}})
  if (name==='S0') {
    delete r.need
    delete r.demandFloor
    delete r.trials.buku
    assert.deepEqual(JSON.parse(JSON.stringify(r)),baseline)
  }
  row.sold=total(Object.values(r.team).map(t=>t.laku))
  row.made=total(Object.values(r.team).map(t=>t.produksi))
  assert.equal(row.direct+row.rejected,row.offers)
  assert.equal(row.switched+row.cancel,row.rejected)
  assert.ok(row.held<=row.cancel && row.remains<=row.unsold)
  assert.equal(row.held,row.resoldMarket+row.resoldDirect+row.remains)
  assert.equal(row.direct+row.market+row.orders,row.sold)
  assert.equal(row.sold+row.unsold,row.made)
  assert.equal(row.orders,r.detail.bayar+r.baru.pesanan.kirim)
  assert.equal(row.sold,r.payments.pasarAkun)
  assert.ok(row.market>=row.switched && row.direct<=row.sold)
  assert.equal(total([...daily.values()]),row.direct)
  return row
}

const variants=[
  ['S0',null,0,100], ['bebas',null,0,70], ['biaya',0,0.5,70],
  ['separuh',5,0.5,70], ['semua',5,1,70], ['batal',5,0,70],
  ['hargaS0',null,0,100], ['penuh',5,0.5,100]
]
const file=path('pasar.jsonl')
const check=process.argv.includes('--check')
const refresh=process.argv.includes('--refresh')
let data=''
for (const market of markets) {
  const line=JSON.stringify(variants.map(v=>run(market,...v)))+'\n'
  if (!check) {
    if (!data) writeFileSync(file,line,{flag:refresh?'w':'wx'})
    else appendFileSync(file,line)
  }
  data+=line
}
if (check) assert.ok(readFileSync(file,'utf8')===data,'Hasil berbeda')
console.log(markets.length,'pasar ×',variants.length,'skenario',check?'identik':'tersimpan')
