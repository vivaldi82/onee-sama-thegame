# TASK-031, simulasi bonus bahan mentah

## Protokol sebelum pengujian

Eksplorasi sesudah G1. Acuan GDD 1.0 dari origin/main fdd4ad2. Semua angka baru di [parameter.json](parameter.json) adalah asumsi. Lima profesi, tanpa proyek desa, umur barang produksi tetap 10 pemakaian termasuk perbaikan. Gunakan A TASK-026 dan H22 TASK-030 untuk membedakan perubahan terhadap kontrol dan terhadap rancangan terakhir.

- Pertahankan keenam ukuran TASK-021 termasuk biaya stok tak laku, kegagalan niat pada tahap yang dituju dan kegagalan kelompok tanpa sampel. Lihat [protokol TASK-030](../barang-builder/LOG-PUTARAN.md#ukuran-yang-ditetapkan-sebelum-uji). Ukur perubahan uang dari akhir pekan pertama ke akhir pekan kelima. Pada 16 pekan, periksa juga jendela berjalan empat pekan secara terpisah.
- Periksa tiap pasar 50 dan 100, tiap benih, minat latihan dan pameran 65% dan 25%. Tiap profesi harus menjual minimal 60% dan kehilangan paling banyak 5 poin terhadap A pada benih, ukuran dan minat yang sama. Untuk keuntungan rata-rata per barang, jumlahkan manfaat nyata dan kurangi seluruh pembayaran, lalu bagi dengan unit dibeli. Laporkan juga per pembeli dan per pasar. Tanpa pembelian tidak ada bukti untung. Bandingkan penjualan Builder ketika semua bengkel maksimal sejak awal dan di akhir uji panjang.
- Risiko wajib mengikuti TASK-030. K memakai penghematan nyata bersih terhadap seluruh upah. B memakai tambahan unit terhadap unit biasa setelah pemasangan. Untuk bahan dan energi, gunakan bagian masukan atau energi yang dihemat pada produksi yang sama, termasuk perawatan. Batas 10%. Keunggulan kas Builder dibatasi 30% upah rata-rata. Ukuran ini tidak membuktikan perasaan pemain.
- Untuk membedakan kegagalan berulang dan sesekali, kelompokkan menurut profesi, keahlian, ukuran dan minat. Sebut konsisten jika gagal pada sedikitnya 8 dari 10 benih. Pisahkan kegagalan sampel kosong dari kerugian. Ini diagnosis saja. Satu kegagalan tetap menggagalkan syarat.
- Setiap pilihan penalaan memakai lima benih TASK-021 di ketiga ukuran. Maksimal tiga kandidat per pembekuan, sepuluh benih baru tiap validasi. Utamakan kelulusan bersama, lalu enam syarat, jumlah peringatan dan besar kegagalan. Simpan juga semua kegagalan. Setiap kasus berjalan dua kali dengan pemeriksaan harian. Pasar kecil, skenario buruk, tanpa kegiatan, minat dekorasi lain, kontribusi barang dan uji panjang terpisah.

## Pelaksanaan

awal lulus neraca, nonnegativitas dan determinisme. 60 kasus × 2 dengan 6 pekerja.

2 pilihan. H22 teratas, sehat 0/20, seluruh ukuran utama 0/20, total 70/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak 0.

Pembanding A sama dengan mesin TASK-027. H22 memakai mesin asli TASK-030. Keduanya gagal pada semua pasar utama. Selanjutnya ganti uang H22 dengan satu atau dua unit logam atau kristal dasar sesuai resep atau stok pasar terendah, dengan dan tanpa penjualan kembali.


bahan lulus neraca, nonnegativitas dan determinisme. 720 kasus × 2 dengan 6 pekerja.

24 pilihan. K17 teratas, sehat 0/20, seluruh ukuran utama 0/20, total 68/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak 0.

K17 lolos 68/120 syarat. Pada K1 satu bahan sendiri seharga 3 memberi −0,02 per K. Pada K4 dua bahan memberi +2,90 tetapi B dan perputaran barang masih perlu diperbaiki. Pada K22, 6.211 unit hadiah dijual kembali. Penerimaan ini tidak dihitung sebagai penghematan. Uji berikut memakai K4 dan membandingkan tambahan unit, hemat satu bahan serta hemat satu energi, satu atau dua tingkat dengan perawatan opsional.


bengkel lulus neraca, nonnegativitas dan determinisme. 1080 kasus × 2 dengan 6 pekerja.

36 pilihan. B15 teratas, sehat 0/20, seluruh ukuran utama 0/20, total 69/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak 0.

B15 (hemat bahan, harga 7, satu tingkat etalase, perawatan opsional) memberi +16,26 per peningkatan dan +3,00 per K. K serta B untung di semua 20 pasar. Hanya 7/20 lolos perputaran. Rata-rata 9,3 kelompok gagal insentif. Uji berikut memperkecil stok, membedakan energi tempa, upah, resep dan respons atas rugi. Kenaikan harga dibatasi pada hasil non-dasar.


stok lulus neraca, nonnegativitas dan determinisme. 1920 kasus × 2 dengan 6 pekerja.

64 pilihan. S8 teratas, sehat 0/20, seluruh ukuran utama 0/20, total 64/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak 0.

S8 dengan stok satu alat dan tiga bahan menjual rata-rata 95,9% produk Builder. Insentif lolos 16/20, tetapi kas dan perputaran 0/20. Blacksmith hanya menuntaskan 9,5% niat dan selisih kas rata-rata mencapai 5,93. Berikutnya batasi penawaran setelah rugi, arahkan ke cabang dengan pembeli dan hemat energi mingguan. Semua niat yang sudah diambil tetap masuk penyebut.


pesan lulus neraca, nonnegativitas dan determinisme. 1440 kasus × 2 dengan 6 pekerja.

48 pilihan. P0 teratas, sehat 0/20, seluruh ukuran utama 0/20, total 67/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak 0.

P0 rapat stok dan jeda dua hari setelah gagal menaikkan penyelesaian Blacksmith menjadi 39,3%. Kas tetap gagal pada semua pilihan. P0 memberi Builder +1,25 per energi sementara Blacksmith kehilangan 4,19. Langkah berikut menguji biaya dan persediaan dengan resep P satuan, harga K lebih rendah dan bengkel yang hemat energi. Tambah pesanan hanya dari kebutuhan nyata.


Percobaan hemat pertama berhenti karena ID H22 memilih mesin lama yang tidak mengenali perawatan. Gunakan awalan E dan ulangi seluruh kelompok.


hemat lulus neraca, nonnegativitas dan determinisme. 1920 kasus × 2 dengan 6 pekerja.

64 pilihan. E16 teratas, sehat 0/20, seluruh ukuran utama 0/20, total 83/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak 0.

E16 mencapai insentif 5/20, kas 0/20, dan manfaat positif K serta B 20/20. Pada E, pemain yang melihat semua etalase penuh memilih pekerjaan dasar sebelum menetapkan tahap. Ini menurunkan jumlah niat non-dasar. Untuk menghindari ketergantungan pada asumsi itu, kelompok berikut selalu mencatat kegagalan meskipun etalase penuh. Sesudah satu kegagalan, penjual menunggu sinyal pembeli. Uji harga, pesanan alat, waktu jeda, energi dan penghematan bengkel.


sinyal lulus neraca, nonnegativitas dan determinisme. 1920 kasus × 2 dengan 6 pekerja.

64 pilihan. T22 teratas, sehat 0/20, seluruh ukuran utama 0/20, total 65/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak 0.

T22 menjual lebih dari 93% per profesi secara rata-rata tetapi jarak kas 3,86 melampaui batas 0,90. T22 lolos 5/20 insentif dan 4/20 perputaran. Berikutnya uji harga yang merespons rugi kas profesi, pengurangan produksi setelah gagal dan pesanan pada saat ada kebutuhan. Uji masa tunggu terpisah dari pembatalan setelah niat.


arus lulus neraca, nonnegativitas dan determinisme. 1440 kasus × 2 dengan 6 pekerja.

48 pilihan. D40 teratas, sehat 0/20, seluruh ukuran utama 0/20, total 70/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak 0.

D40, pemenang arus, memberi K +1,96 dan B +3,13. Selisih kas rata-rata 2,55 dibandingkan 4,69 pada D8 tanpa premi rugi. D40 meloloskan 1/20 kas, 4/20 barang dan 5/20 insentif. Bekukan D40 untuk validasi pertama dengan pembanding A.


Sebelum validasi 1, Codex membekukan D40.

validasi-1 lulus neraca, nonnegativitas dan determinisme. 1400 kasus × 2 dengan 6 pekerja.

A minat 65%, sehat 0/20. Rata-rata laku Builder 50,03%.

A minat 25%, sehat 0/20. Rata-rata laku Builder 44,58%.

D40 minat 65%, sehat 0/20. Rata-rata laku Builder 94,27%.

D40 minat 25%, sehat 0/20. Rata-rata laku Builder 93,65%.

Validasi 1, D40. Dalam 40 pasar, penjualan relatif lolos 40 kali, K dan B positif bersama 38 kali, perputaran 2, kas 0, insentif 11. Tidak ada kelompok kosong. Dari 66 kegagalan insentif, 29 milik Builder. Builder gagal memenuhi separuh niat pada 32 pasar, Blacksmith pada 22. Perawatan tidak terjual. Pencarian kembali ke lima benih awal. Selanjutnya kurangi produksi alat tanpa pesanan, utamakan kelompok yang belum mencapai laba, uji harga dan masa tunggu baru serta percepat kesempatan perawatan tanpa mengurangi manfaat permanen.


pasok lulus neraca, nonnegativitas dan determinisme. 1920 kasus × 2 dengan 6 pekerja.

64 pilihan. U57 teratas, sehat 2/20, seluruh ukuran utama 2/20, total 87/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak 15.

U57 lolos bersama 2/20. Dalam seluruh putaran ini 15 pasar sehat. Semua 20 pasar U57 menjaga batas uang, laba K dan B serta penjualan relatif. Kas masih lolos 4/20. Dari 20 kegagalan kelompok, 12 mengenai Builder dan semuanya memiliki sampel. Uji berikutnya mengubah batas premi, cara menghitung rugi, umur penawaran terakhir dan harga tempa. Fokus menurunkan risiko stok sisa di akhir pekan kelima.


akhir lulus neraca, nonnegativitas dan determinisme. 1440 kasus × 2 dengan 6 pekerja.

48 pilihan. F47 teratas, sehat 2/20, seluruh ukuran utama 2/20, total 87/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak 28.

F47 mempertahankan K, B, penjualan relatif dan uang pada 20/20. Kas lolos 4, insentif 12, barang 11, bersama 2. Selisih kas turun ke 1,90. Berikutnya penjual memperbarui premi saat barang ditawarkan kembali, meninjau pesanan yang aktif, menguji jeda dan ukuran paket. Pembeli tetap membayar dari saldo sendiri.


ulang lulus neraca, nonnegativitas dan determinisme. 1440 kasus × 2 dengan 6 pekerja.

48 pilihan. L42 teratas, sehat 5/20, seluruh ukuran utama 5/20, total 91/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak 51.

L42 memperbarui harga tiap hari. Pada 20 pasar, kas lolos 8, barang 12, insentif 11 dan seluruh ukuran utama bersama 5. Harga K dan B masing-masing 3, P 15 dan perawatan 2. Bekukan pemenang L42 sebagai kandidat kedua. Ulangi pembanding A serta H22 dengan benih baru kedua. Bila masih gagal, lakukan satu penelusuran lebih rinci atas faktor penyebab dan hitung batas kompromi.


Sebelum validasi 2, Codex membekukan L42.

validasi-2 lulus neraca, nonnegativitas dan determinisme. 1460 kasus × 2 dengan 6 pekerja.

A minat 65%, sehat 0/20. Rata-rata laku Builder 50,46%.

A minat 25%, sehat 0/20. Rata-rata laku Builder 45,07%.

L42 minat 65%, sehat 0/20. Rata-rata laku Builder 91,04%.

L42 minat 25%, sehat 0/20. Rata-rata laku Builder 90,75%.

panjang-2 lulus neraca, nonnegativitas dan determinisme. 120 kasus × 2 dengan 6 pekerja.

urai-2 lulus neraca, nonnegativitas dan determinisme. 660 kasus × 2 dengan 6 pekerja.

Validasi 2, L42. Panjang 16 pekan dengan bengkel maksimal sejak awal memberi minimal 92,1% laku kumulatif. Seluruh 40 pasar lima pekan lolos uang, K dan B positif, dan penjualan terhadap kontrol. Kas hanya 3/40, barang 8/40, insentif 18/40. Kegagalan insentif terbanyak Builder 19 dan Miner 11. Pemeriksaan awal sampai arsip validasi 1 berhasil lalu berhenti karena arsip validasi 2 belum selesai. Kembali menala jumlah pesanan dan jadwal produksi untuk menekan kegagalan berulang. Periksa rentang harga dan konflik dengan data transaksi tetap sebelum menyimpulkan.


rinci lulus neraca, nonnegativitas dan determinisme. 2880 kasus × 2 dengan 6 pekerja.

96 pilihan. M67 teratas, sehat 4/20, seluruh ukuran utama 4/20, total 84/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak 69.

M67 lolos bersama 4/20 dan jumlah kelompok gagal turun menjadi 0,55. Dua pasar gagal uang. Pada transaksi L42 yang sama, hanya 112 kombinasi harga memenuhi batas beli dan laba K serta B. Paling banyak 4/40 pasar menjadi setara dengan satu daftar harga. Berikutnya silang harga barang dengan jumlah per resep dan tambahan harga Builder di sekitar L42. Bandingkan pilihan dengan harga yang bertetangga, lalu bekukan kandidat ketiga.


porsi lulus neraca, nonnegativitas dan determinisme. 2160 kasus × 2 dengan 6 pekerja.

72 pilihan. N59 teratas, sehat 3/20, seluruh ukuran utama 3/20, total 86/120 syarat. Kasus sehat seluruh pilihan pada 50 dan 100 pemain sebanyak 38.

N59 lolos bersama 3/20 dan uang 20/20. Pada 38 dari 72 konfigurasi kelompok porsi, K dan B memberi laba rata-rata positif di setiap pasar. Utamakan pemenang porsi karena M67 sudah melanggar batas uang. Bekukan N59 untuk sepuluh benih baru ketiga. L42 tetap acuan yang meraih kelulusan penalaan bersama terbanyak. Lengkapi pengujian kontribusi dan 16 pekan untuk ketiganya.


Sebelum validasi 3, Codex membekukan N59.

validasi-3 lulus neraca, nonnegativitas dan determinisme. 1460 kasus × 2 dengan 6 pekerja.

A minat 65%, sehat 0/20. Rata-rata laku Builder 50,05%.

A minat 25%, sehat 0/20. Rata-rata laku Builder 44,79%.

N59 minat 65%, sehat 0/20. Rata-rata laku Builder 90,82%.

N59 minat 25%, sehat 0/20. Rata-rata laku Builder 90,43%.

panjang-3 lulus neraca, nonnegativitas dan determinisme. 120 kasus × 2 dengan 6 pekerja.

urai-3 lulus neraca, nonnegativitas dan determinisme. 660 kasus × 2 dengan 6 pekerja.

panjang-1 lulus neraca, nonnegativitas dan determinisme. 120 kasus × 2 dengan 6 pekerja.

urai-1 lulus neraca, nonnegativitas dan determinisme. 660 kasus × 2 dengan 6 pekerja.

Validasi 3, N59. K dan B positif dan penjualan relatif terjaga di 40/40. Insentif lolos 27/40, kas 6/40, perputaran 6/40 tetapi bersama 0. Pencarian berhenti setelah tiga pembekuan. Pada transaksi tetap, 270 kombinasi harga N59 yang mempertahankan keputusan beli dan laba rata-rata K serta B memberi paling banyak 7/40 pasar setara. Itu pun belum mengatasi niat yang gagal. Pilihan harga perawatan tidak memengaruhi kas D40 karena belum ada penjualan. Diagnostik harga semula menolak data ini lalu mengecualikan barang tanpa transaksi.

Pemeriksaan ulang sempat berhenti pada pesan. Nilai opsi pasok yang belum ada pada P dan E menghasilkan NaN saat menghitung prioritas. Setelah menormalkan opsi itu menjadi salah, hasil pesan dan hemat kembali identik tanpa mengganti arsip. Seluruh 22 kelompok cocok saat dijalankan ulang dengan --cocok. Tidak ada perubahan benih, angka ambang atau kandidat.

## Sesi kedua, jatah penuh

Codex menjalankan ulang validasi-3, panjang-3 dan urai-3 dengan --cocok. Ketiganya identik. Pemeriksa berhenti pada empat catatan tambahan penjualan di hemat (E8, E9, E11 dan E47). Pada energi nol model kini mencatat null, arsip lama mencatat 1. Dua pengulangan tiap kasus cocok setelah menyelaraskan hanya kolom itu. Kelompok kosong tetap gagal. Teks laporan juga tertinggal dari pembuatnya. Sesudah regenerasi, periksa.mjs lulus untuk 22 arsip. Tidak ada penalaan lama yang diulang.

Untuk sesi kedua, kas mengikuti rumus lama, termasuk belanja dan biaya, tanpa upah. Bandingkan rerata per profesi dan seluruh pasangan pasar pada benih yang sama. Setiap pekerjaan yang selesai dihitung satu aksi (produksi, jasa, work, boss atau Mahakarya, proyek pribadi). Pembelian, percobaan gagal dan kegiatan pendamping gratis tidak dihitung. Bandingkan juga tanpa aktivitas baru. Semua rancangan baru memakai 24 energi kecuali pembanding N59. Pertahankan minat, umur, ambang dan aturan laba. Prioritas tetap lulus bersama, kemudian enam syarat dan jumlah syarat. Periksa kas dan aktivitas terpisah.

- Energi, 150 kasus dua kali. Dengan N59 yang sama, 10 energi lolos bersama 3/20 dalam penalaan. Pada 14, 18 dan 24 energi, batas uang gagal 20/20 tiap tingkat. Pada 24 energi, rata-rata aksi 73,6 terhadap 103,5 pada A. Langkah berikutnya mengurangi jeda produksi.
- Laju, 24 pilihan dan 720 kasus dua kali. C5 teratas dengan 77,3 aksi dan 42 unit per Miner. Uang masih naik rata-rata 30,1%, kas setara 1/20, sehat 0/20. Berikutnya uji proyek pribadi ketika pemain gagal berproduksi, dengan dan tanpa pembelian sukarela.

- Sketsa, 24 pilihan dan 720 kasus dua kali. Q6 mencapai 118 aksi, tetapi hanya 36,5 unit per Miner. Uang lolos 15/20, kas 1/20 dan sehat 0/20. Q7 dengan satu bahan opsional menaikkan penjualan Miner pada minat 65% ke 97,6. Pembeli K rata-rata menghemat 3,41 sebelum harga 4. Berikutnya uji cadangan stok, penggunaan alat opsional dan penyesuaian harga lebih cepat.

- Studio, 24 pilihan dan 720 kasus dua kali. V16 dengan pembelian bahan dan alat menghasilkan 92 unit per Miner, tetapi jarak kas rata-rata 6,04. Penjualan dan laba K serta B lulus 20/20, kas setara 0/20. Permintaan bahan termurah menguntungkan Miner. Berikutnya uji pilihan pajangan dari kelima profesi berdasarkan kas, dengan ambang nilai pribadi dan pembatasan belanja.

- Galeri, 24 pilihan dan 720 kasus dua kali. W10 memprioritaskan pajangan dari profesi dengan kas rendah. Dengan minat yang sama seperti kegiatan rutin, W10 lulus bersama 10/20. Kas setara 12/20. Kas per orang minimal sama dengan A pada kelima profesi sekaligus di 7/20. Di minat 25% ada profesi yang tidak memiliki peminat sehingga penjualan tidak selalu meratakan kas. Berikutnya uji pembelian pajangan setelah membuat sketsa, pilihan barang bertingkat dan cadangan.

- Kolektor, 24 pilihan dan 720 kasus dua kali. Y15 mengizinkan membeli nanti untuk sketsa lama, nilai naik sesuai tahap dan alat L3 bisa dipajang utuh. Lolos bersama 11/20, niat dan barang 18/20, kas 11/20. Pada minat 25% dan 50 pemain, tidak ada pasar yang lolos kesetaraan. Berikutnya uji harga menurut kas pelanggan tiap cabang. Harga tetap sama bagi semua pembeli sebelum pesanan.

- Jalur, 24 pilihan dan 720 kasus dua kali. Premi berdasarkan jarak kas dengan profesi pelanggan menaikkan perputaran Z18 menjadi 19/20. Kas setara 12/20 dan laba 19/20, lulus bersama 10/20. Y15 masih unggul. Bekukan Y15 untuk validasi keempat, lalu uji cara memisahkan risiko kas dari keputusan pembelian peminat yang sedikit.

- Validasi keempat, Y15 beku dari Kolektor. Empat arsip dan rekam-3 untuk aksi pembanding lulus dua kali. Y15 lolos bersama 21/40 (19 dan 2), laba dan penjualan relatif 40/40, kas setara 23/40. Tiap profesi rata-rata mempertahankan kas per orang terhadap A, tetapi hanya 15/40 pasar memenuhi syarat itu di semua profesi. Builder minimal 90,0% dengan bengkel maksimal. Tanpa pembelian galeri hanya 1/40 sehat. Berikutnya uji harga dasar sesuai biaya penjual dan batas belanja galeri dengan penyesuaian menurut kemampuan pelanggan.

- Biaya, 24 pilihan dan 720 kasus dua kali. I20 menetapkan harga minimum menurut upah penjual dan memberi premi untuk cabang yang pelanggannya lebih makmur. Jarak kas rata-rata turun ke 0,86. Lulus bersama 12/20, tetapi penjualan Miner 60,8 berbanding 134,0 di A. Selanjutnya uji permintaan logam dan kristal lewat resep, serta persediaan bahan dasar.

- Resep, 24 pilihan dan 720 kasus dua kali. J0 menghasilkan angka yang sama dengan I20. J21 mencapai volume Miner tertinggi 92,4 tetapi lulus bersama 8/20. J23 mencapai 92,2 dan 9/20. Pada validasi Y15 benih 219091 minat 65% ukuran 50, Alchemy A menerima 117 per orang. Bahkan jika 120 energi seluruhnya untuk produksi, itu 0,975 per energi. Toleransi 0,90 memaksa semua profesi positif, padahal jumlah kas perdagangan selalu nol atau negatif. Berikutnya uji harga dan pesanan lebih kecil untuk insentif, lalu harga K dan B di sekitar pilihan teratas.

- Margin, 24 pilihan dan 720 kasus dua kali. Mrg18 membatasi ukuran paket K dan mengubah margin alat. Insentif lolos 14/20, tetapi K dan B hanya untung 18/20. Hasil bersama 11/20. Berikutnya periksa pasangan harga di sekitar I20 untuk menentukan batas laba.

- Harga, 36 pilihan dan 1.080 kasus dua kali. Hrg1 (2/2/14/3 untuk K/B/P/R) menyamai 12/20 milik I20 dan mencapai 103 dibanding 102 syarat. Laba K dan B lolos 19/20. Bekukan Hrg1 untuk validasi kelima pada sepuluh benih baru. Tiga kelompok sejak I20 belum memecahkan batas 12/20. Hentikan jika validasi ini juga tidak memenuhi seluruh syarat karena konflik kas dan penjualan.

- Validasi kelima, Hrg1 beku dari Harga. Empat arsip lulus dua kali. Hrg1 lolos bersama 18/40 dan 2/40 setelah kas tiap profesi serta uji maksimal. Y15 tetap teratas, 21/40 dan 5/40. Pencarian berhenti. Tiga kelompok terakhir setelah I20 belum melampaui 12/20 dan syarat kas bertentangan pada setidaknya satu kontrol. Semua penjualan dan aksi tetap ditampilkan, termasuk kerugian volume terhadap A.

- Pemeriksaan akhir. Rekam-3 dan delapan arsip validasi, kontribusi, uji panjang dan kepekaan putaran 4–5 cocok ketika diulang dengan --cocok. Pada uji tambahan asal-4 dan asal-5 (240 kasus dua kali), Codex menandai pekan pembuatan tiap unit. Di luar kolom baru, hasilnya identik dengan uji panjang. Saat bengkel maksimal sejak awal, minimal 60,5% produksi baru Y15 dari pekan 12–16 terjual. Pada Hrg1 dengan peningkatan alami, satu pasar hanya menjual 59,2% produksi baru itu. Lihat [bukti sesi kedua](#bukti-sesi-kedua).

## Bukti dari arsip

27.000 kasus, masing-masing dua kali. 676 pilihan penalaan di luar dua pembanding. 201 dari 13.520 pasar penalaan utama sehat. Tidak ada pilihan yang lolos di semua pasar. Setiap validasi memakai satu kandidat beku dan sepuluh benih baru. Penalaan dan validasi selalu memakai benih terpisah.

| Putaran | Harga K | B | P | R | Builder ≥60% | Laba K+B | Sehat | Relatif A | Tanpa peringatan | Bersama | Barang | Kas | Insentif |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| D40 | 3 | 5 | 13 | 3 | 40 | 38 | 0 | 40 | 28 | 0 | 2 | 0 | 11 |
| L42 | 3 | 3 | 15 | 2 | 40 | 40 | 0 | 40 | 22 | 0 | 8 | 3 | 18 |
| N59 | 4 | 3 | 16 | 2 | 40 | 40 | 0 | 40 | 19 | 0 | 6 | 6 | 27 |

Tiap angka kelulusan menghitung pasar dari 40. Kolom laba mensyaratkan rata-rata positif untuk masing-masing barang dalam pasar itu. Kolom bersama belum memasukkan uji panjang. Uji dengan semua bengkel maksimal, kontribusi barang dan uji buruk tersedia per kandidat di bawah.

| Kelompok | Pilihan | Teratas | Laba K+B | Relatif A | Uang | Barang | Kas | Insentif | Sehat | Bersama |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| awal | 2 | H22 | 3 | 0 | 20 | 6 | 4 | 0 | 0 | 0 |
| bahan | 24 | K17 | 2 | 0 | 20 | 5 | 3 | 0 | 0 | 0 |
| bengkel | 36 | B15 | 20 | 0 | 19 | 7 | 3 | 0 | 0 | 0 |
| stok | 64 | S8 | 10 | 20 | 8 | 0 | 0 | 16 | 0 | 0 |
| pesan | 48 | P0 | 17 | 20 | 20 | 0 | 0 | 7 | 0 | 0 |
| hemat | 64 | E16 | 20 | 20 | 18 | 20 | 0 | 5 | 0 | 0 |
| sinyal | 64 | T22 | 19 | 20 | 16 | 4 | 0 | 5 | 0 | 0 |
| arus | 48 | D40 | 17 | 20 | 20 | 4 | 1 | 5 | 0 | 0 |
| pasok | 64 | U57 | 20 | 20 | 20 | 14 | 4 | 9 | 2 | 2 |
| akhir | 48 | F47 | 20 | 20 | 20 | 11 | 4 | 12 | 2 | 2 |
| ulang | 48 | L42 | 20 | 20 | 20 | 12 | 8 | 11 | 5 | 5 |
| rinci | 96 | M67 | 20 | 20 | 18 | 10 | 4 | 12 | 4 | 4 |
| porsi | 72 | N59 | 20 | 20 | 20 | 10 | 7 | 9 | 3 | 3 |

Tiap baris di atas menghitung kelulusan dari 20 pasar penalaan. Anggaran event dan porsi transaksi ikut dalam enam syarat. Anggaran event nol di uji utama. Uji event terpisah memakai batas 30. Percobaan E memeriksa stok sebelum menetapkan niat. Semua kandidat beku tetap menghitung niat gagal saat stok penuh. Harga yang tercantum bukan keputusan Phase 7.

### Garis tukar

Sebanyak 186 pilihan di luar E menjaga uang, keuntungan kedua barang dan penjualan relatif di setiap pasar penalaan. Tabel menunjukkan pilihan yang tidak dikalahkan sekaligus pada tiga ukuran tersisa. Baris dengan angka sama hanya muncul sekali.

| Pilihan | Barang | Kas | Insentif | Kas dan insentif | Sehat |
| --- | --- | --- | --- | --- | --- |
| U57 | 14 | 4 | 9 | 3 | 2 |
| F45 | 14 | 2 | 11 | 2 | 2 |
| F41 | 15 | 2 | 9 | 2 | 2 |
| F23 | 12 | 2 | 13 | 2 | 1 |
| L42 | 12 | 8 | 11 | 6 | 5 |
| L21 | 13 | 6 | 11 | 6 | 4 |
| M37 | 12 | 5 | 12 | 5 | 2 |
| M85 | 13 | 4 | 12 | 2 | 2 |
| M33 | 11 | 3 | 15 | 2 | 1 |
| M90 | 11 | 4 | 13 | 2 | 1 |
| M59 | 13 | 1 | 14 | 1 | 0 |
| N21 | 5 | 6 | 13 | 6 | 2 |

Untuk N59, pertahankan semua parameter kecuali harga K dan B. Berikut sembilan pasangan yang benar-benar disimulasikan ulang. Rentang yang dimaksud hanya titik uji. Tidak ada interpolasi.

| Pilihan | K | B | Laba K+B | Relatif A | Uang | Barang | Kas | Insentif | Bersama |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| N3 | 2 | 2 | 18 | 20 | 20 | 2 | 2 | 10 | 0 |
| N11 | 2 | 3 | 19 | 20 | 20 | 1 | 2 | 12 | 1 |
| N19 | 2 | 4 | 17 | 20 | 19 | 0 | 4 | 11 | 0 |
| N27 | 3 | 2 | 15 | 20 | 20 | 5 | 2 | 11 | 0 |
| N35 | 3 | 3 | 20 | 20 | 20 | 8 | 2 | 13 | 1 |
| N43 | 3 | 4 | 20 | 20 | 20 | 11 | 3 | 14 | 2 |
| N51 | 4 | 2 | 17 | 20 | 20 | 3 | 0 | 7 | 0 |
| N59 | 4 | 3 | 20 | 20 | 20 | 10 | 7 | 9 | 3 |
| N67 | 4 | 4 | 20 | 20 | 20 | 13 | 2 | 11 | 1 |

Uji batas di [batas.mjs](batas.mjs) memisahkan pengaruh harga dari perubahan perilaku. Tahan jumlah transaksi, pembeli, energi, harga masukan dan penghematan yang terealisasi. Untuk tiap barang, harga bulat harus melebihi potongan dan lebih kecil dari perkiraan manfaat terkecil saat membeli. K dan B juga harus lebih murah daripada manfaat nyata rata-rata di setiap pasar. Untuk setiap kombinasi, tambahkan perubahan harga dikali unit terjual dikurangi unit dibeli ke kas profesi, lalu bagi dengan energi. Enumerasi ini bahkan mengizinkan harga yang mungkin ditolak penjual. Jadi hasil terbaiknya merupakan batas atas pada transaksi yang sama. Pergantian pembeli atau resep dapat mengubah batas. Ini tidak membuktikan semua desain ekonomi mustahil.

### Asumsi yang menentukan hasil

| Kandidat | Jarak B | Paket K | B | P | R | Antre hari | Energi/pekan | Jeda gagal | Jeda bahan | Pengali premi | Hari terakhir hati-hati | Margin Builder |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| D40 | 12 | 11 | 6 | 2 | 12 | 3 | 10 | 6 | 2 | 3 | 0 | 0.15 |
| L42 | 16 | 11 | 12 | 2 | 21 | 5 | 10 | 6 | 3 | 9 | 3 | 0.28 |
| N59 | 16 | 11 | 12 | 2 | 21 | 5 | 10 | 6 | 3 | 9 | 3 | 0.33 |

- Gunakan [A](../biaya/beku.json), [H22](../barang-builder/beku.json), [parameter TASK-030](../barang-builder/parameter.json) dan [parameter lokal](parameter.json). Harga dasar dalam satuan uang simulasi. Upah 1, 2, 3, 4, 5 per energi dan potongan 1 untuk tiga kandidat. Lima tingkat memakai lintas, L1, L2, L3, L3 sebagai pembanding. Batas uang 20%, event 5%, jual beli antarorang 10%, minimal laku 60%, niat tercapai 50%, kedua cabang laku dan rentang kas 30% upah rata-rata. Semua tingkat harus melampaui work. OQ-022 tetap memakai proksi.
- K hanya untuk cerita work, peluang 20%. Peluang sukses terbaca 55% atau 80%. Pembeli menaksir harga dari tawaran nyata atau penjualan terakhir. Mereka menolak bila masih menyimpan bonus sendiri. Nilai nyata hanya masuk ketika logam atau kristal dasar dipakai dan ada alternatif yang mampu dibeli. Sisa hadiah bernilai nol. Hanya Blacksmith dan Jewelcraft memakai masukan itu. Pada varian langka, stok pasar terkecil menentukan jenis, dengan penjualan kumulatif sebagai pemecah seri. Ini proksi kelangkaan. Pada varian bebas jual, bahan yang tidak cocok masuk pasar. Pendapatan penjualan dicatat terpisah, tidak menambah produksi pemain ataupun nilai penghematan K. Tidak ada bonus uang selain pada pembanding H22.
- Pembeli memperkirakan nilai B dari riwayat sendiri selama proyeksi lima pekan, dengan stok sisa bernilai nol. Bahan yang dihemat bernilai biaya pesanan yang batal. Energi yang dihemat dinilai setara upah sebagai biaya peluang, bukan penerimaan tunai. Ketiga kandidat memakai tambahan unit. R menambah satu unit pada kesempatan berikut yang belum mendapat bonus, sesudah 60 hasil biasa pada D40 atau 27 pada L42 dan N59. Tanpa R, B tetap berfungsi penuh. Laba B dan R memakai uang sesudah biaya penjualan unit tambahan. P memakai nilai pribadi 12–32. K, B, R dan P berbagi stok lintas profesi masing-masing. Pembeli menjaga cadangan kas 70. Niat yang gagal tetap dihitung, termasuk kekurangan stok dan energi pada tahap yang sudah dipilih.
- Produsen mengurangi penawaran ketika stok sendiri belum laku. Setelah kegagalan mereka menunggu, kecuali ada tanda permintaan baru. D40 memberi premi sampai 6 bila rugi relatif terhadap porsi biaya pasar. L42 dan N59 memakai seluruh biaya keluar menurut bagian energi profesi dan meninjau harga tiap hari, premi maksimal 8. Pengamatan kas profesi, jeda sukarela dan pengetahuan tentang sisa hari uji adalah asumsi kuat. Harga keluaran lain ikut berubah. Membandingkan H22 dan N59 saja tidak mengisolasi pengaruh bahan mentah.
- Perubahan bonus menyentuh GAME-224/232–235 dan inventaris sumber OS-GDD-003. Bahan dasar tidak menggantikan masukan lanjutan GAME-208/461. Tinjau GAME-207/330–333 untuk resep, GAME-003/061/641–642 untuk pajangan, GAME-522/524/529/547–550 untuk penawaran dan uang muka. Perubahan jatah energi memengaruhi GAME-362–364/377–378. GAME-062 dan GAME-231 tetap diuji. Belum ada perubahan GDD atau persetujuan angka.

### D40

| Minat | Pemain | Builder min | Rerata | Neto K | Neto B | Uang | Event | Pasar | Barang | Kas | Insentif | Sehat |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 65% | 50 | 90,5% | 92,1% | 2,93 | 4,85 | 10 | 10 | 10 | 0 | 0 | 2 | 0 |
| 65% | 100 | 95,4% | 96,5% | 2,52 | 4,94 | 10 | 10 | 10 | 2 | 0 | 6 | 0 |
| 25% | 50 | 90,0% | 91,5% | 2,66 | 2,17 | 9 | 10 | 10 | 0 | 0 | 0 | 0 |
| 25% | 100 | 94,7% | 95,8% | 2,42 | 1,90 | 10 | 10 | 10 | 0 | 0 | 3 | 0 |

| Profesi | A | D40 | Min | Δ min dari A (poin) | Niat terpenuhi | Kas/energi | Beli K | Beli B | Beli P | Beli R |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Miner | 87,7% | 93,1% | 88,4% | -2,70 | 56,2% | -2,21 | 0 | 599 | 348 | 0 |
| Blacksmith | 59,8% | 93,8% | 89,4% | 23,73 | 47,6% | -2,20 | 1989 | 585 | 380 | 0 |
| Jewelcraft | 84,5% | 94,6% | 91,5% | 0,68 | 67,8% | -2,12 | 1655 | 600 | 394 | 0 |
| Alchemy | 84,1% | 94,5% | 90,8% | -3,04 | 64,3% | -1,95 | 0 | 600 | 414 | 0 |
| Builder | 47,3% | 94,0% | 90,0% | 39,40 | 44,7% | -2,61 | 0 | 592 | 366 | 0 |

Angka penjualan adalah rata-rata rasio pasar. Perubahan paling buruk memakai pasangan benih. K menghasilkan 5014 unit. Pembeli memakai 3835 dan menghemat 20335 dari 3482 pembelian yang bisa dilakukan. Biaya K 10932. Laba K pada aksi yang membelinya setara 85,5% upah aksi tersebut. K melampaui ambang pasar pada 0 uji, B dan R pada 0. Builder terlalu unggul pada 12 uji.

| Minat | Barang | Unit dibeli | Neto/unit | Neto/pembeli | Untung/pembeli | Pasar untung dari 20 | Dibuat | Neto Builder/energi |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 65% | K | 1867 | 2,66 | 8,37 | 459/593 | 20 | 1947 | 9,81 |
| 65% | B | 1492 | 4,91 | 4,91 | 782/1492 | 20 | 1578 | 11,06 |
| 65% | P | 951 | 9,16 | 9,16 | 951/951 | 20 | 960 | 12,81 |
| 65% | R | 0 | nihil | nihil | 0/0 | 0 | 0 | nihil |
| 25% | K | 1777 | 2,50 | 7,42 | 474/598 | 20 | 1892 | 9,85 |
| 25% | B | 1484 | 1,99 | 1,99 | 665/1484 | 18 | 1572 | 11,03 |
| 25% | P | 951 | 9,16 | 9,16 | 951/951 | 20 | 960 | 12,98 |
| 25% | R | 0 | nihil | nihil | 0/0 | 0 | 0 | nihil |

Neto Builder mencakup ongkos semua unit yang tidak laku. Nilai R berasal dari penjualan unit tambahan sesudah perawatan. Tingkat bengkel tidak turun bila pemain menolak R.

#### Kerugian terhadap upah

| Profesi | Kosong | Di bawah atau sama | Konsisten | Sesekali | Maks/10 | Kurang penjualan | Kurang rencana selesai |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Miner | 0 | 9 | 0 | 4 | 3 | 11 | 45 |
| Blacksmith | 0 | 8 | 0 | 4 | 3 | 9 | 326 |
| Jewelcraft | 0 | 10 | 0 | 5 | 4 | 11 | 0 |
| Alchemy | 0 | 10 | 0 | 3 | 4 | 14 | 0 |
| Builder | 0 | 29 | 0 | 12 | 5 | 36 | 775 |

Sebanyak 0 kelompok gagal konsisten dan 28 sesekali. Variasi antarbenih tidak membuktikan sebabnya acak. Berikut ukuran pasar/minat dan frekuensi dalam kurung. Miner Legendary 50/65% (3), Miner Master 50/25% (1), Miner Legendary 50/25% (3), Miner Legendary 100/25% (2), Blacksmith Intermediate 50/65% (1), Blacksmith Advance 50/65% (3), Blacksmith Advance 50/25% (3), Blacksmith Master 50/25% (1), Jewelcraft Master 50/65% (1), Jewelcraft Legendary 50/65% (2), Jewelcraft Intermediate 50/25% (2), Jewelcraft Advance 50/25% (1), Jewelcraft Master 50/25% (4), Alchemy Advance 50/25% (3), Alchemy Master 50/25% (4), Alchemy Legendary 50/25% (3), Builder Intermediate 50/65% (2), Builder Advance 50/65% (1), Builder Master 50/65% (1), Builder Legendary 50/65% (2), Builder Advance 100/65% (1), Builder Legendary 100/65% (3), Builder Advance 50/25% (5), Builder Master 50/25% (2), Builder Legendary 50/25% (4), Builder Advance 100/25% (3), Builder Master 100/25% (3), Builder Legendary 100/25% (2).

Dengan sisa stok termahal laku lebih dahulu pada harga terakhir, kelompok yang rugi memerlukan sekurangnya 81 penjualan tambahan. Caranya, hitung biaya ditambah upah untuk energi pembanding dikurangi penerimaan bersih, lalu kurangi harga sesudah potongan sampai selisih negatif. Target perputaran masih memerlukan 1146 keberhasilan di tahap tujuan pada jumlah niat yang sama. Penjualan stok tidak mengubah jumlah niat yang berhasil.

#### Batas perubahan harga

Batas atas harga K/B/P berturut-turut 3/3/13. 48 kombinasi harga menyisakan paling banyak 3/40 pasar dengan kas setara. Di pasar tersulit, selisih terkecil masih 9,59 per energi, di atas batas 0,90. Bahkan dengan memilih daftar berbeda untuk setiap pasar dari himpunan tersebut, paling banyak 4 pasar bisa setara.

#### Kontribusi dan daya tahan

| Pilihan | Builder 65% | Builder 25% | Unit/Builder | Unit/Miner | Miner laku |
| --- | --- | --- | --- | --- | --- |
| dasar | 93,4% | 92,5% | 10,9 | 40,3 | 94,6% |
| K | 93,1% | 93,1% | 16,7 | 34,3 | 93,8% |
| B | 93,3% | 93,3% | 15,8 | 39,4 | 94,1% |
| P | 94,4% | 94,1% | 13,9 | 40,4 | 94,5% |
| KB | 93,9% | 93,0% | 21,6 | 33,3 | 93,1% |
| KP | 93,4% | 94,2% | 19,5 | 35,0 | 93,7% |
| BP | 94,3% | 94,2% | 18,7 | 38,9 | 94,1% |
| KBP | 94,3% | 93,7% | 24,5 | 34,0 | 93,1% |

Dasar memakai kebijakan kandidat tanpa barang baru. B mencakup peluang perawatan. Kolom unit menunjukkan rata-rata penjualan per anggota profesi per pasar pada kedua minat. Perubahan juga memuat reaksi pemain terhadap stok dan kas. Minat dekorasi 0% memberi 0 pembelian (93,5% laku Builder), 25% memberi 702 pembelian (93,5% laku Builder), 65% memberi 1902 pembelian (94,0% laku Builder), 100% memberi 2828 pembelian (94,2% laku Builder).

| Awal | Minat | Min laku 16 pekan | Min jual/buat 12–16 | B pekan 1–5 | B pekan 12–16 | R total | Uang maks 4 pekan | Jendela gagal |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| alami | 65% | 92,3% | 93,1% | 1492 | 0 | 682 | 21,2% | 6 |
| alami | 25% | 91,5% | 83,5% | 1484 | 0 | 374 | 25,5% | 117 |
| maksimal | 65% | 92,6% | 87,0% | 0 | 0 | 781 | 22,1% | 2 |
| maksimal | 25% | 91,0% | 86,5% | 0 | 0 | 611 | 24,1% | 114 |

Rasio lima pekan terakhir dapat mencakup penjualan stok lama. Jika seluruh stok awal pekan ke-12 terjual lebih dahulu, batas bawah penjualan produksi baru di pasar maksimal adalah 55,4%. Setiap baris memuat 20 pasar dan 240 jendela uang. Uji 16 pekan hanya diagnosis.

#### Skenario terpisah

| Pasar | Uji | Sehat | Builder laku | Δ uang rata-rata | Uang lolos |
| --- | --- | --- | --- | --- | --- |
| 10 pemain | 20 | 0 | 68,6% | 9,7% | 20 |
| Pemula | 40 | 0 | 81,8% | 14,9% | 40 |
| Hanya work | 40 | 0 | tanpa produksi | 36,4% | 0 |
| Tanpa Builder | 20 | 0 | tanpa produksi | 31,0% | 0 |
| Tanpa latihan dan pameran | 20 | 0 | 93,8% | 23,3% | 0 |
| Timpang | 20 | 0 | 93,6% | 24,6% | 0 |
| Dua tingkat | 40 | 0 | 93,6% | 16,1% | 37 |
| Legendary | 40 | 0 | 93,7% | 20,2% | 20 |
| Akun ganda | 40 | 0 | 94,1% | 15,2% | 40 |
| Jarang work | 40 | 0 | 93,7% | 5,1% | 40 |
| Event biasa | 40 | 0 | 93,9% | 15,2% | 39 |
| Event harian | 40 | 0 | 93,8% | 18,1% | 30 |

Tanpa kegiatan, kedua minat menghasilkan data identik. Tabel menghitung satu salinan. Uji tanpa Builder tetap menghitung profesi yang kosong sebagai gagal.

### L42

| Minat | Pemain | Builder min | Rerata | Neto K | Neto B | Uang | Event | Pasar | Barang | Kas | Insentif | Sehat |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 65% | 50 | 85,6% | 88,9% | 4,98 | 3,00 | 10 | 10 | 10 | 0 | 1 | 1 | 0 |
| 65% | 100 | 92,1% | 93,2% | 4,40 | 3,48 | 10 | 10 | 10 | 5 | 0 | 9 | 0 |
| 25% | 50 | 84,6% | 88,3% | 4,23 | 2,58 | 10 | 10 | 10 | 1 | 1 | 1 | 0 |
| 25% | 100 | 90,4% | 93,2% | 3,66 | 2,51 | 10 | 10 | 10 | 2 | 1 | 7 | 0 |

| Profesi | A | H22 | L42 | Min | Δ min dari A (poin) | Niat terpenuhi | Kas/energi | Beli K | Beli B | Beli P | Beli R |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Miner | 87,5% | 74,2% | 94,5% | 90,3% | -2,33 | 49,4% | -2,21 | 0 | 598 | 314 | 93 |
| Blacksmith | 60,7% | 58,3% | 93,3% | 89,8% | 21,58 | 50,5% | -2,78 | 1858 | 581 | 306 | 0 |
| Jewelcraft | 85,2% | 79,6% | 95,8% | 92,8% | 0,84 | 63,9% | -2,27 | 1701 | 600 | 332 | 345 |
| Alchemy | 85,3% | 79,8% | 95,9% | 93,2% | 2,57 | 58,1% | -2,08 | 0 | 600 | 330 | 307 |
| Builder | 47,8% | 74,5% | 90,9% | 84,6% | 34,11 | 51,3% | -2,02 | 0 | 582 | 360 | 0 |

Angka penjualan adalah rata-rata rasio pasar. Perubahan paling buruk memakai pasangan benih. K menghasilkan 4884 unit. Pembeli memakai 3718 dan menghemat 25689 dari 3481 pembelian yang bisa dilakukan. Biaya K 10677. Laba K pada aksi yang membelinya setara 141,8% upah aksi tersebut. K melampaui ambang pasar pada 1 uji, B dan R pada 0. Builder terlalu unggul pada 17 uji.

| Minat | Barang | Unit dibeli | Neto/unit | Neto/pembeli | Untung/pembeli | Pasar untung dari 20 | Dibuat | Neto Builder/energi |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 65% | K | 1767 | 4,59 | 13,56 | 502/598 | 20 | 1870 | 8,60 |
| 65% | B | 1483 | 3,32 | 3,32 | 715/1483 | 20 | 1668 | 7,23 |
| 65% | P | 821 | 8,80 | 8,80 | 821/821 | 20 | 834 | 13,45 |
| 65% | R | 419 | 2,99 | 2,99 | 208/419 | 18 | 588 | 4,18 |
| 25% | K | 1792 | 3,85 | 11,51 | 486/600 | 20 | 1892 | 9,15 |
| 25% | B | 1478 | 2,53 | 2,53 | 673/1478 | 20 | 1656 | 7,47 |
| 25% | P | 821 | 8,80 | 8,80 | 821/821 | 20 | 836 | 13,64 |
| 25% | R | 326 | 0,98 | 0,98 | 120/326 | 14 | 504 | 3,54 |

Neto Builder mencakup ongkos semua unit yang tidak laku. Nilai R berasal dari penjualan unit tambahan sesudah perawatan. Tingkat bengkel tidak turun bila pemain menolak R.

#### Kerugian terhadap upah

| Profesi | Kosong | Di bawah atau sama | Konsisten | Sesekali | Maks/10 | Kurang penjualan | Kurang rencana selesai |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Miner | 0 | 11 | 0 | 7 | 3 | 15 | 183 |
| Blacksmith | 0 | 2 | 0 | 1 | 2 | 3 | 171 |
| Jewelcraft | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Alchemy | 0 | 3 | 0 | 2 | 2 | 4 | 0 |
| Builder | 0 | 19 | 0 | 8 | 4 | 22 | 85 |

Sebanyak 0 kelompok gagal konsisten dan 18 sesekali. Variasi antarbenih tidak membuktikan sebabnya acak. Berikut ukuran pasar/minat dan frekuensi dalam kurung. Miner Intermediate 50/65% (1), Miner Legendary 50/65% (1), Miner Intermediate 50/25% (1), Miner Advance 50/25% (2), Miner Master 50/25% (3), Miner Legendary 50/25% (2), Miner Legendary 100/25% (1), Blacksmith Advance 50/65% (2), Alchemy Legendary 50/65% (1), Alchemy Legendary 50/25% (2), Builder Advance 50/65% (2), Builder Master 50/65% (2), Builder Legendary 50/65% (4), Builder Advance 100/65% (1), Builder Advance 50/25% (2), Builder Master 50/25% (4), Builder Legendary 50/25% (2), Builder Legendary 100/25% (2).

Dengan sisa stok termahal laku lebih dahulu pada harga terakhir, kelompok yang rugi memerlukan sekurangnya 44 penjualan tambahan. Caranya, hitung biaya ditambah upah untuk energi pembanding dikurangi penerimaan bersih, lalu kurangi harga sesudah potongan sampai selisih negatif. Target perputaran masih memerlukan 439 keberhasilan di tahap tujuan pada jumlah niat yang sama. Penjualan stok tidak mengubah jumlah niat yang berhasil.

#### Batas perubahan harga

Batas atas harga K/B/P/R berturut-turut 3/3/15/3. 112 kombinasi harga menyisakan paling banyak 4/40 pasar dengan kas setara. Di pasar tersulit, selisih terkecil masih 7,63 per energi, di atas batas 0,90. Bahkan dengan memilih daftar berbeda untuk setiap pasar dari himpunan tersebut, paling banyak 8 pasar bisa setara.

#### Kontribusi dan daya tahan

| Pilihan | Builder 65% | Builder 25% | Unit/Builder | Unit/Miner | Miner laku |
| --- | --- | --- | --- | --- | --- |
| dasar | 93,1% | 92,4% | 10,2 | 33,0 | 96,3% |
| K | 93,7% | 92,7% | 16,0 | 27,3 | 95,3% |
| B | 88,8% | 89,3% | 16,6 | 32,7 | 95,6% |
| P | 93,8% | 93,9% | 12,9 | 32,9 | 96,2% |
| KB | 90,1% | 89,5% | 22,0 | 26,8 | 94,6% |
| KP | 93,8% | 93,4% | 18,6 | 27,0 | 95,0% |
| BP | 89,3% | 90,6% | 19,3 | 32,4 | 95,7% |
| KBP | 91,0% | 90,7% | 24,8 | 26,6 | 94,5% |

Dasar memakai kebijakan kandidat tanpa barang baru. B mencakup peluang perawatan. Kolom unit menunjukkan rata-rata penjualan per anggota profesi per pasar pada kedua minat. Perubahan juga memuat reaksi pemain terhadap stok dan kas. Minat dekorasi 0% memberi 0 pembelian (89,8% laku Builder), 25% memberi 668 pembelian (90,2% laku Builder), 65% memberi 1642 pembelian (90,9% laku Builder), 100% memberi 2536 pembelian (91,1% laku Builder).

| Awal | Minat | Min laku 16 pekan | Min jual/buat 12–16 | B pekan 1–5 | B pekan 12–16 | R total | Uang maks 4 pekan | Jendela gagal |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| alami | 65% | 90,3% | 77,1% | 1483 | 0 | 1950 | 19,5% | 0 |
| alami | 25% | 89,9% | 85,0% | 1478 | 0 | 1615 | 23,1% | 19 |
| maksimal | 65% | 92,7% | 91,1% | 0 | 0 | 2074 | 19,3% | 0 |
| maksimal | 25% | 92,1% | 86,2% | 0 | 0 | 1739 | 22,7% | 22 |

Rasio lima pekan terakhir dapat mencakup penjualan stok lama. Jika seluruh stok awal pekan ke-12 terjual lebih dahulu, batas bawah penjualan produksi baru di pasar maksimal adalah 64,8%. Setiap baris memuat 20 pasar dan 240 jendela uang. Uji 16 pekan hanya diagnosis.

#### Skenario terpisah

| Pasar | Uji | Sehat | Builder laku | Δ uang rata-rata | Uang lolos |
| --- | --- | --- | --- | --- | --- |
| 10 pemain | 20 | 0 | 51,9% | 16,7% | 18 |
| Pemula | 40 | 0 | 76,1% | 14,8% | 40 |
| Hanya work | 40 | 0 | tanpa produksi | 36,4% | 0 |
| Tanpa Builder | 20 | 0 | tanpa produksi | 30,6% | 0 |
| Tanpa latihan dan pameran | 20 | 0 | 87,4% | 21,9% | 3 |
| Timpang | 20 | 0 | 89,1% | 24,5% | 0 |
| Dua tingkat | 40 | 1 | 89,6% | 18,6% | 33 |
| Legendary | 40 | 0 | 91,7% | 29,4% | 0 |
| Akun ganda | 40 | 0 | 91,4% | 17,3% | 39 |
| Jarang work | 40 | 4 | 90,0% | 5,9% | 40 |
| Event biasa | 40 | 0 | 90,9% | 17,4% | 39 |
| Event harian | 40 | 0 | 90,8% | 20,2% | 18 |

Tanpa kegiatan, kedua minat menghasilkan data identik. Tabel menghitung satu salinan. Uji tanpa Builder tetap menghitung profesi yang kosong sebagai gagal.

### N59

| Minat | Pemain | Builder min | Rerata | Neto K | Neto B | Uang | Event | Pasar | Barang | Kas | Insentif | Sehat |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 65% | 50 | 85,9% | 88,5% | 3,90 | 3,60 | 10 | 10 | 10 | 0 | 1 | 5 | 0 |
| 65% | 100 | 90,8% | 93,1% | 3,83 | 4,08 | 10 | 10 | 10 | 4 | 4 | 10 | 0 |
| 25% | 50 | 82,6% | 86,9% | 3,46 | 3,03 | 10 | 10 | 10 | 0 | 1 | 4 | 0 |
| 25% | 100 | 92,7% | 94,0% | 3,43 | 2,94 | 10 | 10 | 10 | 2 | 0 | 8 | 0 |

| Profesi | A | H22 | N59 | Min | Δ min dari A (poin) | Niat terpenuhi | Kas/energi | Beli K | Beli B | Beli P | Beli R |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Miner | 87,9% | 74,0% | 94,4% | 88,4% | -2,59 | 47,5% | -2,34 | 0 | 599 | 326 | 67 |
| Blacksmith | 60,1% | 58,2% | 93,1% | 89,3% | 19,89 | 49,0% | -2,92 | 1948 | 576 | 312 | 0 |
| Jewelcraft | 84,9% | 78,6% | 95,9% | 93,2% | 2,04 | 61,2% | -2,32 | 1726 | 600 | 280 | 338 |
| Alchemy | 84,5% | 79,2% | 95,8% | 93,5% | 0,43 | 58,4% | -2,30 | 0 | 600 | 304 | 290 |
| Builder | 47,4% | 74,7% | 90,6% | 82,6% | 34,69 | 52,0% | -1,51 | 0 | 575 | 302 | 0 |

Angka penjualan adalah rata-rata rasio pasar. Perubahan paling buruk memakai pasangan benih. K menghasilkan 5014 unit. Pembeli memakai 3781 dan menghemat 28096 dari 3534 pembelian yang bisa dilakukan. Biaya K 14696. Laba K pada aksi yang membelinya setara 123,0% upah aksi tersebut. K melampaui ambang pasar pada 0 uji, B dan R pada 0. Builder terlalu unggul pada 21 uji.

| Minat | Barang | Unit dibeli | Neto/unit | Neto/pembeli | Untung/pembeli | Pasar untung dari 20 | Dibuat | Neto Builder/energi |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 65% | K | 1850 | 3,85 | 11,95 | 460/596 | 20 | 1958 | 17,33 |
| 65% | B | 1475 | 3,92 | 3,92 | 727/1475 | 20 | 1656 | 6,78 |
| 65% | P | 762 | 8,15 | 8,15 | 762/762 | 20 | 774 | 14,16 |
| 65% | R | 389 | 2,61 | 2,61 | 175/389 | 19 | 567 | 2,44 |
| 25% | K | 1824 | 3,44 | 10,46 | 439/600 | 20 | 1936 | 17,84 |
| 25% | B | 1475 | 2,97 | 2,97 | 664/1475 | 20 | 1680 | 6,63 |
| 25% | P | 762 | 8,15 | 8,15 | 762/762 | 20 | 774 | 14,98 |
| 25% | R | 306 | 1,63 | 1,63 | 119/306 | 18 | 441 | 4,10 |

Neto Builder mencakup ongkos semua unit yang tidak laku. Nilai R berasal dari penjualan unit tambahan sesudah perawatan. Tingkat bengkel tidak turun bila pemain menolak R.

#### Kerugian terhadap upah

| Profesi | Kosong | Di bawah atau sama | Konsisten | Sesekali | Maks/10 | Kurang penjualan | Kurang rencana selesai |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Miner | 0 | 5 | 0 | 3 | 2 | 13 | 317 |
| Blacksmith | 0 | 2 | 0 | 2 | 1 | 3 | 224 |
| Jewelcraft | 0 | 2 | 0 | 2 | 1 | 3 | 0 |
| Alchemy | 0 | 2 | 0 | 2 | 1 | 3 | 12 |
| Builder | 0 | 9 | 0 | 7 | 3 | 10 | 47 |

Sebanyak 0 kelompok gagal konsisten dan 16 sesekali. Variasi antarbenih tidak membuktikan sebabnya acak. Berikut ukuran pasar/minat dan frekuensi dalam kurung. Miner Master 50/65% (2), Miner Master 50/25% (1), Miner Legendary 50/25% (2), Blacksmith Advance 50/65% (1), Blacksmith Master 50/25% (1), Jewelcraft Master 50/65% (1), Jewelcraft Advance 50/25% (1), Alchemy Advance 50/65% (1), Alchemy Advance 50/25% (1), Builder Legendary 50/65% (1), Builder Intermediate 50/25% (1), Builder Advance 50/25% (1), Builder Master 50/25% (1), Builder Legendary 50/25% (3), Builder Master 100/25% (1), Builder Legendary 100/25% (1).

Dengan sisa stok termahal laku lebih dahulu pada harga terakhir, kelompok yang rugi memerlukan sekurangnya 32 penjualan tambahan. Caranya, hitung biaya ditambah upah untuk energi pembanding dikurangi penerimaan bersih, lalu kurangi harga sesudah potongan sampai selisih negatif. Target perputaran masih memerlukan 600 keberhasilan di tahap tujuan pada jumlah niat yang sama. Penjualan stok tidak mengubah jumlah niat yang berhasil.

#### Batas perubahan harga

Batas atas harga K/B/P/R berturut-turut 4/3/16/4. 270 kombinasi harga menyisakan paling banyak 7/40 pasar dengan kas setara. Di pasar tersulit, selisih terkecil masih 6,11 per energi, di atas batas 0,90. Bahkan dengan memilih daftar berbeda untuk setiap pasar dari himpunan tersebut, paling banyak 11 pasar bisa setara.

#### Kontribusi dan daya tahan

| Pilihan | Builder 65% | Builder 25% | Unit/Builder | Unit/Miner | Miner laku |
| --- | --- | --- | --- | --- | --- |
| dasar | 92,9% | 92,8% | 10,2 | 32,7 | 96,2% |
| K | 93,4% | 93,1% | 16,2 | 26,4 | 95,1% |
| B | 88,3% | 88,0% | 16,5 | 32,0 | 95,7% |
| P | 93,9% | 93,7% | 12,6 | 32,0 | 96,0% |
| KB | 90,3% | 89,6% | 22,2 | 26,0 | 94,5% |
| KP | 93,9% | 93,9% | 18,4 | 26,2 | 95,0% |
| BP | 90,3% | 89,5% | 18,9 | 31,8 | 95,6% |
| KBP | 90,8% | 90,4% | 24,5 | 26,0 | 94,4% |

Dasar memakai kebijakan kandidat tanpa barang baru. B mencakup peluang perawatan. Kolom unit menunjukkan rata-rata penjualan per anggota profesi per pasar pada kedua minat. Perubahan juga memuat reaksi pemain terhadap stok dan kas. Minat dekorasi 0% memberi 0 pembelian (90,0% laku Builder), 25% memberi 614 pembelian (90,2% laku Builder), 65% memberi 1524 pembelian (90,6% laku Builder), 100% memberi 2372 pembelian (91,2% laku Builder).

| Awal | Minat | Min laku 16 pekan | Min jual/buat 12–16 | B pekan 1–5 | B pekan 12–16 | R total | Uang maks 4 pekan | Jendela gagal |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| alami | 65% | 90,9% | 93,5% | 1475 | 0 | 1896 | 19,2% | 0 |
| alami | 25% | 90,1% | 87,2% | 1475 | 0 | 1622 | 21,9% | 29 |
| maksimal | 65% | 92,2% | 91,4% | 0 | 0 | 2016 | 19,7% | 0 |
| maksimal | 25% | 91,9% | 86,6% | 0 | 0 | 1726 | 22,3% | 37 |

Rasio lima pekan terakhir dapat mencakup penjualan stok lama. Jika seluruh stok awal pekan ke-12 terjual lebih dahulu, batas bawah penjualan produksi baru di pasar maksimal adalah 63,6%. Setiap baris memuat 20 pasar dan 240 jendela uang. Uji 16 pekan hanya diagnosis.

#### Skenario terpisah

| Pasar | Uji | Sehat | Builder laku | Δ uang rata-rata | Uang lolos |
| --- | --- | --- | --- | --- | --- |
| 10 pemain | 20 | 0 | 55,3% | 16,9% | 18 |
| Pemula | 40 | 0 | 77,0% | 14,8% | 40 |
| Hanya work | 40 | 0 | tanpa produksi | 36,4% | 0 |
| Tanpa Builder | 20 | 0 | tanpa produksi | 30,8% | 0 |
| Tanpa latihan dan pameran | 20 | 0 | 87,8% | 22,1% | 1 |
| Timpang | 20 | 0 | 89,3% | 24,4% | 0 |
| Dua tingkat | 40 | 0 | 89,3% | 19,1% | 27 |
| Legendary | 40 | 0 | 91,3% | 29,4% | 0 |
| Akun ganda | 40 | 2 | 91,0% | 17,6% | 39 |
| Jarang work | 40 | 2 | 89,8% | 6,1% | 40 |
| Event biasa | 40 | 0 | 90,5% | 17,8% | 39 |
| Event harian | 40 | 0 | 90,4% | 20,6% | 13 |

Tanpa kegiatan, kedua minat menghasilkan data identik. Tabel menghitung satu salinan. Uji tanpa Builder tetap menghitung profesi yang kosong sebagai gagal.

## Reproduksi

Jalankan dari root worktree dengan Node.js v24.18.0. Pemeriksaan biasa memeriksa arsip, jadwal, pembekuan, perhitungan ulang, laporan PO dan tabel bukti.

```text
node drafts/simulasi-ekonomi/bahan-mentah/periksa.mjs
```

Tambahkan `--ulang` untuk menjalankan setiap kelompok terpisah dan membandingkan hasil dengan arsip tanpa menimpanya. Untuk satu kelompok gunakan `node drafts/simulasi-ekonomi/bahan-mentah/simulasi.mjs pasok --cocok`. Ganti pasok dengan nama berkas tanpa akhiran .json.gz. Maksimal enam pekerja, disesuaikan dengan CPU dan memori bebas. Setiap kasus memeriksa neraca harian dan nonnegativitas, lalu mengulang simulasi dan membandingkan keluaran lengkap sebelum meringkas arsip.

| Arsip | Kasus |
| --- | --- |
| [awal](awal.json.gz) | 60 |
| [bahan](bahan.json.gz) | 720 |
| [bengkel](bengkel.json.gz) | 1080 |
| [stok](stok.json.gz) | 1920 |
| [pesan](pesan.json.gz) | 1440 |
| [hemat](hemat.json.gz) | 1920 |
| [sinyal](sinyal.json.gz) | 1920 |
| [arus](arus.json.gz) | 1440 |
| [pasok](pasok.json.gz) | 1920 |
| [akhir](akhir.json.gz) | 1440 |
| [ulang](ulang.json.gz) | 1440 |
| [rinci](rinci.json.gz) | 2880 |
| [porsi](porsi.json.gz) | 2160 |
| [validasi-1](validasi-1.json.gz) | 1400 |
| [urai-1](urai-1.json.gz) | 660 |
| [panjang-1](panjang-1.json.gz) | 120 |
| [validasi-2](validasi-2.json.gz) | 1460 |
| [urai-2](urai-2.json.gz) | 660 |
| [panjang-2](panjang-2.json.gz) | 120 |
| [validasi-3](validasi-3.json.gz) | 1460 |
| [urai-3](urai-3.json.gz) | 660 |
| [panjang-3](panjang-3.json.gz) | 120 |

## Bukti sesi kedua

13.150 kasus dua kali. Penalaan mencakup 252 kombinasi termasuk pengulangan titik acuan, di luar uji jatah. Tiap hasil penalaan memakai 20 pasar utama. Empat tingkat pertama mengubah jatah N59 saja. Semua pengujian C sampai Hrg memakai 24 energi. Hasil validasi memakai sepuluh benih baru per putaran. Pemilihan saat penalaan mengikuti urutan kelulusan bersama lima butir jangka pendek, sehat, jumlah syarat, tanpa masalah pada laba, penjualan dan risiko, lalu penalti. Pemeriksaan tambahan membandingkan kas dengan A pada ukuran, minat dan benih yang sama. Uji 10 pemain tidak menentukan kelulusan.

| Uji | Aksi/orang | Unit Miner | Unit Builder | Perubahan uang | Uang | Event | Pasar | Barang | Kas | Insentif | Bersama |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 103,5 | 134,0 | 17,8 | 3,5% | 20 | 20 | 20 | 0 | 3 | 0 | 0 |
| N10 | 49,5 | 25,9 | 24,2 | 17,4% | 20 | 20 | 20 | 10 | 7 | 9 | 3 |
| N14 | 64,5 | 29,0 | 26,9 | 27,9% | 0 | 20 | 20 | 16 | 0 | 11 | 0 |
| N18 | 71,9 | 30,1 | 28,1 | 32,1% | 0 | 20 | 20 | 17 | 1 | 14 | 0 |
| N24 | 73,6 | 30,6 | 28,3 | 32,8% | 0 | 20 | 20 | 20 | 1 | 16 | 0 |

| Kelompok | Pilihan | Teratas | Unit Miner | Laba | Relatif A | Uang | Barang | Kas | Insentif | Sehat | Bersama | Kas ≥ A |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| laju | 24 | C5 | 42,0 | 20 | 20 | 0 | 10 | 1 | 15 | 0 | 0 | 6 |
| sketsa | 24 | Q6 | 36,5 | 20 | 20 | 15 | 12 | 1 | 13 | 0 | 0 | 10 |
| studio | 24 | V16 | 92,0 | 20 | 20 | 19 | 12 | 0 | 9 | 0 | 0 | 4 |
| galeri | 24 | W10 | 61,1 | 20 | 20 | 19 | 13 | 12 | 13 | 10 | 10 | 7 |
| kolektor | 24 | Y15 | 57,1 | 20 | 20 | 17 | 18 | 11 | 16 | 11 | 11 | 5 |
| jalur | 24 | Z18 | 57,9 | 19 | 20 | 15 | 19 | 12 | 15 | 10 | 10 | 5 |
| biaya | 24 | I20 | 60,8 | 20 | 20 | 18 | 19 | 13 | 12 | 12 | 12 | 5 |
| resep | 24 | J0 | 60,8 | 20 | 20 | 18 | 19 | 13 | 12 | 12 | 12 | 5 |
| margin | 24 | Mrg18 | 60,1 | 18 | 20 | 17 | 19 | 12 | 14 | 11 | 11 | 5 |
| harga | 36 | Hrg1 | 61,1 | 19 | 20 | 19 | 18 | 13 | 13 | 12 | 12 | 4 |

| Versi | Minat | Pemain | Builder min | Uang | Event | Pasar | Barang | Kas | Insentif | Sehat | Bersama | Kas ≥ A | Pajangan/orang |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Y15 | 65,0% | 50 | 89,9% | 10 | 10 | 10 | 10 | 9 | 10 | 9 | 9 | 2 | 17,5 |
| Y15 | 65,0% | 100 | 94,4% | 10 | 10 | 10 | 10 | 10 | 10 | 10 | 10 | 1 | 17,5 |
| Y15 | 25,0% | 50 | 82,4% | 8 | 10 | 10 | 8 | 2 | 1 | 0 | 0 | 5 | 4,5 |
| Y15 | 25,0% | 100 | 90,7% | 7 | 10 | 10 | 9 | 2 | 8 | 2 | 2 | 7 | 3,2 |
| Hrg1 | 65,0% | 50 | 87,7% | 10 | 10 | 10 | 10 | 9 | 8 | 7 | 7 | 0 | 16,5 |
| Hrg1 | 65,0% | 100 | 92,3% | 10 | 10 | 10 | 10 | 9 | 10 | 9 | 9 | 2 | 16,3 |
| Hrg1 | 25,0% | 50 | 80,7% | 8 | 10 | 10 | 5 | 3 | 0 | 0 | 0 | 6 | 4,5 |
| Hrg1 | 25,0% | 100 | 88,6% | 8 | 10 | 10 | 8 | 2 | 7 | 2 | 2 | 4 | 4,1 |

| Validasi | Versi | Laku | Laba | Sehat | Relatif A | Risiko aman | Bersama | Kas ≥ A | Semua + kas dan maksimal | Mustahil dengan arus tetap |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 4 | Y15 | 40 | 40 | 21 | 40 | 33 | 21 | 15 | 5 | 23 |
| 5 | Hrg1 | 40 | 40 | 18 | 40 | 32 | 18 | 12 | 2 | 21 |

Kolom bersama memakai penjualan minimal Builder, rata-rata laba positif K dan B, enam syarat, penjualan semua profesi terhadap A serta tiga batas risiko. Kolom semua menambahkan kas per orang setiap profesi dan penjualan Builder minimal 60% saat bengkel sudah maksimal selama 16 pekan. Dalam perbandingan ini, Y15 menempati urutan pertama berdasarkan kolom semua, lalu bersama, lalu kas terjaga. Benih berbeda antarputaran sehingga selisih keberhasilan kedua kandidat tidak mengisolasi pengaruh parameter.

### Mengapa kas sulit setara

Pada validasi keempat, benih 219091, 50 pemain dan minat 65,0%, Alchemy di A menerima 1170 bersih untuk 10 orang. Mempertahankan 117 per orang dengan paling banyak 120 energi menuntut sedikitnya 0,975 per energi. Dengan upah 1–5, batas selisih 0,90 membuat empat profesi lain harus menerima sedikitnya 0,075 per energi. Semua harus positif. Padahal jumlah kas profesi sama dengan negatif biaya pasar, perbaikan mandiri dan rumah. Upah work tidak masuk ukuran kas ini. Konflik berlaku pada pasar tersebut untuk desain dengan batas, sumber, jatah dan upah yang sama. Mengubah minat atau tingkat upah bisa mengubah hasil.

Batas kedua menahan energi produksi dan jumlah seluruh biaya keluar. Tulis Aⱼ untuk kas kontrol tiap profesi dan Eⱼ untuk energi produksinya pada kandidat. Jumlah pemain per profesi sama dengan kontrol. Bila semua kas minimal sama dengan A, pendapatan tertinggi per energi setidaknya r = maks(Aⱼ/Eⱼ). Kas tiap profesi setidaknya nilai terbesar antara Aⱼ dan pembulatan ke atas dari Eⱼ × (r − batas). Jika jumlah batas bawah itu melebihi kas yang tersedia, mengubah harga saja tidak cukup. Batas ini bahkan mengizinkan pembagian hasil tanpa mempertimbangkan kesediaan pembeli.

| Versi | Pemain | Jarak rata-rata | Variasi benih | Simpangan benih | Jarak rerata 65% | Jarak rerata 25% | Kas setara |
| --- | --- | --- | --- | --- | --- | --- | --- |
| N59 | 50 | 3,2 | 58,9% | 1,01 | 2,01 | 3,14 | 2/20 |
| N59 | 100 | 1,6 | 83,2% | 0,59 | 0,68 | 0,87 | 4/20 |
| Y15 | 50 | 1,1 | 87,5% | 0,54 | 0,32 | 0,81 | 11/20 |
| Y15 | 100 | 1,0 | 80,9% | 0,48 | 0,04 | 1,01 | 12/20 |
| Hrg1 | 50 | 1,0 | 69,9% | 0,41 | 0,22 | 1,03 | 12/20 |
| Hrg1 | 100 | 0,8 | 53,3% | 0,32 | 0,08 | 1,17 | 11/20 |

Pada setiap pasar kurangi kas per energi setiap profesi dengan rata-rata lima profesi di pasar itu. Untuk tiap ukuran, minat dan profesi, ambil rata-rata selisih pada sepuluh benih. Variasi benih adalah jumlah kuadrat simpangan dari rata-rata tersebut dibagi jumlah kuadrat selisih semula. Simpangan benih memakai akar rata-rata kuadrat dalam satuan kas per energi. Sisanya pada kolom persentase berasal dari beda rata-rata yang menetap pada sampel. Angka ini tidak mengukur persentase kegagalan akibat ukuran pasar saja. Perubahan benih juga mengubah siapa yang berminat, kehadiran, pesanan dan urutan transaksi. Pasar 50 memulai dua pemain per tingkat dan profesi, pasar 100 empat. Kas menggabungkan 10 atau 20 pemain per profesi. Insentif tetap diuji per tingkat.

| Versi | Pemain | Miner | Blacksmith | Jewelcraft | Alchemy | Builder |
| --- | --- | --- | --- | --- | --- | --- |
| N59 | 50 | -2,32 | -3,52 | -2,24 | -2,28 | -0,95 |
| N59 | 100 | -2,36 | -2,33 | -2,40 | -2,31 | -2,07 |
| Y15 | 50 | -1,93 | -2,19 | -2,16 | -1,94 | -2,37 |
| Y15 | 100 | -2,19 | -2,47 | -2,15 | -1,96 | -2,14 |
| Hrg1 | 50 | -2,25 | -2,48 | -1,93 | -1,87 | -2,14 |
| Hrg1 | 100 | -2,28 | -2,48 | -1,94 | -1,98 | -2,14 |

Tabel di atas menunjukkan kas per energi. Di N59 ukuran 50, Builder lebih sering menerima pembayaran barang baru sedangkan Blacksmith membayar perlengkapan. Pembelian galeri mengalihkan belanja ke profesi tertinggal. Tabel sensitivitas per kandidat memperlihatkan dampak mengganti urutan itu dengan rotasi dan menghapus pembelian galeri.

| Putaran 3 | Profesi | Laku | Unit | Kas/pekan | Aksi | Produksi | Jasa | Work | Akhir | Sketsa | Energi | Kas/energi |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | Miner | 87,9% | 135,4 | -19,93 | 118,3 | 77,5 | 0,0 | 39,2 | 1,6 | 0,0 | 117,8 | -1,29 |
| A | Blacksmith | 60,1% | 22,6 | -28,50 | 81,8 | 37,7 | 15,3 | 27,3 | 1,5 | 0,0 | 119,0 | -1,58 |
| A | Jewelcraft | 84,9% | 132,3 | -18,47 | 118,2 | 78,4 | 0,0 | 38,1 | 1,6 | 0,0 | 117,6 | -1,18 |
| A | Alchemy | 84,5% | 132,4 | -18,11 | 118,4 | 78,9 | 0,0 | 37,8 | 1,6 | 0,0 | 117,9 | -1,15 |
| A | Builder | 47,4% | 18,1 | -26,22 | 81,2 | 38,2 | 13,4 | 28,1 | 1,5 | 0,0 | 119,0 | -1,47 |
| N59 | Miner | 94,4% | 26,0 | -6,49 | 49,3 | 13,9 | 0,0 | 34,3 | 1,1 | 0,0 | 49,2 | -2,34 |
| N59 | Blacksmith | 93,1% | 11,0 | -8,47 | 49,3 | 11,8 | 2,9 | 33,4 | 1,2 | 0,0 | 49,1 | -2,92 |
| N59 | Jewelcraft | 95,9% | 34,6 | -8,24 | 49,6 | 17,8 | 0,0 | 30,6 | 1,2 | 0,0 | 49,5 | -2,32 |
| N59 | Alchemy | 95,8% | 33,6 | -7,96 | 49,7 | 17,3 | 0,0 | 31,2 | 1,2 | 0,0 | 49,6 | -2,30 |
| N59 | Builder | 90,6% | 24,5 | -5,05 | 49,3 | 13,0 | 4,0 | 31,3 | 1,1 | 0,0 | 49,3 | -1,51 |

### Asumsi tambahan

- Semua angka dan perilaku baru adalah usulan di [parameter.json](parameter.json) bagian lanjut. Setiap aksi berhasil dihitung sekali, termasuk Mahakarya berenergi nol. Unit terjual, energi dan aksi dihitung per orang selama lima pekan. Kas per pekan memakai pembagi lima pekan dan jumlah akun profesi. Rata-rata memberi bobot sama per pasar. Angka negatif berarti belanja melebihi hasil perdagangan dan jasa.
- Setelah kesempatan produksi gagal atau produsen menunggu penjualan, pemain dapat memakai satu energi untuk sketsa pribadi bernilai satu poin profil. Model mengandaikan semua pemain memakai kesempatan itu. Hanya peminat kegiatan yang mempertimbangkan pajangan. Minat tetap per orang. Satu sketsa memberi satu tempat. Pada Y15 dan Hrg1, tempat boleh diisi nanti. Pajangan tetap di inventaris, tanpa mengurangi umur alat. Tidak ada pembelian oleh sistem.
- Galeri mendahulukan penjual dari profesi lain dengan kas per energi paling rendah. Pada kedua kandidat, pembeli menunggu sampai kas per energi profesinya minimal sama dengan rata-rata tertimbang, menyisakan satu barang pada daftar dan menjaga uang cadangan. Nilai pribadi per poin 22 dikali faktor individu 0,5–1,5. Pajangan memberi satu sampai lima poin sesuai tahap. Pemain membeli hanya bila nilai tambahan melebihi harga. Tidak ada uang dari poin. Urutan bergilir mengganti prioritas kas penjual saja. Tanpa latihan dan pameran, minat galeri masih sama. Tanpa proyek pribadi, semua sketsa dan pajangan hilang.
- Y15 memakai premi menurut kekurangan kas profesi sendiri. Hrg1 memakai upah penjual sebagai dasar dan mengubah premi menurut jarak kas per energi antara profesi pelanggan cabang dan pemasoknya. Keduanya meninjau penawaran tiap langkah. Anggapan bahwa pemain melihat data profesi dan menuruti urutan ini perlu diuji. Perubahan harga setelah persetujuan pembeli memerlukan persetujuan baru (GAME-529).
- K, B, P dan R berarti perlengkapan, peningkatan bengkel, perabot dan perawatan. Nilai bersih per unit memakai semua pembelian termasuk yang rugi. Perhitungan laba Builder mengurangi potongan dan biaya seluruh produksi barang itu. Rasio jual/buat pekan 12–16 bisa mencakup stok lama. Kolom selanjutnya hanya menghitung penjualan barang buatan pekan 12–16. Skrip membandingkan seluruh hasil dengan uji panjang sebelum penandaan pekan produksi. Simpangan uang memakai besar perubahan mutlak terburuk dari semua jendela empat pekan. Niat yang sudah dipilih tetap dihitung saat gagal. Penjualan tambahan minimum memakai urutan harga bersih tertinggi seperti sesi pertama.

### Uji harga dengan parameter lain tetap

| Pilihan | K | B | P | R | Laba | Relatif A | Uang | Barang | Kas | Insentif | Bersama |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hrg1 | 2 | 2 | 14 | 3 | 19 | 20 | 19 | 18 | 13 | 13 | 12 |
| Hrg6 | 2 | 3 | 16 | 2 | 20 | 20 | 18 | 19 | 13 | 12 | 12 |
| Hrg16 | 3 | 3 | 14 | 2 | 20 | 20 | 18 | 19 | 13 | 14 | 11 |
| Hrg15 | 3 | 2 | 16 | 3 | 19 | 20 | 17 | 18 | 13 | 14 | 11 |
| Hrg18 | 3 | 3 | 16 | 2 | 20 | 20 | 18 | 18 | 11 | 14 | 11 |
| Hrg14 | 3 | 2 | 16 | 2 | 19 | 20 | 17 | 17 | 13 | 14 | 11 |
| Hrg10 | 2 | 4 | 16 | 2 | 20 | 20 | 19 | 18 | 11 | 13 | 11 |
| Hrg8 | 2 | 4 | 14 | 2 | 20 | 20 | 17 | 19 | 12 | 13 | 11 |
| Hrg20 | 3 | 4 | 14 | 2 | 19 | 20 | 18 | 18 | 12 | 14 | 10 |
| Hrg12 | 3 | 2 | 14 | 2 | 20 | 20 | 19 | 19 | 11 | 15 | 10 |
| Hrg17 | 3 | 3 | 14 | 3 | 20 | 20 | 18 | 20 | 11 | 15 | 10 |
| Hrg13 | 3 | 2 | 14 | 3 | 20 | 20 | 19 | 19 | 11 | 14 | 10 |
| Hrg9 | 2 | 4 | 14 | 3 | 20 | 20 | 18 | 20 | 12 | 12 | 10 |
| Hrg3 | 2 | 2 | 16 | 3 | 19 | 20 | 19 | 18 | 13 | 12 | 10 |
| Hrg7 | 2 | 3 | 16 | 3 | 20 | 20 | 19 | 19 | 11 | 12 | 10 |
| Hrg2 | 2 | 2 | 16 | 2 | 19 | 20 | 18 | 18 | 11 | 14 | 10 |
| Hrg19 | 3 | 3 | 16 | 3 | 20 | 20 | 19 | 18 | 11 | 13 | 10 |
| Hrg5 | 2 | 3 | 14 | 3 | 20 | 20 | 18 | 18 | 10 | 14 | 10 |
| Hrg11 | 2 | 4 | 16 | 3 | 20 | 20 | 17 | 17 | 12 | 12 | 10 |
| Hrg23 | 3 | 4 | 16 | 3 | 19 | 20 | 18 | 19 | 12 | 12 | 9 |
| Hrg21 | 3 | 4 | 14 | 3 | 19 | 20 | 20 | 20 | 11 | 12 | 9 |
| Hrg22 | 3 | 4 | 16 | 2 | 20 | 20 | 16 | 18 | 11 | 13 | 9 |
| Hrg4 | 2 | 3 | 14 | 2 | 20 | 20 | 18 | 18 | 11 | 11 | 9 |
| Hrg34 | 4 | 4 | 16 | 2 | 16 | 20 | 17 | 18 | 13 | 14 | 8 |
| Hrg0 | 2 | 2 | 14 | 2 | 19 | 20 | 18 | 18 | 12 | 9 | 8 |
| Hrg32 | 4 | 4 | 14 | 2 | 15 | 20 | 16 | 20 | 11 | 15 | 7 |
| Hrg31 | 4 | 3 | 16 | 3 | 11 | 20 | 18 | 18 | 13 | 14 | 6 |
| Hrg26 | 4 | 2 | 16 | 2 | 15 | 20 | 17 | 17 | 12 | 12 | 6 |
| Hrg35 | 4 | 4 | 16 | 3 | 13 | 20 | 18 | 18 | 10 | 12 | 5 |
| Hrg27 | 4 | 2 | 16 | 3 | 15 | 20 | 19 | 16 | 10 | 12 | 5 |
| Hrg33 | 4 | 4 | 14 | 3 | 15 | 20 | 19 | 19 | 11 | 11 | 5 |
| Hrg30 | 4 | 3 | 16 | 2 | 10 | 20 | 19 | 19 | 13 | 14 | 4 |
| Hrg24 | 4 | 2 | 14 | 2 | 11 | 20 | 18 | 17 | 11 | 14 | 4 |
| Hrg29 | 4 | 3 | 14 | 3 | 11 | 20 | 18 | 19 | 11 | 12 | 4 |
| Hrg28 | 4 | 3 | 14 | 2 | 13 | 20 | 18 | 20 | 11 | 11 | 4 |
| Hrg25 | 4 | 2 | 14 | 3 | 8 | 20 | 19 | 19 | 11 | 12 | 2 |

### Y15

Harga dan keputusan dapat dilacak di [parameter beku](beku-4.json). Dalam 23/40 pasar, harga saja tidak cukup untuk menyamai kas A sekaligus lulus kesetaraan pada energi produksi dan biaya keluar yang teramati.

| Minat | Versi | Profesi | Laku | Unit | Kas/pekan | Aksi | Produksi | Jasa | Work | Akhir | Sketsa | Energi | Kas/energi |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 65,0% | A | Miner | 92,1% | 143,3 | -28,69 | 118,2 | 78,3 | 0,0 | 38,2 | 1,6 | 0,0 | 117,7 | -1,83 |
| 65,0% | A | Blacksmith | 64,8% | 24,5 | -26,24 | 81,5 | 37,8 | 16,8 | 25,3 | 1,5 | 0,0 | 118,9 | -1,43 |
| 65,0% | A | Jewelcraft | 90,3% | 142,4 | -25,51 | 118,2 | 79,3 | 0,0 | 37,2 | 1,7 | 0,0 | 117,7 | -1,60 |
| 65,0% | A | Alchemy | 87,9% | 139,6 | -22,11 | 118,4 | 80,1 | 0,0 | 36,7 | 1,6 | 0,0 | 117,9 | -1,38 |
| 65,0% | A | Builder | 50,6% | 19,4 | -16,41 | 80,9 | 38,5 | 14,7 | 26,3 | 1,5 | 0,0 | 118,9 | -0,90 |
| 65,0% | N59 | Miner | 95,0% | 27,2 | -6,59 | 49,2 | 14,4 | 0,0 | 33,6 | 1,2 | 0,0 | 49,1 | -2,30 |
| 65,0% | N59 | Blacksmith | 93,5% | 11,6 | -6,68 | 49,5 | 12,4 | 3,4 | 32,5 | 1,1 | 0,0 | 49,4 | -2,13 |
| 65,0% | N59 | Jewelcraft | 96,1% | 35,8 | -9,29 | 49,6 | 18,3 | 0,0 | 30,1 | 1,2 | 0,0 | 49,5 | -2,54 |
| 65,0% | N59 | Alchemy | 96,0% | 34,8 | -8,55 | 49,6 | 18,0 | 0,0 | 30,4 | 1,2 | 0,0 | 49,5 | -2,38 |
| 65,0% | N59 | Builder | 90,7% | 25,0 | -6,64 | 49,5 | 13,2 | 4,2 | 30,9 | 1,2 | 0,0 | 49,4 | -1,90 |
| 65,0% | Y15 | Miner | 97,8% | 87,8 | -18,04 | 117,8 | 42,2 | 0,0 | 36,3 | 1,5 | 37,8 | 117,4 | -2,14 |
| 65,0% | Y15 | Blacksmith | 96,2% | 26,2 | -14,91 | 118,2 | 26,1 | 9,0 | 32,9 | 1,5 | 48,9 | 117,9 | -2,13 |
| 65,0% | Y15 | Jewelcraft | 97,7% | 90,3 | -18,71 | 118,3 | 43,6 | 0,0 | 36,7 | 1,4 | 36,6 | 117,9 | -2,15 |
| 65,0% | Y15 | Alchemy | 97,7% | 88,6 | -17,31 | 117,9 | 42,8 | 0,0 | 36,3 | 1,5 | 37,3 | 117,5 | -2,00 |
| 65,0% | Y15 | Builder | 93,5% | 44,9 | -15,39 | 117,9 | 25,9 | 9,5 | 32,7 | 1,4 | 48,6 | 117,7 | -2,18 |
| 25,0% | A | Miner | 81,7% | 125,5 | -15,63 | 118,3 | 77,3 | 0,0 | 39,5 | 1,5 | 0,0 | 117,9 | -1,01 |
| 25,0% | A | Blacksmith | 57,0% | 21,5 | -27,04 | 81,5 | 37,8 | 14,2 | 28,2 | 1,4 | 0,0 | 118,9 | -1,51 |
| 25,0% | A | Jewelcraft | 81,0% | 124,2 | -16,07 | 118,1 | 77,2 | 0,0 | 39,1 | 1,8 | 0,0 | 117,6 | -1,05 |
| 25,0% | A | Alchemy | 81,2% | 124,3 | -14,97 | 118,3 | 77,2 | 0,0 | 39,4 | 1,7 | 0,0 | 117,8 | -0,97 |
| 25,0% | A | Builder | 44,7% | 17,0 | -30,52 | 81,3 | 38,0 | 12,3 | 29,5 | 1,5 | 0,0 | 118,9 | -1,73 |
| 25,0% | N59 | Miner | 93,6% | 25,2 | -6,60 | 49,3 | 13,6 | 0,0 | 34,4 | 1,2 | 0,0 | 49,1 | -2,42 |
| 25,0% | N59 | Blacksmith | 92,9% | 10,6 | -9,11 | 49,2 | 11,4 | 2,6 | 34,1 | 1,2 | 0,0 | 49,1 | -3,30 |
| 25,0% | N59 | Jewelcraft | 95,1% | 33,9 | -7,89 | 49,7 | 17,6 | 0,0 | 30,8 | 1,2 | 0,0 | 49,5 | -2,25 |
| 25,0% | N59 | Alchemy | 95,3% | 32,8 | -7,45 | 49,4 | 17,2 | 0,0 | 31,0 | 1,2 | 0,0 | 49,3 | -2,19 |
| 25,0% | N59 | Builder | 90,3% | 24,0 | -4,59 | 49,3 | 12,6 | 3,9 | 31,7 | 1,1 | 0,0 | 49,2 | -1,38 |
| 25,0% | Y15 | Miner | 93,8% | 39,7 | -8,25 | 118,1 | 20,5 | 0,0 | 36,4 | 1,3 | 59,8 | 117,8 | -1,97 |
| 25,0% | Y15 | Blacksmith | 90,7% | 14,2 | -9,75 | 118,0 | 15,5 | 4,2 | 34,5 | 1,4 | 62,5 | 117,8 | -2,53 |
| 25,0% | Y15 | Jewelcraft | 94,9% | 47,8 | -10,52 | 118,2 | 24,3 | 0,0 | 36,0 | 1,4 | 56,5 | 117,9 | -2,16 |
| 25,0% | Y15 | Alchemy | 94,7% | 46,7 | -9,08 | 118,3 | 23,9 | 0,0 | 36,2 | 1,5 | 56,7 | 118,0 | -1,90 |
| 25,0% | Y15 | Builder | 89,7% | 28,6 | -9,68 | 117,8 | 15,6 | 5,0 | 34,5 | 1,3 | 61,5 | 117,7 | -2,32 |

| Minat | Profesi | Laku min | Selisih min dari A (poin) | Niat tercapai | Kas ≥ A /20 | Beli K | B | P | R |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 65,0% | Miner | 95,6% | 1,91 | 77,2% | 20 | 0 | 300 | 127 | 592 |
| 65,0% | Blacksmith | 90,0% | 26,99 | 74,0% | 16 | 1287 | 300 | 144 | 70 |
| 65,0% | Jewelcraft | 94,7% | 3,73 | 74,2% | 14 | 1141 | 300 | 158 | 617 |
| 65,0% | Alchemy | 95,5% | 2,57 | 73,2% | 16 | 0 | 300 | 152 | 591 |
| 65,0% | Builder | 89,9% | 38,01 | 76,1% | 11 | 0 | 300 | 151 | 23 |
| 25,0% | Miner | 87,1% | 5,97 | 57,9% | 18 | 0 | 300 | 127 | 200 |
| 25,0% | Blacksmith | 84,2% | 27,19 | 63,6% | 20 | 1055 | 300 | 144 | 0 |
| 25,0% | Jewelcraft | 90,0% | 5,26 | 58,3% | 17 | 951 | 300 | 158 | 285 |
| 25,0% | Alchemy | 90,0% | 5,68 | 56,5% | 15 | 0 | 300 | 152 | 275 |
| 25,0% | Builder | 82,4% | 38,01 | 65,1% | 20 | 0 | 296 | 151 | 0 |

| Minat | Produk | Harga | Dibuat | Terjual | Neto/unit | Pembeli untung | Pasar untung /20 | Neto Builder/energi |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 65,0% | K | 3 | 2590 | 2428 | 1,82 | 502/600 | 20 | 17,56 |
| 65,0% | B | 3 | 1680 | 1500 | 20,52 | 1349/1500 | 20 | 10,59 |
| 65,0% | P | 16 | 744 | 732 | 8,01 | 732/732 | 20 | 19,56 |
| 65,0% | R | 2 | 2100 | 1893 | 4,89 | 923/986 | 20 | 10,88 |
| 25,0% | K | 3 | 2114 | 2006 | 2,01 | 465/600 | 20 | 16,52 |
| 25,0% | B | 3 | 1680 | 1496 | 5,14 | 814/1496 | 20 | 9,06 |
| 25,0% | P | 16 | 744 | 732 | 8,01 | 732/732 | 20 | 17,60 |
| 25,0% | R | 2 | 945 | 760 | 2,84 | 509/698 | 20 | 7,71 |

K menghasilkan 6106 bahan. Pemain memakai 4973. Dari jumlah itu 4801 menggantikan pembelian senilai 21754. Biaya K 13302. Manfaat bersih K setara 62,8% upah pada aksi yang memakai K. Terhadap semua upah per pasar, nilai tertinggi 4,1%. Tambahan B dan R paling tinggi 7,9%. Builder terlalu unggul di 7 pasar.

| Profesi | Kosong | Neto ≤ upah | Konsisten | Sesekali | Maks/10 | Kurang penjualan | Kurang niat berhasil |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Miner | 0 | 6 | 0 | 5 | 2 | 11 | 19 |
| Blacksmith | 0 | 2 | 0 | 1 | 2 | 3 | 0 |
| Jewelcraft | 0 | 2 | 0 | 2 | 1 | 3 | 6 |
| Alchemy | 1 | 5 | 0 | 3 | 3 | 10 | 17 |
| Builder | 0 | 13 | 0 | 5 | 4 | 15 | 0 |

Kegagalan menurut profesi, tingkat, ukuran/minat dan jumlah dari sepuluh benih. Miner Intermediate 50/25,0% (1), Miner Advance 50/25,0% (1), Miner Master 50/25,0% (2), Miner Legendary 50/25,0% (1), Miner Advance 100/25,0% (1), Blacksmith Advance 50/25,0% (2), Jewelcraft Legendary 50/25,0% (1), Jewelcraft Advance 100/25,0% (1), Alchemy Advance 50/25,0% (2), Alchemy Master 50/25,0% (1), Alchemy Legendary 50/25,0% (3), Builder Intermediate 50/25,0% (2), Builder Advance 50/25,0% (3), Builder Master 50/25,0% (4), Builder Legendary 50/25,0% (3), Builder Intermediate 100/25,0% (1).

| 16 pekan | Builder min | Min jual/buat 12–16 | Min laku produksi 12–16 | Produksi 12–16 ≥60% /40 | B terjual | Akhirnya maksimal | Lewat batas uang /40 | Simpangan terbesar |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Alami | 88,2% | 85,2% | 66,3% | 40 | 2996 | 99,9% | 17 | 21,8% |
| Maksimal sejak awal | 90,0% | 80,0% | 60,5% | 40 | 0 | 100,0% | 14 | 22,6% |

| Kondisi | Minat | Uji | Builder | Uang | Event | Pasar | Barang | Kas | Insentif | Sehat | Laba K+B | Jarak |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Utama | 65,0% | 20 | 93,5% | 20 | 20 | 20 | 20 | 19 | 20 | 19 | 20 | 0,23 |
| Utama | 25,0% | 20 | 89,7% | 15 | 20 | 20 | 17 | 4 | 9 | 2 | 20 | 1,89 |
| 10 pemain | 65,0% | 10 | 66,2% | 10 | 10 | 10 | 2 | 6 | 0 | 0 | 10 | 0,97 |
| 10 pemain | 25,0% | 10 | 53,7% | 7 | 10 | 10 | 0 | 0 | 0 | 0 | 9 | 4,61 |
| Baru | 65,0% | 20 | 93,8% | 20 | 20 | 20 | 19 | 20 | 20 | 19 | 20 | 0,04 |
| Baru | 25,0% | 20 | 86,1% | 20 | 20 | 16 | 2 | 17 | 16 | 2 | 2 | 0,91 |
| Hanya work | 65,0% | 20 | nihil | 0 | 20 | 0 | 0 | 20 | 0 | 0 | 0 | 0,00 |
| Hanya work | 25,0% | 20 | nihil | 0 | 20 | 0 | 0 | 20 | 0 | 0 | 0 | 0,00 |
| Tanpa Builder | 65,0% | 10 | nihil | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 0 | 1,77 |
| Tanpa Builder | 25,0% | 10 | nihil | 4 | 10 | 10 | 0 | 0 | 0 | 0 | 0 | 1,65 |
| Timpang | 65,0% | 10 | 81,8% | 9 | 10 | 10 | 0 | 2 | 0 | 0 | 9 | 3,93 |
| Timpang | 25,0% | 10 | 80,1% | 10 | 10 | 10 | 0 | 1 | 0 | 0 | 8 | 7,94 |
| Event | 65,0% | 20 | 93,6% | 20 | 20 | 20 | 20 | 19 | 20 | 19 | 20 | 0,23 |
| Event | 25,0% | 20 | 89,7% | 14 | 20 | 20 | 17 | 5 | 10 | 3 | 20 | 1,86 |
| Tanpa latihan dan pameran | 65,0% | 20 | 94,0% | 20 | 20 | 20 | 3 | 20 | 0 | 0 | 20 | 0,08 |
| Tanpa latihan dan pameran | 25,0% | 20 | 89,3% | 12 | 20 | 20 | 1 | 13 | 0 | 0 | 18 | 0,75 |
| Tanpa proyek pribadi | 65,0% | 20 | 90,8% | 0 | 20 | 20 | 20 | 0 | 14 | 0 | 20 | 4,93 |
| Tanpa proyek pribadi | 25,0% | 20 | 89,0% | 0 | 20 | 20 | 7 | 1 | 6 | 0 | 20 | 3,07 |
| Tanpa belanja galeri | 65,0% | 20 | 89,7% | 20 | 20 | 20 | 20 | 0 | 12 | 0 | 20 | 2,92 |
| Tanpa belanja galeri | 25,0% | 20 | 88,9% | 12 | 20 | 20 | 13 | 2 | 6 | 1 | 20 | 2,33 |
| Tanpa premi kas | 65,0% | 20 | 93,7% | 20 | 20 | 20 | 20 | 19 | 18 | 18 | 20 | 0,24 |
| Tanpa premi kas | 25,0% | 20 | 89,0% | 19 | 20 | 20 | 18 | 4 | 9 | 2 | 20 | 2,96 |
| Urutan etalase bergilir | 65,0% | 20 | 93,2% | 20 | 20 | 20 | 20 | 18 | 18 | 16 | 20 | 0,35 |
| Urutan etalase bergilir | 25,0% | 20 | 89,3% | 15 | 20 | 20 | 15 | 3 | 9 | 1 | 20 | 2,27 |

| Barang | Minat | Builder | Unit Miner | Unit Builder | Neto K | Neto B | Sehat /20 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| dasar | 65,0% | 96,2% | 94,5 | 24,5 | nihil | nihil | 17 |
| dasar | 25,0% | 90,4% | 49,2 | 13,3 | nihil | nihil | 2 |
| K | 65,0% | 95,6% | 89,2 | 31,9 | 1,62 | nihil | 18 |
| K | 25,0% | 91,0% | 41,9 | 19,7 | 1,54 | nihil | 2 |
| B | 65,0% | 93,2% | 92,8 | 36,2 | nihil | 21,83 | 17 |
| B | 25,0% | 87,7% | 46,4 | 20,6 | nihil | 5,77 | 2 |
| P | 65,0% | 96,3% | 95,1 | 25,9 | nihil | nihil | 18 |
| P | 25,0% | 91,3% | 48,6 | 15,2 | nihil | nihil | 2 |
| KB | 65,0% | 93,0% | 87,7 | 42,7 | 1,69 | 20,70 | 19 |
| KB | 25,0% | 88,8% | 39,9 | 26,6 | 1,74 | 4,72 | 1 |
| KP | 65,0% | 95,4% | 90,6 | 34,0 | 1,62 | nihil | 19 |
| KP | 25,0% | 91,5% | 42,3 | 21,5 | 1,70 | nihil | 2 |
| BP | 65,0% | 93,3% | 93,4 | 37,3 | nihil | 22,04 | 18 |
| BP | 25,0% | 88,8% | 46,6 | 22,8 | nihil | 5,77 | 4 |
| KBP | 65,0% | 93,5% | 87,8 | 44,9 | 1,82 | 20,52 | 19 |
| KBP | 25,0% | 89,7% | 39,7 | 28,6 | 2,01 | 5,14 | 2 |
| Dekorasi 0,0% | 65,0% | 93,0% | 87,7 | 42,7 | 1,69 | 20,70 | 19 |
| Dekorasi 0,0% | 25,0% | 88,8% | 39,9 | 26,6 | 1,74 | 4,72 | 1 |
| Dekorasi 25,0% | 65,0% | 92,8% | 88,3 | 43,8 | 1,50 | 20,83 | 19 |
| Dekorasi 25,0% | 25,0% | 88,8% | 40,3 | 27,4 | 1,86 | 5,01 | 2 |
| Dekorasi 100,0% | 65,0% | 93,2% | 88,1 | 45,9 | 1,79 | 21,52 | 19 |
| Dekorasi 100,0% | 25,0% | 89,8% | 40,1 | 30,0 | 1,89 | 5,29 | 2 |

### Hrg1

Harga dan keputusan dapat dilacak di [parameter beku](beku-5.json). Dalam 21/40 pasar, harga saja tidak cukup untuk menyamai kas A sekaligus lulus kesetaraan pada energi produksi dan biaya keluar yang teramati.

| Minat | Versi | Profesi | Laku | Unit | Kas/pekan | Aksi | Produksi | Jasa | Work | Akhir | Sketsa | Energi | Kas/energi |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 65,0% | A | Miner | 92,3% | 144,3 | -30,80 | 118,5 | 78,6 | 0,0 | 38,3 | 1,6 | 0,0 | 118,0 | -1,96 |
| 65,0% | A | Blacksmith | 64,1% | 24,3 | -26,55 | 81,5 | 37,9 | 16,7 | 25,3 | 1,5 | 0,0 | 119,0 | -1,44 |
| 65,0% | A | Jewelcraft | 88,9% | 141,1 | -23,28 | 118,5 | 80,0 | 0,0 | 36,8 | 1,7 | 0,0 | 118,0 | -1,45 |
| 65,0% | A | Alchemy | 88,1% | 139,2 | -20,97 | 118,1 | 79,6 | 0,0 | 36,8 | 1,7 | 0,0 | 117,5 | -1,32 |
| 65,0% | A | Builder | 50,8% | 19,5 | -16,49 | 81,0 | 38,5 | 14,5 | 26,4 | 1,6 | 0,0 | 119,0 | -0,90 |
| 65,0% | N59 | Miner | 94,7% | 26,5 | -6,95 | 49,3 | 14,0 | 0,0 | 34,1 | 1,1 | 0,0 | 49,2 | -2,48 |
| 65,0% | N59 | Blacksmith | 93,1% | 11,1 | -7,62 | 49,3 | 11,9 | 3,2 | 33,0 | 1,2 | 0,0 | 49,2 | -2,52 |
| 65,0% | N59 | Jewelcraft | 95,9% | 35,5 | -8,49 | 49,8 | 18,3 | 0,0 | 30,2 | 1,3 | 0,0 | 49,6 | -2,32 |
| 65,0% | N59 | Alchemy | 95,9% | 34,2 | -8,15 | 49,6 | 17,5 | 0,0 | 30,9 | 1,2 | 0,0 | 49,5 | -2,33 |
| 65,0% | N59 | Builder | 90,5% | 25,1 | -6,13 | 49,3 | 13,4 | 4,2 | 30,5 | 1,2 | 0,0 | 49,2 | -1,76 |
| 65,0% | Hrg1 | Miner | 97,6% | 87,3 | -18,32 | 118,3 | 42,2 | 0,0 | 36,0 | 1,5 | 38,7 | 117,9 | -2,18 |
| 65,0% | Hrg1 | Blacksmith | 95,7% | 25,0 | -14,23 | 118,2 | 25,1 | 8,5 | 33,5 | 1,4 | 49,7 | 117,9 | -2,12 |
| 65,0% | Hrg1 | Jewelcraft | 97,6% | 85,1 | -17,39 | 118,5 | 41,4 | 0,0 | 36,2 | 1,5 | 39,5 | 118,1 | -2,10 |
| 65,0% | Hrg1 | Alchemy | 97,6% | 87,7 | -17,66 | 118,1 | 42,4 | 0,0 | 36,3 | 1,5 | 37,9 | 117,6 | -2,06 |
| 65,0% | Hrg1 | Builder | 92,7% | 43,2 | -14,48 | 118,2 | 24,6 | 9,1 | 33,6 | 1,4 | 49,4 | 117,9 | -2,15 |
| 25,0% | A | Miner | 81,5% | 123,6 | -19,46 | 118,4 | 76,2 | 0,0 | 40,6 | 1,5 | 0,0 | 117,9 | -1,28 |
| 25,0% | A | Blacksmith | 55,3% | 20,9 | -30,27 | 81,6 | 37,8 | 13,7 | 28,6 | 1,5 | 0,0 | 118,9 | -1,71 |
| 25,0% | A | Jewelcraft | 79,3% | 122,0 | -15,56 | 118,0 | 77,6 | 0,0 | 38,7 | 1,8 | 0,0 | 117,5 | -1,01 |
| 25,0% | A | Alchemy | 79,1% | 121,5 | -10,67 | 118,0 | 77,4 | 0,0 | 39,0 | 1,6 | 0,0 | 117,5 | -0,69 |
| 25,0% | A | Builder | 44,7% | 17,1 | -26,32 | 81,1 | 38,3 | 12,2 | 29,1 | 1,6 | 0,0 | 119,1 | -1,49 |
| 25,0% | N59 | Miner | 93,7% | 24,8 | -6,80 | 49,3 | 13,3 | 0,0 | 34,8 | 1,2 | 0,0 | 49,2 | -2,56 |
| 25,0% | N59 | Blacksmith | 92,6% | 10,1 | -11,35 | 48,9 | 10,9 | 2,3 | 34,5 | 1,1 | 0,0 | 48,8 | -4,36 |
| 25,0% | N59 | Jewelcraft | 95,5% | 34,1 | -7,23 | 49,6 | 17,7 | 0,0 | 30,6 | 1,3 | 0,0 | 49,5 | -2,04 |
| 25,0% | N59 | Alchemy | 95,3% | 32,5 | -6,92 | 49,6 | 16,8 | 0,0 | 31,6 | 1,2 | 0,0 | 49,5 | -2,06 |
| 25,0% | N59 | Builder | 90,2% | 24,2 | -3,10 | 49,3 | 12,8 | 3,9 | 31,4 | 1,2 | 0,0 | 49,2 | -0,92 |
| 25,0% | Hrg1 | Miner | 94,1% | 41,6 | -10,04 | 118,0 | 21,5 | 0,0 | 36,2 | 1,3 | 59,1 | 117,8 | -2,35 |
| 25,0% | Hrg1 | Blacksmith | 90,9% | 14,6 | -10,76 | 118,0 | 15,9 | 3,4 | 34,9 | 1,3 | 62,5 | 117,8 | -2,85 |
| 25,0% | Hrg1 | Jewelcraft | 94,8% | 46,7 | -8,66 | 118,0 | 24,0 | 0,0 | 37,0 | 1,4 | 55,7 | 117,8 | -1,77 |
| 25,0% | Hrg1 | Alchemy | 94,8% | 47,1 | -8,63 | 117,9 | 24,1 | 0,0 | 36,3 | 1,4 | 56,1 | 117,6 | -1,79 |
| 25,0% | Hrg1 | Builder | 88,2% | 29,0 | -9,25 | 118,1 | 16,1 | 5,4 | 34,6 | 1,4 | 60,6 | 117,9 | -2,13 |

| Minat | Profesi | Laku min | Selisih min dari A (poin) | Niat tercapai | Kas ≥ A /20 | Beli K | B | P | R |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 65,0% | Miner | 94,7% | 2,46 | 75,0% | 18 | 0 | 300 | 163 | 560 |
| 65,0% | Blacksmith | 91,8% | 26,65 | 74,3% | 16 | 1261 | 300 | 170 | 45 |
| 65,0% | Jewelcraft | 95,7% | 4,92 | 71,7% | 15 | 1121 | 300 | 179 | 540 |
| 65,0% | Alchemy | 95,5% | 3,03 | 73,3% | 12 | 0 | 300 | 177 | 563 |
| 65,0% | Builder | 87,7% | 36,90 | 75,3% | 11 | 0 | 300 | 166 | 6 |
| 25,0% | Miner | 90,1% | 7,31 | 59,2% | 20 | 0 | 300 | 163 | 190 |
| 25,0% | Blacksmith | 85,3% | 28,66 | 62,3% | 20 | 1026 | 295 | 170 | 0 |
| 25,0% | Jewelcraft | 91,9% | 10,49 | 55,8% | 18 | 938 | 300 | 179 | 237 |
| 25,0% | Alchemy | 91,3% | 9,94 | 56,5% | 12 | 0 | 300 | 177 | 225 |
| 25,0% | Builder | 80,7% | 36,20 | 63,7% | 20 | 0 | 286 | 166 | 0 |

| Minat | Produk | Harga | Dibuat | Terjual | Neto/unit | Pembeli untung | Pasar untung /20 | Neto Builder/energi |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 65,0% | K | 2 | 2640 | 2382 | 2,18 | 524/600 | 20 | 13,65 |
| 65,0% | B | 2 | 1692 | 1500 | 17,06 | 1257/1500 | 20 | 3,67 |
| 65,0% | P | 14 | 866 | 855 | 8,97 | 855/855 | 20 | 16,68 |
| 65,0% | R | 3 | 1890 | 1714 | 2,88 | 672/925 | 20 | 31,43 |
| 25,0% | K | 2 | 2184 | 1964 | 3,16 | 511/600 | 20 | 11,62 |
| 25,0% | B | 2 | 1680 | 1481 | 4,77 | 758/1481 | 20 | 3,31 |
| 25,0% | P | 14 | 864 | 855 | 8,97 | 855/855 | 20 | 16,22 |
| 25,0% | R | 3 | 882 | 652 | 1,25 | 266/625 | 15 | 23,17 |

K menghasilkan 5900 bahan. Pemain memakai 4715. Dari jumlah itu 4529 menggantikan pembelian senilai 20080. Biaya K 8692. Manfaat bersih K setara 85,1% upah pada aksi yang memakai K. Terhadap semua upah per pasar, nilai tertinggi 6,2%. Tambahan B dan R paling tinggi 8,0%. Builder terlalu unggul di 8 pasar.

| Profesi | Kosong | Neto ≤ upah | Konsisten | Sesekali | Maks/10 | Kurang penjualan | Kurang niat berhasil |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Miner | 0 | 1 | 0 | 1 | 1 | 2 | 0 |
| Blacksmith | 0 | 5 | 0 | 4 | 2 | 7 | 0 |
| Jewelcraft | 1 | 4 | 0 | 2 | 4 | 4 | 26 |
| Alchemy | 0 | 4 | 0 | 3 | 2 | 9 | 6 |
| Builder | 0 | 17 | 0 | 7 | 4 | 24 | 9 |

Kegagalan menurut profesi, tingkat, ukuran/minat dan jumlah dari sepuluh benih. Miner Legendary 50/25,0% (1), Blacksmith Advance 50/65,0% (1), Blacksmith Intermediate 50/25,0% (2), Blacksmith Master 50/25,0% (1), Blacksmith Legendary 50/25,0% (1), Jewelcraft Legendary 50/25,0% (4), Jewelcraft Master 100/25,0% (1), Alchemy Master 50/25,0% (2), Alchemy Legendary 50/25,0% (1), Alchemy Master 100/25,0% (1), Builder Master 50/65,0% (1), Builder Intermediate 50/25,0% (4), Builder Advance 50/25,0% (4), Builder Master 50/25,0% (3), Builder Legendary 50/25,0% (3), Builder Advance 100/25,0% (1), Builder Master 100/25,0% (1).

| 16 pekan | Builder min | Min jual/buat 12–16 | Min laku produksi 12–16 | Produksi 12–16 ≥60% /40 | B terjual | Akhirnya maksimal | Lewat batas uang /40 | Simpangan terbesar |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Alami | 87,5% | 81,9% | 59,2% | 39 | 2981 | 99,5% | 16 | 22,1% |
| Maksimal sejak awal | 90,7% | 91,1% | 60,8% | 40 | 0 | 100,0% | 18 | 24,0% |

| Kondisi | Minat | Uji | Builder | Uang | Event | Pasar | Barang | Kas | Insentif | Sehat | Laba K+B | Jarak |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Utama | 65,0% | 20 | 92,7% | 20 | 20 | 20 | 20 | 18 | 18 | 16 | 20 | 0,31 |
| Utama | 25,0% | 20 | 88,2% | 16 | 20 | 20 | 13 | 5 | 7 | 2 | 20 | 1,53 |
| 10 pemain | 65,0% | 10 | 65,0% | 10 | 10 | 10 | 1 | 4 | 1 | 0 | 10 | 1,23 |
| 10 pemain | 25,0% | 10 | 54,1% | 8 | 10 | 10 | 0 | 0 | 0 | 0 | 10 | 4,20 |
| Baru | 65,0% | 20 | 89,8% | 20 | 20 | 20 | 19 | 20 | 20 | 19 | 15 | 0,03 |
| Baru | 25,0% | 20 | 84,7% | 20 | 20 | 18 | 1 | 19 | 18 | 1 | 0 | 0,55 |
| Hanya work | 65,0% | 20 | nihil | 0 | 20 | 0 | 0 | 20 | 0 | 0 | 0 | 0,00 |
| Hanya work | 25,0% | 20 | nihil | 0 | 20 | 0 | 0 | 20 | 0 | 0 | 0 | 0,00 |
| Tanpa Builder | 65,0% | 10 | nihil | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 0 | 1,76 |
| Tanpa Builder | 25,0% | 10 | nihil | 3 | 10 | 9 | 0 | 0 | 0 | 0 | 0 | 1,61 |
| Timpang | 65,0% | 10 | 92,8% | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 9 | 5,63 |
| Timpang | 25,0% | 10 | 89,0% | 9 | 10 | 10 | 0 | 0 | 0 | 0 | 8 | 12,07 |
| Event | 65,0% | 20 | 92,2% | 20 | 20 | 20 | 20 | 19 | 19 | 18 | 20 | 0,27 |
| Event | 25,0% | 20 | 88,0% | 14 | 20 | 20 | 14 | 5 | 7 | 2 | 20 | 1,47 |
| Tanpa latihan dan pameran | 65,0% | 20 | 92,7% | 20 | 20 | 20 | 6 | 20 | 0 | 0 | 20 | 0,08 |
| Tanpa latihan dan pameran | 25,0% | 20 | 87,6% | 10 | 20 | 20 | 0 | 18 | 0 | 0 | 19 | 0,42 |
| Tanpa proyek pribadi | 65,0% | 20 | 89,8% | 0 | 20 | 20 | 20 | 3 | 15 | 0 | 20 | 2,03 |
| Tanpa proyek pribadi | 25,0% | 20 | 87,9% | 0 | 20 | 20 | 11 | 2 | 7 | 0 | 20 | 2,48 |
| Tanpa belanja galeri | 65,0% | 20 | 89,3% | 20 | 20 | 20 | 20 | 4 | 10 | 4 | 20 | 1,54 |
| Tanpa belanja galeri | 25,0% | 20 | 87,4% | 17 | 20 | 20 | 9 | 3 | 9 | 2 | 20 | 1,89 |
| Tanpa premi kas | 65,0% | 20 | 91,8% | 20 | 20 | 20 | 20 | 18 | 16 | 15 | 20 | 0,30 |
| Tanpa premi kas | 25,0% | 20 | 88,3% | 19 | 20 | 20 | 18 | 1 | 5 | 1 | 20 | 3,16 |
| Urutan etalase bergilir | 65,0% | 20 | 92,4% | 20 | 20 | 20 | 20 | 16 | 17 | 14 | 20 | 0,53 |
| Urutan etalase bergilir | 25,0% | 20 | 89,0% | 14 | 20 | 20 | 15 | 3 | 9 | 1 | 20 | 2,16 |

| Barang | Minat | Builder | Unit Miner | Unit Builder | Neto K | Neto B | Sehat /20 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| dasar | 65,0% | 95,9% | 92,3 | 23,1 | nihil | nihil | 17 |
| dasar | 25,0% | 90,6% | 49,1 | 13,9 | nihil | nihil | 3 |
| K | 65,0% | 93,6% | 85,8 | 30,3 | 2,22 | nihil | 17 |
| K | 25,0% | 89,7% | 41,3 | 20,2 | 2,89 | nihil | 4 |
| B | 65,0% | 93,0% | 90,9 | 33,8 | nihil | 17,77 | 18 |
| B | 25,0% | 86,9% | 46,7 | 20,6 | nihil | 4,98 | 5 |
| P | 65,0% | 95,9% | 92,6 | 25,3 | nihil | nihil | 14 |
| P | 25,0% | 91,5% | 49,0 | 15,8 | nihil | nihil | 6 |
| KB | 65,0% | 91,7% | 85,5 | 41,4 | 2,13 | 16,95 | 15 |
| KB | 25,0% | 87,9% | 40,1 | 26,8 | 2,81 | 4,49 | 4 |
| KP | 65,0% | 94,4% | 87,5 | 32,9 | 2,26 | nihil | 17 |
| KP | 25,0% | 91,5% | 42,1 | 22,5 | 3,16 | nihil | 1 |
| BP | 65,0% | 92,9% | 92,2 | 35,9 | nihil | 17,89 | 19 |
| BP | 25,0% | 87,9% | 46,7 | 22,6 | nihil | 4,74 | 2 |
| KBP | 65,0% | 92,7% | 87,3 | 43,2 | 2,18 | 17,06 | 16 |
| KBP | 25,0% | 88,2% | 41,6 | 29,0 | 3,16 | 4,77 | 2 |
| Dekorasi 0,0% | 65,0% | 91,7% | 85,5 | 41,4 | 2,13 | 16,95 | 15 |
| Dekorasi 0,0% | 25,0% | 87,9% | 40,1 | 26,8 | 2,81 | 4,49 | 4 |
| Dekorasi 25,0% | 65,0% | 91,8% | 85,6 | 41,7 | 2,33 | 16,62 | 15 |
| Dekorasi 25,0% | 25,0% | 88,0% | 40,5 | 27,4 | 2,95 | 4,05 | 2 |
| Dekorasi 100,0% | 65,0% | 92,3% | 86,3 | 43,9 | 2,16 | 17,65 | 18 |
| Dekorasi 100,0% | 25,0% | 88,2% | 41,1 | 30,1 | 3,31 | 4,56 | 3 |


### Arsip sesi kedua

| Arsip | Kasus dua kali |
| --- | --- |
| [rekam-3](rekam-3.json.gz) | 120 |
| [energi](energi.json.gz) | 150 |
| [laju](laju.json.gz) | 720 |
| [sketsa](sketsa.json.gz) | 720 |
| [studio](studio.json.gz) | 720 |
| [galeri](galeri.json.gz) | 720 |
| [kolektor](kolektor.json.gz) | 720 |
| [jalur](jalur.json.gz) | 720 |
| [biaya](biaya.json.gz) | 720 |
| [resep](resep.json.gz) | 720 |
| [margin](margin.json.gz) | 720 |
| [harga](harga.json.gz) | 1080 |
| [validasi-4](validasi-4.json.gz) | 1520 |
| [urai-4](urai-4.json.gz) | 660 |
| [panjang-4](panjang-4.json.gz) | 120 |
| [peka-4](peka-4.json.gz) | 240 |
| [asal-4](asal-4.json.gz) | 120 |
| [validasi-5](validasi-5.json.gz) | 1520 |
| [urai-5](urai-5.json.gz) | 660 |
| [panjang-5](panjang-5.json.gz) | 120 |
| [peka-5](peka-5.json.gz) | 240 |
| [asal-5](asal-5.json.gz) | 120 |
