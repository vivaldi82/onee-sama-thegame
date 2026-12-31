import assert from 'node:assert/strict'
import {setTimeout as sleep} from 'node:timers/promises'
import {check,reset} from './cek.mjs'
import {actor,p95} from './lab.mjs'

export function random(seed) {
  return n=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    return Math.floor(seed*n/4294967296)
  }
}

export async function setup(sql,n=1,cash=30,cross=false) {
  await reset(sql)
  await sql('insert into player select i,$2,$2 from generate_series(1,$1::int*3)i',n,cash)
  await sql(`insert into offer(id,seller) select i,3*((i-1)/2)+case when i%2=1 then 2 when $2 then 1 else 3 end
    from generate_series(1,$1::int*2)i`,n,cross)
  await sql('insert into unit(id,package,reserved) select id*2+j,id,id from offer,generate_series(0,1)j')
}
export function pair(i) {
  const buyer=3*i+1,offer=2*i+1
  return [{id:'a'+i,buyer,offer},{id:'b'+i,buyer,offer}]
}
export async function pause(jobs,stage) {
  for(const actual of await Promise.all(jobs.map(j=>j.stage))) assert.equal(actual,stage)
}
export async function kill(proc,job,stage) {
  await pause([job],stage)
  await Promise.all([assert.rejects(job,/Proses berhenti/),proc.stop(true)])
}

export async function races({sql,cfg},report) {
  const bot=actor(cfg,'bot',4),site=actor(cfg,'web',4),worker=actor(cfg,'worker',4)
  const count=200
  for(const ssi of [false,true]) {
    const all=[]
    for(const no of [1,2,3,4,'5b','5s',6,'6x']) {
      if(ssi&&no==='6x') continue
      await setup(sql,count,no===3?10:30,no===6||no==='6x')
      const rand=random(5700+parseInt(no))
      const sample=[],wins=Array(no===4?3:2).fill(0)
      for(let i=0;i<count;i++){
        const [a,b]=pair(i)
        if(no===1) b.claim=a.id
        if(no===2) b.buyer+=2
        if(no===3) b.offer++
        if(no===4) {
          a.hold=b.hold=true
          b.kind='withdraw'
          b.buyer++
          await sql("update offer set expires=clock_timestamp()+interval '60ms' where id=$1",a.offer)
        }
        if(no==='5s'||no==='5b') {
          b.kind='freeze'
          if(no==='5s')b.buyer++
        }
        if(no===6||no==='6x') {b.offer++;b.buyer++}
        if(no==='6x') a.fault=b.fault='reverse'
        const send=(p,x)=>p.request('run',{...x,ssi,delay:rand(5)})
        const jobs=[send(bot,a),send(site,b)]
        if(no==='6x') {
          await pause(jobs,'firstLock')
          jobs.forEach(j=>j.resume())
        }
        if(no===4) {
          await pause(jobs,'inside')
          await sql('select pg_sleep(greatest(0,extract(epoch from expires-clock_timestamp()))) from offer where id=$1',a.offer)
          jobs.push(send(worker,{id:'c'+i,kind:'expire',buyer:b.buyer,offer:a.offer}))
          await Promise.all(jobs.slice(0,2).map(async j=>{await sleep(rand(7));j.resume()}))
        }
        const replies=await Promise.all(jobs)
        sample.push(...replies)
        const good=replies.filter(x=>x.answer.startsWith('ok:')&&!x.replay)
        let winner
        if(no===1) {
          assert.equal(good.length,1)
          assert.equal(replies[0].answer,replies[1].answer)
          winner=Number(replies[0].replay)
        } else if(no==='5b'||no==='5s') {
          const [{id}]=await sql('select id from audit where id=any($1) order by seq',[a.id,b.id])
          winner=Number(id===b.id)
          assert.equal(replies[0].answer,winner?'deny:frozen':'ok:'+a.id)
          assert.equal(replies[1].answer,'ok:'+b.id)
          assert.ok((await sql('select frozen from player where id=$1',b.buyer))[0].frozen)
        } else if(no===6||no==='6x') {
          assert.equal(good.length,2)
          const [{id}]=await sql('select id from audit where id=any($1) order by seq',[a.id,b.id])
          winner=Number(id===b.id)
        } else {
          assert.equal(good.length,1)
          winner=replies.indexOf(good[0])
          if(no===3) assert.equal(replies[1-winner].answer,'deny:funds')
          if(no===2) assert.equal(replies[1-winner].answer,'deny:gone')
          if(no===4) {
            assert.ok(replies.every(x=>x.answer!=='deny:time'))
            const [times]=await sql('select bool_and((received>=expires)=(left(t.id,1)=\'c\')) valid from attempt t,offer o where o.id=$1 and t.id=any($2)',a.offer,replies.map(x=>x.id))
            assert.ok(times.valid)
          }
        }
        wins[winner]++
      }
      await check(sql)
      assert.equal(+(await sql('select count(*) n from attempt'))[0].n,sample.length)
      assert.equal(+(await sql('select count(*) n from audit'))[0].n,sample.length)
      if(no!=='6x') assert.ok(wins.every(n=>n>0),JSON.stringify({no,wins}))
      const summary=stats(sample)
      if(no==='6x')assert.equal(summary.dead,count)
      else all.push(...sample)
      report((ssi?'S':'R')+no,{count,wins,...summary})
    }
    report(ssi?'S':'R',stats(all))
  }
  await Promise.all([bot.stop(),site.stop(),worker.stop()])
}

function stats(sample) {
  return {n:sample.length,p95:p95(sample.map(x=>x.ms)),dead:sample.reduce((n,x)=>n+x.dead,0),
    serial:sample.reduce((n,x)=>n+x.serial,0)}
}

export async function broken({sql,cfg},report) {
  const bot=actor(cfg,'bot',2),web=actor(cfg,'web',2)
  const found={}
  for(const fault of ['unlocked','noRight','split']) {
    await setup(sql)
    const [a,b]=pair(0)
    const first=bot.request('run',{...a,fault})
    if(fault==='split') await kill(bot,first,'after')
    else {
      const second=web.request('run',{...b,claim:fault==='noRight'?a.id:b.id,buyer:fault==='noRight'?a.buyer:3,fault})
      if(fault==='unlocked') {
        await pause([first,second],'read')
        first.resume()
        await first
        second.resume()
      }
      const [x,y]=await Promise.all([first,second])
      if(fault==='noRight') {
        await check(sql)
        try {assert.equal(x.answer,y.answer,'hasil klik berbeda')}
        catch(e){found[fault]=e.message.split('\n')[0]}
      }
    }
    if(fault!=='noRight') {
      try {await check(sql)}
      catch(e) {if(e.code!=='ERR_ASSERTION')throw e;found[fault]=e.message.split('\n')[0]}
    }
    assert.ok(found[fault],fault)
  }
  await web.stop()
  report('kontrol',found)
}
