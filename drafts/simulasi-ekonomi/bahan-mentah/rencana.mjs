import assert from 'node:assert/strict'
import {control,regular,stress,events,sum,mean} from '../builder/rencana.mjs'
import {p,rule,main,ratio,pass,sales,limit,lead,extra,grid,a as old} from '../barang-builder/rencana.mjs'
import previous from '../barang-builder/beku.json' with {type:'json'}
import config from './parameter.json' with {type:'json'}
export {sum,mean,p,rule,main,ratio,pass,sales,limit,lead,extra}
export const a={...old,...config.ASUMSI}
const seeds=a.validasi.flat()
assert.equal(new Set(seeds).size,seeds.length)
assert.ok(Math.min(...seeds)>Math.max(...old.validasi))
for (const s of a.validasi) assert.equal(s.length,p.benihBaru.length)
const {hadiah,...h}=previous[0].x
const base={...h,...a.awal}
const A={id:'A',x:{...control,...old.standar,...a.awal,barang:''}}
export const groups={awal:[A,previous[0]],bahan:grid('K',a.bahan,base),
  bengkel:grid('B',a.bengkel,{...base,jumlah:a.bahan.jumlah[1]}).map(({id,x})=>({id,x:{...x,unitB:a.paketB[x.hargaB],
    interval:a.jarak[x.maksB-1],barang:x.rawat?'KBPR':'KBP'}}))}
