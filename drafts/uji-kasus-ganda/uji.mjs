import assert from 'node:assert/strict'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { lab } from '../uji-transaksi/lab.mjs'
import * as a from '../uji-data/alat.mjs'
import * as d from '../uji-data/dugaan.mjs'

const file = path => new URL(path, import.meta.url)
const frozen = JSON.parse(readFileSync(file('../simulasi-ekonomi/deteksi-ulang/beku.json')))
const cfg = { ...frozen.rule, days: frozen.days, backPercent: frozen.backPercent, c_job: [1, 2, 3], c_work: [1], c_own: [4, 5] }
const output = file('./hasil.json')
const load = existsSync(output) ? JSON.parse(readFileSync(output)).load : undefined
const results = { load, checks: {}, trials: {} }
const sum = xs => xs.reduce((n, v) => n + v, 0)
const median = xs => xs.length ? xs.sort((a, b) => a - b)[Math.floor((xs.length - 1) / 2)] : null
const group = (rows, key) => Map.groupBy(rows, key)
const start = '2027-01-04T17:00:00+00:00', end = '2027-02-01T17:00:00+00:00'
const inWindow = t => t >= start && t < end
function seconds(t) {
  const [, month, day, hour, minute, second] = t.match(/^2027-(01|02)-(\d+)T(\d+):(\d+):([\d.]+)\+00:00$/)
  return ((Number(day) + (month === '02' ? 31 : 0)) * 24 + Number(hour)) * 3600 + Number(minute) * 60 + Number(second)
}
const total = (rows, f) => sum(rows.map(f))

function expected(trades, actions) {
  const sales = trades.filter(t => inWindow(t.at))
  const byPlayer = group(actions.filter(e => inWindow(e.at)), e => e.player_id)
  const sent = new Map(), received = new Map(), pairs = new Map()
  for (const rows of group(sales, t => [t.kind_id, t.tier, t.quality].join('/')).values()) {
    const enough = rows.length >= cfg.samples && new Set(rows.map(t => t.seller_id)).size >= cfg.sellers
    const price = enough ? median(rows.map(t => t.gross / t.qty)) : null
    for (const t of rows) {
      const { seller_id: s, buyer_id: b, gross } = t
      t.ref = enough ? price * t.qty : null
      const cheap = enough && gross * cfg.factor <= t.ref
      const [src, dst, v] = cheap ? [s, b, t.ref - gross] : [b, s, gross]
      sent.set(src, (sent.get(src) ?? 0) + v)
      received.set(dst, (received.get(dst) ?? 0) + v)
      const k = src + '/' + dst
      if (!pairs.has(k)) pairs.set(k, { src, dst, value: 0, odd: 0 })
      const p = pairs.get(k)
      p.value += v
      if (cheap || (enough && gross >= cfg.factor * t.ref)) p.odd += v
    }
  }
  const candidates = [...pairs.values()].filter(p => {
    p.back = pairs.get(p.dst + '/' + p.src)?.value ?? 0
    return sent.get(p.src) >= cfg.minimum && 100 * (p.value - p.back) >= cfg.share * sent.get(p.src)
  })
  const out = []
  for (const [player, incoming] of group(candidates, p => p.dst)) {
    if (total(incoming, p => p.value) * 100 < cfg.income * received.get(player)) continue
    const evidence = {}
    let net = 0, strong = 0
    for (const { src, value, back, odd } of incoming) {
      const events = byPlayer.get(src) ?? [], hours = Array(24).fill(0), days = new Set()
      let jobs = 0, work = 0
      for (const e of events) {
        const h = Math.floor(seconds(e.at) / 3600) + 7
        hours[h % 24]++
        if (e.result) continue
        if (cfg.c_job.includes(e.command)) jobs++
        if (cfg.c_work.includes(e.command)) work++
        if (cfg.c_own.includes(e.command)) days.add(Math.floor(h / 24))
      }
      const mono = jobs >= cfg.energy && work * 100 >= jobs * cfg.work && days.size <= cfg.privateDays
      const price = odd * 2 >= value
      if (!mono && !price) continue
      const signs = [mono, price, back * 100 <= value * cfg.backPercent]
      if (signs.every(Boolean)) strong++
      const both = sales.filter(t => (t.seller_id === player && t.buyer_id === src) || (t.seller_id === src && t.buyer_id === player))
      const priced = both.filter(t => t.ref !== null)
      const waits = both.filter(t => t.via !== 3 && t.opened !== null).map(t => seconds(t.at) - seconds(t.opened))
      net += value - back
      evidence[src] = { from: start, to: end, value, back,
        paid: total(both.filter(t => t.buyer_id === src), t => t.gross),
        paid_back: total(both.filter(t => t.seller_id === src), t => t.gross),
        trades: both.length, actual: priced.length ? total(priced, t => t.gross) : null,
        usual: priced.length ? total(priced, t => t.ref) : null,
        fast: waits.filter(n => n <= cfg.seconds).length, wait: waits.length ? Math.round(median(waits)) : null,
        jobs, work, own_days: days.size, hours, signs }
    }
    if (Object.keys(evidence).length) out.push({ player, net, level: strong >= 2 ? 2 : 1, evidence })
  }
  return out.sort((a, b) => a.player - b.player)
}

