import assert from 'node:assert/strict'
import {train,validate,read} from './uji.mjs'
import {horizons,values,fee} from './model.mjs'
import p from './parameter.json' with {type:'json'}
import s from '../kemah/parameter.json' with {type:'json'}
import {sum} from '../boss/peluang.mjs'

const frozen=JSON.parse(read('beku.json'))
const r=JSON.parse(read('hasil-uji.json'))
assert.deepEqual(train(),frozen)
assert.deepEqual(validate(frozen),r)
const {meta:m,results}=r
const [a,b]=results
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-7,x+' != '+y)
const max=(x,k)=>Math.max(...x.rows.map(y=>y[k]))
const pass=(x,h)=>x.rows.filter(y=>y.weeks===h&&!y.fail.length).length
const limit=s.batas
let checked=0
for(const x of results){
  const {d,rows,central,edges}=x
  const [lo,mid,hi]=d.prices
  const count=d.orders*d.pack
  assert.ok(lo>fee && hi-mid===mid-lo && (mid-lo)*10>=mid)
  assert.ok(d.pack<=8 && count*0.6*d.save/2000<1)
  assert.ok(lo/d.pack>m.saved*d.save/1000)
  assert.equal(x.deliberate,0)
  assert.deepEqual(x.cheap,['7/7/7/7/6/6'])
  const keys=new Set(rows.map(y=>[y.weeks,y.price,y.bonus,y.scale,y.spread].join('/')))
  assert.equal(keys.size,108)
  for(const h of horizons) for(const price of d.prices) for(const w of d.bonuses)
    for(const [v,t] of values) assert.ok(keys.has([h,price,w,v,t].join('/')))
  for(const y of rows){
    const reward=m.stamp*y.scale*y.bonus/1000
    const save=m.saved*d.save/1000
    const unit=y.price/d.pack
    near(y.first,.76*reward*(1-y.spread)+.24*save)
    near(y.net,(.95*reward*(1+y.spread)+.05*save-unit)/m.cost[0])
    near(y.full,y.price/m.cost[0])
    near(y.gross,.6*d.save/2000)
    assert.ok(y.first>unit && y.afterSaving<=y.full && y.gross<=limit.susutKotor)
    assert.ok(y.profit>0 && y.low===0 && y.minSupply>=0 && y.sold.every(n=>n>0))
    const fails=[]
    if(y.net>limit.manfaatBersihPerBiaya) fails.push('manfaat')
    if(y.full>limit.biayaTambahan) fails.push('pembayaran')
    assert.deepEqual(y.fail,fails)
  }
  for(const c of central) for(const market of c.cases){
    const {lots,sales,used,unused,lost,extra,batches,profit,byProfile}=market
    assert.equal(lots.length,m.count)
    assert.equal(sales,sum(byProfile))
    assert.equal(sales,sum(lots.map(l=>l[0])))
    assert.equal(sales*d.pack,used+unused)
    assert.equal(batches*count,sales*d.pack)
    near(lost,sum(lots.map(l=>l[3])))
    near(profit,sum(lots.map(l=>l[2])))
    near(1000*(extra/d.bonuses[1]+2*lost/d.save),used)
    if(market.interest===s.minat[0]) assert.equal(sales,0)
    for(const [i,[sold,made,net,skipped]] of lots.entries()){
      assert.equal(sold,made*d.orders)
      near(net,sold*(mid-fee)-made*m.recipe[i])
      assert.ok(net>=0 && (made?skipped<made:skipped===0))
      checked++
    }
  }
  assert.ok(edges.every(e=>e.failed>0))
}
const flat=x=>horizons.flatMap(h=>[pass(x,h),x.rows.filter(y=>y.weeks===h).length])
assert.deepEqual(flat(a),[54,54,54,54])
assert.deepEqual(flat(b),[35,54,35,54])
const [, ,lower,upper,weak,strong]=a.edges
assert.ok((lower.price-fee)*a.d.orders<Math.min(...m.recipe))
assert.ok(upper.floor<upper.price/a.d.pack && upper.floor>a.d.prices[2]/a.d.pack)
assert.ok(weak.why.includes('profil') && strong.peak>limit.manfaatBersihPerBiaya)
const unit=frozen.survey.filter(x=>x.pack===1)
const zeroFee=Math.floor(Math.min(...frozen.meta.recipe)/frozen.meta.capacity)+1
const best=Math.max(...unit.map(x=>x.maxLow))
assert.ok(best<zeroFee)
assert.ok(frozen.survey.every(x=>x.pack===a.d.pack || x.maxLow<x.minLow))
const central=a.central.find(c=>c.weeks===horizons[0]&&c.spread>0)
const [few,all]=s.minat.slice(0,2).map(v=>central.cases.find(z=>z.interest===v&&z.known===3))
const fmt=(n,d=0)=>n.toFixed(d).replace('.',',')
const pct=(n,d=0)=>fmt(n*100,d)+'%'
const chance=n=>pct(n/1000,1)
const table=x=>[x.d.orders*x.d.pack,...flat(x),pct(max(x,'full'),2),pct(max(x,'net'),2)]
const numbers=[a.d.pack,a.d.prices[1],chance(a.d.bonuses[1]),pct(a.d.save/1000),
  p.skala,fee,m.count,...a.d.prices,...a.d.bonuses.map(chance),m.stamp,pct(values.at(-1)[0]-1),
  ...horizons,...table(a),...table(b),...b.d.prices,chance(b.d.bonuses[0]),chance(b.d.bonuses[2]),chance(b.d.save),
  pct(limit.biayaTambahan),pct(limit.manfaatBersihPerBiaya),lower.price,upper.price,
  chance(weak.bonus),weak.price,strong.price,chance(strong.bonus),pct(strong.peak,2),a.d.orders,
  all.people,all.sales,central.weeks,all.active,all.batches,fmt(all.lost,2),few.people,
  best,zeroFee,frozen.meta.capacity,7].map(String)
assert.deepEqual(read('HASIL.md').match(/\d+(?:,\d+)?%?/g),numbers)
console.log('Arsip cocok.',results.reduce((n,x)=>n+x.rows.length,0),'kombinasi,',checked,
  'pasar-skenario pusat,',numbers.length,'angka laporan. Lolos per durasi:',pass(a,5),'dan',pass(b,5))
