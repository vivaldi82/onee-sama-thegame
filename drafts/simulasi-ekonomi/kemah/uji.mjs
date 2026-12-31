import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync} from 'node:fs'
import p from './parameter.json' with {type:'json'}
import b from '../boss/parameter.json' with {type:'json'}
import B1 from '../boss/beku.json' with {type:'json'}
import {random} from '../builder-inti/model.mjs'
import {range,sizes} from '../boss/peluang.mjs'
import {inputs,chances,design,terms,assess,safeguards,trade,parties,cheap,adaptive} from './model.mjs'

const path=name=>new URL(name,import.meta.url)
const read=name=>readFileSync(path(name),'utf8')
function fingerprint(){
  const files=['model.mjs','parameter.json','uji.mjs','../boss/beku.json',
    '../boss/parameter.json','../boss/peluang.mjs','../boss/pasar.mjs','../builder-inti/model.mjs']
  return Object.fromEntries(files.map(f=>[f,createHash('sha256').update(read(f).replaceAll('\r\n','\n')).digest('hex')]))
}

function sample(data,d,config){
  const {benih,sampel:N}=config
  const rng=random(benih)
  const stats=[]
  let maxError=0,count=0
  function check(observed,target,variance=target*(1-target)){
    const tolerance=6*Math.sqrt(variance/N)+1/N
    const error=Math.abs(observed-target)/tolerance
    assert.ok(error<=1,JSON.stringify({observed,target,tolerance}))
    maxError=Math.max(maxError,error)
    count++
  }
  const {solo}=safeguards(data,d)
  for(const n of sizes) for(const known of p.bocor) for(const i of range(3)){
    const wins=chances(i,known,n)
    const t=terms(data,d,wins[0])
    let won=0,extra=0,jewel=0,alchemy=0,cost=0,plain=0
    for(let j=0;j<N;j++){
      let k=0
      do {
        let hits=known
        for(let r=known;r<3;r++){
          const votes=[0,0,0]
          for(let a=0;a<n;a++) votes[rng()<b.akurasi[i]?0:rng()<.5?1:2]++
          const top=Math.max(...votes)
          if(votes[0]===top && rng()<1/votes.filter(v=>v===top).length) hits++
        }
        const roll=b.dasar+b.mutu[i]+b.tepat*hits+b.anggotaEkstra*(n-1)+B1.step*k
        const win=rng()*100<Math.min(b.maksimum,roll)
        const bonus=win && rng()<d.w
        const save=!win && rng()<d.l ? (rng()<.5?1:2) : 0
        if(!k){
          won+=Number(win)
          extra+=Number(bonus)
          jewel+=Number(save===1)
          alchemy+=Number(save===2)
        }
        if(n===1){
          const buy=terms(data,d,wins[Math.min(k,wins.length-1)]).buy
          plain+=data.cost[i]
          cost+=data.cost[i]+(buy?d.price-(save?data.prices[save]:0):0)
        }
        if(win) break
        k++
      } while(n===1)
    }
    check(won/N,wins[0])
    check(extra/N,t.extra)
    check(jewel/N,t.saved/2)
    check(alchemy/N,t.saved/2)
    if(n===1){
      const g=solo.find(r=>r.known===known && r.i===i)
      const bound=(data.cost[i]+d.price)**2*(2-g.win)/g.win**2
      check(cost/N,g.withCamp,bound)
      check(plain/N,g.no,bound)
    }
    stats.push([n,known,i,won,extra,jewel,alchemy])
  }
  return {benih,N,count,maxError,stats}
}

export function train(){
  const data=inputs(true)
  const seed=p.latih.benih+1
  const grid=[]
  for(const kind of ['langka','biasa']) for(const w of p.ujiMenang) for(const l of p.ujiKalah){
    if(!w && (!l || kind==='biasa')) continue
    grid.push(assess(data,design(w,l,kind),seed))
  }
  const selected=grid.filter(r=>!r.fail.length).sort((a,b)=>a.d.w-b.d.w || a.d.l-b.d.l)[0]
  assert.ok(selected)
  return {files:fingerprint(),marketSeeds:[...new Set(data.rows.map(r=>r.seed))],seed,grid,
    selected:selected.d,mc:sample(data,selected.d,p.latih)}
}

export function validate(frozen){
  assert.deepEqual(fingerprint(),frozen.files)
  const d=frozen.selected
  const data=inputs(false)
  const seed=p.validasi.benih+1
  const marketSeeds=[...new Set(data.rows.map(r=>r.seed))]
  assert.ok(!marketSeeds.some(s=>frozen.marketSeeds.includes(s)))
  assert.equal(new Set([seed,seed-1,frozen.seed,frozen.seed-1]).size,4)
  const cases=p.minat.flatMap(m=>p.bocor.map(k=>trade(data,d,seed,k,m)))
  const stress=[design(d.w,d.l,'biasa'),design(d.w,d.l,'langka',3),
    design(d.w,d.l,'langka',2,45),design(d.w,d.l,'langka',2,75)]
    .map(test=>({test,guard:safeguards(data,test).fail,results:p.bocor.map(k=>
      trade(data,test,seed,k,p.minat[1],p.lagaPerPekan,true))}))
  return {d,seed,marketSeeds,markets:data.rows.length,prices:data.prices,cost:data.cost,saved:data.saved,
    verdict:assess(data,d,seed),limits:safeguards(data,d),cases,stress,
    party:parties(data,d),cheap:cheap(data,d),adaptive:adaptive(data,d),mc:sample(data,d,p.validasi)}
}

if(process.argv[1]===import.meta.filename){
  const write=(file,data)=>writeFileSync(path(file),JSON.stringify(data,null,2)+'\n',{flag:'wx'})
  if(process.argv[2]==='latih') write('beku.json',train())
  if(process.argv[2]==='validasi') write('hasil-uji.json',validate(JSON.parse(read('beku.json'))))
}
