import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { cpus } from 'node:os'
import * as z from 'node:zlib'

const seed = 20261230
const players = 100
const actions = ['profile', 'inventory', 'work', 'produksi', 'trade.ajukan', 'trade.selesai',
  'trade.tolak', 'lelang.tawar', 'login', 'profil.situs', 'pasar.situs', 'staf.riwayat', 'logout']
const commands = actions.slice(0, 8)
const sources = ['bot', 'situs']
const results = ['berhasil', 'gagal', 'ditolak']
const reasons = ['', 'energi_kurang', 'bahan_kurang', 'mitra_menolak', 'harga_terlampaui', 'akses_ditolak']

function sample(rate, stress) {
  let state = seed + rate + Number(stress)
  function draw(limit) {
    state ^= state << 13
    state ^= state >>> 17
    state ^= state << 5
    return Math.floor((state >>> 0) * limit / 2 ** 32)
  }
  const id = () => String(1000000000000000000n + (BigInt(draw(2 ** 28)) << 32n) + BigInt(draw(2 ** 32)))
  const users = Array.from({ length: players }, id).sort()
  const servers = Array.from({ length: stress ? 100 : 5 }, id)
  assert.equal(new Set([...users, ...servers]).size, users.length + servers.length)
  const events = []
  for (const actor of users) {
    const home = servers[draw(servers.length)]
    const login = 1 + draw(Math.floor(rate * 0.6))
    const logout = login + 2 + draw(Math.floor(rate / 5))
    const start = draw(16 * 3600000)
    const times = Array.from({ length: rate }, () => stress ? draw(86400000)
      : start + draw(4) * 7200000 + draw(1800000)).sort((a, b) => a - b)
    times.forEach((t, i) => {
      const web = i >= login && i <= logout
      const server = stress || draw(100) < 5 ? servers[draw(servers.length)] : home
      const action = i === login ? 'login' : i === logout ? 'logout' : web
        ? actor === users[0] && i === login + 1 ? 'staf.riwayat' : actions[9 + draw(2)] : ''
      events.push({ time: Date.UTC(2026, 11, 30) + t, actor, server, source: sources[+web], action })
    })
  }
  events.sort((a, b) => a.time - b.time)
  const balances = new Map()
  const pending = new Map(users.map(u => [u, []]))
  let serial = 700000000000000000n
  const transactions = new Set()
  const rows = events.map(e => {
    const { actor } = e
    const other = () => users[(users.indexOf(actor) + 1 + draw(players - 1)) % players]
    const amount = () => 1 + draw(stress ? 10000 : 12)
    const price = () => 1 + draw(stress ? 10000000 : 5000)
    const item = () => 2 + draw(stress ? 5000 : 60)
    const offer = !e.action && pending.get(actor).shift()
    const tx = offer ? offer.tx : stress ? id() : String(serial += BigInt(1 + draw(4)))
    if (!offer) {
      assert(!transactions.has(tx))
      transactions.add(tx)
    }
    const row = { ...e, target: '0', tx, result: 'berhasil', reason: '', note: '',
      item: 0, quantity: 0, price: 0, changes: [] }
    function change(side, asset, delta) {
      const key = (side ? row.target : actor) + '/' + asset
      const initial = asset === 0 ? 1000000000 : 1000000
      const end = (balances.get(key) ?? initial + draw(stress ? initial : 10000)) + delta
      assert(end >= 0 && end < 2 ** 32)
      balances.set(key, end)
      row.changes.push({ side, asset, delta, end })
    }
    function reject(reason, result = 'gagal') {
      row.result = result
      row.reason = reason
      if (stress && result === 'ditolak') {
        row.note = Array.from({ length: 16 + draw(65) }, () => String.fromCharCode(32 + draw(95))).join('')
      }
    }
    if (offer) {
      Object.assign(row, offer)
      if (draw(100) < 35) {
        row.action = 'trade.tolak'
        reject('mitra_menolak', 'ditolak')
      } else {
        row.action = 'trade.selesai'
        change(0, 0, -row.price)
        change(0, row.item, row.quantity)
        change(1, 0, row.price)
        change(1, row.item, -row.quantity)
      }
    } else if (!row.action) {
      const p = draw(100)
      row.action = p < 25 ? 'profile' : p < 40 ? 'inventory' : p < 64 ? 'work'
        : p < 82 ? 'produksi' : p < 92 ? 'trade.ajukan' : 'lelang.tawar'
      if (p >= 40) Object.assign(row, { item: item(), quantity: amount() })
      if (row.action === 'work') {
        if (draw(10) === 0) reject('energi_kurang')
        else {
          change(0, 1, -amount())
          change(0, row.item, row.quantity)
        }
      } else if (row.action === 'produksi') {
        if (draw(10) === 0) reject('bahan_kurang')
        else {
          change(0, item() + 5000, -amount())
          change(0, row.item, row.quantity)
        }
      } else if (p >= 82) {
        row.target = other()
        row.price = price()
        if (row.action === 'trade.ajukan') {
          const { item, quantity, price } = row
          pending.get(row.target).push({ target: actor, tx, item, quantity, price })
        } else if (draw(4) === 0) reject('harga_terlampaui', 'ditolak')
        else {
          change(0, 0, -row.price)
          change(0, 11000, row.price)
        }
      }
    } else if (row.action === 'staf.riwayat') row.target = other()
    else if (row.action === 'pasar.situs' && draw(20) === 0) reject('akses_ditolak', 'ditolak')
    return row
  })
  assert.deepEqual(new Set(rows.map(r => r.action)), new Set(actions))
  return rows.sort((a, b) => a.actor.localeCompare(b.actor))
}

