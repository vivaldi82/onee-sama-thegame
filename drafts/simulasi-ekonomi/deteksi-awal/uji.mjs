// Hitungan awal: apakah pola "banyak akun memasok satu akun" terlihat pada catatan jual beli?
// Menyalin model TASK-077 ke berkas sementara di folder asalnya, lalu menghapusnya.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,rmSync} from 'node:fs'
import beku from '../toko-onee-sama/beku.json' with {type:'json'}

const asal=new URL('../toko-onee-sama/',import.meta.url), salinan=new URL('_deteksi.mjs',asal)
let kode=readFileSync(new URL('model.mjs',asal),'utf8')
for(const [a,b] of [
  ["    change(a,-gross);change(b,gross);","    globalThis.LOG.push([day,a,b,gross]);change(a,-gross);change(b,gross);"],
  // Empat kelompok memakai satu akun utama yang sama.
  ["const b=active.find(u=>Math.floor(u.slot/10)===group && u.main)","const b=active.find(u=>Math.floor(u.slot/10)===group-group%4 && u.main)"]
]){assert.equal(kode.split(a).length,2);kode=kode.replace(a,b)}
writeFileSync(salinan,kode)
try{
  const {simulate}=await import(salinan)
  for(const size of [50,100]){
    const h={banyak:[0,0],tunggal:[0,0],biasa:[0,0]}
    for(const seed of beku.seeds){
      globalThis.LOG=[]
      simulate({size,minat:.25,seed,x:beku.x,alt:true,diagnosis:{}})
      for(let akhir=56;akhir<=180;akhir+=28){
        const beli=new Map(), pemasok=new Map(), boneka=new Map()
        for(const [d,a,b,g] of LOG) if(d>akhir-28 && d<=akhir){
          if(!beli.has(a)) beli.set(a,new Map())
          beli.get(a).set(b,(beli.get(a).get(b)??0)+g)
          if(a.alt){if(!boneka.has(b)) boneka.set(b,new Set());boneka.get(b).add(a)}
        }
        for(const [a,m] of beli){
          const total=[...m.values()].reduce((x,y)=>x+y,0)
          if(total<100) continue
          for(const [b,v] of m) if(v-(beli.get(b)?.get(a)??0)>=total/2) pemasok.set(b,(pemasok.get(b)??0)+1)
        }
        for(const u of beli.keys()) if(!u.alt){
          const n=boneka.get(u)?.size??0
          const k=h[n>1?'banyak':n?'tunggal':'biasa']
          k[1]++;if((pemasok.get(u)??0)>=2) k[0]++
        }
      }
    }
    console.log(size,'pemain. Ditandai / diperiksa:',JSON.stringify(h))
  }
}finally{rmSync(salinan)}
