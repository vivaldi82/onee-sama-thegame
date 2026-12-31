import assert from 'node:assert/strict'
import {simulate} from '../builder-inti/model.mjs'
import old from '../minat-rendah/beku.json' with {type:'json'}
import {warning,match,profit} from '../bahan-mentah/rencana.mjs'
import {actions,recent,drift} from '../minat-rendah/nilai.mjs'

export function run({seed,size,minat,scenario='campuran',...options}){
  const x={...old[0].x,minat,barang:'KBR',umur:10,expValue:1,amount:2,expWin:10,gabung:0,adoptL:1,adoptK:1,loss:0.5,sell:0.8,mat:1,
    jatahMandiri:0,jatahProfesi:0,boss:0,karya:0,rumah:0,spesial:0,asal:5,...options}
  x.umurBuilder=x.umurBlacksmith=x.umur
  x.jual=x.form==='own'
  if(x.plus) x.barang+='L'
  if(x.noR) x.barang=x.barang.replace('R','')
  const t=simulate({seed,size,scenario,x})
  const {team,checks,detail:d,baru:b}=t
  const jobs={}
  for(const [j,v] of Object.entries(team)) {
    const fail=Object.entries(v.uji).filter(([k,g])=>g.neto===null||g.neto<=['Beginner','Intermediate','Advance','Master','Legendary'].indexOf(k)+1)
    jobs[j]={akun:v.akun,cabang:v.branches,produksi:v.produksi,laku:v.laku,kas:v.kas,niat:v.niat,tercapai:v.tercapai,
      energi:v.energi,aksi:actions(t,j),gagal:fail.map(([k])=>k)}
  }
  assert.equal(t.failed,Object.values(jobs).reduce((s,v)=>s+v.gagal.length,0))
  const stats={}
  for(const k of x.barang) {
    const {dibuat,beli,bayar,nyata,pembeli,pulih,cek,tolak,kosong}=b.stats[k]
    stats[k]={dibuat,beli,bayar,nyata,pembeli,pulih,cek,tolak,kosong}
  }
  return {pay:t.payments,seed,size,minat,scenario,team:jobs,checks,ok:t.sehat,warn:warning(t)||team.Builder.perEnergi-Math.min(...Object.values(team).map(v=>v.perEnergi))>.3*1.5,profit:profit(t),
    stats,items:d.items,accounts:d.accounts,replaced:b.replaced??{},issued:b.sumber,listed:b.dijual,resold:b.terjual,
    practice:d.praktik.beli,exp:d.praktik.exp,galeri:d.ilustrasi,latihan:d.sekolah,pameran:d.pameran,ujian:d.ujian[0],work:t.flow.work,fees:t.flow.pasar,used:b.dipakai,graph:d.graphGifts,drift:t.drift,weeks:t.weeks,
    wave:drift(t),recent:t.weeks.length>5?recent(t):null,share:t.share,value:t.payments.nilaiOrang/t.payments.nilai,
    spread:t.spread,failed:t.failed,bonus:b.bonusB,base:b.dasarB}
}
