import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {grid,load,read} from './jalan.mjs'
import {groups} from './pilihan.mjs'
import {plan} from './validasi.mjs'
import {run} from './uji.mjs'
import {paired,key,sum,total,rate,avg,count,summary,money} from './nilai.mjs'
import {report,evidence} from './laporan.mjs'

const frozen=read('beku')
assert.deepEqual({...frozen.L,...frozen.K},groups.ukuran.P8)
const initial=load('awal')
let num=0
function verify(rows,tasks){
  assert.equal(rows.length,tasks.length)
  for(const [i,t] of rows.entries()){
    const {caseId,id,params:p}=tasks[i]
    assert.equal(t.id,id)
    assert.equal(key(t),key({...p,caseId}))
    const a=t.accounts
    assert.equal(a.length,{sedang:50,besar:100,kecil:10}[p.size])
    const team=Object.values(t.team)
    assert.equal(sum(team,j=>j.kas),0-t.fees)
    assert.equal(total(t,10),t.weeks.at(-1))
    assert.equal(total(t,1),0-t.fees)
    assert.equal(total(t,2),sum(team,j=>j.laku))
    assert.equal(total(t,7),sum(Object.values(t.replaced),n=>n))
    assert.ok(total(t,7)<=t.used&&t.used+t.listed<=sum(Object.values(t.issued),n=>n))
    assert.ok(a.every(v=>v.slice(2,6).every(x=>x>=0)&&v[7]>=0&&v[8]>=0&&[0,1].includes(v[9])&&v[10]>=0))
    assert.ok(team.every(j=>j.laku<=j.produksi&&j.kas===Math.trunc(j.kas)&&j.aksi<=24*t.weeks.length))
    assert.equal(total(t,4),t.stats.K.beli)
    assert.equal(total(t,5),t.stats.K.nyata)
    const price=t.stats.K.bayar/t.stats.K.beli
    assert.equal(count(a,v=>v[4]>0),t.stats.K.pembeli)
    assert.equal(count(a,v=>v[5]>v[4]*price),t.stats.K.pulih)
    assert.equal(count(a,v=>v[3]>0),t.stats.L?.pembeli??0)
    assert.equal(total(t,3),t.stats.L?.beli??0)
    assert.equal(sum(Object.values(t.items),v=>v[0]+v[2]),t.team.Builder.produksi)
    assert.equal(sum(Object.values(t.items),v=>v[0]),t.team.Builder.laku)
    for(const [k,s] of Object.entries(t.stats)){
      assert.equal(s.beli,t.items[k]?.[0]??0)
      assert.equal(s.bayar,t.items[k]?.[1]??0)
      assert.equal(s.dibuat,s.beli+(t.items[k]?.[2]??0))
    }
    const spread=team.map(j=>j.energi?j.kas/j.energi:0)
    const tests={uang:Math.abs((t.weeks.at(-1)-t.weeks[0])/t.weeks[0])<=.2,event:true,pasar:t.share>=.1,
      barang:team.every(j=>j.cabang&&rate(j)>=.6&&j.tercapai>=.5*j.niat&&j.niat>0),
      setara:Math.max(...spread)-Math.min(...spread)<=.3*1.5,insentif:team.every(j=>!j.gagal.length)}
    const lead=spread.at(-1)-Math.min(...spread)
    assert.equal(t.warn,lead>.3*1.5||t.bonus>.1*t.base||t.stats.K.nyata-t.stats.K.bayar>.1*t.work)
    assert.deepEqual(t.checks,tests)
    assert.equal(t.ok,Object.values(tests).every(Boolean))
    if(!p.l1) assert.equal(t.latihan+t.pameran,0)
    if(!p.form) assert.ok(a.every(v=>!v[4]||['Blacksmith','Jewelcraft'].includes(v[0])))
    if(p.noR) assert.ok(!t.stats.R)
    if(p.penuh) assert.equal(t.stats.B.beli,0)
    num++
  }
}
verify(initial,grid({V1:{}},undefined,{awal:{scenario:'awal'},utama:{},matang:{scenario:'matang'}}))
const tune={}
for(const [name,variants] of Object.entries(groups)){
  const rows=load(name)
  verify(rows,grid(variants))
  tune[name]=rows
}
const rows=load('validasi'),tasks=plan()
verify(rows,tasks)
const index=new Map(rows.map(t=>[t.id+'/'+key(t),t]))
for(const t of rows.filter(t=>t.caseId==='praktik75')){
  assert.deepEqual({...t,caseId:'utama'},index.get(t.id+'/'+key({...t,caseId:'utama'})))
}
for(const c of ['utama','awal','matang','panjang','kecil','nol','umur4','tanpaR','separuhK','separuhL']){
  const i=tasks.findIndex(o=>o.id==='LK'&&o.caseId===c)
  const {caseId,id,...raw}=rows[i]
  assert.deepEqual(run(tasks[i].params),raw)
}
const all=paired(rows)
const results={}
for(const u of all){
  const t=u.t
  for(const group of [t.caseId+'/'+t.id,t.caseId+'/'+t.id+'/'+t.minat,t.caseId+'/'+t.id+'/'+t.minat+'/'+t.size])
    (results[group]??=[]).push(u)
}
const main=results['utama/LK']
assert.equal(main.length,40)
for(const m of [.25,.65]) assert.equal(results['utama/LK/'+m].length,20)
function stats(r){
  const s=summary(r), ok=f=>count(r,f)
  return {...s,batas:ok(u=>u.cap>=.95),tanpa:ok(u=>u.noL>=.95),laba:ok(u=>u.buyer),
    cek:Object.keys(r[0].t.checks).map(k=>ok(u=>u.t.checks[k])),
    jumlahL:sum(r,u=>total(u.t,3)),jumlahK:sum(r,u=>total(u.t,4)),volume:sum(r,u=>total(u.t,2)),
    bersihK:sum(r,u=>u.kit),bersihL:sum(r,u=>u.net),ganti:sum(r,u=>total(u.t,7)),
    unit:avg(r,u=>rate(u.t.team.Builder)),nilai:avg(r,u=>money(u.t))}
}
const out=Object.fromEntries(Object.entries(results).map(([k,r])=>[k,stats(r)]))
const data={results,main,out,tune,initial,all,num}
const path=n=>new URL(n,import.meta.url)
const save=process.argv[2]==='tulis'
function check(name,expected,section=false){
  if(save) writeFileSync(path(name),expected)
  const text=readFileSync(path(name),'utf8').replaceAll('\r','')
  assert.equal(section?text.slice(text.indexOf('## Bukti validasi')):text,expected)
}
check('ringkas.json',JSON.stringify(out)+'\n')
check('HASIL.md',report(data).trim()+'\n')
const log='LOG-PUTARAN.md'
const head=readFileSync(path(log),'utf8').replaceAll('\r','').split('## Bukti validasi')[0].trimEnd()
const tail=evidence(data).trim()+'\n'
check(log,save?head+'\n\n'+tail:tail,!save)
console.log('Lulus',num,'pasar, termasuk',rows.length,'validasi. Sepuluh pengulangan cocok. Ringkasan, tabel log dan laporan cocok.')
