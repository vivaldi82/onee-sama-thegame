import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
import {grid,read} from '../builder-inti/jalan.mjs'
import {run} from '../builder-inti/uji.mjs'
import {avg,count,rate,sum} from '../builder-inti/nilai.mjs'

const {K,benih,cases}=read('beku')
const kontrol=read('ringkas')
const hasil={}
for(const nama of ['awal','matang','praktik25','panjang']){
  hasil[nama]={}
  const acuan=kontrol[nama+'/K']
  for(const cerita of [0.2,0.1]){
    const pasar=grid({K:{...K,cerita}},benih,{[nama]:cases[nama]}).map(t=>run(t.params))
    assert.equal(pasar.length,acuan.N)
    const kit=pasar.map(t=>t.stats.K)
    const terjual=sum(kit,k=>k.beli)
    const bersih=sum(kit,k=>k.nyata-k.bayar)
    const r={
      pasar:pasar.length, sehat:count(pasar,t=>t.ok),
      gagalPerSyarat:Object.fromEntries(Object.keys(pasar[0].checks).map(k=>[k,count(pasar,t=>!t.checks[k])])),
      unitBuilder:avg(pasar,t=>rate(t.team.Builder)),
      kitLaku:terjual, bersihK:bersih, bersihPerKit:bersih/terjual,
      pembeli:sum(kit,k=>k.pembeli), pembeliUntung:sum(kit,k=>k.pulih),
      pasarUntung:count(kit,k=>k.nyata>k.bayar)
    }
    if(cerita===0.2){
      assert.equal(r.sehat,acuan.sehat)
      assert.ok(Math.abs(r.unitBuilder-acuan.unit)<1e-9)
      assert.equal(r.kitLaku,acuan.jumlahK)
      assert.equal(r.bersihK,acuan.bersihK)
    }
    hasil[nama][cerita]=r
    console.log(nama,cerita,JSON.stringify(r))
  }
}
writeFileSync(new URL('hasil-060.json',import.meta.url),JSON.stringify(hasil,null,2)+'\n')
