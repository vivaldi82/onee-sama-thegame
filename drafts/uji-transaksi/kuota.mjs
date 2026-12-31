import assert from 'node:assert/strict'
import {setTimeout as sleep} from 'node:timers/promises'
import {check,reset} from './cek.mjs'
import {actor,p95} from './lab.mjs'
import {random} from './lomba.mjs'

export async function limits({sql,cfg},report) {
  const bot=actor(cfg,'bot',25),web=actor(cfg,'web',25)
  for(const ephemeral of [false,true]) {
    await reset(sql)
    const rand=random(5714)
    const groups=['A','B','admin']
    const wins=groups.map(()=>[0,0])
    const scope=g=>g==='admin'?'admin':'player'
    const key=(g,i)=>(g==='B'?'B':'A')+i
    const times=[]
    async function send(p,g,i,j) {
      const id=(p===bot?'b':'w')+g+i+'-'+j
      const start=performance.now()
      const [row]=await p.query('select admit($1,$2,$3,$4) ok',key(g,i),scope(g),id,ephemeral)
      times.push(performance.now()-start)
      return row.ok
    }
    for(let i=0;i<200;i++) {
      for(const g of groups){
        const burst=await Promise.all(Array.from({length:50},async (_,j)=>{
          await sleep(rand(5))
          return send(j%2?bot:web,g,i,j)
        }))
        assert.equal(burst.filter(Boolean).length,5)
      }
    }
    const first=await sql(`select account,scope,substring(id,1,1) proc from (
      select distinct on(account,scope) * from requests order by account,scope,seq) q`)
    for(const r of first) {
      const g=r.scope==='admin'?'admin':r.account[0]
      wins[groups.indexOf(g)][Number(r.proc==='w')]++
    }
    assert.ok(wins.flat().every(x=>x>0))
    const start=performance.now()
    for(const ms of [0,2000,4000,6000,8000,9000,9800,10200,10500,12200]){
      await sleep(Math.max(0,start+ms-performance.now()))
      await Promise.all(groups.map((g,j)=>send((ms/100+j)%2?web:bot,g,'roll',ms)))
    }
    const rows=await sql(`select account,scope,ok,(extract(epoch from stamp)*1000000)::bigint us,
      (a.result='limit') audited from requests r left join audit a using(id) order by r.seq`)
    const queues=new Map()
    let accepted=0
    for(const r of rows) {
      const k=r.account+'-'+r.scope
      const history=(queues.get(k)??[]).filter(t=>+r.us-t<10000000)
      assert.equal(r.ok,history.length<5)
      assert.equal(!!r.audited,!r.ok)
      if(r.ok) {history.push(+r.us);accepted++}
      queues.set(k,history)
    }
    assert.equal(rows.length,30030)
    assert.equal(queues.size,603)
    const table=ephemeral?'temporary_quota':'quota'
    const [state]=await sql('select count(*) n,bool_and(n=cardinality(stamps) and n<=5) valid from '+table)
    assert.equal(+state.n,603)
    assert.ok(state.valid)
    await check(sql)
    report('14'+(ephemeral?'U':'L'),{n:rows.length,accepted,refused:rows.length-accepted,p95:p95(times),wins})
  }
  await Promise.all([bot.stop(),web.stop()])
}
