// Ukuran, pemadatan dan waktu baca pada data buatan: 100 akun, 200 percobaan sehari, 42 hari.
// Jalankan sesudah coba.mjs pada basis data lain: DATABASE_URL=... node ukur.mjs
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { brotliCompressSync, brotliDecompressSync, constants as Z } from 'node:zlib'
import * as a from './alat.mjs'
const pool = a.pools(process.env.DATABASE_URL, 4), q = async (t, v) => (await pool.query(t, v)).rows
const P = 100, D = 42, R = { players: P, days: D }
await pool.query('drop schema public cascade; create schema public'); await pool.query(readFileSync(new URL('skema.sql', import.meta.url), 'utf8'))
await a.seed(pool, P); await pool.query('select setseed(0.42)')
// n dalam sehari: 0-4 work, 5-14 produksi, 15-18 pembelian, sisanya baca dan penolakan. Waktu acak dalam empat jendela.
const c = await pool.connect()
await c.query(`create table g as select row_number() over (order by at, p)::bigint id, p, n, at from (
  select p, n, ((now() at time zone 'Asia/Jakarta')::date - ${D} + d)::timestamp at time zone 'Asia/Jakarta' + ((array[7,12,18,21])[1+n%4] + random()*1.5) * interval '1 hour' as at
  from generate_series(1,${P}) p, generate_series(0,${D - 1}) d, generate_series(0,199) n) x`)
await c.query(`insert into activity(id,received_at,player_id,server_id,channel,command,result,economy_version,energy,detail) overriding system value
  select id,at,p,case when n%5<3 then 1 end,case when n%5<3 then 1 else 2 end,case when n<5 then 1 when n<15 then 2 when n<19 then 5 else 20+n%12 end,
  case when n>=19 and random()<.08 then 10+(random()*8)::int else 0 end,1,case when n<15 then 1 else 0 end,case when n between 5 and 14 then jsonb_build_object('roll',(random()*1000)::int) end from g order by id`)
await c.query(`insert into ledger select id,at,d,0,1000000+sum(d) over (partition by p order by at,id,line),0,p,line,kind,1+p%5 from (
  select id,at,50 d,p,1 line,20 kind,n from g where n<5
  union all select id,at,-(20+n),p,1,10,n from g where n between 15 and 18
  union all select id,at,-7,p,2,30,n from g where n between 15 and 18
  union all select id,at,20+n,1+p%${P},3,11,n from g where n between 15 and 18) x order by id,line`)
await c.query(`insert into lot(action_id,made_at,maker_id,qty,kind_id,maker_profession,source) select id,at,p,3,1+n%2,1+p%5,1 from g where n between 5 and 14 order by id`)
await c.query(`create table w as select row_number() over () rn, l.* from lot l`); await c.query('create index on w(rn)')
await c.query(`insert into item_move select id,at,lot,null,f,t,qty,line,reason,first from (
  select action_id id,made_at as at,id lot,null::int f,maker_id t,3 qty,1 line,1 reason,false first from lot
  union all select g.id,g.at,greatest(1,w.id-rn%700),p,null,1,2+k,2,false from g join lateral (select g.id*7%greatest(1,(select count(*) from w))+1 r) z on true join w on w.rn=z.r, generate_series(0,1) k where n between 5 and 14
  union all select g.id,g.at,w.id,1+p%${P},p,2,1,3,n%2=0 from g join lateral (select g.id*11%(select count(*) from w)+1 r) z on true join w on w.rn=z.r where n between 15 and 18) x order by id,line`)
await c.query(`insert into trade select g.id,at,20+n+7,7,1+p%${P},p,2,1+n%2,0,0,1 from g where n between 15 and 18`)
await c.query(`insert into stack(lot_id,owner_id,qty,kind_id) select id,maker_id,1,kind_id from lot where id%4=0`)
await c.query(`insert into offer(price,opened_at,due_at,seller_id,qty,kind_id) select 10+i%50,now(),now()+interval '1 day',1+i%${P},3,1+i%2 from generate_series(1,500) i`)
await c.query('drop table g; drop table w'); await c.query('vacuum analyze'); c.release()
R.size = Object.fromEntries((await q(`select relname, pg_relation_size(c.oid)::float/nullif(reltuples,0) heap, pg_total_relation_size(c.oid)::float/nullif(reltuples,0) total, reltuples n
  from pg_class c where relname in ('activity','ledger','item_move','lot','stack','trade')`)).map(r => [r.relname, { baris: r.n, bytePerBaris: Math.round(r.heap), denganIndeks: Math.round(r.total) }]))

