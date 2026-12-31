import assert from 'node:assert/strict'
import p from './parameter.json' with {type:'json'}

export const sum = xs => xs.reduce((a,b) => a+b,0)
export const mean = xs => sum(xs)/xs.length
export const range = n => Array.from({length:n}, (_,i) => i)
export const sizes = range(p.batasPartyUji).map(i=>i+1)
const fill = (n,x) => Array(n).fill(x)

export function chance(quality, right, camp, streak, step, errors=3-right) {
  const score = right + Number(camp && errors>0)
  const bp = p.dasar + p.anggotaEkstra*(quality.length-1) + mean(quality) +
    p.tepat*score + step*mean(streak)
  return Math.min(p.maksimum,bp)/100
}

function winner(votes, rule) {
  const counts = [0,0,0]
  for (const v of votes) if (v!==3) counts[v]++
  const top = Math.max(...counts)
  if (!top) return {hit:0,blank:1,tie:0}
  const leaders = range(3).filter(i=>counts[i]===top)
  const tie = Number(leaders.length>1)
  const hit = rule==='ketua' && leaders.includes(votes[0])
    ? Number(votes[0]===0) : Number(leaders.includes(0))/leaders.length
  return {hit,blank:0,tie}
}

export function vote(accuracy, response, rule='undi') {
  const out = {hit:0,blank:0,tie:0}
  function visit(votes,weight) {
    if (!weight) return
    const i=votes.length
    if (i===accuracy.length) {
      const result=winner(votes,rule)
      for (const key of Object.keys(out)) out[key]+=weight*result[key]
      return
    }
    const a=accuracy[i], r=response[i]
    const wrong=r*(1-a)/2
    for (const [v,w] of [r*a,wrong,wrong,1-r].entries()) visit([...votes,v],weight*w)
  }
  visit([],1)
  return out
}

export function rounds(hit,blank=0,known=0) {
  let states=[{right:known,errors:0,w:1}]
  for(let j=known;j<3;j++) states=states.flatMap(({right,errors,w})=>[
    {right:right+1,errors,w:w*hit},
    {right,errors:errors+1,w:w*(1-hit-blank)},
    {right,errors,w:w*blank}
  ]).filter(s=>s.w>0)
  assert.ok(Math.abs(sum(states.map(s=>s.w))-1)<1e-10)
  return states
}

export function odds(quality,states,camp,streak,step) {
  return sum(states.map(s=>s.w*chance(quality,s.right,camp,streak,step,s.errors)))
}

export function solo(i,step,camp=i===2,accuracy=p.akurasi[i],known=0) {
  const states=rounds(accuracy,0,known)
  return k=>odds([p.mutu[i]],states,camp,[k],step)
}

export function attempts(win) {
  let survival=1, expected=0
  const loss=[]
  for(let k=0;k<100;k++){
    expected+=survival
    survival*=1-win(k)
    loss.push(survival)
    if(win(k)===win(k+1) && k>=9) {
      expected+=survival/win(k)
      return {expected,loss:loss.slice(0,10)}
    }
  }
  throw Error('Ekor peluang belum tetap')
}

export function tune() {
  const rows=p.bonusUji.map(step=>{
    const groups=p.akurasi.map((_,i)=>attempts(solo(i,step)))
    return {step,groups}
  })
  const selected=rows.find(r=>r.groups[0].loss[4]<=p.batasLimaKalah)
  return {rows,step:selected.step}
}

function moments(win,n) {
  let states=[[0,0,1]]
  for(let i=0;i<n;i++){
    const next=new Map()
    for(const [wins,k,w] of states) {
      const prob=win(k)
      for(const [v,l,mass] of [[wins+1,0,w*prob],[wins,k+1,w*(1-prob)]]){
        const key=v*(n+1)+l
        if(!next.has(key)) next.set(key,[v,l,0])
        next.get(key)[2]+=mass
      }
    }
    states=[...next.values()]
  }
  assert.ok(Math.abs(sum(states.map(s=>s[2]))-1)<1e-10)
  const avg=sum(states.map(([v,,w])=>v*w))
  return {avg,variance:sum(states.map(([v,,w])=>(v-avg)**2*w))}
}

