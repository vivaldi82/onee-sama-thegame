# TASK-046: Selaraskan SRS dan RTM dengan CR-009 dan keputusan 30 Desember

- Dibuat oleh: Claude
- Tanggal: 2026-12-30
- Dikerjakan oleh: Codex (GPT-6.3-Astra), setelah TASK-045 ditinjau Claude
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Open

## Instruksi PO (2026-12-30 23:50 s.d. 23:53)
"sisanya saya setuju dan bisa dilanjut". "Ok saya setuju silahkan dilanjut" (persetujuan CR-009).

## Fase dan batas
Fase aktif: Phase 3. Jangan menambah fitur, menetapkan angka baru, menentukan lingkup MVP, menyebut solusi teknis atau menulis kode.

## Tujuan
SRS, RTM dan OS-SRS-002 sesuai dengan GDD 1.5 dan semua keputusan PO sampai 2026-12-30 23:53.

## Dokumen input
- `docs/15-change-requests/CR-009-keputusan-srs-kedua.md`
- Teks lengkap aturan yang disebut CR-009 di `docs/02-gdd/`, termasuk GAME-580 di `15-trading.md`
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md` baris OQ-077, OQ-088 s.d. OQ-096 dan OQ-099 s.d. OQ-113
- `docs/03-requirements/` ketiga dokumennya

## Batasan
- Ubah hanya FR, SEC dan use case yang terkait keputusan itu. Hapus tanda OQ yang sudah terjawab.
- Turunkan GAME-580 ke FR baru mulai FR-153 atau ke FR jual beli langsung yang ada. Uji harga tepat pada batas, satu satuan di bawahnya, barang tanpa bahan, alat bekas, harga acuan yang belum cukup penjualannya, perubahan harga acuan setelah usulan dibuat, dan hadiah ulang tahun.
- OQ-077: tambahkan ambang log ke §5 sebagai NFR baru, yaitu rata-rata paling banyak 40 byte per aksi setelah dikompres tanpa catatan yang hilang. Ukuran bot dan situs belum diputuskan.
- OQ-109 s.d. OQ-113 tidak ada di GDD. Terapkan langsung pada FR admin dan FR penolakan.
- Aturan yang masih kurang ditulis sebagai OPEN QUESTION di Hasil.
- Jangan mengubah GDD, Rule Index, Loop, CR atau register. Jangan menjalankan Git atau simulasi. Jangan menyentuh `drafts/` dan brief TASK-007 s.d. TASK-020. Jangan membagi tugas ini lagi.

## Output yang diharapkan
- SRS dan RTM naik satu tingkat dari versi hasil TASK-045, OS-SRS-002 bila terkait.
- Bagian Hasil: daftar FR, NFR, SEC dan use case yang berubah per OQ, serta OPEN QUESTION.

## Kriteria selesai
- [ ] Setiap OQ di atas memiliki kriteria yang mengujinya.
- [ ] 544 ID lengkap dan unik di RTM, dan relasi sumber dengan FR cocok dua arah.
- [ ] FR yang tidak terkait tetap identik.
- [ ] HANDOFF diperbarui.

---

## Hasil

(diisi pelaksana)
