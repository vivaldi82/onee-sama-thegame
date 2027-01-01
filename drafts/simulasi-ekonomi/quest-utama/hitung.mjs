// node hitung.mjs <EXP quest harian> [baru]   sekitar 40 detik
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import beku from '../toko-onee-sama/beku.json' with {type:'json'}
import {syarat} from '../titipan/saring.mjs'
import {median,mean} from '../titipan-tahap/uji.mjs'

// Model TASK-077 tidak diubah. Salinan sementara hanya menambah pencatat EXP menurut sumber dan upah rata-rata.
const akar=new URL('../',import.meta.url)
let kode=readFileSync(new URL('toko-onee-sama/model.mjs',akar),'utf8').replace(/from '\.\.\//g,`from '${akar.href}`)
const ganti=(a,b)=>{if(kode.split(a).length!==2) throw Error('Model berubah: '+a);kode=kode.replace(a,()=>b)}
ganti('function gain(a,n){',`function gain(a,n,sumber='kerja'){
    if(a.profile===1 && !a.alt && a.join===1 && !a.reached) globalThis.EXP[sumber]=(globalThis.EXP[sumber]??0)+n
`)
ganti('gain(a,500)',"gain(a,500,'bonusAwal')")
ganti('gain(a,x.expHarian)',"gain(a,x.expHarian,'harian')")
ganti('gain(a,x.expTitipan)',"gain(a,x.expTitipan,'titipan')")
ganti('gain(a,bekal.exp)',"gain(a,bekal.exp,'bekal')")
ganti('  hasil.kas=keyed(','  hasil.upah=total.work/loss.workTotal\n  hasil.kas=keyed(')
const folder=mkdtempSync(join(tmpdir(),'quest-'))
writeFileSync(join(folder,'model.mjs'),kode)
const {simulate}=await import(pathToFileURL(join(folder,'model.mjs')).href)
rmSync(folder,{recursive:true})

const expHarian=Number(process.argv[2]??400), baru=process.argv[3]==='baru'
const seeds=baru?Array.from({length:20},(_,i)=>2050000000+i*7919):beku.seeds
const tetap=r=>['builder','lain','marjin','selisih','putar','mampu'].every(k=>syarat[k](r.data))
const persen=n=>(100*n).toFixed(1)+'%'
const skenario={acak:{},termurah:{termurah:true},praktik:{praktikBebas:true},praktikMurah:{praktikBebas:true,termurah:true}}
for(const [nama,ubah] of Object.entries(skenario)){
  globalThis.EXP={}
  const hasil=[],diagnosis={}
  for(const size of [50,100]) for(const minat of [.25,.65]) for(const seed of seeds)
    hasil.push(simulate({size,minat,seed,x:{...beku.x,...ubah,expHarian},diagnosis}))
  const n=f=>hasil.filter(f).length, e=globalThis.EXP, total=Object.values(e).reduce((s,v)=>s+v,0)
  const d=Object.values(diagnosis), akun=d.reduce((s,v)=>s+v.akun,0), saldo=d.reduce((s,v)=>s+v.saldo,0)
  const upah=hasil.map(r=>r.data.spread/r.upah), foto=h=>['median','p90','top'].map(k=>mean(hasil.map(r=>r.snapshots[h][k])).toFixed(k==='top'?3:0)).join('/')
  console.log(JSON.stringify({expHarian,baru,nama,
    quest:persen((e.harian+e.titipan)/total),harian:persen(e.harian/total),titipan:persen(e.titipan/total),
    lama:n(r=>Object.values(syarat).every(f=>f(r.data))),
    gabungan:n(r=>tetap(r)&&syarat.stabil(r.data)&&syarat.panjang(r.data)),
    oq164:n(r=>tetap(r)&&r.tanpaPergi<=.1&&syarat.panjang(r.data)),
    oq166:n(r=>tetap(r)&&r.data.drift13<=.2&&r.data.long<=1.2),
    kasTerendah:Math.min(...d.map(v=>v.saldo/v.akun*akun/saldo)).toFixed(3),
    hariKe25:median(hasil.flatMap(r=>r.cohort.awal)),pendatang90:median(hasil.flatMap(r=>r.cohort.baru)),
    builderTerendah:Math.min(...hasil.map(r=>r.data.builder)).toFixed(3),
    selisihPendapatan:mean(hasil.map(r=>r.data.selisih)).toFixed(3),lulusPendapatan:n(r=>r.data.selisih<=.3),
    upah:mean(hasil.map(r=>r.upah)).toFixed(2),selisihRC:mean(hasil.map(r=>r.data.spread)).toFixed(2),selisihUpah:mean(upah).toFixed(3),lulusUpah:upah.filter(v=>v<=.3).length,
    'median/p90/top10%':{30:foto(30),90:foto(90),180:foto(180)}}))
}
