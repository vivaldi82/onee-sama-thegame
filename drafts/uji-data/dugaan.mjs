// Purwarupa pemeriksaan dugaan akun ganda (FR-161). Bukan kode produk.
// Ambang selalu datang dari pemanggil. Ambang rilis berada di konfigurasi layanan, tidak di repositori, basis data atau log (GAME-831).
import { act, Reject } from './alat.mjs'

// $1 akhir jendela (eksklusif), $2 ambang dan kode command. Logikanya sama dengan deteksi.sql TASK-080.
// Bagian bukti hanya dihitung untuk pasangan yang lolos saringan.
export const SCAN = `with a as materialized (select * from jsonb_to_record($2) as a(days int,samples int,sellers int,factor float8,seconds int,minimum float8,share float8,income float8,
    energy int,work float8,"privateDays" int,"backPercent" float8,c_job int[],c_work int[],c_own int[])),
  w as materialized (select $1::timestamptz-make_interval(hours=>24*days) t0,$1::timestamptz t1 from a),
  sale as materialized (select t.*,t.gross::float8/t.qty unit from trade t where t.at>=(select t0 from w) and t.at<(select t1 from w)),
  usual as (select kind_id,tier,quality,percentile_disc(.5) within group (order by unit) m from sale group by 1,2,3 having count(*)>=(select samples from a) and count(distinct seller_id)>=(select sellers from a)),
  priced as materialized (select s.*,u.m*s.qty ref,coalesce(s.gross*a.factor<=u.m*s.qty,false) cheap,a.factor from sale s cross join a left join usual u using (kind_id,tier,quality)),
  flow as (select case when cheap then seller_id else buyer_id end src,case when cheap then buyer_id else seller_id end dst,case when cheap then ref-gross else gross end v,
    cheap or coalesce(gross>=factor*ref,false) odd from priced),
  pair as materialized (select src,dst,sum(v) v,sum(v) filter (where odd) odd,sum(sum(v)) over (partition by src) out_all,sum(sum(v)) over (partition by dst) in_all from flow group by 1,2),
  cand as (select p.*,coalesce(b.v,0) back,sum(p.v) over (partition by p.dst) support from pair p left join pair b on b.src=p.dst and b.dst=p.src cross join a
    where p.out_all>=a.minimum and (p.v-coalesce(b.v,0))*100>=a.share*p.out_all),
  pick as materialized (select c.* from cand c,a where support*100>=a.income*in_all),
  life as materialized (select s.src,count(*) filter (where e.command=any(a.c_job)) jobs,count(*) filter (where e.command=any(a.c_work)) work,
      count(distinct (e.received_at at time zone 'Asia/Jakarta')::date) filter (where e.command=any(a.c_own)) own
    from (select distinct src from pick) s cross join a cross join w join activity e on e.player_id=s.src and e.received_at>=w.t0 and e.received_at<w.t1 and e.result=0 group by 1),
  sign as (select p.*,coalesce(l.jobs,0) jobs,coalesce(l.work,0) work,coalesce(l.own,0) own,coalesce(l.jobs>=a.energy and l.work*100>=a.work*l.jobs and l.own<=a."privateDays",false) mono,
      coalesce(p.odd*2>=p.v,false) price,p.back*100<=a."backPercent"*p.v oneway from pick p left join life l using (src) cross join a),
  hit as materialized (select s.*,count(*) filter (where mono and price and oneway) over (partition by dst)>=2 strong from sign s where mono or price),
  deal as (select h.src,h.dst,coalesce(sum(p.gross) filter (where p.buyer_id=h.src),0) paid,coalesce(sum(p.gross) filter (where p.seller_id=h.src),0) paid_back,count(*) n,
      sum(p.gross) filter (where p.ref is not null) actual,sum(p.ref) ref,count(*) filter (where p.at-o.opened_at<=make_interval(secs=>a.seconds)) fast,
      round(extract(epoch from percentile_disc(.5) within group (order by p.at-o.opened_at)))::int wait
    from hit h cross join a join priced p on (p.buyer_id=h.src and p.seller_id=h.dst) or (p.buyer_id=h.dst and p.seller_id=h.src)
    left join offer o on p.via in (1,2) and o.closed_action_id=p.action_id and o.opened_at>=(select t0-interval '30 days' from w) group by 1,2),
  clock as (select src,jsonb_agg(n order by hr) hours from (select s.src,hr,count(e.id) n from (select distinct src from hit) s cross join w cross join generate_series(0,23) hr
      left join activity e on e.player_id=s.src and e.received_at>=w.t0 and e.received_at<w.t1 and extract(hour from e.received_at at time zone 'Asia/Jakarta')=hr group by 1,2) z group by 1)
  select h.dst player,case when bool_or(h.strong) then 2 else 1 end level,round(sum(h.v-h.back))::bigint net,jsonb_object_agg(h.src,jsonb_build_object('from',w.t0,'to',w.t1,
    'value',round(h.v),'back',round(h.back),'paid',d.paid,'paid_back',d.paid_back,'trades',d.n,'actual',d.actual,'usual',round(d.ref),'fast',d.fast,'wait',d.wait,
    'jobs',h.jobs,'work',h.work,'own_days',h.own,'hours',c.hours,'signs',jsonb_build_array(h.mono,h.price,h.oneway))) evidence
  from hit h join deal d using (src,dst) join clock c using (src) cross join w group by 1 order by 1`

