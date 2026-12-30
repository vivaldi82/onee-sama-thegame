# TASK-028 · Catatan putaran

Eksplorasi Phase 2. Semua perubahan adalah usulan aturan. Angka berasal dari asumsi simulasi. [Ringkasan untuk PO](HASIL-BUILDER.md).

Sebelum uji, Codex menetapkan kontrol A dari TASK-027, metode TASK-021/022, kedua minat dan urutan benih di [parameter.json](parameter.json). Lima benih penalaan berlaku untuk setiap konfigurasi dan ukuran. Tiap validasi memakai sepuluh benih baru yang sama untuk semua konfigurasi. Tidak ada hasil validasi yang dipakai untuk memilih konfigurasi pada putaran itu.

## Catatan berurutan

diagnosis lulus neraca, nonnegativitas dan determinisme. 30 kasus × 2, 6 pekerja. Pasar sehat 0.

diagnosis menguji 1 pilihan. A unggul, sehat 0/15 pada 65% dan 0/15 pada 25%. Kelima profesi laku minimal 60% di 0/30 pasar. Rekor Builder 0/30.

Kontrol identik dengan 30 kasus lama setelah memisahkan catatan pembeli dan stok. Pada 65%, uang, event dan pangsa pasar lolos 15/15. Barang dan insentif 0/15, kesetaraan 3/15. Builder kekurangan sedikitnya 674 penjualan jika digabung. Menjual seluruh sisa L3 hanya menambah 97. Bahkan jika semua tungku L2 yang tersisa laku, tambahan 434 masih kurang. Blacksmith Beginner dan Intermediate memerlukan 67 dan 50 penjualan lagi pada harga yang ada. Kelompok kosong tidak dapat ditolong dengan penjualan stok. Syarat kas berlaku per profesi, sehingga penjualan tambahan saja belum menjamin kelulusan. Berikutnya uji persediaan kedua profesi alat, alokasi berdasarkan pencarian, harga, umur dan biaya mandiri.

stok lulus neraca, nonnegativitas dan determinisme. 4320 kasus × 2, 6 pekerja. Pasar sehat 0.

stok menguji 144 pilihan. S141 unggul, sehat 0/15 pada 65% dan 0/15 pada 25%. Kelima profesi laku minimal 60% di 30/30 pasar. Rekor Builder 30/30.

S141 menjual 91% keluaran Builder pada 65%, tetapi hanya memenuhi 20% niat produksinya. Selisih kas rata-rata 5,11 per energi. Pembatasan stok saja tidak cukup. Berikutnya uji produksi berdasarkan pesanan, lalu proyek dengan pemakaian akhir oleh pemain dan biaya nyata.

pesanan lulus neraca, nonnegativitas dan determinisme. 2880 kasus × 2, 6 pekerja. Pasar sehat 0.

pesanan menguji 96 pilihan. P52 unggul, sehat 0/15 pada 65% dan 0/15 pada 25%. Kelima profesi laku minimal 60% di 30/30 pasar. Rekor Builder 30/30.

P52 (96 pilihan) mencapai 30/30 untuk penjualan kelima profesi. Niat Builder pada 65% baru 21%, selisih kas rata-rata 6,05. Pasar kecil dapat memiliki kelompok tanpa produksi. Berikutnya uji pesanan akhir untuk quest. Tiap penjualan harus memindahkan uang pemain dan produk harus dipakai. Untuk upah 6, biaya 1 dan dua masukan seharga 3, satu produk harus berharga minimal 14. Untuk 4 masukan dasar per aksi, harga 3 memberi pendapatan bersih 8. Untuk 70 pekerjaan, jika 83% menyasar non-dasar, perlu sekitar 30 pesanan per pemain. Pada 4 unit per aksi dasar, 30 pesanan memakai 15 aksi dasar dan mengeluarkan 90 uang melalui biaya pasar. Bandingkan dengan 35 work pada upah rata-rata 3,4 yang menerbitkan 119 uang sebelum pengaruh ujian. Permintaan dan kesetaraan masih perlu diuji.

proyek lulus neraca, nonnegativitas dan determinisme. 1920 kasus × 2, 6 pekerja. Pasar sehat 144.

proyek menguji 64 pilihan. D44 unggul, sehat 9/15 pada 65% dan 0/15 pada 25%. Kelima profesi laku minimal 60% di 30/30 pasar. Rekor Builder 30/30.

D44, 64 kombinasi. Lolos 9/15 pada 65%, 0/15 pada 25%. Produksi menunggu pesanan, tetapi pesanan quest menunggu produksi. Pada 25% di pasar 10 benih 89, hanya 190 pesanan selesai. Pada 65%, ujian pertama mendahului produksi lintas pada Blacksmith (10, benih 89) dan Alchemy (50, benih 131). Tidak ada sampel di tingkat asal. Berikutnya uji pesanan di muka, bukti kerja sebelum ujian dan pemerataan kesempatan memasok.

papan lulus neraca, nonnegativitas dan determinisme. 2880 kasus × 2, 6 pekerja. Pasar sehat 1707.

papan menguji 96 pilihan. K78 unggul, sehat 13/15 pada 65% dan 9/15 pada 25%. Kelima profesi laku minimal 60% di 30/30 pasar. Rekor Builder 30/30.

K78 pada 96 pilihan. Semua pasar lulus penjualan. Pada 65%, 13/15 pasar sehat, dua kegagalan kesetaraan di pasar kecil. Pada 25%, 9/15 sehat. Promosi tidak lagi menghilangkan sampel awal. Berikutnya uji antrean terbuka dan pemesanan bertahap. Biaya hobi, rumah, dan kegiatan akhir tetap memengaruhi kas.

bersama lulus neraca, nonnegativitas dan determinisme. 4320 kasus × 2, 6 pekerja. Pasar sehat 3186.

bersama menguji 144 pilihan. T47 unggul, sehat 15/15 pada 65% dan 15/15 pada 25%. Kelima profesi laku minimal 60% di 30/30 pasar. Rekor Builder 30/30.

Antrean bersama T, 144 pilihan. T47, T57, T93, T104, T129, T131, T140 dan T142 lolos 30/30. Delapan pilihan mendahulukan pemesan dari profesi dengan kas perdagangan tertinggi, tanpa transfer penyeimbang. Pada T47, 8% pesanan belum selesai saat jendela berakhir, hanya sekitar 83% kesempatan quest mingguan selesai. Berikutnya perhalus jumlah kiriman, harga, ukuran stok, cicilan dan antrean yang menyisihkan uang hanya untuk bagian yang sedang dikerjakan. Uji penolakan biaya terpisah dari pemilihan.

rinci lulus neraca, nonnegativitas dan determinisme. 8640 kasus × 2, 6 pekerja. Pasar sehat 7000.

rinci menguji 288 pilihan. R14 unggul, sehat 15/15 pada 65% dan 15/15 pada 25%. Kelima profesi laku minimal 60% di 30/30 pasar. Rekor Builder 30/30.

R mencakup 288 pilihan dan 62 yang lulus kedua minat. R14 unggul menurut urutan awal. R108 dan R109 memenuhi seluruh syarat, tetapi hanya sekitar 29% kesempatan quest mingguan berujung hadiah ketika cicilan harus menunggu. Berikutnya turunkan harga masukan ke 2. Minimal 7 unit dasar per kerja membuat 7 × (2 − 1) > 6 bila semuanya laku. Usahakan total biaya pembeli lebih rendah dan jangan mewajibkan cicilan menunggu.

murah lulus neraca, nonnegativitas dan determinisme. 4860 kasus × 2, 6 pekerja. Pasar sehat 4311.

