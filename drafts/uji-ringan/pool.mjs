import {createRequire} from 'module';import fs from 'fs';import {execSync} from 'child_process';
const pg=createRequire('/tmp/ukur/bot/x.js')('pg');
const c={host:'127.0.0.1',port:5588,user:'postgres',database:'postgres'};
const a=new pg.Client(c);await a.connect();
await a.query(`drop table if exists p,o,l,au,ob,k;create table p(id int primary key,s bigint);create table o(id serial primary key,seller int,h int,ok bool default true);create table l(id bigserial primary key,p int,d int);create table au(id bigserial primary key,j jsonb,t timestamptz default now());create table ob(id bigserial primary key,j jsonb);create table k(id text primary key,h jsonb);insert into p select g,1000000 from generate_series(1,100) g;insert into o(seller,h) select 1+g%100,5 from generate_series(1,200000) g`);
let oid=0,n=0;const q=(l,p)=>l.sort((x,y)=>x-y)[Math.ceil(l.length*p)-1].toFixed(1);
async function beli(pool,b,lat){const t=performance.now();const x=await pool.connect();const w=performance.now()-t;try{const o=++oid;
await x.query('begin');await x.query("select pg_advisory_xact_lock_shared(1)");await x.query('insert into k values($1,$2)',['a'+(++n)+Math.random(),{}]);
const s=(await x.query('select seller from o where id=$1',[o])).rows[0].seller;
await x.query('select * from p where id=any($1) order by id for update',[[b,s]]);
await x.query('update o set ok=false where id=$1 and ok',[o]);
await x.query('update p set s=s-5 where id=$1',[b]);await x.query('update p set s=s+5 where id=$1',[s]);
await x.query('insert into l(p,d) values($1,-5),($2,5)',[b,s]);await x.query('insert into au(j) values($1)',[{b,s}]);await x.query('insert into ob(j) values($1)',[{b}]);
await x.query('commit');}catch(e){await x.query('rollback');throw e}finally{x.release()}lat.push(performance.now()-t);return w}
for(const max of [3,5,10,20]){const pool=new pg.Pool({...c,max});
 await Promise.all(Array.from({length:max},()=>pool.query('select pg_sleep(0.05)')));
 const L=[],W=[];for(let g=0;g<100;g++){W.push(...await Promise.all(Array.from({length:20},(_,i)=>beli(pool,1+(g*20+i)%100,L))));}
 const T=[];const t0=performance.now();let i=0;await Promise.all(Array.from({length:100},async(_,j)=>{while(i++<5000)await beli(pool,1+j,T)}));const tps=5000/((performance.now()-t0)/1000);
 const pids=(await a.query("select pid from pg_stat_activity where backend_type='client backend' and pid<>pg_backend_pid()")).rows.map(r=>r.pid);
 const priv=pids.map(p=>{const s=fs.readFileSync(`/proc/${p}/smaps_rollup`,'utf8');return ['Private_Dirty','Private_Clean'].reduce((z,k)=>z+ +s.match(new RegExp(k+': +(\\d+)'))[1],0)/1024});
 console.log(`pool ${max}: kelompok 20 p95 ${q(L,.95)} ms, maks ${q(L,1)}; antre p95 ${q(W,.95)}; 100 serentak p95 ${q(T,.95)} ms, ${tps.toFixed(0)} tps; memori pribadi/koneksi ${(priv.reduce((x,y)=>x+y,0)/priv.length).toFixed(1)} MB`);await pool.end();await new Promise(r=>setTimeout(r,300))}
const s=(await a.query('select sum(s) from p')).rows[0].sum;console.log('jumlah uang',s,'nyambung baru:');const z=[];for(let i=0;i<50;i++){const t=performance.now();const y=new pg.Client(c);await y.connect();z.push(performance.now()-t);await y.end()}console.log('p50',q(z,.5));await a.end();
