import {load,train,cash,five,pick,checks} from './rencana.mjs'
import {p,a,pass,mean,sum,ratio,match,profit,warning,rule,sales} from '../bahan-mentah/rencana.mjs'

export const jobs=Object.keys(p.profesi)
export const drift=t=>Math.max(...t.weeks.slice(4).map((n,i)=>Math.abs((n-t.weeks[i])/t.weeks[i])))
export const recent=t=>ratio(t.detail.lakuBaru,t.team.Builder.produksi-t.baru.pekan.at(-1-p.pekan)[5])
export function shortlist(){
  const old=load('lama'), raw=load('saring')
  return rank('saring').filter(r=>r.layak).map(({id,h,l,x})=>{
    const tests=['sedikit','tanpaBeli','kosong','tetap'].map(k=>pass(pick(raw,id,null,k),t=>t.sehat))
    const long=pick(old,id,null,'maksimal')
    const tahan=pass(long,t=>drift(t)<=rule.driftMaks&&recent(t)>=rule.lakuMin&&sales(t)>=rule.lakuMin)
    return {id,utama:h.lima+l.lima,tes:tests,peka:sum(tests.slice(0,3),n=>n),tahan,ketat:h.ketat+l.ketat,miner:l.miner,x}
  }).sort((u,v)=>v.utama-u.utama||v.peka-u.peka||v.tahan-u.tahan||v.ketat-u.ketat||v.miner-u.miner)
}
export const per=(t,j,k)=>t.team[j][k]/t.team[j].akun
export const income=(t,j)=>per(t,j,'kas')/t.weeks.length
export const actions=(t,j)=>sum(['work','jasa','produksi','akhir','pribadi','praktik'],k=>t.aksi[j][k]??0)/t.team[j].akun
export function score(r,u) {
  const ok=(t,i)=>five(t,u[i])
  return {sehat:pass(r,t=>t.sehat),lima:pass(r,ok),kas:pass(r,(t,i)=>cash(t,u[i])),
    ketat:pass(r,(t,i)=>ok(t,i)&&cash(t,u[i])), cek:checks(r).join('/'),
    saldo:Math.min(...jobs.map(j=>mean(r,t=>income(t,j))-mean(u,t=>income(t,j)))),
    laku:pass(r,(t,i)=>match(t,u[i])), untung:pass(r,profit), wajar:pass(r,t=>!warning(t)),
    miner:mean(r,t=>per(t,'Miner','laku')), biaya:mean(r,t=>(t.flow.praktik??0)/t.people),
    studi:mean(r,t=>(t.detail.praktik?.beli??0)/t.people), galeri:mean(r,t=>(t.detail.ilustrasi??0)/t.people),
    uang:mean(r,t=>t.drift),gagal:mean(r,t=>t.failed),beda:mean(r,t=>t.spread)}
}
export function rank(name) {
  const raw=load(name), controls=load('kontrol')
  const at=(id,m,source)=>score(pick(source,id,m),pick(controls,'A',m))
  const [hi,lo]=a.minat
  const ref=at('Y15',hi,controls)
  return train[name].map(({id,x})=>{
    const h=at(id,hi,raw),l=at(id,lo,raw)
    const layak=h.sehat>=ref.sehat && h.lima>=ref.lima && Math.min(h.saldo,l.saldo)>=0
    return {id,layak,h,l,x}
  }).sort((u,v)=>v.layak-u.layak||v.l.lima-u.l.lima||v.l.sehat-u.l.sehat||
    v.h.lima-u.h.lima||v.l.ketat+v.h.ketat-u.l.ketat-u.h.ketat||v.l.miner-u.l.miner)
}
if (process.argv[1]===import.meta.filename) for(const name of process.argv.slice(2)) {
  console.table(rank(name).slice(0,12).map(({id,layak,h,l})=>({id,layak,tinggi:h.lima,rendah:l.lima,
    ketat:h.ketat+l.ketat,kas:Math.min(l.saldo,h.saldo).toFixed(1),cek:l.cek,laku:l.laku,wajar:l.wajar,
    untung:l.untung,Miner:l.miner.toFixed(1),studi:l.studi.toFixed(1),biaya:l.biaya.toFixed(1),uang:l.uang.toFixed(2),beda:l.beda.toFixed(2)})))
}
