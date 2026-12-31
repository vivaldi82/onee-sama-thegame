import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const markets=readFileSync(new URL('pasar.jsonl',import.meta.url),'utf8').trim().split('\n').map(s=>JSON.parse(s))
const groups=Object.groupBy(markets,m=>m[0].seed)
const seeds=Object.values(groups)
assert.equal(seeds.length,10)
const names=['S0','bebas','biaya','separuh','semua','batal','hargaS0','penuh']
for (const group of seeds) {
  assert.equal(group.length,4)
  assert.equal(new Set(group.map(m=>m[0].size+'/'+m[0].interest)).size,4)
  for (const m of group) {
    assert.deepEqual(m.map(r=>r.name),names)
    for (const r of m) {
      assert.ok(r.seed===m[0].seed && r.interest===m[0].interest && r.size===m[0].size)
      assert.equal(r.made,r.unsold+r.market+r.direct+r.orders)
      assert.equal(r.offers,r.switched+r.cancel+r.direct)
      assert.equal(r.held,r.resoldMarket+r.resoldDirect+r.remains)
    }
    const free=m[1]
    assert.ok(!free.rejected && !m[6].rejected && !m[4].cancel && !m[5].switched)
    assert.ok(free.fixed.cost<=free.fixed.five && free.fixed.five<=free.offers-free.base)
    assert.equal(free.stress[0].eligible,free.stress[1].eligible)
    for (const s of free.stress) {
      assert.ok(s.triple>=s.normal && s.related>=s.regular && s.inflated>s.reference && s.raised>s.floor)
    }
  }
}
const sum=(rows,fn)=>rows.reduce((v,r)=>v+fn(r),0)
const fmt=n=>+n.toFixed(3)
const range=fn=>{
  const values=seeds.map(fn)
  return [fn(markets),Math.min(...values),Math.max(...values)].map(fmt).join(' / ')
}
const rows=(i,group=markets)=>group.map(m=>m[i])
const total=(i,k,group=markets)=>sum(rows(i,group),r=>r[k])
const metrics=['offers','base','cap','rejected','switched','cancel','held','resoldMarket','resoldDirect','remains','direct','market','orders','sold','unsold','made']
console.log('Jumlah per skenario',metrics.join(' '))
for (const [i,name] of names.entries()) console.log(name,...metrics.map(k=>total(i,k)))
console.log('Gabungan / minimum / maksimum dari sepuluh benih')
for (const [i,j] of [[2,1],[3,1],[4,1],[5,1],[7,6],[3,2]]) {
  const change=k=>range(g=>(total(i,k,g)-total(j,k,g))/g.length)
  const reject=range(g=>100*total(i,'rejected',g)/total(i,'offers',g))
  console.log(names[i],'-',names[j],'% tolak skenario pertama',reject,'Δ unit/pasar (laku, sisa, pasar)',change('sold'),change('unsold'),change('market'))
}
for (const job of Object.keys(markets[0][0].revenue)) {
  const income=(i,g)=>sum(rows(i,g),r=>r.revenue[job])/sum(rows(i,g),r=>5*(r.size==='sedang'?10:20))
  console.log(job,'per akun/pekan',...names.map((_,i)=>fmt(income(i,markets))),
    'Δ separuh-bebas',range(g=>income(3,g)-income(1,g)),'Δ separuh-biaya',range(g=>income(3,g)-income(2,g)))
}
console.log('Usulan tetap')
for (const k of ['cost','five','fallback']) console.log(k,sum(rows(1),r=>r.fixed[k]),range(g=>100*sum(rows(1,g),r=>r.fixed[k])/total(1,'offers',g)))
console.log('Tambahan 5% (poin persentase)',range(g=>100*sum(rows(1,g),r=>r.fixed.five-r.fixed.cost)/total(1,'offers',g)))
console.log('Persen unit tersisa setelah batal',range(g=>100*total(3,'remains',g)/total(3,'held',g)))
for (const i of [0,1]) {
  const all=(k,g=markets)=>sum(rows(1,g),r=>r.stress[i][k])
  console.log('Jendela',markets[0][1].stress[i].n,'usulan',all('eligible'))
  for (const k of ['normal','triple','regular','related']) console.log(k,all(k),range(g=>100*all(k,g)/all('eligible',g)))
  for (const k of ['reference','inflated','floor','raised']) console.log(k,range(g=>all(k,g)/all('eligible',g)))
}
