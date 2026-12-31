import assert from 'node:assert/strict'
import p from './parameter.json' with {type:'json'}
import old from '../kemah/parameter.json' with {type:'json'}
import boss from '../boss/parameter.json' with {type:'json'}
import {chances} from '../kemah/model.mjs'
import {range,sizes,sum} from '../boss/peluang.mjs'
import {random} from '../builder-inti/model.mjs'

const profiles=range(3)
const eps=1e-10
export const design=(price,bonus)=>({
  price, w:bonus/100, l:p.peluangSelamat, stamp:true, board:true, pack:p.paket, yield:p.hasilResep
})
const priceOfReward=(d,scale)=>scale*(d.stamp?p.nilaiCap:old.nilaiLangka)
const benefit=(data,d,win,value)=>win*d.w*value+(1-win)*d.l*data.saved

// Jumlah kemenangan harapan dalam sisa pemakaian. Menang mengulang seri dari nol.
const forecasts=new Map()
function expected(i,known,k,left){
  const key=[i,known,k,left].join('/')
  if(!forecasts.has(key)){
    const q=chances(i,known), win=q[k]
    const next=Math.min(k+1,q.length-1)
    forecasts.set(key,left===1?win:win*(1+expected(i,known,0,left-1))+
      (1-win)*expected(i,known,next,left-1))
  }
  return forecasts.get(key)
}

function willing(data,d,i,known,k,left,value){
  const first=benefit(data,d,chances(i,known)[k],value)
  const total=left*benefit(data,d,expected(i,known,k,left)/left,value)
  return first>d.price/d.pack+eps && total>d.price+eps
}

export function bounds(data,d,scale,spread,horizon=p.pekan){
  const value=priceOfReward(d,scale)
  const floor=value*(1-spread), ceiling=value*(1+spread)
  let gross=0,net=0,cash=0
  const unit=d.price/d.pack
  for(const n of sizes) for(const known of old.bocor) for(const i of profiles){
    for(const win of chances(i,known,n)){
      const gain=benefit(data,d,win,ceiling)-unit
      if(gain<=eps && d.pack===1) continue
      // Setelah membeli paket, pemain tetap dapat menghabiskannya pada keadaan kurang menguntungkan.
      net=Math.max(net,gain/data.cost[i])
      gross=Math.max(gross,(1-win)*d.l/2)
      cash=Math.max(cash,(unit-(1-win)*d.l*data.saved)/data.cost[i])
    }
  }
  const first=profiles.map(i=>benefit(data,d,chances(i,3)[0],floor))
  const demand=profiles.slice(1).every(i=>willing(data,d,i,3,0,Math.min(horizon,d.pack),floor))
  const rare=d.stamp?0:d.w/old.hasilDasar
  return {gross,net,cash,rare,first,demand}
}

export function population(data,seed,interest,known){
  const rng=random(seed), taste=random(seed+1)
  let people=0
  const markets=data.rows.map(r=>{
    const group=r.wallets.map(cash=>({cash,key:rng()})).sort((a,b)=>a.key-b.key)
      .slice(0,Math.round(r.wallets.length*interest))
    for(const a of group) {
      a.i=people++%3
      a.taste=2*taste()-1
      a.k=0
    }
    const weeks=range(p.pekan).map(()=>group.map((a,id)=>{
      const q=chances(a.i,known),k=a.k,key=rng(),win=q[k]
      a.k=rng()<win?0:Math.min(k+1,q.length-1)
      return {id,key,k,win}
    }).sort((a,b)=>a.key-b.key))
    return {r,group,weeks}
  })
  return {people,markets,interest,known}
}

function gcd(a,b){return b?gcd(b,a%b):a}

