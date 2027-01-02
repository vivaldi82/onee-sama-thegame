// Purwarupa pembungkus transaksi untuk menguji skema Phase 6. Bukan kode produk. Semua angka ekonomi di sini adalah data uji.
import { createRequire } from 'node:module'
import { randomUUID } from 'node:crypto'
const pg = createRequire(new URL('../uji-transaksi/package.json', import.meta.url))('pg')
pg.types.setTypeParser(20, Number)
pg.types.setTypeParser(1184, s => s) // Date di JavaScript memotong mikrodetik, sehingga waktu dibawa sebagai teks
export const GATE = 1, SIGNAL = 2, fee5 = p => Math.ceil(p * 5 / 100)
export const pools = (url, max) => { const p = new pg.Pool({ connectionString: url, max }); p.on('error', () => {}); return p }
export class Reject extends Error { constructor(code) { super('tolak ' + code); this.code = code } }
class Used extends Error { constructor(d) { super('pengajuan sudah dipakai'); this.d = d } }
const TODAY = "(now() at time zone 'Asia/Jakarta')::date"

// Urutan kunci: gerbang, sinyal, kunci percobaan, akun, objek dagang, barang, hak, penghitung bersama.
export async function act(pool, o, fn) {
  const key = o.key ?? 's:' + randomUUID()
  for (let tries = 0; ; tries++) {
    const c = await pool.connect()
    try {
      await c.query("begin; set local lock_timeout='2s'")
      await c.query('select pg_advisory_xact_lock_shared($1)', [GATE])
      if (o.signal) await c.query('select pg_advisory_xact_lock_shared($1)', [SIGNAL])
      const id = (await c.query("select nextval('activity_id_seq') id")).rows[0].id
      const log = (result, ref, detail) => c.query(
        `insert into activity(id,received_at,ref,player_id,server_id,channel,command,result,economy_version,detail) overriding system value
         values($1,coalesce($2,now()),$3,$4,$5,$6,$7,$8,1,$9)`,
        [id, o.at ?? null, ref, o.player ?? null, o.player ? 1 : null, o.player ? 1 : 4, o.command, result, detail ? JSON.stringify(detail) : null])
      const first = await c.query('insert into receipt values($1,$2,now(),null) on conflict do nothing', [key, id])
      if (!first.rowCount) {
        const old = (await c.query('select action_id,reply from receipt where key=$1', [key])).rows[0]
        await log(1, old.action_id); await c.query('commit')
        return { ...old.reply, repeat: true }
      }
      await c.query('savepoint s')
      const x = ctx(c, id, o.draft)
      let reply
      try {
        reply = { ok: true, id, ...(await fn(x)) }; await x.flush(); await log(0, x.ref ?? o.ref, x.detail)
        if (o.draft) await c.query('update draft set used_action_id=$2,reply=$3 where id=$1', [o.draft, id, JSON.stringify(reply)])
      } catch (e) {
        if (!(e instanceof Reject) && !(e instanceof Used)) throw e
        await c.query('rollback to s')
        if (e instanceof Used) { reply = { ...e.d.reply, repeat: true }; await log(1, e.d.used_action_id) }
        else { reply = { ok: false, code: e.code, id }; await log(e.code, o.ref) }
        // Pekerjaan yang ditolak harus dapat dicoba lagi dengan kunci yang sama.
        if (key.startsWith('j:')) await c.query('delete from receipt where key=$1', [key])
      }
      await c.query('update receipt set reply=$2 where key=$1', [key, JSON.stringify(reply)])
      await c.query('commit')
      return reply
    } catch (e) {
      await c.query('rollback').catch(() => {})
      if (['40P01'].includes(e.code) && tries < 3) continue
      throw e
    } finally { c.release() }
  }
}

