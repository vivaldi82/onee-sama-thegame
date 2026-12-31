import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync} from 'node:fs'
import p from './parameter.json' with {type:'json'}
import s from '../kemah/parameter.json' with {type:'json'}
import {setup,screen,test,policies,horizons,values} from './model.mjs'

const path=name=>new URL(name,import.meta.url)
export const read=name=>readFileSync(path(name),'utf8')
const hash=str=>createHash('sha256').update(str.replaceAll('\r\n','\n')).digest('hex')
const files=()=>Object.fromEntries(['parameter.json','model.mjs','uji.mjs','../kemah-kokoh/model.mjs',
  '../kemah-kokoh/parameter.json','../kemah/model.mjs','../kemah/parameter.json','../boss/pasar.mjs',
  '../boss/peluang.mjs','../boss/beku.json','../boss/parameter.json','../builder-inti/model.mjs']
  .map(f=>[f,hash(read(f))]))

function score(ctx,d){
  const hard=test(ctx,d,d.prices[2],d.bonuses[0],values[1][0],values[1][1],horizons[0])
  if(hard.fail.length) return {d,failed:hard.fail}
  let active=Infinity
  for(const price of d.prices) for(const bonus of d.bonuses) for(const [v,a] of values)
    for(const h of horizons){
      const x=test(ctx,d,price,bonus,v,a,h,true)
      if(x.fail.length) return {d,failed:x.fail}
      active=Math.min(active,...x.cases.filter(c=>c.interest===s.minat[1]).map(c=>c.active))
    }
  return {d,active}
}

export function train(){
  const ctx=setup(true)
  const survey=[],selected=[]
  for(const save of p.selamatPerSeribu){
    const results=[]
    for(const pack of p.isi){
      const {candidates,...limits}=screen(ctx,pack,save)
      const scores=candidates.map(d=>score(ctx,d))
      const passed=scores.filter(r=>r.active)
      survey.push({...limits,screened:candidates.length,passed:passed.length,
        byOrders:[...new Set(candidates.map(c=>c.orders))].map(n=>({
          orders:n,checked:scores.filter(r=>r.d.orders===n).length,passed:passed.filter(r=>r.d.orders===n).length
        }))})
      results.push(...passed)
    }
    results.sort((a,b)=>b.active-a.active || a.d.orders-b.d.orders ||
      a.d.prices[1]-b.d.prices[1] || a.d.bonuses[1]-b.d.bonuses[1])
    assert.ok(results.length)
    selected.push(results[0])
  }
  return {files:files(),input:hash(JSON.stringify(ctx.data)),meta:ctx.meta,survey,selected}
}

function run(ctx,d){
  const [lo,mid,hi]=d.prices,[weak,base,strong]=d.bonuses
  const rows=[],central=[],edges=[]
  for(const h of horizons){
    for(const price of d.prices) for(const bonus of d.bonuses) for(const [v,a] of values){
      const detail=price===mid && bonus===base && v===1
      const {cases,...row}=test(ctx,d,price,bonus,v,a,h,detail)
      rows.push(row)
      if(detail) central.push({weeks:h,spread:a,cases})
    }
    const outside=[[2*lo-mid,strong],[2*hi-mid,weak],[lo-1,strong],[hi+1,weak],
      [hi,2*weak-base],[lo,2*strong-base]]
    for(const [price,bonus] of outside){
      const tests=values.map(([v,a])=>test(ctx,d,price,bonus,v,a,h))
      edges.push({weeks:h,price,bonus,failed:tests.filter(x=>x.fail.length).length,
        why:[...new Set(tests.flatMap(x=>x.fail))],peak:Math.max(...tests.map(x=>x.net)),
        floor:Math.min(...tests.map(x=>x.first)),full:tests[0].full})
    }
  }
  return {d,rows,central,edges,...policies(ctx,d)}
}

export function validate(frozen){
  assert.deepEqual(frozen.files,files())
  const ctx=setup(false)
  const seeds=[frozen.meta,ctx.meta].flatMap(x=>[...x.markets,...x.seeds])
  assert.equal(new Set(seeds).size,seeds.length)
  assert.ok(frozen.selected.length<=2)
  return {input:hash(JSON.stringify(ctx.data)),meta:ctx.meta,results:frozen.selected.map(x=>run(ctx,x.d))}
}

if(process.argv[1]===import.meta.filename){
  const write=(name,obj)=>writeFileSync(path(name),JSON.stringify(obj,null,2)+'\n',{flag:'wx'})
  if(process.argv[2]==='latih')write('beku.json',train())
  if(process.argv[2]==='validasi')write('hasil-uji.json',validate(JSON.parse(read('beku.json'))))
}
