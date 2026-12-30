# TASK-030, uji tiga produk Builder

## Ukuran yang ditetapkan sebelum uji

Eksplorasi setelah G1. GDD 1.0 pada origin/main fdd4ad2, khususnya Bab 02, 06, 08, 09, 14, 17, 12 serta OS-GDD-002/003. Perubahan memerlukan CR. Semua angka baru di [parameter.json](parameter.json) adalah asumsi. Kontrol A TASK-026 memakai mesin TASK-027. Lima profesi, tanpa proyek desa, struktur dan alat produksi pemain bertahan 4 + 1 + 4 + 1 pemakaian termasuk perbaikan. Hadiah awal, perbaikan dan pengaruh mutu sama dengan A.

- Enam syarat TASK-021 tetap. Setelah pekan pembuka, perubahan uang selama empat pekan paling besar 20% dan komitmen event paling besar 5% dari saldo akhir pekan pembuka. Sedikitnya 10% transaksi uang ialah jual beli barang antarorang. Kedua cabang tiap profesi harus laku, dengan penjualan minimal 60% semua unit produksi dan minimal 50% niat produksi non-dasar tercapai di tahap tujuan. Rentang kas perdagangan dan jasa per energi paling besar 30% upah rata-rata. Setiap kelompok profesi dan keahlian harus mengalahkan upah pada tahap pembanding, termasuk biaya stok sisa. Kelompok kosong gagal. Uji utama hanya pasar 50 dan 100, wajib lolos semua benih dan kedua minat. Sepuluh pemain terpisah.
- Manfaat tambahan harus lebih tinggi dari harga, dengan sisa kas minimal sebesar cadangan A. Nilai yang sama cukup untuk menolak. K mengukur tambahan uang harapan untuk pilihan berisiko setelah melihat petunjuk dibanding tanpa K. B memakai penerimaan setelah potongan per unit yang diproduksi sejauh ini, termasuk nol untuk stok sisa, dikali proyeksi unit ekstra dari laju produksi pribadi selama lima pekan ke depan. P memakai nilai kesenangan pribadi yang turun per koleksi. Nilai ini tidak masuk uang. Laporkan juga penerimaan nyata, terpisah dari perkiraan. Pendapatan tambahan B hanya dari unit ekstra terjual, sehingga ini batas optimistis bila unit itu menggusur unit biasa.
- Risiko terasa wajib bila selisih melebihi 10% per pasar. Untuk K, bandingkan hadiah dikurangi harga K dengan seluruh upah untuk aksi yang sama tanpa K. Untuk B, bandingkan unit ekstra dengan hasil biasa pada pekerjaan yang sama setelah pemasangan. P tidak menambah kekuatan. Satu pekerjaan tambahan per sepuluh pekerjaan cukup terlihat dalam satu pekan bermain. Ini tanda peringatan, bukan hasil wawancara. Periksa juga hasil menurut profesi dan pasar tanpa barang. Builder terlalu unggul bila kas per energi Builder melampaui yang terendah dari empat profesi lain lebih dari toleransi GAME-231 tadi. Ini menangkap arah ketimpangan.
- Lima benih lama per pasar untuk penalaan. Bekukan maksimal tiga pilihan sebelum membuka sepuluh benih baru. Dahulukan jumlah pasar sehat, lalu jumlah yang memenuhi target Builder dan uang bersama, jumlah syarat yang lolos, sedikitnya peringatan, penalti TASK-022 dan urutan daftar. Gunakan kedua minat latihan dan pameran secara setara. Minat dekorasi diundi terpisah. Uji panjang merupakan diagnosis terpisah. Jangan menilai 16 pekan dengan ambang empat pekan.
- Uji setiap kasus dua kali. Bandingkan juga kontrol terhadap model lama. Catat kegagalan, termasuk setiap pelanggaran batas uang. Penjualan antarpemain hanya memindahkan saldo setelah potongan. Tidak ada pembeli sistem.

## Pelaksanaan

ide lulus neraca, nonnegativitas dan determinisme. 240 kasus × 2 dengan 6 pekerja.

8 pilihan. KBP teratas, sehat 0/20, Builder dan uang 18/20, total 62/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak 0.

stok lulus neraca, nonnegativitas dan determinisme. 2880 kasus × 2 dengan 6 pekerja.

96 pilihan. S80 teratas, sehat 0/20, Builder dan uang 8/20, total 48/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak 0.