murah menguji 162 pilihan. M0 unggul, sehat 15/15 pada 65% dan 15/15 pada 25%. Kelima profesi laku minimal 60% di 30/30 pasar. Rekor Builder 30/30.

M menghasilkan 66 pilihan yang lulus 30/30. Sesuai urutan, M0, M1 dan M2 menguji harga akhir 12, 13 dan 14 dengan asumsi lain sama. M0 pilihan utama. Berikutnya validasi seluruh pasar dan skenario buruk, lalu pengujian terpisah bila pemain enggan menanggung biaya quest. Bila pilihan utama gagal, buat keluarga baru dan gunakan sepuluh benih berikutnya.

Sebelum validasi 1, Codex membekukan M0, M1, M2 dari murah.

validasi1 lulus neraca, nonnegativitas dan determinisme. 2560 kasus × 2, 6 pekerja. Pasar sehat 1098.

A minat 65% sehat 0/30 pasar seimbang.

A minat 25% sehat 0/30 pasar seimbang.

M0 minat 65% sehat 30/30 pasar seimbang.

M0 minat 25% sehat 30/30 pasar seimbang.

M1 minat 65% sehat 30/30 pasar seimbang.

M1 minat 25% sehat 30/30 pasar seimbang.

M2 minat 65% sehat 30/30 pasar seimbang.

M2 minat 25% sehat 30/30 pasar seimbang.

Validasi pertama berhasil. Ketiga harga memenuhi 6/6 syarat pada semua benih seimbang untuk kedua minat. Tidak ada validasi kedua atau pemilihan ulang. Berikutnya periksa batas hasil M0 bila sebagian pemain tidak mengambil quest berbayar. Uji kepekaan memakai pasar dan benih validasi yang sama, di luar pemilihan kandidat.

kesediaan lulus neraca, nonnegativitas dan determinisme. 360 kasus × 2, 6 pekerja. Pasar sehat 28.

Kesediaan 90%, minat 65% sehat 16/30.

Kesediaan 90%, minat 25% sehat 10/30.

Kesediaan 75%, minat 65% sehat 1/30.

Kesediaan 75%, minat 25% sehat 0/30.

Kesediaan 65%, minat 65% sehat 1/30.

Kesediaan 65%, minat 25% sehat 0/30.

Kesediaan 50%, minat 65% sehat 0/30.

Kesediaan 50%, minat 25% sehat 0/30.

Kesediaan 25%, minat 65% sehat 0/30.

Kesediaan 25%, minat 25% sehat 0/30.

Kesediaan 0%, minat 65% sehat 0/30.

Kesediaan 0%, minat 25% sehat 0/30.

Uji kesediaan mengungkap ketergantungan pada quest berbayar. Bahkan pada 90%, hasil M0 menjadi 16/30 dan 10/30. Codex menghentikan penalaan setelah target utama tercapai. Pengulangan penuh dengan node simulasi.mjs menghasilkan 10 arsip mentah dan satu berkas beku yang identik per bita. Pengulangan memakai benih yang sama dan dihitung sekali. Pemeriksa awal membedakan nol dan nol negatif pada skenario tanpa transaksi. Setelah memeriksa jumlah kas dan biaya terhadap nol, seluruh pengujian lulus tanpa perubahan pada hasil model.

## Metode dan pengulangan

Node.js v24.18.0, pustaka standar, maksimal enam pekerja lokal. Setiap kasus berjalan dua kali dengan pemeriksaan hasil lengkap. Jalankan dari folder ini. Untuk pengulangan penuh gunakan **node simulasi.mjs**. Untuk memeriksa arsip dan mencocokkan kedua laporan gunakan **node periksa.mjs**. Opsi **--tulis** pada pemeriksa menulis ulang laporan dan mempertahankan catatan berurutan. Untuk satu kelompok gunakan **node simulasi.mjs stok**, ganti stok dengan nama arsip tanpa ekstensi. Opsi **--catat** menambahkan hasil selama penalaan.

Tolok ukur tetap dari [TASK-021](../parameter.json). [Model](model.mjs) memakai mesin TASK-027 dan keputusan yang sama di akhir setiap kasus. [Proyek](proyek.mjs) mengganti rancangan ekonomi mulai kelompok D. [Rencana](rencana.mjs) menggabungkan [parameter](parameter.json) dengan A dari [TASK-026](../biaya/beku.json), [asumsi kegiatan](../kegiatan/parameter.json) dan [asumsi dasar](../lanjutan/parameter.json). Parameter warisan yang tidak dibaca mode proyek tidak memengaruhi hasil, termasuk umur alat dan tambahan harga A.

Penalaan memakai 17, 43, 89, 131, 211. Satu validasi memakai 71011, 72011, 73011, 74011, 75011, 76011, 77011, 78011, 79011, 80011 yang belum digunakan di TASK-021–027. Satu baris arsip .json.gz memuat label, id, x dan runs. Kunci pasar adalah ukuran, skenario dan benih. Jangan jumlahkan ulangan atau memperlakukan variasi pada benih yang sama sebagai bukti independen. Masing-masing ukuran mendapat bobot sama untuk rata-rata penjualan TASK-027. Rasio total unit dan pengeluaran per pemain memberi bobot lebih besar pada pasar besar.

| Arsip | Pilihan | Kasus | Pilihan sehat 30/30 | Teratas | Sehat 65% | Sehat 25% | Jual ≥60% semua |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [diagnosis](diagnosis.json.gz) | 1 | 30 | 0 | A | 0 | 0 | 0 |
| [stok](stok.json.gz) | 144 | 4320 | 0 | S141 | 0 | 0 | 30 |
| [pesanan](pesanan.json.gz) | 96 | 2880 | 0 | P52 | 0 | 0 | 30 |
| [proyek](proyek.json.gz) | 64 | 1920 | 0 | D44 | 9 | 0 | 30 |
| [papan](papan.json.gz) | 96 | 2880 | 0 | K78 | 13 | 9 | 30 |
| [bersama](bersama.json.gz) | 144 | 4320 | 8 | T47 | 15 | 15 | 30 |
| [rinci](rinci.json.gz) | 288 | 8640 | 62 | R14 | 15 | 15 | 30 |
| [murah](murah.json.gz) | 162 | 4860 | 66 | M0 | 15 | 15 | 30 |

S dan P mengubah batas stok dua profesi alat di bawah L3, harga, umur dan alokasi. P memvariasikan kebijakan penjualan L3 dari S141. D menguji resep komponen dan kiriman setelah target quest. K menguji pemesanan di muka dari D44. T memulai antrean bersama dari K85 agar kedua kegiatan memberi manfaat yang cukup untuk diuji. R dan M memperhalus T47. K85 lulus 12/15 di setiap minat, K78 lulus 13/15 dan 9/15. Pemilihan M mengikuti aturan awal. [Pilihan beku](beku1.json), [validasi](validasi1.json.gz) dan [kepekaan](kesediaan.json.gz).

## Diagnosis dan kelayakan kontrol A

Uang akhir terhadap akhir pekan pertama harus berada dalam ±20%. Anggaran yang dipasang, termasuk hadiah tidak terambil, paling banyak 5% saldo akhir pekan pertama. Minimal 10% transaksi uang harus berupa perdagangan barang antarorang. Untuk barang perlu penjualan kedua cabang di setiap profesi, minimal 60% unit laku dan 50% niat non-dasar terpenuhi pada tahap yang dituju. Dua syarat lainnya memakai kas dan laba per energi. Penilaian tetap per benih.

