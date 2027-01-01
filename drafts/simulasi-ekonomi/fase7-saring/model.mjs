import assert from 'node:assert/strict'
import {design} from '../builder/resep.mjs'
import old from '../minat-rendah/beku.json' with {type:'json'}
import base from '../rilis-pertama/parameter.json' with {type:'json'}
import {products} from '../rilis-pertama/barang.mjs'
import {evaluate,sum,median} from './uji.mjs'

const keyed = (keys, init) => Object.fromEntries(keys.map(k => [k, init(k)]))
export function random(seed) {
  return () => {
    seed ^= seed << 13
    seed ^= seed >>> 17
    seed ^= seed << 5
    return (seed >>> 0) / 2 ** 32
  }
}


const {p,supplier}=design({...old[0].x,umurBuilder:base.umur,umurBlacksmith:base.umur,jatahMandiri:0,jatahProfesi:0})
const jobs=Object.keys(p.profesi)
const stages=['dasar','lintas','L1']
const key=(item,l)=>item+'/'+stages[l]
const keys=[...Object.keys(supplier).flatMap(i=>stages.map((_,l)=>key(i,l))),'baru/K','baru/B','baru/R']
const thresholds=Array.from({length:51},(_,l)=>Math.floor(32*l*l/5))
const flow=()=>({quest:0,hadiah:0,work:0,onee:0,pasar:0,toko:0,kosmetik:0,pindah:0,jajan:0})
const test=()=>({energy:0,cost10:0,received:0})
const prof=()=>({xp:0,tier:0,level:1})
const plus=(obj,k,n=1)=>obj[k]=(obj[k]??0)+n

