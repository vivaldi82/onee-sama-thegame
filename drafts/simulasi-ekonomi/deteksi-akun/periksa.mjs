import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {hitung} from './uji.mjs'
import {baca,kelas} from './nilai.mjs'
import {pasar,variasi,jumlah} from './pasar.mjs'
import beku from './beku.json' with {type:'json'}

const read=path=>readFileSync(new URL(path,import.meta.url),'utf8')
assert.deepEqual(beku.dummy,jumlah)
assert.deepEqual(beku.modes,variasi)
assert.deepEqual([beku.days,beku.small,beku.practice,beku.choice],[28,10,.25,'ringkas'])

function cekBatas(){
  const cek=signs=>kelas({passed:true,list:signs.map(s=>({signs:s}))},beku.choice)
  const h={hidup:true},p={harga:true},j={jeda:true}
  assert.equal(cek([j,j,{umur:true,giliran:true,serupa:true}]),0)
  assert.equal(cek([h,p]),1)
  assert.equal(cek([{...h,...j}]),1)
  assert.equal(cek([{...h,...j},{...h,...p}]),2)
  const profile=(id,n)=>({id,created:0,events:Array.from({length:20},(_,i)=>[i<n?1:2,i])})
  const tr=[0,1].flatMap(a=>[0,1].map(i=>({a,b:2,k:'A',q:1,g:40,at:100+i,open:85+i})))
  const test=(work,rows)=>kelas(baca([profile(0,work),profile(1,work),profile(2,0)],rows,beku.rule)[2],beku.choice)
  assert.equal(test(17,tr),2)
  assert.equal(test(16,tr),0)
  assert.equal(test(17,tr.map(t=>({...t,open:t.open-1}))),1)
  assert.equal(test(17,tr.map(t=>({...t,g:39}))),0)
}

function dataSQL(blocks){
  const players=[],trades=[]
  for(const [i,mode] of ['sosial',...variasi].slice(0,blocks).entries()){
    const r=pasar({mode,seed:beku.latihan[i%beku.latihan.length],size:100,n:i?4:0})
    const offset=players.length
    for(const p of r.players) players.push({...p,id:p.id+offset})
    for(const t of r.trades) trades.push({...t,a:t.a+offset,b:t.b+offset})
  }
  const cases=baca(players,trades,beku.rule)
  const stamp=t=>new Date(Date.parse('2027-01-04T00:00:00+07:00')+t*1000).toISOString()
  const kinds=[...new Set(trades.map(t=>t.k))]
  const copy=(table,rows)=>{
    console.log('copy '+table+' from stdin;')
    console.log(rows.map(row=>row.join('\t')).join('\n'))
    console.log('\\.')
  }
  console.log('begin;')
  console.log(read('../../uji-data/skema.sql'))
  copy('item_kind(id,code,class,stage)',kinds.map((k,i)=>[i+1,'k'+i,1,1]))
  copy('player(id,created_at)',players.map(p=>[p.id+1,stamp(p.created)]))
  const activities=[],ids=new Map()
  for(const p of players) for(const [cmd,t] of p.events){
    const id=activities.length+1
    activities.push([id,p.id+1,stamp(t),2,cmd,0,1,Number(cmd<=3)])
    if(cmd===6) ids.set(p.id+'-'+t,id)
  }
  const id=t=>ids.get(t.a+'-'+t.at)
  copy('activity(id,player_id,received_at,channel,command,result,economy_version,energy)',activities)
  copy('trade(action_id,buyer_id,seller_id,kind_id,qty,gross,fee,at,via)',trades.map(t=>
    [id(t),t.a+1,t.b+1,kinds.indexOf(t.k)+1,t.q,t.g,Math.ceil(t.g/20),stamp(t.at),1]))
  copy('offer(seller_id,price,qty,kind_id,opened_at,due_at,state,closed_action_id)',trades.map(t=>
    [t.b+1,t.g,t.q,kinds.indexOf(t.k)+1,stamp(t.open),stamp(t.open+259200),1,id(t)]))
  console.log('analyze player; analyze trade; analyze activity; analyze offer;')
  console.log('create temp table expected(id int primary key, kelas int, pemasok int);')
  copy('expected',cases.map(c=>[c.id+1,kelas(c,beku.choice),c.passed?c.list.length:0]))
  console.log('select count(*) as akun, (select count(*) from activity) as aksi, (select count(*) from trade) as transaksi from player;')
  console.log("\\set akhir '2027-02-01 00:00:00+07'")
  for(let i=1;i<=3;i++){
    console.log('\\timing on')
    console.log('create temp table hasil'+i+' as')
    console.log(read('deteksi.sql'))
    console.log('\\timing off')
    console.log('do $$ begin if exists (select * from expected e full join hasil'+i+
      ' h on e.id=h.id where e.kelas is distinct from h.kelas or e.pemasok is distinct from h.pemasok) then raise exception \'SQL berbeda\'; end if; end $$;')
  }
  console.log('select kelas,count(*) from hasil1 group by 1 order by 1; rollback;')
}

cekBatas()
if(process.argv[2]==='--sql'){
  console.log('\\set ON_ERROR_STOP on')
  dataSQL(1)
  dataSQL(10)
}else{
  const hasil=JSON.parse(read('hasil.json'))
  assert.deepEqual(beku,hasil.beku)
  const ulang=await hitung(false)
  assert.deepStrictEqual(ulang,hasil)
  console.log('Identik dengan hasil.json. Benih:',beku.seeds.length,'Pasar TASK-077 berpasangan:',ulang.task077.n)
}
