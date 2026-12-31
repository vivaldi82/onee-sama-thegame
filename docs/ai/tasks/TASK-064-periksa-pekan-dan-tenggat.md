# TASK-064: Periksa pembukaan pekan dan penundaan tenggat

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop
- Status: Open

## Fase dan batas
Fase aktif: Phase 5, penilaian Gate 4. RULEBOOK §3: sebelum Gate 4, jangan membuat paket baru atau menambah teknologi. Skrip di sini hanya alat uji di `drafts/`.

## Tujuan
Cari urutan kejadian yang membuat dua rancangan yang belum diuji memberi hasil salah. Satu contoh yang gagal lebih berguna daripada banyak putaran yang lulus. Hasilnya dipakai pada kartu Gate 4.

## Dokumen input
Baca hanya bagian ini. Jangan membaca seluruh arsitektur, GDD atau log HANDOFF.
- `docs/14-adr/ADR-010-transaksi-dan-kunci.md` §Decision
- `docs/14-adr/ADR-011-waktu-basis-data.md` §Decision
- `docs/04-architecture/OS-ARC-001_Architecture-Document.md` §9, "Layanan terputus dan maintenance"
- `docs/15-change-requests/CR-017-layanan-terputus-dan-bantuan-saat-maintenance.md` §Teks usulan
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md`: FR-020, FR-059 dan FR-150
- `drafts/uji-transaksi/lab.mjs` dan `proses.mjs`, untuk dipakai ulang tanpa diubah

## Yang diperiksa
Terapkan bunyi ADR apa adanya. Bila satu hal tidak ditentukan ADR, uji setiap tafsir yang masuk akal dan sebutkan mana yang aman.

**A. Pembukaan pekan**
1. Aksi pekan lama masih memegang gerbang bersama saat aksi pertama pekan baru datang. Saldo pembuka harus memuat hasil aksi lama itu.
2. Aksi diterima Minggu 23.59.59, tetapi baru mendapat gerbang setelah pekan dibuka. Apa yang terjadi pada tarif, energi dan saldo pembuka?
3. Beberapa aksi dan pekerja membuka pekan yang sama bersamaan. Harus ada satu pembuka tanpa deadlock.
4. Satu aksi lama menahan gerbang lebih lama dari `lock_timeout` 2 detik. Apa yang diterima pembuka dan pemain lain yang mengantre?

**B. Penundaan tenggat**
5. Tenggat tepat sebelum, pada dan sesudah sinyal terakhir, lalu bot mati lebih dari batas sinyal.
6. Situs membeli paket tepat di sekitar batas 60 detik, sementara bot menyimpan sinyal pemulihan. Uji kedua urutan, termasuk sinyal yang transaksinya sudah dimulai tetapi belum commit.
7. Tombol maintenance menunggu gerbang ketika pekerja menyelesaikan tenggat. Rentang penghentian tidak boleh menghidupkan lagi tenggat yang sudah diselesaikan.

Waktu boleh diperkecil, misalnya batas 60 detik menjadi 600 ms. Atur urutan dengan titik tahan, bukan banyak putaran acak. Paling banyak 20 putaran per skenario.

## Batasan
- PostgreSQL 16 lokal dan `pg` yang sudah terpasang untuk TASK-057. Jangan memasang apa pun.
- Jangan mengubah ADR, CR, OS-ARC-001, HANDOFF atau berkas `drafts/uji-transaksi/`. Claude memperbarui HANDOFF.
- Jangan menguji ulang 14 skenario TASK-057, beban, atau listrik putus.
- Berhenti bila pemakaian Codex mendekati 95%. Tulis bagian yang sudah selesai.

## Output yang diharapkan
- `drafts/uji-pekan-tenggat/uji.mjs`: satu skrip yang menjalankan ketujuh skenario
- Bagian Hasil di berkas ini, paling banyak 40 baris

## Kriteria selesai
- [ ] Ketujuh butir memiliki hasil: lulus, gagal beserta urutan kejadiannya, atau tidak ditentukan ADR
- [ ] Setiap kegagalan disertai usulan perubahan ADR paling kecil, dan usulan itu diuji pada skenario yang sama
- [ ] Kontainer dan volume uji sudah dibersihkan

---

## Hasil (diisi pelaksana)
- Ringkasan:
- Tabel hasil per skenario:
- Usulan kalimat ADR:
- Asumsi:
- Hal yang belum selesai / risiko:
