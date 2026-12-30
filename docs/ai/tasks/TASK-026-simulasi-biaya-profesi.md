# TASK-026: Simulasi ekonomi, biaya Blacksmith dan Builder (putaran terakhir)

- Dibuat oleh: Claude
- Tanggal: 2026-12-28
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting (ringkasan), antislop-code (skrip)
- Status: Done

## Instruksi PO
Sama dengan TASK-025. TASK-025 memperbaiki penjualan, tetapi 281 dari 606 kelompok masih kalah dari upah dan 188 di antaranya Blacksmith serta Builder. Selisih kas antarprofesi rata-rata 2,41 per energi, batasnya 1,02. Tugas ini menguji rekomendasi Codex sendiri: biaya produksi dua profesi alat.

## Fase dan batas
Phase 2, eksplorasi. Semua batasan TASK-021 sampai TASK-025 berlaku: hanya worktree ini, GDD, loop, register dan RULEBOOK tidak diubah, tanpa commit, push, dependensi baru atau render. Ambang `ASUMSI.sehatSebelumUji` tidak diubah.

## Dokumen input
- Hasil di `docs/ai/tasks/TASK-025-simulasi-kegiatan-rutin.md`, `drafts/simulasi-ekonomi/kegiatan/`
- `docs/02-gdd/` bab job, crafting, recipe, equipment dan marketplace

## Langkah
1. Uraikan kerugian tiap kelompok yang gagal: bahan, alat, potongan, stok tak laku, pesanan yang kurang, atau upah pembanding. Pisahkan akibat stok awal kosong dan jendela lima minggu dengan pengamatan lebih panjang (misalnya 10 dan 20 minggu), tanpa mengganti ukuran resmi.
2. Mulai dari gabungan TASK-025. Tala bersama jumlah bahan, hasil per resep, energi, harga dan umur alat Blacksmith dan Builder, lalu tiga profesi lain bila perlu agar bebannya tidak sekadar berpindah.
3. Bekukan paling banyak dua kandidat, validasi pada benih baru, pasar 10, 50 dan 100 pemain, dan semua skenario buruk.
4. Bandingkan kandidat dengan minat koleksi 25% dan 65%, karena minat itu asumsi terbesar.

Ini putaran terakhir malam ini. Berhenti sesudah langkah 4, lolos atau tidak. Skrip sekitar satu menit per kali jalan, paralel, sisakan CPU dan RAM, tanpa mengurangi benih atau pemeriksaan.

## Output yang diharapkan
Di `drafts/simulasi-ekonomi/biaya/`: skrip, parameter, hasil mentah, `LOG-PUTARAN.md`, dan `HASIL-PAGI.md` paling banyak 2 halaman untuk PO yang bukan ahli statistik. Rangkum TASK-021 sampai TASK-026: lolos atau tidak, seberapa dekat, angka terbaik (upah, potongan, hadiah event, biaya resep tiap profesi) dengan rentang yang diuji, kegiatan yang diusulkan dari sudut pandang pemain, nasib tiap profesi, profesi keenam, asumsi terbesar, aturan `GAME-###` yang terdampak, dan paling banyak tiga keputusan PO beserta saran, yang terpenting lebih dulu.

## Kriteria selesai
- [x] Keempat langkah dijalankan, atau alasan melewatinya ditulis
- [x] Kekekalan uang dan barang, nilai nonnegatif dan determinisme lulus pada versi akhir
- [x] Validasi memakai benih baru dan dilaporkan terpisah
- [x] Angka HASIL-PAGI dicocokkan dengan hasil mentah lewat skrip
- [x] HANDOFF di worktree ini diperbarui

---

## Hasil (diisi pelaksana)

**Putaran terakhir selesai. Ekonomi belum lolos.** Claude menyusun brief. Codex menjalankan empat langkah dan berhenti setelah membandingkan minat 25% dan 65%. [Laporan PO](../../../drafts/simulasi-ekonomi/biaya/HASIL-PAGI.md) merangkum TASK-021–026. [Log](../../../drafts/simulasi-ekonomi/biaya/LOG-PUTARAN.md) memuat parameter, metode, hasil tiap ukuran dan skenario buruk.

