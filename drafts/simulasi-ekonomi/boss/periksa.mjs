import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {training} from './beku.mjs'
import {run} from './uji.mjs'
import {sizes,solo,chance,vote,sum} from './peluang.mjs'
import p from './parameter.json' with {type:'json'}

const read=name=>readFileSync(new URL(name,import.meta.url),'utf8')
const frozen=JSON.parse(read('beku.json'))
const raw=JSON.parse(read('hasil-uji.json'))
assert.deepEqual(training(),frozen)
assert.deepEqual(run(false),raw)
const {tuning,exact,trade,mc}=raw
const {main,sensitivity,markets,costs}=trade
const [rare,usual,often]=main
const c=costs[0]
const bonus=tuning.rows.find(r=>r.step===frozen.step)
assert.equal(new Set([p.penalaan,p.penalaan+1,mc.seed,raw.marketSeed]).size,4)
assert.equal(new Set(markets.map(r=>r.seed)).size,10)
assert.ok(markets.every(r=>![17,43].includes(r.seed)))
assert.ok(mc.checks.every(r=>Math.abs(r.observed-r.target)<=r.limit))
assert.equal(tuning.step,5)
assert.equal(frozen.id,'B1')
assert.ok(bonus.groups[0].loss[4]<=p.batasLimaKalah)
assert.equal(chance([30],3,true,[20],5),.95)
assert.equal(chance([0,30],1,false,[2,0],5),.61)
assert.equal(vote([1,1],[0,0]).blank,1)
assert.equal(vote([1,0],[1,1]).hit,.5)
assert.equal(vote([1,0],[1,1],'ketua').hit,1)
assert.equal(vote([1,0],[0,1],'ketua').hit,0)
for(const [i,target] of [.4,.7,.9].entries()){
  assert.ok(Math.abs(exact.first[i]-target)<1e-12)
  for(let k=0;k<16;k++){
    const win=solo(i,tuning.step)
    assert.ok(win(k+1)>=win(k)-1e-12 && win(k+1)<1)
  }
}
for(const {groups,cheapFirst} of costs){
  assert.ok(groups[1].first<groups[0].first && groups[1].cash>groups[0].cash)
  assert.ok(cheapFirst.every(r=>r.cheapest>r.direct && r.guaranteedLoss>r.direct))
}
for(const row of [...main,...sensitivity]){
  assert.equal(row.events,row.fights*rare.events)
  assert.equal(row.units,sum(row.markets))
  assert.ok(row.units<=row.potential && row.units<=row.made && row.made<=row.capacity)
  assert.equal(row.gross-row.revenue,row.price*row.units)
  assert.equal(row.withCamp-row.base,row.units)
  const net=sum(row.markets.map((u,i)=>{
    const batches=Math.ceil(u/p.hasilResep)
    assert.ok(batches<=markets[i].batches)
    return u*(row.price-1)-markets[i].recipe*batches
  }))
  assert.ok(Math.abs(net-row.net)<1e-8)
}
assert.ok(main.every(r=>r.byGroup[0]===r.units))
assert.equal(sensitivity[0].units,0)
assert.equal(sensitivity[3].units,0)
assert.ok(rare.net<0 && usual.net>0 && often.units===often.capacity)

const num=(x,d=2)=>x.toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d})
const pct=(x,d=0)=>num(100*x,d)+'%'
const party=(n,label)=>exact.party.find(r=>r.n===n&&r.label===label).win
const profile=i=>[pct(exact.first[i]),...[c.groups[i].count,c.groups[i].first,c.groups[i].cash].map(x=>num(x))]
const group=sizes.slice(1)
const [seconds,response]=p.waktuDetikDanRespons[1]
const numeric=[
  ...profile(0),pct(p.akurasi[1]),...profile(1),...profile(2),
  ...p.pengaliHarga,...p.umur,p.dasar+'%',...p.mutu,p.tepat,tuning.step,p.anggotaEkstra,p.maksimum+'%',
  ...exact.camp.map((v,i)=>num(v*100,i===2?0:2)),
  pct(exact.variance[0].share),pct(exact.variance[1].share,1),pct(exact.variance[3].share,1),
  ...exact.leaked[3].byQuality.map(x=>pct(x)),
  pct(tuning.rows[0].groups[0].loss[4],2),pct(bonus.groups[0].loss[4],2),num(c.cheapFirst[0].miss),
  pct(party(1,'baik')),...group,...group.map(n=>pct(party(n,'baik'),n===2?0:2)),
  pct(party(group.at(-1),'mutu rendah'),2),pct(party(group.at(-1),'anggota lemah'),2),
  seconds,pct(response),pct(party(2,seconds+' detik'),2),
  markets.length,'050',rare.events,p.kemah,num(rare.base,0),
  ...main.flatMap(r=>[r.fights,num(r.units,0),num(r.withCamp,0),(r.net<0?'−':'+')+num(Math.abs(r.net))]),
  sensitivity[2].units,sensitivity[0].price,p.hasilResep
].map(String)
const report=read('HASIL.md').split('## Tiga usulan')[0]
assert.deepEqual(report.match(/[−+]?\d[\d.]*(?:,\d+)?%?/g),numeric)
console.log('B1 cocok. Penalaan dan validasi identik dengan arsip.',mc.checks.length,'uji acak,',
  exact.comparisons,'perbandingan peluang,',markets.length,'pasar,',numeric.length,'angka laporan.')
