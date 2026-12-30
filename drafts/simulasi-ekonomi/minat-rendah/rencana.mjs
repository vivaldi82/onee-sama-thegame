import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {regular,stress,events} from '../builder/rencana.mjs'
import {a,p,groups,main,sum,pass,match,profit,warning} from '../bahan-mentah/rencana.mjs'
import previous from '../bahan-mentah/beku-4.json' with {type:'json'}
import config from './parameter.json' with {type:'json'}
import {random} from './model.mjs'
import {grid} from '../barang-builder/rencana.mjs'

export const c=config.ASUMSI
export const file=name=>new URL(name,import.meta.url)
export const load=name=>JSON.parse(gunzipSync(readFileSync(file(name+'.json.gz'))))
export const A=groups.energi[0], {id,x}=previous[0], Y={id,x}
export const markets=regular.filter(main), old=a.lanjut.validasi[0]
export const train={kontrol:[A,Y],praktik:grid('P',c.praktik,x)}
train.potongan=grid('D',c.potongan,{...x,...c.otomatis})
train.mineral=grid('M',c.mineral,train.potongan[8].x)
train.ambang=grid('H',c.ambang,train.mineral[15].x)
train.tangga=grid('T',c.tangga,train.mineral[15].x)
train.saring=[...c.seleksi.map(i=>train.tangga[i]),...grid('S',c.pembanding,train.mineral[15].x)]
assert.equal(new Set(c.validasi).size,old.length)
assert.equal(c.validasi.length,old.length)
assert.ok(Math.min(...c.validasi)>Math.max(...a.lanjut.validasi.flat()))
export const five=(t,u)=>t.sehat&&profit(t)&&match(t,u)&&!warning(t)
export const cash=(t,u)=>Object.keys(t.team).every(j=>t.team[j].kas>=u.team[j].kas)
export const checks=r=>Object.keys(r[0].checks).map(k=>pass(r,t=>t.checks[k]))
export const pick=(raw,id,minat,label='utama',where=main)=>raw.filter(b=>b.label===label&&b.id===id&&
  (minat===null||b.x.minat===minat)).flatMap(b=>b.runs.filter(where))

// Satu hasil per susunan peminat. Undian kedua per akun menentukan nilai pribadi.
export function steps(size,seed) {
  const draw=random(seed^0x582c), values=[0]
  for(let i=0;i<sum(p.pasar[size],v=>v);i++) {
    const v=draw()
    draw()
    if(v<c.minat.at(-1)) values.push(v+1/2**32)
  }
  return [...new Set(values)].sort((u,v)=>u-v)
}
export const parts=['utama','peka','panjang']
export function schedule(name,frozen) {
  const cases=[]
  function add(label,list,seeds,scenarios=regular,interests=a.minat,patch={}) {
    for(const {id,x} of list) for(const minat of interests) {
      const tasks=scenarios.flatMap(m=>seeds.map(seed=>({...m,seed})))
      cases.push({label,id,x:{...x,...patch,minat},tasks})
    }
  }
  if(name==='saring') {
    add('utama',train.saring,p.benih)
    for(const [label,patch] of Object.entries({sedikit:{sketsa:c.sketsa.at(-1)},tanpaBeli:{nilaiSketsa:0},
      kosong:{sketsa:0},tetap:{ambang:0,penuhBiaya:0}})) add(label,train.saring,p.benih,markets,a.minat,patch)
  } else if(name==='lama') {
    add('maksimal',train.saring,p.benih,regular,a.minat,{pekan:a.pekanPanjang,penuh:true,asal:p.pekan})
  } else if(train[name]) add('utama',train[name],p.benih)
  else if(name==='rapuh') {
    add('utama',[A,Y],old,markets,c.minat)
    for(const sketsa of c.sketsa.slice(1)) add('sketsa'+sketsa,[Y],old,markets,c.minat,{sketsa})
  } else if(name.startsWith('titik')) {
    const chunk=Number(name.slice(5))
    for (const market of markets) for(const seed of old.filter((s,i)=>i%4===chunk)) {
      add('titik',[A,Y],[seed],[market],steps(market.size,seed))
    }
  } else {
    const [part,id]=name.split('-')
    const list=[A,Y,...frozen].filter(b=>b.id===id)
    assert.equal(list.length,1)
    const seeds=c.validasi
    if(part==='utama') {
      add(part,list,seeds,stress,a.minat,{rekam:true})
      add(part,list,seeds,markets,c.minat.filter(v=>!a.minat.includes(v)),{rekam:true})
      add('event',list,seeds,events,a.minat,{batas:p.ujiLanjutan.batas})
      add('tanpa',list.map(({id,x:{latihan,pameran,...x}})=>({id,x})),seeds)
    } else if(part==='panjang') {
      for(const penuh of id==='A'?[false]:[false,true]) add(penuh?'maksimal':'alami',list,seeds,regular,
        a.minat,{penuh,pekan:a.pekanPanjang,asal:p.pekan})
    } else if(part==='peka' && id!=='A') {
      for(const sketsa of [...c.sketsa.slice(1),0]) add('sketsa'+sketsa,list,seeds,markets,c.minat,{sketsa})
      add('tanpaBeli',list,seeds,regular,a.minat,{nilaiSketsa:0})
      if(id!==Y.id) {
        for(const mau of c.kesediaan) add('mau'+mau,list,seeds,regular,a.minat,{mau})
        add('seminat',list,seeds,regular,a.minat,{seminat:true})
        add('tetap',list,seeds,regular,a.minat,{ambang:0,penuhBiaya:0})
        add('tanpaSurplus',list,seeds,regular,a.minat,{surplus:0})
      }
    } else throw Error(name)
  }
  return cases
}