// Pembacaan memakai satu koneksi, satu proses dan tanpa kunci baris.
export async function scan(pool, until, cfg) {
  const c = await pool.connect()
  try {
    await c.query("begin isolation level repeatable read read only; set local max_parallel_workers_per_gather=0; set local work_mem='32MB'; set local jit=off")
    const r = (await c.query(SCAN, [until, JSON.stringify(cfg)])).rows
    await c.query('commit'); return r
  } catch (e) { await c.query('rollback'); throw e } finally { c.release() }
}

// Satu kasus terbuka per penerima. Kasus tertutup hanya muncul lagi bila ada pemasok yang belum pernah dinilai pada golongan itu.
export const record = (pool, rows, key) => act(pool, { command: 110, key }, async x => {
  await x.q('select pg_advisory_xact_lock(4)') // satu pencatatan pada satu waktu, supaya bukti dari hari lain tidak terlewat
  let opened = 0, updated = 0
  for (const r of rows) {
    const ev = JSON.stringify(r.evidence)
    const open = (await x.q('select id from case_file where player_id=$1 and kind=4 and state=0 for update', [r.player])).rows[0]
    if (open) {
      await x.q(`update suspicion s set evidence=s.evidence||$2,level=greatest(s.level,$3),net=(select sum((v->>'value')::bigint-(v->>'back')::bigint) from jsonb_each(s.evidence||$2) e(k,v)) where case_id=$1`, [open.id, ev, r.level])
      await x.q('update case_file set updated_at=clock_timestamp() where id=$1', [open.id]); updated++; continue
    }
    const news = (await x.q(`select 1 from jsonb_object_keys($2::jsonb) k where not exists(select from case_file f join suspicion s on s.case_id=f.id where f.player_id=$1 and f.kind=4 and s.level>=$3 and s.evidence?k) limit 1`, [r.player, ev, r.level])).rowCount
    if (!news) continue
    const id = (await x.q("insert into case_file(player_id,kind,body) values($1,4,'Dugaan akun ganda dari pemeriksaan harian') returning id", [r.player])).rows[0].id
    await x.q('insert into suspicion values($1,$2,$3,$4)', [id, r.net, r.level, ev]); opened++
  }
  x.detail = { opened, updated }; return { opened, updated }
})
// Daftar Owner. note: alasan penutupan sebelumnya
export const LIST = `select f.id,f.player_id,s.level,s.net,f.updated_at::text seen,(select g.decision from case_file g where g.player_id=f.player_id and g.kind=4 and g.state<>0 order by g.id desc limit 1) note
  from case_file f join suspicion s on s.case_id=f.id where f.state=0 order by s.level desc,s.net desc,f.id`
// Transaksi satu pemasok pada jendela yang diperiksa. trade tidak pernah dipadatkan, jadi daftarnya tidak disalin ke kasus.
export const DEALS = `select t.* from suspicion s cross join lateral (select (s.evidence->$2->>'from')::timestamptz t0,(s.evidence->$2->>'to')::timestamptz t1) w join case_file f on f.id=s.case_id
  join trade t on t.at>=w.t0 and t.at<w.t1 and ((t.buyer_id=f.player_id and t.seller_id=$2::int) or (t.seller_id=f.player_id and t.buyer_id=$2::int)) where s.case_id=$1 order by t.at`

