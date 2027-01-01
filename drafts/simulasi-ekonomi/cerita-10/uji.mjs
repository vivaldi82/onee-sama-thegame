// Membandingkan peluang cerita 20% dan 10% pada kit lima profesi tanpa lapak (TASK-050, skenario K).
import {writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {grid,read} from '../builder-inti/jalan.mjs'
import {run} from '../builder-inti/uji.mjs'
import {money,total,sum,avg,count,rate,jobs} from '../builder-inti/nilai.mjs'
const {K,benih}=read('beku')
const lama=read('ringkas')
const r={}
for(const cerita of [.2,.1]) r[cerita]=grid({K:{...K,cerita}},benih,{utama:{}}).map(t=>run(t.params))
const ukur=v=>({pasar:v.length,sehat:count(v,t=>t.ok),builder60:count(v,t=>rate(t.team.Builder)>=.6),
  unitBuilder:avg(v,t=>rate(t.team.Builder)),nilaiBuilder:avg(v,t=>money(t)),
  kitDibuat:sum(v,t=>t.stats.K.dibuat),kitLaku:sum(v,t=>t.stats.K.beli),
  unitTerjualPerBuilder:avg(v,t=>t.team.Builder.laku/t.team.Builder.akun),
  kasPerPekan:Object.fromEntries(jobs.map(j=>[j,avg(v,t=>t.team[j].kas/t.team[j].akun/5)])),
  bonusGraf:sum(v,t=>t.graph),bahanTerikatDipakai:sum(v,t=>t.used)})
const hasil=Object.fromEntries(Object.entries(r).map(([c,v])=>[c,{semua:ukur(v),
  minat25:ukur(v.filter(t=>t.minat===.25)),minat65:ukur(v.filter(t=>t.minat===.65))}]))
const asli=lama['utama/K']
assert.ok(Math.abs(hasil['0.2'].semua.unitBuilder-asli.unit)<1e-9,'kontrol 20% tidak cocok dengan TASK-050')
assert.equal(hasil['0.2'].semua.kitLaku,asli.jumlahK)
writeFileSync(new URL('hasil.json',import.meta.url),JSON.stringify(hasil,null,1)+'\n')
console.log(JSON.stringify(hasil,null,1))
