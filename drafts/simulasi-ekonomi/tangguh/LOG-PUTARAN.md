# TASK-029 · Uji ekonomi dengan pesanan sukarela

Semua perubahan dan angka adalah usulan eksperimen Phase 2. [Hasil untuk PO](HASIL-AKHIR.md).

## Diagnosis sebelum penalaan

Kontrol A dan M0 memakai mesin TASK-028. Ambang dan perhitungan tetap dari TASK-021 sampai 028, termasuk niat yang gagal serta kelompok tanpa sampel. Jendela lima pekan, perbandingan uang dari akhir pekan pertama sampai akhir pekan kelima. Satu kegagalan di satu benih cukup untuk menggagalkan suatu ukuran pasar. Minat latihan serta pameran 65% dan 25% terpisah dari kesediaan desa. Satu undian kesediaan per akun berlaku sepanjang simulasi. Hasil mentah diagnosis berasal dari arsip kesediaan dan validasi TASK-028, bukan benih validasi TASK-029.

Pada kesediaan 90%, semua kegagalan menyangkut kas. Di pasar kecil benih 71011, satu dari dua Miner membayar untuk desa. Miner membelanjakan 720, empat profesi lain masing-masing 1.212–1.296. Kas dagang Miner +93 untuk 155 energi, Blacksmith −470 untuk 146 energi. Selisih 3,82 melewati batas 1,02. Pada minat 25%, Miner kecil benih 78011 juga gagal memenuhi separuh niat. Papan M0 mendahulukan pesanan pembeli dengan kas tertinggi. Profesi yang tidak memesan tetap menerima penjualan dan tidak bisa mengimbangi kasnya lewat antrean itu.

Dalam kelompok baru M0 pada kesediaan penuh, semua sampel insentif terisi. Upah Beginner 1 per energi menghasilkan sekitar 38 per orang dalam lima pekan sementara potongan tiga transaksi per paket menyerap sekitar 176. Hadiah awal 300 dan sebagian besar hadiah harian masuk sebelum awal pembandingan. Turunnya uang sesudah itu nyata. Menggeser awal ukur ke saldo nol tidak sah. Uji bantuan pemula terpisah dari kelulusan utama.

## Protokol

Tiap pilihan memakai lima benih penalaan, tiga ukuran dan kedua minat. Setelah pencarian luas dan perincian, bekukan hingga tiga kandidat sebelum membuka sepuluh benih baru per putaran. Ukur kesediaan 65% lebih dulu. Ulangi pada 50%, 80%, 100% dan cari batas bawah. Jalankan ulang setiap kasus dan periksa neraca uang, barang, persediaan, energi serta determinisme. Simpan kegagalan apa adanya.

awal lulus neraca, nonnegativitas dan determinisme. 1440 kasus × 2, 6 pekerja. Pasar sehat 0.

awal menguji 48 pilihan. P37 unggul, sehat 0/15 pada 65% dan 0/15 pada 25%.

P37 (12 pesanan, lima komponen, stok lebih kecil, upah naikM) melewati syarat uang 12/15 kali dan barang 4/15 kali pada minat 65%. Selisih kas rata-rata 6,50. Semua 48 pilihan gagal. Melepaskan quest dari pesanan saja belum cukup. Berikutnya uji pemakaian rutin hasil pemain sebagai perlengkapan usaha, dengan perlindungan jalur gratis.

bursa lulus neraca, nonnegativitas dan determinisme. 2880 kasus × 2, 6 pekerja. Pasar sehat 1165.

bursa menguji 96 pilihan. B11 unggul, sehat 13/15 pada 65% dan 12/15 pada 25%.

B11 dengan lima profesi mendapat 13/15 dan 12/15. Pada 10 pemain, benih 17 dan 211 hanya punya empat dan tiga pemesan. Pembagian sukarela tidak dapat mengisi lima profesi. B59 dengan tiga profesi memberi pemesan ke setiap profesi, tetapi jumlah konsumen tidak sama. Dua cabang dengan stok sama tidak dapat melayani empat dan tiga pengguna secara merata. Berikutnya atur stok per cabang mengikuti pemakai, kurangi tunggakan dan periksa batas kas pemesan. Untuk pekerjaan yang gagal, niat tetap dihitung sebelum beralih ke work.