| Minat | uang | event | pasar | barang | setara | insentif | Semua | Gagal vs upah |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 65% | 15 | 15 | 15 | 0 | 3 | 0 | 0/15 | 89/301 |
| 25% | 15 | 15 | 15 | 0 | 0 | 0 | 0/15 | 198/301 |

**Batas persediaan.** Pada A satu pembeli hanya memegang satu struktur tiap jenis dan tahap. Tanpa penggabungan struktur L3 atau stok pembuka di kontrol ini, jumlah pembelian paling banyak jumlah pencari berbeda ditambah struktur yang rusak total. Untuk spesialti, batasnya jumlah pilihan mingguan. Batasi lagi dengan produksi per barang dan pasar. Ini batas longgar jika kunjungan dan kerusakan tetap. Sebagian pencari sekadar membandingkan pilihan sebelum membeli barang lain. Tidak ada jaminan semua mampu membayar. Batas tidak berlaku setelah aturan berubah.

Dalam tabel, akhir berarti stok tersisa yang dibuat di pekan terakhir. Kas, mahal dan kosong menghitung hambatan yang teramati saat memilih alat atau spesialti. Kas mencakup cadangan uang, mahal berarti manfaat tak menutup harga dan perawatan. Pemain dapat mencoba lagi. Angka itu bukan tambahan pembeli. Urutan pembeli ialah Miner, Blacksmith, Jewelcraft, Alchemy, Builder. Angka produksi memakai barang pemain, tanpa menghitung jasa.

### Builder, minat 65%

| Produk | Dibuat | Laku | Sisa | Akhir | Batas | Kas | Mahal | Kosong | Pembeli |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| tambang/dasar | 675 | 353 | 322 | 125 | 363 | 0 | 0 | 545 | 353/0/0/0/0 |
| tambang/lintas | 970 | 553 | 417 | 121 | 811 | 0 | 0 | 950 | 422/7/38/41/45 |
| tambang/L1 | 623 | 308 | 315 | 115 | 602 | 0 | 0 | 672 | 281/1/12/9/5 |
| tambang/L2 | 668 | 236 | 432 | 137 | 567 | 0 | 0 | 223 | 225/2/1/5/3 |
| tambang/L3 | 309 | 257 | 52 | 18 | 306 | 854 | 415 | 917 | 257/0/0/0/0 |
| bengkel/dasar | 507 | 181 | 326 | 104 | 190 | 0 | 0 | 239 | 0/181/0/0/0 |
| bengkel/lintas | 783 | 365 | 418 | 98 | 633 | 1 | 0 | 457 | 4/271/32/32/26 |
| bengkel/L1 | 543 | 221 | 322 | 105 | 505 | 0 | 0 | 331 | 4/195/8/7/7 |
| bengkel/L2 | 565 | 131 | 434 | 130 | 464 | 0 | 0 | 216 | 1/125/1/2/2 |
| bengkel/L3 | 222 | 177 | 45 | 7 | 215 | 142 | 197 | 422 | 0/177/0/0/0 |
| spesial/Builder | 194 | 180 | 14 | 11 | 182 | 26 | 0 | 128 | 44/28/41/39/28 |

Dari 6059 unit, 2962 laku (48,9%). Batas atas 4838 (79,8%). Jika semua sisa pekan terakhir ikut laku, hasilnya 64,9%. Stok lebih tua masih 2126 unit. Pada setiap pasar, kebutuhan tambahan untuk mencapai 60% jika dijumlahkan sebesar 679 unit. Penyangga dan tungku dasar diproduksi berlebihan bahkan terhadap batas atas. Pada L3 terlihat pula kendala kas dan manfaat.

Tingkat pembuat saat produksi, dengan format dibuat/laku/sisa.

| Produk | Beginner | Intermediate | Advance | Master | Legendary |
| --- | --- | --- | --- | --- | --- |
| tambang/dasar | 148/70/78 | 123/62/61 | 114/64/50 | 141/72/69 | 149/85/64 |
| tambang/lintas | 453/307/146 | 228/141/87 | 99/53/46 | 110/33/77 | 80/19/61 |
| tambang/L1 | 3/3/0 | 235/163/72 | 134/71/63 | 127/35/92 | 124/36/88 |
| tambang/L2 | 0/0/0 | 0/0/0 | 211/152/59 | 250/49/201 | 207/35/172 |
| tambang/L3 | 0/0/0 | 0/0/0 | 0/0/0 | 164/139/25 | 145/118/27 |
| bengkel/dasar | 128/37/91 | 89/34/55 | 81/32/49 | 99/40/59 | 110/38/72 |
| bengkel/lintas | 375/215/160 | 185/85/100 | 71/30/41 | 67/13/54 | 85/22/63 |
| bengkel/L1 | 2/2/0 | 196/115/81 | 114/52/62 | 122/29/93 | 109/23/86 |
| bengkel/L2 | 0/0/0 | 0/0/0 | 196/88/108 | 197/24/173 | 172/19/153 |
| bengkel/L3 | 0/0/0 | 0/0/0 | 0/0/0 | 117/92/25 | 105/85/20 |
| spesial/Builder | 46/42/4 | 35/34/1 | 23/20/3 | 51/48/3 | 39/36/3 |

### Builder, minat 25%

| Produk | Dibuat | Laku | Sisa | Akhir | Batas | Kas | Mahal | Kosong | Pembeli |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| tambang/dasar | 645 | 360 | 285 | 110 | 374 | 0 | 0 | 498 | 360/0/0/0/0 |
| tambang/lintas | 1034 | 593 | 441 | 150 | 843 | 2 | 0 | 960 | 462/8/32/47/44 |
| tambang/L1 | 742 | 336 | 406 | 177 | 660 | 1 | 0 | 691 | 308/1/12/10/5 |
| tambang/L2 | 623 | 146 | 477 | 44 | 477 | 0 | 0 | 191 | 135/2/1/5/3 |
| tambang/L3 | 96 | 64 | 32 | 1 | 92 | 838 | 376 | 214 | 64/0/0/0/0 |
| bengkel/dasar | 484 | 193 | 291 | 73 | 202 | 0 | 0 | 235 | 0/193/0/0/0 |
| bengkel/lintas | 807 | 362 | 445 | 150 | 627 | 0 | 0 | 462 | 4/270/37/28/23 |
| bengkel/L1 | 666 | 264 | 402 | 179 | 557 | 0 | 0 | 318 | 3/237/6/9/9 |
| bengkel/L2 | 574 | 99 | 475 | 37 | 430 | 0 | 0 | 201 | 1/93/1/1/3 |
| bengkel/L3 | 107 | 71 | 36 | 0 | 97 | 368 | 237 | 155 | 0/71/0/0/0 |
| spesial/Builder | 195 | 180 | 15 | 9 | 187 | 102 | 0 | 119 | 34/35/45/32/34 |

Dari 5973 unit, 2668 laku (44,7%). Batas atas 4546 (76,1%). Jika semua sisa pekan terakhir ikut laku, hasilnya 60,2%. Stok lebih tua masih 2375 unit. Pada setiap pasar, kebutuhan tambahan untuk mencapai 60% jika dijumlahkan sebesar 923 unit. Penyangga dan tungku dasar diproduksi berlebihan bahkan terhadap batas atas. Pada L3 terlihat pula kendala kas dan manfaat.

Tingkat pembuat saat produksi, dengan format dibuat/laku/sisa.

