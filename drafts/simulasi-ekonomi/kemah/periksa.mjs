import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {train,validate} from './uji.mjs'
import {chances,terms} from './model.mjs'
import {sum} from '../boss/peluang.mjs'
import p from './parameter.json' with {type:'json'}
import b from '../boss/parameter.json' with {type:'json'}

const read=f=>readFileSync(new URL(f,import.meta.url),'utf8')
const frozen=JSON.parse(read('beku.json'))
const r=JSON.parse(read('hasil-uji.json'))
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8, a+' != '+b)
assert.deepEqual(train(),frozen)
const replay=validate(frozen)
for(const row of replay.party){
  if(Object.is(row.individualNet,-0)) row.individualNet=0
  if(Object.is(row.payerNet,-0)) row.payerNet=0
}
assert.deepEqual(replay,r)
assert.equal(frozen.grid.filter(x=>!x.fail.length).length,1)
assert.deepEqual(r.verdict.fail,[])
assert.equal(r.mc.count,198)
assert.equal(r.markets,40)
assert.equal(r.d.kind,'langka')
const {d}=r
for(const s of r.limits.solo){
  const wins=chances(s.i,s.known)
  let mass=1,cost=0,extra=0
  for(let k=0;k<100;k++){
    const win=wins[Math.min(k,wins.length-1)]
    const saved=(1-win)*d.l*(r.prices[1]+r.prices[2])/2
    const buy=win*d.w*d.value+saved>d.price+1e-10
    cost+=mass*(r.cost[s.i]+(buy?d.price-saved:0))
    if(buy) extra+=mass*win*d.w
    mass*=1-win
  }
  near(cost,s.withCamp)
  near(extra,s.extra)
  near(s.no,s.tries*r.cost[s.i])
  assert.ok(s.withCamp<=s.no*(1+p.batas.biayaTambahan))
  assert.ok(s.extra<=p.batas.hasil*p.hasilDasar+1e-10)
}
assert.ok(!terms(r,{...d,price:d.w*d.value},1).buy)
for(const x of r.cases){
  assert.equal(x.lots.length,r.markets)
  assert.equal(x.fights,x.people*sum(p.lagaPerPekan))
  assert.equal(x.units,sum(x.sold))
  assert.equal(x.units,sum(x.lots.map(l=>l[0])))
  assert.ok(x.units<=x.orders && x.made<=x.capacity && x.left===x.made-x.units)
  near(x.rare/d.w+x.saved/d.l,x.units)
  assert.equal(x.ordinary,0)
  const batches=sum(x.lots.map(l=>l[1]))
  assert.equal(batches*b.hasilResep,x.made)
  assert.deepEqual(x.added,[0,batches,batches,0])
  assert.deepEqual(x.lost,[0,x.saved/2,x.saved/2,0])
  near(x.profit,x.units*(d.price-p.potongan)-sum(x.lots.map(l=>l[1]*l[2])))
  near(x.saved/2,sum(x.lots.map(l=>l[4])))
  for(const [units,count,recipe,profit,lost] of x.lots){
    assert.equal(count,Math.ceil(units/b.hasilResep))
    near(profit,units*(d.price-p.potongan)-count*recipe)
    assert.ok(lost<=count && lost<=units*p.batas.susutKotor)
  }
}
for(const row of r.party){
  near(row.individualNet,row.payerNet)
  assert.equal(row.individualSales,row.n*row.sharedSales)
  near(row.sharedMean*row.n,row.payerNet+(row.n-1)*row.freeRider)
}
for(const test of r.cheap){
  assert.ok(test.min>test.good && (test.always===null || test.always>test.good))
}
for(const a of r.adaptive){
  assert.ok(a.policy.every(x=>x.mode==='baca' && (x.lossGap===null || x.lossGap>0)))
  assert.ok(a.policy[0].cheapGap>0)
  const baseline=r.adaptive.find(x=>x.known===a.known&&!x.withCamp)
  assert.equal(a.policy.findIndex(x=>x.i===0),baseline.policy.findIndex(x=>x.i===0))
}
const main=r.cases.filter(x=>x.interest===p.minat[1])
const all=main.at(-1),low=r.cases[0]
const party=r.party.find(x=>x.known===3 && x.i===1 && x.n===5)
const good=r.limits.solo.find(x=>x.known===3 && x.i===1)
const cheap=r.adaptive.find(x=>x.withCamp&&x.known===3).policy.findIndex(x=>x.i===0)
const [ordinary,higher,lower]=r.stress
for(const x of [ordinary,higher,lower]) assert.ok(x.results.every(y=>!y.units&&!y.rare))
const num=(x,n=2)=>x.toLocaleString('id-ID',{minimumFractionDigits:n,maximumFractionDigits:n})
const int=x=>num(x,0)
const pct=x=>int(100*x)+'%'
const numbers=[
  all.people,r.markets,p.lagaPerPekan.length,int(all.units),d.price,higher.test.price,
  pct(d.w),pct(d.l),party.individualSales,num(party.individualNet),num(party.sharedMean),
  ...main.flatMap(x=>[x.known,...x.sold.map(int),int(x.units)]),
  pct(good.win),num(good.firstPlain),num(good.firstCamp),num(good.no),num(good.withCamp),
  d.value,lower.test.value,ordinary.test.value,num(all.rare),num(all.lost[1]),all.added[1],
  low.people,num(-low.profit),low.left,all.people,num(all.profit),cheap
].map(String)
assert.deepEqual(read('HASIL.md').match(/[-−+]?\d+(?:\.\d{3})*(?:,\d+)?%?/g),numbers)
console.log('Arsip cocok.',frozen.grid.length,'kombinasi,',r.mc.count,'uji acak validasi,',
  r.cases.length*r.markets,'pasar-skenario,',numbers.length,'angka laporan.')
