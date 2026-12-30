# TASK-031: Simulasi ekonomi, bonus bahan mentah dan bengkel yang menguntungkan

- Dibuat oleh: Claude
- Tanggal: 2026-12-28
- Dikerjakan oleh: Codex (GPT-6.3-Astra). Claude memeriksa hasilnya sesudah selesai.
- Reasoning effort: xhigh
- Skill: karpathy-guidelines, antislop, antislop-copywriting (ringkasan), antislop-code (skrip)
- Status: Done

## Instruksi PO (2026-12-28 13:20 UTC)
"Saya setuju bahan mentah, minta Astra lanjutkan terus simulasinya sampai di angka yang memuaskan"

"Bahan mentah" adalah bonus perlengkapan kerja, menggantikan hadiah uang TASK-030. Izin PO sebelumnya berlaku: lanjut antarputaran tanpa bertanya, rancangan apa pun boleh diuji. PO menolak barang yang lebih cepat aus dan menerima kegagalan pasar 10 pemain.

## Arti "memuaskan" (tafsiran, bukan rincian PO)
Pada validasi benih baru, pasar 50 dan 100 pemain, minat 65% dan 25%:
1. Builder menjual minimal 60% di tiap pasar.
2. Pembeli perlengkapan dan peningkatan bengkel rata-rata untung. Sesudah bengkel maksimal, Builder tetap memenuhi butir 1.
3. Keenam syarat ekonomi lolos dengan ambang asli.
4. Tidak ada profesi yang penjualannya di bawah 60% atau turun lebih dari 5 poin persentase dari kontrol A. Perhatikan Miner khusus: 91,3% ke 78,6% pada TASK-030, dan bonus bahan mentah bisa menekannya lagi.
5. Builder tidak terlalu unggul dan barangnya tidak terasa wajib, dengan ukuran TASK-030.

## Lanjutan sesi kedua (Claude, 2026-12-28 malam)
PO (2026-12-28 13:20 UTC): "minta astra teruskan semalaman simulasinya, segala jenis hal yang diperlukan untuk membuat hasil simulasi menjadi lebih baik, approve saja terlebih dahulu, paginya saya cek". Sesi pertama berhenti sekitar pukul 22.51 karena batas pemakaian Codex. Bagian ini mengalahkan bagian lain di brief ini bila berbeda.

1. **Tutup sesi pertama dulu.** `model.mjs`, `periksa.mjs` dan laporan berubah beberapa menit sebelum sesi berhenti. Pastikan `periksa.mjs` lulus dan hasil N59 cocok dengan arsipnya. Jangan mengulang pencarian yang sudah tercatat di `LOG-PUTARAN.md`.
2. **Masalah N59 yang ditemukan Claude.** Persentase laku naik sebagian karena jatah energi turun dari 24 menjadi 10 per pekan. Penjualan per Miner turun dari 135,4 menjadi 26,0 unit. Bagi pemain, itu nerf bagi semua profesi, dan PO menolak perbaikan yang terasa nerf. N59 tetap dilaporkan sebagai pembanding, bukan sebagai jawaban.
3. **Cari rancangan tanpa memotong kegiatan pemain.** Jatah energi per pekan sama dengan A. Laporkan untuk setiap profesi, dibanding A: unit terjual per pemain, kas bersih produksi per pemain per pekan dan jumlah aksi. Tidak ada profesi yang kas bersih produksinya per pemain turun dibanding A. Bila energi lebih tinggi membuat stok menumpuk, cari permintaan atau pemakaian energi lain yang berguna bagi pemain (misalnya `work`, latihan, pameran, proyek pribadi, perawatan), bukan mengurangi jatah. Bila energi harus turun, tunjukkan garis tukarnya pada beberapa tingkat, misalnya 10, 14, 18 dan 24.
4. **Kesetaraan kas** adalah syarat yang paling banyak gagal (6/40 pasar pada N59). Jelaskan sebabnya, termasuk berapa bagian yang acak karena sedikit pemain per profesi, lalu coba memperbaikinya.
5. Setelah itu lanjutkan langkah 4 dan 5 brief ini. Perbarui `HASIL-BAHAN-MENTAH.md` menjadi satu ringkasan pagi untuk PO, lolos atau tidak. Sertakan N59, kandidat terbaik dengan energi penuh, dan dua atau tiga pilihan.

Simpan kemajuan dan laporan sementara yang utuh sesudah setiap kelompok, supaya selalu ada hasil yang bisa dikirim. Bila tidak ada kandidat yang lebih baik sesudah beberapa kelompok rancangan yang berbeda, berhenti dan laporkan.
## Fase dan batas
Eksplorasi. GDD 1.0 sah; hasil tetap USULAN dan baru masuk lewat CR. Semua batasan dan Aturan uji `docs/ai/tasks/TASK-030-barang-baru-builder.md` berlaku, kecuali bentuk bonus. GDD terbaru dibaca dengan `git show origin/main:docs/02-gdd/<berkas>`. Ambang, cara ukur dan asumsi minat tidak dilonggarkan. Lanjut dari `drafts/simulasi-ekonomi/barang-builder/`.