| Produk | Beginner | Intermediate | Advance | Master | Legendary |
| --- | --- | --- | --- | --- | --- |
| tambang/dasar | 148/70/78 | 98/58/40 | 111/71/40 | 167/83/84 | 121/78/43 |
| tambang/lintas | 484/345/139 | 232/142/90 | 131/62/69 | 108/26/82 | 79/18/61 |
| tambang/L1 | 3/3/0 | 244/182/62 | 149/76/73 | 199/37/162 | 147/38/109 |
| tambang/L2 | 0/0/0 | 0/0/0 | 155/82/73 | 243/38/205 | 225/26/199 |
| tambang/L3 | 0/0/0 | 0/0/0 | 0/0/0 | 54/38/16 | 42/26/16 |
| bengkel/dasar | 106/34/72 | 81/34/47 | 91/37/54 | 109/44/65 | 97/44/53 |
| bengkel/lintas | 365/213/152 | 186/81/105 | 80/28/52 | 77/12/65 | 99/28/71 |
| bengkel/L1 | 2/2/0 | 196/133/63 | 161/65/96 | 164/34/130 | 143/30/113 |
| bengkel/L2 | 0/0/0 | 0/0/0 | 160/45/115 | 221/33/188 | 193/21/172 |
| bengkel/L3 | 0/0/0 | 0/0/0 | 0/0/0 | 45/28/17 | 62/43/19 |
| spesial/Builder | 39/36/3 | 38/36/2 | 31/30/1 | 49/45/4 | 38/33/5 |

### Permintaan akhir dan selisih laba

Untuk tiap profesi dan tingkat, misalkan E energi produksi tahap pembanding, C biaya bahan dan pemakaian alat, R hasil penjualan sesudah potongan, dan W upah tingkat. Harus berlaku R > C + W × E. Untuk kelompok berisi sampel, kekurangan uang bulat paling kecil adalah maksimum antara nol dan pembulatan ke bawah dari C + W × E − R ditambah satu. Penjualan tambahan minimum memakai stok termahal dahulu, tanpa biaya produksi baru. Hitung per pasar sebelum menjumlahkan, sehingga surplus satu pasar tidak menutup kerugian lainnya.

Akhir menghitung pembelian langsung untuk ujian akhir, boss, Mahakarya, pameran dan latihan dari produksi pembanding. Pesanan yang masuk simpanan dan masukan produksi tidak masuk kolom itu. Perlu berarti akhir yang teramati ditambah penjualan minimum bila seluruh kekurangan ditutup oleh permintaan akhir pada harga tersisa. Kolom uang dan tambahan tidak memasukkan kelompok kosong. Angka M0 menggunakan sepuluh benih validasi, sedangkan A di sini lima benih diagnosis. Untuk M0 semua produk pembanding langsung dipakai. Minimum M0 untuk menjaga laba pada jumlah produksi yang sama adalah pembulatan ke bawah dari (C + W × E) / (harga − potongan) ditambah satu per kelompok berisi sampel.

#### Minat 65%

| Kelompok | W | Kosong A | Laku A | Akhir A | Uang kurang | Tambahan | Perlu | Laku M0 | Min. M0 | Laba M0 − W per energi |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Miner/Beginner | 1 | 0 | 3491 | 529 | 306 | 39 | 568 | 3274 | 1505 | 6 |
| Miner/Intermediate | 2 | 0 | 1711 | 59 | 518 | 47 | 106 | 1922 | 1062 | 5 |
| Miner/Advance | 3 | 0 | 1671 | 0 | 47 | 4 | 4 | 1847 | 1184 | 4 |
| Miner/Master | 5 | 0 | 1715 | 1714 | 0 | 0 | 1714 | 1929 | 1587 | 2 |
| Miner/Legendary | 6 | 0 | 1811 | 1810 | 58 | 5 | 1815 | 2346 | 2150 | 1 |
| Blacksmith/Beginner | 1 | 0 | 574 | 109 | 1358 | 67 | 176 | 3756 | 1723 | 6 |
| Blacksmith/Intermediate | 2 | 0 | 368 | 27 | 1216 | 50 | 77 | 1716 | 948 | 5 |
| Blacksmith/Advance | 3 | 0 | 340 | 18 | 702 | 25 | 43 | 1801 | 1155 | 4 |
| Blacksmith/Master | 5 | 0 | 308 | 308 | 0 | 0 | 308 | 2066 | 1702 | 2 |
| Blacksmith/Legendary | 6 | 0 | 418 | 418 | 292 | 12 | 430 | 2286 | 2095 | 1 |
| Jewelcraft/Beginner | 1 | 0 | 3334 | 518 | 118 | 16 | 534 | 3673 | 1684 | 6 |
| Jewelcraft/Intermediate | 2 | 0 | 1733 | 19 | 392 | 36 | 55 | 1816 | 1000 | 5 |
| Jewelcraft/Advance | 3 | 0 | 1244 | 0 | 159 | 15 | 15 | 1754 | 1129 | 4 |
| Jewelcraft/Master | 5 | 0 | 1794 | 1794 | 1 | 1 | 1795 | 2077 | 1710 | 2 |
| Jewelcraft/Legendary | 6 | 0 | 1946 | 1943 | 72 | 8 | 1951 | 2360 | 2159 | 1 |
| Alchemy/Beginner | 1 | 1 | 3179 | 503 | 125 | 14 | 517 | 3354 | 1540 | 6 |
| Alchemy/Intermediate | 2 | 0 | 1771 | 32 | 274 | 27 | 59 | 1938 | 1068 | 5 |
| Alchemy/Advance | 3 | 0 | 1392 | 0 | 1184 | 107 | 107 | 1856 | 1192 | 4 |
| Alchemy/Master | 5 | 0 | 1507 | 1506 | 0 | 0 | 1506 | 1930 | 1591 | 2 |
| Alchemy/Legendary | 6 | 0 | 1954 | 1953 | 193 | 18 | 1971 | 2379 | 2176 | 1 |
| Builder/Beginner | 1 | 0 | 522 | 138 | 766 | 24 | 162 | 3532 | 1621 | 6 |
| Builder/Intermediate | 2 | 0 | 278 | 30 | 404 | 10 | 40 | 1951 | 1077 | 5 |
| Builder/Advance | 3 | 0 | 240 | 6 | 908 | 20 | 26 | 1710 | 1099 | 4 |
| Builder/Master | 5 | 0 | 231 | 231 | 0 | 0 | 231 | 2213 | 1822 | 2 |
| Builder/Legendary | 6 | 0 | 203 | 203 | 222 | 4 | 207 | 2359 | 2158 | 1 |

#### Minat 25%

