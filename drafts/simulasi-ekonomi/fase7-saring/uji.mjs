import assert from 'node:assert/strict'
export const sum=xs=>xs.reduce((s,n)=>s+n,0)
export const mean=xs=>sum(xs)/xs.length
export function median(xs){
  const a=xs.slice().sort((a,b)=>a-b)
  return (a[Math.floor((a.length-1)/2)]+a[Math.floor(a.length/2)])/2
}
const net=r=>r.energy?(r.received-r.cost10/10)/r.energy:null
const income=t=>t.work+t.onee
const sinks=t=>t.pasar+t.toko+t.kosmetik+t.pindah+t.jajan
export function evaluate({x,size,minat,seed,wages,weekly,snapshots,team,total,stats,net:money,dormant,people,active,
    replaced,missing,sales,exam,loss,alt}){
  assert.equal(money,total.quest+total.hadiah+income(total)-sinks(total))
  for(const k of Object.keys(total)) assert.equal(total[k],sum(stats.map(s=>s[k])))
  const drift=[],ratios=[]
  for(let i=11;i<weekly.length;i++){
    const a=weekly[i-4],b=weekly[i]
    drift.push((b.money*a.players)/(a.money*b.players)-1)
    ratios.push((sinks(b)-sinks(a))/(income(b)-income(a)))
  }
  assert.equal(drift.length,14)
  // OQ-022: nilai antarpemain dibagi antarpemain ditambah uang masuk dan keluar.
  const zero=Object.fromEntries(Object.keys(total).map(k=>[k,0]))
  const flows=weekly.map((w,i)=>{
    const b=weekly[i-1]??zero, cut=w.pasar-b.pasar, v=w.volume-cut
    const all=t=>income(t)+t.quest+t.hadiah+sinks(t)
    return v/(v+all(w)-all(b))
  })
  const jobs=Object.values(team)
  const margins=jobs.flatMap(j=>j.tiers.map((t,i)=>net(t)===null?null:net(t)-wages[i]))
  const spread=Math.max(...jobs.map(j=>net(j.all)))-Math.min(...jobs.map(j=>net(j.all)))
  const newbies=people.filter(a=>!a.alt&&a.canBuy!==undefined)
  function duration(day){
    const times=people.filter(a=>a.join===day&&!a.alt).map(a=>a.reached??181)
    return times.length?median(times):null
  }
  const data={
    drift:Math.max(...drift.map(Math.abs)),long:snapshots[180].mean/snapshots[60].mean,
    low:Math.min(...ratios),high:Math.max(...ratios),ratio:sinks(total)/(income(total)+total.quest+total.hadiah),
    builder:team.Builder.sold/team.Builder.made,
    other:Math.min(...jobs.filter(j=>j!==team.Builder).map(j=>j.sold/j.made)),
    margin:margins.includes(null)?null:Math.min(...margins),spread,turn:Math.min(...flows),
    able:newbies.filter(a=>a.canBuy).length/newbies.length,d1:duration(1),d90:duration(90),
    m60:snapshots[60].mean,drift13:Math.max(...drift.slice(4).map(Math.abs)),selisih:spread/mean(jobs.map(j=>net(j.all))),marjin:Math.min(...jobs.map(j=>net(j.all)))-wages[1],bersih:mean(weekly.slice(16).map((w,i)=>{const b=weekly[i+15];return (w.lost-b.lost+sinks(w)-sinks(b))/(income(w)-income(b)+w.quest-b.quest+w.hadiah-b.hadiah)})),level:mean(weekly.slice(8).map(w=>w.level)),m90:snapshots[90].mean,m180:snapshots[180].mean,late:snapshots[180].mean/snapshots[90].mean,exam:exam.passed,fee:weekly.filter(w=>w.fee).length
  }
  const d=data
  const checks=[d.drift<=.1+1e-12,d.long<=1.5,d.low>=.8&&d.high<=1.2,d.builder>=.6,d.other>=.6,
    d.margin!==null&&d.margin>0&&spread<=.3*mean(wages),d.turn>=.1,d.able>=.5,
    !!d.d90&&d.d90<181&&d.d1<181&&d.d90<=1.5*d.d1]
  const owners=active.filter(a=>a.main && a.join<=60)
  const regular=active.filter(a=>!a.alt&&!a.main&&a.profile===1 && a.join<=60)
  if(alt) assert.ok(owners.length && regular.length && owners.every(a=>a.profile===1))
  const stress=alt?{utama:owners.length,pembanding:regular.length,akun:active.filter(a=>a.alt).length,
    pindahan:sum(people.map(a=>a.transfer)),saldoUtama:mean(owners.map(a=>a.cash)),
    utamaHarian:mean(owners.map(a=>a.cash/(181-a.join))),regulerHarian:mean(regular.map(a=>a.cash/(181-a.join))),
    saldoReguler:mean(regular.map(a=>a.cash)),tertahan:sum(active.filter(a=>a.alt).map(a=>a.cash)),
    modal:sum(people.filter(a=>a.alt).map(a=>a.claims*x.hadiah+x.quest)),
    diterima:sum(owners.map(a=>a.transfer))}:undefined
  return {size,minat,seed,checks,pass:checks.every(Boolean),data,money,dormant,replaced,snapshots,stats,total,
    missing,exam,loss,sales,stress,kit:sum(people.map(a=>a.usedK)),
    jobs:Object.fromEntries(Object.entries(team).map(([j,t])=>[j,{made:t.made,sold:t.sold,net:net(t.all),
      tiers:t.tiers.map(net),tools:t.tools}]))}
}
