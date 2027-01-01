import assert from 'node:assert/strict'
import {design} from '../builder/resep.mjs'
import old from '../minat-rendah/beku.json' with {type:'json'}
import base from '../rilis-pertama/parameter.json' with {type:'json'}
import {products} from '../titipan-tahap/barang.mjs'
import {evaluate,sum,median,mean} from '../titipan-tahap/uji.mjs'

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
const flow=()=>({quest:0,hadiah:0,work:0,onee:0,pasar:0,toko:0,kosmetik:0,pindah:0,ongkos:0})
const test=()=>({energy:0,cost10:0,received:0})
const prof=()=>({xp:0,tier:0,level:1})
const plus=(obj,k,n=1)=>obj[k]=(obj[k]??0)+n

// Daftar pasar terurut menurut harga satuan. Paket dijual utuh.
export function pilihLot(daftar,pembeli,kurang,dana,termurah){
  assert.ok(kurang===1 || kurang===2)
  let satu, terbaik, ada=false
  for(const lot of daftar){
    if(lot.seller===pembeli || lot.maker===pembeli) continue
    ada=true
    const biaya=lot.n*lot.price
    if(biaya>dana) continue
    if(lot.n<kurang && !satu){satu=lot;continue}
    // Pembelian biasa mengikuti urutan pasar selama kedua lot terjangkau.
    const gabung=satu && (!termurah || lot.n<kurang) && satu.price+biaya<=dana
    if(!gabung && lot.n<kurang) continue
    const harga=biaya+(gabung?satu.price:0)
    if(!terbaik || harga<terbaik.harga) terbaik={lots:gabung?[satu,lot]:[lot],harga}
    if(!termurah) break
  }
  return {ada,terbaik}
}

export function tahapHari(u,bobot){
  let s=u*sum(bobot)
  return stages.find((_,i)=>(s-=bobot[i])<0)
}

export function tersedia(items,tahap,market,a,perlu){
  const cocok=items.filter(k=>k.endsWith('/'+tahap))
  // GAME-707 menilai jumlah yang ditawarkan per jenis, terlepas dari dana dan simpanan.
  return cocok.some(k=>pilihLot(market[k],a,perlu,Infinity,false).terbaik)?cocok:items
}

export const minat50=(a,x)=>a.path.level>=50?x.minat50:1
export const expPraktik=(k,job,x)=>100*(1+stages.indexOf(k.split('/')[1]))*(job==='Blacksmith'?x.expAlat:1)

export const biaya=(nilai,tarif)=>Math.ceil(nilai*tarif/100)

