import assert from 'node:assert/strict'
export async function reset(sql) {
  await sql('truncate player,offer,unit,action,attempt,rights,audit,ledger,outbox,receipt,quota,temporary_quota,requests')
}
export async function check(sql) {
  const [errors]=await sql(`select
    (select count(*) from player p where balance<0 or balance<>initial+coalesce((select sum(delta) from ledger where account=p.id),0)) balances,
    (select coalesce(sum(initial-balance),0) from player)-(select coalesce(sum(fee),0) from action) money,
    (select count(*) from offer o where 2<>(select count(*) from unit u where u.package=o.id and
      case when o.status='open' then u.reserved=o.id and u.owner_id is null
        else u.reserved is null and u.owner_id=case when o.status='buy' then (select buyer from action where id=o.winner) else o.seller end end)
      or (o.status='open')<>(o.winner is null)) units,
    (select count(*)-count(distinct claim) from action) duplicates,
    (select count(*) from action a where kind='buy' and (fee<>1 or
      2<>(select count(*) from ledger where tx=a.id and ((account=a.buyer and delta=-10) or (account=a.seller and delta=9))))) ledger,
    (select count(*) from action a where kind<>'freeze' and not exists(select from offer where winner=a.id and id=a.package and status=a.kind)) settlement,
    (select count(*) from action a where not exists(select from audit where id=a.id and result='ok:'||a.id)
      or not exists(select from outbox where id=a.id)
      or not exists(select from attempt where id=a.id and answer='ok:'||a.id)) evidence,
    (select count(*) from attempt t where answer is null or not exists(select from audit where id=t.id)
      or (answer like 'ok:%' and not exists(select from action where 'ok:'||id=t.answer))) missing`)
  for(const [key,n] of Object.entries(errors)) assert.equal(Number(n),0,key+'='+n)
}