| Kelompok | W | Kosong A | Laku A | Akhir A | Uang kurang | Tambahan | Perlu | Laku M0 | Min. M0 | Laba M0 − W per energi |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Miner/Beginner | 1 | 0 | 3546 | 505 | 278 | 35 | 540 | 3274 | 1503 | 6 |
| Miner/Intermediate | 2 | 0 | 1694 | 45 | 311 | 27 | 72 | 1933 | 1066 | 5 |
| Miner/Advance | 3 | 0 | 796 | 3 | 2465 | 203 | 206 | 1885 | 1211 | 4 |
| Miner/Master | 5 | 0 | 669 | 666 | 307 | 25 | 691 | 1944 | 1601 | 2 |
| Miner/Legendary | 6 | 0 | 780 | 775 | 938 | 73 | 848 | 2373 | 2173 | 1 |
| Blacksmith/Beginner | 1 | 0 | 589 | 103 | 1348 | 66 | 169 | 3735 | 1714 | 6 |
| Blacksmith/Intermediate | 2 | 0 | 358 | 16 | 991 | 42 | 58 | 1742 | 960 | 5 |
| Blacksmith/Advance | 3 | 0 | 160 | 17 | 4269 | 152 | 169 | 1822 | 1169 | 4 |
| Blacksmith/Master | 5 | 0 | 119 | 119 | 219 | 10 | 129 | 2022 | 1665 | 2 |
| Blacksmith/Legendary | 6 | 0 | 162 | 162 | 654 | 23 | 185 | 2326 | 2129 | 1 |
| Jewelcraft/Beginner | 1 | 0 | 3378 | 506 | 64 | 6 | 512 | 3659 | 1680 | 6 |
| Jewelcraft/Intermediate | 2 | 0 | 1541 | 30 | 664 | 56 | 86 | 1817 | 1004 | 5 |
| Jewelcraft/Advance | 3 | 0 | 528 | 0 | 1894 | 174 | 174 | 1710 | 1098 | 4 |
| Jewelcraft/Master | 5 | 0 | 575 | 575 | 428 | 35 | 610 | 2046 | 1684 | 2 |
| Jewelcraft/Legendary | 6 | 0 | 719 | 718 | 1136 | 94 | 812 | 2301 | 2107 | 1 |
| Alchemy/Beginner | 1 | 1 | 3226 | 469 | 186 | 22 | 491 | 3412 | 1567 | 6 |
| Alchemy/Intermediate | 2 | 0 | 1571 | 51 | 16 | 2 | 53 | 1960 | 1081 | 5 |
| Alchemy/Advance | 3 | 0 | 570 | 0 | 2666 | 255 | 255 | 1798 | 1157 | 4 |
| Alchemy/Master | 5 | 0 | 585 | 584 | 412 | 37 | 621 | 1950 | 1606 | 2 |
| Alchemy/Legendary | 6 | 1 | 668 | 667 | 1171 | 96 | 763 | 2430 | 2225 | 1 |
| Builder/Beginner | 1 | 0 | 558 | 144 | 458 | 17 | 161 | 3479 | 1596 | 6 |
| Builder/Intermediate | 2 | 0 | 315 | 29 | 15 | 1 | 30 | 1839 | 1013 | 5 |
| Builder/Advance | 3 | 0 | 127 | 6 | 2873 | 65 | 71 | 1706 | 1098 | 4 |
| Builder/Master | 5 | 0 | 66 | 66 | 144 | 5 | 71 | 2160 | 1777 | 2 |
| Builder/Legendary | 6 | 1 | 69 | 69 | 302 | 10 | 79 | 2406 | 2205 | 1 |

### Kesetaraan dan syarat bersama

Batas kas 1,02 per energi sama dengan 30% rata-rata upah 1/2/3/5/6. Kas memasukkan biaya kegiatan dan jasa serta mengeluarkan upah dari pembilang. Energi hanya untuk produksi dan jasa. Kesetaraan tidak dinilai per tingkat. Kolom tambah mengukur berapa uang yang perlu masuk ke profesi itu agar berjarak paling jauh 1,02 dari pemimpin bila pemimpin tetap. Kolom keluar mengukur sisi sebaliknya terhadap profesi terbawah bila yang terbawah tetap. Untuk memperoleh angka bulat kalikan selisih berlebih dengan energi profesi itu dan bulatkan ke atas. Tabel menjumlahkan kebutuhan per pasar. Kolom unit memakai stok pembanding termahal untuk menutup tambah, hingga persediaan habis. Kolom kurang menghitung pasar yang masih kekurangan stok itu.

| Minat | Profesi | Kas/E A | Tambah | Keluar | Unit | Kurang | Kas/E M0 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 65% | Miner | -1,82 | 3701 | 3764 | 141 | 5 | -2,31 |
| 65% | Blacksmith | -1,00 | 2855 | 3823 | 79 | 1 | -2,32 |
| 65% | Jewelcraft | -1,39 | 4197 | 2849 | 198 | 6 | -2,30 |
| 65% | Alchemy | -1,29 | 4302 | 3004 | 242 | 4 | -2,32 |
| 65% | Builder | -1,12 | 2433 | 5146 | 50 | 0 | -2,33 |
| 25% | Miner | -1,04 | 2756 | 3463 | 225 | 1 | -2,32 |
| 25% | Blacksmith | -1,37 | 5235 | 1516 | 166 | 1 | -2,31 |
| 25% | Jewelcraft | -1,05 | 2781 | 3876 | 216 | 4 | -2,30 |
| 25% | Alchemy | -1,07 | 1158 | 5683 | 80 | 1 | -2,32 |
| 25% | Builder | -1,43 | 6017 | 1899 | 135 | 0 | -2,33 |

Setiap pembelian menaikkan kas penjual sebesar harga dikurangi potongan dan menurunkan kas pembeli sebesar harga. Satu pembelian bisa membantu dua sisi dan sekaligus membayar biaya resep. Jangan menjumlahkan kebutuhan kesetaraan dengan kebutuhan insentif. Tabel menguji satu sisi pada satu waktu. Uji keenam syarat bersama memakai transaksi nyata pada model, termasuk uang keluar. Kolom lama demandFloor tentang daya tahan alat di arsip hanya berlaku pada A, S dan P.

**Sampel kosong.** Kelompok yang tercatat dengan energi nol gagal. Pada D, seorang Beginner bisa langsung bekerja di L1 untuk ujian lalu pindah ke Intermediate tanpa pernah memproduksi lintas. Bila ia satu-satunya Beginner, E = 0 selamanya untuk kelompok itu. Penjualan tambahan tidak mengubah penyebut. Mulai K, pemain perlu menyelesaikan satu produksi di tahap keahliannya sebelum ujian. Kelompok lama dan baru tetap dihitung. Pada 10 pasar kecil M0, 10 sampai 12 kelompok muncul. Pemain awal hanya Beginner dan Legendary. Tingkat yang belum pernah muncul tidak membentuk kelompok sejak TASK-021. Tidak ada kemustahilan umum pada pasar kecil.

## Rancangan yang lolos, usulan aturan M0–M2

