import {execFile,execFileSync,fork} from 'node:child_process'
import {promisify} from 'node:util'
import {randomUUID} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {setTimeout as sleep} from 'node:timers/promises'
import {once} from 'node:events'
import assert from 'node:assert/strict'
import pg from 'pg'

const name='onee-uji-057'
const image='postgres:16-alpine'
const docker=(...args)=>execFileSync('docker',args,{encoding:'utf8',windowsHide:true,timeout:60000}).trim()
const children=new Set()
export const p95=values=>+values.sort((a,b)=>a-b)[Math.ceil(values.length*.95)-1].toFixed(3)
export function actor(cfg,role,max) {
  const opts={...cfg,application_name:role,max,connectionTimeoutMillis:2000,
    idleTimeoutMillis:30000,options:'-c lock_timeout=2s'+(role==='pengantar'?' -c role=pengantar':'')}
  const p=fork(new URL('./proses.mjs',import.meta.url),[],{env:{...process.env,UJI057:JSON.stringify(opts)},windowsHide:true})
  children.add(p)
  let seq=0
  const tasks=new Map()
  p.on('message',({seq,stage,result,error,code,trace})=>{
    const job=tasks.get(seq)
    if(stage) return job.notify(stage)
    tasks.delete(seq)
    if(error) job.reject(Object.assign(Error(trace||error),{code}))
    else job.resolve(result)
  })
  p.once('exit',()=>{
    children.delete(p)
    for(const job of tasks.values()) job.reject(Error('Proses berhenti'))
  })
  function send(op,data) {
    const i=++seq
    const job=Promise.withResolvers()
    const event=Promise.withResolvers()
    tasks.set(i,{...job,notify:event.resolve})
    p.send({seq:i,op,data})
    return Object.assign(job.promise,{stage:Promise.race([event.promise,job.promise]),resume:()=>p.send({seq:i,op:'resume'})})
  }
  const request=(op,data)=>{
    const r=send(op,data)
    r.stage.catch(()=>{})
    return r
  }
  return {request,query:(sql,...args)=>request('query',{sql,args}),
    async stop(force=false) {
      if(!children.has(p))return
      const done=once(p,'exit')
      if(force)p.kill('SIGKILL')
      else p.send({op:'end'})
      await done
    }}
}
export async function lab(test) {
  const tag='uji057='+randomUUID()
  const password=randomUUID()
  assert.equal(docker('container','ls','-a','--filter','name=^/'+name+'$','--format','{{.Names}}'),'','Nama kontainer terpakai')
  assert.equal(docker('volume','ls','--filter','name=^'+name+'$','--format','{{.Name}}'),'','Nama volume terpakai')
  docker('image','inspect',image,'--format','{{.Id}}')
  let id,db
  const settings=['fsync=on','full_page_writes=on','synchronous_commit=on','shared_preload_libraries=pg_stat_statements','deadlock_timeout=40ms','lock_timeout=2s']
  try {
    docker('volume','create','--label',tag,name)
    const owned=()=>docker('volume','inspect',name,'--format','{{index .Labels "uji057"}}')===tag.split('=')[1]
    assert.ok(owned())
    process.env.POSTGRES_PASSWORD=password
    id=docker('run','--pull=never','-d','--name',name,'--label',tag,'-p','127.0.0.1::5432','-v',name+':/var/lib/postgresql/data','-e','POSTGRES_PASSWORD',image,'postgres',...settings.flatMap(v=>['-c',v]))
    delete process.env.POSTGRES_PASSWORD
    assert.match(id,/^[0-9a-f]{64}$/)
    const cfg={host:'127.0.0.1',port:Number(docker('port',id,'5432/tcp').split(':').pop()),user:'postgres',database:'postgres',password,connectionTimeoutMillis:2000}
    assert.ok(cfg.port>0)
    async function connect() {
      db=new pg.Pool(cfg)
      db.on('error',()=>{})
      for(let n=0;n<90;n++){
        try {await db.query('select 1');return}
        catch(e) {if(n===89) throw e;await sleep(250)}
      }
    }
    await connect()
    const sql=async (s,...args)=>(await db.query(s,args)).rows
    const [check]=await sql("select version(),current_setting('fsync') f,current_setting('full_page_writes') w,current_setting('synchronous_commit') s,current_setting('lock_timeout') l")
    console.log(check)
    assert.match(check.version,/PostgreSQL 16\./)
    assert.deepEqual([check.f,check.w,check.s,check.l],['on','on','on','2s'])
    await db.query(readFileSync(new URL('./uji.sql',import.meta.url),'utf8'))
    const crash=()=>promisify(execFile)('docker',['kill','--signal=KILL',id],{windowsHide:true,timeout:60000})
    const recover=async()=>{
      await db.end()
      docker('start',id)
      cfg.port=Number(docker('port',id,'5432/tcp').split(':').pop())
      assert.ok(cfg.port>0)
      await connect()
    }
    const memory=()=>Number(docker('exec',id,'cat','/sys/fs/cgroup/memory.current'))/1048576
    await test({cfg,sql,crash,recover,memory})
  } finally {
    for(const p of children)p.kill('SIGKILL')
    await db?.end()
    if(id&&/^[0-9a-f]{64}$/.test(id))docker('rm','-f',id)
    if(docker('volume','inspect',name,'--format','{{index .Labels "uji057"}}')===tag.split('=')[1])docker('volume','rm',name)
  }
}
