// Jalankan: DATABASE_URL=postgres://... node coba.mjs   (basis data kosong, hanya untuk uji)
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as a from './alat.mjs'
const url = process.env.DATABASE_URL, pool = a.pools(url, 20), q = async (t, v) => (await pool.query(t, v)).rows
const all = f => Promise.all(f), ok = r => r.filter(x => x.ok && !x.repeat).length, out = {}
await pool.query('drop schema public cascade; create schema public'); await pool.query(readFileSync(new URL('skema.sql', import.meta.url), 'utf8'))
await a.seed(pool, 100)
const N = 100, rnd = n => 1 + Math.floor(Math.random() * n)
const done = async name => { assert.deepEqual(await a.verify(pool), {}, name); console.log('lulus', name, out[name] ?? '') }

// 1. aksi pemain tidak memerlukan baris pekan, dan anggaran Onee-sama dibuka oleh permintaan pertama pekan itu (ADR-017)
await all(Array.from({ length: 20 }, (_, i) => a.work(pool, i + 1))); assert.equal((await q('select * from week')).length, 0)
for (let i = 0; i < 20; i++) {
  await q('delete from onee_quest'); await q('delete from week')
  const r = await all(Array.from({ length: 20 }, (_, p) => a.post(pool, p + 1, 60, 2, `s:p${i}-${p}`))); assert.equal(ok(r), 8); assert.ok(r.every(x => x.ok || x.code === 27))
  const [w] = await q('select w.*,(select sum(reward_coins*quota) from onee_quest where week_start=w.start) s from week w'); assert.deepEqual([Number(w.quest_reserved), Number(w.s)], [960, 960])
  const again = r.findIndex(x => x.ok); assert.ok((await a.post(pool, again + 1, 60, 2, `s:p${i}-${again}`)).repeat); assert.equal((await q('select * from onee_quest')).length, 8)
}
assert.equal((await a.post(pool, 1, 41, 1)).code, 27); assert.ok((await a.post(pool, 1, 40, 1)).ok)
await done('anggaran pekan serentak')
// 1b. permintaan pertama pekan baru yang macet 1,5 detik tidak menahan pemain lain
{
  await q('delete from onee_quest'); await q('delete from week')
  const slow = a.post(pool, 99, 10, 1, undefined, 1.5); await new Promise(r => setTimeout(r, 200)); let max = 0, n = 0; const t0 = Date.now()
  await all(Array.from({ length: 15 }, async (_, i) => { while (Date.now() - t0 < 1100) { const b = performance.now(); await a.work(pool, i + 80); max = Math.max(max, performance.now() - b); n++ } }))
  assert.equal((await q('select * from week')).length, 0); assert.ok((await slow).ok); out['pekan baru tidak menahan pemain'] = { aksi: n, terlamaMs: Math.round(max) }; assert.ok(max < 500)
}
await done('pekan baru tidak menahan pemain')
// 2. klik ganda
for (let i = 0; i < 100; i++) { const r = await all([a.work(pool, 1, 'd:' + i), a.work(pool, 1, 'd:' + i)]); assert.equal(ok(r), 1); assert.equal(r[0].id, r[1].id) }
await done('klik ganda satu upah')
// 2b. tombol konfirmasi ditekan dua kali: interaksi berbeda, pengajuan sama. Penolakan tidak menghabiskan pengajuan.
for (let i = 0; i < 100; i++) {
  await a.craft(pool, 1, null, 1); const o = (await a.sell(pool, 1, 1, 3, i ? 40 : 90)).offer
  const [{ id: d }] = await q("insert into draft(id,expires_at,player_id,command,payload) values(gen_random_uuid(),now()+interval '15 minutes',8,5,'{}') returning id")
  if (!i) { const x = await a.buy(pool, 8, o, 'd:r0', d); assert.equal(x.code, 10) }
  await a.work(pool, 8)
  const r = await all([a.buy(pool, 8, o, `d:k${i}a`, d), a.buy(pool, 8, o, `d:k${i}b`, d)]); assert.equal(ok(r), 1); assert.equal(r[0].id, r[1].id); assert.ok(r[0].ok && r[1].ok)
}
await done('tombol konfirmasi dua kali')
// 2c. pekerja datang terlalu cepat, lalu datang lagi setelah tenggat
{
  await a.craft(pool, 1, null, 1); const o = (await a.sell(pool, 1, 1, 3, 40, 0.3)).offer
  assert.equal((await a.close(pool, o, 3)).code, 16); await new Promise(r => setTimeout(r, 350))
  assert.equal((await a.close(pool, o, 3)).code, 16); assert.ok(await a.beat(pool)) // belum ada sinyal sesudah tenggat
  const r = await all([a.close(pool, o, 3), a.close(pool, o, 3)]); assert.equal(ok(r), 1)
}
await done('pekerja terlalu cepat')
// 3. perebutan paket: dua pembeli, penarikan dan kedaluwarsa
const win = {}
for (let i = 0; i < 90; i++) await all([a.work(pool, 2), a.work(pool, 3)])
for (let i = 0; i < 100; i++) {
  await a.craft(pool, 1, null, 1); const o = (await a.sell(pool, 1, 1, 3, 40, i % 2 ? 0.03 : 3600)).offer
  if (i % 2) await new Promise(r => setTimeout(r, Math.random() * 30))
  if (i % 2) await a.beat(pool)
  const late = f => new Promise(r => setTimeout(r, Math.random() * 12)).then(f)
  const r = await all([a.buy(pool, 2, o), a.buy(pool, 3, o), late(() => a.close(pool, o, 2)), ...(i % 2 ? [late(() => a.close(pool, o, 3))] : [])])
  if (!ok(r)) await a.close(pool, o, 2)
  assert.ok(ok(r) <= 1); const k = ['beli A', 'beli B', 'tarik', 'kedaluwarsa'][r.findIndex(x => x.ok)] ?? 'tidak ada'; win[k] = (win[k] ?? 0) + 1
}
out['satu akhir per paket'] = win; await done('satu akhir per paket')
// 4. saldo cukup untuk satu dari dua pembelian
for (let i = 0; i < 50; i++) {
  await a.craft(pool, 1, null, 1); await a.craft(pool, 4, null, 1)
  const c = (await q('select coins from player where id=5'))[0].coins || (await a.work(pool, 5), 50)
  const [x, y] = await all([a.sell(pool, 1, 1, 1, c), a.sell(pool, 4, 1, 1, c)])
  const r = await all([a.buy(pool, 5, x.offer), a.buy(pool, 5, y.offer)]); assert.equal(ok(r), 1)
  await all([a.close(pool, x.offer, 2), a.close(pool, y.offer, 2)]); await a.work(pool, 5)
}
await done('satu saldo dua pembelian')
// 5. nomor seri serentak
await all(Array.from({ length: 60 }, (_, i) => a.forge(pool, i % 30 + 1, 4))); await done('seri serentak')
// 6. dua koreksi atas satu selisih
await q("insert into case_file(player_id,kind,body) values(9,1,'uji')")
await q("insert into correction(coins,origin_action_id,case_id,player_id) values(500,1,1,9)")
await assert.rejects(q("insert into correction(coins,origin_action_id,case_id,player_id) values(500,1,1,9)"), /correction_coins/)
{ const r = await all([a.correct(pool, 1), a.correct(pool, 1), a.correct(pool, 1)]); assert.equal(ok(r), 1) } await done('satu koreksi per selisih')
// 7. cerita: setiap putaran lengkap, tidak berulang di batas putaran, kiriman ulang tidak maju
for (const n of [5, 2]) {
  const seen = []
  for (let i = 0; i < n * 40; i++) { const r = await all([a.tale(pool, 7, 1, n === 5 ? 0 : 1, n, `d:t${n}-${i}`), a.tale(pool, 7, 1, n === 5 ? 0 : 1, n, `d:t${n}-${i}`)]); assert.equal(r[0].story, r[1].story); seen.push(r[0].story) }
  for (let i = 0; i < seen.length; i += n) assert.equal(new Set(seen.slice(i, i + n)).size, n)
  for (let i = 1; i < seen.length; i++) assert.notEqual(seen[i], seen[i - 1])
}
await done('urutan cerita')
// 8. asal: 10 dibuat baru, dicampur stok lama, 6 terjual, 4 dijual ulang
{
  const [A, B, C] = [51, 52, 53]
  for (let i = 0; i < 6; i++) { await a.work(pool, B); await a.work(pool, C) }
  for (let i = 0; i < 2; i++) await a.craft(pool, A, null, 1)
  const t = (await q('select clock_timestamp() t'))[0].t
  for (let i = 0; i < 4; i++) await a.craft(pool, A, null, 1)
  const o = (await a.sell(pool, A, 1, 12, 60)).offer; await a.buy(pool, B, o)
  const o2 = (await a.sell(pool, B, 1, 8, 60)).offer; await a.buy(pool, C, o2)
  const s = (await q(`select (select sum(qty) from lot where maker_id=$1 and made_at>$2) made,
    (select coalesce(sum(m.qty),0) from item_move m join lot l on l.id=m.lot_id where m.first_sale and l.maker_id=$1 and l.made_at>$2) sold`, [A, t]))[0]
  // 12 terjual dari stok tertua: 6 lama dan 6 baru. 8 yang dijual ulang tidak dihitung lagi.
  assert.deepEqual([Number(s.made), Number(s.sold)], [12, 6]); out['asal dan penyerahan pertama'] = '6 dari 12 unit baru'
}
await done('asal dan penyerahan pertama')
// 9. jeda: tenggat berhenti selama selang jeda, selang tumpang tindih dihitung sekali
{
  const T = s => `timestamptz '2027-01-04 00:00+07' + ${s} * interval '1 second'`
  await q("insert into switch(feature) values(1),(2) on conflict do nothing")
  await q(`insert into pause(from_at,until_at,feature,cause) values(${T(10)},${T(20)},0,1),(${T(15)},${T(30)},1,2),(${T(40)},${T(45)},2,2)`)
  const due = async t => (await q(`select is_due(1::smallint,${T(0)},${T(50)},${T(t)}) d`))[0].d
  assert.deepEqual([await due(69), await due(70)], [false, true]); await q('delete from pause')
}
await done('jeda')
// 9b. layanan mati: tenggat yang lewat selama bot diam tidak ditutup, lalu mundur sepanjang jeda. Batas 60 detik diperkecil menjadi 1 detik.
{
  const wait = ms => new Promise(r => setTimeout(r, ms)), o = []; await a.beat(pool)
  for (let i = 0; i < 5; i++) { await a.craft(pool, 21, null, 1); o.push((await a.sell(pool, 21, 1, 3, 40, 0.6)).offer) }
  await wait(1300); for (const x of o) assert.equal((await a.close(pool, x, 3)).code, 16)
  assert.ok(await a.beat(pool, { limit: 1 })); assert.equal((await q('select * from pause where cause=3')).length, 1)
  for (const x of o) assert.equal((await a.close(pool, x, 3)).code, 16)
  await wait(700); await a.beat(pool, { limit: 1 }); for (const x of o) assert.ok((await a.close(pool, x, 3)).ok); await q('delete from pause')
}
await done('layanan mati')
// 9c. kunci sinyal selalu dipegang tiga transaksi panjang yang saling bersambung: tanpa batas tunggu yang kembali 2 detik, sinyal tidak pernah tersimpan
for (const old of [2, 1e9]) {
  await q('update heartbeat set seen_at=clock_timestamp()'); let stop = false, maks = 0, gagal = 0
  const hold = all([0, 1, 2].map(async i => { await new Promise(r => setTimeout(r, i * 450)); while (!stop) await q('select pg_advisory_xact_lock_shared(2),pg_sleep(1.35)') }))
  await new Promise(r => setTimeout(r, 1000)); const t0 = Date.now()
  while (Date.now() - t0 < 9000) { if (!await a.beat(pool, { old })) gagal++; await new Promise(r => setTimeout(r, 1000)); maks = Math.max(maks, Number((await q('select extract(epoch from clock_timestamp()-seen_at) a from heartbeat'))[0].a)) }
  stop = true; await hold; console.log('sinyal, batas tua', old, 'umur maksimum', maks.toFixed(1), 'gagal', gagal); if (old === 2) assert.ok(maks < 7)
}
await q('delete from pause')
await done('sinyal di bawah transaksi panjang')
// 9d. jenis uang baru: sumber dan pengeluaran cukup didaftarkan, tanpa mengubah tabel
{
  await q("insert into ledger_kind values(24,'uji_sumber',2),(49,'uji_biaya',3)")
  assert.ok((await a.act(pool, { player: 22, command: 90 }, async x => { await x.lock(22); x.pay(22, 24, 500) })).ok)
  assert.ok((await a.act(pool, { player: 22, command: 91 }, async x => { await x.lock(22); x.pay(22, 49, -200) })).ok)
  assert.deepEqual((await q("select flow,sum(coins_delta) s from ledger join ledger_kind k on k.id=kind where kind in (24,49) group by 1 order by 1")).map(r => [r.flow, Number(r.s)]), [[2, 500], [3, -200]])
}
await done('jenis uang baru')
// 9e. titipan, bekal, koleksi dan hiasan (CR-021)
{
  const p = 31, lv = async i => (await q('select level from collectible where player_id=$1 and item=$2', [p, i]))[0]?.level ?? 0
  await a.act(pool, { player: p, command: 90 }, async x => { await x.lock(p); x.pay(p, 24, 5000) })
  assert.equal(ok(await all(Array.from({ length: 10 }, () => a.study(pool, p)))), 1)
  assert.equal(ok(await all(Array.from({ length: 20 }, () => a.collect(pool, p, 1)))), 8); assert.equal(await lv(1), 8)
  assert.equal(ok(await all(Array.from({ length: 5 }, () => a.decorate(pool, p, 9)))), 1)
  await q("update player set collect_day=collect_day-1 where id=$1", [p]); for (let i = 0; i < 8; i++) await a.collect(pool, p, 1)
  await q("update player set collect_day=collect_day-1 where id=$1", [p]); const r = []; for (let i = 0; i < 6; i++) r.push(await a.collect(pool, p, 1))
  assert.equal(ok(r), 4); assert.equal(await lv(1), 20); assert.equal((await q('select collect_used n from player where id=$1', [p]))[0].n, 4) // tingkat penuh tidak memotong uang atau jatah
  const me = (await q('select profession from player where id=$1', [p]))[0].profession, seen = [], late = () => q('update errand set day=day-1 where player_id=$1', [p])
  for (const { id } of await q('select id from offer where state=0')) await a.close(pool, id, 2)
  // Jenis uji: 11 sampai 15 dan 21 sampai 25 bahan tahap 1, 31 sampai 35 bahan tahap 2, 41 sampai 45 alat tahap 1. Angka satuannya nomor profesi.
  await q(`insert into item_kind(id,code,class,profession,branch,stage) select t*10+p,'uji'||t||p,case t when 4 then 3 else 1 end,p,1,case t when 3 then 2 else 1 end from generate_series(1,4) t,generate_series(1,5) p`)
  await q('insert into serial_counter select id,1 from item_kind where id between 41 and 45')
  const makers = async v => (await q('select id from player where profession=$1 and id>60 order by id limit 2', [v])).map(r => r.id)
  const offer = async (m, kind, n) => { await a.craft(pool, m, null, kind); return (await a.sell(pool, m, kind, n, 20)).offer }, get = async (m, kind, n) => assert.ok((await a.buy(pool, p, await offer(m, kind, n))).ok)
  const qty = async () => Number((await q('select coalesce(sum(qty),0) n from stack where owner_id=$1', [p]))[0].n), exp = async () => Number((await q('select exp from player where id=$1', [p]))[0].exp)
  const no = async (give, code) => { const b = [await qty(), await exp(), await lv(2)]; assert.equal((await a.handIn(pool, p, 2, give)).code, code); assert.deepEqual([await qty(), await exp(), await lv(2)], b) }
  assert.equal((await a.errandOf(pool, p)).code, 24); await q('insert into player_right values($1,1,$2,current_date,1)', [p, a.STARTER])
  for (let d = 0; d < 12; d++) {
    await late(); const f = (await all([a.errandOf(pool, p), a.errandOf(pool, p)])).map(v => v.profession); assert.equal(f[0], f[1]); const v = f[0]; seen.push(v)
    const [m, m2] = await makers(v), other = v % 5 + 1
    await no({ kind: 10 + v }, 11); await get(m, 10 + v, 1); await no({ kind: 10 + v }, 11) // belum punya, lalu baru satu
    await get(m, 20 + v, 1); await no({ kind: 10 + v }, 11); await get((await makers(other))[0], 10 + other, 2); await no({ kind: 10 + other }, 26) // dua jenis berbeda, lalu profesi lain
    await get(m2, 10 + v, 1); const e = await exp(), money = (await q('select sum(coins+held) n from player'))[0].n
    assert.equal(ok(await all(Array.from({ length: 5 }, () => a.handIn(pool, p, 2, { kind: 10 + v })))), 1) // dua pembuat, satu jenis
    assert.equal(await exp(), e + 100); assert.equal((await q('select sum(coins+held) n from player'))[0].n, money); assert.equal((await a.errandOf(pool, p, true)).code, 23)
    await a.act(pool, { player: p, command: 90 }, async x => { await x.lock(p); for (const s of (await x.q('delete from stack where owner_id=$1 returning *', [p])).rows) x.move({ lot: s.lot_id, from: p, qty: s.qty, reason: 2 }) })
  }
  for (let i = 0; i < 12; i += 4) assert.deepEqual([...new Set(seen.slice(i, i + 4))].sort(), [1, 2, 3, 4, 5].filter(v => v !== me))
  assert.equal(await lv(2), 12)
  // alat: satu unit baru cukup. Buatan sendiri, Toko dan yang sudah terpakai ditolak
  const unit = async (kind, maker, source = 1, dur = 20) => (await q(`insert into unit(action_id,made_at,maker_id,owner_id,durability,kind_id,quality,maker_profession,source,used) values(1,now(),$1::int,$2,$3,$4,1,case when $1::int is null then null else 1 end,$5,$3<20) returning id`, [maker, p, dur, kind, source]))[0].id
  await late(); let v = (await a.errandOf(pool, p)).profession, [m] = await makers(v); const us = []
  for (const [mk, src, dur] of [[p, 1, 20], [null, 2, 20], [m, 1, 19]]) { us.push(await unit(40 + v, mk, src, dur)); await no({ unit: us.at(-1) }, 11) }
  us.push(await unit(40 + v, m)); assert.equal(ok(await all(Array.from({ length: 5 }, () => a.handIn(pool, p, 2, { unit: us[3] })))), 1)
  await q('delete from item_move where unit_id=any($1)', [us]); await q('delete from unit where id=any($1)', [us])
  // tahap lain hanya bila pasar tidak cukup menyediakan satu jenis pada tahap yang diminta
  await late(); v = (await a.errandOf(pool, p)).profession; [m] = await makers(v); await get(m, 30 + v, 2)
  const full = await offer(m, 10 + v, 2); await no({ kind: 30 + v }, 26); assert.equal((await a.errandOf(pool, p, true)).code, 25); await a.close(pool, full, 2)
  const one = await offer(m, 10 + v, 1), two = await offer(m, 20 + v, 1); assert.equal((await a.errandOf(pool, p, true)).code, 25)
  assert.ok((await a.handIn(pool, p, 2, { kind: 30 + v })).ok); await a.close(pool, one, 2); await a.close(pool, two, 2)
  // ganti profesi hanya bila pasar kosong dari profesi itu. Yang diganti tetap mendapat giliran nanti
  await late(); const s = [(await a.errandOf(pool, p)).profession]; s[1] = (await a.errandOf(pool, p, true)).profession; assert.notEqual(s[0], s[1])
  const left = (await q('select remaining r from errand where player_id=$1 order by day desc limit 1', [p]))[0].r; assert.ok(left.includes(s[0]) && !left.includes(s[1]))
  assert.equal(Number((await q("select -sum(coins_delta) n from ledger where player_id=$1 and kind in (35,36,37)", [p]))[0].n), 75 + 20 * 25 + 100)
  // koleksi bulan ini penuh: set lama terbuka pada titipan, tidak di Toko. Selama satu benda belum penuh, set lama ditolak tanpa kehilangan barang
  const fill = n => q('insert into collectible select $1,i,$3 from unnest($2::int[]) i on conflict(player_id,item) do update set level=excluded.level', [p, a.SET, n])
  await fill(20); await q('update collectible set level=19 where player_id=$1 and item=4', [p]); await late(); v = (await a.errandOf(pool, p)).profession; [m] = await makers(v); await get(m, 10 + v, 2)
  assert.equal((await a.handIn(pool, p, 101, { kind: 10 + v })).code, 34); assert.ok((await a.handIn(pool, p, 4, { kind: 10 + v })).ok); assert.equal(await lv(4), 20)
  await late(); v = (await a.errandOf(pool, p)).profession; [m] = await makers(v); await get(m, 10 + v, 2); assert.equal((await a.handIn(pool, p, 4, { kind: 10 + v })).code, 34)
  assert.equal(ok(await all(Array.from({ length: 5 }, () => a.handIn(pool, p, 101, { kind: 10 + v })))), 1); assert.equal(await lv(101), 1); assert.equal((await a.collect(pool, p, 101)).code, 34)
  await late(); v = (await a.errandOf(pool, p)).profession; [m] = await makers(v); await get(m, 10 + v, 2); await q('update collectible set level=20 where player_id=$1 and item=101', [p])
  assert.equal((await a.handIn(pool, p, 101, { kind: 10 + v })).code, 18); assert.equal((await a.handIn(pool, p, null, { kind: 10 + v })).code, 34); assert.ok((await a.handIn(pool, p, 102, { kind: 10 + v })).ok)
  // semua set penuh: hanya EXP, koleksi tidak berubah (CR-025)
  await late(); v = (await a.errandOf(pool, p)).profession; [m] = await makers(v); await get(m, 10 + v, 2); await q('insert into collectible select $1,i,20 from unnest($2::int[]) i on conflict(player_id,item) do update set level=20', [p, a.OLD])
  const col = () => q('select * from collectible where player_id=$1 order by item', [p]), xp = async () => (await q('select exp from player where id=$1', [p]))[0].exp, c1 = await col(), e1 = await xp()
  assert.equal((await a.handIn(pool, p, 102, { kind: 10 + v })).code, 18); assert.ok((await a.handIn(pool, p, null, { kind: 10 + v })).ok); assert.deepEqual(await col(), c1); assert.equal(await xp(), e1 + 100)
}
await done('titipan, bekal dan koleksi')
// 9a. dua celah waktu dari TASK-083: jeda yang belum tersimpan, dan permintaan yang terbit setelah waktu aksi
{
  const p = 59, wk = (await q("select start::text s from week limit 1"))[0].s, put = `insert into onee_quest(opened_at,due_at,reward_coins,action_id,week_start,goal_qty,quota)`
  const quest = async (from, to) => (await q(`${put} values(clock_timestamp()+$1::interval,clock_timestamp()+$2::interval,7,1,$3,50,5) returning id`, [from, to, wk]))[0].id
  const prog = async i => (await q('select progress n from onee_quest_player where quest_id=$1 and player_id=$2', [i, p]))[0]?.n ?? 0
  const beatAt = t => q('update heartbeat set seen_at=clock_timestamp()-$1::interval', [t]), tidy = () => q('update onee_quest set state=3,closed_action_id=1 where state=0')
  await tidy(); const mine = await quest('-3 hours', '-5 seconds'), other = await quest('-1 hour', '5 hours')
  await beatAt('1 second'); assert.equal((await a.choose(pool, p, mine)).code, 28)
  // sinyal terakhir 10 menit lalu, jeda belum tersimpan: tenggat dinilai pada sinyal itu
  await beatAt('10 minutes'); assert.ok((await a.choose(pool, p, mine)).ok); assert.ok((await a.craft(pool, p, null, 1)).ok); assert.deepEqual([await prog(mine), await prog(other)], [1, 0])
  // bot sedang menyimpan jeda: pekerjaan dan pilihan menunggu, lalu membaca jeda itu
  for (let i = 0; i < 20; i++) {
    await q('delete from pause'); await beatAt('10 minutes'); await q('update onee_quest set due_at=clock_timestamp()-interval \'5 seconds\' where id=$1', [mine])
    const c = await pool.connect(); await c.query('begin'); await c.query('select pg_advisory_xact_lock(2)')
    await c.query("insert into pause(from_at,until_at,feature,cause) select seen_at,clock_timestamp(),0,3 from heartbeat"); await c.query('update heartbeat set seen_at=clock_timestamp()')
    let free = false; const r = all([a.choose(pool, p, mine), a.craft(pool, p, null, 1)]).then(x => { assert.ok(free); return x })
    await new Promise(r => setTimeout(r, 30)); free = true; await c.query('commit'); c.release()
    assert.ok((await r).every(x => x.ok)); assert.deepEqual([await prog(mine), await prog(other)], [i + 2, 0])
  }
  await q('delete from pause'); await beatAt('0 seconds'); await tidy()
  // permintaan terbit di antara pengambilan waktu dan pembacaan daftar
  const base = await quest('-1 hour', '5 hours'), fresh = 900000
  const during = fn => ({ async connect() { const c = await pool.connect(); return { release: () => c.release(), async query(t, v) { if (typeof t === 'string' && t.startsWith(a.JOBS)) await fn(); return c.query(t, v) } } } })
  const publish = id => () => q(`insert into onee_quest(id,opened_at,due_at,reward_coins,action_id,week_start,goal_qty,quota) overriding system value values($1,clock_timestamp(),clock_timestamp()+interval '1 hour',7,1,$2,9,5)`, [id, wk])
  assert.ok((await a.craft(during(publish(fresh)), p, null, 1)).ok); assert.deepEqual([await prog(base), await prog(fresh)], [1, 0])
  assert.equal((await a.choose(during(publish(fresh + 1)), p, fresh + 1)).code, 28); assert.ok((await a.choose(pool, p, fresh + 1)).ok); await q('update player set quest_pick=null where id=$1', [p]); await tidy()
}
await done('waktu pilihan permintaan')
// 9b. CR-023: satu pekerjaan untuk satu permintaan, alat belum terpakai, nilai tengah dan label Toko
{
  const p = 60, wk = (await q("select start::text s from week limit 1"))[0].s
  const quest = async (hours, goal, kind = null, quota = 5) => (await q("insert into onee_quest(opened_at,due_at,reward_coins,action_id,week_start,goal_qty,quota,goal_kind) values(now(),now()+$1*interval '1 hour',7,1,$2,$3,$4,$5) returning id", [hours, wk, goal, quota, kind]))[0].id
  const prog = async (...ids) => Promise.all(ids.map(async i => (await q('select progress n from onee_quest_player where quest_id=$1 and player_id=$2', [i, p]))[0]?.n ?? 0))
  await q('update heartbeat set seen_at=clock_timestamp()')
  await q("update onee_quest set state=3,closed_action_id=1 where state=0")
  const late = await quest(9, 3), soon = await quest(2, 2), goods = await quest(1, 1, 1), gone = await quest(1, 9); await q("update onee_quest set opened_at=now()-interval '3 hours',due_at=now()-interval '1 second' where id=$1", [gone])
  const r = await all(Array.from({ length: 5 }, () => a.craft(pool, p, null, 1, 's:job1'))); assert.equal(ok(r), 1); assert.deepEqual(await prog(late, soon, goods, gone), [0, 1, 0, 0])
  assert.equal((await q("select ref from activity where player_id=$1 and command=2 and result=0 order by id desc limit 1", [p]))[0].ref, soon)
  // pilihan bertahan pada beberapa pekerjaan sampai diganti, terpenuhi atau ditutup. Setelah itu kembali ke urutan biasa (CR-025)
  const job = () => a.craft(pool, p, null, 1), pick = async () => (await q('select quest_pick n from player where id=$1', [p]))[0].n
  assert.ok((await a.choose(pool, p, late)).ok); await job(); for (const bad of [goods, gone, 0]) assert.equal((await a.choose(pool, p, bad)).code, 28)
  assert.equal(await pick(), late); assert.equal((await a.fulfil(pool, p, soon)).code, 11); await job(); assert.deepEqual(await prog(late, soon), [2, 1])
  const shut = await quest(8, 9); assert.ok((await a.choose(pool, p, shut)).ok); await job(); await job(); assert.deepEqual(await prog(late, soon, shut), [2, 1, 2])
  await q('update onee_quest set state=3,closed_action_id=1 where id=$1', [shut]); await job(); assert.deepEqual(await prog(late, soon, shut), [2, 2, 2])
  assert.equal((await a.choose(pool, p, soon)).code, 28); assert.ok((await a.choose(pool, p, late)).ok); await job(); const next = await quest(9, 9); await job(); assert.deepEqual(await prog(late, next), [3, 1])
  assert.ok((await a.fulfil(pool, p, late)).ok)
  const coins = async () => (await q('select coins c from player where id=$1', [p]))[0].c, c0 = await coins()
  assert.equal(ok(await all(Array.from({ length: 5 }, () => a.fulfil(pool, p, soon)))), 1); assert.equal(await coins(), c0 + 7); assert.equal((await a.fulfil(pool, p, gone)).code, 15)
  // satu tempat tersisa diperebutkan delapan pemain
  const last = await quest(5, 1, null, 1); for (let i = 61; i < 69; i++) { assert.ok((await a.choose(pool, i, last)).ok); await a.craft(pool, i, null, 1) }
  assert.equal(ok(await all(Array.from({ length: 8 }, (_, i) => a.fulfil(pool, 61 + i, last)))), 1)
  // alat terpakai ditolak tanpa efek, alat baru diterima
  const tool = await quest(5, 1, 4), { unit: old } = await a.forge(pool, p, 4); await q('update unit set locked=true where owner_id=$1 and id<>$2', [p, old]); await a.craft(pool, p, null, 1); await q('update unit set locked=false where owner_id=$1', [p])
  const { unit: fresh } = await a.forge(pool, p, 4); assert.equal((await q('select used from unit where id=$1', [old]))[0].used, true)
  assert.equal((await a.fulfil(pool, p, tool, { unit: old })).code, 11); assert.equal((await q('select filled from onee_quest where id=$1', [tool]))[0].filled, 0); assert.ok((await a.fulfil(pool, p, tool, { unit: fresh })).ok)
  // barang Toko: label bertahan setelah dipecah dan dijual dua kali, dan tidak diterima sebagai barang buatan pemain
  const shop = await a.act(pool, { player: p, command: 91 }, async x => { await x.lock(p); const l = (await x.q('insert into lot(action_id,made_at,qty,kind_id,source) values($1,$2,5,3,2) returning id', [x.id, x.at])).rows[0].id
    await x.addStack(p, l, 3, 5); x.move({ lot: l, to: p, qty: 5, reason: 1 }); return { l } }); assert.ok(shop.ok)
  const pot = await quest(5, 1, 3); assert.equal((await a.fulfil(pool, p, pot)).code, 11)
  const label = async o => (await q(`select shop from (${a.SHOP}) z where id=$1`, [o]))[0].shop
  const o1 = (await a.sell(pool, p, 3, 3, 30)).offer; assert.ok(await label(o1)); await a.work(pool, 70); assert.ok((await a.buy(pool, 70, o1)).ok)
  const o2 = (await a.sell(pool, 70, 3, 1, 12)).offer; assert.ok(await label(o2)); const o3 = (await a.sell(pool, p, 1, 1, 12)).offer; assert.ok(!(await label(o3))); await a.close(pool, o2, 2); await a.close(pool, o3, 2)
  // nilai tengah: dihitung ulang dengan pecahan bulat di JavaScript
  const ref = async (need, n = 20) => (await q(a.REF, [3, 2, 1, n, need]))[0], add = (i, g, n, via = 1) => q("insert into trade values(1000000000+$1::int,now()+$1::int*interval '1 second',$2,1,$3,$4,$5,3,2,1,$6)", [i, g, 1 + i % 4, 10 + i % 7, n, via])
  for (let i = 0; i < 20; i++) await add(i, 20, 1)
  await add(20, 200, 1); await add(21, 9999, 1, 3); let v = await ref(1); assert.deepEqual([v.n, v.price, v.sellers, v.buyers], [20, 20, 4, 7])
  await q('delete from trade where action_id>=1e9'); for (let i = 0; i < 20; i++) await add(i, 20, 3); assert.equal((await ref(3)).price, 20); assert.equal((await ref(1)).price, 7)
  for (let t = 0; t < 200; t++) { await q('delete from trade where action_id>=1e9'); const n = 2 + rnd(12), s = Array.from({ length: n }, () => [2 + rnd(90), rnd(9)]), need = rnd(9)
    await q(`insert into trade select 1000000000+i,now()+i*interval '1 second',g,1,1,2,n,3,2,1,1 from unnest($1::int[],$2::int[]) with ordinality z(g,n,i)`, [s.map(z => z[0]), s.map(z => z[1])])
    const o = s.sort((x, y) => x[0] * y[1] - y[0] * x[1]), [g1, q1] = o[(n + 1 >> 1) - 1], [g2, q2] = o[(n + 2 >> 1) - 1]; assert.equal((await ref(need)).price, Math.ceil((g1 * q2 + g2 * q1) * need / (2 * q1 * q2))) }
  await q('delete from trade where action_id>=1e9')
}
await done('aturan CR-023')
// 10. beban campuran 20 serentak, saldo dicatat pada waktu acak untuk diuji balik
{
  const snaps = [], t0 = Date.now(), lat = [], err = {}; let n = 0, stop = false
  const snap = (async () => { while (!stop) { await new Promise(r => setTimeout(r, 700)); const c = await pool.connect()
    await c.query('begin'); await c.query('select pg_advisory_xact_lock(1)')
    snaps.push({ t: (await c.query('select clock_timestamp()::text t')).rows[0].t, b: (await c.query('select id,coins,held from player order by id')).rows }); await c.query('commit'); c.release() } })()
  // Dashboard dibuka selama beban: saldo, ledger dan pekerjaan dibaca dalam satu snapshot. Uang awal + arus harus sama dengan uang akhir.
  let dash = 0, beda = 0; const from = (await q('select clock_timestamp() t'))[0].t
  const SUMS = ['select sum(coins+held) v from player', 'select sum(b.coins+b.held) v from player p,balance_at(p.id,$1) b', 'select coalesce(sum(coins_delta+held_delta),0) v from ledger where at>$1']
  const view = (async () => { while (!stop) { const c = await pool.connect()
    for (const iso of ['repeatable read read only', 'read committed']) {
      await c.query('begin isolation level ' + iso); const v = []
      for (const s of SUMS) { v.push(Number((await c.query(s, s.includes('$1') ? [from] : [])).rows[0].v)); await c.query('select pg_sleep(0.02)') }
      await c.query('commit'); if (iso[1] === 'e' && iso[2] === 'p') { assert.equal(v[1] + v[2], v[0]); dash++ } else if (v[1] + v[2] !== v[0]) beda++
    } c.release() } })()
  const one = async () => { while (Date.now() - t0 < Number(process.env.DETIK ?? 20) * 1000) {
    const p = rnd(N), k = Math.random(), b = performance.now()
    try {
      if (k < .3) await a.work(pool, p); else if (k < .5) await a.craft(pool, p, null, 1); else if (k < .6) await a.craft(pool, p, 1, 2)
      else if (k < .75) await a.sell(pool, p, rnd(2), 1 + rnd(3), 10 + rnd(60))
      else if (k < .93) { const [o] = await q('select id from offer where state=0 order by random() limit 1'); if (o) await (k < .9 ? a.buy(pool, p, o.id) : a.close(pool, o.id, 2)) }
      else if (k < .96) await a.ask(pool, p, rnd(2), rnd(3), 10 + rnd(60))
      else { const [r] = await q('select id from buy_request where state=0 order by random() limit 1'); if (r) await a.supply(pool, p, r.id) }
      lat.push(performance.now() - b); n++
    } catch (e) { err[e.code ?? e.message] = (err[e.code ?? e.message] ?? 0) + 1 }
  } }
  await all(Array.from({ length: 20 }, one)); stop = true; await snap; await view
  lat.sort((x, y) => x - y)
  for (const s of snaps) assert.deepEqual(await q('select p.id,b.coins,b.held from player p,balance_at(p.id,$1) b order by p.id', [s.t]), s.b)
  // Uang 10% teratas pada jam lampau dibanding salinan saat itu. Semua akun yang pernah bekerja masih aktif pada data ini.
  for (const s of snaps) { const act = new Set((await q('select distinct player_id p from activity where command in (1,2,3) and result=0 and received_at<=$1', [s.t])).map(r => r.p))
    const m = s.b.filter(r => act.has(r.id)).map(r => r.coins + r.held).sort((x, y) => y - x), [r] = await q(a.TOP, [s.t]), k = Math.ceil(m.length / 10)
    assert.deepEqual([r.active, r.top_n, Number(r.money), Number(r.top)], [m.length, k, m.reduce((x, y) => x + y, 0), m.slice(0, k).reduce((x, y) => x + y, 0)]) }
  console.log('dashboard: cocok', dash, 'kali dalam satu snapshot, selisih semu tanpa snapshot', beda, 'kali, 10% teratas', snaps.length, 'waktu')
  out['beban campuran'] = { aksi: n, perDetik: Math.round(n / (Date.now() - t0) * 1000), p95ms: +lat[Math.floor(lat.length * .95)].toFixed(1), galat: err, saldoDiujiBalik: snaps.length * N }
}
await done('beban campuran')
// 10b. anggota aktif mengikuti 7 hari permainan, dan jumlah akun teratas dibulatkan ke atas
for (const [n, k] of [[10, 1], [11, 2], [20, 2]]) {
  const t = '2026-06-10 15:00+07', day = '2026-06-04 00:00+07'; await q("delete from activity where received_at<'2026-07-01'")
  await q("insert into activity(received_at,player_id,channel,command,result,economy_version) select $1::timestamptz,i,2,1,0,1 from generate_series(1,$2::int) i", [day, n])
  await q("insert into activity(received_at,player_id,channel,command,result,economy_version) values($1::timestamptz-interval '1 microsecond',50,2,1,0,1),($1::timestamptz+interval '1 day',51,2,1,10,1),($2::timestamptz+interval '1 second',52,2,1,0,1)", [day, t])
  const [r] = await q(a.TOP, [t]); assert.deepEqual([r.active, r.top_n], [n, k])
}
await q("delete from activity where received_at<'2026-07-01'")
await done('akun aktif dan pembulatan')
// 11. hak akses
for (const [role, sql] of [['game_bot', 'update ledger set coins_delta=1'], ['game_admin', 'delete from ledger'], ['game_bot', 'delete from activity'], ['game_admin', 'delete from item_move'], ['game_site', 'select * from owner_pin'], ['game_bot', 'select * from owner_pin'],
  ['game_site', 'insert into correction(coins,origin_action_id,case_id,player_id) values(1,1,1,1)'], ['game_site', "insert into sanction(starts_at,action_id,player_id,kind) values(now(),1,1,1)"], ['game_site', 'update switch set closed=true'], ['game_site', 'update week set quest_reserved=0'], ['game_site', 'select * from suspicion'], ['game_site', 'select * from case_file']]) {
  const c = await pool.connect(); await c.query('set role ' + role); await assert.rejects(c.query(sql), /permission denied/, role + ' ' + sql); await c.query('reset role'); c.release()
}
for (const sql of ['update player set coins=-1 where id=1', "insert into ledger values(1,now(),5,0,5,0,1,99,77,1)", "insert into ledger values(1,now(),5,0,5,0,1,99,1,1)",
  "insert into lot(action_id,made_at,qty,kind_id,source) values(1,now(),1,4,3)", "insert into unit(action_id,made_at,kind_id,source) values(1,now(),1,3)"]) await assert.rejects(q(sql))
await done('hak akses dan constraint')
console.log(JSON.stringify(out['beban campuran'])); await pool.end()
