import assert from 'node:assert/strict'
import {setTimeout as sleep} from 'node:timers/promises'
import {actor} from './lab.mjs'
import {reset,check} from './cek.mjs'
import {random} from './lomba.mjs'

export async function deadlines({sql,cfg},report) {
  await reset(sql)
  const worker=actor(cfg,'worker',1)
  await sql('create table pulse(seen timestamptz)')
  await sql('create table stops(source text primary key, span tstzrange)')
  await sql('create table sweep(at_time timestamptz, remaining interval, expired boolean)')
  await sql(`create function remaining(t0 timestamptz,t1 timestamptz,ttl interval,pauses tstzmultirange)
    returns interval language sql as $$
      select ttl-(t1-t0)+coalesce(sum(upper(r)-lower(r)),interval '0')
      from unnest(pauses * tstzmultirange(tstzrange(t0,t1))) r
    $$`)
  await sql(`create function resume_clock() returns void language plpgsql as $$
    declare
      last_seen timestamptz;
      restored timestamptz;
      left_time interval;
    begin
      select seen into strict last_seen from pulse for update;
      restored:=clock_timestamp();
      if restored-last_seen>interval '600ms' then
        insert into stops values ('bot',tstzrange(last_seen,restored));
      end if;
      update pulse set seen=restored;
      select remaining(last_seen-interval '200ms',restored,interval '450ms',range_agg(span))
        into left_time from stops;
      insert into sweep values(restored,left_time,left_time<=interval '0');
    end $$`)
  const rand=random(5711)
  const orders=[0,0]
  for(let n=0;n<200;n++) {
    const a=200+rand(300),b=200+rand(300)
    const [{ms}]=await worker.query(`with s as (select now() t),parts as (
      select t, tstzrange(t,t+interval '700ms') span from s union all
      select t, tstzrange(t+$1*interval '1ms',t+interval '700ms'+$2*interval '1ms') from s
    ) select extract(epoch from remaining(t-interval '200ms',t+interval '700ms'+$2*interval '1ms',
      interval '450ms',range_agg(span)))*1000 ms from parts group by t`,a,b)
    assert.equal(+ms,250)
    orders[0]++
    const [{rev}]=await worker.query(`with s as (select now() t),parts as (
      select t, tstzrange(t,t+interval '700ms'+$2*interval '1ms') span from s union all
      select t, tstzrange(t+$1*interval '1ms',t+interval '700ms') from s
    ) select extract(epoch from remaining(t-interval '200ms',t+interval '700ms'+$2*interval '1ms',
      interval '450ms',range_agg(span)))*1000 rev from parts group by t`,a,b)
    assert.equal(+rev,250)
    orders[1]++
  }
  const gaps=[]
  for(const mode of ['offline','maintenance','short']) {
    const bot=actor(cfg,'bot',1)
    await sql('truncate pulse,stops,sweep')
    await bot.query('insert into pulse values(clock_timestamp())')
    await sleep(100)
    await bot.query('update pulse set seen=clock_timestamp()')
    if(mode==='maintenance') await sql("insert into stops select 'maintenance',tstzrange(seen-interval '50ms',seen+interval '500ms') from pulse")
    await bot.stop(true)
    await sleep(mode==='short'?60:700)
    const [before]=await worker.query("select clock_timestamp()-seen>interval '600ms' stale from pulse")
    assert.equal(before.stale,mode!=='short')
    await worker.query('select resume_clock()')
    const [r]=await sql(`select expired,extract(epoch from remaining)*1000 ms,
        (select count(*) from stops where source='bot' and upper(span)=at_time) recorded
        from sweep`)
    assert.equal(+r.recorded,Number(mode!=='short'))
    assert.equal(r.expired,false)
    if(mode==='short') assert.ok(+r.ms<250)
    else assert.equal(+r.ms,mode==='offline'?250:300)
    gaps.push({mode,ms:+r.ms})
  }
  const [edge]=await worker.query(`with s as (select now() t)
    select remaining(t,t+interval '500ms',interval '250ms','{}')<=interval '0' early,
           remaining(t,t+interval '700ms',interval '250ms',tstzmultirange(tstzrange(t,t+interval '700ms')))>interval '0' later from s`)
  assert.ok(edge.early&&edge.later)
  await check(sql)
  await worker.stop()
  report('11',{orders,gaps,edge})
}
