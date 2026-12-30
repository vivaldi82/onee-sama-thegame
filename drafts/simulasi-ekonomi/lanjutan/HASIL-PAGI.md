# Ekonomi belum sehat | TASK-022

**Usulan Phase 2. Jangan tetapkan angka ini sebagai patokan.** Uji akhir dengan 10 benih baru meloloskan 0 dari 900 kasus. Pada penalaan dengan 5 benih lain, 0 dari 4785 kasus lolos. Hitungan mencakup kontrol dan uji kepekaan yang bisa berulang.

**A** memperoleh skor penalaan terbaik. **B** menjaga pasokan lebih baik, tetapi lebih banyak kelompok gagal mengalahkan upah. Saya membekukan keduanya sebelum validasi. Kolom awal mengulang model TASK-021 pada benih baru yang sama.

| Pasar seimbang, lima pekan | Awal | A | B |
|---|---:|---:|---:|
| Perubahan uang, 10 pemain | 28,9% | 12,5% | 1,7% |
| Perubahan uang, 50 pemain | 15,0% | 13,3% | -8,2% |
| Perubahan uang, 100 pemain | 17,3% | 13,1% | -7,5% |
| Uji dalam batas uang ±20,0% | 19/30 | 29/30 | 30/30 |
| Selisih kas per energi, rata-rata | 20,10 | 5,42 | 4,14 |
| Kelompok gagal mengalahkan upah | 556/600 | 406/600 | 544/600 |
| Unit L3 laku, 50 pemain | 126/1777 | 330/778 | 203/2956 |

Perubahan uang membandingkan akhir pekan pertama dengan akhir pekan kelima. Setiap kelompok mewakili satu profesi dan tingkat keahlian per uji. Stok yang belum laku tidak menghasilkan uang. Kelompok tanpa produksi pembanding juga gagal (GAME-062).

## Dampak pada 50 pemain

| Profesi | Laku, awal → A | Target tercapai, awal → A | Target B | Kas/energi A |
|---|---:|---:|---:|---:|
| Miner | 72,2% → 86,5% | 47,7% → 6,9% | 53,3% | -0,58 |
| Blacksmith | 49,3% → 60,8% | 28,1% → 12,9% | 34,8% | -0,71 |
| Jewelcraft | 61,6% → 62,8% | 32,8% → 18,9% | 36,0% | -3,06 |
| Alchemy | 64,7% → 97,1% | 46,9% → 48,0% | 33,1% | -5,33 |
| Builder | 44,2% → 58,4% | 18,5% → 4,8% | 37,5% | -3,15 |

Target berarti pemain berhasil memproduksi pada tahap non-dasar yang ia pilih pertama kali. Syaratnya 50,0% per profesi dan 60,0% unit laku di kedua cabang secara gabungan, dengan penjualan di setiap cabang. Dalam A, hampir semua hasil Alchemy laku, tetapi Miner dan Builder sering kekurangan pasokan. Kas mencakup jasa dan belanja kegiatan akhir, tanpa upah dan hadiah. Batas selisih kas A dan B hanya 1,14 per energi (GAME-231).

## Angka uji dan keputusan PO

**Belum ada rentang aman.** A dan B memakai upah 1/3/4/5/6 per energi dari Beginner sampai Legendary, potongan 4 per paket atau jasa dan batas hadiah uang 0 per permintaan. Perbaikan mandiri berbiaya 1. Alat bertahan 2 pemakaian sebelum perbaikan. Blacksmith dan Builder memakai 3 energi per resep.

A memakai 1 logam per resep Blacksmith. Alchemy menghasilkan 1 unit dengan 2 energi. B memakai 2 logam dan menghasilkan 3 unit Alchemy dengan 1 energi. [Log putaran](LOG-PUTARAN.md) memuat harga dan rentang yang hanya lolos uji uang.

**Harga juga bermasalah.** Sekalipun semua hasil lintas laku, laba per energi Beginner setelah bahan, potongan dan pemakaian alat hanya -3,42 untuk Alchemy di A dan 0,39 untuk Blacksmith di B. Keduanya di bawah upah 1.

Pada 10 pemain dengan A, hanya memakai `work` menaikkan uang 86,3%. Akun tambahan menaikkan porsi pemilik terkaya dari 16,8% menjadi 52,2%. Event harian dengan batas 30 menaikkan uang 30,4%. Di pasar 50 pemain tanpa Builder, jumlah pertarungan dan Mahakarya yang selesai sama-sama 0.

**Asumsi utama.** Harga tetap, stok awal kosong, boss solo dan mutu alat seragam. Tiap pekan, 35,0% pemain yang memenuhi syarat berminat melawan boss dan 50,0% pemain Legendary berminat membuat Mahakarya. Mereka harus mampu membeli pasokan pemain lain. Perubahan uang belum membuktikan perubahan harga.

**Keputusan PO.** Tentukan cara menilai stok tak laku (GAME-062), biaya energi Mahakarya (GAME-970/379), dasar hitung transaksi (OQ-022) dan bukti akun independen (OQ-030). Belum ada dasar untuk mengubah aturan GDD atau menambah profesi. Menambah pemasok wajib akan memperberat pasar kecil yang hanya memiliki dua pemain per profesi.