cabang lulus neraca, nonnegativitas dan determinisme. 4320 kasus × 2, 6 pekerja. Pasar sehat 2046.

cabang menguji 144 pilihan. C21 unggul, sehat 11/15 pada 65% dan 11/15 pada 25%.

C21 mendapat 11/15 pada masing-masing minat. Pada benih 211 pasar kecil, Builder dapat memenuhi 85% niat sementara dua profesi lain hanya 34% dan 39% pada minat 65%. Empat Miner mengandalkan satu pemesan yang juga sering membeli barang untuk kegiatan akhir. Berikutnya coba pesanan tetap yang mencadangkan dana sedikit demi sedikit tanpa menunggu giliran produksi, pemenuhan oleh rekan seprofesi dan penyesuaian harga barang terhadap keahlian.

antre lulus neraca, nonnegativitas dan determinisme. 5400 kasus × 2, 6 pekerja. Pasar sehat 3670.

antre menguji 180 pilihan. D28 unggul, sehat 14/15 pada 65% dan 12/15 pada 25%.

D28 mendapat 14/15 dan 12/15. Batas selisih untuk upah rendah adalah 0,90. Pada benih 211, minat 65%, selisih masih 1,02. Batas sembilan energi per pekan juga menyisakan sedikit kesempatan untuk menyelesaikan lima pekerjaan. Berikutnya uji harga bertingkat. Penjual mendapat upah tingkatnya ditambah selisih positif setelah bahan dan potongan. Pembeli mencadangkan harga tertinggi, lalu menerima selisihnya.

harga lulus neraca, nonnegativitas dan determinisme. 5400 kasus × 2, 6 pekerja. Pasar sehat 4094.

harga menguji 180 pilihan. H17 unggul, sehat 15/15 pada 65% dan 14/15 pada 25%.

H17 mendapat 15/15 dan 14/15. Pada 25%, satu pasar kecil gagal karena selisih kas 1,50. Kuota energi 9 juga membuat penyelesaian quest rendah. Untuk mempertahankan lima profesi, uji rotasi pemain berlisensi sesuai GAME-201/203/204/226. Uji ini membutuhkan asumsi tambahan bahwa pemain senior menguasai profesi tujuan dan setuju bertukar. Uji tanpa rotasi tetap diperlukan.

## Sesi kedua

Satu kelompok terakhir sesuai arahan Claude. Sebelum melihat hasilnya, Codex menetapkan H17, pemenang rotasi menurut urutan lama dan kembarannya tanpa rotasi (akhiran T). Dua pemain Legendary yang setuju boleh bertukar bila ada profesi tanpa pemesan dan kas per energinya lebih tinggi. Masing-masing membayar 1. Pesanan pribadi ikut pindah, pesanan boss dan Mahakarya yang tertunda menahan perpindahan. Penjualan stok lama masuk jumlah laku profesi pembuat. Kas masuk ke profesi aktif saat transaksi. Pembuat tidak boleh membeli barangnya sendiri. Uji ini mengandaikan Legendary memiliki keahlian yang sama di setiap profesi. Tidak ada penalaan lagi setelah pembekuan.

rotasi lulus neraca, nonnegativitas dan determinisme. 5400 kasus × 2, 6 pekerja. Pasar sehat 4095.

rotasi menguji 180 pilihan. R40 unggul, sehat 15/15 pada 65% dan 13/15 pada 25%.

Kedua kegagalan R40 saat minat 25% berasal dari selisih kas. Di pasar kecil benih 211, selisih 0,99 setelah 22 perpindahan. Di pasar sedang benih 43, selisih 1,93 tanpa perpindahan. Batas 0,90. R40 memakai 10 energi per pekan, empat uang muka sekaligus dan tambahan bersih 1 di atas upah. Jeda pindah dua hari.

Protokol tetap sebelum validasi. Uji utama pada kesediaan 65%, lalu 50%, 80% dan 100%. Uji batas pada setiap perubahan susunan pemesan menurut undian tetap, termasuk nol dan semua akun. Uji bantuan terpisah untuk pasar baru dengan penggantian satu potongan per penjualan non-dasar, maksimal lima per pekan per pemain. Biaya ini menambah uang dari quest di luar laba resep. Satu validasi, tanpa mengubah kandidat setelah melihat hasil.