function variance(step,n,leak) {
  const groups=p.akurasi.map((a,i)=>moments(solo(i,step,i===2,leak?1:a),n))
  const avg=mean(groups.map(s=>s.avg))
  const between=mean(groups.map(s=>(s.avg-avg)**2))
  const within=mean(groups.map(s=>s.variance))
  return {n,leak,groups,between,within,share:between/(between+within)}
}

export function partyCases(step) {
  const rows=[]
  for(const n of sizes) {
    function add(label,acc,resp,quality,rule='undi',streak=fill(n,0)){
      const {hit,blank,tie}=vote(acc,resp,rule)
      const states=rounds(hit,blank)
      const win=camp=>odds(quality,states,camp,streak,step)
      rows.push({n,label,hit,blank,tie,win:win(false),camp:win(true)})
    }
    const good=fill(n,.8), full=fill(n,1), q=fill(n,p.mutu[1])
    add('baik',good,full,q)
    add('tahu',full,full,q)
    add('tebak',fill(n,1/3),full,fill(n,0))
    if(n===1) continue
    const rest=good.slice(1)
    add('mutu rendah',good,full,[0,...q.slice(1)])
    add('anggota lemah',[1/3,...rest],full,[0,...q.slice(1)])
    add('ketua lemah',[1/3,...rest],full,[0,...q.slice(1)],'ketua')
    add('ketua tahu',[1,...rest],full,q,'ketua')
    add('undi ketua tahu',[1,...rest],full,q)
    add('diam satu',good,[0,...full.slice(1)],q)
    add('diam semua',good,fill(n,0),q)
    add('kalah tiga satu',good,full,q,'undi',[3,...fill(n-1,0)])
    for(const [seconds,rate] of p.waktuDetikDanRespons) add(seconds+' detik',good,fill(n,rate),q)
  }
  return rows
}

function monotone(step) {
  let comparisons=0
  const check=(a,b)=>{
    assert.ok(a<=b+1e-12 && b<=p.maksimum/100 && a>0)
    comparisons++
  }
  for(const n of sizes) {
    let totals=new Map([[0,[]]])
    for(let i=0;i<2*n-1;i++){
      const prev=totals
      totals=new Map()
      for(const [v,items] of prev) for(const q of p.mutu) totals.set(v+q,[...items,q])
    }
    for(const items of totals.values()) for(let losses=0;losses<=n*Math.ceil((p.maksimum-p.dasar)/step);losses++){
      const streak=fill(n,0)
      streak[0]=losses
      const others=range(n-1).map(i=>(items[2*i+1]+items[2*i+2])/2)
      for(let right=0;right<=3;right++) for(const camp of [false,true]){
        const at=(q,r=right,c=camp)=>chance([(items[0]+q)/2,...others],r,c,streak,step)
        const [low,mid,high]=p.mutu
        check(at(low),at(mid))
        check(at(mid),at(high))
        for(const q of p.mutu) {
          if(right<3) check(at(q),at(q,right+1))
          if(!camp) check(at(q),at(q,right,true))
        }
      }
    }
  }
  return comparisons
}

export function study(step) {
  const leaked=[0,1,2,3].map(known=>({
    known,byQuality:p.mutu.map((_,i)=>solo(i,step,false,1/3,known)(0)),
    read:solo(1,step,false,.8,known)(0),withCamp:solo(1,step,true,.8,known)(0)
  }))
  return {
    first:p.akurasi.map((a,i)=>solo(i,step)(0)),
    camp:p.akurasi.map((a,i)=>solo(i,step,true)(0)-solo(i,step,false)(0)),
    variance:[false,true].flatMap(leak=>[1,10].map(n=>variance(step,n,leak))),
    leaked,party:partyCases(step),comparisons:monotone(step)
  }
}