async function evidence(pool, q) {
  await a.seed(pool, 240)
  await q(`insert into activity(received_at,player_id,channel,command,result,economy_version)
    select '2027-01-04 17:00+00'::timestamptz + n * interval '3 hours',id,2,
      case when n<14 then 1 when n=14 then 2 else 4 end,case when n=16 then 10 else 0 end,1
    from player cross join generate_series(0,16) n;
    insert into activity(received_at,player_id,channel,command,result,economy_version)
    select '2027-01-01',id,2,1,0,1 from player;
    insert into ledger select id,received_at,10000,0,10000,0,player_id,1,20,null from activity where received_at='2027-01-01'`)
  const data = []
  for (let i = 1; i <= 240; i += 6) {
    const add = (s, b, gross, qty, kind, via, seconds, at = '2027-01-12 06:13:00+00') =>
      data.push([i + s, i + b, gross, qty, kind, via, seconds, at])
    for (let k = 0; k < 6; k++) add(k, (k + 1) % 6, 100, 1, 1, 1, 50)
    add(0, 1, 800, 2, 1, 1, 15, start)
    add(1, 0, 20, 1, 1, 2, 22)
    add(0, 1, 900, 1, 1, 1, 2, end)
    add(0, 1, 400, 1, 1, 1, 2, '2027-01-04 16:59:59.999999+00')
    add(0, 1, 100, 1, 1, 3, null, '2027-02-01 16:59:59.999999+00')
    add(2, 0, 400, 1, 1, 2, 8)
    add(0, 3, 500, 1, 1, 3, null)
    add(4, 5, 10, 3, 1, 1, 4)
    add(3, 0, 10, 1, 1, 1, 16)
    if (i === 1) add(1, 4, 700, 1, 2, 3, null)
  }
  await q(`with rows as materialized (select nextval('activity_id_seq') id,(v->>0)::int s,(v->>1)::int b,
    (v->>2)::int gross,(v->>3)::int qty,(v->>4)::int kind,(v->>5)::int via,(v->>6)::int delay,(v->>7)::timestamptz t
    from jsonb_array_elements($1) v), acts as (
    insert into activity(id,received_at,player_id,channel,command,result,economy_version) overriding system value
    select id,t,b,2,6,0,1 from rows), deals as (
    insert into trade select id,t,gross,0,s,b,qty,kind,0,0,via from rows)
    insert into offer(price,opened_at,due_at,closed_action_id,seller_id,qty,kind_id,state)
    select gross,t-delay*interval '1 second',t+interval '1 hour',id,s,qty,kind,1 from rows where via<>3`, [JSON.stringify(data)])
  await q(`insert into ledger
    select action_id,at,delta,0,10000+sum(delta) over(partition by p order by at,action_id),0,p,line,k,null
    from trade cross join lateral (values(seller_id,gross,1,11),(buyer_id,-gross,2,10)) v(p,delta,line,k);
    update player set coins=(select sum(coins_delta) from ledger where player_id=player.id)`)
  const raw = await q(`select t.seller_id,t.buyer_id,t.kind_id,t.quality,t.tier,t.gross,t.qty,t.via,to_json(t.at) as at,to_json(o.opened_at) as opened
    from trade t left join offer o on o.closed_action_id=t.action_id`)
  const actions = await q('select player_id,command,result,to_json(received_at) as at from activity')
  const actual = await d.scan(pool, end, cfg)
  assert.deepEqual(actual, expected(raw, actions))
  assert.ok(actual.some(r => r.evidence[5]?.usual === null))
  assert.ok(actual.some(r => r.player === 1 && r.evidence[2] && r.evidence[4]))
  const sources = new Set(actual.flatMap(r => Object.keys(r.evidence).map(Number)))
  const overlap = actual.filter(r => sources.has(r.player)).length
  assert.ok(overlap && actual.some(r => r.level === 2))
  results.evidence = { players: 240, trades: raw.length, cases: actual.length, overlap, pairs: total(actual, r => Object.keys(r.evidence).length) }
}