const b15=groups.bengkel[15].x
groups.stok=grid('S',a.stok,{...b15,...a.kecil})
groups.pesan=grid('P',a.pesan,{...groups.stok[8].x,...a.papan})
groups.hemat=grid('E',a.hemat,{...groups.pesan[0].x,...a.terarah})
groups.sinyal=grid('T',a.sinyal,{...groups.hemat[16].x,...a.tawaran})
groups.arus=grid('D',a.arus,{...groups.sinyal[22].x,...a.patokan})
groups.pasok=grid('U',a.pasok,{...groups.arus[40].x,...a.pesananBaru})
groups.akhir=grid('F',a.akhir,{...groups.pasok[57].x,...a.batas})
groups.ulang=grid('L',a.ulang,{...groups.akhir[47].x,...a.revisi})
groups.rinci=grid('M',a.rinci,{...groups.ulang[42].x,...a.buku})
groups.porsi=grid('N',a.porsi,groups.ulang[42].x)
export const oldGroups=Object.keys(groups)
const next=a.lanjut
const fresh=next.validasi.flat()
assert.ok(fresh.every(s=>s>Math.max(...seeds)) && new Set(fresh).size===fresh.length)
for (const list of next.validasi) assert.equal(list.length,p.benihBaru.length)
const n59=groups.porsi[59]
const full={...n59.x,mingguan:p.mingguan,catatan:true,pagar:0}
const ref={...A,x:{...A.x,catatan:true}}
groups.energi=[ref,...next.energi.map(mingguan=>({id:'N'+mingguan,x:{...n59.x,mingguan,catatan:true}}))]
groups.laju=grid('C',next.laju,full)
groups.sketsa=grid('Q',next.sketsa,{...full,...next.pribadi})
groups.studio=grid('V',next.studio,{...groups.sketsa[6].x,...next.bahanProyek})
groups.galeri=grid('W',next.galeri,{...groups.sketsa[6].x,...next.pajang})
groups.kolektor=grid('Y',next.kolektor,{...groups.galeri[10].x,...next.etalase})
groups.jalur=grid('Z',next.jalur,groups.kolektor[15].x)
groups.biaya=grid('I',next.biaya,{...groups.kolektor[15].x,...next.murah})
groups.resep=grid('J',next.resep,groups.biaya[20].x)
groups.margin=grid('Mrg',next.margin,groups.biaya[20].x)
groups.harga=grid('Hrg',next.harga,groups.biaya[20].x)
export const workGap=t=>ratio(t.baru.stats.K.nyata-t.baru.stats.K.bayar,t.flow.work)
export const warning=t=>workGap(t)>a.batasWajib || extra(t)>a.batasWajib || lead(t)>limit(t)
export const rate=z=>ratio(z.laku,z.produksi)
export const gain=s=>s.beli?(s.nyata-s.bayar)/s.beli:null
export const match=(t,c)=>Object.entries(t.team).every(([j,v])=>rate(v)>=rule.lakuMin && rate(v)>=rate(c.team[j])-a.turunMaks)
export const profit=t=>['K','B'].every(k=>gain(t.baru.stats[k])>0)
export const compare=(u,v)=>v.lolos-u.lolos||v.sehat-u.sehat||v.syarat-u.syarat||v.aman-u.aman||u.penalti-v.penalti
export function rank(raw,controls) {
  return [...new Set(raw.map(b=>b.id))].map(id=>{
    const rows=raw.filter(b=>b.id===id)
    const runs=rows.flatMap(b=>b.runs).filter(main)
    const {minat,...x}=rows[0].x
    const safe=(t,i)=>!warning(t)&&match(t,controls[i])&&profit(t)
    return {id,x,lolos:pass(runs,(t,i)=>t.sehat&&safe(t,i)),sehat:pass(runs,t=>t.sehat),aman:pass(runs,safe),
      syarat:sum(runs,t=>pass(Object.values(t.checks),Boolean)),penalti:mean(runs,t=>t.penalty),laku:mean(runs,sales),
      gagal:mean(runs,t=>t.failed),jarak:mean(runs,t=>t.spread)}
  }).sort(compare)
}
export function freeze(round,load) {
  const controls=load('awal').filter(b=>b.id==='A').flatMap(b=>b.runs.filter(main))
  const winner=k=>rank(load(k),controls)[0]
  if (!round) return [winner('arus')]
  if (round===1) return [winner('ulang')]
  if (round===2) return [winner('porsi')]
  if (round===3) return [winner('kolektor')]
  if (round===4) return [winner('harga')]
  throw Error(round)
}
export function schedule(name,frozen,round=0) {
  const cases=[]
  function add(label,choices,markets=regular,patch={}) {
    for (const {id,x} of choices) for (const minat of a.minat) cases.push({label,id,x:{...x,...patch,minat},markets})
  }
  if (groups[name]) add(name,groups[name])
  else if (name==='validasi') {
    const all=[round<a.validasi.length ? A : ref,...frozen]
    add('utama',all,stress)
    if (round>=a.validasi.length) add('pembanding',[{id:n59.id,x:{...n59.x,catatan:true}}])
    if (round>0) add('lama',[previous[0]])
    add('event',all,events,{batas:p.ujiLanjutan.batas})
    add('tanpa',all.map(({id,x:{latihan,pameran,...x}})=>({id,x})))
  } else if (name==='urai') {
    const best=frozen[0].x
    add('ide',['',...a.gabungan].map(barang=>({id:barang||'dasar',x:{...best,barang:barang+(best.rawat&&barang.includes('B')?'R':'')}})))
    for (const dekorasi of a.dekorasi.filter(d=>d!==best.dekorasi)) add('dekorasi',frozen,regular,{dekorasi})
  } else if (name==='panjang' || name==='asal') {
    for (const penuh of [false,true]) add(penuh?'maksimal':'alami',frozen,regular,
      {penuh,pekan:a.pekanPanjang,...(name==='asal'?{asal:p.pekan}:{})})
  } else if (name==='rekam') {
    add('utama',[ref,{id:n59.id,x:{...n59.x,catatan:true}}])
  } else if (name==='peka') {
    add('tanpaProyek',frozen,regular,{proyekPribadi:false})
    add('tanpaBeli',frozen,regular,{nilaiSketsa:0})
    add('tanpaPremi',frozen,regular,{pengali:0,respons:0})
    add('tanpaUrut',frozen,regular,{rotasi:true})
  } else throw Error(name)
  return {cases,seeds:groups[name]?p.benih:[...a.validasi,...next.validasi][round]}
}
