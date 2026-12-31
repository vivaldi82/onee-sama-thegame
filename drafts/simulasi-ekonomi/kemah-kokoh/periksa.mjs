import assert from 'node:assert/strict'
import {train,validate,read} from './uji.mjs'
import p from './parameter.json' with {type:'json'}
import old from '../kemah/parameter.json' with {type:'json'}
import {chances} from '../kemah/model.mjs'
import {sum} from '../boss/peluang.mjs'

const frozen=JSON.parse(read('beku.json'))
const r=JSON.parse(read('hasil-uji.json'))
assert.deepEqual(train(),frozen)
assert.deepEqual(validate(frozen),r)
const {rows,selected,central,short,edges,meta}=r
const {d,prices,bonuses,bonus}=selected
const b=old.batas
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+' != '+y)
assert.equal(new Set(rows.map(x=>[x.price,x.bonus,x.scale,x.spread].join('/'))).size,54)
assert.equal(frozen.blocks[0].score,54)
assert.equal(meta.count,40)
assert.equal(r.deliberate,0)
assert.deepEqual(r.cheap,['7/7/7/7/6/6'])
assert.equal(d.stamp,true)
assert.equal(d.board,true)
assert.equal(d.pack,p.pekan)
assert.equal(p.nilaiRelatif[0]+p.nilaiRelatif.at(-1),2)
for(const row of rows){
  const {price,bonus,spread,scale}=row
  assert.ok(prices.includes(price)&&bonuses.includes(bonus))
  const value=p.nilaiCap*scale
  const first=0.76*bonus/100*value*(1-spread)+0.24*d.l*meta.saved
  near(first,row.first[1])
  assert.ok(first>price/d.pack)
  const maxGain=0.95*bonus/100*value*(1+spread)+0.05*d.l*meta.saved-price/d.pack
  near(row.net,maxGain/meta.cost[0])
  near(row.gross,0.6*d.l/2)
  assert.ok(row.rare===0 && row.net<=b.manfaatBersihPerBiaya && row.gross<=b.susutKotor)
  assert.ok(row.cash<=b.biayaTambahan && row.upfront>b.biayaTambahan)
  assert.ok(row.sold.every(n=>n>0) && row.minProfit>0 && row.worstLow===0 && row.minSupply>=0)
  assert.deepEqual(row.fail,[])
  assert.equal(r.survey.find(x=>x.price===price&&x.bonus===bonus).pass,6)
}
assert.ok(meta.saved*d.l<prices[0]/d.pack)
for(const c of central) for(const x of c.cases){
  assert.equal(x.lots.length,meta.count)
  assert.equal(x.sales,sum(x.byProfile))
  assert.equal(x.sales,sum(x.lots.map(l=>l[0])))
  assert.ok(x.sales<=x.orders && x.sales<=x.people)
  assert.equal(x.stock,0)
  assert.equal(x.used+x.unused,x.sales*d.pack)
  near(x.extra/d.w+2*x.lost/d.l,x.used)
  near(x.lost,sum(x.lots.map(l=>l[4])))
  near(x.profit,sum(x.lots.map(l=>l[3])))
  assert.equal(x.batches,sum(x.lots.map(l=>l[1])))
  for(const [sales,count,cost,profit,lost] of x.lots){
    near(profit,sales*(d.price-old.potongan)-count*cost)
    assert.equal(sales*d.pack,count*d.yield)
    assert.ok(lost<=count && lost<=sales*d.pack*b.susutKotor && profit>=0)
    assert.ok((edges[0].price-old.potongan)*d.yield/d.pack<cost)
  }
}
const [low,high,weak,strong]=edges
assert.ok(low.tests.every(x=>x.fail.includes('pasar')))
assert.ok(high.tests[0].fail.includes('profil') && weak.tests[1].fail.includes('profil'))
const extreme=strong.tests.at(-1)
assert.ok(extreme.fail.includes('manfaat'))
near(extreme.net,(chances(0,3).at(-1)*strong.bonus/100*p.nilaiCap*extreme.scale*(1+extreme.spread)
  +0.05*d.l*meta.saved-strong.price/d.pack)/meta.cost[0])
const all=central[1].cases[5], few=central[1].cases[2]
assert.equal(short[0].sample.sales,0)
assert.equal(short[1].sample.unused,(p.pekan-p.pendek)*all.sales)
assert.ok(short[1].sample.buyerNet<0)
const format=(x,n=0)=>x.toLocaleString('id-ID',{minimumFractionDigits:n,maximumFractionDigits:n})
const percent=(x,n=0)=>format(100*x,n)+'%'
const numbers=[d.pack,d.price,d.yield,d.yield/d.pack,percent(d.w),percent(d.l),meta.count,...prices,
  ...bonuses.map(x=>format(x,Number(!Number.isInteger(x)))+'%'),p.pekan,p.nilaiCap,percent(1-p.nilaiRelatif[0]),
  p.pekan,rows.filter(x=>!x.fail.length).length,rows.length,rows.filter(x=>!x.fail.length&&x.upfront<=b.biayaTambahan).length,
  rows.length,p.pendek,rows.filter(x=>!x.shortFail.length).length,rows.length,
  percent(Math.max(...rows.map(x=>x.upfront)),2),percent(b.biayaTambahan),all.people,all.sales,
  short[0].plan,p.pendek,format(short[1].sample.unused),low.price,high.price,weak.bonus+'%',weak.price,
  strong.price,strong.bonus+'%',percent(extreme.net,2),percent(b.manfaatBersihPerBiaya),
  format(all.lost,2),all.batches,few.people,format(few.profit,2),few.lots.filter(l=>l[0]===0).length].map(String)
assert.deepEqual(read('HASIL.md').match(/\d+(?:\.\d{3})*(?:,\d+)?%?/g),numbers)
console.log('Arsip cocok.',rows.length,'kombinasi,',central.length*central[0].cases.length*meta.count,
  'pasar-skenario pusat,',numbers.length,'angka laporan. Hasil bersyarat, pembayaran di muka gagal.')
