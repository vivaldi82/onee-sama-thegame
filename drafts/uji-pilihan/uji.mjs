import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { lab } from '../uji-transaksi/lab.mjs'
import * as a from '../uji-data/alat.mjs'

const result = { seed: 83025, steps: {}, races: {}, checks: {} }
let seed = result.seed
function pick(list) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return list[Math.floor(seed / 2 ** 32 * list.length)]
}

// DATABASE_URL: basis data kosong. Tanpa itu skrip memakai kontainer sementara
const run = process.env.DATABASE_URL ? f => f({ url: process.env.DATABASE_URL }) : lab
await run(async ({ cfg, url }) => {
  const pool = a.pools(url ?? 'postgres://postgres:' + cfg.password + '@127.0.0.1:' + cfg.port + '/postgres', 6)
  const q = async (sql, args) => (await pool.query(sql, args)).rows
  async function check(n) {
    assert.deepEqual(await a.verify(pool), {})
    result.checks[n] = Object.keys(a.CHECKS).length
  }
  const craft = p => a.craft(pool, p, null, 1)
  const choose = (p, id) => a.choose(pool, p, id)
  const close = id => a.act(pool, { command: 72, signal: true }, async x => {
    const r = await x.q('update onee_quest set state=2,closed_action_id=$2 where id=$1 and state=0', [id, x.id])
    assert.equal(r.rowCount, 1)
  })
  const [{ base }] = await q('select clock_timestamp()::text base')
  async function open(minutes, goal, quota) {
    const [{ id }] = await q(`insert into onee_quest(opened_at,due_at,action_id,week_start,goal_qty,quota,reward_coins)
      values($1::timestamptz-interval '1 hour',$1::timestamptz+make_interval(mins=>$2),nextval('activity_id_seq'),'2027-01-04',$3,$4,5) returning id`,
      [base, minutes, goal, quota])
    return id
  }

  async function randomSteps() {
    const players = [1, 2, 3, 4]
    const chosen = [null, null, null, null, null]
    const quests = []
    async function add() {
      const minutes = pick([10, 20, 30, 40]), goal = pick([1, 2, 3, 4]), quota = pick([1, 2, 4])
      quests.push({ id: await open(minutes, goal, quota), minutes, goal, quota, active: true,
        progress: [0, 0, 0, 0, 0], done: new Set() })
    }
    for (let i = 0; i < 4; i++) await add()
    for (let i = 1; i <= 2000; i++) {
      const active = quests.filter(r => r.active)
      const op = active.length < 2 ? 'open' : pick(['open','open','close','expire','choose','choose','craft','craft','craft','craft','fulfil','fulfil'])
      result.steps[op] = (result.steps[op] ?? 0) + 1
      const p = pick(op === 'choose' ? [1, 2, 3] : players)
      const available = active.filter(r => r.progress[p] < r.goal)
      const ready = active.filter(r => r.progress[p] === r.goal && !r.done.has(p))
      const r = pick(op === 'fulfil' && ready.length ? ready : active)
      if (op === 'open') await add()
      if (op === 'close' || op === 'expire') {
        if (op === 'close') assert.ok((await close(r.id)).ok)
        else await q("with h as (update heartbeat set seen_at=clock_timestamp()) update onee_quest set due_at=clock_timestamp()-interval '1 second' where id=$1", [r.id])
        r.active = false
      }
      if (op === 'choose') {
        const reply = await choose(p, r.id)
        assert.equal(reply.ok, available.includes(r))
        if (reply.ok) chosen[p] = r.id
      }
      if (op === 'craft') {
        const target = available.find(t => t.id === chosen[p]) ??
          available.sort((x, y) => x.minutes - y.minutes || x.id - y.id)[0]
        assert.ok((await craft(p)).ok)
        if (target) target.progress[p]++
      }
      if (op === 'fulfil') {
        const reply = await a.fulfil(pool, p, r.id)
        assert.equal(reply.ok, ready.includes(r))
        if (reply.ok) {
          r.done.add(p)
          if (r.done.size === r.quota) r.active = false
        }
      }
      const expected = quests.flatMap(t => players.filter(j => t.progress[j]).map(j =>
        [t.id, j, t.progress[j], t.done.has(j)]))
      const [snapshot] = await q(`select (select array_agg(quest_pick order by id) from player where id<=4) picks,
        (select json_agg(json_build_array(quest_id,player_id,progress,done_action_id is not null)
          order by quest_id,player_id) from onee_quest_player) progress`)
      assert.deepEqual(snapshot.picks, chosen.slice(1), 'pilihan ' + i)
      assert.deepEqual(snapshot.progress ?? [], expected, 'kemajuan ' + i)
    }
    result.fulfilled = quests.reduce((sum, r) => sum + r.done.size, 0)
    assert.ok(result.fulfilled > 0)
  }

  async function raceTests() {
    const p = 1
    for (const mode of ['change', 'two', 'fulfil', 'close']) {
      const counts = result.races[mode] = {}
      for (let i = 0; i < 50; i++) {
        const early = await open(10, 3, 1), late = await open(20, 2, 1)
        assert.ok((await choose(p, late)).ok)
        const ready = mode === 'fulfil' && i % 4 < 2
        if (mode === 'fulfil') {
          assert.ok((await craft(p)).ok)
          if (ready) assert.ok((await craft(p)).ok)
        }
        const first = (db = pool) => mode === 'fulfil' ? a.craft(db, p, null, 1) : a.choose(db, p, early)
        const second = () => mode === 'change' ? craft(p) : mode === 'two' ? choose(p, late) :
          mode === 'close' ? close(early) : a.fulfil(pool, p, late)
        let x, y
        if (i < 16 && (mode === 'close' || mode === 'fulfil')) {
          const started = Promise.withResolvers(), resume = Promise.withResolvers()
          const waiting = first({ async connect() {
            const c = await pool.connect()
            return {
              release: () => c.release(),
              async query(sql, args) {
                if (sql.startsWith('savepoint')) {
                  started.resolve()
                  await resume.promise
                }
                return c.query(sql, args)
              }
            }
          } })
          try {
            await Promise.race([started.promise, waiting])
            y = await second()
          } finally {
            resume.resolve()
            x = await waiting
          }
        } else {
          ;[x, y] = i % 2 ? (await Promise.all([second(), first()])).reverse() : await Promise.all([first(), second()])
        }
        if (mode === 'two' || mode === 'close') assert.ok((await craft(p)).ok)
        const [{ quest_pick: selected }] = await q('select quest_pick from player where id=$1', [p])
        const rows = await q(`select z.state,coalesce(g.progress,0) n,g.done_action_id is not null done
          from onee_quest z left join onee_quest_player g on g.quest_id=z.id and g.player_id=$1
          where z.id=any($2) order by z.id`, [p, [early, late]])
        const [u, v] = rows
        assert.ok(mode === 'close' ? x.ok || x.code === 28 : x.ok)
        assert.ok(mode === 'fulfil' ? y.ok || (!ready && y.code === 11) : y.ok)
        assert.equal(u.state, mode === 'close' ? 2 : 0)
        assert.equal(u.done, false)
        assert.equal(v.done, mode === 'fulfil' && y.ok)
        assert.equal(v.state, Number(v.done))
        assert.equal(u.n + v.n, mode === 'fulfil' ? ready ? 3 : 2 : 1)
        if (mode === 'change') assert.equal(selected, early)
        if (mode === 'two') assert.equal(selected, u.n ? early : late)
        if (mode === 'close') {
          assert.equal(selected, x.ok ? early : late)
          assert.equal(u.n, 0)
        }
        if (mode === 'fulfil') {
          assert.equal(selected, late)
          assert.equal(v.n, 2)
        }
        const key = mode === 'close' ? x.ok ? 'chosen' : 'closed' :
          mode === 'fulfil' ? ready ? 'alreadyReady' : y.ok ? 'craftFirst' : 'fulfilFirst' : u.n ? 'early' : 'late'
        counts[key] = (counts[key] ?? 0) + 1
        await q('update onee_quest set state=2,closed_action_id=nextval(\'activity_id_seq\') where state=0')
      }
    }
  }

  async function errands() {
    result.errands = {}
    for (const p of [1, 2, 3]) {
      const items = [...a.SET, ...a.OLD]
      const levels = items.map((_, i) => p === 1 && i === 6 ? 19 : 20)
      await q('insert into collectible select $1,* from unnest($2::int[],$3::int[])', [p, items, levels])
      await q("insert into errand values($1,(now() at time zone 'Asia/Jakarta')::date,1,1,'{}',null)", [p])
      assert.ok((await a.act(pool, { player: p, command: 2 }, async x => {
        await x.lock(p, 5)
        const lot = await x.make(5, 1, 4)
        await x.take(5, 1, 4)
        await x.addStack(p, lot, 1, 4)
        x.move({ lot, from: 5, to: p, qty: 4, reason: 3 })
      })).ok)
      const send = () => a.handIn(pool, p, null, { kind: 1 })
      const replies = p === 3 ? await Promise.all([send(), send()]) : [await send()]
      const success = replies.filter(r => r.ok)
      assert.equal(success.length, Number(p !== 1))
      if (p === 1) assert.equal(replies[0].code, 34)
      if (p === 3) assert.equal(replies.find(r => !r.ok).code, 23)
      const [row] = await q(`select exp,claim_action_id,(select sum(qty) from stack where owner_id=$1) stock,
        (select array_agg(level order by item) from collectible where player_id=$1) levels
        from player join errand on player_id=id where id=$1`, [p])
      assert.deepEqual(row.levels, levels)
      assert.equal(row.claim_action_id, success[0]?.id ?? null)
      assert.equal(row.stock, 4 - 2 * success.length)
      assert.equal(row.exp, 100 * success.length)
      result.errands[['', 'incomplete', 'full', 'concurrent'][p]] = { accepted: success.length, stock: row.stock, exp: row.exp }
    }
  }

  try {
    const schema = readFileSync(new URL('../uji-data/skema.sql', import.meta.url), 'utf8')
    for (const [n, test] of [[3, raceTests], [4, errands], [2, randomSteps]]) {
      await q('drop schema public cascade; create schema public')
      await q(schema)
      await a.seed(pool, 5)
      await q("insert into week(start,opened_at,quest_budget,action_id,economy_version) values('2027-01-04',now(),10000,nextval('activity_id_seq'),1)")
      await test()
      await check(n)
      console.log('Lulus', n)
    }
  } finally { await pool.end() }
})
writeFileSync(new URL('hasil.json', import.meta.url), JSON.stringify(result, null, 2) + '\n')