function instrument(pool, run) {
  return {
    query: pool.query.bind(pool),
    async connect() {
      const c = await pool.connect()
      return { release: () => c.release(), query: (s, v) => run(c, s, v) }
    }
  }
}

function proposal(pool, seen) {
  return instrument(pool, async (c, s, v) => {
    const r = await c.query(s, v)
    if (seen && s.includes('updated_at::text seen') && r.rows[0].seen !== seen) throw new a.Reject(30)
    if (s.startsWith('insert into sanction(starts_at,action_id')) {
      await c.query(`insert into proof081 select $1,$2,$3,p from unnest($4::int[]) p`, v)
    }
    if (s.startsWith('update sanction set annulled')) {
      await c.query(`insert into sanction(starts_at,action_id,case_id,player_id,kind)
        select p.at,p.action_id,p.case_id,p.player_id,3 from proof081 p
        join sanction old on old.id=(select sanction_id from case_file where id=$1) and old.player_id=p.player_id
        where not exists(select from sanction s where s.player_id=p.player_id and (s.case_id=p.case_id or (s.kind=3 and s.lifted_at is null)))
        order by p.case_id limit 1`, [v[0]])
    }
    return r
  })
}

async function compete(pool, first, second) {
  const held = Promise.withResolvers(), release = Promise.withResolvers(), waiting = Promise.withResolvers()
  const left = first(instrument(pool, async (c, s, v) => {
    if (s === 'commit' || s === 'rollback to s') { held.resolve(); await release.promise }
    return c.query(s, v)
  }))
  await Promise.race([held.promise, left])
  const right = second(instrument(pool, (c, s, v) => {
    waiting.resolve(c.processID)
    return c.query(s, v)
  }))
  let blocked = false
  try {
    const pid = await Promise.race([waiting.promise, right])
    while (!blocked) {
      const status = await Promise.race([right.then(() => null), pool.query('select cardinality(pg_blocking_pids($1)) n', [pid])])
      if (!status) break
      blocked = status.rows[0].n > 0
    }
  } finally { release.resolve() }
  const pair = await Promise.all([left, right])
  assert.ok(blocked, 'transaksi kedua tidak menunggu')
  return pair
}