function ctx(c, id, draft) {
  let line = 0, at; const P = {}, money = [], moves = []
  const x = {
    c, id, q: (t, v) => c.query(t, v), detail: null,
    async lock(...ids) {
      const r = await c.query('select * from player where id=any($1) order by id for update', [[...new Set(ids)]])
      for (const p of r.rows) P[p.id] = p
      at = (await c.query('select clock_timestamp() t')).rows[0].t
      // Baris pemilik pengajuan sudah terkunci, jadi pengajuannya tidak dapat dipakai dua kali serentak.
      if (draft) { const d = (await c.query('select * from draft where id=$1', [draft])).rows[0]; if (d.used_action_id) throw new Used(d) }
      if (x.staff) return ids.map(i => P[i]) // tindakan Owner tetap berlaku pada akun yang sedang dibatasi
      const f = await c.query('select 1 from sanction where player_id=any($1) and lifted_at is null and (ends_at is null or ends_at>$2) limit 1', [ids, at])
      if (f.rowCount) throw new Reject(20)
      return ids.map(i => P[i])
    },
    get at() { return at },
    pay(pid, kind, coins, held = 0) {
      const p = P[pid]; p.coins += coins; p.held += held
      if (p.coins < 0 || p.held < 0) throw new Reject(10)
      money.push([id, at, coins, held, p.coins, p.held, pid, ++line, kind, p.profession]); p.dirty = true
    },
    move(m) { moves.push([id, at, m.lot, m.unit, m.from, m.to, m.qty ?? 1, ++line, m.reason, !!m.first]) },
    async flush() {
      for (const p of Object.values(P)) if (p.dirty) await c.query('update player set coins=$2,held=$3 where id=$1', [p.id, p.coins, p.held])
      const put = (t, rows, n) => rows.length && c.query(`insert into ${t} values ` + rows.map((_, i) => '(' + Array.from({ length: n }, (_, j) => '$' + (i * n + j + 1)) + ')').join(), rows.flat())
      await put('ledger', money, 10); await put('item_move', moves, 10)
    },
    async addStack(owner, lot, kind, qty, sold = false, offer = null) {
      await c.query(`insert into stack(lot_id,owner_id,qty,kind_id,sold,offer_id) values($1,$2,$3,$4,$5,$6)
        on conflict(owner_id,kind_id,lot_id,bound,locked,sold,coalesce(offer_id,0)) do update set qty=stack.qty+excluded.qty`, [lot, owner, qty, kind, sold, offer])
    },
    async make(owner, kind, qty, tier = 0) {
      const lot = (await c.query('insert into lot(action_id,made_at,maker_id,qty,kind_id,tier,maker_profession,source) values($1,$2,$3,$4,$5,$6,$7,1) returning id',
        [id, at, owner, qty, kind, tier, P[owner].profession])).rows[0].id
      await x.addStack(owner, lot, kind, qty); x.move({ lot, to: owner, qty, reason: 1 }); return lot
    },
    // Ambil stok bebas tertua lebih dahulu. Baris dikunci menurut ID.
    async take(owner, kind, qty, source = null) {
      const r = await c.query('select s.* from stack s join lot l on l.id=s.lot_id where s.owner_id=$1 and s.kind_id=$2 and s.offer_id is null and not s.locked and s.bound=0 and ($3::int is null or l.source=$3) order by s.id for update of s', [owner, kind, source])
      const out = []
      for (const s of r.rows) {
        if (!qty) break
        const n = Math.min(qty, s.qty); qty -= n; out.push({ ...s, qty: n })
        if (n === s.qty) await c.query('delete from stack where id=$1', [s.id])
        else await c.query('update stack set qty=qty-$2 where id=$1', [s.id, n])
      }
      if (qty) throw new Reject(11)
      return out
    }
  }
  return x
}

export const work = (pool, p, key) => act(pool, { player: p, command: 1, key }, async x => {
  await x.lock(p)
  await x.q(`update player set work_count=work_count+1,exp=exp+3,last_job_day=${TODAY} where id=$1`, [p])
  x.pay(p, 20, 50)
})
// Permintaan pekerjaan yang masih dapat dikerjakan. Urutan pertama adalah pilihan pemain, lalu yang berakhir paling dulu (GAME-553, CR-025).
// Pemanggilnya memegang kunci sinyal. Bila sinyal sudah lebih tua dari 60 detik, tenggat dinilai pada sinyal itu karena waktu permainan dianggap berhenti.
export const JOBS = `select z.id,z.id is not distinct from $2::int picked from onee_quest z
    cross join (select case when seen_at<$3::timestamptz-interval '60 seconds' then seen_at else $3 end t from heartbeat) h
    left join onee_quest_player g on g.quest_id=z.id and g.player_id=$1
    where z.state=0 and z.goal_kind is null and g.done_action_id is null and coalesce(g.progress,0)<z.goal_qty
      and z.opened_at<=$3 and not is_due(3::smallint,z.opened_at,z.due_at,h.t)
    order by picked desc,z.due_at+paused(3::smallint,z.opened_at,h.t),z.id`