Sebelum validasi 1, Codex membekukan H17, R40, R40T dari rotasi.

validasi1 lulus neraca, nonnegativitas dan determinisme. 4220 kasus × 2, 6 pekerja. Pasar sehat 1929.

A kesediaan 65% minat 65% sehat 0/30 pasar seimbang.

A kesediaan 65% minat 25% sehat 0/30 pasar seimbang.

M0 kesediaan 65% minat 65% sehat 0/30 pasar seimbang.

M0 kesediaan 65% minat 25% sehat 0/30 pasar seimbang.

H17 kesediaan 65% minat 65% sehat 28/30 pasar seimbang.

H17 kesediaan 65% minat 25% sehat 27/30 pasar seimbang.

R40 kesediaan 65% minat 65% sehat 26/30 pasar seimbang.

R40 kesediaan 65% minat 25% sehat 25/30 pasar seimbang.

R40T kesediaan 65% minat 65% sehat 26/30 pasar seimbang.

R40T kesediaan 65% minat 25% sehat 25/30 pasar seimbang.

M0 kesediaan 50% minat 65% sehat 0/30 pasar seimbang.

M0 kesediaan 50% minat 25% sehat 0/30 pasar seimbang.

M0 kesediaan 80% minat 65% sehat 3/30 pasar seimbang.

M0 kesediaan 80% minat 25% sehat 2/30 pasar seimbang.

M0 kesediaan 100% minat 65% sehat 30/30 pasar seimbang.

M0 kesediaan 100% minat 25% sehat 30/30 pasar seimbang.

H17 kesediaan 50% minat 65% sehat 26/30 pasar seimbang.

H17 kesediaan 50% minat 25% sehat 24/30 pasar seimbang.

H17 kesediaan 80% minat 65% sehat 30/30 pasar seimbang.

H17 kesediaan 80% minat 25% sehat 30/30 pasar seimbang.

H17 kesediaan 100% minat 65% sehat 30/30 pasar seimbang.

H17 kesediaan 100% minat 25% sehat 30/30 pasar seimbang.

R40 kesediaan 50% minat 65% sehat 26/30 pasar seimbang.

R40 kesediaan 50% minat 25% sehat 24/30 pasar seimbang.

R40 kesediaan 80% minat 65% sehat 29/30 pasar seimbang.

R40 kesediaan 80% minat 25% sehat 28/30 pasar seimbang.

R40 kesediaan 100% minat 65% sehat 29/30 pasar seimbang.

R40 kesediaan 100% minat 25% sehat 29/30 pasar seimbang.

R40T kesediaan 50% minat 65% sehat 26/30 pasar seimbang.

R40T kesediaan 50% minat 25% sehat 24/30 pasar seimbang.

R40T kesediaan 80% minat 65% sehat 29/30 pasar seimbang.

R40T kesediaan 80% minat 25% sehat 28/30 pasar seimbang.

R40T kesediaan 100% minat 65% sehat 29/30 pasar seimbang.

R40T kesediaan 100% minat 25% sehat 29/30 pasar seimbang.

batas lulus neraca, nonnegativitas dan determinisme. 9780 kasus × 2, 6 pekerja. Pasar sehat 6223.

## Dampak pada GDD jika PO memilih usulan

Hitungan terbatas pada ID di bawah yang berubah atau kehilangan mekanisme dibanding kontrol A. A menjadi titik nol pembanding, bukan bukti bahwa A sudah memenuhi seluruh GDD. Satu ID dihitung sekali per model. Ini daftar untuk peninjauan, bukan jumlah seluruh revisi dokumen.