Pada A, 47,3% unit Builder laku. K sendiri mencapai 58,0%, B 50,8%, P 51,1%, KB 60,7%, KP 61,1%, BP 54,3% dan KBP 63,0%. KBP memenuhi 39,6% niat produksi Builder. S80 menaikkan penjualan ke 84,3% tetapi niat turun ke 23,6%. Uang pada 100 pemain tumbuh sampai 47,5%. Batas stok absolut mengurangi produksi, transaksi dan potongan pasar. Putaran skala menguji stok per produsen, harga dan frekuensi cerita.

skala lulus neraca, nonnegativitas dan determinisme. 2880 kasus × 2 dengan 6 pekerja.

96 pilihan. R56 teratas, sehat 0/20, Builder dan uang 20/20, total 67/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak 0.

R56 menjual rata-rata 68,0% keluaran Builder. Niat yang terpenuhi 34,9%. Hanya 7 dari 1.920 kasus utama kelompok skala yang lolos perputaran barang. Selanjutnya R56 dengan uang muka B dan P, masa tunggu, stok, energi tempa, tambahan harga dan kekuatan bengkel yang berbeda.

pesan lulus neraca, nonnegativitas dan determinisme. 1920 kasus × 2 dengan 6 pekerja.

64 pilihan. O49 teratas, sehat 0/20, Builder dan uang 20/20, total 63/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak 0.

O49 mencapai 71,2% laku tetapi hanya 34,7% niat. Pada 50 pemain, minat 65%, benih 17, dari 326 pesanan B/P termasuk pengulangan, 104 terkirim, 222 kedaluwarsa. Banyak Builder dapat mengejar pesanan yang sama ketika bahan kosong. Uji satu kesempatan per jenis barang per langkah dan prioritas stok dasar kedua pemasok saat dicari. Harga K 4 dan hadiah 7 menguji penolakan pada petunjuk lemah.

giliran lulus neraca, nonnegativitas dan determinisme. 1920 kasus × 2 dengan 6 pekerja.

64 pilihan. G2 teratas, sehat 0/20, Builder dan uang 20/20, total 67/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak 0.

G2 memenuhi 57,1% niat produksi Builder tetapi Blacksmith menjual 58,5% dan memenuhi 44,3% niat. Builder terlalu unggul pada 17/20. Perputaran lolos 172 kali, kesetaraan 63 dan insentif hanya sekali dari 1.280 kasus utama. Putaran harga menguji kenaikan harga keluaran non-dasar Miner, Jewelcraft, Alchemy serta Blacksmith, stok, premi kelangkaan, urutan pasokan dan hadiah K.

harga lulus neraca, nonnegativitas dan determinisme. 1920 kasus × 2 dengan 6 pekerja.

64 pilihan. H22 teratas, sehat 0/20, Builder dan uang 20/20, total 70/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak 0.

H22 menaikkan penjualan Builder menjadi 74,1% dan memenuhi 58,6% niat. Blacksmith masih menjual 58,0% dan memenuhi 42,6% niat. Pada enam kelompok pertama, hanya 27 dari 7.840 kasus utama lolos insentif dan tidak satu pun di antaranya lolos perputaran. Uji terakhir membatasi stok alat di bawah L3 dengan jumlah yang laku selama tiga atau tujuh hari ditambah cadangan, tetap di bawah plafon per produsen. Bandingkan dengan H22 dan hitung hambatan penjualan dengan volume, harga dan niat tetap.

riwayat lulus neraca, nonnegativitas dan determinisme. 1920 kasus × 2 dengan 6 pekerja.

64 pilihan. J49 teratas, sehat 0/20, Builder dan uang 20/20, total 64/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak 0.

J62 lolos semua kecuali kesetaraan pada 100 pemain, minat 65%, benih 43. J52 lolos semua kecuali barang pada benih 211. Pada minat 25%, seluruh 4.560 kasus utama penalaan dan pembandingan ide gagal mengalahkan upah pada sedikitnya empat kelompok profesi dan keahlian. Batas ini berlaku pada ruang uji tersebut. Hentikan penalaan di sini. Ambil satu pemenang tiap kelompok penalaan, urutkan dengan cara yang sama, lalu bekukan tiga teratas. Kandidat pertama menjadi acuan penguraian kontribusi dan uji panjang, apa pun hasil validasinya.

Sebelum validasi, Codex membekukan H22, R56, G2.

