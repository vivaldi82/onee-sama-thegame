import assert from 'node:assert/strict'
import p from './parameter.json' with {type:'json'}
import t from '../kemah-kokoh/parameter.json' with {type:'json'}
import s from '../kemah/parameter.json' with {type:'json'}
import boss from '../boss/parameter.json' with {type:'json'}
import {inputs,chances,adaptive} from '../kemah/model.mjs'
import {bounds,assess,population} from '../kemah-kokoh/model.mjs'

const f=p.skala, b=s.batas
export const fee=s.potongan*f
export const horizons=[t.pendek,t.pekan]
const step=tick=>Math.ceil(tick/10)
export const triple=(x,d)=>[x-d,x,x+d]
export const values=t.nilaiRelatif.flatMap(v=>t.sebaran.map(a=>[v,a]))
const maxLoss=l=>(1-chances(0,0)[0])*l/2000

export function setup(train){
  const seed=train?p.latih:p.validasi
  const data=inputs(train)
  const pops=s.minat.flatMap(m=>s.bocor.map(k=>population(data,seed,m,k)))
  const meta={seeds:[seed,seed+1],markets:[...new Set(data.rows.map(r=>r.seed))],
    count:data.rows.length,cost:data.cost.map(c=>c*f),saved:data.saved*f,
    recipe:data.rows.map(r=>r.recipe*f),reserve:boss.cadangan*f,wage:boss.upah*f,
    stamp:t.nilaiCap*f,fee,capacity:Math.max(...pops.find(x=>x.interest===s.minat[1]).markets.map(m=>m.group.length))}
  return {data,pops,meta}
}

// Harga kisi bulat dalam satuan baru. Model TASK-054 menghitung semua arus uang dalam satuan lama.
function design({pack,orders,save},price,bonus){
  return {pack,yield:pack*orders,price:price/f,w:bonus/1000,l:save/1000,stamp:true,board:true}
}
export function screen({data,meta},pack,save){
  const maxOrders=Math.min(meta.capacity,Math.ceil(1/(maxLoss(save)*pack)-1e-9)-1)
  const recipe=Math.min(...meta.recipe)
  const minLow=fee+Math.floor(recipe/maxOrders)+1
  const cap=p.capPerSeribu
  const candidates=[]
  let maxLow=0
  for(let bonus=cap.awal;bonus<=cap.akhir;bonus+=cap.jarakTengah){
    const bonuses=triple(bonus,cap.langkah)
    const d={pack,orders:1,save}
    const peak=bounds(data,design(d,0,bonuses[2]),t.nilaiRelatif.at(-1),t.sebaran.at(-1))
    const floor=bounds(data,design(d,0,bonuses[0]),t.nilaiRelatif[0],t.sebaran.at(-1))
    for(let price=p.hargaTengah[0];price<=p.hargaTengah[1];price++){
      const prices=triple(price,step(price))
      const [lo,,hi]=prices
      if(hi>b.biayaTambahan*meta.cost[0] || hi>=floor.first[1]*pack*f) break
      if(peak.net-lo/(pack*meta.cost[0])>b.manfaatBersihPerBiaya+1e-10) continue
      if(!bounds(data,design(d,hi,bonuses[0]),t.nilaiRelatif[0],t.sebaran.at(-1),t.pendek).demand) continue
      maxLow=Math.max(maxLow,lo)
      if(lo<minLow) continue
      for(let orders=1;orders<=maxOrders;orders++){
        if(orders*(lo-fee)<=recipe) continue
        candidates.push({pack,orders,save,prices,bonuses})
      }
    }
  }
  return {pack,save,maxOrders,minLow,maxLow,candidates}
}

export function test({data,pops,meta},block,price,bonus,scale,spread,weeks,detail=false){
  const d=design(block,price,bonus)
  assert.ok(Number.isInteger(price)&&price>fee && d.yield*maxLoss(block.save)<1)
  const x=assess(data,d,pops,scale,spread,weeks,weeks,detail)
  const full=price/Math.min(...meta.cost)
  if(full>b.biayaTambahan) x.fail.push('pembayaran')
  if(d.price/d.pack<=d.l*data.saved) x.fail.push('kalah')
  const result={weeks,price,bonus,scale,spread,fail:x.fail,full,afterSaving:x.upfront,net:x.net,gross:x.gross,
    first:x.first[1]*f,profit:x.minProfit*f,low:x.worstLow*f,minSupply:x.minSupply,sold:x.sold}
  if(detail){
    result.cases=x.cases.map(c=>({
      interest:c.interest,known:c.known,people:c.people,sales:c.sales,byProfile:c.byProfile,
      used:c.used,unused:c.unused,batches:c.batches,profit:c.profit*f,lost:c.lost,extra:c.extra,
      active:c.lots.filter(l=>l[0]>0).length,
      lots:c.lots.map(([sold,made,,net,lost])=>[sold,made,net*f,lost])
    }))
  }
  return result
}

export function policies({data},block){
  const cheap=new Set()
  let deliberate=0
  for(const price of block.prices) for(const bonus of block.bonuses)
    for(const [v,a] of values) for(const m of new Set([1-a,1+a])){
      const d=design(block,price,bonus)
      const r=adaptive(data,{...d,price:d.price/d.pack,value:v*m*t.nilaiCap})
      cheap.add(r.map(x=>x.policy.findIndex(y=>y.i===0)).join('/'))
      if(r.some(x=>x.policy.some(y=>y.mode!=='baca'))) deliberate++
    }
  return {cheap:[...cheap],deliberate}
}