| Model | Tambahan atau penyederhanaan yang perlu ditinjau | Jumlah kumulatif |
| --- | --- | --- |
| A | Kontrol TASK-027 | 0 |
| M0, H17, R40 dan R40T | GAME-126/208/461/690 memakai komponen dasar sampai L3 dan ujian. GAME-163/176/228/934/970 kehilangan keausan, perbaikan dan syarat mutu alat. GAME-140 kehilangan manfaat khas spesialti. GAME-231 mengubah ciri harga profesi. GAME-547 mengizinkan pesanan desa tanpa tahap tertentu. | 12 |
| M0 | GAME-642/653 mengganti jasa rumah dengan paket, GAME-686 mempersingkat ujian, GAME-697 mensyaratkan belanja, GAME-933/968 hanya meminta satu paket. | 18 |
| H17 | GAME-201/322/326/331 menghapus Blacksmith dan Jewelcraft serta mengganti jalur bahan. GAME-642 mengganti kristal potong dengan logam. GAME-686/933/968 cukup tiga pemasok. GAME-702 mengganti alat hari pertama dengan bahan. | 21 |
| R40 dan R40T | Tidak ada tambahan pada sampel ini. R40 mengandaikan pertukaran sukarela pemain senior dengan lisensi setara sesuai GAME-203/204/226. | 12 |

Untuk ketiga kandidat, profesi aktif memasok dua cabang. Builder membayar bahan dan energi sendiri untuk jasa rumah dengan biaya pemilik terpisah. Produk spesialti memakai dua pemasok dan durasi, tetapi simulasi tidak menerapkan manfaat GAME-401–406. Ujian Intermediate meminta dua cabang. Ujian terakhir, boss dan Mahakarya menunggu produk buatan orang lain dari setiap profesi yang tersisa. Ini pemulihan sebagian. Model tidak membuktikan kepatuhan seluruh silsilah bahan atau pencairan hadiah. Aktivasi, izin pindah, urutan profesi dan kesediaan memesan adalah asumsi perilaku. Hadiah quest mingguan kembali bergantung pada lima pekerjaan tanpa syarat pembelian desa. Latihan dan pameran tetap usulan setelah GDD.

Tidak ada keputusan PO atas angka atau perubahan ini. Sebelum mengubah loop yang sudah disetujui, tinjau OQ-027/028/029 dan ajukan CR. Interpretasi GAME-062, GAME-686/690/694, GAME-970/379, OQ-022 dan OQ-030 tetap mengikuti jalur proyek.

## Pemeriksaan lokal

Node.js v24.18.0. Dari direktori ini, jalankan `node periksa.mjs` untuk memeriksa arsip dan laporan tanpa mengulang pencarian. Opsi `--tulis` menyusun ulang ringkasan dan bagian bukti dari arsip. Urutan reproduksi sesi kedua adalah `node simulasi.mjs rotasi`, `node simulasi.mjs beku`, `node simulasi.mjs validasi1`, `node simulasi.mjs batas`. Setiap kasus dijalankan dua kali dan dibandingkan sebelum penyimpanan. Saldo, dana pesanan, barang, energi serta bahan langka diperiksa selama simulasi. Pemeriksa mencocokkan 210 kasus terdahulu, termasuk A dan M0 dari TASK-028 serta H17 penalaan. Arsip JSON terkompresi memakai satu baris hasil per kombinasi. Dalam `proyek.orang`, posisi kolom berurutan adalah profesi akhir, kesediaan, saldo, kiriman desa, quest mingguan, ujian lulus dan jumlah pekerjaan tahap pembanding.

## Bukti validasi TASK-029

Satu validasi. [Pilihan beku](beku1.json), [hasil](validasi1.json.gz), [batas](batas.json.gz), [diagnosis M0](../builder-60/kesediaan.json.gz). Peluang desa dan minat kegiatan berbeda. A tidak memakai desa. Semua pemeriksaan memakai ambang TASK-021. Angka tabel adalah hitungan pasar kecuali dinyatakan lain. Hasil dari minat berbeda dan dari pasar dengan undian yang sama saling berkaitan.

### Mengapa M0 gagal pada kesediaan 90%

Jumlah kegagalan per ukuran dan syarat di benih TASK-028. Satu pasar dapat gagal pada dua syarat sekaligus.

| Minat | Lolos | 10 pemain | 50 pemain | 100 pemain | Kas | Barang |
| --- | --- | --- | --- | --- | --- | --- |
| 65% | 16/30 | 7 | 4 | 3 | 14 | 0 |
| 25% | 10/30 | 7 | 7 | 6 | 20 | 1 |

Di pasar baru M0 dengan kesediaan penuh, 0/30 lolos untuk uang dan 30/30 untuk insentif. Pada kesediaan 65%, uang lolos 30/30 pada minat utama. Lebih sedikit kiriman berarti potongan lebih sedikit, tetapi stok dan ketimpangan kas tetap perlu diuji.