validasi lulus neraca, nonnegativitas dan determinisme. 2800 kasus × 2 dengan 6 pekerja.

A minat 65%, sehat 0/20. Rata-rata laku Builder 50,16%.

A minat 25%, sehat 0/20. Rata-rata laku Builder 44,84%.

H22 minat 65%, sehat 0/20. Rata-rata laku Builder 75,76%.

H22 minat 25%, sehat 0/20. Rata-rata laku Builder 73,12%.

R56 minat 65%, sehat 0/20. Rata-rata laku Builder 69,42%.

R56 minat 25%, sehat 0/20. Rata-rata laku Builder 67,77%.

G2 minat 65%, sehat 0/20. Rata-rata laku Builder 73,41%.

G2 minat 25%, sehat 0/20. Rata-rata laku Builder 70,53%.

urai lulus neraca, nonnegativitas dan determinisme. 1020 kasus × 2 dengan 6 pekerja.

panjang lulus neraca, nonnegativitas dan determinisme. 360 kasus × 2 dengan 6 pekerja.

## Bukti dari arsip

Total 17.860 kasus di sepuluh arsip, masing-masing dua kali. Uji ide dan penalaan mencakup 13.680 kasus dari 456 konfigurasi termasuk kontrol, dengan 17, 43, 89, 131, 211. Dari 9.120 kasus utama, 64 lolos insentif, 1 juga lolos perputaran, dan 0 lolos semua. Beberapa konfigurasi berbagi benih. Jumlah kasus bukan jumlah sampel independen.

Satu putaran validasi dengan 131071, 132077, 133081, 134087, 135091, 136097, 137101, 138107, 139109, 140113. Arsip validasi memuat 2.800 kasus, termasuk 120 kasus kandidat utama. Arsip urai menambah 1.020 pembandingan termasuk pengulangan kombinasi penuh dan panjang menambah 360 kasus. Tidak ada penalaan ulang. Persentase laku dan saldo per pemain memakai rata-rata per pasar. Untuk harga, keuntungan dan jumlah unit, gabungkan transaksi. Angka keuangan dalam satuan uang permainan.

### Keenam syarat pada benih baru

Setiap angka syarat menghitung pasar yang lolos. Kolom 60% hanya untuk Builder. Kolom unggul menghitung pelanggaran oleh Builder. Label A berarti kontrol TASK-026. Tanpa berarti latihan dan pameran dimatikan dengan jalur pembelian alat L3 tetap sukarela. Kedua minat saat dimatikan menghasilkan data identik, ditampilkan sekali.

