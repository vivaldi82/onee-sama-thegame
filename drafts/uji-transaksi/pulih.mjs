import assert from 'node:assert/strict'
import {setTimeout as sleep} from 'node:timers/promises'
import {check,reset} from './cek.mjs'
import {actor} from './lab.mjs'
import {setup,pair,pause,kill,random} from './lomba.mjs'

async function value(sql) {
  const [r]=await sql(`select
    (select json_agg(balance order by id) from player) wallets,
    (select json_agg(owner_id order by id) from unit) owners,
    (select json_agg(delta order by account) from ledger) entries,
    (select count(*) from audit where result like 'ok:%') succeeded,
    (select sum(fee) from action) fees,
    (select count(*) from outbox) messages`)
  return r
}
export async function nodeCrash({sql,cfg},report) {
  const web=actor(cfg,'web',2)
  const [a,b]=pair(0)
  await setup(sql)
  await web.request('run',a)
  const standard=await value(sql)
  await check(sql)
  let count=0
  for(const stage of ['before','after']) for(const same of [true,false]) {
    await setup(sql)
    const bot=actor(cfg,'bot',1)
    await kill(bot,bot.request('run',{...a,kill:stage}),stage)
    const retry=await web.request('run',same?a:{...b,claim:a.id})
    assert.equal(retry.replay,stage==='after')
    assert.equal(retry.answer,'ok:'+(stage==='after'||same?a.id:b.id))
    await check(sql)
    assert.deepEqual(await value(sql),standard)
    count++
  }
  await web.stop()
  report('7',{count,standard})
}

export async function dbCrash({sql,cfg,crash,recover},report) {
  const rounds=[],rand=random(5708)
  await setup(sql,20*80)
  const confirmed=[]
  for(let n=0;n<20;n++) {
    const bot=actor(cfg,'crash-bot',5),web=actor(cfg,'crash-web',5)
    const base=n*80
    const send=i=>(i%2?bot:web).request('run',pair(base+i)[0])
    const key='q'+n
    await sql("select admit($1,'player',$1||'L',false),admit($1,'player',$1||'U',true)",key)
    const committed=await Promise.all([send(0),send(1)])
    for(const r of committed) assert.equal(r.answer,'ok:'+r.id)
    const blocked=bot.request('run',{...pair(base+2)[0],kill:'before'})
    await pause([blocked],'before')
    const load=Array.from({length:77},(_,j)=>send(j+3).then(r=>{
      assert.equal(r.answer,'ok:'+r.id)
      committed.push(r)
    },e=>{
      if(!/connection|terminat|ECONN|timeout|closed|socket|EPIPE|server|Proses berhenti/i.test(e.message))throw e
    }))
    const pending=Promise.all(load)
    await sleep(8+rand(50))
    await Promise.all([crash(),pending])
    await Promise.all([bot.stop(true),web.stop(true),assert.rejects(blocked)])
    await recover()
    confirmed.push(...committed.map(r=>r.id))
    const [v]=await sql(`select count(*) filter(where id=any($1)) ack,count(*) total,
      count(*) filter(where id=$2) partial from action`,confirmed,pair(base+2)[0].id)
    assert.equal(+v.ack,confirmed.length)
    assert.equal(+v.partial,0)
    const [counts]=await sql(`select (select count(*) from player) p,(select count(*) from unit) u,
      (select count(*) from offer) o,(select count(*) from rights) r,
      (select count(*) from attempt) a,(select count(*) from audit) t,(select count(*) from outbox) m`)
    assert.deepEqual([+counts.p,+counts.u,+counts.o],[4800,6400,3200])
    assert.deepEqual([counts.r,counts.a,counts.t,counts.m],Array(4).fill(v.total))
    const [quota]=await sql(`select (select count(*) from quota) saved,
      (select count(*) from temporary_quota) lost_table`)
    assert.equal(+quota.saved,n+1)
    assert.equal(+quota.lost_table,0)
    await check(sql)
    rounds.push({round:n+1,ack:confirmed.length,total:+v.total})
    console.log('PostgreSQL',rounds.at(-1))
  }
  report('8',{rounds,logged:20,unlogged:0})
}

