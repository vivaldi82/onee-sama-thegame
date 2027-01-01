const day=86400
export const fitur=['hidup','arah','harga','jeda','giliran','serupa','umur']
const sum=(rows,f)=>rows.reduce((s,r)=>s+f(r),0)

function catatan(p){
  let work=0,energy=0
  const own=new Set(),sessions=new Map()
  for(const [cmd,t] of p.events){
    const d=Math.floor(t/day)
    if(cmd===4 || cmd===5) own.add(d)
    if(cmd>3) continue
    if(cmd===1) work++
    energy++
    if(!sessions.has(d)) sessions.set(d,{start:t,seq:''})
    const s=sessions.get(d)
    s.end=t
    s.seq+=cmd
  }
  return {work,energy,own:own.size,sessions}
}
function overlap(a,b,match){
  let days=0
  for(const [d,s] of a.sessions){
    const t=b.sessions.get(d)
    if(t && match(s,t)) days++
  }
  return days
}

// Hanya kolom transaksi dan aktivitas. Identitas kelompok dan hasil pembanding tidak masuk.
export function baca(players,trades,rule){
  const prices=new Map(), graph=players.map(()=>new Map())
  for(const t of trades){
    if(!prices.has(t.k)) prices.set(t.k,{values:[],sellers:new Set()})
    const p=prices.get(t.k)
    p.values.push(t.g/t.q)
    p.sellers.add(t.b)
  }
  for(const p of prices.values()) if(p.values.length>=rule.samples && p.sellers.size>=rule.sellers){
    p.ref=p.values.sort((a,b)=>a-b)[Math.floor((p.values.length-1)/2)]
  }
  const incoming=players.map(()=>0), outgoing=players.map(()=>0), spend=players.map(()=>0)
  for(const t of trades){
    spend[t.a]+=t.g
    const ref=prices.get(t.k).ref*t.q
    const cheap=ref>=rule.factor*t.g
    const [src,dst,v]=cheap?[t.b,t.a,ref-t.g]:[t.a,t.b,t.g]
    const row=graph[src]
    if(!row.has(dst)) row.set(dst,{src,dst,value:0,gross:0,rebate:0,uses:0,weird:0,fast:0,count:0,first:t.at})
    const r=row.get(dst)
    r.value+=v
    r.first=Math.min(r.first,t.at)
    if(cheap) r.rebate+=v
    else r.gross+=v
    if(t.used && !cheap) r.uses++
    if(cheap || t.g>=rule.factor*ref) r.weird+=v
    if(t.open!=null && t.at-t.open<=rule.seconds) r.fast++
    r.count++
    outgoing[src]+=v
    incoming[dst]+=v
  }
  const suspects=players.map(()=>[])
  for(const row of graph) for(const r of row.values()){
    const {src,dst,value}=r
    r.back=graph[dst].get(src)?.value??0
    r.net=value-r.back
    r.out=outgoing[src]
    r.spend=spend[src]
    if(r.out>=rule.minimum && r.net*100>=rule.share*r.out) suspects[dst].push(r)
  }
  const stats=new Map()
  function profile(id){
    if(!stats.has(id)) stats.set(id,catatan(players[id]))
    return stats.get(id)
  }
  return suspects.map((list,id)=>{
    const total=sum(list,r=>r.value)
    const passed=list.length>0 && total*100>=rule.income*incoming[id]
    if(passed) for(const r of list){
      const a=profile(r.src), b=profile(id)
      const close=overlap(a,b,(s,t)=>{
        const gap=Math.max(s.start-t.end,t.start-s.end)
        return gap>0 && gap<=480
      })
      const similar=list.some(o=>o!==r && overlap(a,profile(o.src),(s,t)=>
        Math.abs(s.start-t.start)<=3600 && s.seq===t.seq)>=7)
      r.signs={
        hidup:a.energy>=rule.energy && a.work*100>=rule.work*a.energy && a.own<=rule.privateDays,
        arah:r.back*10<=r.value && r.uses===0,
        harga:r.weird*2>=r.value,
        jeda:r.fast>=2 && r.fast*2>=r.count,
        giliran:close>=7,
        serupa:similar,
        umur:Math.abs(players[r.src].created-players[id].created)<=day && r.first-players[r.src].created<7*day
      }
      r.life=[a.energy,a.work,a.own]
    }
    return {id,passed,list,total,income:incoming[id]}
  })
}

export function kelas(c,mode){
  if(!c.passed) return 0
  let cek=0,kuat=0
  for(const r of c.list){
    const f=r.signs
    let hit,strong
    if(mode==='saring') hit=strong=true
    else if(fitur.includes(mode)) hit=strong=f[mode]
    else if(mode==='semua' || mode.startsWith('tanpa-')){
      const set=fitur.filter(k=>mode!=='tanpa-'+k && f[k])
      hit=set.length>=2 && set.some(k=>fitur.indexOf(k)<4)
      strong=hit && set.length>=4
    } else {
      const {hidup:h,arah:a,harga:p,jeda:j}=f
      if(mode==='dua') hit=(h || p)
      if(mode==='tiga') hit=a && (h || p)
      if(mode==='empat') hit=a && (h || p || j)
      if(mode==='pasangan') hit=h && a
      if(mode==='ketat') hit=h && a && (p || j)
      if(mode==='ringkas') hit=h || p
      if(mode==='bukti') hit=h && (p || j)
      if(mode==='hemat') hit=p || (h && j)
      strong=hit && h && (['empat','ketat','ringkas','bukti','hemat'].includes(mode)?p || j:p)
    }
    if(hit) cek++
    if(strong) kuat++
  }
  return kuat>=2?2:cek?1:0
}