| Kasus | Minat | n | Laku | Minimum | 60% | Uang | Event | Pasar | Barang | Setara | Insentif | Sehat | Unggul |
| --- | --- | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: |
| A 50 | 65% | 10 | 49,6% | 45,7% | 0 | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 8 |
| A 100 | 65% | 10 | 50,7% | 46,4% | 0 | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 6 |
| A 10 terpisah | 65% | 10 | 42,6% | 35,3% | 0 | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 6 |
| A tanpa | mati | 20 | 40,5% | 37,5% | 0 | 20 | 20 | 20 | 0 | 3 | 0 | 0 | 5 |
| A 50 | 25% | 10 | 45,0% | 41,5% | 0 | 10 | 10 | 10 | 0 | 1 | 0 | 0 | 2 |
| A 100 | 25% | 10 | 44,7% | 42,0% | 0 | 10 | 10 | 10 | 0 | 1 | 0 | 0 | 0 |
| A 10 terpisah | 25% | 10 | 40,8% | 33,8% | 0 | 10 | 10 | 10 | 0 | 2 | 0 | 0 | 7 |
| H22 50 | 65% | 10 | 76,2% | 74,0% | 10 | 10 | 10 | 10 | 1 | 1 | 0 | 0 | 7 |
| H22 100 | 65% | 10 | 75,3% | 73,6% | 10 | 10 | 10 | 10 | 8 | 0 | 0 | 0 | 6 |
| H22 10 terpisah | 65% | 10 | 71,7% | 67,0% | 10 | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 10 |
| H22 tanpa | mati | 20 | 73,0% | 71,9% | 20 | 0 | 20 | 20 | 0 | 2 | 0 | 0 | 16 |
| H22 50 | 25% | 10 | 73,1% | 72,1% | 10 | 9 | 10 | 10 | 0 | 1 | 0 | 0 | 4 |
| H22 100 | 25% | 10 | 73,1% | 71,9% | 10 | 9 | 10 | 10 | 0 | 2 | 0 | 0 | 4 |
| H22 10 terpisah | 25% | 10 | 69,6% | 62,2% | 10 | 6 | 10 | 10 | 0 | 0 | 0 | 0 | 8 |
| R56 50 | 65% | 10 | 70,0% | 67,2% | 10 | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 10 |
| R56 100 | 65% | 10 | 68,8% | 67,4% | 10 | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 7 |
| R56 10 terpisah | 65% | 10 | 71,5% | 66,1% | 10 | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 10 |
| R56 tanpa | mati | 20 | 67,9% | 66,5% | 20 | 20 | 20 | 20 | 0 | 2 | 0 | 0 | 18 |
| R56 50 | 25% | 10 | 68,2% | 66,7% | 10 | 10 | 10 | 10 | 0 | 1 | 0 | 0 | 5 |
| R56 100 | 25% | 10 | 67,4% | 66,4% | 10 | 10 | 10 | 10 | 0 | 5 | 0 | 0 | 3 |
| R56 10 terpisah | 25% | 10 | 70,2% | 66,1% | 10 | 8 | 10 | 10 | 0 | 0 | 0 | 0 | 10 |
| G2 50 | 65% | 10 | 73,5% | 70,9% | 10 | 10 | 10 | 10 | 3 | 0 | 0 | 0 | 10 |
| G2 100 | 65% | 10 | 73,3% | 71,1% | 10 | 10 | 10 | 10 | 9 | 0 | 0 | 0 | 10 |
| G2 10 terpisah | 65% | 10 | 68,1% | 62,9% | 10 | 9 | 10 | 10 | 0 | 0 | 0 | 0 | 10 |
| G2 tanpa | mati | 20 | 70,0% | 68,4% | 20 | 0 | 20 | 20 | 0 | 0 | 0 | 0 | 20 |
| G2 50 | 25% | 10 | 70,5% | 69,5% | 10 | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 7 |
| G2 100 | 25% | 10 | 70,6% | 69,7% | 10 | 10 | 10 | 10 | 0 | 2 | 0 | 0 | 7 |
| G2 10 terpisah | 25% | 10 | 66,6% | 62,7% | 10 | 9 | 10 | 10 | 0 | 1 | 0 | 0 | 9 |

### Batas penjualan dan produksi

Jumlah kelompok gagal per tingkat pada H22. Kolom kosong termasuk dalam kegagalan. Untuk kelompok dengan produksi, kurangi penerimaan setelah potongan dari biaya ditambah energi kali upah. Urutkan stok sisa dari penerimaan tertinggi dan tambah unit sampai selisih menjadi negatif. Kolom ekstra menjumlahkan minimum tiap kelompok. Kolom 60% menghitung kekurangan penjualan per profesi dan pasar. Dua kolom penjualan bisa bertumpang tindih. Niat yang kurang adalah jumlah pembulatan ke atas separuh niat dikurangi keberhasilan jika positif. Menjual stok saja tidak pernah menambah keberhasilan produksi.

Minat 65%. Sedikitnya 2 dari 25 kelompok gagal per pasar. Rentang kas rata-rata 2,24 terhadap batas 1,02.

| Profesi | Beginner | Intermediate | Advance | Master | Legendary | Kosong | Ekstra | 60% | Niat kurang |
| --- | --: | --: | --: | --: | --: | --: | --: | --: | --: |
| Miner | 1 | 1 | 0 | 0 | 0 | 1 | 4 | 0 | 0 |
| Blacksmith | 8 | 11 | 15 | 0 | 0 | 0 | 179 | 51 | 438 |
| Jewelcraft | 0 | 2 | 4 | 0 | 0 | 0 | 36 | 0 | 0 |
| Alchemy | 0 | 1 | 4 | 0 | 0 | 0 | 42 | 0 | 0 |
| Builder | 2 | 13 | 15 | 2 | 5 | 0 | 125 | 0 | 0 |

Minat 25%. Sedikitnya 6 dari 25 kelompok gagal per pasar. Rentang kas rata-rata 1,74 terhadap batas 1,02.