### Enam syarat pada kesediaan 65%

Kolom 10, 50 dan 100 menunjukkan banyaknya syarat yang lolos di seluruh benih ukuran itu. Masing-masing syarat perlu lulus di sepuluh benih. Enam kolom berikut menghitung kelulusan per syarat di seluruh ukuran. Saldo dan quest memakai seluruh pemain, bukan rata-rata dari persentase per pasar.

| Model | Minat | 10 | 50 | 100 | Uang | Event | Pasar | Barang | Kas | Insentif | Lolos | Saldo | Quest |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 65% | 3/6 | 3/6 | 3/6 | 30 | 30 | 30 | 0 | 0 | 0 | 0/30 | 303 | 91,1% |
| A | 25% | 3/6 | 3/6 | 3/6 | 30 | 30 | 30 | 0 | 4 | 0 | 0/30 | 330 | 90,1% |
| M0 | 65% | 3/6 | 3/6 | 4/6 | 24 | 30 | 30 | 9 | 1 | 30 | 0/30 | 333 | 46,2% |
| M0 | 25% | 3/6 | 3/6 | 3/6 | 22 | 30 | 30 | 5 | 1 | 30 | 0/30 | 344 | 46,8% |
| H17 | 65% | 5/6 | 6/6 | 6/6 | 30 | 30 | 30 | 30 | 28 | 30 | 28/30 | 267 | 52,9% |
| H17 | 25% | 5/6 | 6/6 | 6/6 | 30 | 30 | 30 | 30 | 27 | 30 | 27/30 | 267 | 52,8% |
| R40 | 65% | 4/6 | 6/6 | 6/6 | 30 | 30 | 30 | 29 | 27 | 30 | 26/30 | 265 | 65,8% |
| R40 | 25% | 4/6 | 6/6 | 6/6 | 30 | 30 | 30 | 29 | 26 | 30 | 25/30 | 265 | 65,8% |
| R40T | 65% | 4/6 | 6/6 | 6/6 | 30 | 30 | 30 | 29 | 27 | 30 | 26/30 | 265 | 65,6% |
| R40T | 25% | 4/6 | 6/6 | 6/6 | 30 | 30 | 30 | 29 | 26 | 30 | 25/30 | 265 | 65,7% |

Kegagalan H17 di pasar kecil. Kas per energi adalah penerimaan penjualan dikurangi semua belanja pasar dan biaya terkait, dibagi energi produksi dan jasa. Contoh benih 91021, Builder -93/83 dan Miner -371/116. Selisih 2,08, lebih dari 0,90. Satu pemesan Builder membayar 447 untuk desa. Dua anggota lainnya masih dapat menjual. Laba satu resep tidak menjamin kesetaraan antarprofesi.

| Minat | Benih | Pemesan Miner/Alchemy/Builder | Kas Miner | Kas Alchemy | Kas Builder | Selisih |
| --- | --- | --- | --- | --- | --- | --- |
| 65% | 91021 | 2/2/1 | −3,20 | −3,16 | −1,12 | 2,08 |
| 65% | 99021 | 2/1/1 | −3,13 | −3,00 | −1,92 | 1,21 |
| 25% | 91021 | 2/2/1 | −3,03 | −3,13 | −1,25 | 1,87 |
| 25% | 92021 | 2/1/1 | −3,24 | −2,41 | −2,19 | 1,05 |
| 25% | 99021 | 2/1/1 | −4,04 | −2,69 | −1,23 | 2,82 |

### Perhitungan batas bawah

Undian xorshift32 menghasilkan u per akun. Akun bersedia bila u lebih kecil daripada peluang yang diuji. Untuk N akun, urutkan u lalu jalankan nol dan setiap u + 1/2³². Itu mencakup N+1 susunan yang mungkin karena undian, urutan dan parameter lain tetap. Iris hasil semua ukuran dan kedua minat pada setiap perubahan serentak. Jumlah kasus 11 + 51 + 101 per benih, model dan minat, total 9780. Pemeriksa juga mencocokkan hasil lengkap dengan keempat peluang yang dijalankan langsung.

