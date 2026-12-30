import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {random} from '../minat-rendah/model.mjs'
const {t1,t2,trace}=JSON.parse(readFileSync(new URL('hasil.json',import.meta.url)))
assert.equal(t1.length,160)
assert.equal(t2.length,5400)
const sum=l=>l.reduce((s,x)=>s+x,0)
const avg=l=>sum(l)/l.length
const median=l=>avg([...l].sort((a,b)=>a-b).slice(l.length/2-1,l.length/2+1))
for(const pair of t1){
  const {approved:a,alternative:b}=pair
  assert.equal(a.total,a.kitWin*2)
  assert.equal(b.total,b.kitWin*2+b.free)
  assert.equal(pair.fixedAdditional,a.success*2)
  assert.equal(a.free,0)
  for(const o of [a,b]){
    assert.equal(o.healthy,Object.values(o.checks).every(Boolean))
    assert.equal(o.total,o.logam+o.kristal)
    assert.ok(o.kitWin<=o.kit && o.success<=o.attempts && o.attempts<=o.missing)
  }
  if(!a.risk)for(const k in a)if(k!=='extra')assert.deepEqual(a[k],b[k])
  if(!b.healthy)console.log('Gagal',b.seed,b.size,b.interest,b.risk,Object.keys(b.checks).filter(k=>!b.checks[k]))
}
// Pasar seimbang S0 berisi 10 atau 20 akun per profesi, tier awal i modulo 5.
const beginner=trace.filter(a=>a.id%5===0)
assert.equal(beginner.length,120)
const common=k=>k==='work'||k==='graf'
const target=median(beginner.map(a=>a.seq.filter(([d,k])=>d<=7&&common(k)).length))
assert.ok(target>0)
console.log('Ambang ilustratif dari median tujuh hari',target)
for(const exposure of [0,0.5,1])for(const bonus of [0.1,0.25,0.5]){
  const days=[[],[]]
  let ahead=0, max=0
  for(const {seed,id,seq} of beginner){
    const active=random(seed^0xb055^(id*719))
    const score=[0,0],hit=[null,null]
    for(const [day,k] of seq){
      const on=active()<exposure
      for(let j=0;j<2;j++){
        if(common(k)) score[j]+=1
        if(on && (k==='graf'||(j && !common(k))))score[j]+=bonus
        if(score[j]>=target-1e-8)hit[j]??=day
      }
    }
    assert.ok(hit[0]!==null && hit[1]!==null && hit[0]>=hit[1])
    if(hit[0]>hit[1])ahead++
    max=Math.max(max,hit[0]-hit[1])
    days.forEach((d,j)=>d.push(hit[j]))
  }
  console.log({exposure,bonus,mean:days.map(avg),median:days.map(median),ahead,max})
}