| Profesi | Beginner | Intermediate | Advance | Master | Legendary | Kosong | Ekstra | 60% | Niat kurang |
| --- | --: | --: | --: | --: | --: | --: | --: | --: | --: |
| Miner | 1 | 1 | 13 | 0 | 3 | 1 | 172 | 0 | 189 |
| Blacksmith | 6 | 14 | 17 | 6 | 11 | 0 | 237 | 413 | 2677 |
| Jewelcraft | 0 | 7 | 19 | 3 | 6 | 0 | 496 | 0 | 0 |
| Alchemy | 0 | 1 | 18 | 7 | 9 | 0 | 398 | 0 | 1 |
| Builder | 0 | 16 | 16 | 11 | 19 | 0 | 210 | 0 | 91 |

Contoh 50 pemain, benih 131071. Blacksmith memenuhi 144 dari 675 niat sehingga kurang 194 dari 338. Pada Intermediate, penerimaan 381 dikurangi biaya 455,70 untuk 60 energi memberi -1,24 per energi. Untuk melampaui upah 2, penerimaan harus lebih dari 575,70. Pada harga terpasang perlu sedikitnya 8 unit tambahan dari 16 sisa kelompok itu.

Perhitungan ini mempertahankan harga, biaya, volume dan niat yang teramati. Pembeli baru bisa mengubah semua besaran itu dan arus kas. Angka ini tidak membuktikan semua rancangan lain mustahil.

### Manfaat dan biaya tiga barang

Hasil per jenis untuk H22. Cek menghitung kesempatan, termasuk permintaan berulang. Tolak mencakup nilai setara atau kurang. Kosong termasuk pesanan batal. Pulih berarti total manfaat pemain dari jenis itu melebihi total pengeluarannya. Nilai P hanya kesenangan.

| Jenis | Minat | Cek | Tolak | Kas kurang | Kosong | Dibuat | Laku | Pembeli | Pulih | Harga | Nilai harapan/unit | Nyata/unit | Neto Builder/energi |
| --- | --- | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: |
| K | 65% | 10.081 | 4.989 | 422 | 874 | 3.864 | 3.796 | 1.371 | 943 | 4 | 4,80 | 4,84 | 8,65 |
| B | 65% | 20.351 | 7.796 | 508 | 9.800 | 2.247 | 2.247 | 1.256 | 547 | 20 | 42,66 | 18,74 | 7,01 |
| P | 65% | 20.005 | 15.558 | 257 | 2.953 | 1.237 | 1.237 | 552 | 552 | 20 | 24,95 | 24,95 | 7,01 |
| K | 25% | 11.068 | 5.463 | 754 | 919 | 3.997 | 3.932 | 1.376 | 960 | 4 | 4,80 | 4,85 | 8,77 |
| B | 25% | 21.479 | 9.724 | 1.192 | 8.326 | 2.237 | 2.237 | 1.235 | 260 | 20 | 40,82 | 11,42 | 7,04 |
| P | 25% | 20.277 | 15.811 | 510 | 2.708 | 1.248 | 1.248 | 553 | 553 | 20 | 24,94 | 24,94 | 7,02 |

### Perbandingan pada pengaturan yang sama

Baris tanpa ketiga barang tetap memakai harga dan kebijakan stok H22. Selisih dari kontrol asli mencakup perubahan parameter. Kolom K/B/P menghitung pembelian. Uang adalah rata-rata perubahan jumlah uang, kolom gagal menghitung pasar di luar batas.

| Produk | Minat | Laku Builder | K | B | P | Uang | Gagal uang | Sehat |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Tanpa | 65% | 57,0% | 0 | 0 | 0 | 2,3% | 0 | 0 |
| K | 65% | 68,2% | 3.831 | 0 | 0 | 4,5% | 0 | 0 |
| B | 65% | 64,8% | 0 | 2.314 | 0 | 2,2% | 0 | 0 |
| P | 65% | 61,5% | 0 | 0 | 1.274 | 2,6% | 0 | 0 |
| KB | 65% | 72,9% | 3.773 | 2.252 | 0 | 3,9% | 0 | 0 |
| KP | 65% | 71,1% | 3.813 | 0 | 1.272 | 3,8% | 0 | 0 |
| BP | 65% | 68,3% | 0 | 2.219 | 1.235 | 1,5% | 0 | 0 |
| KBP | 65% | 75,8% | 3.796 | 2.247 | 1.237 | 4,5% | 0 | 0 |
| Tanpa | 25% | 52,5% | 0 | 0 | 0 | 14,6% | 1 | 0 |
| K | 25% | 66,4% | 3.976 | 0 | 0 | 16,0% | 3 | 0 |
| B | 25% | 61,1% | 0 | 2.251 | 0 | 14,5% | 1 | 0 |
| P | 25% | 58,0% | 0 | 0 | 1.267 | 13,9% | 0 | 0 |
| KB | 25% | 70,8% | 3.941 | 2.216 | 0 | 16,8% | 2 | 0 |
| KP | 25% | 69,2% | 3.944 | 0 | 1.270 | 15,3% | 2 | 0 |
| BP | 25% | 65,0% | 0 | 2.262 | 1.242 | 13,4% | 2 | 0 |
| KBP | 25% | 73,1% | 3.932 | 2.237 | 1.248 | 15,4% | 2 | 0 |

