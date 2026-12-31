import assert from 'node:assert/strict'
import p from './parameter.json' with {type:'json'}
import b from '../boss/parameter.json' with {type:'json'}
import B1 from '../boss/beku.json' with {type:'json'}
import {markets} from '../boss/pasar.mjs'
import {range, sum, vote, rounds, odds, sizes} from '../boss/peluang.mjs'
import {random} from '../builder-inti/model.mjs'

const cap=Math.ceil((b.maksimum-b.dasar)/B1.step)
const profiles=range(3)
const repeat=(n,x)=>Array(n).fill(x)
const plans=new Map()
export function chances(i,known,n=1,accuracy=b.akurasi[i]) {
  const key=[i,known,n,accuracy].join('/')
  if(!plans.has(key)){
    const {hit}=vote(repeat(n,accuracy),repeat(n,1))
    const states=rounds(hit,0,known)
    plans.set(key,range(cap+1).map(k=>odds(repeat(n,b.mutu[i]),states,false,repeat(n,k),B1.step)))
  }
  return plans.get(key)
}

export function inputs(train){
  const rows=markets(train)
  const prices=range(5).map(i=>sum(rows.map(r=>r.lintas[i].total))/sum(rows.map(r=>r.lintas[i].volume)))
  const cost=profiles.map(i=>sum(prices.slice(0,3))+sum(prices.slice(3))*b.pengaliHarga[i]/b.umur[i])
  return {rows,prices,cost,saved:(prices[1]+prices[2])/2}
}

export function terms(data,d,win) {
  const extra=win*d.w
  const saved=(1-win)*d.l
  const value=extra*d.value+saved*data.saved
  return {extra,saved,value,buy:value>d.price+1e-10}
}

function until(data,d,i,known) {
  const wins=chances(i,known)
  let no=0,withCamp=0,extra=0,spent=0,tries=0
  for(let k=cap;k>=0;k--){
    const win=wins[k], loss=1-win
    const t=terms(data,d,win)
    const tail=k===cap?win:1
    no=(data.cost[i]+loss*no)/tail
    withCamp=(data.cost[i]+(t.buy?d.price-t.saved*data.saved:0)+loss*withCamp)/tail
    extra=((t.buy?t.extra:0)+loss*extra)/tail
    spent=(Number(t.buy)*d.price+loss*spent)/tail
    tries=(1+loss*tries)/tail
  }
  const win=wins[0],t=terms(data,d,win)
  return {known,i,win,tries,no,withCamp,spent,extra,firstValue:t.value,buy:t.buy,
    firstPlain:win*p.hasilDasar,firstCamp:win*p.hasilDasar+t.extra,firstSaved:t.saved,
    firstNet:t.value-d.price}
}

export function safeguards(data,d) {
  const solo=p.bocor.flatMap(k=>profiles.map(i=>until(data,d,i,k)))
  let gross=0,net=0,cash=0
  for(const n of sizes) for(const known of p.bocor) for(const i of profiles){
    for(const win of chances(i,known,n)){
      const t=terms(data,d,win)
      if(!t.buy) continue
      gross=Math.max(gross,t.saved/2)
      net=Math.max(net,(t.value-d.price)/data.cost[i])
      cash=Math.max(cash,(d.price-t.saved*data.saved)/data.cost[i])
    }
  }
  const limits=p.batas
  const fail=[]
  if(d.w/p.hasilDasar>limits.hasil) fail.push('hasil')
  if(net>limits.manfaatBersihPerBiaya || cash>limits.biayaTambahan) fail.push('biaya')
  if(gross>limits.susutKotor) fail.push('bekal')
  if(!solo.filter(x=>x.known===3 && x.i>0).every(x=>x.buy)) fail.push('peminat')
  return {solo,gross,net,cash,fail}
}

