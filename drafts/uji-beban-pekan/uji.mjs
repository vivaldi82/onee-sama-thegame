import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {readFileSync, writeFileSync} from 'node:fs'
import {setTimeout as sleep} from 'node:timers/promises'
import {lab, p95} from '../uji-transaksi/lab.mjs'
import {act, buy, close, seed, verify, CHECKS, ask} from '../uji-data/alat.mjs'

const pg = createRequire(new URL('../uji-transaksi/package.json', import.meta.url))('pg')
const schema = readFileSync(new URL('../uji-data/skema.sql', import.meta.url), 'utf8')
const now = () => performance.now()
const round = n => +n.toFixed(3)
const one = async (db, sql, params) => (await db.query(sql, params)).rows[0]


const result = {akun:100, pekerja:20, checks:Object.keys(CHECKS).length, pekan:[]}
const workers = fn => Promise.all(Array.from({length:20}, (_, i) => fn(i)))
const waitUntil = t => sleep(Math.max(0, t - now()))
const metrics = times => times.length ? {n:times.length, p95ms:p95(times), maksMs:round(times.at(-1))} : {n:0}
let serial = 0
function sample() {
  return {times:[], codes:{}, timeouts:0, signal:[], gate:[], behind:[], deadlocks:0}
}
async function measure(s, fn) {
  const t = now(), key = 'd:' + ++serial
  for (let i = 0; ; i++) {
    let code
    try {
      const r = await fn(key)
      code = r.ok ? 'ok' : r.code
    } catch (e) {
      if (e.code !== '55P03') throw e
      s.timeouts++
      if (!i) continue
      code = e.code
    }
    s.codes[code] = (s.codes[code] ?? 0) + 1
    s.times.push(now() - t)
    return code
  }
}
function summary(s, ms) {
  return {...metrics(s.times), detik:round(ms/1000), aksiPerDetik:round(s.times.length*1000/ms),
    hasil:s.codes, '55P03':s.timeouts, '40P01':s.deadlocks}
}

