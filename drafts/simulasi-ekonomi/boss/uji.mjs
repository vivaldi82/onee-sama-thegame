import assert from 'node:assert/strict'
import {random} from '../builder-inti/model.mjs'
import p from './parameter.json' with {type:'json'}
import {tune,study,range,mean} from './peluang.mjs'
import {markets,economy} from './pasar.mjs'

function simulate(seed,step,exact,costs,n) {
  const draw=random(seed)
  const checks=[]
  function check(key,observed,target,variance=target*(1-target)){
    const limit=6*Math.sqrt(Math.max(0,variance)/n)+1/n
    assert.ok(Math.abs(observed-target)<=limit,JSON.stringify({key,observed,target,limit}))
    checks.push({key,observed,target,limit})
  }
  function fight(base,k,hits,camp){
    const score=Math.min(hits+Number(camp),3)
    return draw()*100<Math.min(p.maksimum,base+score*p.tepat+k*step)
  }
  for(const leak of [false,true]){
    const means=[],variances=[]
    for(const [i,a] of p.akurasi.entries()){
      const acc=leak?1:a
      let first=0,total=0,squares=0,lost=0,tries=0,sets=0
      for(let j=0;j<n;j++){
        let wins=0,k=0
        for(let t=0;t<10||!wins;t++){
          const hits=Number(draw()<acc)+Number(draw()<acc)+Number(draw()<acc)
          if(!wins){
            tries++
            if(t%p.umur[i]===0) sets++
          }
          if(fight(p.dasar+p.mutu[i],k,hits,i===2)){
            if(!t) first++
            k=0
            wins++
          } else k++
          if(t===4 && !wins) lost++
          if(t===9){total+=wins;squares+=wins*wins}
        }
      }
      const [one,ten]=exact.variance.filter(r=>r.leak===leak).map(r=>r.groups[i])
      const key=String(i)+(leak?'-bocor':'')
      check(key+' awal',first/n,one.avg)
      check(key+' sepuluh',total/n,ten.avg,ten.variance)
      means.push(total/n)
      variances.push(squares/n-(total/n)**2)
      if(!leak){
        const target=tune().rows.find(x=>x.step===step).groups[i]
        check(key+' lima kalah',lost/n,target.loss[4])
        const g=costs.groups[i]
        const bound=(1-one.avg)*(2-one.avg)/one.avg**2
        check(key+' biaya',tries/n*g.expense,g.first,bound*g.expense**2)
        const consume=g.expense-g.full/p.umur[i]
        const cash=(consume*tries+sets*g.full)/n
        check(key+' belanja',cash,g.cash,bound*(consume+g.full)**2)
      }
    }
    const between=mean(means.map(x=>(x-mean(means))**2))
    const share=between/(between+mean(variances))
    check('porsi 10 '+leak,share,exact.variance.find(r=>r.leak===leak&&r.n===10).share,1)
  }
  for(const row of exact.leaked) {
    let wins=0
    for(let j=0;j<n;j++){
      let hits=row.known
      for(let i=hits;i<3;i++) hits+=Number(draw()<1/3)
      if(fight(p.dasar,0,hits,false)) wins++
    }
    check('bocor '+row.known,wins/n,row.byQuality[0])
  }
  for(const row of exact.party) {
    const {n:size,label}=row
    if(size===1) continue
    const weak=label.includes('lemah')
    const lower=weak||label==='mutu rendah'
    const acc=range(size).map(i=>label==='tebak'||(i===0&&weak)?1/3:
      label==='tahu'||(i===0&&label.endsWith('ketua tahu'))?1:.8)
    const rate=p.waktuDetikDanRespons.find(([s])=>label===s+' detik')?.[1]??1
    const base=p.dasar+p.anggotaEkstra*(size-1)+(label==='tebak'?0:p.mutu[1]*(size-Number(lower))/size)
    const k=label==='kalah tiga satu'?3/size:0
    let wins=0,withCamp=0
    for(let j=0;j<n;j++){
      let hits=0,errors=0
      for(let r=0;r<3;r++){
        const votes=[0,0,0]
        let leader=-1
        for(let i=0;i<size;i++){
          if(label==='diam semua'||(i===0&&label==='diam satu')||draw()>=rate) continue
          const choice=draw()<acc[i]?0:draw()<.5?1:2
          votes[choice]++
          if(!i) leader=choice
        }
        const max=Math.max(...votes)
        if(!max) continue
        let chosen=-1,tied=0
        for(let b=0;b<3;b++) if(votes[b]===max && draw()<1/++tied) chosen=b
        if(label.startsWith('ketua') && votes[leader]===max) chosen=leader
        if(chosen===0) hits++
        else errors++
      }
      const roll=draw()*100
      const points=base+k*step+p.tepat*hits
      if(roll<Math.min(p.maksimum,points)) wins++
      if(roll<Math.min(p.maksimum,points+(errors?p.tepat:0))) withCamp++
    }
    check(size+' '+label,wins/n,row.win)
    check(size+' '+label+' kemah',withCamp/n,row.camp)
  }
  return {seed,n,checks}
}

export function run(train) {
  const tuning=tune()
  const step=tuning.step
  const exact=study(step)
  const seed=train?p.penalaan:p.validasi
  const marketSeed=seed+1
  const trade=economy(markets(train),step,marketSeed)
  const mc=simulate(seed,step,exact,trade.costs[0],train?p.sampel/5:p.sampel)
  return {tuning,exact,marketSeed,trade,mc}
}

if(process.argv[1]===import.meta.filename){
  const {mc,trade}=run(true)
  console.log('Penalaan',mc.seed,mc.n,mc.checks.length,'perbandingan, penjualan',trade.main.map(r=>r.units))
}