export function simulate({size,minat,seed,x,alt=false}){
  // x.stok: pengali batas stok pasar. x.batas: jumlah `work` berupah per hari. x.sisa: persen upah sesudahnya.
  // x.tangga: [[persen acuan uang, persen upah]], dinilai saat pekan dibuka. x.pemula: Beginner selalu menerima upah penuh. x.titip: peluang per hari membeli satu barang pemain lain yang habis dipakai. x.titipCara: 'satu' meminta satu profesi yang diundi, 'ganti' beralih ke profesi lain bila kosong, 'termurah' mengambil penawaran termurah. Tanpa isi, barangnya diundi. x.titipBahan: hanya barang habis pakai, tanpa alat dan struktur. x.titipPaket: paket boleh dibeli dan sisanya disimpan untuk titipan berikutnya. x.ongkos: uang yang keluar tiap titipan. x.titipMaks: harga tertinggi yang diterima. x.jajan: [peluang per hari, harga] belanja rutin.
  const cfg={...base,stokBahan:base.stokBahan*(x.stok??1),stokAlat:base.stokAlat*(x.stok??1)}
  const calendar=random(seed), practice=random(seed^0x71431), choice=random(seed^0x51a3)
  const pack=random(seed^0x58aa), turnover=random(seed^0x3929), draw=random(~seed), snack=random(seed^0x2b7e1)
  const charge=v=>x.tetap || Math.ceil(v*x.potongan/100)
  const wages=[10,x.upah]
  const market=keyed(keys,()=>[]), stock=keyed(keys,()=>0), signal=keyed(keys,()=>-10)
  const team=keyed(jobs,()=>({made:0,sold:0,tiers:[test(),test()],all:test(),tools:[0,0,0]}))
  const stats=cfg.profil.map(()=>({days:0,energy:0,...flow()}))
  const total=flow(), people=[], active=[], weekly=[], snapshots={}, missing={}, sales=[0,0,0,0,0]
  const titipan={}
  const exam={attempts:0,blocked:0,stock:0,passed:0}
  const loss={input:0,fallback:0,work:0,workTotal:0,workFallback:0,practice:0}
  let day=0,fee=false,level=100,volume=0,net=0,dormant=0,replaced=0,carry=0
  const extra=products({x,random,seed,market,buy,day:()=>day,stock,inputs,produce,charge})

  function change(a,amount){
    a.cash+=amount
    assert.ok(Number.isSafeInteger(a.cash)&&a.cash>=0)
  }
  function book(a,k,value){
    const sign=['quest','hadiah','work','onee'].includes(k)?1:-1
    change(a,sign*value)
    stats[a.profile][k]+=value
    total[k]+=value
    net+=sign*value
  }
  function switchJob(a,job){
    a.job=job
    a.spec=p.profesi[job]
    a.path=a.paths[job]??=prof()
    a.changed=day
    a.last=-10
  }
  function join(slot){
    const job=jobs[slot%5]
    const profile=[0,0,1,1,2][(slot+Math.floor(slot/5))%5]
    const group=Math.floor(slot/10)
    const a={slot,join:day,profile,alt:alt&&slot%10===5+group%5,main:alt&&slot%10===(2-group*2%5+5)%5,
      paths:{},cash:0,claims:0,open:0,quota:24,
      lessons:0,playerXP:0,cosmetic:0,tools:{},free:{},raw:{},held:{},queue:[],own:{},usedK:0,
      lines:{},produced:0,received:0,rak:{K:0,B:0,R:0},practice:practice()<minat,value:.5+practice(),
      bonus:active.filter(b=>b.job===job && b.last>=day-7).length<5,transfer:0}
    switchJob(a,job)
    active.push(a);people.push(a)
    book(a,'quest',x.quest*2/5)
  }
  function leave(a){
    for(const k of keys) market[k]=market[k].filter(o=>{
      if(o.seller!==a) return true
      a.retired??={};plus(a.retired,o.job,o.n);stock[k]-=o.n
      return false
    })
    active.splice(active.indexOf(a),1)
    a.quit=day
    dormant+=a.cash
    join(a.slot)
  }
  function gain(a,n){
    const t=a.path
    t.xp+=n
    while(t.level<(t.tier?50:25) && t.xp>=thresholds[t.level+1]) t.level++
    if(t.level>=25) a.reached??=day-a.join+1
  }
  function refresh(a){
    while(a.open<20 && a.queue.length){
      const lot=a.queue.shift(), list=market[lot.k]
      lot.until=day+3
      const i=list.findIndex(o=>o.price>lot.price)
      list.splice(i<0?list.length:i,0,lot)
      a.open++;stock[lot.k]+=lot.n
    }
  }
  function publish(a,k,n,price,row){
    while(n){
      const q=n>1&&x.paket>1&&k!=='baru/B'&&k!=='baru/R'&&!supplier[k.split('/')[0]]?.jasa&&pack()<cfg.proporsiPaket
        ?Math.min(n,x.paket):1
      a.queue.push({seller:a,k,n:q,price,row,job:a.job})
      plus(a.own,k,q)
      n-=q
    }
    refresh(a)
  }
  function buy(a,lot,bid){
    const {k,n,seller:b,job,price,row}=lot
    const idx=market[k].indexOf(lot)
    assert.ok(idx>=0 && a!==b && lot.until>day)
    market[k].splice(idx,1)
    stock[k]-=n;b.open--;b.own[k]-=n
    const gross=bid??price*n
    assert.ok(gross>charge(gross))
    const cut=fee?charge(gross):0
    change(a,-gross);change(b,gross);book(b,'pasar',cut)
    sales[n-1]++
    if(bid!==undefined) b.transfer+=gross-cut
    else volume+=gross
    const t=team[job]
    t.sold+=n
    t.all.received+=gross-cut
    if(row) row.received+=gross-cut
    if(!k.startsWith('baru/')) b.received+=gross-cut
    return gross-cut
  }
  function quote(cost10,n,wage){
    const min=Math.floor((cost10+wage*10)/(10*n))+1
    let v=x.tetap ? min+x.tetap : Math.ceil(min*100/(100-x.potongan))
    while(v-charge(v)<min) v++
    return v
  }
  function basket(a,level,extraRecipe=false,probe=false){
    let price=0,cost=0
    const orders=[]
    for(const [item,qty] of Object.entries(a.spec.bahan)){
      const k=key(item,level)
      const gift=probe?0:Math.min(qty,a.free[k]??0)
      const bound=extraRecipe||probe?0:Math.min(qty-gift,a.raw[k]??0)
      const held=probe?[]:(a.held[k]??[])
      let need=qty-gift-bound
      const own=Math.min(need,held.length)
      for(let i=0;i<own;i++) cost+=held[i]
      need-=own
      const lots=[]
      if(need && !probe) signal[k]=day
      if(need) for(const lot of market[k]){
        if(lot.seller===a) continue
        lots.push(lot)
        price+=lot.price*lot.n
        cost+=lot.price*Math.min(need,lot.n)
        need-=lot.n
        if(need<=0) break
      }
      if(need>0){
        if(!probe){plus(missing,k);a.short=true}
        return
      }
      orders.push({k,gift,bound,own,lots,qty})
    }
    return {orders,price,cost,cost10:cost*10}
  }
  function inputs(a,level,other=false){
    const cart=basket(a,level,other)
    if(!cart) return
    if(a.spec.alat){
      const k=key(a.spec.alat,level)
      const t=a.tools[k]
      if(!t) signal[k]=day
      const lot=t?null:market[k].find(o=>o.seller!==a)
      if(!t&&!lot){plus(missing,k);a.short=true;return}
      cart.tool={k,lot}
      cart.price+=lot?.price??0
      cart.cost10+=t?.price??lot.price
    }
    if(cart.price<=a.cash) return cart
  }
  function consume(a,cart){
    if(cart.tool){
      const {k,lot}=cart.tool
      if(lot){
        assert.equal(lot.n,1)
        buy(a,lot)
        a.tools[k]={left:cfg.umur,price:lot.price}
      }
      if(!--a.tools[k].left) delete a.tools[k]
    }
    for(const {k,gift,bound,lots,qty} of cart.orders){
      if(gift) a.free[k]-=gift
      if(bound) a.raw[k]-=bound
      const held=a.held[k]??=[]
      for(const lot of lots){
        buy(a,lot)
        for(let i=0;i<lot.n;i++) held.push(lot.price)
      }
      assert.ok(held.length>=qty-gift-bound)
      held.splice(0,qty-gift-bound)
    }
  }

  function produce(a,k,n,price,cart,stage,examJob=false){
    if(cart) consume(a,cart)
    const t=team[a.job]
    const row=stage===a.path.tier+1?t.tiers[a.path.tier]:null
    for(const r of [t.all,row]) if(r){
      r.energy++
      r.cost10+=cart?.cost10??0
    }
    t.made+=n
    publish(a,k,n,price,row)
    if(k.startsWith('baru/')) return
    if(a.spec.jasa) t.tools[stage]+=n
    if(examJob){exam.passed++;a.path.tier=1}
    if(!a.unlocked){
      a.unlocked=true
      book(a,'quest',x.quest*3/5)
      if(a.bonus) gain(a,500)
    }
    gain(a,[100,120,150][stage])
    if(++a.graph===2){gain(a,300);a.playerXP+=300}
    if(!examJob) extra.story(a,k)
    a.eligible=true
  }
  function graph(a,l,rng,examJob=false){
    const s=a.spec
    const cap=s.jasa?cfg.stokAlat:l===2?s.hasil:cfg.stokBahan
    let pick, best=Infinity
    for(const item of s.cabang){
      const k=key(item,l)
      if(!examJob && a.unlocked && ((a.own[k]??0)>=s.hasil || stock[k]>=cap)) continue
      const score=stock[k]-(signal[k]>=day-1?2:0)+rng()
      if(score<best){best=score;pick=k}
    }
    if(!pick || (!examJob && a.open>=20)) return false
    let cart
    if(l){
      cart=inputs(a,l-1)
      if(!cart && l===2) cart=inputs(a,2)
      if(!cart) return false
    }
    const n=s.hasil+(examJob?0:extra.bonus(a,s.hasil,pick))
    const base=quote(cart?.cost10??0,s.hasil,l===1?wages[0]:wages[1])
    const price=l?base+Math.round(base*s.tambahan):Math.max(base,10*(2+Math.floor(2/s.hasil)))
    produce(a,pick,n,price,cart,l,examJob)
    return true
  }
  function study(a){
    if(!a.practice || !a.lessons) return false
    let best=0,selected,poorest=Infinity
    for(const k of keys){
      if(!stock[k] || k.startsWith('baru/')) continue
      let count=0,lot
      for(const o of market[k]){
        if(o.seller===a || o.job===a.job || o.n!==1) continue
        lot??=o
        if(++count===2) break
      }
      if(!lot || count+a.lessons<3 || lot.price+cfg.kasMinimum>a.cash) continue
      const exp=100*(1+stages.indexOf(k.split('/')[1]))
      const gain=a.value*exp-lot.price-a.wage
      const r=team[lot.job].all
      const income=(r.received-r.cost10/10)/r.energy
      if(gain>0 && (income<poorest || (income===poorest && gain>best))){
        poorest=income;best=gain;selected={lot,exp,count}
      }
    }
    if(!selected) return false
    buy(a,selected.lot)
    a.lessons-=3-selected.count
    a.playerXP+=selected.exp
    return true
  }
  function work(a){
    loss.workTotal++
    a.paid++
    let w=a.paid>(x.batas??9)?Math.floor(a.wage*(x.sisa??0)/100):a.wage
    if(!x.pemula||a.path.tier) w=Math.floor(w*level/100)
    if(w) book(a,'work',w)
    gain(a,100);a.playerXP+=100
    a.lessons++;a.eligible=true
    extra.story(a)
  }
  function act(a,rng){
    a.wage=wages[a.path.tier]
    if(!a.unlocked){assert.ok(graph(a,0,rng));return}
    if(a.alt) return work(a)
    a.short=false
    if(a.path.level===25 && !a.path.tier){
      exam.attempts++
      if(graph(a,2,rng,true)) return
      exam.blocked++
      if(a.short) exam.stock++
    }
    if(a.cash<cfg.kasMinimum || rng()<p.peluangWork) return work(a)
    if(extra.make(a)) return
    let wanted=rng()<p.peluangDasar?0:1+Number(a.path.tier && rng()<p.peluangTahapTertinggi)
    a.short=false
    for(let l=wanted;l>=0;l--){
      if(!graph(a,l,rng)) continue
      if(a.short){loss.input++;loss.fallback++}
      return
    }
    if(a.short) loss.input++
    if(!study(a)){
      if(a.short) loss.work++
      loss.workFallback++
      work(a)
    } else loss.practice++
  }
  function gift(a){
    book(a,'hadiah',x.hadiah)
    if(a.claims++===0){
      if(a.spec.alat) a.tools[key(a.spec.alat,0)]={left:cfg.umur,price:0}
      else plus(a.free,key(p.hadiahBuilder,0))
    } else plus(a.free,key(p.bahanHadiah,0))
  }
  function optional(a,dow){
    if(!x.pilihan || a.alt || !a.unlocked) return
    if(!dow){
      const cost=cfg.kosmetik[a.cosmetic]
      if(choice()<cfg.minatKosmetik && a.cash>=cost+cfg.kasMinimum){
        book(a,'kosmetik',cost);a.cosmetic++
      }
      if(choice()<cfg.minatPindah && a.cash>=cfg.hargaPindah+cfg.kasMinimum && day-a.changed>=7 && a.reached){
        book(a,'pindah',cfg.hargaPindah)
        switchJob(a,jobs[(jobs.indexOf(a.job)+1)%jobs.length])
      }
    }
    if(x.jajan && snack()<x.jajan[0] && a.cash>=x.jajan[1]+cfg.kasMinimum) book(a,'jajan',x.jajan[1])
    if(x.titip && snack()<x.titip){
      const goods=keys.filter(k=>stock[k]&&!k.startsWith('baru/')).flatMap(k=>market[k].find(o=>(x.titipPaket||o.n===1)&&o.job!==a.job&&o.seller!==a&&o.price*o.n+cfg.kasMinimum+(x.ongkos??0)<=a.cash&&!(x.titipBahan&&supplier[k.split('/')[0]].jasa)&&!(x.titipMaks&&o.price>x.titipMaks))??[])
      if(x.titipCara){
        const murah=goods.slice().sort((p,q)=>p.price-q.price)
        const mitra=jobs.filter(j=>j!==a.job)
        for(let i=3;i>0;i--){const j=Math.floor(snack()*(i+1));[mitra[i],mitra[j]]=[mitra[j],mitra[i]]}
        if(x.titipCara==='satu') mitra.length=1
        a.simpanan??={}
        const cukup=j=>(a.simpanan[j]>0&&a.cash>=(x.ongkos??0))||murah.some(o=>o.job===j)
        const j=x.titipCara==='termurah'?murah[0]?.job:mitra.find(cukup)
        if(j){
          if(a.simpanan[j]>0) a.simpanan[j]--
          else {const lot=murah.find(o=>o.job===j);buy(a,lot);plus(a.simpanan,j,lot.n-1)}
          if(x.ongkos) book(a,'jajan',x.ongkos)
          plus(titipan,j)
        } else plus(titipan,'gagal')
      } else if(goods.length) buy(a,goods[Math.floor(snack()*goods.length)])
    }
    if(choice()<cfg.minatToko){
      const items=Object.keys(a.spec.bahan)
      const item=items[Math.floor(choice()*items.length)],k=key(item,0)
      const cost=2*Math.max(quote(0,supplier[item].hasil,wages[1]),10*(2+Math.floor(2/supplier[item].hasil)))
      if(a.cash>=cost+cfg.kasMinimum && !a.free[k] && !a.held[k]?.length){
        book(a,'toko',cost)
        a.held[k]=[cost]
      }
    }
  }
  function transfer(){
    for(const a of active) if(a.alt){
      const group=Math.floor(a.slot/10)
      const b=active.find(u=>Math.floor(u.slot/10)===group && u.main)
      if(!b || a.cash<100) continue
      const lot=Object.values(market).flat().find(o=>o.seller===b && o.n===1 && o.price*2<a.cash)
      if(lot) buy(a,lot,a.cash)
    }
  }
  for(day=1;day<=180;day++){
    const dow=(day-1)%7
    if(!dow){
      const ref=x.acuan*(x.global?50:active.length)
      fee=ref>0 && net*100>=cfg.ambang*ref
      level=100
      for(const [batas,persen] of x.tangga??[]) if(net*100>=batas*ref) level=persen
      volume=0
    }
    const target=30+Math.floor((size-30)*(day-1)/59)
    while(active.length<Math.min(size,target)) join(active.length)
    if(day>=34 && (day-34)%28===0){
      carry+=active.length
      const count=Math.floor(carry/20)
      carry%=20
      const pool=active.slice()
      for(let i=0;i<count;i++) leave(pool.splice(Math.floor(turnover()*pool.length),1)[0])
      replaced+=count
    }
    for(const k of keys) for(const lot of market[k]) if(lot.until===day) lot.until+=3
    for(const a of active){
      stats[a.profile].days++
      if(!dow) a.quota=24
      const slots=dow<5?4:2
      let turns=slots
      if(a.profile===0) turns=2
      if(a.profile===1){
        turns=0
        for(const n of (dow<5?[2,1,1]:[1,1,0])) if(calendar()<p.peluangHadir) turns+=n
      }
      a.turns=Math.min(turns,a.quota)
      a.graph=0;a.eligible=false;a.paid=0
      if(a.turns){optional(a,dow);extra.shop(a)}
    }
    const order=active.slice()
    for(let step=0;step<4;step++){
      for(let i=order.length-1;i>0;i--){
        const j=Math.floor(calendar()*(i+1))
        ;[order[i],order[j]]=[order[j],order[i]]
      }
      for(const a of order){
        refresh(a)
        if(step>=a.turns) continue
        const rng=random(seed^Math.imul(day*4+step,0x9e3779b1)^Math.imul(a.slot+1,0x85ebca6b))
        act(a,rng)
        stats[a.profile].energy++
        a.last=day
        assert.ok(--a.quota>=0)
        if(a.eligible && a.claims<7 && a.claimDay!==day){gift(a);a.claimDay=day}
      }
    }
    if(dow===6){
      const candidates=active.filter(a=>a.graph && !a.alt)
      const slots=Math.max(1,Math.floor(active.length/10))
      const prize=Math.floor(cfg.anggaran50*active.length/(50*slots))
      for(let i=0;i<slots && candidates.length;i++)
        book(candidates.splice(Math.floor(draw()*candidates.length),1)[0],'onee',prize)
    }
    if(alt && (dow===6 || day===180)) transfer()
    for(const a of active) if(day===a.join+2){
      const cart=basket(a,0,false,true)
      a.canBuy=!!cart && cart.price<=a.cash
    }
    const cash=active.map(a=>a.cash)
    const money=sum(cash)
    assert.equal(money+dormant,net)
    if([30,60,90,180].includes(day)){
      cash.sort((a,b)=>a-b)
      snapshots[day]={median:median(cash),p90:cash[Math.ceil(.9*cash.length)-1],
        top:sum(cash.slice(-Math.ceil(cash.length/10)))/money,mean:money/cash.length}
    }
    if(dow===6) weekly.push({level,lost:dormant,money,players:active.length,volume,fee,...total})
  }
  assert.equal(active.length,size)
  assert.equal(sum(people.map(a=>a.cash)),net)
  assert.equal(sum(stats.map(s=>s.energy)),sum(jobs.map(j=>team[j].all.energy))+loss.workTotal+loss.practice)
  assert.equal(sum(jobs.map(j=>team[j].sold)),sum(sales.map((n,i)=>n*(i+1))))
  for(const a of people) for(const t of Object.values(a.paths)){
    assert.ok(t.level<=(t.tier?50:25) && t.tier<=1)
  }
  for(const j of jobs){
    const t=team[j]
    assert.equal(t.made-t.sold,sum(people.flatMap(a=>[...a.queue].filter(o=>o.job===j).map(o=>o.n)))+
      sum(Object.values(market).flat().filter(o=>o.job===j).map(o=>o.n))+
      sum(people.filter(a=>a.quit).map(a=>a.retired?.[j]??0)))
  }
  const hasil=evaluate({x,size,minat,seed,wages,weekly,snapshots,team,total,stats,net,dormant,people,active,
    replaced,missing,sales,exam,loss,alt})
  const biasa=active.filter(a=>!a.alt),semua=sum(biasa.map(a=>a.cash))
  hasil.kas=keyed(jobs,j=>sum(biasa.filter(a=>a.job===j).map(a=>a.cash))/semua)
  hasil.titipan=titipan
  return hasil
}
