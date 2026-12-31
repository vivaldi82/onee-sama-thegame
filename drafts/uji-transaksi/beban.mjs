import {lab,actor,p95} from './lab.mjs'
import {check,reset} from './cek.mjs'
import assert from 'node:assert/strict'
import {setTimeout as sleep} from 'node:timers/promises'
import {writeFileSync} from 'node:fs'

const results=[]
await lab(async ({sql,cfg,memory})=>{
  for(const size of [5,10,20]) {
    await reset(sql)
    await sql('insert into player select i,1000,1000 from generate_series(1,100)i')
    await sql('insert into offer(id,seller) select i,1+(i+49)%100 from generate_series(1,1200)i')
    await sql('insert into unit(id,package,reserved) select id*2+j,id,id from offer,generate_series(0,1)j')
    const bot=actor(cfg,'bot',size),web=actor(cfg,'web',size),worker=actor(cfg,'pengantar',size)
    await Promise.all([bot,web,worker].map(p=>p.query('select 1')))
    await sql('select pg_stat_statements_reset()')
    const start=performance.now(),data=[],ages=[],mem=[]
    let token=0,delivered=0
    async function poll() {
      const jobs=await worker.request('deliver',{token:String(++token),batch:40})
      delivered+=jobs.length
      ages.push(...jobs.map(j=>+j.age))
    }
    const until=t=>sleep(Math.max(0,start+t-performance.now()))
    for(let b=0;b<60;b++) {
      await until(b*10000)
      const burst=Array.from({length:20},(_,j)=>{
        const offer=20*b+j+1
        return (j%2?web:bot).request('run',{id:'load'+offer,buyer:(offer-1)%100+1,offer,rate:true})
      })
      const responses=await Promise.all(burst)
      data.push(...responses)
      await poll()
      if(b%5===0) {
        mem.push(memory())
        console.log(new Date().toISOString(),size,b+1,delivered)
      }
      for(let s=1;s<10;s++){await until(b*10000+s*1000);await poll()}
    }
    await until(600000)
    const [stats]=await sql(`select round((100*sum(total_exec_time) filter(where userid='pengantar'::regrole)/sum(total_exec_time))::numeric,3) share
      from pg_stat_statements where dbid=(select oid from pg_database where datname=current_database())`)
    assert.equal(delivered,1200)
    assert.equal(data.filter(x=>x.answer.startsWith('ok')).length,1200)
    assert.equal(+(await sql('select count(distinct id) n from receipt'))[0].n,1200)
    await check(sql)
    const summary={size,n:data.length,seconds:Math.round((performance.now()-start)/1000),p95ms:p95(data.map(x=>x.ms)),wait:p95(data.map(x=>x.wait)),limit:p95(data.map(x=>x.limit)),oldest:+Math.max(...ages).toFixed(2),MiB:+Math.max(...mem).toFixed(1),workerPct:+stats.share}
    console.log(summary)
    results.push(summary)
    writeFileSync(new URL('beban.json',import.meta.url),JSON.stringify(results,null,2)+'\n')
    await Promise.all([bot.stop(),web.stop(),worker.stop()])
  }
})
