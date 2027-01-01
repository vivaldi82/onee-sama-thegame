import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {baru,buat,hitung} from './uji.mjs'
import {pasar,variasi} from '../deteksi-akun/pasar.mjs'
import {baca} from '../deteksi-akun/nilai.mjs'
import cfg from './beku.json' with {type:'json'}

const read=path=>readFileSync(new URL(path,import.meta.url),'utf8')

function batas(back,work=17,days=4,price=100){
  const players=Array.from({length:6},(_,id)=>({id,created:0,events:[]}))
  const trades=[]
  function jual(a,b,g,k){
    const at=50000+trades.length
    trades.push({a,b,g,k,q:1,open:at-8,at,used:true})
    players[a].events.push([6,at])
    players[b].events.push([7,at-8])
  }
  for(const p of players.slice(0,2)){
    for(let i=0;i<20;i++) p.events.push([i<work?1:2,Math.floor(i/4)*86400+i])
    for(let i=0;i<days;i++) p.events.push([5,i*86400+3600])
    jual(p.id,2,price,'a')
    jual(p.id,2,price,'a')
    jual(2,p.id,p.id?back:20,'b')
  }
  for(let i=0;i<12;i++) jual(2,3+i%3,40,'a')
  return {players,trades}
}

const tes=[
  [batas(20),2],[batas(21),1],[batas(20,16),1],[batas(20,17,5),1],[batas(20,17,4,40),1]
]
for(const [m,k] of tes) assert.equal(baru(baca(m.players,m.trades,cfg.rule)[2]),k)
assert.equal(baru({passed:true,list:[{value:100,back:0,signs:{hidup:true,harga:true}}]}),1)

function sql(){
  const seed=cfg.seeds[0],size=50
  const markets=tes.map(([m])=>m)
  for(const mode of variasi) markets.push(pasar({size,seed,mode,n:4}))
  markets.push(buat({size,seed,mode:'balik12',n:4}))
  for(const mode of ['1','2','3','4','5','teman']){
    for(const form of cfg.forms[mode==='teman'?'teman50':mode]) markets.push(buat({size,seed,mode,n:4,form}))
  }
  const players=[],trades=[],expected=[]
  for(const [i,m] of markets.entries()){
    const offset=players.length
    for(const c of baca(m.players,m.trades,cfg.rule)){
      expected.push([c.id+offset+1,baru(c),c.passed?c.list.length:0])
    }
    for(const p of m.players) players.push({...p,id:p.id+offset})
    for(const t of m.trades) trades.push({...t,a:t.a+offset,b:t.b+offset,k:i+'/'+t.k})
  }
  const stamp=t=>new Date(Date.parse('2027-01-04T00:00:00+07:00')+1000*t).toISOString()
  const kinds=new Map()
  for(const t of trades) if(!kinds.has(t.k)) kinds.set(t.k,kinds.size+1)
  const copy=(table,rows)=>{
    console.log('copy '+table+' from stdin;')
    console.log(rows.map(r=>r.join('\t')).join('\n'))
    console.log('\\.')
  }
  console.log('\\set ON_ERROR_STOP on\nbegin;')
  console.log(read('../../uji-data/skema.sql'))
  copy('item_kind(id,code,class,stage)',Array.from(kinds.values(),i=>[i,'k'+i,1,1]))
  copy('player(id,created_at)',players.map(p=>[p.id+1,stamp(p.created)]))
  const actions=[],ids=new Map()
  for(const p of players) for(const [cmd,t] of p.events){
    const id=actions.length+1
    actions.push([id,p.id+1,stamp(t),2,cmd,0,1,Number(cmd<=3)])
    if(cmd===6) ids.set(p.id+'-'+t,id)
  }
  const id=t=>ids.get(t.a+'-'+t.at)
  copy('activity(id,player_id,received_at,channel,command,result,economy_version,energy)',actions)
  copy('trade(action_id,buyer_id,seller_id,kind_id,qty,gross,fee,at,via)',trades.map(t=>
    [id(t),t.a+1,t.b+1,kinds.get(t.k),t.q,t.g,Math.ceil(t.g/20),stamp(t.at),1]))
  copy('offer(seller_id,price,qty,kind_id,opened_at,due_at,state,closed_action_id)',trades.map(t=>
    [t.b+1,t.g,t.q,kinds.get(t.k),stamp(t.open),stamp(t.open+259200),1,id(t)]))
  console.log('create temp table expected(id int primary key, kelas int, pemasok int);')
  copy('expected',expected)
  console.log("\\set akhir '2027-02-01 00:00:00+07'")
  console.log('create temp table hasil as')
  console.log(read('deteksi.sql'))
  console.log(`do $$ begin if exists
    (select 1 from expected e full join hasil h using(id)
     where e.kelas is distinct from h.kelas or e.pemasok is distinct from h.pemasok)
    then raise exception 'SQL berbeda'; end if; end $$;
    select kelas,count(*) as akun from hasil group by kelas order by kelas;
    select count(*) as aksi,(select count(*) from trade) as transaksi from activity;
    rollback;
    select count(*) as tersisa from pg_tables where schemaname='public';`)
}
if(process.argv[2]==='--sql') sql()
else {
  const saved=read('hasil.json')
  const ulang=await hitung()
  assert.ok(JSON.stringify(ulang,null,2)+'\n'===saved,'Pengulangan berbeda dari hasil.json')
  console.log('Identik dengan hasil.json termasuk sidik per benih. Jumlah benih',cfg.seeds.length)
}
