# TASK-024: Simulasi ekonomi, permintaan L3 dan produksi berlebih

- Dibuat oleh: Claude
- Tanggal: 2026-12-28
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting (ringkasan), antislop-code (skrip)
- Status: Done

## Instruksi PO
Sama dengan TASK-022 (PO, 2026-12-27 15:04 UTC): teruskan sampai hasil yang diinginkan, keputusan akhir di tangan PO. TASK-023 gagal terutama karena barang L3: di pasar 50 pemain hanya 114 dari 3325 unit laku, dan semua 250 kelompok L3 kalah dari upah. Tugas ini menyerang penyebab itu.

## Fase dan batas
Phase 2, eksplorasi. Semua batasan TASK-021 sampai TASK-023 berlaku: hanya worktree ini, GDD, loop, register dan RULEBOOK tidak diubah, tanpa commit, push, dependensi baru atau render. Ambang `ASUMSI.sehatSebelumUji` tidak diubah.

## Dokumen input
- Hasil di `docs/ai/tasks/TASK-023-simulasi-ekonomi-struktur.md`, `drafts/simulasi-ekonomi/struktur/`
- `docs/02-gdd/` untuk semua pemakaian barang L3 dan produk spesialti yang sudah diatur (perlengkapan, buff, housing, quest, event, boss, Mahakarya)

## Langkah
1. Daftar semua pemakaian L3 dan spesialti di GDD dengan ID aturan. Tandai yang belum ada di model, lalu tambahkan.
2. Periksa mengapa pemain membuat 3325 unit bila hanya 114 laku. Uji produksi yang mengikuti pesanan, stok sendiri dan penjualan terakhir. Pemain yang tidak bisa menjual L3 seharusnya beralih ke tahap lebih rendah atau `work`.
3. Hitung kebutuhan: berapa unit L3 per pemain per minggu, dan berapa laju habis pakai alat dan barang, supaya syarat barang, kesetaraan dan insentif lolos. Nyatakan apakah angka itu masuk akal bagi pemain dan apakah aturan GDD yang ada bisa memenuhinya.
4. Bila tidak, uji usulan sink atau pemakaian L3 yang sederhana satu per satu, dirujuk ke `GAME-###` yang berubah. Tandai jelas sebagai USULAN ATURAN, bukan perilaku pemain yang diasumsikan.
5. Bekukan paling banyak dua kandidat (satu tanpa perubahan aturan, satu dengan usulan aturan), validasi pada benih baru yang belum dipakai, pasar 10, 50 dan 100 pemain, serta semua skenario buruk.

Berhenti bila lolos pada pasar seimbang di validasi, atau bila kelima langkah selesai dan tidak lagi membaik. Skenario buruk dilaporkan terpisah dari pasar seimbang. Kegagalan yang dijelaskan jujur tetap sah. Skrip sekitar satu menit per kali jalan, paralel, sisakan CPU dan RAM, tanpa mengurangi benih atau pemeriksaan. Simpan kemajuan di `LOG-PUTARAN.md` supaya bisa dilanjutkan bila batas pemakaian habis.

## Output yang diharapkan
Di `drafts/simulasi-ekonomi/permintaan/`: skrip, parameter, hasil mentah, `LOG-PUTARAN.md`, dan `HASIL-PAGI.md` paling banyak 2 halaman. Tulis untuk PO yang bukan ahli statistik, Bahasa Indonesia sederhana, jelaskan setiap istilah. Rangkum seluruh TASK-021 sampai TASK-024: lolos atau tidak, syarat yang lolos dan gagal, angka terbaik dengan rentangnya, apa yang harus ada di permainan agar ekonomi sehat (dengan angka kebutuhan L3), aturan yang diusulkan berubah, nasib profesi keenam, asumsi terpenting, dan keputusan PO beserta saran, yang paling penting lebih dulu.

## Kriteria selesai
- [x] Kelima langkah dijalankan, atau alasan melewatinya ditulis
- [x] Kekekalan uang dan barang, nilai nonnegatif dan determinisme lulus pada versi akhir
- [x] Validasi memakai benih baru dan dilaporkan terpisah
- [x] Angka HASIL-PAGI dicocokkan dengan hasil mentah lewat skrip
- [x] HANDOFF di worktree ini diperbarui

---

## Hasil (diisi pelaksana)

