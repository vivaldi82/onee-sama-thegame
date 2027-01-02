// Uji ulang Claude atas TASK-084. 80 pasar per baris.
// node ulang-claude.mjs <beku|benih awal> <ada|tanpa> <suka> <minat50> <EXP quest harian>
// "tanpa" melepas batas bawah harga bahan di Toko, sehingga harganya 14/18 RC dan bukan 40/60 RC.
import {readFileSync,writeFileSync,mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path';import {pathToFileURL} from 'node:url'
const A=new URL('../',import.meta.url)
const beku=JSON.parse(readFileSync(new URL('toko-onee-sama/beku.json',A)))
const [,,benih,lantai,suka,minat50,exp]=process.argv
let k=readFileSync(new URL('toko-onee-sama/model.mjs',A),'utf8').replace(/from '\.\.\//g,`from '${A.href}`)
if(lantai==='tanpa'){const a="2*Math.max(quote(0,supplier[item].hasil,wages[1]),10*(2+Math.floor(2/supplier[item].hasil)))";if(k.split(a).length!==2)throw 1;k=k.replace(a,"2*quote(0,supplier[item].hasil,wages[1])")}
const d=mkdtempSync(join(tmpdir(),'g5-'));writeFileSync(join(d,'m.mjs'),k)
const {simulate}=await import(pathToFileURL(join(d,'m.mjs')).href)
const {syarat}=await import(new URL('titipan/saring.mjs',A))
const seeds=benih==='beku'?beku.seeds:beku.seeds.map((_,i)=>+benih+i*7919)
const tetap=['builder','lain','marjin','selisih','putar','mampu']
const F={};let l=0,goy=0,pan=0,t=0,r6=0
for(const size of [50,100])for(const minat of [.25,.65])for(const seed of seeds){
 const r=simulate({size,minat,seed,x:{...beku.x,expHarian:+exp,minat50:+minat50,rumah:{...beku.x.rumah,suka:+suka},koleksi:{...beku.x.koleksi,suka:+suka}},diagnosis:{}})
 const T=tetap.every(k=>syarat[k](r.data));l+=T&&r.data.drift13<=.2&&r.data.long<=1.2;t+=!T;for(const q of tetap)if(!syarat[q](r.data))F[q]=(F[q]??0)+1;goy+=r.data.drift13>.2;pan+=r.data.long>1.2;r6+=r.data.long/80}
console.log(process.argv.slice(2).join(' '),'lulus',l,'gagal tetap',t,'goyang',goy,'panjang',pan,'rasio',r6.toFixed(3),JSON.stringify(F))