function coded(r) {
  return [r.time, r.actor, r.server, r.target, r.tx, sources.indexOf(r.source), actions.indexOf(r.action),
    results.indexOf(r.result), reasons.indexOf(r.reason), r.item, r.quantity, r.price, r.changes.length,
    ...r.changes.flatMap(c => [c.side, c.asset, c.delta, c.end]), r.note]
}

function original([time, actor, server, target, tx, source, action, result, reason, item, quantity, price, n, ...tail]) {
  const changes = []
  for (let i = 0; i < n * 4; i += 4) {
    changes.push({ side: tail[i], asset: tail[i+1], delta: tail[i+2], end: tail[i+3] })
  }
  return { time, actor, server, source: sources[source], action: actions[action], target, tx,
    result: results[result], reason: reasons[reason], note: tail[n*4], item, quantity, price, changes }
}

// Jenis tetap hanya berlaku untuk rentang data tiruan ini. ID tetap utuh hingga 64 bit.
const fields = ['time', 'id', 'id', 'id', 'tx', 'byte', 'byte', 'byte', 'byte', 'short', 'short', 'uint', 'byte']
const mutation = ['byte', 'short', 'int', 'uint']
function writer(n) {
  const b = Buffer.allocUnsafe(4 + n * 200)
  let pos = b.writeUInt32LE(n)
  function put(kind, x) {
    switch (kind) {
      case 'byte': pos = b.writeUInt8(x, pos); break
      case 'short': pos = b.writeUInt16LE(x, pos); break
      case 'uint': pos = b.writeUInt32LE(x, pos); break
      case 'int': pos = b.writeInt32LE(x, pos); break
      case 'text': pos = b.writeUInt8(Buffer.byteLength(x), pos); pos += b.write(x, pos); break
      default: pos = b.writeBigUInt64LE(BigInt(x), pos)
    }
  }
  function variable(x) {
    while (x >= 128) {
      put('byte', 128 + x % 128)
      x = Math.floor(x / 128)
    }
    put('byte', x)
  }
  return { put, variable, finish: () => b.subarray(0, pos) }
}

function reader(b) {
  let pos = 4
  function get(kind) {
    switch (kind) {
      case 'byte': return b.readUInt8(pos++)
      case 'short': pos += 2; return b.readUInt16LE(pos - 2)
      case 'uint': pos += 4; return b.readUInt32LE(pos - 4)
      case 'int': pos += 4; return b.readInt32LE(pos - 4)
      case 'text': {
        const size = b.readUInt8(pos++)
        pos += size
        return b.toString('utf8', pos - size, pos)
      }
      case 'time': pos += 8; return Number(b.readBigUInt64LE(pos - 8))
      default: pos += 8; return String(b.readBigUInt64LE(pos - 8))
    }
  }
  function variable() {
    let x = 0, factor = 1, c
    do {
      c = get('byte')
      x += (c & 127) * factor
      factor *= 128
    } while (c >= 128)
    return x
  }
  return { n: b.readUInt32LE(), get, variable, finish: () => assert.equal(pos, b.length) }
}

