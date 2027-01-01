import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import cfg from '../rilis-pertama/parameter.json' with {type:'json'}
import {simulate} from './model.mjs'
import {mean,median,sum} from './uji.mjs'

export const syarat={
  stabil:d=>d.drift13<=.1, panjang:d=>d.long<=1.5, builder:d=>d.builder>=.6, lain:d=>d.other>=.6,
  marjin:d=>d.marjin>0, selisih:d=>d.selisih<=.3, putar:d=>d.turn>=.1, mampu:d=>d.able>=.5,
  level:d=>d.d90!==null && d.d1<181 && d.d90<=1.5*d.d1, kas:d=>d.minimum>=.1
}
const entries=Object.entries
const map=(obj,f)=>Object.fromEntries(entries(obj).map(([k,v])=>[k,f(v,k)]))
const round=v=>{assert.ok(Number.isFinite(v));return +v.toFixed(5)}
export const main={...cfg.utama,stok:4,titip:.7,ongkos:5,tangga:[[100,50]],expHarian:200,expTitipan:100,termurah:false}
export const latih=[7200017,7201031,7202059,7203083,7204099]
export const tahap1={utama:{},gratis:{ongkos:0},ongkos10:{ongkos:10},tangga:{tangga:[[100,75],[130,50]]},
  pasar20:{potongan:20},acuan700:{acuan:700}}

function measure(rows){
  const count=f=>rows.filter(f).length
  const avg=f=>round(mean(rows.map(f)))
  const first=rows[0]
  const cohort=key=>{
    const times=rows.flatMap(r=>r.cohort[key])
    return {n:times.length,median:median(times),belum:times.filter(t=>t===181).length}
  }
  const awal=cohort('awal'),baru=cohort('baru')
  const levelGabungan=syarat.level({d1:awal.median,d90:baru.median})
  const ratios=rows.flatMap(t=>t.ratios)
  const t=map(first.titipan,(_,k)=>sum(rows.map(r=>r.titipan[k])))
  const gagal=r=>entries(syarat).filter(([,f])=>!f(r.data)).map(([k])=>k)
  return {
    pasar:rows.length,lulus:count(r=>gagal(r).length===0),
    perSyarat:map(syarat,f=>count(r=>f(r.data))),
    angkatan:{awal,baru,levelGabungan,lulusJikaGabungan:count(r=>levelGabungan && gagal(r).every(k=>k==='level'))},
    saldo:{hari60:avg(r=>r.data.m60),hari180:avg(r=>r.data.m180),median:avg(r=>r.snapshots[180].median),
      top10:avg(r=>r.snapshots[180].top),panjang:avg(r=>r.data.long),stabil:avg(r=>r.data.drift13)},
    kas:map(first.kas,(_,j)=>avg(r=>r.kas[j])),kurang10:map(first.kas,(_,j)=>count(r=>r.kas[j]<.1)),
    neto:map(first.jobs,(_,j)=>avg(r=>r.jobs[j].net)),selisih:avg(r=>r.data.selisih),
    rasio:{min:round(Math.min(...ratios)),rerata:round(mean(ratios)),maks:round(Math.max(...ratios)),
      dalamBatas:count(r=>r.data.low>=.8 && r.data.high<=1.2),termasukModal180:avg(r=>r.data.ratio)},
    titipan:{...t,terisi:round(t.isi/t.hadir)},
    arus:map(first.total,(_,k)=>avg(r=>r.total[k])),
    ...(first.stress?{akun:map(first.stress,(_,k)=>avg(r=>r.stress[k]))}:{}),
    sha256:createHash('sha256').update(JSON.stringify(rows)).digest('hex')
  }
}
export function test(x,seeds,alt=false,diagnosis){
  const rows=[]
  for(const size of [50,100]) for(const minat of [.25,.65]) for(const seed of seeds){
    rows.push(simulate({size,minat,seed,x,alt,diagnosis}))
  }
  const summary=measure(rows)
  if(diagnosis) summary.perAkun=map(diagnosis,r=>({
    akun:r.akun,akunDiBawah:r.diBawah,jual:round(r.jual/r.akun),beli:round(r.beli/r.akun),
    lain:round(r.lain/r.akun),saldo:round(r.saldo/r.akun)
  }))
  if(seeds.length===10){
    summary.kelompok=[50,100].flatMap(size=>[.25,.65].map(minat=>{
      const sub=rows.filter(r=>r.size===size && r.minat===minat)
      return {size,minat,lulus:sub.filter(r=>Object.values(syarat).every(f=>f(r.data))).length}
    }))
    summary.maxPanjang=round(Math.max(...rows.map(r=>r.data.long)))
    summary.kasDanStabil=rows.filter(r=>syarat.kas(r.data) && syarat.stabil(r.data)).length
    summary.terendah=map(rows[0].kas,(_,j)=>round(Math.min(...rows.map(r=>r.kas[j]))))
    summary.maxDrift=round(Math.max(...rows.map(r=>r.data.drift13)))
  }
  return summary
}
export function screen(options){
  return map(options,(v,id)=>{
    const m=test({...main,...v},latih)
    console.log(id,m.lulus,Object.values(m.perSyarat).join('/'),m.saldo.panjang,m.titipan.terisi)
    return {ubah:v,...m}
  })
}
export function validation({x,seeds}){
  assert.equal(new Set([...latih,...seeds]).size,15)
  assert.equal(seeds.length,10)
  const cases={utama:{},isi20:{titip:.2},isi40:{titip:.4},termurah:{termurah:true},tanpa:{pilihan:false},akun:{}}
  assert.equal(x.titip,.7)
  return map(cases,(v,id)=>{
    const m=test({...x,...v},seeds,id==='akun',id==='utama'?{}:undefined)
    if(id==='tanpa') assert.equal(m.arus.toko+m.arus.kosmetik+m.arus.pindah,0)
    console.log(id,m.lulus,Object.values(m.perSyarat).join('/'),m.saldo.panjang,m.titipan.terisi)
    return m
  })
}
export const load=file=>JSON.parse(readFileSync(new URL(file,import.meta.url),'utf8'))
const bertahap=[[100,75],[130,50]]
export const putaran1={
  gratisTangga:{ongkos:0,tangga:bertahap},gratis20:{ongkos:0,potongan:20},gratis700:{ongkos:0,acuan:700}
}
export const putaran2={
  gratisTangga20:{ongkos:0,potongan:20,tangga:bertahap},gratisTangga700:{ongkos:0,acuan:700,tangga:bertahap}
}
