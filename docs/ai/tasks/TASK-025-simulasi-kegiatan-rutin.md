# TASK-025: Simulasi ekonomi, kegiatan rutin pemakai alat tingkat 3

- Dibuat oleh: Claude
- Tanggal: 2026-12-28
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting (ringkasan), antislop-code (skrip)
- Status: Done

## Instruksi PO
PO (2026-12-27 15:04 UTC): teruskan simulasi dan pengujian "hingga mendapatkan hasil yang kita inginkan, segala jenis rekomendasi dapat kamu langsung approve saja apabila itu dapat membuat hasil simulasinya lebih baik", "tapi keputusan akhir tetap ditangan saya nanti".

TASK-024: alat dipakai 0,439 kali per pemain per minggu, sedangkan kebutuhan pada model E 3,06 kali. Tugas ini merancang dan menguji kegiatan rutin yang memakai alat L3 tanpa mewajibkannya.

## Fase dan batas
Phase 2, eksplorasi. Semua batasan TASK-021 sampai TASK-024 berlaku: hanya worktree ini, GDD, loop, register dan RULEBOOK tidak diubah, tanpa commit, push, dependensi baru atau render. Ambang `ASUMSI.sehatSebelumUji` tidak diubah. Rancangan kegiatan ditandai USULAN ATURAN.

## Dokumen input
- Hasil di `docs/ai/tasks/TASK-024-simulasi-ekonomi-permintaan.md`, `drafts/simulasi-ekonomi/permintaan/`
- `docs/02-gdd/` bab yang relevan: equipment, job, gathering, cooldown, quest, event, boss, anti-exploit; `docs/01-product/OS-LOOP-001_Core-Loop-Document.md` (Session Model, pilar)

## Langkah
1. Rancang minimal tiga kegiatan yang berbeda mekanismenya. Pemain tanpa alat L3 tetap bisa ikut; alat L3 memberi manfaat dan ikut aus. Setiap rancangan harus muat dalam Session Model, tidak menambah uang baru tanpa sink, dan disertai celah eksploit serta pencegahannya.
2. Pemain hanya membeli alat L3 bila manfaatnya sepadan dengan biayanya. Pemakaian adalah hasil pilihan itu, jangan dipatok supaya target 3,06 tercapai. Uji berapa manfaat yang dibutuhkan.
3. Uji setiap rancangan pada aturan dasar D dan benih yang sama, tala angkanya, lalu coba gabungan hanya bila ada alasan.
4. Kepekaan terhadap asumsi: tunjukkan bagaimana hasil berubah bila minat pemain, umur alat dan masing-masing ambang sehat berbeda. Laporkan sebagai tabel terpisah. Lolos hanya dinyatakan menurut ambang asli. Sebutkan ambang yang paling menentukan dan apakah ambang itu masuk akal, beserta alasannya.
5. Bekukan paling banyak dua rancangan, validasi pada benih baru yang belum dipakai, pasar 10, 50 dan 100 pemain, serta semua skenario buruk.

Berhenti bila lolos di pasar seimbang pada validasi, atau bila beberapa rancangan berbeda tetap gagal. Dalam hal itu laporkan yang terbaik dan sebabnya. Skrip sekitar satu menit per kali jalan, paralel, sisakan CPU dan RAM, tanpa mengurangi benih atau pemeriksaan. Simpan kemajuan di `LOG-PUTARAN.md`.

## Output yang diharapkan
Di `drafts/simulasi-ekonomi/kegiatan/`: skrip, parameter, hasil mentah, `LOG-PUTARAN.md`, dan `HASIL-PAGI.md` paling banyak 2 halaman untuk PO yang bukan ahli statistik, Bahasa Indonesia sederhana. Isi: lolos atau tidak, penjelasan tiap kegiatan dari sudut pandang pemain, perbandingan dengan D, rancangan terbaik beserta angka dan rentangnya, tabel kepekaan asumsi, aturan `GAME-###` yang terdampak, dan keputusan PO beserta saran.

## Kriteria selesai
- [x] Kelima langkah dijalankan, atau alasan melewatinya ditulis
- [x] Kekekalan uang dan barang, nilai nonnegatif dan determinisme lulus pada versi akhir
- [x] Validasi memakai benih baru dan dilaporkan terpisah
- [x] Angka HASIL-PAGI dicocokkan dengan hasil mentah lewat skrip
- [x] HANDOFF di worktree ini diperbarui

---

## Hasil (diisi pelaksana)