// Pemadatan satu hari menurut kelompok 10 akun
const day = (await q(`select ((now() at time zone 'Asia/Jakarta')::date-${D - 1})::text d`))[0].d
const T = { 1: ['activity', 'received_at', 'coalesce(player_id,0)', 'player_id,received_at,id'], 2: ['ledger', 'at', 'player_id', 'player_id,at,action_id,line'], 3: ['item_move', 'at', 'coalesce(from_id,to_id)', 'coalesce(from_id,to_id),at,action_id,line'] }
const num = v => v === null ? null : v === true ? 1n : v === false ? 0n : BigInt(v)
function encode(rows, cols) {
  const bytes = [], text = [], put = n => { n = n < 0n ? -n * 2n - 1n : n * 2n; while (n > 127n) { bytes.push(Number(n & 127n) | 128); n >>= 7n } bytes.push(Number(n)) }
  for (const c of cols) { let prev = 0n
    for (const r of rows) { if (c === 'detail') { text.push(r[c] === null ? '' : JSON.stringify(r[c])); continue }
      const v = num(r[c]); if (v === null) { put(1n) ; put(0n); continue } const d = v - prev; prev = v; put(d === 0n ? 0n : d > 0n ? d + 1n : d) ; if (d === 0n) continue } }
  return Buffer.concat([Buffer.from(bytes), Buffer.from('\n' + text.join('\n'))])
}
// Pemeriksa bolak-balik: urai kembali dengan aturan yang sama lalu bandingkan setiap nilai.
function decode(buf, n, cols) {
  let i = 0; const rows = Array.from({ length: n }, () => ({}))
  const get = () => { let s = 0n, x = 0n, b; do { b = buf[i++]; x |= BigInt(b & 127) << s; s += 7n } while (b & 128); return x & 1n ? -(x + 1n) / 2n : x / 2n }
  for (const c of cols) { let prev = 0n; if (c === 'detail') continue
    for (const r of rows) { const d = get(); if (d === 1n) { get(); r[c] = null; continue } prev += d > 0n ? d - 1n : d; r[c] = prev } }
  const t = buf.subarray(i + 1).toString().split('\n'); if (cols.includes('detail')) rows.forEach((r, k) => { r.detail = t[k] === '' ? null : t[k] }); return rows
}
let bytes = 0, ms = 0; R.pack = {}
const actions = Number((await q(`select count(*) n from activity where (received_at at time zone 'Asia/Jakarta')::date=$1`, [day]))[0].n)
for (const [src, [table, at, who, order]] of Object.entries(T)) {
  let b = 0, n = 0
  const cols = (await q(`select column_name c from information_schema.columns where table_name=$1 and table_schema='public' order by ordinal_position`, [table])).map(r => r.c)
  const list = cols.map(c => c === at ? `(extract(epoch from ${at})*1000000)::bigint::text "${c}"` : c === 'detail' || c === 'first_sale' ? c : `${c}::text "${c}"`).join()
  for (let from = src === '1' ? 0 : 1, part = 1; from <= P; from = part++ * 10 + 1) {
    const to = part * 10, t0 = performance.now()
    const rows = await q(`select ${list} from ${table} where (${at} at time zone 'Asia/Jakarta')::date=$1 and ${who} between $2 and $3 order by ${order}`, [day, from, to])
    if (!rows.length) continue
    const raw = encode(rows, cols), body = brotliCompressSync(raw, { params: { [Z.BROTLI_PARAM_QUALITY]: 6 } })
    await pool.query('select pack_history($1,$2,$3,$4,$5,$6,1::smallint,$7,$8)', [Number(src), day, part, from, to, rows.length, createHash('sha256').update(raw).digest(), body])
    ms += performance.now() - t0; b += body.length; n += rows.length
    const back = decode(brotliDecompressSync((await q('select body from history_pack where source=$1 and day=$2 and part=$3', [src, day, part]))[0].body), rows.length, cols)
    for (let i = 0; i < rows.length; i++) for (const c of cols) assert.equal(String(back[i][c]), String(c === 'detail' ? rows[i][c] && JSON.stringify(rows[i][c]) : num(rows[i][c])))
  }
  bytes += b; R.pack[table] = { catatan: n, bytePerCatatan: +(b / n).toFixed(1) }
}
R.pack.bytePerAksi = +(bytes / actions).toFixed(1); R.pack.msPerHari = Math.round(ms)
assert.equal((await q(`select sum(uses) n from command_total`))[0].n, String(actions))
await assert.rejects(q(`select pack_history(2::smallint,current_date,1::smallint,1,10,1,1::smallint,'\\x','\\x')`), /belum boleh/)
await assert.rejects(q(`select pack_history(2::smallint,$1::date+1,1::smallint,1,10,1,1::smallint,'\\x','\\x')`, [day]), /jumlah catatan berbeda/)