// Satu pekerjaan dihitung untuk satu permintaan. Permintaan hanya dibaca, tidak dikunci.
const credit = async (x, me) => {
  const r = (await x.q(JOBS + ' limit 1', [me.id, me.quest_pick, x.at])).rows[0]
  if (r) await x.q('insert into onee_quest_player as g values($1,$2,1) on conflict(quest_id,player_id) do update set progress=g.progress+1', [r.id, me.id])
  return r?.id ?? null
}
// Pilihan berlaku sampai diganti atau permintaannya berakhir, di kedua kanal
export const choose = (pool, p, id, key) => act(pool, { player: p, command: 73, signal: true, ref: id, key }, async x => {
  await x.lock(p)
  if (!(await x.q(JOBS, [p, id, x.at])).rows[0]?.picked) throw new Reject(28)
  await x.q('update player set quest_pick=$2 where id=$1', [p, id])
})
// Resep uji: 2 bahan kind, aus alat, hasil 3 unit.
export const craft = (pool, p, inKind, outKind, key) => act(pool, { player: p, command: 2, signal: true, key }, async x => {
  const [me] = await x.lock(p); x.ref = await credit(x, me)
  if (inKind) for (const s of await x.take(p, inKind, 2)) x.move({ lot: s.lot_id, from: p, qty: s.qty, reason: 2 })
  const u = (await x.q('select * from unit where owner_id=$1 and offer_id is null and not locked and durability>0 order by id limit 1 for update', [p])).rows[0]
  if (u) {
    await x.q('update unit set durability=durability-1,used=true,owner_id=case when durability=1 then null else owner_id end,gone_at=case when durability=1 then clock_timestamp() end where id=$1', [u.id])
    x.move({ unit: u.id, from: p, qty: 1, reason: 4 })
    if (u.durability === 1) x.move({ unit: u.id, from: p, reason: 7 })
  }
  await x.q(`update player set exp=exp+5,last_job_day=${TODAY} where id=$1`, [p])
  await x.q(`insert into daily_quest(player_id,day,jobs) values($1,${TODAY},1) on conflict(player_id,day) do update set jobs=daily_quest.jobs+1`, [p])
  return { lot: await x.make(p, outKind, 3) }
})
export const forge = (pool, p, kind, key) => act(pool, { player: p, command: 3, key }, async x => {
  await x.lock(p)
  const pr = (await x.q('select profession from player where id=$1', [p])).rows[0].profession
  const n = (await x.q('update serial_counter set next=next+1 where kind_id=$1 returning next-1 n', [kind])).rows[0].n
  const u = (await x.q('insert into unit(action_id,made_at,maker_id,owner_id,serial,durability,kind_id,quality,maker_profession,source) values($1,$2,$3,$3,$4,20,$5,1,$6,1) returning id',
    [x.id, x.at, p, n, kind, pr])).rows[0].id
  x.move({ unit: u, to: p, reason: 1 }); return { unit: u, serial: n }
})
export const sell = (pool, p, kind, qty, price, ttl = 3600, key) => act(pool, { player: p, command: 4, key }, async x => {
  await x.lock(p)
  if ((await x.q('select count(*) n from offer where seller_id=$1 and state=0', [p])).rows[0].n >= 5) throw new Reject(12)
  const parts = await x.take(p, kind, qty)
  const o = (await x.q("insert into offer(price,opened_at,due_at,seller_id,qty,kind_id) values($1,$2,$2::timestamptz+$3*interval '1 second',$4,$5,$6) returning id", [price, x.at, ttl, p, qty, kind])).rows[0].id
  for (const s of parts) await x.addStack(p, s.lot_id, kind, s.qty, s.sold, o)
  return { offer: o }
})
const offerRow = async (x, o) => {
  // late: tampak lewat, cukup untuk menolak pembeli. done: ada sinyal bot sesudah tenggat, syarat penyelesaian permanen (ADR-011).
  const r = (await x.q('select *,is_due(1::smallint,opened_at,due_at,clock_timestamp()) late,is_due(1::smallint,opened_at,due_at,(select seen_at from heartbeat)) done from offer where id=$1 for update', [o])).rows[0]
  if (r.state) throw new Reject(13)
  return r
}
export async function buy(pool, p, o, key, draft) {
  const seller = (await pool.query('select seller_id from offer where id=$1', [o])).rows[0].seller_id
  return act(pool, { player: p, command: 5, signal: true, ref: o, key, draft }, async x => {
    if (seller === p) throw new Reject(14)
    await x.lock(p, seller)
    const r = await offerRow(x, o); if (r.late) throw new Reject(15)
    const fee = fee5(r.price)
    x.pay(p, 10, -(r.price - fee)); x.pay(p, 30, -fee); x.pay(seller, 11, r.price - fee)
    const st = (await x.q('delete from stack where offer_id=$1 returning *', [o])).rows
    for (const s of st) {
      await x.addStack(p, s.lot_id, s.kind_id, s.qty, true)
      x.move({ lot: s.lot_id, from: seller, to: p, qty: s.qty, reason: 3, first: !s.sold })
    }
    await x.q('update offer set state=1,closed_action_id=$2 where id=$1', [o, x.id])
    await x.q('insert into trade values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,1)', [x.id, x.at, r.price, fee, seller, p, r.qty, r.kind_id, r.tier, r.quality ?? 0])
    await x.q('insert into outbox(action_id,player_id,message,payload) values($1,$2,1,$3)', [x.id, seller, { p: r.price, q: r.qty }])
  })
}
// state 2 ditarik oleh penjual, 3 kedaluwarsa oleh pekerja
export async function close(pool, o, state, key) {
  const seller = (await pool.query('select seller_id from offer where id=$1', [o])).rows[0].seller_id
  return act(pool, { player: state === 2 ? seller : null, command: state === 2 ? 6 : 101, signal: true, ref: o, key: state === 3 ? 'j:offer:' + o : key }, async x => {
    await x.lock(seller)
    const r = await offerRow(x, o)
    if (state === 3 && !r.done) throw new Reject(16)
    for (const s of (await x.q('delete from stack where offer_id=$1 returning *', [o])).rows) await x.addStack(seller, s.lot_id, s.kind_id, s.qty, s.sold)
    await x.q('update offer set state=$3,closed_action_id=$2 where id=$1', [o, x.id, state])
  })
}
// Sinyal bot. Batas tunggunya pendek supaya pemain tidak ikut tertahan, dan kembali 2 detik bila sinyal sudah tua.
export async function beat(pool, { limit = 60, old = 30, short = 500 } = {}) {
  const c = await pool.connect()
  try {
    await c.query('begin')
    const age = Number((await c.query('select extract(epoch from clock_timestamp()-seen_at) a from heartbeat')).rows[0].a)
    await c.query(`set local lock_timeout=${age < old ? short : 2000}`)
    await c.query('select pg_advisory_xact_lock($1)', [SIGNAL])
    await c.query(`with t as materialized (select clock_timestamp() n), h as (select seen_at p,n from heartbeat,t),
      g as (insert into pause(from_at,until_at,feature,cause) select p,n,0,3 from h where n-p>$1*interval '1 second')
      update heartbeat set seen_at=n from h`, [limit])
    await c.query('commit'); return true
  } catch (e) { await c.query('rollback'); if (e.code === '55P03') return false; throw e } finally { c.release() }
}
export const ask = (pool, p, kind, qty, pay, key) => act(pool, { player: p, command: 7, key }, async x => {
  await x.lock(p); x.pay(p, 1, -pay, pay)
  return { req: (await x.q("insert into buy_request(pay,opened_at,due_at,player_id,qty,kind_id) values($1,$2,$2::timestamptz+interval '1 hour',$3,$4,$5) returning id", [pay, x.at, p, qty, kind])).rows[0].id }
})
export async function supply(pool, p, req, key) {
  const owner = (await pool.query('select player_id from buy_request where id=$1', [req])).rows[0].player_id
  return act(pool, { player: p, command: 8, signal: true, ref: req, key }, async x => {
    if (owner === p) throw new Reject(14)
    await x.lock(p, owner)
    const r = (await x.q('select *,is_due(1::smallint,opened_at,due_at,clock_timestamp()) late from buy_request where id=$1 for update', [req])).rows[0]; if (r.state) throw new Reject(13); if (r.late) throw new Reject(15)
    const fee = fee5(r.pay)
    x.pay(owner, 12, 0, -(r.pay - fee)); x.pay(owner, 31, 0, -fee); x.pay(p, 13, r.pay - fee)
    for (const s of await x.take(p, r.kind_id, r.qty)) {
      await x.addStack(owner, s.lot_id, s.kind_id, s.qty, true)
      x.move({ lot: s.lot_id, from: p, to: owner, qty: s.qty, reason: 3, first: !s.sold })
    }
    await x.q('update buy_request set state=1,closed_action_id=$2 where id=$1', [req, x.id])
    await x.q('insert into trade values($1,$2,$3,$4,$5,$6,$7,$8,0,0,3)', [x.id, x.at, r.pay, fee, p, owner, r.qty, r.kind_id])
  })
}
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
export const tale = (pool, p, prof, grp, n, key) => act(pool, { player: p, command: 1, key }, async x => {
  await x.lock(p)
  const o = (await x.q('select * from story_order where player_id=$1 and profession=$2 and grp=$3', [p, prof, grp])).rows[0]
  let rest = o?.remaining ?? []
  if (!rest.length) { rest = shuffle(Array.from({ length: n }, (_, i) => i + 1)); if (n > 1 && rest[0] === o?.last) rest.push(rest.shift()) }
  const s = rest.shift()
  await x.q('insert into story_order values($1,$2,$3,$4,$5) on conflict(player_id,profession,grp) do update set last=excluded.last,remaining=excluded.remaining', [p, prof, grp, s, rest])
  await x.q("insert into story(action_id,opened_at,due_at,player_id,story,profession,grp) values($1,$2,$2::timestamptz+interval '1 day',$3,$4,$5,$6)", [x.id, x.at, p, s, prof, grp])
  return { story: s }
})
export const correct = (pool, cid, key) => act(pool, { command: 60, key }, async x => {
  const k = (await x.q('select * from correction where id=$1', [cid])).rows[0]
  await x.q('select 1 from player where id=$1 for update', [k.player_id]); await x.lock(k.player_id)
  const u = await x.q('update correction set applied_action_id=$2 where id=$1 and applied_action_id is null', [cid, x.id])
  if (!u.rowCount) throw new Reject(17)
  x.pay(k.player_id, 3, k.coins)
})