const report = (player, supplier) => [{ player, level: 1, net: 100, evidence: { [supplier]: { value: 100, back: 0 } } }]
const must = r => { assert.ok(r.ok, JSON.stringify(r)); return r }
async function scenarios(pool, q, check) {
  await a.seed(pool, 4000)
  await q(`create table proof081(at timestamptz,action_id bigint,case_id int,player_id int,primary key(case_id,player_id));
    insert into activity(received_at,player_id,channel,command,result,economy_version) select now(),id,2,1,0,1 from player;
    insert into ledger select id,received_at,1000,0,1000,0,player_id,1,20,null from activity where command=1;
    update player set coins=1000`)
  const one = async (...args) => (await q(...args))[0]
  const open = async (m, s) => {
    assert.equal((await d.record(pool, report(m, s))).opened, 1)
    return one('select id,updated_at::text seen from case_file where player_id=$1 and kind=4 and state=0', [m])
  }
  const sanctions = p => q('select player_id,kind,case_id,annulled,lifted_at,id from sanction where player_id=$1 order by id', [p])
  let base = 0
  const batch = async (name, test) => {
    const tally = {}
    for (let i = 0; i < 50; i += 5) {
      const done = await Promise.allSettled(Array.from({ length: 5 }, (_, j) => {
        const p = base + (i + j) * 5 + 1
        return test(p, p + 1, p + 2, p + 3, (i + j) % 2 === 0, i + j)
      }))
      for (const r of done) {
        if (r.status === 'rejected') { console.error(name, i); throw r.reason }
        tally[r.value] = (tally[r.value] ?? 0) + 1
      }
    }
    base += 250
    results.trials[name] = tally
    console.log(name, tally)
  }
  const race = async (forward, left, right) => forward ? compete(pool, left, right) : (await compete(pool, right, left)).reverse()
  for (const how of ['dismiss', 'prove', 'dismissFixed']) {
    await batch('3.' + how, async (m, s, n, owner, forward) => {
      const { id, seen } = await open(m, s)
      const [scan, decision] = await race(forward, db => d.record(db, report(m, n)), db =>
        how === 'prove' ? d.prove(db, owner, id, [s], seen) : d.dismiss(how === 'dismiss' ? db : proposal(db, seen), owner, id, 'uji'))
      assert.equal(forward ? scan.updated : scan.opened, 1)
      const rows = await q(`select state,evidence from case_file f join suspicion on case_id=f.id where player_id=$1 order by f.id`, [m])
      assert.ok(rows.at(-1).evidence[n])
      assert.equal(rows.length, forward ? 1 : 2)
      assert.equal((await sanctions(s)).length, Number(!forward && how === 'prove'))
      if (forward && how === 'dismiss') {
        assert.ok(decision.ok && rows[0].state === 2)
        assert.equal((await d.record(pool, report(m, n))).opened, 0)
        return 'closedUnseen'
      }
      if (forward) assert.equal(decision.code, 30)
      else must(decision)
      assert.equal(rows.at(-1).state, 0)
      return forward ? 'staleRejected' : 'newCase'
    })
  }
  await check(3)
  for (const mode of ['shared', 'reverse', 'sharedFixed']) {
    await batch('4.' + mode, async (m, s, n, owner, forward) => {
      const reverse = mode === 'reverse', other = reverse ? s : n, src = reverse ? m : s
      const x = await open(m, s), y = await open(other, src)
      const apply = (c, p) => db => d.prove(mode === 'sharedFixed' ? proposal(db) : db, owner, c.id, [p], c.seen)
      const pair = await race(forward, apply(x, s), apply(y, src))
      pair.forEach(must)
      const bans = (await sanctions(s)).filter(t => t.kind === 3 && !t.lifted_at)
      assert.equal(bans.length, 1)
      for (const p of [m, other]) {
        const rows = await sanctions(p)
        assert.equal(rows.filter(t => t.kind === 2).length, 1)
        assert.equal(rows.filter(t => t.kind === 3).length, Number(reverse))
      }
      const records = await one(`select count(distinct case_id) n from (
        select case_id from sanction where player_id=$1 and kind=3 union all select case_id from proof081 where player_id=$1) z`, [s])
      assert.equal(records.n, mode === 'sharedFixed' ? 2 : 1)
      if (reverse) {
        assert.equal(pair[forward ? 0 : 1].days, 1)
        assert.equal(pair[forward ? 1 : 0].days, 7)
        return 'bothRecorded'
      }
      return records.n === 1 ? 'missingSupplierLink' : 'bothRecorded'
    })
  }
  await check(4)
  async function supplyStock(p, maker) {
    must(await a.act(pool, { player: maker, command: 2 }, async x => {
      await x.lock(p, maker)
      const lot = await x.make(maker, 1, 2)
      await x.q('update stack set owner_id=$1,sold=true where lot_id=$2', [p, lot])
      x.move({ lot, from: maker, to: p, qty: 2, reason: 3, first: true })
      await x.q("insert into errand values($1,(now() at time zone 'Asia/Jakarta')::date,1,1,'{}',null)", [p])
    }))
  }
  for (const action of ['buy', 'sell', 'ask', 'handIn']) {
    await batch('5.' + action, async (m, s, n, owner, forward) => {
      const c = await open(m, s)
      let offer
      if (action === 'buy' || action === 'sell') must(await a.craft(pool, action === 'buy' ? n : s, null, 1))
      if (action === 'buy') offer = must(await a.sell(pool, n, 1, 1, 10)).offer
      if (action === 'handIn') await supplyStock(s, owner + 1)
      const play = { buy: db => a.buy(db, s, offer), sell: db => a.sell(db, s, 1, 1, 10),
        ask: db => a.ask(db, s, 1, 1, 10), handIn: db => a.handIn(db, s, 1, { kind: 1 }) }
      const [decision, move] = await race(forward, db => d.prove(db, owner, c.id, [s], c.seen), play[action])
      must(decision)
      if (forward) assert.equal(move.code, 20)
      else must(move)
      const r = await one(`select held,(select count(*) from offer where seller_id=$1 and state=0) offers,
        (select count(*) from buy_request where player_id=$1 and state=0) asks,
        (select count(*) from trade where buyer_id=$1) bought,
        (select count(*) from errand where player_id=$1 and claim_action_id is not null) claims from player where id=$1`, [s])
      assert.deepEqual(r, { held: 0, offers: 0, asks: 0, bought: Number(!forward && action === 'buy'), claims: Number(!forward && action === 'handIn') })
      return forward ? 'blocked' : 'playedFirst'
    })
  }
  await check(5)
  for (const fix of [false, true]) {
    await batch(fix ? '6.fixed' : '6.original', async (m, s, n, owner, forward) => {
      const x = await open(m, s), y = await open(n, s)
      const use = db => fix ? proposal(db) : db
      must(await d.prove(use(pool), owner, x.id, [s], x.seen))
      const old = (await sanctions(s))[0]
      const appeal = must(await d.appeal(pool, s, old.id, 'uji')).case
      const pair = await race(forward, db => d.grant(use(db), owner, appeal), db => d.prove(use(db), owner, y.id, [s], y.seen))
      pair.forEach(must)
      const rows = await sanctions(s)
      assert.ok(rows[0].annulled && rows[0].lifted_at)
      const active = rows.filter(t => !t.lifted_at)
      assert.equal(active.length, Number(fix || forward))
      if (active.length) assert.equal(active[0].case_id, y.id)
      return active.length ? 'newBlock' : 'free'
    })
  }
  await check(6)

  await q("insert into week(start,opened_at,quest_budget,action_id,economy_version) values('2027-01-04',now(),10000,1,1)")
  for (const mode of ['cancel', 'full', 'expire']) {
    await batch('7.' + mode, async (p, rival, n, owner, forward) => {
      const [{ id }, fallback] = await q(`insert into onee_quest(opened_at,due_at,action_id,week_start,goal_qty,quota,reward_coins)
        select now()-interval '1 hour',now()+delay,nextval('activity_id_seq'),'2027-01-04',2,1,5
        from (values ($1::interval),(interval '2 days')) z(delay) returning id`, [mode === 'expire' ? '150 milliseconds' : '1 day'])
      if (mode === 'full') {
        must(await a.craft(pool, rival, null, 1, undefined, id))
        assert.equal((await a.fulfil(pool, rival, id)).code, 11)
        must(await a.craft(pool, rival, null, 1, undefined, id))
      }
      const close = async () => {
        if (mode === 'full') return must(await a.fulfil(pool, rival, id))
        if (mode === 'expire') return q('select pg_sleep(greatest(0,extract(epoch from due_at-clock_timestamp()))) from onee_quest where id=$1', [id])
        must(await a.act(pool, { player: owner, command: 72, signal: true }, async x => {
          await x.lock(owner)
          await x.q('update onee_quest set state=2,closed_action_id=$2 where id=$1 and state=0', [id, x.id])
        }))
      }
      let ran = false
      const craftPool = instrument(pool, async (c, s, v) => {
        if (s.includes('select * from player where') && !forward) { await close(); ran = true }
        const r = await c.query(s, v)
        if (s.includes('select z.id from onee_quest') && forward) { await close(); ran = true }
        return r
      })
      const key = 's:craft-' + p
      const made = await a.craft(craftPool, p, null, 1, key, id)
      assert.ok(ran)
      if (forward) must(made)
      else assert.equal(made.code, 28)
      const repeat = await a.craft(pool, p, null, 1, key, fallback.id)
      assert.ok(repeat.repeat && repeat.id === made.id)
      const claim = await a.fulfil(pool, p, id)
      assert.equal(claim.code, mode === 'expire' ? 15 : 13)
      assert.equal((await a.fulfil(pool, p, fallback.id)).code, 11)
      const r = await one(`select ref,(select coalesce(sum(progress),0) from onee_quest_player where player_id=$1) progress,
        (select count(*) from ledger where player_id=$1 and kind=23) rewards,
        (select count(*) from ledger where player_id=$3 and kind=23) rival from activity where id=$2`, [p, made.id, rival])
      assert.deepEqual(r, { ref: forward ? id : null, progress: Number(forward), rewards: 0, rival: Number(mode === 'full') })
      return forward ? 'creditNoReward' : 'rejected'
    })
  }
  await check(7)
  await batch('8.collect', async (p, s, n, owner, forward) => {
    await supplyStock(p, owner + 1)
    await q('insert into collectible select $1,item,case when item=1 then 19 else 20 end from unnest($2::int[]) item', [p, a.SET])
    const [buy, claim] = await race(forward, db => a.collect(db, p, 1), db => a.handIn(db, p, a.OLD[0], { kind: 1 }))
    must(buy)
    assert.equal((await one('select count(*) n from ledger where action_id=$1 and kind=36 and coins_delta<0', [buy.id])).n, 1)
    if (forward) must(claim)
    else assert.equal(claim.code, 34)
    const r = await one(`select (select count(*) from collectible where player_id=$1 and level=20) full_count,
      (select level from collectible where player_id=$1 and item=$2) old,claim_action_id,
      (select count(*) from stack where owner_id=$1) stacks from errand where player_id=$1`, [p, a.OLD[0]])
    assert.deepEqual(r, { full_count: a.SET.length, old: forward ? 1 : null, claim_action_id: forward ? claim.id : null, stacks: forward ? 0 : 1 })
    return forward ? 'oldGained' : 'rolledBack'
  })
  await check(8)
}

await lab(async ({ cfg }) => {
  const pool = a.pools('postgres://postgres:' + cfg.password + '@127.0.0.1:' + cfg.port + '/postgres', 24)
  const q = async (s, v) => (await pool.query(s, v)).rows
  const reset = async () => {
    await q('drop schema public cascade;create schema public')
    await q(readFileSync(file('../uji-data/skema.sql'), 'utf8'))
  }
  const check = async n => {
    const bad = await a.verify(pool)
    assert.deepEqual(bad, {})
    results.checks[n] = Object.keys(a.CHECKS).length
  }
  try {
    await reset()
    await evidence(pool, q)
    await check(2)
    console.log(results.evidence)
    await reset()
    await scenarios(pool, q, check)
  } finally { await pool.end() }
})
writeFileSync(output, JSON.stringify(results, null, 2) + '\n')
