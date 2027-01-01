// Uji FR-161. Jalankan: DATABASE_URL=postgres://... [BAGIAN=123 AKUN=1000 DETIK=20] node coba-dugaan.mjs   (basis data kosong, bagian 1 perlu psql)
// Ambang di sini berasal dari data uji TASK-080 yang sudah terbuka, bukan ambang rilis.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import * as a from './alat.mjs'
import * as d from './dugaan.mjs'
const url = process.env.DATABASE_URL, pool = a.pools(url, 21), q = async (t, v) => (await pool.query(t, v)).rows, here = p => new URL(p, import.meta.url)
const all = f => Promise.all(f), ok = r => r.filter(x => x.ok && !x.repeat).length, beku = JSON.parse(readFileSync(here('../simulasi-ekonomi/deteksi-ulang/beku.json')))
const fresh = async () => { await q('drop schema public cascade; create schema public'); await q(readFileSync(here('skema.sql'), 'utf8')) }
const cfg = { ...beku.rule, days: beku.days, backPercent: beku.backPercent, c_job: [1, 2, 3], c_work: [1], c_own: [4, 5] }

const part = n => (process.env.BAGIAN ?? '123').includes(n)
// 1. hasilnya sama dengan kueri TASK-080 pada kelompok uji yang sama
if (part(1)) {
  await q('drop schema public cascade; create schema public')
  const sql = execFileSync('node', ['../simulasi-ekonomi/deteksi-ulang/periksa.mjs', '--sql'], { cwd: here('.'), maxBuffer: 1 << 30 }).toString()
  execFileSync('psql', ['-q', url], { input: sql.slice(0, sql.indexOf('create temp table expected')) + '\ncommit;analyze;', stdio: ['pipe', 'ignore', 'inherit'] })
  const until = '2027-02-01 00:00:00+07', want = await q(readFileSync(here('../simulasi-ekonomi/deteksi-ulang/deteksi.sql'), 'utf8').replaceAll(":'akhir'", '$1'), [until]), got = await d.scan(pool, until, cfg)
  const w = want.filter(r => r.kelas).map(r => [r.id, r.kelas, r.rincian.filter(s => s.H || s.P).map(s => [String(s.akun), Math.round(s.nilai), s.hari_pribadi]).sort()])
  assert.deepEqual(got.map(r => [r.player, r.level, Object.entries(r.evidence).map(([k, s]) => [k, s.value, s.own_days]).sort()]), w)
  console.log('lulus sama dengan TASK-080:', want.length, 'akun,', w.filter(r => r[1] === 2).length, 'kuat,', w.filter(r => r[1] === 1).length, 'perlu dilihat')
}
// 2. satu kasus dari transaksi sungguhan sampai banding
if (part(2)) {
  await fresh(); await a.seed(pool, 100); const small = { ...cfg, samples: 10, sellers: 3, minimum: 1, energy: 3, c_own: [92, 93] }, owner = 100
  const deal = async (s, b, price) => { await a.craft(pool, s, null, 1); const o = (await a.sell(pool, s, 1, 1, price)).offer; assert.ok((await a.buy(pool, b, o)).ok) }
  for (let i = 0; i < 25; i++) { if (i < 5) await a.work(pool, 51 + i); await deal(41 + i % 5, 51 + (i + Math.floor(i / 5)) % 5, 10) }
  for (const p of [12, 13, 14, 15]) for (let i = 0; i < 6; i++) await a.work(pool, p)
  for (const p of [12, 13]) for (let i = 0; i < 3; i++) await deal(11, p, 50)
  const look = () => q('select clock_timestamp()::text t').then(([r]) => d.scan(pool, r.t, small)), cases = () => q('select * from case_file where player_id=11 and kind=4 order by id')
  let r = await look(); assert.deepEqual(r.map(x => [x.player, x.level, Object.keys(x.evidence)]), [[11, 2, ['12', '13']]]); assert.equal(r[0].net, 300)
  const e = r[0].evidence['12']; assert.deepEqual([e.paid, e.paid_back, e.trades, e.jobs, e.work, e.own_days, e.signs, e.hours.reduce((x, y) => x + y)], [150, 0, 3, 6, 6, 0, [true, true, true], 9])
  const before = await q('select id,coins,held,exp from player order by id')
  assert.equal((await d.record(pool, r, 'j:suspect:1')).opened, 1); assert.ok((await d.record(pool, r, 'j:suspect:1')).repeat); await all(Array.from({ length: 5 }, () => d.record(pool, r))); assert.equal((await cases()).length, 1)
  assert.deepEqual(await q('select id,coins,held,exp from player order by id'), before); assert.equal((await q("select count(*) n from outbox where player_id=11 and message<>1"))[0].n, 0); assert.equal((await q('select count(*) n from sanction'))[0].n, 0); assert.ok((await a.work(pool, 11)).ok)
  const id = (await cases())[0].id, list = await q(d.DEALS, [id, '12'])
  assert.equal(list.length, 3); assert.equal(Number((await q('select -sum(coins_delta+held_delta) s from ledger where player_id=12 and action_id=any($1)', [list.map(t => t.action_id)]))[0].s), e.paid)
  // ditutup: tetap tertutup untuk pemasok yang sama, muncul lagi bersama catatan lama bila ada pemasok baru
  const seen = async p => (await q(d.LIST)).find(x => x.player_id === p).seen
  assert.equal((await d.dismiss(pool, owner, id, 'keluarga')).code, 30); assert.ok((await d.dismiss(pool, owner, id, 'keluarga', await seen(11))).ok); assert.equal((await d.record(pool, await look())).opened, 0)
  for (let i = 0; i < 3; i++) await deal(11, 14, 50)
  assert.equal((await d.record(pool, await look())).opened, 1); const [l] = await q(d.LIST); assert.deepEqual([l.player_id, l.level, l.net, l.note], [11, 2, 450, 'keluarga'])
  const ev = (...k) => Object.fromEntries(k.map(s => [s, { value: 10, back: 0 }])), put = (player, level, net, ...k) => d.record(pool, [{ player, level, net, evidence: ev(...k) }])
  assert.equal((await put(60, 1, 10, 61)).opened, 1); await d.dismiss(pool, owner, (await q(d.LIST)).find(x => x.player_id === 60).id, 'teman', await seen(60)); assert.equal((await put(60, 1, 10, 61)).opened, 0); assert.equal((await put(60, 2, 10, 61)).opened, 1)
  await put(70, 1, 9999, 71); await put(80, 2, 90, 81); assert.deepEqual((await q(d.LIST)).map(x => x.player_id), [11, 80, 60, 70])
  // terbukti: pemasok yang dipilih diblokir, akun utama satu pelanggaran, pemasok lain bebas
  await a.craft(pool, 12, null, 1); const off = (await a.sell(pool, 12, 1, 2, 30)).offer; assert.ok((await a.ask(pool, 12, 1, 1, 40)).ok)
  assert.equal((await d.prove(pool, owner, l.id, [12, 13], 'lama')).code, 30); assert.equal((await d.prove(pool, owner, l.id, [12, 51], l.seen)).code, 32)
  const mix = await all([...Array.from({ length: 5 }, () => d.prove(pool, owner, l.id, [12, 13], l.seen, 's:sah')), ...Array.from({ length: 5 }, () => d.prove(pool, owner, l.id, [12, 13], l.seen)), a.buy(pool, 51, off).catch(x => x)])
  assert.equal(ok(mix.slice(0, 10)), 1); const s = await q('select player_id p,kind k,extract(epoch from ends_at-starts_at)/86400 d from sanction order by kind,player_id'); assert.deepEqual(s.map(x => [x.p, x.k, x.d && Number(x.d)]), [[11, 2, 1], [12, 3, null], [13, 3, null]])
  const sold = mix[10].ok; assert.equal((await q('select state from offer where id=$1', [off]))[0].state, sold ? 1 : 4); assert.equal((await q('select held from player where id=12'))[0].held, 0); assert.equal((await a.work(pool, 12)).code, 20); assert.ok((await a.work(pool, 14)).ok)
  // kasus berikutnya menaikkan urutan satu kali, pemasok yang sudah dinilai tidak membuka kasus
  assert.equal((await put(11, 2, 5, 12, 13, 14)).opened, 0); assert.equal((await put(11, 2, 5, 14, 15)).opened, 1); const two = (await q(d.LIST)).find(x => x.player_id === 11); assert.equal((await d.prove(pool, owner, two.id, [14, 15], two.seen)).days, 7)
  // banding
  const ban = (await q('select id from sanction where player_id=12'))[0].id, ap = await all(Array.from({ length: 5 }, () => d.appeal(pool, 12, ban, 'adik saya'))); assert.equal(ok(ap), 1)
  assert.ok((await d.grant(pool, owner, ap.find(x => x.ok).case)).ok); assert.ok((await a.work(pool, 12)).ok); assert.equal((await d.appeal(pool, 12, ban, 'lagi')).code, 31); assert.equal((await q('select state from offer where id=$1', [off]))[0].state, sold ? 1 : 4)
  assert.equal((await q('select count(*) n from sanction where player_id=12 and not annulled'))[0].n, 0); assert.deepEqual(await a.verify(pool), {})
  console.log('lulus kasus, sanksi dan banding')
}
// 3. riwayat 28 hari dibaca sambil pemain bertransaksi
if (part(3)) {
  const P = Number(process.env.AKUN ?? 1000), D = 28, T = Number(process.env.DETIK ?? 20) * 1000; await fresh(); await a.seed(pool, P); await q('select setseed(0.42)')
  const t0 = Date.now(), until = (await q("select (date_trunc('day',now() at time zone 'Asia/Jakarta') at time zone 'Asia/Jakarta')::text t"))[0].t
  // Akun 1 dan 21 dipasok 2,3 dan 22,23. Akun 11 dipasok 12. 2, 3 dan 12 membayar tiga kali harga, 22 dan 23 harga wajar.
  await q(`create table g as select row_number() over (order by at,p)::bigint id,p,n,at,p in (2,3,12,22,23) dummy from (select p,n,$1::timestamptz-make_interval(days=>d)+((array[7,12,18,21])[1+n%4]+random()*1.5)*interval '1 hour' as at
    from generate_series(1,$2::int) p,generate_series(1,$3::int) d,generate_series(0,199) n) z`, [until, P, D])
  await q(`insert into activity(id,received_at,player_id,server_id,channel,command,result,economy_version,energy) overriding system value select id,at,p,case when n%5<3 then 1 end,case when n%5<3 then 1 else 2 end,
    case when n<5 or dummy and n<15 then 1 when n<15 then 2 when n<19 then 6 when n=19 and not dummy then 4 else 20+n%12 end,case when n>=20 and random()<.08 then 10 else 0 end,1,case when n<15 then 1 else 0 end from g order by id`)
  await q(`insert into trade select id,at,f*pr,1,case when dummy then case when p<11 then 1 when p<21 then 11 else 21 end else s end,p,1,1+n%2,0,0,1 from (select *,16+floor(random()*9)::int pr,1+(p+floor(random()*($1-1))::int)%$1 s,case when p in (2,3,12) then 3 else 1 end f from g where n between 15 and 18) z order by id`, [P])
  await q(`insert into offer(price,opened_at,due_at,closed_action_id,seller_id,qty,kind_id,state) select gross,at-random()*interval '9 hours',at+interval '2 days',action_id,seller_id,1,kind_id,1 from trade order by at`)
  await q('drop table g'); await q("select setval('activity_id_seq',(select max(id) from activity))"); await q('vacuum analyze')
  const n = (await q('select (select count(*) from activity) a,(select count(*) from trade) t'))[0]; console.log('data', n.a, 'aksi,', n.t, 'jual beli,', Math.round((Date.now() - t0) / 1000), 'detik')
  const play = async during => { const lat = [], err = {}; let stop = false; const from = Date.now()
    const one = async () => { while (!stop) { const p = 101 + Math.floor(Math.random() * 400), k = Math.random(), b = performance.now()
      try { if (k < .4) await a.work(pool, p); else if (k < .7) await a.craft(pool, p, null, 1); else if (k < .85) await a.sell(pool, p, 1, 1, 10); else { const [o] = await q('select id from offer where state=0 limit 1 offset floor(random()*20)'); if (o) await a.buy(pool, p, o.id) } lat.push(performance.now() - b) } catch (e) { err[e.code ?? e.message] = (err[e.code ?? e.message] ?? 0) + 1 } } }
    const w = all(Array.from({ length: 20 }, one)), r = await during(); stop = true; await w; lat.sort((x, y) => x - y); assert.deepEqual(err, {})
    return { r, aksi: lat.length, perDetik: Math.round(lat.length / (Date.now() - from) * 1000), p95ms: +lat[Math.floor(lat.length * .95)].toFixed(1), terlamaMs: Math.round(lat.at(-1)) } }
  const s0 = performance.now(), alone = await d.scan(pool, until, { ...cfg, c_own: [4] }), ms = Math.round(performance.now() - s0)
  const show = ({ r, ...z }) => JSON.stringify(z); console.log('pemeriksaan sendiri', ms, 'ms')
  console.log('tanpa pemeriksaan', show(await play(() => new Promise(f => setTimeout(f, T)))))
  let times = []; const busy = await play(async () => { const e = Date.now() + T; let r; do { const b = performance.now(); r = await d.scan(pool, until, { ...cfg, c_own: [4] }); times.push(Math.round(performance.now() - b)); await d.record(pool, r) } while (Date.now() < e); return r })
  console.log('sambil diperiksa ', show(busy), 'pemeriksaan', times.length, 'kali, terlama', Math.max(...times), 'ms')
  assert.deepEqual(busy.r, alone); const f = Object.fromEntries(alone.map(r => [r.player, [r.level, Object.keys(r.evidence).join()]])); assert.deepEqual([f[1], f[11], f[21]], [[2, '2,3'], [1, '12'], [1, '22,23']]); assert.equal(alone.filter(r => r.level === 2).length, 1)
  assert.ok(busy.p95ms < 1000); assert.equal((await q('select count(*) n from case_file'))[0].n, alone.length); console.log('kasus', alone.length, 'dari', P, 'akun, byte per kasus', (await q('select round(avg(pg_column_size(s.*))) b from suspicion s'))[0].b)
  if (process.env.RENCANA) console.log((await q('explain (analyze,buffers) ' + d.SCAN.replace('$1', `'${until}'`).replaceAll('$1', `'${until}'`).replaceAll('$2', `'${JSON.stringify({ ...cfg, c_own: [4] })}'::jsonb`))).map(r => r['QUERY PLAN']).join('\n'))
}
await pool.end()