// Aturan CR-021. Harga, jatah dan batas tingkat di sini hanya data uji.
const gain = async (x, p, item) => {
  const r = await x.q('insert into collectible as c values($1,$2,1) on conflict(player_id,item) do update set level=c.level+1 where c.level<20', [p, item])
  if (!r.rowCount) throw new Reject(18)
}
export const study = (pool, p, key) => act(pool, { player: p, command: 92, key }, async x => {
  await x.lock(p)
  if (!(await x.q(`update player set study_day=${TODAY},exp=exp+50 where id=$1 and study_day<${TODAY}`, [p])).rowCount) throw new Reject(19)
  x.pay(p, 35, -75)
})
export const collect = (pool, p, item, key) => act(pool, { player: p, command: 93, ref: item, key }, async x => {
  await x.lock(p); if (!SET.includes(item)) throw new Reject(34)
  if (!(await x.q(`update player set collect_used=case when collect_day=${TODAY} then collect_used else 0 end+1,collect_day=${TODAY} where id=$1 and (collect_day<${TODAY} or collect_used<8)`, [p])).rowCount) throw new Reject(21)
  x.pay(p, 36, -25); await gain(x, p, item)
})
export const decorate = (pool, p, ref, key) => act(pool, { player: p, command: 94, ref, key }, async x => {
  await x.lock(p); x.pay(p, 37, -100)
  if (!(await x.q(`insert into player_right values($1,7,$2,${TODAY},$3) on conflict do nothing`, [p, ref, x.id])).rowCount) throw new Reject(22)
})
// Barang yang dapat dibeli dari pemain lain untuk titipan: buatan profesi itu, bukan buatan sendiri, bukan barang Toko, alat belum terpakai.
const USABLE = `l.source=1 and l.maker_id<>$1`, FRESH = `u.source=1 and u.maker_id<>$1 and not u.used`
const onMarket = async (x, p, prof, stage) => (await x.q(`select 1 from offer o join item_kind k on k.id=o.kind_id
  cross join lateral (select (select coalesce(sum(s.qty),0) from stack s join lot l on l.id=s.lot_id where s.offer_id=o.id and ${USABLE})
    +(select count(*) from unit u where u.offer_id=o.id and ${FRESH}) n) g
  where o.state=0 and o.seller_id<>$1 and k.profession=$2 and ($3::smallint is null or k.stage=$3) and not is_due(1::smallint,o.opened_at,o.due_at,clock_timestamp())
  group by k.id,k.class having sum(g.n)>=case when $3::smallint is null then 1 when k.class in (3,4) then 1 else 2 end limit 1`, [p, prof, stage ?? null])).rowCount > 0
