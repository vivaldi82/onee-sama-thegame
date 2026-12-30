import config from './parameter.json' with {type:'json'}
import { jobs } from '../lanjutan/model.mjs'
const a=config.ASUMSI
export function grid(all) {
  const fields={...a.alat}
  if (all) for (const job of jobs) if (!['Blacksmith','Builder'].includes(job)) {
    for (const [name,values] of Object.entries(a.pemasok)) fields[name+job]=values
  }
  return fields
}
const rank = (a,b) => b.sehat-a.sehat || a.penalty-b.penalty
function pool(rounds) {
  const options=rounds.filter(r=>!r.name.startsWith('rentang')).flatMap(r=>r.options)
  const unique=new Map()
  for (const o of options) {
    const key=Object.keys(grid(true)).map(k=>value(o.x,k)).join('/')
    if (!unique.has(key)) unique.set(key,o)
  }
  return [...unique.values()].filter(o=>['uang','event','pasar'].every(k=>o.checks[k]===o.n)).sort(rank)
}
export function reserve(rounds) {
  return pool(rounds).slice(0,a.induk).map(o=>o.x)
}
export function choose(rounds) {
  const base=rounds[0].options[0]
  const eligible=pool(rounds).filter(o=>o!==base)
  const [first,...rest]=eligible
  const burden=o=>Math.max(0,...jobs.map(j=>o.proporsi[j]-base.proporsi[j]))
  const second=rest
    .sort((a,b)=>burden(a)-burden(b)||a.gagal-b.gagal||rank(a,b))[0]
  return [first.x,second.x]
}
function value(x,k) {
  if (x[k]!==undefined) return x[k]
  if (k.startsWith('umur')) return x.pemakaianBaru
  if (k.startsWith('energi')) return x.energiAlat
  return k.startsWith('tambahan') ? 0 : 1
}
export function neighbors(parents,fields) {
  const choices=new Map()
  for (const x of parents) for (const [k,list] of Object.entries(fields)) {
    for (const v of list) if (v!==value(x,k)) {
      const y={...x,[k]:v}
      choices.set(Object.keys(fields).map(k=>value(y,k)).join('/'),y)
    }
  }
  return [...choices.values()]
}
export function sample(parents,fields,n) {
  let seed=a.acak
  function draw() {
    seed^=seed<<13
    seed^=seed>>>17
    seed^=seed<<5
    return (seed>>>0)/2**32
  }
  return Array.from({length:n},(_,i)=>{
    const x={...parents[i%parents.length]}
    for (const [k,list] of Object.entries(fields)) {
      if (draw()<0.5) x[k]=list[Math.floor(draw()*list.length)]
    }
    return x
  })
}