Pengaruh minat dekorasi pada H22. Setiap pasangan berurutan menurut minat kegiatan 65% dan 25%.

| Minat dekorasi | Perabot laku | Laku Builder | Uang di luar batas |
| --- | --- | --- | --- |
| 0% | 0 / 0 | 72,9% / 70,8% | 0 / 2 |
| 25% | 413 / 411 | 74,1% / 71,6% | 0 / 2 |
| 65% | 1.237 / 1.248 | 75,8% / 73,1% | 0 / 2 |
| 100% | 1.597 / 1.690 | 77,2% / 73,9% | 0 / 2 |

### Dampak per profesi

Pasangan mengikuti minat kegiatan 65% dan 25%. Rata-rata saldo per pemain dan kas perdagangan per energi termasuk harga barang baru. Hadiah cerita dan upah tidak masuk kas perdagangan. Tiga kolom pembelian menghitung unit pada H22.

| Profesi | Laku A | Laku H22 | Saldo akhir A | Saldo akhir H22 | Kas/energi H22 | Beli K | Beli B | Beli P |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Miner | 91,3% / 82,1% | 78,6% / 68,9% | 313 / 351 | 341 / 378 | -1,47 / -1,20 | 838 / 820 | 515 / 561 | 234 / 232 |
| Blacksmith | 64,1% / 56,9% | 60,2% / 55,7% | 249 / 276 | 246 / 298 | -1,97 / -1,89 | 666 / 784 | 292 / 227 | 244 / 257 |
| Jewelcraft | 89,3% / 81,6% | 83,7% / 73,7% | 314 / 372 | 337 / 368 | -1,44 / -1,22 | 890 / 857 | 529 / 573 | 234 / 231 |
| Alchemy | 89,4% / 79,7% | 85,5% / 73,9% | 329 / 372 | 359 / 396 | -1,11 / -0,82 | 853 / 880 | 533 / 568 | 267 / 270 |
| Builder | 50,2% / 44,8% | 75,8% / 73,1% | 301 / 260 | 308 / 319 | -1,08 / -1,26 | 549 / 591 | 378 / 308 | 258 / 258 |

Keunggulan maksimum per profesi dalam satu pasar mencapai 4,4% atas seluruh upah profesi itu dan 8,1% atas unit biasa selama B terpasang. Pada K, perbandingan terhadap upah seluruh pekerjaan mencakup aksi tanpa cerita. Pemilihan petunjuk kuat memperbesar manfaat relatif terhadap upah aksi yang dipilih. Nilai perorangan bisa berbeda. Selisih terbesar Builder terhadap profesi terendah 3,41 per energi.

### Uang baru dan skenario buruk

Hadiah K dicatat sekali sebagai sumber tersendiri dalam flow.cerita. Penjual hanya menerima harga setelah potongan. Hanya potongan pasar yang mengeluarkan uang saat K dibeli. Pasar yang gagal pada H22 dibandingkan dengan pasangan tanpa K, dengan B dan P tetap. Perubahan keputusan pemain ikut mengubah uang dan biaya.

| Minat | Pemain | Benih | Pekan 1 | Pekan 5 | Perubahan | Hadiah K 5 pekan | Tanpa K |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 25% | 50 | 131071 | 15.264 | 18.710 | 22,58% | 762 | 20,01% |
| 25% | 100 | 133081 | 30.396 | 36.880 | 21,33% | 1.314 | 20,11% |

Kasus buruk mencakup 10, 50 dan 100 pemain, kecuali timpang dan tanpa Builder yang masing-masing berisi 50. Kolom sehat menyatakan jumlah dari n untuk kedua minat bersama. Event berhadiah memakai batas per event 30.

