import cfg from '../rilis-pertama/parameter.json' with {type:'json'}
import prev from '../builder-inti/beku.json' with {type:'json'}

export function products({x,random,seed,market,buy,day,stock,inputs,produce,charge,ledger}) {
  const risk=random(seed^48133), hint=random(seed^33331), storyRoll=random(seed^17389)
  const demand={K:-2,B:-2,R:-2}
  function purchase(a,k,value) {
    const key='baru/'+k
    const [n,price]=cfg.produk[k]
    if(value<=price || a.cash<price+cfg.kasMinimum) return false
    const lot=market[key].find(o=>o.seller!==a && o.n<=n && o.n*price<=a.cash-cfg.kasMinimum)
    if(!lot){demand[k]=day();return false}
    if(value<lot.n*price && k!=='K') return false
    buy(a,lot)
    a.rak[k]+=lot.n
    return true
  }
  function shop(a) {
    if(!a.produced || a.alt) return
    const mean=a.received/a.produced
    if(!a.rak.B){
      const expected=Object.values(a.lines).reduce((s,v)=>s+Math.floor(v.total*35/(day()-a.join+1)/16),0)
      purchase(a,'B',expected*mean)
    } else for(const l of Object.values(a.lines)) if(l.n>=27&&!l.ready){
      if(a.rak.R || purchase(a,'R',mean)){a.rak.R--;ledger['baru/R'].used++;l.ready=true}
      break
    }
  }
  function story(a,out) {
    if(storyRoll()>=cfg.cerita) return
    const odds=hint()<.5?.55:.8
    const roll=risk()
    let kit=false, item
    if(!out && !a.alt){
      const inputs=Object.keys(a.spec.bahan)
      item=inputs[a.usedK%inputs.length]+'/dasar'
      const value=(market[item].find(o=>o.seller!==a)?.price??0)*odds*prev.K.amount*prev.K.useRate
      if(a.rak.K || (!a.raw[item] && purchase(a,'K',value))){
        a.rak.K--;ledger['baru/K'].used++;a.usedK++;kit=true
      }
    }
    const chance=kit?odds:.35
    const reward=chance*x.risiko>1 ? (roll<chance?x.risiko:0) : 1
    if(!out){
      a.playerXP+=reward
      if(kit && reward){a.raw[item]=(a.raw[item]??0)+prev.K.amount;ledger[item].gift+=prev.K.amount}
    } else if(reward){
      const k=(a.spec.jasa?Object.keys(a.spec.bahan)[0]:out.split('/')[0])+'/dasar'
      a.free[k]=(a.free[k]??0)+reward
      ledger[k].gift+=reward
    }
  }
  function make(a) {
    if(a.job!=='Builder') return false
    for(const [k,[n,price]] of Object.entries(cfg.produk)){
      const key='baru/'+k
      if(demand[k]<day()-1 || stock[key] || a.open>=20) continue
      const cart=inputs(a,0,true)
      if(!cart || n*(price-charge(price))<=cart.cost+a.wage) continue
      produce(a,key,n,price,cart,1)
      demand[k]=-2
      return true
    }
    return false
  }
  function bonus(a,n,out) {
    a.produced+=n
    const line=a.lines[out]??={total:0,carry:0,n:0,ready:false}
    line.total+=n
    if(!a.rak.B) return 0
    line.carry+=n
    line.n+=n
    let extra=Math.floor(line.carry/16)
    line.carry%=16
    if(line.ready && !extra) {line.ready=false;extra++;line.n=0}
    return extra
  }

  return {shop,story,make,bonus}
}