H17 lolos pada satu rentang sampai 100%. Titik pertama di kisi adalah 0.7842471820767969 (peluang harus lebih besar dari 0.7842471818439662). Di benih 92021, ukuran 10, minat 25%, semua susunan hingga empat pemesan gagal. Lima lolos. Pada batas tersebut ada 1250 pemesan dari 1600 akun, atau 78,125%. R40 dan R40T tidak punya irisan lulus. Ini bukti untuk benih, pembagian profesi dan model beku ini saja. Peluang populasi dan jumlah pemesan aktual di satu pasar tidak dapat dipertukarkan.

### Biaya dan kegiatan

Laku rata-rata dan minimum per pasar. Belanja antarpemain mencakup jasa, tanpa potongan yang ditanggung penjual dan biaya sistem. Desa bagian dari belanja. Nominal per orang selama lima pekan. Untuk R40 transaksi mengikuti profesi aktif, sedangkan saldo mengikuti profesi akhir.

| Model | Minat | Profesi | Laku | Minimum | Belanja | Desa | Saldo |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A | 65% | Miner | 86,3% | 69,2% | 1.395 | 0 | 312 |
| A | 65% | Blacksmith | 58,9% | 43,2% | 942 | 0 | 251 |
| A | 65% | Jewelcraft | 83,2% | 67,3% | 1.313 | 0 | 317 |
| A | 65% | Alchemy | 83,4% | 67,9% | 1.261 | 0 | 330 |
| A | 65% | Builder | 46,8% | 35,5% | 1.068 | 0 | 304 |
| A | 25% | Miner | 77,1% | 63,6% | 1.095 | 0 | 358 |
| A | 25% | Blacksmith | 51,6% | 40,3% | 783 | 0 | 261 |
| A | 25% | Jewelcraft | 75,5% | 63,7% | 1.031 | 0 | 384 |
| A | 25% | Alchemy | 75,9% | 65,0% | 1.008 | 0 | 372 |
| A | 25% | Builder | 42,4% | 32,0% | 928 | 0 | 273 |
| M0 | 65% | Miner | 94,0% | 88,9% | 656 | 385 | 355 |
| M0 | 65% | Blacksmith | 93,8% | 88,2% | 674 | 409 | 323 |
| M0 | 65% | Jewelcraft | 93,9% | 87,9% | 679 | 407 | 328 |
| M0 | 65% | Alchemy | 93,9% | 89,5% | 673 | 408 | 337 |
| M0 | 65% | Builder | 93,7% | 87,4% | 677 | 420 | 320 |
| M0 | 25% | Miner | 93,5% | 86,1% | 609 | 390 | 370 |
| M0 | 25% | Blacksmith | 93,6% | 89,1% | 628 | 414 | 334 |
| M0 | 25% | Jewelcraft | 93,5% | 86,5% | 634 | 417 | 343 |
| M0 | 25% | Alchemy | 93,4% | 85,8% | 627 | 413 | 346 |
| M0 | 25% | Builder | 93,2% | 87,3% | 634 | 429 | 327 |
| H17 | 65% | Miner | 86,1% | 77,3% | 334 | 142 | 270 |
| H17 | 65% | Alchemy | 87,8% | 81,6% | 336 | 145 | 268 |
| H17 | 65% | Builder | 88,9% | 83,8% | 353 | 157 | 262 |
| H17 | 25% | Miner | 86,1% | 77,3% | 334 | 170 | 270 |
| H17 | 25% | Alchemy | 87,9% | 81,6% | 336 | 170 | 268 |
| H17 | 25% | Builder | 88,2% | 83,8% | 352 | 185 | 262 |
| R40 | 65% | Miner | 87,8% | 81,0% | 353 | 122 | 268 |
| R40 | 65% | Blacksmith | 89,4% | 84,6% | 356 | 122 | 267 |
| R40 | 65% | Jewelcraft | 89,3% | 81,8% | 362 | 127 | 262 |
| R40 | 65% | Alchemy | 88,2% | 80,4% | 359 | 120 | 264 |
| R40 | 65% | Builder | 88,9% | 79,3% | 369 | 135 | 262 |
| R40 | 25% | Miner | 87,3% | 78,0% | 353 | 151 | 267 |
| R40 | 25% | Blacksmith | 88,6% | 82,7% | 354 | 152 | 267 |
| R40 | 25% | Jewelcraft | 88,9% | 81,8% | 361 | 154 | 263 |
| R40 | 25% | Alchemy | 88,0% | 80,4% | 361 | 157 | 264 |
| R40 | 25% | Builder | 89,7% | 79,3% | 369 | 168 | 261 |
| R40T | 65% | Miner | 87,8% | 81,3% | 353 | 122 | 267 |
| R40T | 65% | Blacksmith | 89,5% | 83,9% | 357 | 123 | 266 |
| R40T | 65% | Jewelcraft | 89,1% | 81,8% | 362 | 127 | 262 |
| R40T | 65% | Alchemy | 87,6% | 79,9% | 358 | 119 | 264 |
| R40T | 65% | Builder | 88,8% | 79,3% | 367 | 133 | 264 |
| R40T | 25% | Miner | 87,7% | 78,0% | 354 | 151 | 266 |
| R40T | 25% | Blacksmith | 88,9% | 81,8% | 355 | 153 | 267 |
| R40T | 25% | Jewelcraft | 89,1% | 81,8% | 361 | 155 | 263 |
| R40T | 25% | Alchemy | 87,7% | 79,9% | 361 | 157 | 263 |
| R40T | 25% | Builder | 89,1% | 79,3% | 367 | 166 | 264 |

