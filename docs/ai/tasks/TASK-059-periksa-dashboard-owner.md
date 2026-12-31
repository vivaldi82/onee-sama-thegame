# TASK-059: Memeriksa rumus dan data dashboard Owner

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Open

## Fase dan batas
Fase aktif: Phase 5. Rancangan dashboard adalah eksplorasi Phase 10. Jangan menetapkan angka ekonomi, tabel basis data atau nama permission. Jangan menulis kode produk.

## Tujuan
Pastikan setiap angka pada dashboard Owner dapat dihitung dari data yang direncanakan, rumusnya sesuai SRS dan GDD, dan artinya tidak menyesatkan PO. Claude merancangnya, sehingga pemeriksaan dilakukan model lain (RULEBOOK §8).

## Dokumen input (baca, jangan diringkas ulang)
Jalankan setelah TASK-057 dan TASK-058. Bekerja dari cabang `claude/phase10-dashboard-owner`, lalu kirim hasil ke cabang `claude/task-059-periksa-dashboard`.
- `docs/09-ux/OS-UX-005_Owner-Dashboard.md`, seluruhnya
- `drafts/dashboard-owner/ringkasan.dc.html`: angka contoh dan kalimatnya. Klik kartu, tombol Lihat dan tab Ekonomi untuk melihat semua kalimat, karena penjelasannya tertutup sampai diklik. Berkas ini bukan kode produk
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md`: FR-020, FR-021, FR-059, FR-085, FR-143, FR-149 dan SEC-005
- `docs/02-gdd/OS-GDD-003_Source-Sink-Inventory.md`, Bab 02 dan aturan yang dirujuk
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md`: OQ-019, OQ-022, OQ-040, OQ-082, OQ-109, OQ-117, OQ-122 dan OQ-123
- Dari cabang `claude/phase5-arsitektur`, baca lewat `git show`: `docs/04-architecture/OS-ARC-001_Architecture-Document.md` §12 dan `docs/15-change-requests/CR-016-aplikasi-owner-terpisah.md`

## Batasan
- Jangan mengubah OS-UX-005, sketsa, HANDOFF atau register. Tulis usulan di Hasil.
- Jangan menambah angka baru. Hal yang tidak ada di dokumen ditulis sebagai OPEN QUESTION.
- Jangan melakukan push ke `main`.

## Output yang diharapkan
Bagian Hasil pada berkas ini, berisi:
1. Tabel untuk setiap angka di OS-UX-005 §2 dan §3: rumus benar atau salah, data yang diperlukan, tersedia atau tidak di rancangan OS-ARC-001 §12, dan perbaikan.
2. Skrip Node.js tanpa dependensi di `drafts/dashboard-owner/periksa.mjs` dengan ledger tiruan kecil. Skrip menghitung semua angka, membuktikan persamaan uang di §2, serta menguji pindah profesi, akun beku, uang tersisih, koreksi, pembanding nol, profesi tanpa pemain dan batas pukul 00.00 WIB.
3. Perbandingan dua cara periode: berhenti pada jam yang sama, dan 7 hari penuh terhadap hari yang belum selesai. Laporkan selisihnya pada data tetap.
4. Perbandingan dua rumus barang laku saat stok lama ikut terjual, beserta rumus yang disarankan.
5. Kalimat arti, dampak atau saran pada sketsa yang salah atau menuduh penyebab. Cocokkan juga jumlah pada angka contoh.
6. Teks entri HANDOFF.

## Kriteria selesai
- [ ] Setiap baris §2 dan §3 diperiksa dan jumlahnya disebut
- [ ] Skrip dijalankan dan keluarannya dicatat
- [ ] Setiap temuan menunjuk baris dokumen dan sumber pembanding
- [ ] Data yang belum tersedia disebut agar rancangan Phase 5 atau 6 dapat disesuaikan

---

## Hasil (diisi pelaksana)
- Ringkasan:
- Berkas berubah:
- OPEN QUESTION:
- Asumsi:
- Hal yang belum selesai / risiko:
