import assert from 'node:assert/strict'
import {setTimeout as sleep} from 'node:timers/promises'
import {check} from './cek.mjs'
import {actor,p95} from './lab.mjs'
import {setup,pair,pause,random} from './lomba.mjs'

export async function gates({sql,cfg},report) {
  const bot=actor(cfg,'bot',12),web=actor(cfg,'web',12),button=actor(cfg,'panel',1)
  await button.query('select 1')
  for(const share of [false,true]) for(const gate of [1,2]) {
    const rand=random(5710+gate)
    const waits=[],wins=[0,0],pending=[0,0]
    await setup(sql,200*23)
    for(let i=0;i<200;i++) {
      const send=(j,opts={})=>(j%2?bot:web).request('run',{...pair(i*23+j)[0],share,delay:rand(4),...opts})
      const active=Array.from({length:20},(_,j)=>send(j,{hold:true}))
      await pause(active,'inside')
      const early=rand(1000)<500
      const toggle=sleep((early?25:0)+rand(5)).then(()=>button.request('switch',{gate,share}))
      const edge=sleep((early?0:25+rand(135))+rand(5)).then(async()=>{
        const [state]=await sql("select exists(select from pg_stat_activity where application_name='panel' and wait_event_type='Lock') blocked")
        const r=await send(20)
        if(state.blocked)pending[Number(r.answer==='deny:gate')]++
        return r
      })
      await sleep(50)
      for(const job of active)job.resume()
      const replies=await Promise.all(active)
      assert.ok(replies.every(x=>x.answer==='ok:'+x.id))
      waits.push(await toggle)
      const r=await edge
      if(r.answer==='deny:gate')wins[1]++
      else {assert.equal(r.answer,'ok:'+r.id);wins[0]++}
      const after=await Promise.all([send(21),send(22)])
      assert.ok(after.every(x=>x.answer==='deny:gate'))
      await sql('update gate set off_now=false where id=$1',gate)
    }
    assert.ok(wins.every(v=>v>0),JSON.stringify({gate,share,wins}))
    await check(sql)
    report('10'+(share?'F':'A')+gate,{wins,pending,p95:p95(waits),max:+Math.max(...waits).toFixed(3)})
  }
  await Promise.all([bot.stop(),web.stop(),button.stop()])
}

export async function weeks({sql,cfg},report) {
  await setup(sql,200)
  const bot=actor(cfg,'bot',1),one=actor(cfg,'worker1',1),two=actor(cfg,'worker2',1)
  const rand=random(5712),wins=[0,0,0]
  for(let i=0;i<200;i++) {
    const week=i+1
    const [entry]=pair(i)
    const [r]=await Promise.all([
      bot.request('run',{...entry,week,delay:rand(8)}),
      ...[one,two].map(async(p,j)=>{await sleep(rand(8));return p.request('week',{week,id:'w'+j})})
    ])
    assert.equal(r.answer,'ok:'+entry.id)
    const opened=await sql('select * from week where id=$1',week)
    assert.equal(opened.length,1)
    assert.equal(+opened[0].base,18000-i)
    wins[[entry.id,'w0','w1'].indexOf(opened[0].opener)]++
  }
  assert.ok(wins.every(n=>n>0))
  await check(sql)
  await Promise.all([bot.stop(),one.stop(),two.stop()])
  report('12',{wins})
}