export async function messages({sql,cfg},report) {
  await reset(sql)
  let left=actor(cfg,'pengantar',2)
  const right=actor(cfg,'pengantar',2),rand=random(5709)
  let seq=0
  const push=(p,opts={})=>p.request('deliver',{token:'t'+(++seq),...opts})
  const enqueue=id=>sql('insert into outbox(id) values($1)',id)
  const wins=[0,0]
  for(let i=0;i<200;i++){
    await enqueue('race'+i)
    const replies=await Promise.all([left,right].map(async p=>{await sleep(rand(5));return push(p)}))
    assert.equal(replies.flat().length,1)
    wins[Number(!replies[0].length)]++
  }
  assert.ok(wins.every(n=>n>0))
  const duplicates={}
  for(const stage of ['taken','sent','marked']){
    await enqueue(stage)
    const old='old-'+stage
    const job=push(left,{kill:stage,lease:500,token:old})
    await pause([job],stage)
    assert.equal((await push(right)).length,0)
    await kill(left,job,stage)
    left=actor(cfg,'pengantar',2)
    await sleep(520)
    if(stage!=='marked') {
      const restarted=push(right,{pause:true})
      await pause([restarted],'owner')
      assert.equal(await left.request('mark',{token:old,ids:[stage]}),0)
      restarted.resume()
      assert.equal((await restarted)[0].id,stage)
    } else assert.equal((await push(right)).length,0)
    const [{n}]=await sql('select count(*) n from receipt where id=$1',stage)
    assert.equal(+n,stage==='sent'?2:1)
    duplicates[stage]=+n-1
  }
  await sql("insert into outbox(id) values ('always'),('sometimes'),('next')")
  const times={always:[],sometimes:[]}
  const until=performance.now()+8000
  let nextAt
  for(;;) {
    assert.ok(performance.now()<until,'pengiriman berhenti')
    const jobs=(await Promise.all([push(left),push(right)])).flat()
    for(const job of jobs) {
      if(job.id==='next') nextAt=times.always.length
      else times[job.id].push(+job.age)
    }
    if(!jobs.length) {
      if(!(await sql("select from outbox where not done and due<>'infinity'")).length)break
      await sleep(2)
    }
  }
  assert.ok(nextAt<4)
  for(const ages of Object.values(times)) {
    assert.equal(ages.length,4)
    for(let j=1;j<4;j++) {
      assert.ok(ages[j]-ages[j-1]>=30*2**(j-1))
      if(j>1)assert.ok(ages[j]-ages[j-1]>ages[j-1]-ages[j-2])
    }
  }
  const bad=await sql(`select o.id from outbox o left join receipt r using(id)
    group by o.id having count(r.id)<>case o.id when 'always' then 0 when 'sent' then 2 else 1 end
    or done<>(o.id<>'always') or (o.id='always' and (tries<>4 or failure is distinct from 'mock' or due<>'infinity'))`)
  assert.deepEqual(bad,[])
  await check(sql)
  await Promise.all([left.stop(),right.stop()])
  report('9',{wins,duplicates,times,nextAt})
}

export async function failures({sql,cfg},report) {
  const bot=actor(cfg,'bot',1)
  for(const fault of ['ledger','audit']) {
    await setup(sql)
    const before=await value(sql)
    const [a]=pair(0)
    await assert.rejects(bot.request('run',{...a,fault}),e=>e.code==='23502'&&e.message.includes(fault))
    assert.deepEqual(await value(sql),before)
    for(const t of ['action','attempt','rights','ledger','outbox','audit'])assert.equal((await sql('select * from '+t)).length,0)
    await check(sql)
    assert.equal((await bot.request('run',a)).answer,'ok:'+a.id)
    await check(sql)
  }
  await bot.stop()
  report('13',{rolledBack:2,recovered:2})
}
