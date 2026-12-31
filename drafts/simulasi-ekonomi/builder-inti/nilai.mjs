import assert from 'node:assert/strict'
import {load} from './jalan.mjs'
export const jobs=['Miner','Blacksmith','Jewelcraft','Alchemy','Builder']
export const sum=(r,f)=>r.reduce((s,t,i)=>s+f(t,i),0)
export const avg=(r,f)=>sum(r,f)/r.length
export const count=(r,f)=>r.filter(f).length
export const rate=v=>v.laku/v.produksi
export const ratio=(a,b)=>b?a/b:null
export const total=(t,i)=>sum(t.accounts,a=>a[i])
export const money=t=>sum(Object.values(t.items),a=>a[1])/sum(Object.values(t.items),a=>a[1]+a[3])
export const key=t=>[t.caseId,t.size,t.minat,t.seed].join('/')
export function compare(t,v,c,ck){
  for(const a of [v,c,ck]) if(a) assert.equal(key(t),key(a))
  const other=jobs.slice(0,4)
  const sell=j=>rate(t.team[j])>=.6&&rate(t.team[j])>=rate(v.team[j])-.05
  const cash=j=>t.team[j].kas>=v.team[j].kas
  const health=t.ok
  const builder=rate(t.team.Builder)>=.6
  const fair=other.every(j=>sell(j)&&cash(j))
  const equal=jobs.every(j=>sell(j)&&cash(j))
  const reach=i=>new Set(t.accounts.filter(a=>a[i]>0).map(a=>a[0])).size
  const L=!!t.stats.L, l=reach(3), k=reach(4)
  const all=k===5&&(!L||l===5)
  const kit=t.stats.K.nyata-t.stats.K.bayar
  const workshop=t.stats.B.beli?t.stats.B.nyata-t.stats.B.bayar:null
  const price=t.stats.K.bayar/t.stats.K.beli
  const extra=t.accounts.filter(a=>!['Blacksmith','Jewelcraft'].includes(a[0]))
  const newK=sum(extra,a=>a[5]-a[4]*price)
  const delta=ref=>ref?sum(t.accounts,(a,i)=>a[3]?a[1]-ref.accounts[i][1]:0):null
  const net=L?delta(ck):null, vs=L?delta(v):null
  const stay=ref=>sum(t.accounts,(a,i)=>a[3]?0:ref.accounts[i][2])
  const noL=ratio(stay(t),stay(v))
  const cap=c?ratio(total(c,2),total(v,2)):null
  const optional=noL>=.95&&cap>=.95
  const buyer=kit>0&&(!L||net>0)
  const gain=buyer&&(!extra.some(a=>a[4])||newK>0)&&(t.caseId==='panjang'||workshop>0)
  const long=t.weeks.length===5||t.wave<=.2&&t.recent>=.6
  const joint=builder&&equal&&health&&gain&&optional&&!t.warn&&long
  return {builder,fair,equal,health,all,l,k,kit,workshop,newK,net,vs,noL,cap,optional,buyer,gain,joint,full:joint&&all}
}
export function summary(r){
  const n=f=>count(r,f)
  return {N:r.length,B:n(u=>u.builder),sehat:n(u=>u.health),adil:n(u=>u.fair),kas5:n(u=>u.equal),
    L5:n(u=>u.l===5),K5:n(u=>u.k===5),ops:n(u=>u.optional),L:n(u=>u.net>0),K:n(u=>u.kit>0),baru:n(u=>u.newK>0),
    bengkel:n(u=>u.workshop>0),gab:n(u=>u.joint),lolos:n(u=>u.full)}
}
export function paired(rows){
  const index=new Map(rows.map(t=>[t.id+'/'+key(t),t]))
  assert.equal(index.size,rows.length)
  return rows.map(t=>{
    const get=id=>index.get(id+'/'+key(t))
    const v=get('V1'),c=get('C'),ck=get(t.id==='LK'?'CK':'C')
    assert.ok(v&&c&&ck)
    return {t,v,c,ck,...compare(t,v,c,ck)}
  })
}
if(process.argv[1]===import.meta.filename){
  const v=load('awal').filter(t=>t.caseId==='utama')
  const tab={}
  for(const name of process.argv.slice(2)){
    const data=load(name)
    for(const id of new Set(data.map(t=>t.id))){
      const r=data.filter(t=>t.id===id)
      const rows=r.map((t,i)=>compare(t,v[i],null,null))
      const {N,B,sehat,adil,kas5,L5,K5,K,baru,bengkel}=summary(rows)
      tab[id]={N,B,sehat,adil,kas5,L5,K5,K,baru,bengkel,beli:sum(r,t=>t.stats.L?.beli??0),
        Lprof:jobs.map(j=>sum(r,t=>sum(t.accounts,a=>a[0]===j?a[3]:0))).join('/'),tanpa:count(rows,u=>u.noL>=.95)}
    }
  }
  console.table(tab)
}