| Skenario | n per rancangan | A | H22 | R56 | G2 | Laku Builder H22 | Uang maksimum H22 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| baru | 60 | 0 | 0 | 0 | 0 | 79,0% | 19,6% |
| legendary | 60 | 0 | 0 | 0 | 0 | 76,8% | 36,2% |
| duaTingkat | 60 | 0 | 0 | 0 | 0 | 73,4% | 23,1% |
| ganda | 60 | 0 | 0 | 0 | 0 | 75,4% | 25,1% |
| work | 60 | 0 | 0 | 0 | 0 | tanpa produksi | 87,7% |
| harian | 60 | 0 | 0 | 0 | 0 | 73,2% | 23,1% |
| jarang | 60 | 0 | 0 | 0 | 0 | 67,7% | 10,7% |
| kosong | 20 | 0 | 0 | 0 | 0 | tanpa produksi | 50,7% |
| timpang | 20 | 0 | 0 | 0 | 0 | 99,6% | 45,2% |
| event campuran | 60 | 0 | 0 | 0 | 0 | 72,9% | 23,2% |
| event harian | 60 | 0 | 0 | 0 | 0 | 73,6% | 48,7% |

### Bengkel selama 16 pekan

Alami mulai dari nol. Maksimal memberi stok pembuka terpasang tanpa transaksi kepada semua pemain. Kolom penuh menghitung pemain pada akhir uji. Kolom uang memakai kenaikan tertinggi dari semua jendela empat pekan setelah pekan pembuka. Rasio laku kumulatif tidak mengukur permintaan pekan terakhir. Kasus panjang tidak menentukan kelulusan. Model latihan memproyeksikan sisa waktu sampai akhir simulasi, sehingga lima pekan awal dapat berbeda dari simulasi pendek.

| Awal | Produk | Minat | B pekan 1–5 | B pekan 6–11 | B pekan 12–16 | Penuh | Laku Builder | Uang maks. |
| --- | --- | --- | ---: | ---: | ---: | --- | ---: | ---: |
| alami | Tanpa | 65% | 0 | 0 | 0 | 0/1.500 | 73,0% | 40,2% |
| alami | Tanpa | 25% | 0 | 0 | 0 | 0/1.500 | 62,6% | 49,4% |
| alami | B | 65% | 2.320 | 260 | 15 | 1.247/1.500 | 76,0% | 43,2% |
| alami | B | 25% | 2.252 | 97 | 0 | 1.091/1.500 | 68,2% | 52,6% |
| maksimal | B | 65% | 0 | 0 | 0 | 1.500/1.500 | 72,1% | 43,3% |
| maksimal | B | 25% | 0 | 0 | 0 | 1.500/1.500 | 60,6% | 53,8% |
| alami | KP | 65% | 0 | 0 | 0 | 0/1.500 | 87,2% | 40,2% |
| alami | KP | 25% | 0 | 0 | 0 | 0/1.500 | 86,6% | 50,5% |
| alami | KBP | 65% | 2.238 | 361 | 6 | 1.259/1.500 | 87,9% | 44,0% |
| alami | KBP | 25% | 2.231 | 93 | 2 | 1.076/1.500 | 87,4% | 53,0% |
| maksimal | KBP | 65% | 0 | 0 | 0 | 1.500/1.500 | 87,3% | 45,2% |
| maksimal | KBP | 25% | 0 | 0 | 0 | 1.500/1.500 | 86,7% | 54,2% |

### Asumsi dan aturan untuk ditinjau

K. Setiap work tetap membayar upah. Peluang munculnya cerita sebesar 20% aksi. Kedua jenis petunjuk sama sering muncul. Tanpa alat, bonus aman 1 EXP mengalahkan risiko biasa 35% kali 2 EXP. Dengan alat, peluang 55% atau 80% untuk 2 EXP dan 6 uang. Simulasi membandingkan tambahan uang saja dan tidak menaikkan level karena EXP cerita. Barang tersedia seketika hanya jika ada penjual lain saat cerita. Pembeli tahu peluang dan tidak menghindari risiko. K memakai satu stok bersama. Contoh tiap profesi menggambarkan pemakaian. Lima stok terpisah belum diuji. Bonus uang menyimpang dari GAME-234 dan daftar sumber OS-GDD-003. Pembeli menuntut harga di bawah peluang kali hadiah. Dengan petunjuk kuat, harga bulat tertinggi 4. Satu kegagalan tetap merugikan pembeli sebesar harga K.