export function simulate({size,minat,seed,x,alt=false,diagnosis,trial,noTransfer=false,audit}){
  assert.equal(x.potongan,x.tarifTetap)
  assert.equal(x.upahTetap,100)
  const cfg={...base,stokBahan:base.stokBahan*(x.stok??1),stokAlat:base.stokAlat*(x.stok??1)}
  const calendar=random(seed), practice=random(seed^0x71431), choice=random(seed^0x51a3)
  const pack=random(seed^0x58aa), turnover=random(seed^0x3929), draw=random(~seed), snack=random(seed^0x2b7e1)
  const rumah=random(seed^0x6f3a1)
  const belanja={bekal:0,koleksi:0,hiasan:0,lama:0,hariAkun:0}
  const charge=v=>biaya(v,x.potongan)
  const wages=[10,x.upah]
  const market=keyed(keys,()=>[]), stock=keyed(keys,()=>0), signal=keyed(keys,()=>-10)
  const team=keyed(jobs,()=>({made:0,sold:0,tiers:[test(),test()],all:test(),tools:[0,0,0]}))
  const stats=cfg.profil.map(()=>({days:0,energy:0,...flow()}))
  const total=flow(), people=[], active=[], weekly=[], snapshots={}, missing={}, sales=[0,0,0,0,0]
  const titipan={hadir:0,coba:0,isi:0,ganti:0,kosong:0,kurang:0,mahal:0,dariSisa:0,gabungan:0,duaLot:0,sisa:0,unitBeli:0,exp:0,unit:0}
  const tarif=x.tarifTetap, level=x.upahTetap, fee=tarif>0
  const tahapUji={undi:keyed(stages,()=>0),lain:0,sisaLain:0,zona:keyed([0,5,10,15,20],()=>0)}
  const ledger=keyed(keys,()=>({made:0,sold:0,gift:0,store:0,used:0,study:0,transfer:0,deposit:0,retired:0}))
  const byJob=keyed(jobs,j=>p.profesi[j].cabang.flatMap(i=>stages.map((_,l)=>key(i,l))))
  const minta=random(seed^0x4c957), rotations=random(seed^0x62951), picks=random(seed^0x52137)
  const partners=keyed(jobs,j=>jobs.filter(k=>k!==j))
  const exam={attempts:0,blocked:0,stock:0,passed:0}
  const loss={input:0,fallback:0,work:0,workTotal:0,workFallback:0,practice:0}
  let day=0,volume=0,net=0,dormant=0,replaced=0,carry=0
  const asal=keyed(jobs,()=>({}))
  const extra=products({x,random,seed,market,buy:(a,l)=>buy(a,l,undefined,'produk'),day:()=>day,stock,inputs,produce,charge,ledger})

  function change(a,amount){
    a.cash+=amount
    assert.ok(Number.isSafeInteger(a.cash)&&a.cash>=0)
  }
  function book(a,k,value){
    if(k==='kosmetik') a.discretionary=(a.discretionary??0)+value
    const sign=['quest','hadiah','work','onee'].includes(k)?1:-1
    change(a,sign*value)
    stats[a.profile][k]+=value
    total[k]+=value
    if(k!=='pasar') a.other+=sign*value
    net+=sign*value
  }
  function switchJob(a,job){
    a.job=job
    a.spec=p.profesi[job]
    a.path=a.paths[job]??=prof()
    a.changed=day
    a.next=Math.floor(rotations()*4)
  }
  function join(slot){
    const job=jobs[slot%5]
    const profile=[0,0,1,1,2][(slot+Math.floor(slot/5))%5]
    const group=Math.floor(slot/10)
    const a={slot,join:day,profile,alt:alt&&slot%10===5+group%5,main:alt&&slot%10===(2-group*2%5+5)%5,
      simpanan:{},last:-10,paths:{},cash:0,netSales:0,spent:0,other:0,claims:0,open:0,quota:24,
      lessons:0,playerXP:0,bekal:0,koleksi:0,hadiahTitipan:0,hiasan:0,suka:rumah(),cosmetic:0,tools:{},free:{},raw:{},held:{},queue:[],own:{},usedK:0,
      lines:{},produced:0,received:0,rak:{K:0,B:0,R:0},practice:practice()<minat,value:.5+practice(),
      bonus:active.filter(b=>b.job===job && b.last>=day-7).length<5,transfer:0}
    trial?.join(a)
    switchJob(a,job)
    active.push(a);people.push(a)
    book(a,'quest',x.quest*2/5)
  }
  function leave(a){
    for(const k of keys) market[k]=market[k].filter(o=>{
      if(o.seller!==a) return true
      ledger[k].retired+=o.n;stock[k]-=o.n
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
    if(trial && a.reserve){
      const q=Math.min(a.reserve,n)
      for(let i=0;i<q;i++) a.box.push({seller:a,k,n:1,price,row,job:a.job})
      n-=q
    }
    while(n){
      const q=n>1&&x.paket>1&&k!=='baru/B'&&k!=='baru/R'&&!supplier[k.split('/')[0]]?.jasa&&pack()<cfg.proporsiPaket
        ?Math.min(n,x.paket):1
      a.queue.push({seller:a,k,n:q,price,row,job:a.job})
      plus(a.own,k,q)
      n-=q
    }
    refresh(a)
  }
  function buy(a,lot,bid,tujuan='resep'){
    const {k,n,seller:b,job,price,row}=lot
    const idx=market[k].indexOf(lot)
    assert.ok(idx>=0 && a!==b && lot.until>day)
    market[k].splice(idx,1)
    stock[k]-=n;b.open--;b.own[k]-=n
    const gross=bid??price*n
    assert.ok(gross>charge(gross))
    const cut=biaya(gross,tarif)
    if(trial){
      assert.equal(gross,n*price)
      trial.sale(a,lot,day,gross,tujuan)
    }
    change(a,-gross);change(b,gross);book(b,'pasar',cut)
    b.netSales+=gross-cut
    a.spent+=gross
    ledger[k].sold+=n
    sales[n-1]++
    if(bid!==undefined){b.transfer+=gross-cut;ledger[k].transfer+=n}
    else volume+=gross
    plus(asal[job],tujuan,gross-cut);plus(asal[a.job],'-'+tujuan,gross)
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
        if(lot.seller===a || lot.maker===a) continue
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
      const lot=t?null:market[k].find(o=>o.seller!==a && o.maker!==a)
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
        buy(a,lot,undefined,'alat')
        a.tools[k]={left:cfg.umur,price:lot.price}
      }
      if(!--a.tools[k].left){delete a.tools[k];ledger[k].used++}
    }
    for(const {k,gift,bound,lots,qty} of cart.orders){
      ledger[k].used+=qty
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
    trial?.action(a,2)
    if(cart) consume(a,cart)
    const t=team[a.job]
    const row=stage===a.path.tier+1?t.tiers[a.path.tier]:null
    for(const r of [t.all,row]) if(r){
      r.energy++
      r.cost10+=cart?.cost10??0
    }
    ledger[k].made+=n
    t.made+=n
    publish(a,k,n,price,row)
    if(k.startsWith('baru/')) return
    if(a.spec.jasa) t.tools[stage]+=n
    if(examJob){exam.passed++;a.path.tier=1}
    if(!a.unlocked){
      a.unlocked=day
      book(a,'quest',x.quest*3/5)
      if(a.bonus) gain(a,500)
    }
    gain(a,[100,120,150][stage])
    if(++a.graph===2){gain(a,x.expHarian);a.playerXP+=x.expHarian}
    if(!examJob) extra.story(a,k)
    a.eligible=true
  }
  function graph(a,l,rng,examJob=false){
    const s=a.spec
    const cap=s.jasa?cfg.stokAlat:l===2?s.hasil:cfg.stokBahan
    let pick, best=Infinity
    for(const item of s.cabang){
      if(trial?.excluded(a,item,l)) continue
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
        if(o.seller===a || o.maker===a || o.job===a.job || o.n!==1) continue
        lot??=o
        if(++count===2) break
      }
      if(!lot || count+a.lessons<3 || lot.price+cfg.kasMinimum>a.cash) continue
      const exp=expPraktik(k,lot.job,x)
      const gain=a.value*exp-lot.price-a.wage
      const r=team[lot.job].all
      const income=(r.received-r.cost10/10)/r.energy
      if(gain>0 && (x.praktikBebas?gain>best:income<poorest || (income===poorest && gain>best))){
        poorest=income;best=gain;selected={lot,exp,count}
      }
    }
    if(!selected) return false
    buy(a,selected.lot,undefined,'praktik')
    trial?.action(a,3)
    ledger[selected.lot.k].study++
    a.lessons-=3-selected.count
    a.playerXP+=selected.exp
    return true
  }
  function work(a){
    trial?.action(a,1)
    loss.workTotal++
    book(a,'work',a.wage)
    gain(a,100);a.playerXP+=100
    a.lessons++;a.eligible=true
    if(!a.circle) extra.story(a)
  }
  function act(a,rng){
    a.wage=wages[a.path.tier]
    if(trial && a.demand>a.box.length && a.open<20){
      a.reserve=a.demand-a.box.length
      const s=a.spec
      const k=key(s.cabang.find(item=>!trial.excluded(a,item,0)),0)
      const price=Math.max(quote(0,s.hasil,wages[1]),10*(2+Math.floor(2/s.hasil)))
      produce(a,k,s.hasil,price,null,0)
      a.reserve=0
      return
    }
    if(!a.unlocked){assert.ok(graph(a,0,rng));return}
    if(a.alt) return work(a)
    if(a.circle){
      if(rng()<.32 && graph(a,0,rng)) return
      return work(a)
    }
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
    const first=a.claims++===0
    const k=key(first?(a.spec.alat??p.hadiahBuilder):p.bahanHadiah,0)
    ledger[k].gift++
    if(first && a.spec.alat){
      assert.ok(!a.tools[k])
      a.tools[k]={left:cfg.umur,price:0}
    } else plus(a.free,k)
  }
  function request(a){
    const cycle=partners[a.job], wanted=cycle[a.next]
    a.next=(a.next+1)%4
    const tahap=tahapHari(minta(),x.minta)
    tahapUji.undi[tahap]++
    if(!a.turns || a.alt || a.circle) return
    titipan.hadir++
    if(snack()>=x.titip*minat50(a,x)) return
    titipan.coba++
    const budget=a.cash-x.ongkos
    for(let i=0;i<4;i++){
      const job=cycle[(a.next+3+i)%4]
      assert.ok(job!==a.job && (i || job===wanted))
      const perlu=x.jumlah?.[job]??1
      const punya=k=>a.simpanan[k]??0
      if(budget<0){titipan.mahal++;return}
      const items=tersedia(byJob[job],tahap,market,a,perlu)
      let item=items.find(k=>punya(k)>=perlu)
      const sisaCukup=!!item
      if(!item){
        let offered=false,cukup=false
        const offers=[]
        for(const k of items){
          const {ada,terbaik}=pilihLot(market[k],a,perlu-punya(k),budget-cfg.kasMinimum,x.termurah)
          offered ||= ada
          if(terbaik) offers.push({k,...terbaik})
          else if(ada && !cukup) cukup=!!pilihLot(market[k],a,perlu-punya(k),Infinity,false).terbaik
        }
        if(!offered) continue
        if(!offers.length){titipan[cukup?'mahal':'kurang']++;return}
        const o=x.termurah?offers.reduce((b,o)=>o.harga<b.harga?o:b):offers[Math.floor(picks()*offers.length)]
        item=o.k
        assert.ok(o.harga<=budget-cfg.kasMinimum && o.harga===sum(o.lots.map(l=>l.n*l.price)))
        assert.ok(o.lots.every(l=>l.k===item && l.job===job && l.seller!==a))
        if(punya(item)) titipan.gabungan++
        if(o.lots.length===2) titipan.duaLot++
        for(const lot of o.lots){buy(a,lot,undefined,'titipan');titipan.unitBeli+=lot.n;plus(a.simpanan,item,lot.n)}
      } else titipan.dariSisa++
      assert.ok(punya(item)>=perlu && items.includes(item))
      if(!item.endsWith('/'+tahap)){
        assert.equal(items,byJob[job])
        tahapUji.lain++
        if(sisaCukup) tahapUji.sisaLain++
      }
      a.simpanan[item]-=perlu
      assert.notEqual(a.submitted,day)
      a.submitted=day
      trial?.action(a,4)
      ledger[item].deposit+=perlu;titipan.unit+=perlu
      if(i) titipan.ganti++
      titipan.isi++
      a.hadiahTitipan++
      book(a,'ongkos',x.ongkos)
      gain(a,x.expTitipan)
      a.playerXP+=x.expTitipan
      titipan.exp+=x.expTitipan
      return
    }
    titipan.kosong++
  }
  function belanjaToko(a,jenis,harga){
    trial?.action(a,5)
    assert.ok(a.cash-harga>=(trial && a.alt ? 0:300))
    book(a,'kosmetik',harga)
    belanja[jenis]+=harga
    a[jenis]++
  }
  function optional(a,dow){
    if(!x.pilihan || a.alt || !a.unlocked) return
    const {rumah:bekal,koleksi,besar}=x
    if(a.suka<bekal.suka && rumah()<bekal.minat*minat50(a,x) && a.cash>=bekal.harga[0]+bekal.sisa){
      assert.notEqual(a.hariBekal,day)
      a.hariBekal=day
      belanjaToko(a,'bekal',bekal.harga[0])
      gain(a,bekal.exp)
    }
    // Peluang melanjutkan pembelian berlaku per unit. Pemain memilih bendanya.
    if(a.suka<koleksi.suka){
      for(let i=0;i<koleksi.maks && a.cash>=koleksi.harga+koleksi.sisa && rumah()<koleksi.minat;i++)
        belanjaToko(a,'koleksi',koleksi.harga)
    }
    if(!dow && rumah()<besar.minat){
      const cost=besar.harga.findLast(h=>h+besar.sisa<=a.cash)
      if(cost) belanjaToko(a,'hiasan',cost)
    }
    if(!dow){
      const cost=cfg.kosmetik[a.cosmetic]
      if(choice()<cfg.minatKosmetik && a.cash>=cost+cfg.kasMinimum){
        book(a,'kosmetik',cost);belanja.lama+=cost;a.cosmetic++
      }
      if(choice()<cfg.minatPindah && !trial && a.cash>=cfg.hargaPindah+cfg.kasMinimum && day-a.changed>=7 && a.reached){
        book(a,'pindah',cfg.hargaPindah)
        switchJob(a,jobs[(jobs.indexOf(a.job)+1)%jobs.length])
      }
    }
    if(choice()<cfg.minatToko){
      const items=Object.keys(a.spec.bahan)
      const item=items[Math.floor(choice()*items.length)],k=key(item,0)
      const cost=2*Math.max(quote(0,supplier[item].hasil,wages[1]),10*(2+Math.floor(2/supplier[item].hasil)))
      if(a.cash>=cost+cfg.kasMinimum && !a.free[k] && !a.held[k]?.length){
        book(a,'toko',cost)
        ledger[k].store++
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
  function distribute(){
    function sell(a,b,price,reason){
      const lot=b.box[0]
      if(!lot || b.open>=20 || price<=charge(price) || price>a.cash) return false
      b.box.shift()
      const original=lot.price
      lot.price=price
      plus(b.own,lot.k)
      b.queue.push(lot)
      refresh(b)
      assert.ok(market[lot.k].includes(lot))
      buy(a,lot,undefined,reason)
      if(reason==='murah'){
        ledger[lot.k].relisted=(ledger[lot.k].relisted??0)+1
        a.queue.push({...lot,maker:b,seller:a,price:original,row:null})
        plus(a.own,lot.k)
        refresh(a)
      } else plus(a.kept,lot.k)
      return true
    }
    function outside(a,b,budget,minimum=0){
      let spent=0
      const basket=[]
      for(const k of keys){
        if(k.startsWith('baru/')) continue
        const lots=market[k]
        for(let i=0;i<lots.length && budget-spent>=2;){
          const l=lots[i]
          if(l.seller===a || l.seller===b || l.seller.alt || l.price*l.n>budget-spent){i++;continue}
          basket.push(l)
          spent+=l.price*l.n
          i++
        }
      }
      if(spent<minimum) return 0
      for(const l of basket){
        buy(a,l,undefined,'luar')
        plus(a.kept,l.k,l.n)
      }
      return spent
    }
    for(const a of active) refresh(a)
    trial.execute({sell,outside,belanjaToko,x})
    for(const a of active){
      a.queue.push(...a.box)
      for(const lot of a.box) plus(a.own,lot.k,1)
      a.box.length=0
      refresh(a)
      assert.ok(a.open<=20)
    }
  }
  for(day=1;day<=(trial?28:180);day++){
    const dow=(day-1)%7
    if(!dow){
      tahapUji.zona[tarif]++
      volume=0
    }
    const target=trial?size:30+Math.floor((size-30)*(day-1)/59)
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
    if(trial) trial.plan(active,day)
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
      a.graph=0;a.eligible=false
      if(!a.alt) belanja.hariAkun++
      if(a.turns) optional(a,dow)
      if(a.unlocked) request(a)
      if(a.turns && !a.circle) extra.shop(a)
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
    if(trial) distribute()
    if(alt && !noTransfer && (dow===6 || day===180)) transfer()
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
  assert.equal(dormant,sum(people.filter(a=>a.quit).map(a=>a.cash)))
  for(const a of people) assert.equal(a.cash,a.other+a.netSales-a.spent)
  assert.equal(sum(people.map(a=>a.cash)),net)
  assert.equal(sum(stats.map(s=>s.energy)),sum(jobs.map(j=>team[j].all.energy))+loss.workTotal+loss.practice)
  assert.equal(sum(jobs.map(j=>team[j].sold)),sum(sales.map((n,i)=>n*(i+1))))
  for(const a of people) for(const t of Object.values(a.paths)){
    assert.ok(t.level<=(t.tier?50:25) && t.tier<=1)
  }
  for(const k of keys){
    const t=ledger[k]
    const listed=sum(market[k].map(o=>o.n))
    assert.equal(stock[k],listed)
    const queued=sum(people.map(a=>sum(a.queue.filter(o=>o.k===k).map(o=>o.n))))
    assert.equal(t.made+(t.relisted??0),t.sold+listed+queued+t.retired,k+' produksi')
    const saved=sum(people.map(a=>a.simpanan[k]??0))
    titipan.sisa+=saved
    const held=sum(people.map(a=>k.startsWith('baru/')?a.rak[k.at(-1)]:
      (a.held[k]?.length??0)+(a.raw[k]??0)+(a.free[k]??0)+Number(!!a.tools[k])))
    const kept=trial?sum(people.map(a=>a.kept[k]??0)):0
    assert.equal(t.sold+t.gift+t.store,held+saved+t.used+t.study+t.deposit+t.transfer+kept+(t.relisted??0),k+' pemakaian')
  }
  assert.equal(titipan.coba,titipan.isi+titipan.mahal+titipan.kosong+titipan.kurang)
  assert.equal(titipan.exp,titipan.isi*x.expTitipan)
  assert.equal(titipan.unit,sum(Object.values(ledger).map(t=>t.deposit)))
  assert.equal(titipan.unitBeli,titipan.unit+titipan.sisa)
  assert.equal(total.ongkos,titipan.isi*x.ongkos)
  if(trial){
    for(const a of active){
      const count=keyed(keys,()=>0)
      let open=0
      for(const k of keys) for(const o of market[k]) if(o.seller===a){count[k]+=o.n;open++}
      for(const o of a.queue) count[o.k]+=o.n
      for(const k of keys) assert.equal(a.own[k]??0,count[k])
      assert.equal(a.open,open)
    }
    return trial.finish(active)
  }
  if(audit) audit(active)
  const hasil=evaluate({x,size,minat,seed,wages,weekly,snapshots,team,total,stats,net,dormant,people,active,
    replaced,missing,sales,exam,loss,alt})
  hasil.kas=keyed(jobs,j=>sum(active.filter(a=>a.job===j).map(a=>a.cash))/(net-dormant))
  hasil.data.minimum=Math.min(...Object.values(hasil.kas))
  if(diagnosis) for(const a of active){
    assert.equal(a.cash,a.other+a.netSales-a.spent)
    const r=diagnosis[a.job]??={akun:0,diBawah:0,jual:0,beli:0,lain:0,saldo:0}
    r.akun++
    if(hasil.kas[a.job]<.1) r.diBawah++
    r.jual+=a.netSales
    r.beli+=a.spent
    r.lain+=a.other
    r.saldo+=a.cash
  }
  // OQ-166 memakai saldo aktif. OQ-164 menambahkan uang yang dibawa pemain keluar.
  hasil.perubahan=weekly.slice(15).map((b,i)=>(b.money-weekly[i+11].money)/weekly[i+11].money)
  hasil.koreksi=weekly.slice(15).map((b,i)=>{
    const a=weekly[i+11]
    assert.equal(a.players,b.players)
    const keluar=sum(people.filter(u=>u.quit>(i+12)*7 && u.quit<=(i+16)*7).map(u=>u.cash))
    assert.equal(b.lost-a.lost,keluar)
    return (b.money+keluar-a.money)/a.money
  })
  hasil.tanpaPergi=Math.max(...hasil.koreksi.map(Math.abs))
  assert.equal(tahapUji.zona[5],26)
  assert.equal(total.kosmetik,belanja.bekal+belanja.koleksi+belanja.hiasan+belanja.lama)
  const jumlah=k=>sum(people.map(a=>a[k]))
  assert.equal(jumlah('bekal')*x.rumah.harga[0],belanja.bekal)
  assert.equal(jumlah('koleksi')*x.koleksi.harga,belanja.koleksi)
  assert.equal(jumlah('hadiahTitipan'),titipan.isi)
  assert.equal(belanja.hariAkun,sum(people.filter(a=>!a.alt).map(a=>(a.quit??181)-a.join)))
  hasil.belanja=belanja
  hasil.koleksi={beli:jumlah('koleksi'),titipan:jumlah('hadiahTitipan')}
  assert.equal(sum(Object.values(tahapUji.zona)),26)
  assert.equal(sum(Object.values(tahapUji.undi)),sum(people.map(a=>a.unlocked?(a.quit??181)-a.unlocked-1:0)))
  hasil.tahapUji=tahapUji
  hasil.titipan=titipan;hasil.asal=asal
  hasil.akun=keyed(jobs,j=>mean(active.filter(a=>a.job===j).map(a=>a.cash))*active.length/(net-dormant))
  return hasil
}
