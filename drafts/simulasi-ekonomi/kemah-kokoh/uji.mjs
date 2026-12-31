import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync} from 'node:fs'
import p from './parameter.json' with {type:'json'}
import old from '../kemah/parameter.json' with {type:'json'}
import boss from '../boss/parameter.json' with {type:'json'}
import {inputs,adaptive} from '../kemah/model.mjs'
import {population,design,assess} from './model.mjs'

const path=name=>new URL(name,import.meta.url)
export const read=name=>readFileSync(path(name),'utf8')
const hash=s=>createHash('sha256').update(s.replaceAll('\r\n','\n')).digest('hex')
const files=()=>Object.fromEntries(['parameter.json','model.mjs','uji.mjs','../kemah/model.mjs',
  '../kemah/parameter.json','../boss/pasar.mjs','../boss/peluang.mjs','../boss/beku.json',
  '../boss/parameter.json','../builder-inti/model.mjs'].map(f=>[f,hash(read(f))]))

function setup(train){
  const seed=train?p.latih:p.validasi
  const data=inputs(train)
  const meta={seeds:[seed,seed+1],markets:[...new Set(data.rows.map(r=>r.seed))],
    count:data.rows.length,cost:data.cost,saved:data.saved,input:hash(JSON.stringify(data))}
  const pops=old.minat.flatMap(m=>old.bocor.map(k=>population(data,seed,m,k)))
  return {data,meta,pops}
}

function compare(data,pops){
  const base={price:boss.kemah,w:0.04,l:0.2,stamp:false,board:false,pack:1,yield:boss.hasilResep}
  const variants={awal:base,resep:{...base,yield:p.hasilResep},
    cap:{...base,w:base.w*old.nilaiLangka/p.nilaiCap,stamp:true},
    papan:{...base,board:true},paket:{...base,pack:p.paket,price:p.paket*base.price}}
  return Object.entries(variants).map(([name,d])=>summary(name,d,data,pops))
}

function summary(name,d,data,pops){
  const {cases,fail,net,cash,gross}=assess(data,d,pops,1,0,p.pekan,p.pekan,true)
  const sample=x=>({orders:x.orders,sales:x.sales,used:x.used,stock:x.stock,profit:x.profit,
    lost:x.lost,batches:x.batches,extra:x.extra,worst:x.worst})
  return {name,d,fail,net,cash,gross,low:cases.slice(0,3).map(sample),medium:cases.slice(3,6).map(sample)}
}

function grid(data,pops){
  const results=[]
  for(const price of p.harga) for(const bonus of p.bonusPersen){
    const d=design(price,bonus)
    const rows=p.nilaiRelatif.flatMap(v=>p.sebaran.map(s=>assess(data,d,pops,v,s)))
    results.push({price,bonus,pass:rows.filter(x=>!x.fail.length).length,
      failures:rows.map(x=>x.fail.join('+')),sales:rows.map(x=>x.sold[2])})
  }
  return results
}

function block(price,bonus){
  return {prices:[price-1,price,price+1],bonuses:[bonus-0.5,bonus,bonus+0.5]}
}
function inside(r,b){return b.prices.includes(r.price)&&b.bonuses.includes(r.bonus)}

export function train(){
  const {data,meta,pops}=setup(true)
  const separate=compare(data,pops)
  const survey=grid(data,pops)
  const blocks=[]
  for(const bonus of p.bonusPersen.slice(1,-1)) for(const price of p.harga.slice(1,-1)){
    const b=block(price,bonus)
    const score=survey.filter(r=>inside(r,b)).reduce((s,r)=>s+r.pass,0)
    blocks.push({price,bonus,score})
  }
  const {price,bonus,score}=blocks.sort((a,b)=>b.score-a.score)[0]
  const d=design(price,bonus)
  const variants={gabungan:d,tanpaResep:{...d,yield:boss.hasilResep},
    tanpaCap:{...d,stamp:false,w:d.w*p.nilaiCap/old.nilaiLangka},tanpaPapan:{...d,board:false},
    satuan:{...d,pack:1,price:old.potongan+1}}
  const effects=Object.entries(variants).map(([name,v])=>summary(name,v,data,pops))
  return {files:files(),meta,separate,effects,survey,blocks,selected:{d,price,bonus,score,...block(price,bonus)}}
}

export function validate(frozen){
  assert.deepEqual(files(),frozen.files)
  const {data,meta,pops}=setup(false)
  const seeds=[...meta.seeds,...meta.markets,...frozen.meta.seeds,...frozen.meta.markets]
  assert.equal(new Set(seeds).size,seeds.length)
  const selected=frozen.selected
  const {d}=selected
  const survey=grid(data,pops)
  const rows=[],checks=[]
  for(const {price,bonus} of survey.filter(r=>inside(r,selected))){
    const test=design(price,bonus)
    for(const scale of p.nilaiRelatif) for(const spread of p.sebaran){
      const result=assess(data,test,pops,scale,spread)
      const brief=assess(data,test,pops,scale,spread,p.pendek)
      rows.push({price,bonus,...result,shortFail:brief.fail,shortSales:brief.sold})
      for(const taste of new Set([1-spread,1+spread])){
        const policies=adaptive(data,{...test,price:price/test.pack,value:scale*taste*p.nilaiCap})
        const cheap=policies.map(x=>x.policy.findIndex(y=>y.i===0))
        const deliberate=policies.some(x=>x.policy.some(y=>y.mode!=='baca'))
        checks.push({cheap,deliberate})
      }
    }
  }
  const central=p.sebaran.map(s=>assess(data,d,pops,1,s,p.pekan,p.pekan,true))
  const short=[p.pendek,p.pekan].map(plan=>{
    const x=assess(data,d,pops,1,p.sebaran[1],p.pendek,plan,true)
    const {lots,...sample}=x.cases[5]
    return {plan,sample,fail:x.fail}
  })
  const edges=[[selected.prices[0]-1,selected.bonus],[selected.prices.at(-1)+1,selected.bonus],
    [selected.prices.at(-1),selected.bonuses[0]-0.5],[selected.prices[0],selected.bonuses.at(-1)+0.5]]
    .map(([price,bonus])=>({price,bonus,tests:p.nilaiRelatif.flatMap(v=>p.sebaran.map(s=>
      assess(data,design(price,bonus),pops,v,s)))}))
  return {meta,selected,survey,rows,central,short,edges,
    cheap:[...new Set(checks.map(x=>x.cheap.join('/')))],deliberate:checks.filter(x=>x.deliberate).length}
}

if(process.argv[1]===import.meta.filename){
  const write=(name,obj)=>writeFileSync(path(name),JSON.stringify(obj,null,2)+'\n',{flag:'wx'})
  if(process.argv[2]==='latih')write('beku.json',train())
  if(process.argv[2]==='validasi')write('hasil-uji.json',validate(JSON.parse(read('beku.json'))))
}