1. Pemain tetap memakai salah satu dari lima profesi dan kedua cabangnya. Satu energi menghasilkan 7 komponen dasar. Pilih cabang berstok paling sedikit per unit. Hentikan produksi dasar jika stok kedua cabang bersama sudah mencapai 7 per akun sebelum satu aksi. Setiap komponen dijual satuan seharga 2. Setiap penjualan memotong 1 dari penjual. Untuk produk dasar tidak ada jaminan laku.
2. Pemain memilih tahap dengan peluang yang sama seperti A. Papan meminta satu paket pada tahap yang dapat dikerjakan, tanpa premi tingkat. Tanpa pesanan atau masukan, niat tetap dihitung gagal. Pekerja boleh mencoba produksi dasar. Satu paket memerlukan satu energi dan dua komponen dasar dari dua pemasok asli. Miner membeli ekstraktan dan komponen tambang, Blacksmith membeli logam dan komponen bengkel, Jewelcraft membeli kristal dan komponen presisi, Alchemy membeli mineral murni dan komponen industri, Builder membeli kristal potong dan pengikat. Dua pembelian masukan dan satu penjualan akhir membakar 3 uang. Tidak ada pembeli sistem.
3. Asumsi utama mengikuti pengejaran quest oleh semua pemain aktif di A, kini dengan persetujuan mengeluarkan uang untuk kontribusi desa. Pada kesempatan graf, pemesan menyisihkan 4 × 12 = 48 sampai 12 paket per pekan jika tersisa setidaknya 70 uang bebas. Beberapa bagian bisa menunggu sekaligus. Kiriman langsung dipakai. Pemasok lebih dahulu memenuhi pesanan khusus, lalu desa dari profesi lain dengan kas perdagangan kumulatif tertinggi saat itu. Urutan masuk memecahkan seri. Pekerja bergantian memakai dua cabangnya untuk pesanan bebas. Aturan memengaruhi urutan pembelian saja, tanpa mengubah kas secara langsung atau membaca ambang uji.
4. Quest mingguan memberi hadiah setelah 5 kerja non-dasar pada pekan itu dan kontribusi lengkap. Pesanan yang sudah dibuat bisa selesai kemudian. Pada akhir jendela, pemesan menerima kembali semua uang untuk barang yang belum dikirim. Barang terkirim tetap dibayar meski quest tidak selesai. Kas yang dicadangkan tetap masuk jumlah uang beredar. Dana bebas tidak boleh negatif.
5. Latihan saat mengambil upah sebelum Legendary dan pameran setelah produksi masing-masing dapat memesan satu paket per pekan. Minat tetap 65% atau 25%, nilai pribadi 0,5–1,5 dan keputusan beli menuntut manfaat setidaknya sama dengan harga. Bonus latihan 24 EXP, pameran 54 poin. Manfaat tidak dibayar sebagai uang. Asumsi kesediaan membeli untuk quest diuji terpisah dengan undian independen. Kontrol A mempertahankan pemakaian alat L3 berulang. M menggantinya dengan paket sekali pakai.
6. Ujian menjadi satu pekerjaan berbayar sesuai tahap ujian. Rumah dan spesialti masing-masing memesan satu paket bila penyedia berbeda profesi. Model hanya menghitung pengiriman spesialti, tanpa menerapkan efeknya. Tidak ada biaya rumah tambahan, perbaikan atau penggabungan. Boss dan Mahakarya memerlukan satu paket dari salah satu pemasok, menggantikan lima pasokan. Peluang niat lama dan syarat bahan langka Mahakarya tetap. Energi boss dibebankan saat memesan. Dampak terhadap kesulitan, mutu, kepuasan dan waktu tunggu belum teruji. Pasar tanpa Builder bisa menyelesaikan sebagian rantai karena tahap tinggi menerima komponen dasar. Ini mengubah ketergantungan lama.

## Validasi pada benih baru

Masing-masing sel syarat menyatakan banyaknya pasar yang lulus dari 10 benih. Kolom 6/6 adalah jumlah pasar yang sekaligus lulus keenamnya. Kolom syarat memakai kelulusan di seluruh benih untuk ukuran tersebut.

| Model | Minat | Pemain | uang | event | pasar | barang | setara | insentif | Syarat | 6/6 | Builder rata-rata | Terendah |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 65% | 10 | 10 | 10 | 10 | 0 | 0 | 0 | 3/6 | 0 | 41,6% | 36,6% |
| A | 65% | 50 | 10 | 10 | 10 | 0 | 0 | 0 | 3/6 | 0 | 51,5% | 47,3% |
| A | 65% | 100 | 10 | 10 | 10 | 0 | 0 | 0 | 3/6 | 0 | 50,6% | 48,2% |
| M0 | 65% | 10 | 10 | 10 | 10 | 10 | 10 | 10 | 6/6 | 10 | 96,8% | 94,2% |
| M0 | 65% | 50 | 10 | 10 | 10 | 10 | 10 | 10 | 6/6 | 10 | 98,1% | 95,9% |
| M0 | 65% | 100 | 10 | 10 | 10 | 10 | 10 | 10 | 6/6 | 10 | 97,8% | 96,1% |
| M1 | 65% | 10 | 10 | 10 | 10 | 10 | 10 | 10 | 6/6 | 10 | 96,7% | 94,3% |
| M1 | 65% | 50 | 10 | 10 | 10 | 10 | 10 | 10 | 6/6 | 10 | 98,3% | 96,5% |
| M1 | 65% | 100 | 10 | 10 | 10 | 10 | 10 | 10 | 6/6 | 10 | 98,3% | 96,3% |
| M2 | 65% | 10 | 10 | 10 | 10 | 10 | 10 | 10 | 6/6 | 10 | 97,4% | 95,2% |
| M2 | 65% | 50 | 10 | 10 | 10 | 10 | 10 | 10 | 6/6 | 10 | 97,0% | 95,9% |
| M2 | 65% | 100 | 10 | 10 | 10 | 10 | 10 | 10 | 6/6 | 10 | 98,4% | 96,3% |
| A | 25% | 10 | 10 | 10 | 10 | 0 | 1 | 0 | 3/6 | 0 | 40,8% | 35,2% |
| A | 25% | 50 | 10 | 10 | 10 | 0 | 1 | 0 | 3/6 | 0 | 44,5% | 42,0% |
| A | 25% | 100 | 10 | 10 | 10 | 0 | 0 | 0 | 3/6 | 0 | 44,2% | 42,5% |
| M0 | 25% | 10 | 10 | 10 | 10 | 10 | 10 | 10 | 6/6 | 10 | 97,3% | 94,8% |
| M0 | 25% | 50 | 10 | 10 | 10 | 10 | 10 | 10 | 6/6 | 10 | 97,1% | 95,8% |
| M0 | 25% | 100 | 10 | 10 | 10 | 10 | 10 | 10 | 6/6 | 10 | 98,0% | 96,1% |
| M1 | 25% | 10 | 10 | 10 | 10 | 10 | 10 | 10 | 6/6 | 10 | 97,3% | 95,6% |
| M1 | 25% | 50 | 10 | 10 | 10 | 10 | 10 | 10 | 6/6 | 10 | 97,5% | 95,7% |
| M1 | 25% | 100 | 10 | 10 | 10 | 10 | 10 | 10 | 6/6 | 10 | 97,2% | 95,9% |
| M2 | 25% | 10 | 10 | 10 | 10 | 10 | 10 | 10 | 6/6 | 10 | 97,1% | 94,8% |
| M2 | 25% | 50 | 10 | 10 | 10 | 10 | 10 | 10 | 6/6 | 10 | 97,2% | 96,0% |
| M2 | 25% | 100 | 10 | 10 | 10 | 10 | 10 | 10 | 6/6 | 10 | 97,0% | 96,0% |

| Model | Minat | Laku Builder gabungan unit | Builder ≥60% | Laku min. semua | Niat minimum | Selisih maks. | Gagal vs upah | Drift min. | Drift maks. | Porsi pasar min. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 65% | 50,4% | 0/30 | 36,6% | 21,7% | 5,02 | 191/606 | -4,3% | 11,4% | 57,1% |
| M0 | 65% | 97,8% | 30/30 | 94,2% | 53,6% | 0,68 | 0/606 | -14,0% | 0,6% | 78,5% |
| M1 | 65% | 98,2% | 30/30 | 94,3% | 59,1% | 0,68 | 0/606 | -14,2% | 0,6% | 78,5% |
| M2 | 65% | 97,9% | 30/30 | 94,5% | 52,9% | 0,78 | 0/606 | -13,4% | 1,8% | 78,5% |
| A | 25% | 44,1% | 0/30 | 35,2% | 26,6% | 5,86 | 377/606 | 2,0% | 13,0% | 56,1% |
| M0 | 25% | 97,7% | 30/30 | 94,4% | 57,0% | 0,68 | 0/606 | -15,0% | -2,9% | 79,6% |
| M1 | 25% | 97,3% | 30/30 | 94,5% | 58,6% | 0,50 | 0/606 | -15,0% | -3,5% | 79,2% |
| M2 | 25% | 97,1% | 30/30 | 94,2% | 51,0% | 0,51 | 0/606 | -15,0% | -3,5% | 79,3% |

