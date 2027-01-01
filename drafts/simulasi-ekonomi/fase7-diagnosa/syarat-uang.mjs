import {grid,read} from '../builder-inti/jalan.mjs'
import {run} from '../builder-inti/uji.mjs'
const {K,benih}=read('beku')
console.time('t')
const r=grid({K:{...K,cerita:.1}},benih,{panjang:{pekan:16,penuh:true}}).map(t=>run(t.params))
console.timeEnd('t')
const m=a=>a.reduce((s,v)=>s+v,0)/a.length
for(const minat of [.25,.65]) for(const size of ['sedang','besar']){
 const v=r.filter(t=>t.minat===minat&&t.size===size), n=v[0].accounts.length
 const idx=i=>m(v.map(t=>t.weeks[i]/n))
 console.log(minat,size,'n',n,'gagal',v.filter(t=>!t.checks.uang).length,'drift',v.map(t=>t.drift.toFixed(3)).join(' '),'maks4pekan',Math.max(...v.map(t=>t.wave)).toFixed(3))
 console.log(' saldo/orang per pekan',v[0].weeks.map((_,i)=>idx(i).toFixed(0)).join(' '))
 console.log(' work/orang/pekan',(m(v.map(t=>t.work))/n/16).toFixed(2),'potongan/orang/pekan',(m(v.map(t=>t.fees))/n/16).toFixed(2),'praktik',(m(v.map(t=>t.practice))/n/16).toFixed(2))
}
console.log('gagal total',r.filter(t=>!t.checks.uang).length,'gagal bila diukur per 4 pekan',r.filter(t=>t.wave>.2).length,'gagal lain',r.filter(t=>Object.entries(t.checks).some(([k,o])=>k!=='uang'&&!o)).length)
