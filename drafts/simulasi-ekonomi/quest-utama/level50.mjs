// Hari ke level 25, lulus ujian dan level 50 per profil (0 kasual, 1 reguler, 2 intensif). EXP quest harian 400.
// Hanya pemain hari pertama yang bertahan dan tidak pindah profesi.
import {readFileSync,writeFileSync,mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'; import {join} from 'node:path'; import {pathToFileURL} from 'node:url'
const akar=new URL('../',import.meta.url)
const beku=JSON.parse(readFileSync(new URL('toko-onee-sama/beku.json',akar)))
let k=readFileSync(new URL('toko-onee-sama/model.mjs',akar),'utf8').replace(/from '\.\.\//g,`from '${akar.href}`)
const g=(a,b)=>{if(k.split(a).length!==2)throw Error(a);k=k.replace(a,()=>b)}
g("if(t.level>=25) a.reached??=day-a.join+1","if(t.level>=25) a.reached??=day-a.join+1\n    if(t.level>=50) a.l50??=day-a.join+1")
g("if(examJob){exam.passed++;a.path.tier=1}","if(examJob){exam.passed++;a.path.tier=1;a.lulus??=day-a.join+1}")
g("  hasil.belanja=belanja\n","  hasil.belanja=belanja\n  hasil.orang=people.map(a=>({p:a.profile,j:a.join,q:a.quit,r:a.reached,l:a.l50,u:a.lulus,job:a.job,pindah:Object.keys(a.paths).length}))\n")
const d=mkdtempSync(join(tmpdir(),'l-'));writeFileSync(join(d,'m.mjs'),k);const {simulate}=await import(pathToFileURL(join(d,'m.mjs')).href)
const med=a=>a.sort((x,y)=>x-y)[a.length>>1]
const o=[]
for(const size of [50,100])for(const minat of [.25,.65])for(const seed of beku.seeds) o.push(...simulate({size,minat,seed,x:{...beku.x,expHarian:400}}).orang)
for(const p of [0,1,2]){const s=o.filter(a=>a.p===p&&a.j===1&&!a.q&&a.pindah===1);console.log(p,s.length,'L25',med(s.map(a=>a.r??999)),'lulus',med(s.map(a=>a.u??999)),'L50',med(s.map(a=>a.l??999)))}
