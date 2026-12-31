import {setTimeout as sleep} from 'node:timers/promises'
import assert from 'node:assert/strict'

export async function run(pool, x, signal) {
  const {id, claim=id, kind='buy', buyer, offer, fault, gate=2} = x
  await sleep(x.delay || 0)
  const start = performance.now()
  const c = await pool.connect()
  const wait = performance.now()-start
  const q = (sql,...args)=>c.query(sql,args)
  const first = async (...args)=>(await q(...args)).rows[0]
  let received, limit=0, dead=0, serial=0
  try {
    if (x.rate) {
      const before=performance.now()
      assert.ok((await first("select admit($1,'player',$2,false) ok",buyer,id)).ok)
      limit=performance.now()-before
    }
    for (;;) {
      try {
        await q('begin isolation level '+(x.ssi?'serializable':'read committed'))
        received ??= (await first('select now()::text t')).t
        if (x.week) await openWeek(c,x.week,id)
        if (x.share) await q('select id from gate where id in (1,$1) order by id for share',gate)
        else {
          await q('select pg_advisory_xact_lock_shared(1)')
          if (gate!==1) await q('select pg_advisory_xact_lock_shared($1)',gate)
        }
        const closed=(await first('select bool_or(off_now) closed from gate where id in (1,$1)',gate)).closed
        if (x.hold && !serial && !dead) await signal('inside')
        const inserted=await q('insert into attempt values($1,$2,$3,null) on conflict do nothing',id,claim,received)
        let answer, replay=false
        if (!inserted.rowCount) {
          answer=(await first('select answer from attempt where id=$1',id)).answer
          replay=true
        } else if (closed) answer='deny:gate'
        else {
          await q('savepoint effect')
          const hint=await first('select seller from offer where id=$1',offer)
          const seller=hint.seller
          const players=[buyer,seller]
          if (fault==='reverse' && !dead) {
            await q('select id from player where id=$1 for update',buyer)
            await signal('firstLock')
          }
          const lock=fault==='unlocked'?'':' for update'
          const wallets=(await q('select * from player where id=any($1) order by id'+lock,players)).rows
          const item=await first('select *, $2::timestamptz>=expires expired from offer where id=$1'+lock,offer,received)
          assert.equal(item.seller,seller)
          const units=(await q('select * from unit where package=$1 order by id'+lock,offer)).rows
          if(fault==='unlocked') await signal('read')
          const fresh=fault==='noRight'||(await q('insert into rights values($1,null) on conflict do nothing',claim)).rowCount
          if (!fresh) {
            answer=(await first('select answer from rights where claim=$1',claim)).answer
            replay=true
          } else {
            if (kind==='freeze') await q('update player set frozen=true where id=$1',buyer)
            else if (item.status!=='open'||units.length!==2||units.some(u=>u.reserved!==offer)) answer='deny:gone'
            else if ((kind==='expire')!==item.expired) answer='deny:time'
            else if (wallets.some(p=>p.frozen)) answer='deny:frozen'
            else if (kind==='buy' && wallets.find(p=>p.id===buyer).balance<10) answer='deny:funds'
            else {
              await q('update offer set status=$2,winner=$3 where id=$1',offer,kind,id)
              await q('update unit set owner_id=$2,reserved=null where package=$1',offer,kind==='buy'?buyer:seller)
              if(kind==='buy') await q('update player set balance=balance+case when id=$1 then -10 else 9 end where id=$1 or id=$2',buyer,seller)
            }
            if(answer) await q('rollback to effect')
            else {
              answer='ok:'+id
              await q('insert into action values($1,$2,$3,$4,$5,$6,$7)',id,claim,kind,offer,buyer,seller,kind==='buy'?1:0)
              if(kind==='buy'&&fault!=='split') await q('insert into ledger values($1,$2,-10),($1,$3,$4)',id,buyer,seller,fault==='ledger'?null:9)
              await q('insert into outbox(id) values($1)',id)
              if(fault!=='noRight') await q('update rights set answer=$2 where claim=$1',claim,answer)
            }
          }
        }
        assert.ok(answer)
        if(inserted.rowCount) await q('update attempt set answer=$2 where id=$1',id,answer)
        await q('insert into audit(id,result) values($1,$2)',id,fault==='audit'?null:replay?'repeat:'+answer:answer)
        if(x.kill==='before') await signal('before')
        await q('commit')
        if(x.kill==='after'||fault==='split') await signal('after')
        if(fault==='split') await q('insert into ledger values($1,$2,-10),($1,$3,9)',id,buyer,seller)
        return {id,answer,replay,received,wait,limit,dead,serial,ms:performance.now()-start}
      } catch(e) {
        await q('rollback').catch(()=>{})
        if(!['40P01','40001'].includes(e.code)||dead+serial>=10) throw e
        if(e.code==='40P01') dead++
        else serial++
      }
    }
  } finally { c.release() }
}

export async function openWeek(c,week,id) {
  await c.query('select pg_advisory_xact_lock(3)')
  await c.query('insert into week select $1,$2,sum(balance) from player on conflict do nothing',[week,id])
}

export async function take(pool,token,n,lease) {
  return (await pool.query(`with batch as (
    select id from outbox where not done and due<=clock_timestamp() and
    (lease is null or lease<=clock_timestamp()) order by due,id limit $2 for update skip locked
    ) update outbox o set holder=$1,lease=clock_timestamp()+$3*interval '1 millisecond',tries=tries+1
    from batch b where o.id=b.id returning o.id,o.tries,extract(epoch from clock_timestamp()-o.created)*1000 age`,
    [token,n,lease])).rows
}

export async function mark(pool,token,ids,error=null) {
  return (await pool.query(`update outbox set done=$3::text is null,failure=$3,holder=null,lease=null,
    due=case when $3::text is null or tries>=4 then 'infinity'::timestamptz
    else clock_timestamp()+interval '30 milliseconds'*power(2,tries-1) end
    where holder=$1 and id=any($2) and lease>clock_timestamp()`,[token,ids,error])).rowCount
}

export async function deliver(pool,opts,signal) {
  const {token,kill,batch=1,lease=5000}=opts
  const jobs=await take(pool,token,batch,lease)
  if(!jobs.length) return []
  if(opts.pause) await signal('owner')
  if(kill==='taken') await signal('taken')
  const ids=jobs.map(x=>x.id)
  const fail=ids[0]==='always'||(ids[0]==='sometimes'&&jobs[0].tries<=3)
  if(!fail) await pool.query('insert into receipt(id,holder) select unnest($1::text[]),$2',[ids,token])
  if(kill==='sent') await signal('sent')
  assert.equal(await mark(pool,token,ids,fail?'mock':null),ids.length)
  if(kill==='marked') await signal('marked')
  return jobs
}