const binary = {
  encode(rows) {
    const w = writer(rows.length)
    for (const r of rows) {
      const a = coded(r)
      for (let i = 0; i < a.length - 1; i++) w.put(fields[i] ?? mutation[(i - fields.length) % 4], a[i])
      w.put('text', r.note)
    }
    return w.finish()
  },
  decode(b) {
    const r = reader(b)
    const rows = Array.from({ length: r.n }, () => {
      const a = fields.map(r.get)
      for (let i = 0; i < a[12]; i++) a.push(...mutation.map(r.get))
      return original([...a, r.get('text')])
    })
    r.finish()
    return rows
  }
}

// Selisih besar memakai penanda nol dan nilai penuh agar ID acak tetap eksak.
const columns = {
  encode(rows) {
    const w = writer(rows.length)
    const data = rows.map(coded)
    fields.forEach((kind, i) => {
      let last = 0n
      for (const a of data) {
        if (kind === 'time' || kind === 'tx') {
          const value = BigInt(a[i])
          const d = Number(value - last)
          last = value
          if (Math.abs(d) < 2 ** 31) w.variable(d < 0 ? -2*d : 2*d+1)
          else { w.variable(0); w.put(kind, value) }
        } else w.put(kind, a[i])
      }
    })
    mutation.forEach((kind, j) => {
      for (const a of data) for (let i = 13+j; i < a.length-1; i += 4) w.put(kind, a[i])
    })
    for (const row of rows) w.put('text', row.note)
    return w.finish()
  },
  decode(b) {
    const r = reader(b)
    const data = Array.from({ length: r.n }, () => [])
    fields.forEach(kind => {
      let last = 0n
      for (const a of data) {
        if (kind === 'time' || kind === 'tx') {
          const v = r.variable()
          last = v === 0 ? BigInt(r.get(kind)) : last + BigInt(v % 2 ? (v-1)/2 : -v/2)
          a.push(kind === 'time' ? Number(last) : String(last))
        } else a.push(r.get(kind))
      }
    })
    mutation.forEach((kind, j) => {
      for (const a of data) for (let i = 0; i < a[12]; i++) a[13+4*i+j] = r.get(kind)
    })
    const rows = data.map(a => original([...a, r.get('text')]))
    r.finish()
    return rows
  }
}

const layouts = {
  JSON: { encode: rows => Buffer.from(JSON.stringify(rows)), decode: b => JSON.parse(b.toString()) },
  baris: {
    encode: rows => Buffer.from(rows.map(r => JSON.stringify(coded(r))).join('\n')),
    decode: b => b.toString().split('\n').map(s => original(JSON.parse(s)))
  },
  biner: binary,
  kolom: columns
}
const brotli = level => [b => z.brotliCompressSync(b, { params: { [z.constants.BROTLI_PARAM_QUALITY]: level } }),
  z.brotliDecompressSync]
const zstd = level => [b => z.zstdCompressSync(b, { params: { [z.constants.ZSTD_c_compressionLevel]: level } }),
  z.zstdDecompressSync]
const codecs = {
  polos: [b => b, b => b],
  gzip9: [b => z.gzipSync(b, { level: 9 }), z.gunzipSync],
  br6: brotli(6), zstd9: zstd(9), br11: brotli(11), zstd19: zstd(19)
}

function pack(rows, format, codec) {
  const body = codecs[codec][0](layouts[format].encode(rows))
  const header = Buffer.alloc(12)
  header.writeBigUInt64LE(BigInt(rows[0].actor))
  header.writeUInt32LE(body.length, 8)
  return Buffer.concat([header, body])
}
function unpack(block, format, codec) {
  assert.equal(block.readUInt32LE(8), block.length - 12)
  const rows = layouts[format].decode(codecs[codec][1](block.subarray(12)))
  assert.equal(String(block.readBigUInt64LE()), rows[0].actor)
  return rows
}

function counters(rows) {
  const byActor = new Map()
  for (const r of rows) {
    if (!byActor.has(r.actor)) byActor.set(r.actor, commands.map(() => 0n))
    if (r.source === 'bot') byActor.get(r.actor)[commands.indexOf(r.action)]++
  }
  const buf = Buffer.alloc(byActor.size * (commands.length + 1) * 8)
  let pos = 0
  for (const [actor, counts] of byActor) {
    pos = buf.writeBigUInt64LE(BigInt(actor), pos)
    for (const n of counts) pos = buf.writeBigUInt64LE(n, pos)
  }
  const check = new Map()
  pos = 0
  const read = () => { pos += 8; return buf.readBigUInt64LE(pos - 8) }
  while (pos < buf.length) check.set(String(read()), commands.map(read))
  assert.deepEqual(check, byActor)
  assert.equal([...check.values()].flat().reduce((a,b) => a+b), BigInt(rows.filter(r => r.source === 'bot').length))
  return buf.length
}