const epoch = 'floor(extract(epoch from clock_timestamp())*1000000)::bigint'
const weekExpr = "date_trunc('week', now() at time zone 'Asia/Jakarta')::date"
let week = 0
function instrument(db, s, {hold, opening, guard, closed} = {}) {
  let received
  return {
    query:(...args) => db.query(...args),
    async connect() {
      const c = await db.connect()
      const start = week
      return {
        release:() => c.release(),
        async query(q, args) {
          try {
            if (q.startsWith('begin')) {
              await c.query(q)
              received ??= (await one(c,'select now()::text t')).t
              return
            }
            if (q.startsWith('insert into activity')) args[1] = received
            if (q.includes(weekExpr)) q = q.replace(weekExpr, '(' + weekExpr + ' + ' + start*7 + ')')
            if (q === 'select pg_advisory_xact_lock_shared($1)') {
              if (args[0] === 2) {
                const {a,b} = await one(c, 'select * from timed_signal()')
                s.signal.push([a,b])
                return
              }
              const t = now()
              await c.query(q, args)
              s.gate.push(now()-t)
              if (hold && !hold.started) {
                hold.started = true
                hold.enter.resolve()
                await c.query('select pg_sleep($1)', [hold.seconds])
              }
              return
            }
            if (q === 'select pg_advisory_xact_lock($1)') {
              const t = now()
              await c.query(q, args)
              opening.wait.push(now()-t)
              if (opening.ledger == null) {
                const r = await one(c, 'select sum(coins_delta+held_delta)::bigint total from ledger')
                opening.ledger = r.total
              }
              return
            }
            if (closed && q.startsWith('update offer set state=')) {
              const row = await one(c,q+' returning id,clock_timestamp()::text t,(select seen_at::text from heartbeat) seen',args)
              closed.push(row)
              return
            }
            if (guard && q.startsWith('select *,is_due(')) {
              return c.query(`select o.*, case when h.seen_at >= o.due_at
                then is_due(1::smallint,o.opened_at,o.due_at,h.seen_at) else false end late
                from offer o cross join heartbeat h where o.id=$1 for update of o`,args)
            }
            return await c.query(q,args)
          } catch (e) {
            if (e.code === '40P01') s.deadlocks++
            throw e
          }
        }
      }
    }
  }
}
async function check(db) {
  const bad = await verify(db)
  assert.deepEqual(bad,{})
  return bad
}
async function rollover(db, seconds) {
  const s = sample(), other = [], opening = {wait:[]}
  const hold = {seconds, enter:Promise.withResolvers()}
  const before = await one(db, 'select sum(coins+held)::bigint total from player')
  const t = now()
  const load = workers(async i => {
    for (let j=0; j<15; j++) {
      const p = i+1+(j%5)*20
      const slow = i===0 && j===2
      const pool = instrument(db,s,{opening,hold:slow ? hold : null})
      const first = now()
      await measure(s, key => act(pool,{player:p,command:1,key},async x => {
        await x.lock(p)
        x.pay(p,20,1)
      }))
      if (!slow) other.push(now()-first)
    }
  })
  await Promise.race([hold.enter.promise,load])
  week++
  await load
  const elapsed = now()-t
  const w = await one(db, `select count(*) n, min(money) money from week where start=${weekExpr} + $1::int`, [week*7])
  const after = await one(db,'select sum(coins+held)::bigint total from player')
  const checks = await check(db)
  const ok = w.n===1 && w.money===opening.ledger && before.total<w.money && w.money<after.total &&
    after.total-before.total===s.codes.ok && s.times.length===300 && !s.deadlocks
  return {tahanDetik:seconds,...summary(s,elapsed),lain:metrics(other), tungguBersama:metrics(s.gate),
    tungguEksklusif:metrics(opening.wait),baris:w.n, sebelum:before.total,ledger:opening.ledger,
    money:w.money,sesudah:after.total,checks,ok}
}
async function setup(db) {
  await db.query(`create function timed_signal(writer boolean default false,out a bigint,out b bigint,out acquired boolean) language plpgsql as $$
    begin
      a := ${epoch};
      acquired := true;
      if writer then
        begin
          perform pg_advisory_xact_lock(2);
        exception when lock_not_available then
          acquired := false;
        end;
      else
        perform pg_advisory_xact_lock_shared(2);
      end if;
      b := ${epoch};
    end $$`)
  for (let p=1;p<=100;p++) {
    const r = await act(db,{player:p, command:1}, async x => {
      await x.lock(p)
      x.pay(p,20,1000000)
    })
    assert.ok(r.ok)
    if (p===1) assert.ok((await ask(db,p,1,1,50)).ok)
  }
}

async function offers(db, n, ttl) {
  const lots = []
  for (let p=1; p<=100; p++) {
    const r = await act(db,{player:p,command:2},async x => {
      await x.lock(p)
      return {lot:await x.make(p,1,n/100)}
    })
    assert.ok(r.ok)
    lots.push(r.lot)
  }
  const {first,last} = await one(db,`with batch as (
    insert into offer(price,opened_at,due_at,seller_id,qty,kind_id)
    select 20,now(),now()+$2*interval '1 second',1+(i%100),1,1 from generate_series(0,$1::int-1) i
    returning id)
    select min(id) first,max(id) last from batch`,[n,ttl])
  assert.equal(last-first+1,n)
  await db.query('delete from stack where lot_id=any($1)',[lots])
  await db.query(`insert into stack(lot_id,owner_id,qty,kind_id,sold,offer_id)
    select ($1::bigint[])[seller_id],seller_id,1,1,false,id from offer where id between $2 and $3`,[lots,first,last])
  return {first,last}
}

