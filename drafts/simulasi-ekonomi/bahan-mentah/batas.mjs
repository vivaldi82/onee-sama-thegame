import {sum,pass,limit,main,rate,match,profit,warning,rule,a} from './rencana.mjs'
import {g} from '../lanjutan/model.mjs'

export function measures(runs,controls) {
  const ok=(t,i)=>t.sehat && profit(t) && match(t,controls[i]) && !warning(t)
  return [pass(runs,t=>rate(t.team.Builder)>=rule.lakuMin),pass(runs,profit),
    pass(runs,t=>t.sehat),pass(runs,(t,i)=>match(t,controls[i])),pass(runs,t=>!warning(t)),pass(runs,ok)]
}

export function prices(runs,x) {
  const goods=[...x.barang].filter(k=>runs.some(t=>t.baru.stats[k].beli))
  const upper=goods.map(k=>Math.ceil(Math.min(...runs.map(t=>{
    const s=t.baru.stats[k]
    if (!s.beli) return Infinity
    const value=x['harga'+k]+s.minimal
    return k==='K'||k==='B'?Math.min(value,s.nyata/s.beli):value
  })))-1)
  let choices=[[]]
  for (const cap of upper) {
    if (!Number.isFinite(cap)) throw Error('Barang tanpa penjualan')
    choices=choices.flatMap(list=>Array.from({length:Math.max(0,cap-x.biaya)},(_,i)=>[...list,x.biaya+i+1]))
  }
  let best=0,possible=0
  const worst=Array(runs.length).fill(Infinity)
  for (const choice of choices) {
    const spreads=runs.map((t,i)=>{
      const incomes=Object.entries(t.team).map(([job,z])=>{
        const delta=sum(goods,(k)=>{
          const sold=job==='Builder'?t.baru.stats[k].beli:0
          return (choice[goods.indexOf(k)]-x['harga'+k])*(sold-z.baru[k])
        })
        return (z.kas+delta)/z.energi
      })
      const spread=Math.max(...incomes)-Math.min(...incomes)
      worst[i]=Math.min(worst[i],spread)
      return spread
    })
    best=Math.max(best,pass(spreads,(v,i)=>v<=limit(runs[i])))
  }
  possible=pass(worst,(v,i)=>v<=limit(runs[i]))
  return {goods:goods.join(''),upper,n:choices.length,best,possible,bound:Math.max(...worst)}
}

export function diagnosis(raw,id) {
  const rows=raw.filter(b=>b.label==='utama'&&b.id===id)
  const runs=rows.flatMap(b=>b.runs.filter(main))
  const result=[]
  for (const job in runs[0].team) {
    const totals={job,empty:0,deficit:0,consistent:0,sporadic:0,need:0,max:0,miss:0,groups:[]}
    for(const row of rows) for(const size of ['sedang','besar']) {
      const tests=row.runs.filter(t=>main(t)&&t.size===size)
      for(const t of tests) {
        const z=t.team[job]
        totals.miss+=Math.max(0,Math.ceil(rule.terpenuhiMin*z.niat)-z.tercapai)
      }
      for(const tier of g.keahlian) {
        const fail=pass(tests,t=>{
          const r=t.rincian[job+'/'+tier]
          if (r.tambahan===null) totals.empty++
          if (r.tambahan>0) {totals.deficit++;totals.need+=r.tambahan}
          return r.tambahan!==0
        })
        if (fail) {
          totals.max=Math.max(totals.max,fail)
          totals[fail>=a.konsisten?'consistent':'sporadic']++
          totals.groups.push([row.x.minat,size,tier,fail])
        }
      }
    }
    result.push(totals)
  }
  return result
}