const sizes = []
const rates = [50, 200, 500]
const groups = [1, 10, 100]
const hash = createHash('sha256')
console.log(process.version, cpus()[0].model, 'benih', seed)
for (const stress of [false, true]) for (const rate of rates) {
  const label = stress ? 'acak' : 'utama'
  const rows = sample(rate, stress)
  const count = counters(rows)
  hash.update(JSON.stringify([label, rate, count, rows]))
  console.log(label, rate, 'aksi/pemain, penghitung B/pemain', count / players,
    'situs', rows.filter(r => r.source === 'situs').length,
    'mutasi', rows.reduce((n,r) => n + r.changes.length, 0),
    'ditolak', rows.filter(r => r.result === 'ditolak').length)
  for (const group of groups) for (const format of Object.keys(layouts)) {
    const totals = {}
    for (const codec of Object.keys(codecs)) {
      if (format !== 'kolom' && ['br11', 'zstd19'].includes(codec)) continue
      let bytes = 0
      for (let i = 0; i < rows.length; i += rate * group) {
        const part = rows.slice(i, i + rate * group)
        const block = pack(part, format, codec)
        assert.deepEqual(unpack(block, format, codec), part)
        bytes += block.length
      }
      sizes.push({ label, rate, group, format, codec, bytes })
      totals[codec] = (bytes / rows.length).toFixed(4)
    }
    console.log('B/aksi', group, format, JSON.stringify(totals))
  }
}
console.log('LULUS', sizes.length, 'kombinasi. SHA-256 data, penghitung (ukuran) dan ukuran log',
  hash.update(JSON.stringify(sizes)).digest('hex'))
for (const label of ['utama','acak']) for (const rate of rates) {
  const list = sizes.filter(s => s.label === label && s.rate === rate)
  const best = list.reduce((a,b) => a.bytes < b.bytes ? a : b)
  console.log('minimum', label, rate, best.group, best.format, best.codec, best.bytes / (players * rate))
  for (const s of list.filter(s => s.format === 'kolom' && s.codec !== 'polos')) {
    const annual = [100, 1000, 10000].map(n => (s.bytes * 365 * n / players / 1e9).toFixed(3))
    console.log('proyeksi', label, rate, s.group, s.codec, s.bytes, 'B/hari total,',
      s.bytes * 30 / players, 'B/30 hari/pemain, GB/tahun', ...annual)
  }
}

function medianMs(operation, check) {
  const samples = []
  for (let i = 0; i < 9; i++) {
    const start = performance.now()
    const value = operation()
    const elapsed = performance.now() - start
    check(value)
    if (i >= 2) samples.push(elapsed)
  }
  return samples.sort((a,b) => a-b)[3]
}

const rate = 200
const rows = sample(rate, false)
const actor = rows[57 * rate].actor
const history = rows.filter(r => r.actor === actor)
assert.equal(history.length, rate)
for (const [format, codec, group] of [
  ['JSON', 'polos', 10], ...groups.map(g => ['kolom', 'br11', g]),
  ...groups.map(g => ['kolom', 'br6', g]), ['kolom', 'zstd9', 10]
]) {
  const n = rate * group
  const blocks = []
  for (let i = 0; i < rows.length; i += n) blocks.push(pack(rows.slice(i,i+n), format, codec))
  const start = Math.floor(57 / group) * n
  const part = rows.slice(start, start+n)
  const write = medianMs(() => pack(part, format, codec),
    b => assert.deepEqual(unpack(b, format, codec), part))
  const read = medianMs(() => {
    const id = BigInt(actor)
    const block = blocks.findLast(b => b.readBigUInt64LE() <= id)
    return unpack(block, format, codec).filter(r => r.actor === actor)
  }, records => assert.deepEqual(records, history))
  console.log('ms', format, codec, group, 'baca', read.toFixed(3), 'tulis/blok', write.toFixed(3),
    'tulis/1000 aksi', (write * 1000 / n).toFixed(3))
}