**Diagnosis.** Sebanyak 180 kasus menguji stok awal kosong atau satu unit dasar per cabang per akun selama 5, 10 dan 20 minggu. Seluruh keluaran kontrol lima minggu cocok dengan arsip TASK-025. Dari 281 kelompok gagal, 98 merugi, 175 menutup biaya tanpa mengalahkan upah, 8 tanpa sampel. Pada 20 minggu tanpa stok awal, 193 kelompok masih gagal. Jangka resmi tetap lima minggu.

**Penalaan.** Dari 6.525 kasus pada lima benih awal, tidak ada yang sehat. Codex menala resep dan harga dua pembuat alat lalu kelima profesi. A memperoleh penalti terendah. B mengutamakan pengurangan kegagalan tanpa memperburuk proporsi gagal per profesi saat penalaan. Keduanya dibekukan sebelum validasi.

**Validasi.** Dari 1.920 kasus pada sepuluh benih baru termasuk kontrol, skenario buruk dan kondisi berulang, tidak ada yang sehat. Pada minat 65% dalam 30 pasar seimbang, dari 611 kelompok, kontrol gagal 283 kali, A 205 dan B 133. Selisih kas rata-rata masing-masing 2,68, 2,57 dan 3,58 per energi, batasnya 1,02. Builder gagal menjual 60% produksi di seluruh pasar A dan B. Pada minat 25%, kelompok gagal masing-masing 437, 381 dan 294. Tidak ada rentang aman.

**Berkas berubah.** Di `drafts/simulasi-ekonomi/biaya/` terdapat `model.mjs`, `resep.mjs`, `pilih.mjs`, `simulasi.mjs`, `periksa.mjs`, `parameter.json`, `beku.json`, ringkasan dan arsip mentah diagnosis, penalaan serta validasi (.json dan .json.gz), `kelompok-gagal.csv`, `LOG-PUTARAN.md` dan `HASIL-PAGI.md`. Codex juga memperbarui brief ini dan HANDOFF. TASK-021–025 tetap utuh.

**Bukti.** Node.js v24.18.0 dari direktori biaya. Enam pekerja menjalankan tiap kasus dua kali. Pemeriksa biasa membaca ulang arsip dan membandingkan kedua laporan serta CSV setelah pembuatan dengan opsi --tulis.

```text
node simulasi.mjs --penalaan
PASS 180 uji x 2, neraca harian, nonnegatif, determinisme, pekerja 6
PASS 6525 uji x 2, neraca harian, nonnegatif, determinisme, pekerja 6
node simulasi.mjs --validasi
PASS 1920 uji x 2, neraca harian, nonnegatif, determinisme, pekerja 6
node periksa.mjs
PASS 180 diagnosis, 6525 penalaan, 1920 validasi. Neraca, ambang, kelompok, pembelian, kontrol TASK-025, benih dan pembekuan cocok.
PASS arsip TASK-021–025, kelompok-gagal.csv, LOG-PUTARAN.md dan HASIL-PAGI.md cocok.
```

**Asumsi dan risiko.** Angka bersifat sintetis. Model memakai satu minat untuk latihan dan koleksi. Lama pengamatan ikut memengaruhi pembelian. Penjualan tambahan mengandaikan stok termahal laku dahulu. A memindahkan sebagian beban ke Jewelcraft dan Alchemy. Pertahankan ambang, lima profesi dan akses boss saat ini. Seluruh angka dan kegiatan masih usulan Phase 2.

**OPEN QUESTION.** Tidak ada yang baru. Stok GAME-062, pasokan ujian GAME-686/690/694, energi dan jeda GAME-970/379, OQ-022 dan OQ-030 tetap terbuka. Register tidak berubah.

**Pemeriksaan keluaran.** PASS R-17/18/36/38 dan C-5 melalui pencocokan arsip dan penandaan asumsi. PASS R-02/05/15/16/31 melalui tinjauan laporan, tautan dan komentar. PASS R-35 melalui perintah di atas. Tidak ada UI atau aset visual.