const main = async (pool, id) => (await pool.query('select player_id from case_file where id=$1', [id])).rows[0].player_id
const open = async (x, id, seen) => {
  const f = (await x.q('select *,updated_at::text seen from case_file where id=$1 for update', [id])).rows[0]
  if (f.state) throw new Reject(13)
  if (seen !== undefined && f.seen !== seen) throw new Reject(30) // bukti berubah setelah Owner membukanya
}
export const dismiss = async (pool, owner, id, why, seen, key) => act(pool, { player: owner, command: 81, ref: id, key }, async x => {
  x.staff = true; await x.lock(owner); await open(x, id, seen ?? null)
  await x.q('update case_file set state=2,decision=$2,decided_action_id=$3,updated_at=$4 where id=$1', [id, why, x.id, x.at])
})
export async function prove(pool, owner, id, suppliers, seen, key) {
  const m = await main(pool, id)
  return act(pool, { player: owner, command: 80, ref: id, key }, async x => {
    x.staff = true; await x.lock(owner, m, ...suppliers); await open(x, id, seen ?? null)
    const n = (await x.q('select count(*) n from suspicion,unnest($2::text[]) k where case_id=$1 and evidence?k', [id, suppliers])).rows[0].n
    if (!suppliers.length || n !== suppliers.length) throw new Reject(32)
    const before = (await x.q('select count(*) n from sanction where player_id=$1 and kind in (2,3) and not annulled', [m])).rows[0].n
    const days = [1, 7, 30][Math.min(before, 2)]
    await x.q('update case_file set state=1,decision=$2,decided_action_id=$3,updated_at=$4 where id=$1', [id, 'terbukti', x.id, x.at])
    await x.q("insert into sanction(starts_at,ends_at,action_id,player_id,case_id,kind) values($1,$1::timestamptz+$2*interval '24 hours',$3,$4,$5,2)", [x.at, days, x.id, m, id])
    // satu baris untuk tiap putusan, juga bila pemasoknya sudah diblokir oleh kasus lain
    await x.q('insert into sanction(starts_at,action_id,player_id,case_id,kind) select $1,$2,p,$3,3 from unnest($4::int[]) p', [x.at, x.id, id, suppliers])
    for (const o of (await x.q('select * from offer where seller_id=any($1) and state=0 order by id for update', [suppliers])).rows) {
      for (const s of (await x.q('delete from stack where offer_id=$1 returning *', [o.id])).rows) await x.addStack(o.seller_id, s.lot_id, s.kind_id, s.qty, s.sold)
      await x.q('update unit set offer_id=null where offer_id=$1', [o.id]); await x.q('update offer set state=4,closed_action_id=$2 where id=$1', [o.id, x.id])
    }
    for (const r of (await x.q('select * from buy_request where player_id=any($1) and state=0 order by id for update', [suppliers])).rows) {
      x.pay(r.player_id, 2, r.pay, -r.pay); await x.q('update buy_request set state=4,closed_action_id=$2 where id=$1', [r.id, x.id])
    }
    return { days }
  })
}
// Banding. Satu kali untuk satu blokir permanen (GAME-822). Blokir dari putusan lain tetap berlaku.
export const appeal = (pool, p, sanction, body, key) => act(pool, { player: p, command: 82, ref: sanction, key }, async x => {
  x.staff = true; await x.lock(p)
  const s = (await x.q('select * from sanction where id=$1 and player_id=$2 for update', [sanction, p])).rows[0]; if (!s) throw new Reject(33)
  if (s.kind === 3 && (await x.q('select 1 from case_file where kind=2 and sanction_id=$1', [sanction])).rowCount) throw new Reject(31)
  return { case: (await x.q('insert into case_file(player_id,sanction_id,kind,body) values($1,$2,2,$3) returning id', [p, sanction, body])).rows[0].id }
})
export async function grant(pool, owner, id, key) {
  const m = await main(pool, id)
  return act(pool, { player: owner, command: 83, ref: id, key }, async x => {
    x.staff = true; await x.lock(owner, m); await open(x, id)
    await x.q("update case_file set state=1,decision='dikabulkan',decided_action_id=$2,updated_at=$3 where id=$1", [id, x.id, x.at])
    await x.q('update sanction set annulled=true,lifted_at=$2 where id=(select sanction_id from case_file where id=$1)', [id, x.at])
  })
}
