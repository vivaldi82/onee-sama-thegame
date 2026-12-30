# Ekonomi belum lolos uji

**Pertahankan lima profesi.** Tunda penetapan upah, potongan dan hadiah. Dalam validasi, 0 dari 1100 kasus memenuhi keenam syarat. Kasus ini mencakup pembanding dan skenario buruk. Semua parameter masih usulan Phase 2.

## Hasil pada pasar seimbang

Angka menunjukkan jumlah uji yang lolos dari 10 benih baru per baris. Semua model memakai benih yang sama. Awal mengulang TASK-021. A dan B mengulang TASK-022. C memakai harga berbasis biaya dan stok.

| Pemain | Model | Uang | Event | Pasar | Barang | Setara | Insentif |
|---:|:---|---:|---:|---:|---:|---:|---:|
| 10 | Awal | 0 | 10 | 10 | 0 | 0 | 0 |
| 10 | A | 9 | 10 | 10 | 0 | 0 | 0 |
| 10 | B | 10 | 10 | 10 | 0 | 0 | 0 |
| 10 | C | 9 | 10 | 10 | 0 | 1 | 0 |
| 50 | Awal | 9 | 10 | 10 | 0 | 0 | 0 |
| 50 | A | 10 | 10 | 10 | 0 | 0 | 0 |
| 50 | B | 10 | 10 | 10 | 0 | 0 | 0 |
| 50 | C | 10 | 10 | 10 | 0 | 4 | 0 |
| 100 | Awal | 10 | 10 | 10 | 0 | 0 | 0 |
| 100 | A | 10 | 10 | 10 | 0 | 0 | 0 |
| 100 | B | 10 | 10 | 10 | 0 | 0 | 0 |
| 100 | C | 10 | 10 | 10 | 0 | 4 | 0 |

Uang mengukur perubahan saldo total setelah pekan pembuka. Batas hadiah event sebesar 5,0% dari saldo setelah pekan pembuka. Jual beli barang antarorang harus mencapai 10,0% dari seluruh transaksi uang. Barang mensyaratkan penjualan di kedua cabang, minimal 60,0% hasil laku dan 50,0% target produksi tercapai di tiap profesi.

Pada 30 pasar, selisih kas rata-rata per energi turun dari 5,44 pada A menjadi 1,02 pada C. Dari 600 kelompok profesi dan tingkat, jumlah yang gagal mengalahkan `work` justru naik dari 426 menjadi 476. Seluruh 250 kelompok L3 gagal. Pada pasar 50 pemain, hanya 114 dari 3325 unit L3 laku.

## Dampak C pada 50 pemain

| Profesi | Hasil laku | Target tercapai | Kas per energi |
|---|---:|---:|---:|
| Miner | 67,3% | 43,8% | -0,77 |
| Blacksmith | 43,4% | 40,6% | -0,77 |
| Jewelcraft | 66,7% | 41,2% | -0,95 |
| Alchemy | 66,8% | 41,1% | -0,81 |
| Builder | 40,1% | 37,8% | -1,46 |

Builder paling tertinggal. Kas mencakup belanja boss dan Mahakarya, tanpa upah dan hadiah. Batas selisih kas C sebesar 0,90 per energi. Insentif hanya menghitung penerimaan dari hasil yang laku. Pemain tetap menanggung biaya hasil yang tersimpan.

## Angka uji dan keputusan

**Belum ada rentang aman.** C memakai upah 1/2/3/4/5 per energi dari Beginner hingga Legendary, potongan 1 per transaksi dan batas hadiah 0 per permintaan. Untuk uang dan event saja, semua uji penalaan satu faktor lolos pada tangga upah ini, potongan 1, 2, 3, 4 dan batas hadiah 0 dengan parameter lain tetap. Saat validasi C, uang berubah antara 10,4% dan 23,2%. Batasnya ±20,0%.

Harga menutup bahan, keausan, potongan dan upah bila seluruh hasil resep laku. Penjual dapat menaikkan harga hingga sekitar 15,0% saat stok menipis dan ada permintaan. Model menganggap stok awal kosong, tingkat pemain tetap dan alat bertahan 8 pemakaian termasuk perbaikan. Minat mingguan pemain yang memenuhi syarat sebesar 35,0% untuk boss solo dan 50,0% untuk Mahakarya.

Pada uji hanya `work`, uang naik rata-rata 76,4%. Saat event harian dengan batas 30 hanya 7 dari 30 uji uang yang lolos. Pada 10 pemain, penambahan akun menaikkan bagian pemilik terkaya dari 15,5% menjadi 49,7%.

**Tolak usulan Perakit (GAME-201) dan dua perubahan aturan untuk saat ini.** Pada 10 pemain, lima profesi lolos batas uang 5 kali dari 5 uji penalaan, enam profesi 0 kali. Melonggarkan masukan GAME-461 atau menghapus pemulihan jatah perbaikan GAME-179 juga memperburuk skor keseluruhan. [Log putaran](LOG-PUTARAN.md) memuat perbandingan dan rincian resep.

PO perlu menentukan perlakuan stok tak laku untuk GAME-062, energi Mahakarya (GAME-970/379), ukuran transaksi (OQ-022) dan bukti akun independen (OQ-030). Saran saya, pertahankan ukuran penjualan aktual dan ukur kebutuhan L3 pemain sebelum mengubah resep.
