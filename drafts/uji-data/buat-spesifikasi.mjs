// Menulis bagian tabel OS-DB-001 dan lampiran cakupan OS-DB-004 dari skema.sql, lalu memeriksa rujukannya ke SRS.
// node buat-spesifikasi.mjs  (tanpa argumen hanya memeriksa, --tulis memperbarui dokumen)
import { readFileSync, writeFileSync } from 'node:fs'
const root = new URL('../../', import.meta.url), read = p => readFileSync(new URL(p, root), 'utf8')
const sql = read('drafts/uji-data/skema.sql'), srs = read('docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md')
const mvp = new Set([...srs.matchAll(/^#{3,4} ((?:FR|SEC)-\d+)[^\n]*\n([\s\S]*?)(?=^#)/gm)].filter(m => /Rilis: MVP/.test(m[2])).map(m => m[1]))
const all = new Set(srs.match(/(?:FR|SEC|NFR)-\d{3}/g))
let out = '', head = ''; const map = {}, names = []
for (const block of sql.split(/^--(?=[#@] )/m).slice(1)) {
  if (block[0] === '#') { head = block.slice(2).split('\n')[0]; if (['Fungsi', 'Hak akses'].includes(head)) break; out += `\n### ${head}\n`; continue }
  const [title, about, refs] = block.slice(2).split('\n')[0].split(' | '), name = title.trim(); names.push(name)
  for (const r of refs.split(', ')) { if (/^(FR|SEC|NFR)-/.test(r) && !all.has(r)) throw Error(`${name}: ${r} tidak ada di SRS`); if (/^(FR|SEC)-/.test(r) && !mvp.has(r)) throw Error(`${name}: ${r} bukan rilis pertama`); (map[r] ??= []).push(name) }
  out += `\n#### ${name}\n\n${about}\n\nDasar: ${refs}\n\n| Kolom | Tipe | Kosong | Bawaan | Isi |\n|---|---|---|---|---|\n`
  const body = block.slice(block.indexOf('(\n') + 2, block.search(/^\)/m)), rules = []
  for (const l of body.split('\n').filter(Boolean)) {
    const m = l.match(/^  ([a-z_0-9]+) ((?:bigint|integer|smallint|text|boolean|bytea|uuid|jsonb|date|timestamptz)(?:\[\])?)(.*?),? -- (.*)$/)
    if (!m || ['foreign', 'primary', 'unique', 'check'].includes(m[1])) { if (/ -- /.test(l)) throw Error('kolom tak terbaca: ' + l); rules.push(l.trim().replace(/,$/, '')); continue }
    const [, col, type, rest, note] = m, pk = /primary key/.test(rest), def = rest.match(/default ('[^']*'|[^ ]+)/)?.[1] ?? (/identity/.test(rest) ? 'identity' : /generated/.test(rest) ? 'dihitung' : '')
    const extra = [pk && 'kunci utama', /references (\w+)/.test(rest) && '→ ' + rest.match(/references (\w+)/)[1], / unique/.test(rest) && 'unik'].filter(Boolean).join(', ')
    const chk = rest.match(/check \((.*)\)/)?.[1]
    out += `| \`${col}\` | ${type} | ${pk || /not null/.test(rest) ? 'Tidak' : 'Ya'} | ${def ? '`' + def + '`' : ''} | ${note}${extra ? ` (${extra})` : ''}${chk ? `. CHECK \`${chk}\`` : ''} |\n`
  }
  const idx = [...block.matchAll(/^(create (?:unique )?index[^;]*|alter table [^;]*add foreign key[^;]*);/gm)].map(m => m[1])
  if (rules.length || idx.length) out += '\n' + [...rules, ...idx].map(r => `- \`${r.replaceAll('`', '')}\``).join('\n') + '\n'
}
const NONE = { 'FR-022': 'Aturan tampilan. Kosmetik tidak dibaca saat menghitung hasil', 'FR-042': 'Diperiksa dari riwayat produksi dan stok, tanpa data baru', 'FR-052': 'Aturan level dan stok', 'FR-061': 'Aturan aksi tanpa energi', 'FR-062': 'Diselesaikan kunci baris player',
  'FR-072': 'Kurva berada di konfigurasi', 'FR-073': 'Batas berada di konfigurasi', 'FR-074': 'Aturan hitungan pada aksi',
  'SEC-003': 'Aturan izin di game-core. Hak peran basis data ada di OS-DB-001 §7', 'SEC-008': 'Diselesaikan urutan kunci OS-DB-002', 'SEC-010': 'Penempatan jaringan menurut ADR-016' }
const missing = [...mvp].filter(r => !map[r] && !NONE[r]); if (missing.length) throw Error('tanpa tabel dan tanpa alasan: ' + missing.map(r => r + ' ' + srs.match(new RegExp('^#{3,4} ' + r + '([^\\n]*)', 'm'))[1]).join('; '))
const cover = '| Kebutuhan | Tabel atau alasan |\n|---|---|\n' + [...mvp].sort().map(r => `| ${r} | ${map[r]?.map(t => '`' + t + '`').join(', ') ?? NONE[r]} |`).join('\n') + '\n'
console.log(`${names.length} tabel, ${mvp.size} FR dan SEC rilis pertama, ${[...mvp].filter(r => map[r]).length} memakai tabel, ${[...mvp].filter(r => !map[r]).length} tanpa tabel dengan alasan`)
if (process.argv.includes('--tulis')) for (const [f, mark, text] of [['docs/05-database/OS-DB-001_Database-Specification.md', 'TABEL', out], ['docs/05-database/OS-DB-004_Schema-Gap-Analysis.md', 'CAKUPAN', cover]]) {
  const t = read(f), a = `<!-- ${mark} -->`, b = `<!-- /${mark} -->`; if (!t.includes(a)) throw Error(f)
  writeFileSync(new URL(f, root), t.slice(0, t.indexOf(a) + a.length) + '\n' + text + '\n' + t.slice(t.indexOf(b)))
}