Setiap kandidat memakai upah 1/2/3/5/6, potongan 1 dan anggaran event 0. Harga 12/13/14 memberi laba resep 7/8/9 per energi. Hanya tiga titik ini diuji bersama dalam validasi. Tidak ada interpolasi. Seluruh kandidat mengubah aturan sekaligus. Uji ini tidak memisahkan kontribusi kausal tiap perubahan.

### Biaya, pembelian dan penyelesaian

Jumlah per akun selama lima pekan, dibulatkan ke uang terdekat. Kas/E memakai rata-rata pasar tanpa upah. Belanja menghitung uang yang berpindah ke penjual sebelum potongan. Ke Builder memasukkan produk dan jasa. Belanja desa bisa juga masuk kolom Builder. Saldo akhir mencerminkan seluruh arus termasuk upah. Pesanan yang dibatalkan tidak termasuk belanja.

| Model | Minat | Profesi | Laku | Belanja | Ke Builder | Desa | Kas/E | Saldo akhir |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 65% | Miner | 85,8% | 1433 | 574 | 0 | -1,70 | 294 |
| A | 65% | Blacksmith | 59,3% | 948 | 343 | 0 | -1,50 | 260 |
| A | 65% | Jewelcraft | 83,9% | 1323 | 40 | 0 | -1,15 | 329 |
| A | 65% | Alchemy | 83,3% | 1296 | 42 | 0 | -1,35 | 311 |
| A | 65% | Builder | 47,9% | 1077 | 40 | 0 | -0,96 | 318 |
| M0 | 65% | Miner | 97,1% | 942 | 311 | 601 | -2,31 | 261 |
| M0 | 65% | Blacksmith | 97,2% | 945 | 303 | 604 | -2,32 | 258 |
| M0 | 65% | Jewelcraft | 97,9% | 948 | 163 | 610 | -2,30 | 261 |
| M0 | 65% | Alchemy | 97,5% | 949 | 179 | 606 | -2,32 | 260 |
| M0 | 65% | Builder | 97,5% | 956 | 0 | 619 | -2,33 | 259 |
| M1 | 65% | Miner | 97,4% | 994 | 325 | 649 | -2,33 | 263 |
| M1 | 65% | Blacksmith | 97,6% | 1015 | 314 | 663 | -2,28 | 258 |
| M1 | 65% | Jewelcraft | 97,7% | 1007 | 174 | 661 | -2,31 | 260 |
| M1 | 65% | Alchemy | 97,2% | 1011 | 189 | 659 | -2,31 | 262 |
| M1 | 65% | Builder | 97,8% | 1003 | 0 | 664 | -2,35 | 261 |
| M2 | 65% | Miner | 97,1% | 1067 | 342 | 710 | -2,31 | 262 |
| M2 | 65% | Blacksmith | 97,2% | 1073 | 328 | 715 | -2,32 | 257 |
| M2 | 65% | Jewelcraft | 97,5% | 1063 | 182 | 711 | -2,31 | 261 |
| M2 | 65% | Alchemy | 97,5% | 1070 | 202 | 710 | -2,29 | 262 |
| M2 | 65% | Builder | 97,6% | 1054 | 0 | 712 | -2,36 | 264 |
| A | 25% | Miner | 78,6% | 1140 | 440 | 0 | -1,32 | 351 |
| A | 25% | Blacksmith | 52,6% | 800 | 284 | 0 | -1,64 | 253 |
| A | 25% | Jewelcraft | 77,0% | 1057 | 39 | 0 | -0,86 | 376 |
| A | 25% | Alchemy | 76,1% | 1031 | 38 | 0 | -1,14 | 370 |
| A | 25% | Builder | 43,2% | 930 | 40 | 0 | -1,07 | 287 |
| M0 | 25% | Miner | 97,3% | 947 | 300 | 646 | -2,32 | 262 |
| M0 | 25% | Blacksmith | 97,1% | 945 | 291 | 645 | -2,31 | 256 |
| M0 | 25% | Jewelcraft | 97,6% | 946 | 166 | 650 | -2,30 | 260 |
| M0 | 25% | Alchemy | 97,8% | 949 | 189 | 648 | -2,32 | 264 |
| M0 | 25% | Builder | 97,5% | 946 | 0 | 658 | -2,33 | 260 |
| M1 | 25% | Miner | 97,6% | 1012 | 314 | 705 | -2,33 | 260 |
| M1 | 25% | Blacksmith | 97,7% | 1013 | 302 | 706 | -2,31 | 257 |
| M1 | 25% | Jewelcraft | 97,5% | 1015 | 180 | 711 | -2,29 | 258 |
| M1 | 25% | Alchemy | 97,5% | 1000 | 198 | 696 | -2,32 | 265 |
| M1 | 25% | Builder | 97,3% | 995 | 0 | 707 | -2,33 | 262 |
| M2 | 25% | Miner | 97,1% | 1061 | 327 | 755 | -2,35 | 262 |
| M2 | 25% | Blacksmith | 97,4% | 1069 | 320 | 760 | -2,31 | 257 |
| M2 | 25% | Jewelcraft | 97,4% | 1067 | 193 | 760 | -2,30 | 257 |
| M2 | 25% | Alchemy | 98,0% | 1076 | 219 | 762 | -2,30 | 262 |
| M2 | 25% | Builder | 97,1% | 1060 | 0 | 767 | -2,33 | 261 |

| Model | Minat | Paket dibayar | Batal | Bagian desa | Latihan | Pameran | Quest selesai | Boss selesai/niat | Karya selesai/niat |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 65% | 0 | 0 | 0 | 0 | 0 | 91,1% | 1694/1697 | 771/958 |
| M0 | 65% | 94798 | 12400 | 85,5% | 3967 | 5230 | 78,5% | 1700/1700 | 741/971 |
| M1 | 65% | 94668 | 11940 | 85,7% | 3794 | 5230 | 77,9% | 1718/1718 | 724/950 |
| M2 | 65% | 94705 | 11326 | 85,9% | 3672 | 5230 | 77,5% | 1684/1684 | 752/979 |
| A | 25% | 0 | 0 | 0 | 0 | 0 | 90,1% | 1685/1689 | 759/958 |
| M0 | 25% | 94661 | 8357 | 91,5% | 1522 | 1960 | 83,5% | 1686/1686 | 765/975 |
| M1 | 25% | 94779 | 8127 | 91,5% | 1471 | 1960 | 84,0% | 1696/1696 | 753/963 |
| M2 | 25% | 94804 | 7736 | 91,7% | 1397 | 1960 | 83,5% | 1691/1691 | 748/963 |

Latihan dan pameran di tabel menghitung paket baru saja. A tidak mempunyai paket. Penyebut quest ialah 8000 kesempatan pemain × pekan, termasuk yang tidak mencapai target pekerjaan. Batal berarti pesanan yang belum dikirim pada akhir pengamatan, bukan penolakan pembeli.

### Kepekaan terhadap kesediaan mengambil quest berbiaya

Uji pada M0, memakai sepuluh benih yang sama. Baris 100% mengambil hasil validasi. Persentase kesediaan merupakan peluang per akun. Jumlah aktual berfluktuasi. Pemain yang menolak tetap dapat mengambil upah, memproduksi, menjual atau membeli untuk kegiatan sukarela. Uji ini tidak mengubah minat terhadap latihan dan pameran.