export function trade(data,d,pop,scale,spread,horizon=p.pekan,plan=horizon,detail=false){
  const {known,interest,people}=pop
  const reward=priceOfReward(d,scale)
  const margin=d.price-old.potongan
  const perOrder=d.yield/gcd(d.yield,d.pack)
  let orders=0,sales=0,batches=0,profit=0,lossMarkets=0,worst=0,lost=0,extra=0
  let used=0,cash=0,upfront=0,minSupply=Infinity,buyerNet=0
  const lots=[],byProfile=[0,0,0]
  for(const {r,group,weeks} of pop.markets){
    const players=group.map(a=>({...a,value:reward*(1+spread*a.taste),stock:0}))
    let local=0,skipped=0
    for(let t=0;t<horizon;t++){
      const queue=weeks[t]
      const waiting=queue.filter(({id,k})=>{
        const a=players[id]
        return !a.stock && a.cash>=d.price+boss.cadangan &&
          willing(data,d,a.i,known,k,Math.min(d.pack,plan-t),a.value)
      })
      orders+=waiting.length
      const free=Math.floor(r.batches*d.yield/d.pack)-local
      let take=Math.min(free,waiting.length)
      if(margin*d.yield<=r.recipe*d.pack) take=0
      if(d.board) take-=take%perOrder
      for(let j=0;j<take;j++){
        const a=players[waiting[j].id]
        local++
        byProfile[a.i]++
        a.cash-=d.price
        a.stock=d.pack
        buyerNet-=d.price
        upfront=Math.max(upfront,(d.price-(1-waiting[j].win)*d.l*data.saved)/data.cost[a.i])
        const charged=d.price/Math.min(d.pack,horizon-t)
        const upper=d.pack===1?waiting[j].win:Math.max(...chances(a.i,known))
        cash=Math.max(cash,(charged-(1-upper)*d.l*data.saved)/data.cost[a.i])
      }
      for(const {id,win} of queue){
        const a=players[id]
        if(!a.stock) continue
        used++
        a.stock--
        skipped+=(1-win)*d.l/2
        extra+=win*d.w
        buyerNet+=benefit(data,d,win,a.value)
      }
    }
    const made=Math.ceil(local*d.pack/d.yield)
    const net=local*margin-made*r.recipe
    assert.ok(made<=r.batches)
    if(d.board) assert.equal(made*d.yield,local*d.pack)
    sales+=local
    profit+=net
    lossMarkets+=Number(net<0)
    worst=Math.min(worst,net)
    batches+=made
    lost+=skipped
    minSupply=Math.min(minSupply,made-skipped)
    if(detail) lots.push([local,made,r.recipe,net,skipped])
  }
  assert.equal(sum(byProfile),sales)
  return {interest,known,people,orders,sales,byProfile,used,batches,stock:batches*d.yield-sales*d.pack,
    unused:sales*d.pack-used,profit,lossMarkets,worst,lost,minSupply,extra,buyerNet,cash,upfront,...(detail?{lots}:{})}
}

export function assess(data,d,pops,scale,spread,horizon=p.pekan,plan=horizon,detail=false){
  const guard=bounds(data,d,scale,spread,plan)
  const cases=pops.map(pop=>trade(data,d,pop,scale,spread,horizon,plan,detail))
  const medium=cases.filter(x=>x.interest===old.minat[1])
  const low=cases.filter(x=>x.interest===old.minat[0])
  const fail=[]
  const b=old.batas
  const cash=Math.max(guard.cash,...cases.map(x=>x.cash))
  if(guard.rare>b.hasil+eps) fail.push('langka')
  if(guard.net>b.manfaatBersihPerBiaya+eps) fail.push('manfaat')
  if(cash>b.biayaTambahan+eps) fail.push('biaya')
  if(guard.gross>b.susutKotor+eps) fail.push('bekal')
  if(cases.some(x=>x.minSupply < -b.susutBersih-eps)) fail.push('pemasok')
  if(!guard.demand) fail.push('profil')
  if(medium.some(x=>!x.sales || x.profit<=0)) fail.push('pasar')
  if(low.some(x=>x.lossMarkets)) fail.push('rugi')
  const upfront=Math.max(...cases.map(x=>x.upfront))
  return {scale,spread,fail,...guard,cash,upfront,sold:medium.map(x=>x.sales),minProfit:Math.min(...medium.map(x=>x.profit)),
    worstLow:Math.min(...low.map(x=>x.worst)),minSupply:Math.min(...cases.map(x=>x.minSupply)),
    ...(detail?{cases}:{})}
}