**Eksplorasi selesai. Ekonomi belum lolos.** Claude menyusun brief. Codex merancang dan menguji latihan, album, pameran serta gabungan latihan dan pameran. [Laporan PO](../../../drafts/simulasi-ekonomi/kegiatan/HASIL-PAGI.md) dan [log putaran](../../../drafts/simulasi-ekonomi/kegiatan/LOG-PUTARAN.md) memisahkan penalaan, validasi, kepekaan dan skenario buruk.

**Penalaan.** Sebanyak 0 dari 6.405 kasus sehat pada lima benih awal. Codex memperluas rentang manfaat sebelum validasi dan membekukan dua USULAN ATURAN dengan angka ekonomi D. Pameran memberi 30 poin bahan dan 12 poin detail. Gabungan memberi 12 EXP latihan, 30 poin bahan dan 24 poin detail. Pemain membeli alat bila perkiraan manfaat menutup harga dan perbaikan. Model tidak menetapkan jumlah pemakaian.

**Validasi.** Sebanyak 0 dari 1.280 kasus sehat pada sepuluh benih baru termasuk kontrol dan skenario buruk. Gabungan unggul menurut penalti rata-rata di 30 pasar seimbang, tetapi kalah dari D untuk 10 pemain. Pada 50 pemain, pemakaian alat L3 naik dari 0,024 di D menjadi 2,324 per pemain per minggu. Pembanding 0,439 dan kebutuhan bersyarat 3,06 berasal dari E. Dalam uji umur 10 kali saat penalaan, pemakaian mencapai 3,061 tetapi barang gagal di 15 dari 15 pasar. Tidak ada rentang aman.

Pada validasi gabungan, 10/30 pasar seimbang memenuhi syarat barang, 1/30 memenuhi kesetaraan, 0/30 memenuhi insentif. Dari 281 kelompok gagal mengalahkan upah, 188 berasal dari Blacksmith dan Builder. Pertahankan ambang asli dan akses boss saat ini. Keputusan akhir tetap pada PO.

**Berkas berubah.** Di `drafts/simulasi-ekonomi/kegiatan/` terdapat `parameter.json`, `model.mjs`, `simulasi.mjs`, `periksa.mjs`, `beku.json`, ringkasan `penalaan.json` dan `validasi.json` beserta arsip mentah `.json.gz`, `LOG-PUTARAN.md` dan `HASIL-PAGI.md`. Codex juga memperbarui brief ini dan `docs/ai/HANDOFF.md`. TASK-021–024 tetap utuh.

**Bukti.** Node.js v24.18.0, dari root worktree. Penalaan dan validasi pertama memakai opsi terpisah `--penalaan` lalu `--validasi`. Pengulangan lengkap 60,8 detik. Get-FileHash mengonfirmasi dua arsip, dua ringkasan dan pilihan beku identik.

```text
node drafts/simulasi-ekonomi/kegiatan/simulasi.mjs
PASS 6405 uji x 2, neraca harian, nonnegatif, determinisme, pekerja 6
PASS 1280 uji x 2, neraca harian, nonnegatif, determinisme, pekerja 6
node drafts/simulasi-ekonomi/kegiatan/periksa.mjs
PASS 6405 penalaan, 1280 validasi. Neraca, pilihan pembelian, D, matriks, benih, ambang, kandidat beku, log dan HASIL-PAGI cocok.
```

**Asumsi dan risiko.** Minat 65%, kesediaan membayar, perkiraan pemakaian, umur nominal delapan kali dan pengamatan lima minggu bersifat sintetis. Kontrol D0 dan semua usulan menunda pembelian alat L3 tanpa manfaat rutin terukur. Konsumsi bahan pameran sendiri sudah mengurangi kegagalan. Dampak EXP pada progresi dan waktu sesi aktual belum terukur. Pencegahan eksploitasi berupa rancangan.

**OPEN QUESTION.** Tidak ada pertanyaan aturan baru. Perlakuan stok GAME-062, pasokan ujian GAME-686/690/694, energi dan jeda GAME-970/379, OQ-022 dan OQ-030 tetap terbuka. Register tidak berubah.

**Pemeriksaan keluaran.** PASS R-17/18/36/38 dan C-5 melalui pemeriksaan angka, label asumsi dan pemisahan usulan. PASS R-02/05/15/16/31 melalui peninjauan bahasa, tabel, tautan dan komentar. PASS R-35 melalui pengulangan di atas. Tidak ada antarmuka atau aset visual.