| Bersedia | Minat | Sehat | Builder laku | Builder ≥60% | Quest selesai | uang | event | pasar | barang | setara | insentif |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 100% | 65% | 30/30 | 97,5% | 30/30 | 78,5% | 30 | 30 | 30 | 30 | 30 | 30 |
| 100% | 25% | 30/30 | 97,5% | 30/30 | 83,5% | 30 | 30 | 30 | 30 | 30 | 30 |
| 90% | 65% | 16/30 | 97,2% | 30/30 | 77,5% | 30 | 30 | 30 | 30 | 16 | 30 |
| 90% | 25% | 10/30 | 96,5% | 30/30 | 84,3% | 30 | 30 | 30 | 29 | 10 | 30 |
| 75% | 65% | 1/30 | 95,4% | 30/30 | 64,1% | 30 | 30 | 30 | 25 | 1 | 30 |
| 75% | 25% | 0/30 | 94,9% | 30/30 | 66,4% | 28 | 30 | 30 | 21 | 0 | 30 |
| 65% | 65% | 1/30 | 94,3% | 30/30 | 49,9% | 29 | 30 | 30 | 13 | 1 | 30 |
| 65% | 25% | 0/30 | 94,0% | 30/30 | 51,4% | 26 | 30 | 30 | 9 | 0 | 30 |
| 50% | 65% | 0/30 | 92,7% | 30/30 | 29,1% | 15 | 30 | 30 | 0 | 0 | 30 |
| 50% | 25% | 0/30 | 92,1% | 30/30 | 28,6% | 9 | 30 | 30 | 0 | 0 | 30 |
| 25% | 65% | 0/30 | 86,6% | 30/30 | 6,0% | 1 | 30 | 30 | 0 | 0 | 30 |
| 25% | 25% | 0/30 | 83,7% | 29/30 | 4,3% | 1 | 30 | 30 | 0 | 0 | 30 |
| 0% | 65% | 0/30 | 73,6% | 29/30 | 0,0% | 0 | 30 | 30 | 0 | 0 | 28 |
| 0% | 25% | 0/30 | 60,9% | 22/30 | 0,0% | 0 | 30 | 30 | 0 | 0 | 20 |

### Skenario buruk

Setiap sel memuat pasar sehat dibanding jumlah kasus. Event biasa dan harian memakai batas 30 uang per event, terpisah dari harian beranggaran nol. Timpang dan kosong memakai 50 akun. Ganda menambah satu akun per profesi. Lolos enam syarat agregat tidak membuktikan keamanan dari penyalahgunaan akun.

| Skenario | A 65% | M0 65% | M1 65% | M2 65% | A 25% | M0 25% | M1 25% | M2 25% |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| baru | 0/30 | 0/30 | 0/30 | 0/30 | 0/30 | 0/30 | 0/30 | 0/30 |
| legendary | 0/30 | 22/30 | 22/30 | 22/30 | 0/30 | 24/30 | 25/30 | 24/30 |
| duaTingkat | 0/30 | 30/30 | 30/30 | 30/30 | 0/30 | 30/30 | 30/30 | 30/30 |
| ganda | 0/30 | 30/30 | 30/30 | 29/30 | 0/30 | 30/30 | 30/30 | 30/30 |
| work | 0/30 | 0/30 | 0/30 | 0/30 | 0/30 | 0/30 | 0/30 | 0/30 |
| harian | 0/30 | 30/30 | 30/30 | 30/30 | 0/30 | 30/30 | 30/30 | 30/30 |
| jarang | 0/30 | 0/30 | 0/30 | 0/30 | 0/30 | 0/30 | 0/30 | 0/30 |
| timpang | 0/10 | 0/10 | 0/10 | 0/10 | 0/10 | 0/10 | 0/10 | 0/10 |
| kosong | 0/10 | 0/10 | 0/10 | 0/10 | 0/10 | 0/10 | 0/10 | 0/10 |
| event biasa | 0/30 | 30/30 | 30/30 | 30/30 | 0/30 | 30/30 | 30/30 | 30/30 |
| event harian | 0/30 | 10/30 | 10/30 | 10/30 | 0/30 | 10/30 | 10/30 | 10/30 |

| Skenario M0 | Minat | Kasus | uang | event | pasar | barang | setara | insentif |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| baru | 65% | 30 | 0 | 30 | 30 | 30 | 27 | 30 |
| baru | 25% | 30 | 0 | 30 | 30 | 30 | 27 | 30 |
| legendary | 65% | 30 | 22 | 30 | 30 | 29 | 30 | 30 |
| legendary | 25% | 30 | 24 | 30 | 30 | 30 | 30 | 30 |
| duaTingkat | 65% | 30 | 30 | 30 | 30 | 30 | 30 | 30 |
| duaTingkat | 25% | 30 | 30 | 30 | 30 | 30 | 30 | 30 |
| ganda | 65% | 30 | 30 | 30 | 30 | 30 | 30 | 30 |
| ganda | 25% | 30 | 30 | 30 | 30 | 30 | 30 | 30 |
| work | 65% | 30 | 0 | 30 | 0 | 0 | 30 | 0 |
| work | 25% | 30 | 0 | 30 | 0 | 0 | 30 | 0 |
| harian | 65% | 30 | 30 | 30 | 30 | 30 | 30 | 30 |
| harian | 25% | 30 | 30 | 30 | 30 | 30 | 30 | 30 |
| jarang | 65% | 30 | 0 | 30 | 30 | 30 | 18 | 30 |
| jarang | 25% | 30 | 0 | 30 | 30 | 28 | 22 | 30 |
| timpang | 65% | 10 | 5 | 10 | 10 | 0 | 0 | 10 |
| timpang | 25% | 10 | 8 | 10 | 10 | 0 | 0 | 10 |
| kosong | 65% | 10 | 10 | 10 | 10 | 0 | 0 | 0 |
| kosong | 25% | 10 | 10 | 10 | 10 | 0 | 0 | 0 |
| event biasa | 65% | 30 | 30 | 30 | 30 | 30 | 30 | 30 |
| event biasa | 25% | 30 | 30 | 30 | 30 | 30 | 30 | 30 |
| event harian | 65% | 30 | 24 | 10 | 30 | 30 | 30 | 30 |
| event harian | 25% | 30 | 24 | 10 | 30 | 30 | 30 | 30 |

## Dampak terhadap dokumen jika dipilih PO

- GAME-056/057/059/062 dan GAME-231. Upah bertingkat dan cara pengukuran tetap. Harga kontrak seragam mengurangi ciri ekonomi tiap profesi. Penjualan resep membayar lebih dari upah, tetapi belanja quest membuat arus perdagangan bersih negatif. Potongan pasar tetap keluar dari peredaran.
- GAME-121/126–128/137/140/155/162–165/176–183/206–208/228/243–246/281–285/296/321–340/401–406/459–461. Dua pemasok tetap, jenis produk, umur struktur, aturan masukan, spesialti, perbaikan, mutu dan hubungan antartahap berubah besar. Tinjau OS-LOOP-001 dan OS-LOOP-002 melalui CR sebelum mengubah baseline, terutama OQ-027/028/029/035/036/052/059.
- GAME-522–526/547–551/642/653/684–687/690/694/697/702/933–934/968–970. Harga tetap, pencadangan, prioritas, pengiriman bertahap, konsumsi desa, penyederhanaan ujian dan kegiatan akhir serta hadiah awal perlu keputusan. Periksa juga GAME-223–225/443/763/771 untuk latihan dan pameran setelah GDD.
- Belum ada persetujuan mekanisme dan parameter ini. Perlu bukti minat membayar, durasi antrean, arus saldo jangka panjang, dampak hitungan transaksi per unit dan risiko manipulasi antrean oleh kelompok akun. Tidak ada perubahan dokumen acuan atau register. Interpretasi stok GAME-062, biaya GAME-970/379, rincian ujian GAME-686/690/694, OQ-022 dan OQ-030 tetap memerlukan keputusan sesuai jalur proyek.
