import {grid,read} from '../builder-inti/jalan.mjs'
import {run} from './uji.mjs'
const {K,benih}=read('beku'); const m=(a,f)=>a.reduce((s,v)=>s+f(v),0)/a.length
const V={dasar:{},selaluKena:{ambang:-1},ambang2x:{ambang:1.3},tanpaBiaya:{biaya:0}}
for(const [id,v] of Object.entries(V)){
 let r; try{ r=grid({K:{...K,cerita:.1,...v}},benih,{p:{pekan:16,penuh:true}}).map(t=>run(t.params)) }catch(e){console.log(id,'ERR',e.message.slice(0,200));continue}
 for(const minat of [.25,.65]){const q=r.filter(t=>t.minat===minat); const n=t=>t.accounts.length
 console.log(id,minat,'saldo p1/p4/p8/p16',[0,3,7,15].map(i=>m(q,t=>t.weeks[i]/n(t)).toFixed(0)).join('/'),'work',m(q,t=>t.work/n(t)/16).toFixed(1),'biaya',m(q,t=>t.fees/n(t)/16).toFixed(1),'jual/org/pekan',m(q,t=>t.pay.pasarOrang/n(t)/16).toFixed(1),'harga rata',m(q,t=>t.pay.nilaiOrang/t.pay.pasarOrang).toFixed(1),'lolos wave',q.filter(t=>t.wave<=.2).length,'Builder min',Math.min(...q.map(t=>t.team.Builder.laku/t.team.Builder.produksi)).toFixed(2))}}