// Giliran profesi dilanjutkan dari baris terakhir. Profesi aktif dilewati (asumsi sampai OQ-167 dijawab). swap mengganti profesi hari ini tanpa biaya.
export const STARTER = 6 // nomor langkah pemula terakhir pada data uji
export const errandOf = (pool, p, swap, key) => act(pool, { player: p, command: 95, signal: true, key }, async x => {
  const [me] = await x.lock(p), last = (await x.q(`select *,day=${TODAY} today from errand where player_id=$1 order by day desc limit 1`, [p])).rows[0]
  if (!(await x.q('select 1 from player_right where player_id=$1 and kind=1 and ref=$2', [p, STARTER])).rowCount) throw new Reject(24)
  if (last?.today && !swap) return { profession: last.profession }
  if (last?.today && last.claim_action_id) throw new Reject(23)
  if (swap && (!last?.today || await onMarket(x, p, last.profession))) throw new Reject(25)
  let rest = (last?.remaining ?? []).filter(v => v !== me.profession)
  if (!rest.length) rest = shuffle([1, 2, 3, 4, 5].filter(v => v !== me.profession && !(swap && v === last.profession)))
  const now = rest.shift(); if (swap) rest.push(last.profession)
  await x.q(`insert into errand(player_id,day,profession,stage,remaining) values($1,${TODAY},$2,1,$3) on conflict(player_id,day) do update set profession=excluded.profession,remaining=excluded.remaining`, [p, now, rest])
  return { profession: now }
})
export const SET = [1, 2, 3, 4, 5, 6], OLD = [101, 102, 103, 104, 105, 106] // set bulan ini dan set lama pada data uji
// give: { kind } untuk dua bahan sejenis atau { unit } untuk satu alat atau struktur
export const handIn = (pool, p, item, give, key) => act(pool, { player: p, command: 96, signal: true, ref: item, key }, async x => {
  await x.lock(p)
  const e = (await x.q(`select * from errand where player_id=$1 and day=${TODAY}`, [p])).rows[0]
  if (!e || e.claim_action_id) throw new Reject(23)
  let k
  if (give.unit) {
    k = (await x.q(`select k.* from unit u join item_kind k on k.id=u.kind_id where u.id=$2 and u.owner_id=$1 and u.offer_id is null and not u.locked and u.bound=0 and k.class in (3,4) and ${FRESH} for update of u`, [p, give.unit])).rows[0]
    if (!k) throw new Reject(11)
    await x.q('update unit set owner_id=null,gone_at=clock_timestamp() where id=$1', [give.unit]); x.move({ unit: give.unit, from: p, reason: 6 })
  } else {
    k = (await x.q('select * from item_kind where id=$1', [give.kind])).rows[0]; let need = 2
    for (const s of (await x.q(`select s.* from stack s join lot l on l.id=s.lot_id where s.owner_id=$1 and s.kind_id=$2 and s.offer_id is null and not s.locked and s.bound=0 and ${USABLE} order by s.id for update of s`, [p, give.kind])).rows) {
      const n = Math.min(need, s.qty); if (!n) break; need -= n
      if (n === s.qty) await x.q('delete from stack where id=$1', [s.id]); else await x.q('update stack set qty=qty-$2 where id=$1', [s.id, n])
      x.move({ lot: s.lot_id, from: p, qty: n, reason: 6 })
    }
    if (need) throw new Reject(11)
  }
  if (k.profession !== e.profession || (k.stage !== e.stage && await onMarket(x, p, e.profession, e.stage))) throw new Reject(26)
  await x.q(`update errand set claim_action_id=$2 where player_id=$1 and day=${TODAY}`, [p, x.id])
  // Set lama terbuka hanya bila semua benda bulan ini penuh (CR-024). Daftar benda berasal dari konfigurasi.
  // item kosong: pemain sudah diberi tahu bahwa semua set penuh, sehingga hanya menerima EXP (CR-025).
  const full = async set => (await x.q('select count(*) n from collectible where player_id=$1 and item=any($2) and level=20', [p, set])).rows[0].n === set.length
  const now = await full(SET)
  if (item === null ? !now || !(await full(OLD)) : !(now ? OLD : SET).includes(item)) throw new Reject(34)
  await x.q('update player set exp=exp+100 where id=$1', [p]); if (item !== null) await gain(x, p, item)
})
// Permintaan Onee-sama. give: { unit } untuk alat, kosong untuk bahan bertumpuk atau pekerjaan
export const fulfil = (pool, p, id, give = {}, key) => act(pool, { player: p, command: 71, signal: true, ref: id, key }, async x => {
  await x.lock(p)
  const r = (await x.q('select *,is_due(3::smallint,opened_at,due_at,clock_timestamp()) late from onee_quest where id=$1 for update', [id])).rows[0]
  if (r.state) throw new Reject(13); if (r.late) throw new Reject(15)
  const g = (await x.q('select * from onee_quest_player where quest_id=$1 and player_id=$2', [id, p])).rows[0]
  if (g?.done_action_id) throw new Reject(29)
  if (!r.goal_kind) { if ((g?.progress ?? 0) < r.goal_qty) throw new Reject(11) }
  else if (give.unit) {
    const u = (await x.q('select id from unit where id=$1 and owner_id=$2 and kind_id=$3 and source=1 and not used and offer_id is null and not locked and bound=0 for update', [give.unit, p, r.goal_kind])).rows[0]
    if (!u) throw new Reject(11)
    await x.q('update unit set owner_id=null,gone_at=clock_timestamp() where id=$1', [u.id]); x.move({ unit: u.id, from: p, reason: 6 })
  } else for (const s of await x.take(p, r.goal_kind, r.goal_qty, 1)) x.move({ lot: s.lot_id, from: p, qty: s.qty, reason: 6 })
  await x.q('insert into onee_quest_player values($1,$2,0,$3) on conflict(quest_id,player_id) do update set done_action_id=excluded.done_action_id', [id, p, x.id])
  await x.q('update onee_quest set filled=filled+1,state=case when filled+1=quota then 1 else 0 end,closed_action_id=case when filled+1=quota then $2::bigint end where id=$1', [id, x.id])
  x.pay(p, 23, r.reward_coins)
})
// Nilai tengah harga satuan n penjualan pasar terakhir, dikali need, dibulatkan ke atas sekali. Dihitung sebagai pecahan supaya 20/3 x 3 tetap 20 (GAME-554).
export const REF = `with s as (select gross::numeric g,qty::numeric q,seller_id,buyer_id from trade where via in (1,2) and kind_id=$1 and tier=$2 and quality=$3 order by at desc,action_id desc limit $4),
  r as (select g,q,row_number() over (order by g/q) i,count(*) over () n from s),
  m as (select (array_agg(g order by i))[1] g1,(array_agg(q order by i))[1] q1,(array_agg(g order by i desc))[1] g2,(array_agg(q order by i desc))[1] q2 from r where i in ((n+1)/2,(n+2)/2))
  select (select count(*) from s) n,(select count(distinct seller_id) from s) sellers,(select count(distinct buyer_id) from s) buyers,
    div((g1*q2+g2*q1)*$5+2*q1*q2-1,2*q1*q2)::bigint price from m`