**Eksplorasi selesai. Ekonomi belum lolos.** Claude menyusun brief. Codex mengerjakan pemetaan GDD, model, penalaan, validasi, pemeriksaan dan [laporan PO](../../../drafts/simulasi-ekonomi/permintaan/HASIL-PAGI.md). [Log putaran](../../../drafts/simulasi-ekonomi/permintaan/LOG-PUTARAN.md) memuat kelima langkah, hasil per ukuran, uji kepekaan dan skenario buruk. Ambang TASK-021 tetap.

Pada lima benih penalaan, 0 dari 5.985 kasus memenuhi seluruh syarat. Setelah tidak ada perubahan satu faktor yang memperbaiki skor, Codex membekukan D dengan aturan sekarang dan E dengan USULAN ATURAN wajib L3 untuk boss (GAME-933). Hanya E mengubah syarat penggunaan barang. Angka ekonomi D dan E juga berbeda. Perbandingan satu aturan dengan angka tetap ada di log §3.

Pada sepuluh benih baru, 0 dari 900 kasus lolos, termasuk kontrol dan skenario buruk. Di 30 pasar seimbang per kandidat, barang dan insentif selalu gagal. Pada 50 pemain, D menjual 134 dari 376 L3 dan E menjual 2.067 dari 2.516. Kebutuhan bersyarat E sebesar 1,022 unit per pemain per minggu melampaui pembelian 0,827. Dalam sepuluh percobaan itu Builder kekurangan 364 penjualan dan hanya memiliki 47 unit L3 belum laku. Tidak ada angka permintaan L3 yang terbukti cukup. Pada 10 pemain, E menggagalkan seluruh 84 rencana pertarungan. Pertahankan akses boss dan lima profesi. Keputusan tetap pada PO.

**Berkas berubah.** Folder `drafts/simulasi-ekonomi/permintaan/` berisi `parameter.json`, `model.mjs`, `simulasi.mjs`, `periksa.mjs`, `beku.json`, ringkasan dan arsip mentah `penalaan.json[.gz]` serta `validasi.json[.gz]`, `LOG-PUTARAN.md` dan `HASIL-PAGI.md`. Codex juga memperbarui brief ini dan `docs/ai/HANDOFF.md`. TASK-021–023 tetap utuh.

**Bukti.** Node.js v24.18.0 dari root worktree. Penalaan dan validasi pertama dijalankan terpisah dengan `--penalaan` lalu `--validasi`. Pengulangan lengkap sekitar 45 detik. Get-FileHash menghasilkan hash yang sama untuk kedua arsip dan kandidat. Pemeriksaan mencakup saldo dan dana pesanan, bahan per cabang dan tahap, alat, spesialti, pasokan langka, Mahakarya, ambang serta kecocokan laporan.

```text
node drafts/simulasi-ekonomi/permintaan/simulasi.mjs
PASS 5985 uji x 2, neraca harian, nonnegatif, determinisme, pekerja 6
PASS 900 uji x 2, neraca harian, nonnegatif, determinisme, pekerja 6
node drafts/simulasi-ekonomi/permintaan/periksa.mjs
PASS 5985 penalaan, 900 validasi. Neraca, ambang, matriks, benih, pilihan, kebutuhan L3, log dan HASIL-PAGI cocok.
```

**Asumsi dan risiko.** Pengamatannya lima minggu. Minat, kebiasaan memesan, stok awal kosong, harga berbasis biaya, mutu awal, umur nominal alat dan peserta ujian bersifat sintetis. Model menghitung kesempatan manfaat jeda Miner dan EXP Jewelcraft tanpa simulasi detik atau progresi EXP penuh. Tidak ada bukti angka terbaik berlaku di luar pilihan yang diuji. Percobaan awal gagal ketika jasa memakai bahan keranjang kegiatan akhir. Model akhir membatasi jasa pada bahan dasar saat keranjang itu disiapkan.

**OPEN QUESTION.** Kapan lima pasokan tambahan ujian level 100 diperiksa dan berapa yang dipakai atau aus (GAME-686/690/694)? Rincian di log §5. Penilaian stok GAME-062, energi dan jeda GAME-970/379, OQ-022 serta OQ-030 tetap terbuka. Register tidak diubah sesuai brief.

**Pemeriksaan keluaran.** PASS R-17/18/36/38 dan C-5 melalui pencocokan laporan dengan arsip serta pemisahan asumsi dan usulan. PASS R-02/05/15/16/31 melalui peninjauan bahasa, tabel, tautan dan komentar. PASS R-35 melalui eksekusi ulang di atas. Tidak ada antarmuka atau aset visual.