B. Bengkel di sini berarti tempat kerja tiap profesi, terpisah dari struktur wajib dan rumah. Satu tingkat menambah satu poin per hasil biasa yang memenuhi syarat. Setiap 22 poin menambah satu unit produk yang sama. Asal dan tahap sama dengan hasil biasa. Tidak ada tambahan untuk spesialti atau ketiga barang baru. Setiap unit bonus masuk stok dan ditawarkan dengan harga biasa, bisa tidak laku. Penerimaan pembeli B hanya dari bonus yang laku setelah potongan. Pemilik memproyeksikan 5 pekan ke depan bahkan bila baru mulai, sehingga estimasi bisa terlalu tinggi. Uji panjang memberi waktu lebih banyak untuk menjual. P. Nilai awal seragam 12 hingga 32, berkurang 3 per barang. Koleksi maksimal 3. Tidak memengaruhi kekuatan atau tingkat rumah. Peluang berminat diundi sekali per pemain, terpisah dari kegiatan.

Builder. Satu energi dan satu unit bahan dasar dari masing-masing jalur GAME-330/331 per produksi. Di H22, K menunggu permintaan yang tidak terlayani, B dan P memakai pesanan dengan uang disisihkan selama 2 hari termasuk hari pemesanan. Setiap jenis mendapat satu kesempatan per langkah. Resep baru dihitung sebagai lintas profesi pada pembanding Beginner, tanpa bukti ujian, quest atau pemicu pameran tambahan. Harga perlu menutup bahan, biaya pasar dan upah per energi jika semuanya laku. Keuntungan aktual pada tabel mengurangi seluruh biaya bahan dari hasil terjual setelah potongan dan membagi dengan energi resep. Produsen memprioritaskan stok dasar saat bahan hilang. Alat di bawah L3 punya batas 1,75 kali jumlah produsen per cabang dan tahap. Hasil biasa non-dasar memakai tambahan harga masing-masing Miner 25%, Blacksmith 20%, Jewelcraft 10%, Alchemy 10%, Builder 15%. Ini memengaruhi kas keempat profesi lain sekalipun barang baru dinonaktifkan.

Acuan tambahan adalah GAME-162–164/176–183/207–208/223–225/250/321–343/377–380/459–461/522–525/547–550/652. Toko kosmetik GAME-060 mengeluarkan uang dari ekonomi. Perabot usulan berpindah lewat pasar antarpemain. Periksa dampak pada tujuan upah GAME-062 karena keenam syarat lama membandingkan produksi dengan upah awal saja. Hadiah K positif dapat memperberat persaingan. OQ-022 masih memakai proksi frekuensi. Nilai stok sisa, lama bermain, permintaan berulang, minat, harga, peluang dan waktu tunggu belum terukur pada pemain nyata. Angka tidak menetapkan keseimbangan Phase 7.

### Reproduksi

Dari root worktree, Node.js v24.18.0 dan pustaka bawaan. Jalankan satu perintah berikut untuk membaca sepuluh arsip, memeriksa jadwal dan kandidat, menghitung kembali keenam syarat serta mencocokkan seluruh laporan PO dan bagian bukti di log.

    node drafts/simulasi-ekonomi/barang-builder/periksa.mjs

Untuk mengulangi simulasi tanpa menimpa hasil, gunakan node drafts/simulasi-ekonomi/barang-builder/simulasi.mjs --ulang. Tanpa opsi, skrip membangun ulang arsip. Untuk satu kelompok, ganti --ulang dengan nama arsip tanpa ekstensi dan --cocok. Skrip memproses kelompok secara berurutan dengan paling banyak enam pekerja lokal, menyisakan kapasitas CPU dan memori. Waktu tiap kelompok bergantung beban mesin.

Setiap arsip JSON terkompresi memuat label, id, x dan runs. Kunci kasus mencakup minat, dekorasi, skenario, ukuran dan benih. goods menyimpan jumlah dibuat, keluar, tersisa, laku dan stok pembuka. baru.pekan mencatat akumulasi K, B, P, jumlah bengkel penuh, unit Builder laku dan produksi. Saat eksekusi, model memeriksa neraca harian termasuk uang titipan, stok per jenis dan tahap, alat, barang langka, hadiah, nilai nonnegatif dan dua hasil identik. Kontrol A di ide dan validasi juga harus sama dengan mesin TASK-027 di luar kolom baru.