## Langkah
1. Ganti bonus uang dengan bahan mentah. Uji jenisnya (bahan yang dipakai pembeli sendiri, bahan yang selalu kurang di pasar, jumlah kecil) dan apakah bahan itu boleh dijual. Nilai bagi pembeli dihitung dari biaya beli yang benar-benar dihindari, bukan harga daftar.
2. Perbaiki bengkel: harga, kekuatan, penghematan bahan atau energi dibanding tambahan unit, tingkat, dan perawatan ringan sebagai permintaan sesudah maksimal. Perawatan tidak boleh terasa seperti nerf.
3. Selesaikan syarat insentif. TASK-030 menyisakan rata-rata 4 sampai 14 kelompok gagal per pasar, terutama Builder dan Blacksmith. Kelompokkan sebabnya, lalu ubah hal yang tepat, termasuk upah `work`, harga, resep, energi dan jumlah pesanan. Pemain yang rugi seharusnya mengurangi produksi.
4. Cari banyak parameter bersama, perhalus, dan pindah ke kelompok rancangan lain bila buntu. Bekukan paling banyak tiga kandidat, validasi pada benih baru. Bila belum memuaskan, kembali mencari dengan benih validasi baru lagi, dan catat jumlah validasi.
5. Bila syarat saling bertabrakan, buktikan dengan perhitungan. Tunjukkan garis tukarnya (misalnya insentif melawan kesetaraan) dan dua atau tiga pilihan bagi PO. Bila satu syarat gagal hanya karena cara mengukurnya, misalnya "setiap kelompok di setiap pasar" pada kelompok berisi satu atau dua orang, tunjukkan berapa kelompok yang gagal secara konsisten antarbenih dan berapa yang acak. Jangan mengubah syaratnya.

Uji 16 minggu, tanpa latihan dan pameran, pasar 10 pemain, pemain baru, hanya `work` dan tanpa Builder dilaporkan terpisah.

Simpan kemajuan di `LOG-PUTARAN.md` sesudah setiap kelompok rancangan (yang dicoba, hasil terbaik, langkah berikutnya), karena batas pemakaian bisa habis dan sesi lain akan melanjutkan. Skrip sekitar satu menit per kali jalan, paralel, sisakan CPU dan RAM, tanpa mengurangi benih atau pemeriksaan.

## Output yang diharapkan
Di `drafts/simulasi-ekonomi/bahan-mentah/`: skrip, parameter, hasil mentah, `LOG-PUTARAN.md`, dan `HASIL-BAHAN-MENTAH.md` paling banyak 2 halaman untuk PO yang bukan ahli statistik, Bahasa Indonesia sederhana. Isi: status kelima butir "memuaskan" sebelum dan sesudah, angka terbaik dengan rentang yang tetap lolos, untung pembeli tiap barang, nasib tiap profesi terutama Miner, asumsi terbesar, aturan `GAME-###` yang perlu CR, dan keputusan PO.

Sediakan satu perintah pemeriksaan untuk Claude, dan sebutkan berkas serta baris yang memuat nilai bonus bahan, keputusan beli, bengkel dan enam syarat.

## Kriteria selesai
- [x] Kelima butir tercapai pada validasi benih baru, atau pertentangannya dibuktikan beserta pilihannya
- [x] Kekekalan uang dan barang, nilai nonnegatif dan determinisme lulus pada versi akhir
- [x] Angka laporan dicocokkan dengan hasil mentah lewat skrip
- [x] HANDOFF di worktree ini diperbarui

---

## Hasil (diisi pelaksana)

Claude menulis brief, menemukan penurunan aktivitas N59 dan menetapkan arahan sesi kedua. Codex menyelesaikan eksplorasi, pemeriksaan dan [ringkasan PO](../../../drafts/simulasi-ekonomi/bahan-mentah/HASIL-BAHAN-MENTAH.md). Claude belum meninjau hasil akhir. Done berarti bukti batas dan pilihan PO sudah tersedia. Belum ada kandidat yang memenuhi seluruh sasaran.

### Ringkasan

Lima validasi memakai masing-masing sepuluh benih baru. Pada tiga validasi awal, tidak ada pasar utama yang sehat dari 120. N59 memakai 10 energi. Dua validasi berikutnya mempertahankan 24 energi, lima profesi dan usia alat 10 pemakaian. Y15 lolos lima butir awal di 21/40 pasar, Hrg1 di 18/40. Bila kas per pemain setiap profesi juga harus menyamai A pada pasar yang sama, hasilnya 5/40 dan 2/40. Pada Y15, rata-rata kas kelima profesi membaik, tetapi volume Miner turun dari 134,4 ke 63,7 unit dalam lima pekan.

