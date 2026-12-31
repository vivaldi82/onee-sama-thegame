import pg from 'pg'
import {run,deliver,mark,openWeek} from './aksi.mjs'
const config=JSON.parse(process.env.UJI057)
const pool=new pg.Pool(config)
pool.on('error',()=>{})
if(config.application_name.startsWith('crash-')) {
  pool.on('connect',client=>client.on('error',e=>{
    if(!/connection|terminat|ECONN|closed|socket|EPIPE/i.test(e.message))throw e
  }))
}
const paused=new Map()
process.on('message',async ({seq,op,data})=>{
  if(op==='resume') return paused.get(seq)?.()
  const signal=stage=>new Promise(resolve=>{
    paused.set(seq,resolve)
    process.send({seq,stage})
  })
  try {
    let result
    if(op==='run') result=await run(pool,data,signal)
    else if(op==='deliver') result=await deliver(pool,data,signal)
    else if(op==='mark') result=await mark(pool,data.token,data.ids)
    else if(op==='query') result=(await pool.query(data.sql,data.args)).rows
    else if(op==='switch') {
      const c=await pool.connect()
      try {
        await c.query('begin')
        const start=performance.now()
        await c.query(data.share?'select id from gate where id=$1 for update':'select pg_advisory_xact_lock($1)',[data.gate])
        result=performance.now()-start
        await c.query('update gate set off_now=true where id=$1',[data.gate])
        await c.query('commit')
      } finally {c.release()}
    }
    else if(op==='week') {
      const c=await pool.connect()
      try {
        await c.query('begin')
        await openWeek(c,data.week,data.id)
        await c.query('commit')
      } finally {c.release()}
    }
    else if(op==='end') {
      await pool.end()
      process.disconnect()
      return
    } else throw Error(op)
    process.send({seq,result})
  } catch(e) { process.send({seq,error:e.message,code:e.code,trace:e.stack}) }
  finally {paused.delete(seq)}
})
process.on('disconnect',()=>process.exit(0))