H17 pada minat utama menjual 38736 dari 43846 unit Builder. Desa menyerap 24166 dari 38736 kiriman semua profesi, dengan belanja 236685. Harga tiap komponen dasar 2. Produksi dasar menghasilkan 12 unit per energi. Pekerjaan pesanan menggunakan dua komponen dan satu energi. Pesanan desa terbuka untuk rekan seprofesi, tetapi tidak untuk diri sendiri. Prioritas menurut kas perdagangan per energi tertinggi di antara kelompok pembeli, setelah permintaan khusus. Bila tidak ada pesanan, pemain dapat mengisi stok dasar atau mengambil upah. Niat awal yang gagal tetap masuk hitungan.

Pemesan menyisihkan paling banyak 8 × 11 untuk antrean desa pada satu waktu jika saldo bebas masih 70. Pesanan tujuan lain dapat menambah dana tertahan. Batas pemasangan mingguan per pemesan adalah pembulatan ke atas 12 × jumlah anggota profesi dibagi jumlah pemesannya. Dana untuk kiriman yang gagal kembali di akhir periode. Kesediaan tetap selama lima pekan walaupun saldo turun. Model belum membuktikan pemain akan membayar lagi. Urutan anggota mengutamakan tingkat tinggi, sehingga peserta dan nonpeserta bukan dua kelompok acak yang sebanding.

| H17 | Desa | Akun | Pernah mencapai tahap pembanding | Lulus ujian | Pernah selesai quest | Quest | Saldo |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 65% | tidak | 573 | 573 | 91 | 559 | 55,3% | 388 |
| 65% | ikut | 1027 | 1027 | 124 | 1002 | 51,6% | 199 |
| 25% | tidak | 573 | 573 | 91 | 557 | 55,8% | 420 |
| 25% | ikut | 1027 | 1027 | 124 | 1000 | 51,1% | 181 |

Jumlah kegiatan pada kesediaan 65%. Angka spesialti menunjukkan aktivasi, bukan manfaat. M0 hanya memesan paket pengganti. Ujian, biaya, waktu kerja dan jumlah profesi berubah bersama, sehingga selisih berikut tidak mengisolasi satu penyebab.

| Model | Minat | Ujian lulus | Rumah | Spesialti aktif | Boss | Mahakarya | Pindah profesi |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A | 65% | 219 | 786 | 1945 | 1708 | 814 | 0 |
| A | 25% | 219 | 763 | 1912 | 1731 | 776 | 0 |
| M0 | 65% | 219 | 571 | 0 | 1743 | 598 | 0 |
| M0 | 25% | 219 | 588 | 0 | 1739 | 578 | 0 |
| H17 | 65% | 215 | 736 | 1933 | 1481 | 394 | 0 |
| H17 | 25% | 215 | 728 | 1869 | 1463 | 374 | 0 |
| R40 | 65% | 219 | 750 | 1965 | 1619 | 487 | 24 |
| R40 | 25% | 219 | 751 | 1938 | 1583 | 473 | 34 |
| R40T | 65% | 219 | 749 | 1965 | 1621 | 489 | 0 |
| R40T | 25% | 219 | 749 | 1939 | 1585 | 474 | 0 |

