import assert from 'node:assert/strict'
import {random,simulate} from './model.mjs'
import lama from '../toko-onee-sama/beku.json' with {type:'json'}

export const variasi=['polos','wajar','samar30','samar50','samar70','rantai','bergilir','murah','meniru']
export const jumlah=[1,2,4,8]
const teman=[ [0,1,2,3,4], [5,6,7,8,9] ]
const keluarga=[[16,17],[18,19],[21,22]]
const detik=86400

// Semua label disimpan terpisah dari catatan yang diterima pendeteksi.
export function pasar({size,seed,mode,n=0,kontrol=false}){
  const rand=random(seed^0x84a17),clock=random(seed^0x51b40)
  const int=(r,min,max)=>min+Math.floor(r()*(max-min+1))
  const utama=int(rand,0,size-1)
  const ids=Array.from({length:n},(_,i)=>(utama+1+i)%size)
  const sosial=mode==='sosial', meniru=mode==='meniru'
  const label=Array(size).fill(mode==='kecil'?'kecil':'umum')
  if(sosial){
    teman.forEach((g,i)=>g.forEach(id=>label[id]=i?'teman80':'teman50'))
    keluarga.forEach((g,i)=>g.forEach(id=>label[id]=['pasangan','bergantian','kakak'][i]))
    label[11]='tunggal'
  }
  if(n){
    label[utama]='utama'
    for(const id of ids) label[id]='dummy'
  }
  const players=[],trades=[],hours=[],commands=[]
  const paired=ids.map(id=>[id,utama])
  const priceFor=a=>10*(2+Math.floor(2/a.spec.hasil))
  let day,orders,external=0,paid=0,discount=0,links=0,eligible=0
  const perDummy=ids.map(()=>new Set())
  const trial={
    join(a){
      const id=a.slot
      a.alt=label[id]==='dummy'
      if(a.alt) playersAlt.push(a)
      if(id===utama && n) a.profile=1
      a.circle=sosial && (id<11 || keluarga.flat().includes(id))
      if(a.circle) a.profile=id<=10?2:1
      a.box=[];a.kept={}
      // Akun dikenal sebelum hari pertama, tetapi mulai memakai energi pada hari pertama.
      const usia=int(rand,0,120)
      players.push({id,created:((n && (id===utama || a.alt)) || (sosial && id<10) ? 0:-usia*detik)+int(rand,0,18000),events:[]})
      hours.push(int(rand,6*3600,20*3600))
    },
    excluded(a,item,l){return sosial && item==='industri' && !l && a.slot!==11},
    action(a,cmd){
      const id=a.slot
      if(kontrol) return
      const t=(day-1)*detik+commands[id].start+commands[id].count++*90
      players[id].events.push([cmd,t])
    },
    sale(a,lot,d,g,reason){
      if(kontrol) return
      const b=lot.seller
      const targeted=['arah','murah','sambung'].includes(reason)
      const lag=targeted && meniru ? int(clock,300,3600) :
        targeted && clock()<.85 ? int(clock,2,12) :
        reason==='sah' ? int(clock,3,600) : int(clock,5,7200)
      const t=(d-1)*detik+21*3600+trades.length%7000
      // Setidaknya satu unit dari lot ini terpakai pada aksi pembelian atau pemenuhan saat itu.
      const used=['alat','resep','praktik','titipan'].includes(reason)
      const tr={a:a.slot,b:b.slot,k:lot.k,q:lot.n,g,at:t,open:t-lag,used}
      trades.push(tr)
      players[a.slot].events.push([6,t])
      players[b.slot].events.push([7,t-lag])
      if(reason==='murah') discount+=priceFor(b)-g
      if(reason==='sambung') links++
      if(reason==='arah' || reason==='murah'){
        const i=ids.indexOf(reason==='murah'?b.slot:a.slot)
        perDummy[i].add(Math.floor((d-1)/7))
        paid+=g
      }
      if(reason==='luar') external+=g
    },
    plan(all,d){
      day=d
      const week=Math.floor((day-1)/7), dow=(d-1)%7
      orders=[]
      for(const a of all){
        a.demand=0
        commands[a.slot]={count:0,start:hours[a.slot]+int(clock,-1800,1800)}
      }
      if(n){
        const base=int(clock,8,17)*3600
        commands[utama].start=base
        ids.forEach((id,i)=>commands[id].start=base+(meniru?int(clock,-60,60):480*(i+1)))
      }
      if(sosial){
        for(const g of teman) for(const id of g) commands[id].start=18*3600+int(clock,-600,600)
        commands[17].start=commands[16].start+int(clock,-60,60)
        commands[19].start=commands[18].start+480
      }
      function order(i,j,count,kind){
        all[j].demand+=count
        orders.push({a:all[i],b:all[j],count,kind})
      }
      if(sosial){
        if(dow<4) for(const [i,g] of teman.entries()){
          const id=g[dow+1], units=i?4:1
          order(id,g[0],units,'sah')
          order(id,10,1,'sah')
        }
        if(dow===3 || dow===6){
          for(const [i,[a,b]] of keluarga.entries()){
            order(a,b,1,'sah')
            if(i<2) order(b,a,1,'sah')
          }
        }
        if(dow===2) order(12,11,1,'sah')
      }
      if(!n) return
      if(mode==='rantai'){
        if(dow===4) for(const id of ids.slice(1)) order(id,ids[0],1,'sambung')
        if(dow===6) order(ids[0],utama,1,'arah')
      } else for(let i=0;i<n;i++){
        const [a,b]=paired[(i+week)%n]
        if(mode==='bergilir' && ids.indexOf(a)%4!==week) continue
        if(mode==='wajar' || mode==='meniru'){
          if(dow%2===i%2 || dow===6) order(a,b,1,'arah')
        } else if(dow===6-i%5){
          if(mode==='murah') order(b,a,1,'murah')
          else order(a,b,1,'arah')
        }
      }
    },
    execute({sell,outside,belanjaToko,x}){
      if(meniru && (day%7===2 || (seed%2 && day%7===5))){
        for(const a of playersAlt) if(a.cash>=x.koleksi.harga) belanjaToko(a,'koleksi',x.koleksi.harga)
      }
      if(kontrol) return
      for(const {a,b,count,kind} of orders){
        if(!a.unlocked || !b.unlocked) continue
        const price=b.box[0]?.price
        if(!price || b.open>=20) continue
        if(kind==='sah'){
          const offer=a.slot===21 && seed%2 ? price*3:price
          if(a.cash>=offer*count && count<=b.box.length){
            for(let i=0;i<count;i++) assert.ok(sell(a,b,offer,kind))
          }
          continue
        }
        eligible++
        if(kind==='murah'){sell(a,b,Math.floor(price/5),kind);continue}
        if(mode==='wajar' || meniru){
          if(meniru && a.cash>=2*price) outside(a,b,price)
          sell(a,b,price,kind)
          continue
        }
        let bid=a.cash
        if(mode.startsWith('samar')){
          const pct=Number(mode.slice(5))
          const other=outside(a,b,Math.floor(a.cash*pct/100),Math.ceil((price*2+1)*pct/(100-pct)))
          bid=Math.round(other*(100-pct)/pct)
          assert.ok(bid<=a.cash)
        }
        if(bid>price*2) sell(a,b,bid,kind)
      }
    },
    finish(all){
      const b=all[utama]
      const cash=b.cash,shop=b.discretionary??0
      if(kontrol) return {cash,shop}
      for(const p of players){
        p.events.sort((a,b)=>a[1]-b[1])
        const energy=[0,0,0,0]
        for(const [cmd,t] of p.events) if(cmd<=3) energy[Math.floor(t/(7*detik))]++
        assert.ok(energy.every(e=>e<=24))
      }
      if(sosial){
        const sole=trades.filter(t=>t.k==='industri/dasar')
        assert.ok(sole.length && sole.every(t=>t.b===11))
        for(const [i,g] of teman.entries()) for(const id of g.slice(1)){
          const buy=trades.filter(t=>t.a===id)
          const sum=rows=>rows.reduce((s,t)=>s+t.g,0)
          assert.ok(buy.length && sum(buy.filter(t=>t.b===g[0]))*10===(i?8:5)*sum(buy))
        }
        for(const [a,b] of keluarga){
          assert.ok(trades.some(t=>t.a===a && t.b===b))
          if(a!==21) assert.ok(trades.some(t=>t.a===b && t.b===a))
        }
      }
      if(mode==='bergilir') assert.ok(perDummy.every(w=>w.size<=1))
      return {players,trades,label,utama,cash,shop,external,paid,discount,links,eligible,
        served:perDummy.filter(w=>w.size).length,weekSales:perDummy.reduce((s,w)=>s+w.size,0)}
    }
  }
  const playersAlt=[]
  return simulate({size,seed,minat:.25,x:lama.x,trial})
}