// Label Toko pada penawaran (GAME-522). Asal tidak berubah saat tumpukan dipecah atau berpindah pemilik.
export const SHOP = `select o.id,exists(select from stack s join lot l on l.id=s.lot_id where s.offer_id=o.id and l.source=2) or exists(select from unit u where u.offer_id=o.id and u.source=2) shop from offer o where o.state=0`
// Anggaran permintaan Onee-sama. Baris pekan dibuat oleh permintaan pertama pekan itu (ADR-017). Anggaran uji 1.000.
export const post = (pool, p, coins, quota, key, wait = 0) => act(pool, { player: p, command: 70, key }, async x => {
  await x.lock(p)
  const wk = (await x.q("select date_trunc('week',$1::timestamptz at time zone 'Asia/Jakarta')::date::text d", [x.at])).rows[0].d
  await x.q('insert into week values($1,$2,1000,0,$3,1) on conflict(start) do nothing', [wk, x.at, x.id])
  const w = (await x.q('select * from week where start=$1 for update', [wk])).rows[0]
  if (w.quest_reserved + coins * quota > w.quest_budget) throw new Reject(27)
  await x.q('update week set quest_reserved=quest_reserved+$2 where start=$1', [wk, coins * quota])
  await x.q("insert into onee_quest(opened_at,due_at,reward_coins,action_id,week_start,goal_qty,quota) values($1,$1::timestamptz+interval '1 day',$2,$3,$4,1,$5)", [x.at, coins, x.id, wk, quota])
  if (wait) await x.q('select pg_sleep($1)', [wait])
})

