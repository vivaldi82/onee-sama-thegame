import beku from '../toko-onee-sama/beku.json' with {type:'json'}
import {simulate} from '../toko-onee-sama/model.mjs'

const {x,seeds}=beku
const masuk=['work','quest','hadiah','onee'], keluar=['kosmetik','pasar','toko','pindah','ongkos']
const turun={minat50:.5,rumah:{...x.rumah,suka:.7},koleksi:{...x.koleksi,suka:.7}}
const nama=['Kasual','Reguler','Intensif']
for(const [judul,ubah] of [['Pembeli acak',{}],['Belanja 70%, minat separuh',turun]]){
  const s=nama.map(()=>({}))
  for(const size of [50,100]) for(const minat of [.25,.65]) for(const seed of seeds.slice(0,5))
    simulate({size,minat,seed,x:{...x,...ubah}}).stats.forEach((t,i)=>{for(const k in t) s[i][k]=(s[i][k]??0)+t[k]})
  console.log(judul)
  s.forEach((t,i)=>{
    const f=k=>t[k]/t.days*7, jml=a=>a.reduce((n,k)=>n+f(k),0), m=jml(masuk), k=jml(keluar)
    console.log([nama[i],'energi '+f('energy').toFixed(1),...[...masuk,...keluar].map(k=>k+' '+f(k).toFixed(1)),
      'masuk '+m.toFixed(1),'keluar '+k.toFixed(1),'rasio '+(k/m).toFixed(3),
      'rasio tanpa modal awal '+(k/(f('work')+f('onee'))).toFixed(3)].join(' | '))
  })
}