async function resetBeat(db) {
  await db.query('truncate pause')
  return (await one(db,'update heartbeat set seen_at=clock_timestamp() returning seen_at::text t')).t
}
async function beat(c, limit, bot) {
  await c.query('begin')
  try {
    const {a,b,acquired} = await one(c,'select * from timed_signal(true)')
    if (!acquired) {
      await c.query('rollback')
      bot.timeout.push((b-a)/1000)
      bot.blocked.push([a,b])
      return false
    }
    const {age} = await one(c,`with instant as materialized (select clock_timestamp() t),
      pair as (select seen_at prev,t from heartbeat,instant),
      gap as (insert into pause(from_at,until_at,feature,cause)
        select prev,t,0,3 from pair where t-prev > $1*interval '1 second')
      update heartbeat set seen_at=t from pair returning
      extract(epoch from t-prev)::float8 age`,[limit])
    await c.query('commit')
    bot.windows.push([a,b])
    bot.age.push(age)
    bot.wait.push((b-a)/1000)
    return true
  } catch (e) {
    await c.query('rollback')
    throw e
  }
}
const botStats = () => ({wait:[],windows:[],timeout:[],blocked:[],age:[]})
async function traffic(db, seconds, slow, stock) {
  const {first,last} = stock
  const bot = botStats(), s = sample()
  const c = await db.connect(), h = await db.connect()
  let holds = 0
  await resetBeat(db)
  const start = now(), end = start + seconds*1000
  const load = workers(async () => {
    while (now()<end) {
      const o = stock.next++
      assert.ok(o<=last)
      const seller = (o-first)%100+1
      const pool = instrument(db,s)
      await measure(s, key => Math.floor((o-first)/100)%2
        ? close(pool,o,2,key) : buy(pool,seller%100+1,o,key))
    }
  }).then(()=>now()-start)
  const writer = async () => {
    let target = start+1000
    while (target<=end) {
      await waitUntil(target)
      const success = await beat(c,60,bot)
      target = success ? Math.max(now(),target+1000) : now()+1000
    }
  }
  const blocker = async () => {
    if (!slow) return
    for (let t=start+750; t+3000<end; t+=5000) {
      await waitUntil(t)
      await h.query('begin; select pg_advisory_xact_lock_shared(2); select pg_sleep(3); commit')
      holds++
    }
  }
  let elapsed
  try {
    ;[elapsed] = await Promise.all([load,writer(),blocker()])
  } finally {
    c.release()
    h.release()
  }
  const behindTimeout = []
  for (const [a,b] of s.signal) {
    if (bot.blocked.some(([queued,timeout]) => queued<=a && a<timeout))
      behindTimeout.push((b-a)/1000)
    if (bot.windows.some(([queued,acquired]) => queued<=a && a<=acquired && acquired<=b))
      s.behind.push((b-a)/1000)
  }
  const {age,pauses} = await one(db,`select extract(epoch from clock_timestamp()-seen_at)::float8 age,
    (select count(*) from pause where cause=3) pauses from heartbeat`)
  const maxAge = Math.max(age,...bot.age)
  const checks = await check(db)
  return {...summary(s,elapsed),tahan:holds,bot:metrics(bot.wait),bot55P03:metrics(bot.timeout),
    umurMaksDetik:maxAge, jeda:pauses,sinyalPemain:metrics(s.signal.map(([a,b])=>(b-a)/1000)),
    diBelakangBot:metrics(s.behind),diBelakangBot55P03:metrics(behindTimeout),checks,ok:maxAge<60 && !pauses && bot.wait.length>0 &&
      (!slow || bot.timeout.length>0) && !s.deadlocks && s.codes.ok===s.times.length}
}
async function outage(db, guard) {
  const {first,last} = await offers(db,500,3600)
  const bot = botStats(), s = sample(), closed = []
  const c = await db.connect()
  const stamp = await resetBeat(db)
  const zero = now()
  await db.query(`update offer set opened_at=$1, due_at=$1::timestamptz+interval '2 seconds'
    where id between $2 and $3`,[stamp,first,last])
  const wave = async (ids, phase) => {
    const begin = now(), pos = s.times.length
    let i = 0
    await workers(async () => {
      while (i<ids.length) {
        const o = ids[i++]
        const pool = instrument(db,s,{guard,closed})
        await measure(s, () => close(pool,o,3))
      }
    })
    const times = s.times.slice(pos)
    const ms = now()-begin
    return {fase:phase,...metrics(times),aksiPerDetik:round(times.length*1000/ms), ms}
  }
  const active = async () => (await db.query(
    'select id from offer where id between $1 and $2 and state=0 order by id',[first,last])).rows.map(r=>r.id)
  const phases = []
  try {
    const ids = await active()
    await waitUntil(zero+2100)
    phases.push(await wave(ids.slice(0,250),'tanpa sinyal'))
    await waitUntil(zero+6200)
    const concurrent = wave(ids.slice(250),'bot kembali')
    assert.ok(await beat(c,6,bot))
    phases.push(await concurrent)
    const remaining = await active()
    const {n,gap,exact} = await one(db,`select count(*) n,
      max(extract(epoch from until_at-from_at))::float8 gap,
      bool_and(from_at=$1 and until_at=h.seen_at and cause=3 and feature=0) exact
      from pause cross join heartbeat h`,[stamp])
    const back = now()
    for (let i=1;i<=2;i++) {
      await waitUntil(back+i*1000)
      assert.ok(await beat(c,6,bot))
    }
    phases.push(await wave(remaining,'sinyal melewati tenggat baru'))
    const end = now()
    const {early,unconfirmed,done} = await one(db,`select
      count(*) filter(where t < due_at + (until_at-from_at)) early,
      count(*) filter(where seen < due_at + (until_at-from_at)) unconfirmed,
      count(distinct o.id) filter(where state=3) done
      from unnest($1::bigint[],$2::timestamptz[],$3::timestamptz[]) a(id,t,seen)
      join offer o using(id) cross join pause`,[closed.map(r=>r.id),closed.map(r=>r.t),closed.map(r=>r.seen)])
    const checks = await check(db)
    return {guard,...summary(s,phases.reduce((sum,p)=>sum+p.ms,0)),durasiTotalDetik:round((end-zero)/1000),
      fase:phases.map(({ms,...p})=>p),jeda:n,detikJeda:gap,selangTepat:exact,
      aktifSetelahPulih:remaining.length,terlaluAwal:early,tanpaKonfirmasi:unconfirmed,selesai:done,checks,
      ok:n===1 && exact && gap>6 && remaining.length===500 && !early && !unconfirmed && done===500 &&
        !s.deadlocks && s.codes[16]===500 && s.codes.ok===500}
  } finally {c.release()}
}
await lab(async ({cfg, sql}) => {
  await sql('create database beban')
  const db = new pg.Pool({...cfg, database:'beban', max:26})
  try {
    await db.query(schema)
    await seed(db, 100)
    result.pg = (await one(db,'show server_version')).server_version
    await setup(db)
    for (const seconds of [...Array(10).fill(0),1.5,3]) {
      const r = await rollover(db,seconds)
      result.pekan.push(r)
      console.log('pekan',week,r.ok,r.aksiPerDetik,r['55P03'],r.maksMs)
    }
    result.tanpaPenjaga = await outage(db,false)
    console.log(result.tanpaPenjaga)
    result.denganPenjaga = await outage(db,true)
    console.log(result.denganPenjaga)
    const stock = await offers(db,100000,3600)
    stock.next = stock.first
    result.normal = await traffic(db,90,false,stock)
    console.log(result.normal)
    result.lambat = await traffic(db,65,true,stock)
    console.log(result.lambat)
  } finally {await db.end()}
})
writeFileSync(new URL('hasil.json', import.meta.url),JSON.stringify(result,null,2)+'\n')