### Pemula dan skenario buruk

Bantuan ASUMSI memakai dana quest baru senilai potongan pada lima penjualan non-dasar pertama per pekan. Semua pemain baru tetap Beginner dalam model. Kolom perubahan uang adalah rata-rata per pasar. Dana bantuan menambah uang dan berisiko disalahgunakan dengan akun tambahan. Tanpa kenaikan jumlah pasar sehat, bantuan ini belum layak dipilih.

| Model | Minat | Lolos awal | Lolos dibantu | Uang awal | Uang dibantu | Bantuan per akun | Kas lolos setelah bantuan |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A | 65% | 0/30 | 0/30 | 15,0% | 14,9% | 3,4 | 4 |
| A | 25% | 0/30 | 0/30 | 15,0% | 14,9% | 3,4 | 4 |
| M0 | 65% | 0/30 | 0/30 | −6,5% | −3,4% | 21,4 | 1 |
| M0 | 25% | 0/30 | 0/30 | −6,5% | −3,4% | 21,4 | 1 |
| H17 | 65% | 26/30 | 26/30 | −8,4% | −2,8% | 22,1 | 26 |
| H17 | 25% | 26/30 | 26/30 | −8,4% | −2,8% | 22,1 | 26 |
| R40 | 65% | 28/30 | 28/30 | −10,1% | −4,2% | 23,2 | 28 |
| R40 | 25% | 28/30 | 28/30 | −10,1% | −4,2% | 23,2 | 28 |
| R40T | 65% | 28/30 | 28/30 | −10,1% | −4,2% | 23,2 | 28 |
| R40T | 25% | 28/30 | 28/30 | −10,1% | −4,2% | 23,2 | 28 |

| Skenario | Minat | A | M0 | H17 | R40 | R40T |
| --- | --- | --- | --- | --- | --- | --- |
| baru | 65% | 0/30 | 0/30 | 26/30 | 28/30 | 28/30 |
| baru | 25% | 0/30 | 0/30 | 26/30 | 28/30 | 28/30 |
| legendary | 65% | 0/30 | 0/30 | 28/30 | 26/30 | 24/30 |
| legendary | 25% | 0/30 | 0/30 | 27/30 | 24/30 | 24/30 |
| duaTingkat | 65% | 0/30 | 0/30 | 28/30 | 26/30 | 26/30 |
| duaTingkat | 25% | 0/30 | 0/30 | 27/30 | 25/30 | 25/30 |
| ganda | 65% | 0/30 | 0/30 | 29/30 | 29/30 | 28/30 |
| ganda | 25% | 0/30 | 0/30 | 28/30 | 28/30 | 28/30 |
| work | 65% | 0/30 | 0/30 | 0/30 | 0/30 | 0/30 |
| work | 25% | 0/30 | 0/30 | 0/30 | 0/30 | 0/30 |
| harian | 65% | 0/30 | 0/30 | 28/30 | 26/30 | 26/30 |
| harian | 25% | 0/30 | 0/30 | 27/30 | 25/30 | 25/30 |
| jarang | 65% | 0/30 | 0/30 | 7/30 | 3/30 | 3/30 |
| jarang | 25% | 0/30 | 0/30 | 10/30 | 0/30 | 0/30 |
| timpang | 65% | 0/10 | 0/10 | 0/10 | 0/10 | 0/10 |
| timpang | 25% | 0/10 | 0/10 | 0/10 | 0/10 | 0/10 |
| kosong | 65% | 0/10 | 0/10 | 0/10 | 0/10 | 0/10 |
| kosong | 25% | 0/10 | 0/10 | 0/10 | 0/10 | 0/10 |
| event biasa | 65% | 0/30 | 0/30 | 28/30 | 27/30 | 26/30 |
| event biasa | 25% | 0/30 | 0/30 | 28/30 | 25/30 | 25/30 |
| event harian | 65% | 0/30 | 0/30 | 10/30 | 10/30 | 10/30 |
| event harian | 25% | 0/30 | 0/30 | 10/30 | 10/30 | 10/30 |