Y15 memberi dua unit bahan dasar terikat jika cerita berhasil. Pada harga 3, pembeli perlengkapan untung rata-rata 1,82 dan 2,01 per unit pada minat 65% dan 25%. Peningkatan bengkel seharga 3 memberi 20,52 dan 5,14 setelah biaya pembelian. Dengan bengkel maksimal sejak awal, Builder menjual sedikitnya 90,0% selama 16 pekan dan 60,5% dari produksi pekan 12–16. Pada 14/40 pasar itu, sedikitnya satu jendela empat pekan melampaui batas perubahan uang.

[Bukti dan batas kas](../../../drafts/simulasi-ekonomi/bahan-mentah/LOG-PUTARAN.md#mengapa-kas-sulit-setara) memuat contoh Alchemy pada benih 219091. Pada jatah dan upah yang diuji, menjaga kas A mengharuskan semua profesi menerima kas perdagangan positif sekaligus. Jumlah kas itu selalu nol atau negatif. Pada 23/40 pasar Y15, perubahan harga saja tidak cukup jika energi produksi dan biaya keluar tetap. Tiga kelompok terakhir sesudah I20 tidak melampaui 12/20 saat penalaan. Pencarian berhenti sesuai brief.

### Berkas dan pemeriksaan Claude

Di `drafts/simulasi-ekonomi/bahan-mentah/` terdapat delapan skrip MJS, `parameter.json`, lima berkas pembekuan, 44 arsip JSON terkompresi, laporan PO dan [log](../../../drafts/simulasi-ekonomi/bahan-mentah/LOG-PUTARAN.md#bukti-sesi-kedua). Codex juga memperbarui brief ini dan `docs/ai/HANDOFF.md`. Acuan GDD 1.0 dan HANDOFF dari `origin/main` fdd4ad2. Tidak ada perubahan SoT, register, dependensi atau git.

Jalankan dari root worktree dengan Node.js v24.18.0.

```text
node drafts/simulasi-ekonomi/bahan-mentah/periksa.mjs
```

Pemeriksaan 27.000 kasus sesi pertama dan 13.150 kasus sesi kedua lulus. Tiap kasus baru berjalan dua kali dengan perbandingan hasil lengkap. Pemeriksaan awal gagal pada empat catatan energi nol di `hemat.json.gz` dan perbedaan teks laporan. Codex menjalankan ulang empat kasus, menyelaraskan hanya nilai `tambahan` menjadi `null` sesuai model dan membangkitkan ulang laporan. Kelompok tanpa sampel tetap gagal. Arsip N59, rekaman aksi, serta validasi, kontribusi, uji panjang dan kepekaan Y15 dan Hrg1 cocok saat diulang. Dua uji asal barang juga cocok dengan uji panjang setelah memisahkan kolom baru.

| Pemeriksaan | Lokasi di folder simulasi |
| --- | --- |
| Keputusan beli, penolakan, pesanan dan pembayaran | `barang.mjs:42–94` |
| Nilai bonus, sumber logam atau kristal, biaya yang dihindari | `barang.mjs:95–140`, `model.mjs:351–398,787–795` |
| Bengkel, perawatan dan hasil tambahan terjual | `barang.mjs:80–94,217–268`, `model.mjs:525–583` |
| Premi, galeri, aksi dan pembatasan produksi | `model.mjs:285–292,418–445,796–938` |
| Enam syarat dan pemeriksaan kedua | `model.mjs:1094–1142`, `periksa.mjs:74–126` |
| Penalaan, pembekuan, variasi benih dan batas kas | `rencana.mjs:30–104`, `pagi.mjs:31–80,166–175` |

### Asumsi dan risiko tersisa

Semua pemain mengisi kesempatan kosong dengan sketsa. Peminat galeri melihat kas profesi dan mendahulukan pemasok yang tertinggal. Tanpa belanja galeri Y15 hanya sehat di 1/40 pasar. Laba bengkel mengabaikan kemungkinan unit tambahan menggantikan penjualan biasa. Nilai perabot bersifat pribadi. Simulasi tidak membuktikan minat pemain atau bahwa barang terasa opsional.

**OPEN QUESTION.** Tidak ada OQ baru. OQ-022 tetap memakai proksi. PO menyetujui eksplorasi bahan mentah. Pilihan mempertahankan GDD 1.0 atau mengajukan uji terbatas Y15 lewat CR menunggu PO. Tinjau khusus GAME-224/234 dan OS-GDD-003 sebelum mengubah bonus `work`.