// Waktu baca dan indeks yang dipakai
const Q = {
  'saldo 100 akun tujuh hari lalu': `select sum(b.coins+b.held) from player p,balance_at(p.id,now()-interval '7 days') b`,
  'uang masuk dan keluar 14 hari': `select (at at time zone 'Asia/Jakarta')::date d,kind,sum(coins_delta+held_delta) from ledger where at>=now()-interval '14 days' group by 1,2`,
  'barang laku 7 hari': `select l.maker_profession,sum(m.qty) from item_move m join lot l on l.id=m.lot_id where m.first_sale and m.at>=now()-interval '7 days' and l.made_at>=now()-interval '7 days' group by 1`,
  'harga acuan 10 penjualan terakhir': `select sum(gross),sum(qty) from (select gross,qty from trade where kind_id=1 and tier=0 and quality=0 and via in (1,2) order by at desc limit 10) x`,
  'uang 10% teratas tujuh hari lalu': a.TOP.replaceAll('$1', "(now()-interval '7 days')"),
  'semua aksi semua akun 28 hari': `select player_id,command,count(*),min(received_at),max(received_at) from activity where received_at>=now()-interval '28 days' group by 1,2`,
  'jual beli tiap pasangan 28 hari': `select buyer_id,seller_id,sum(gross),count(*) from trade where at>=now()-interval '28 days' group by 1,2`,
  'halaman pasar': `select * from offer where state=0 and kind_id=1 and tier=0 order by id limit 20`,
  'isi tas satu akun': `select s.kind_id,l.tier,l.maker_id,s.bound,s.locked,sum(s.qty) from stack s join lot l on l.id=s.lot_id where s.owner_id=5 group by 1,2,3,4,5`,
  'riwayat uang satu akun': `select * from ledger where player_id=5 order by at desc,action_id desc,line desc limit 20`,
  'log satu akun 7 hari': `select * from activity where player_id=5 and received_at>=now()-interval '7 days' order by received_at desc limit 50`,
  'jejak satu asal barang': `select * from item_move where lot_id=100 order by at`,
  'command sepanjang waktu satu akun': `select command,sum(n) from (select command,uses n from command_total where player_id=5 union all select command,count(*) from activity where player_id=5 group by 1) x group by 1`
}
R.query = {}
for (const [k, s] of Object.entries(Q)) { await q(s); const e = (await q('explain (analyze,format json) ' + s))[0]['QUERY PLAN'][0]
  const idx = new Set(), seq = new Set(), walk = p => { if (p['Index Name']) idx.add(p['Index Name']); if (p['Node Type'] === 'Seq Scan') seq.add(p['Relation Name']); (p.Plans ?? []).forEach(walk) }; walk(e.Plan)
  R.query[k] = { ms: +e['Execution Time'].toFixed(2), indeks: [...idx].join(' '), seq: [...seq].join(' ') } }
// Membuka riwayat padat satu akun: satu paket aksi, uang dan barang untuk satu hari
{ const t0 = performance.now(); for (let i = 0; i < 20; i++) for (const r of await q('select source,row_count,body from history_pack where day=$1 and part=1', [day])) {
    const cols = (await q(`select column_name c from information_schema.columns where table_name=$1 and table_schema='public' order by ordinal_position`, [T[r.source][0]])).map(x => x.c); decode(brotliDecompressSync(r.body), r.row_count, cols) }
  R.pack.msBukaSatuAkunSehari = +((performance.now() - t0) / 20).toFixed(1) }
console.log(JSON.stringify(R, null, 1)); await pool.end()