export function trade(data,d,seed,known,interest,weekly=p.lagaPerPekan,priceOnly=false){
  const rng=random(seed)
  let people=0,orders=0,poor=0,units=0,made=0,capacity=0,profit=0,lossMarkets=0
  let wins=0,rare=0,ordinary=0,saved=0,worstDrop=0
  const sold=[0,0,0],participants=[0,0,0],lost=[0,0,0,0],added=[0,0,0,0]
  const lots=[]
  for(const r of data.rows){
    const group=r.wallets.map(cash=>({cash,key:rng(),k:0})).sort((a,b)=>a.key-b.key)
      .slice(0,Math.round(r.wallets.length*interest))
    for(const a of group){
      a.i=people++%3
      participants[a.i]++
    }
    let local=0,skipped=0
    const limit=r.batches*b.hasilResep
    capacity+=limit
    for(const energy of weekly) for(let turn=0;turn<energy;turn++){
      const queue=group.map(a=>({a,key:rng(),draw:rng()})).sort((a,b)=>a.key-b.key)
      for(const {a,draw} of queue){
        const win=chances(a.i,known)[Math.min(a.k,cap)]
        const t=terms(data,d,win)
        const won=draw<win
        a.k=won?0:a.k+1
        wins+=Number(won)
        if(!t.buy) continue
        if(a.cash<d.price+b.cadangan){poor++; continue}
        orders++
        if(local>=limit || (d.price-p.potongan)*b.hasilResep<=r.recipe) continue
        assert.ok(t.value>d.price)
        local++
        sold[a.i]++
        a.cash-=d.price
        skipped+=t.saved/2
        if(d.kind==='langka') rare+=t.extra
        else ordinary+=t.extra
      }
    }
    const batches=Math.ceil(local/b.hasilResep)
    const net=local*(d.price-p.potongan)-r.recipe*batches
    units+=local
    made+=batches*b.hasilResep
    profit+=net
    lossMarkets+=Number(net<0)
    saved+=2*skipped
    for(const idx of [1,2]){
      lost[idx]+=skipped
      added[idx]+=batches
    }
    if(local) worstDrop=Math.max(worstDrop,(skipped-batches)/local)
    if(!priceOnly) lots.push([local,batches,r.recipe,net,skipped])
  }
  assert.equal(sum(sold),units)
  const fights=people*sum(weekly)
  return {known,interest,weekly,people,participants,fights,orders,poor,units,sold,made,left:made-units,
    capacity,profit,lossMarkets,wins,rare,ordinary,saved,lost,added,worstDrop,lots}
}

export function design(w,l,kind='langka',price=b.kemah,value=kind==='langka'?p.nilaiLangka:p.nilaiBiasa) {
  return {w,l,kind,price,value}
}

export function assess(data,d,seed){
  const {gross,net,cash,fail}=safeguards(data,d)
  const cases=p.bocor.map(k=>trade(data,d,seed,k,p.minat[1],p.lagaPerPekan,true))
  if(cases.some(x=>!x.units || x.profit<=0)) fail.push('penjualan atau laba')
  if(cases.some(x=>x.worstDrop>p.batas.susutBersih)) fail.push('pemasok')
  return {d,gross,net,cash,sold:cases.map(x=>x.units),profit:cases.map(x=>x.profit),fail}
}

export function parties(data,d){
  const records=[]
  for(const n of sizes.slice(1)) for(const known of p.bocor) for(const i of profiles){
    const win=chances(i,known,n)[0]
    const t=terms(data,d,win)
    const count=Number(t.buy)
    records.push({n,known,i,win,value:t.value,sharedSales:count,individualSales:n*count,
      payerNet:count*(t.value-d.price),sharedMean:count*(t.value-d.price/n),
      freeRider:count*t.value,individualNet:count*(t.value-d.price),
      sharedGainRatio:count*(t.value-d.price/n)/data.cost[i]})
  }
  return records
}

export function cheap(data,d){
  const rows=[]
  for(const known of p.bocor) for(const withCamp of [false,true]){
    const expense=(i,win)=>{
      const t=terms(data,d,win)
      return data.cost[i]+(withCamp && t.buy?d.price-t.value:0)
    }
    const good=chances(1,known)
    const future=[]
    for(let k=cap;k>=0;k--){
      future[k]=(expense(1,good[k])+(1-good[k])*(future[k+1]??0))/(k===cap?good[k]:1)
    }
    for(const [name,win] of [['salah',chances(0,0,1,0)],['tebak',chances(0,known)],
      ['baca',chances(0,known,1,b.akurasi[1])],['kalah',repeat(cap+1,0)]]){
      let cost=0,reach=1,min=Infinity
      for(let k=0;k<cap;k++){
        cost+=reach*expense(0,win[k])
        reach*=1-win[k]
        min=Math.min(min,cost+reach*future[k+1])
      }
      rows.push({known,withCamp,name,good:future[0],min,
        always:name==='kalah'?null:cost+reach*expense(0,win[cap])/win[cap],
        firstBenefit:terms(data,d,win[0]).value-d.price,
        firstGood:terms(data,d,good[0]).value-d.price})
    }
  }
  return rows
}

export function adaptive(data,d){
  const rows=[]
  for(const known of p.bocor) for(const withCamp of [false,true]){
    const options=profiles.flatMap(i=>[
      {i,mode:'baca',wins:chances(i,known,1,b.akurasi[1])},
      {i,mode:'salah',wins:chances(i,0,1,0)},
      {i,mode:'kalah',wins:repeat(cap+1,0)}
    ])
    const policy=[]
    for(let k=cap;k>=0;k--){
      const choices=options.map(({i,mode,wins})=>{
        const win=wins[k], t=terms(data,d,win)
        const cost=data.cost[i]+(withCamp && t.buy?d.price-t.value:0)
        const total=k===cap?(win?cost/win:Infinity):cost+(1-win)*policy[k+1].total
        return {i,mode,total}
      })
      const best=choices.reduce((a,b)=>a.total<=b.total+1e-10?a:b)
      policy[k]={...best,cheapGap:choices[0].total-best.total,
        lossGap:k===cap?null:Math.min(...choices.filter(c=>c.mode==='kalah').map(c=>c.total))-best.total}
    }
    rows.push({known,withCamp,policy})
  }
  return rows
}