// Uang di 10% akun aktif teratas pada waktu t (FR-143). Aktif: pekerjaan berhasil dalam 7 hari permainan sampai t. Command 1 sampai 3 adalah pekerjaan pada data uji.
export const TOP = `with a as (select distinct player_id p from activity where command in (1,2,3) and result=0 and received_at<=$1
    and received_at>=(date_trunc('day',$1::timestamptz at time zone 'Asia/Jakarta')-interval '6 days') at time zone 'Asia/Jakarta'),
  s as (select b.coins+b.held m,row_number() over (order by b.coins+b.held desc,p) r,count(*) over () n from a,balance_at(p,$1) b)
  select count(*) active,count(*) filter (where r<=ceil(n/10.0)) top_n,coalesce(sum(m),0) money,coalesce(sum(m) filter (where r<=ceil(n/10.0)),0) top from s`

export const CHECKS = {
  'saldo = saldo setelah pada baris ledger terakhir': `select p.id from player p left join lateral (select * from ledger where player_id=p.id order by at desc,action_id desc,line desc limit 1) l on true where (p.coins,p.held)<>(coalesce(l.coins_after,0),coalesce(l.held_after,0))`,
  'rantai ledger utuh': `select 1 from (select coins_after-coins_delta c,held_after-held_delta h,lag(coins_after,1,0::bigint) over w pc,lag(held_after,1,0::bigint) over w ph from ledger window w as (partition by player_id order by at,action_id,line)) x where (c,h)<>(pc,ph)`,
  'uang disisihkan = permintaan aktif': `select p.id from player p left join (select player_id,sum(pay) s from buy_request where state=0 group by 1) r on r.player_id=p.id where p.held<>coalesce(r.s,0)`,
  'pemain ke pemain berjumlah nol per transaksi': `select action_id from ledger join ledger_kind k on k.id=kind where flow=1 group by 1 having sum(coins_delta+held_delta)<>0`,
  'trade cocok dengan ledger': `select t.action_id from trade t left join (select action_id,sum(coins_delta+held_delta) filter(where flow=1 and coins_delta+held_delta>0) net,-sum(coins_delta+held_delta) filter(where flow=3) fee from ledger join ledger_kind k on k.id=kind group by 1) l using(action_id) where l.net is distinct from t.gross-t.fee or coalesce(l.fee,0)<>t.fee`,
  'stok = riwayat barang': `select 1 from (select who,lot_id,sum(q) q from (select to_id who,lot_id,qty q from item_move where lot_id is not null and to_id is not null union all select from_id,lot_id,-qty from item_move where lot_id is not null and from_id is not null) m group by 1,2 having sum(q)<>0) a full join (select owner_id who,lot_id,sum(qty) q from stack group by 1,2) b using(who,lot_id) where a.q is distinct from b.q`,
  'daya tahan = awal dikurangi aus': `select u.id from unit u left join (select unit_id,sum(qty) w from item_move where reason=4 group by 1) m on m.unit_id=u.id where u.durability<>20-coalesce(m.w,0)`,
  'pemilik unit = riwayat terakhir': `select u.id from unit u join lateral (select * from item_move where unit_id=u.id and reason<>4 order by at desc,action_id desc,line desc limit 1) m on true where u.owner_id is distinct from m.to_id`,
  'seri berurutan tanpa celah': `select kind_id from unit where serial is not null group by 1 having max(serial)<>count(*)`,
  'isi penawaran aktif sama dengan jumlahnya': `select o.id from offer o left join (select offer_id,sum(qty) q from stack where offer_id is not null group by 1) s on s.offer_id=o.id where (o.state=0 and coalesce(s.q,0)<>o.qty) or (o.state<>0 and s.q is not null)`,
  'penyerahan pertama tidak melebihi jumlah terbit': `select l.id from lot l join (select lot_id,sum(qty) q from item_move where first_sale group by 1) m on m.lot_id=l.id where m.q>l.qty`,
  'setiap ledger dan barang punya aksi': `select action_id from (select action_id from ledger union select action_id from item_move) x where not exists(select from activity a where a.id=action_id and a.result=0)`
}
export async function verify(pool) { const bad = {}; for (const [k, s] of Object.entries(CHECKS)) { const n = (await pool.query(s)).rowCount; if (n) bad[k] = n } return bad }
export async function seed(pool, players) {
  await pool.query(`insert into economy_version values(1,'\\x00'); insert into server(discord_id,name,approved_at) values(1,'uji',now());
    insert into item_kind(id,code,class,profession,branch,stage) values(1,'ore',1,1,1,1),(2,'bar',1,2,1,2),(3,'potion',2,4,1,2),(4,'pick',3,2,2,2);
    insert into serial_counter values(4,1)`)
  await pool.query('insert into player(profession,first_profession) select 1+g%5,1+g%5 from generate_series(1,$1::int) g', [players])
  await pool.query("insert into player_identity(player_id,discord_id,name) select id,1e17::bigint+id,'pemain '||id from player")
}
