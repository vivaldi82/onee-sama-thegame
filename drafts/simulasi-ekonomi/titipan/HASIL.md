# TASK-072 · Titipan harian dan upah selama 180 hari

**CR-021 belum memenuhi sasaran.** Hanya 10 dari 40 pasar sintetis lulus. Syaratnya 36. Di 23 pasar, sedikitnya satu profesi memegang kurang dari 10% uang pemain. Belum ada tingkat pengisian yang terbukti aman.

Untuk pembanding berikutnya, gunakan kandidat terkuat selama penalaan. Ongkos 0 RC, acuan 1.000 RC per pemain aktif, upah 100% lalu 75% saat mencapai acuan dan 50% mulai 130% acuan. Potongan pasar 15% berlaku mulai 115% acuan. Quest harian memberi 200 EXP dan titipan 100 EXP. Angka ini masih untuk pengujian.

Pada lima benih, rancangan awal lulus 4/20. Mengubah satu hal menghasilkan 5/20 untuk ongkos nol, 0/20 untuk ongkos 10, 4/20 untuk upah bertahap, 2/20 untuk potongan 20% dan 2/20 untuk acuan 700. Kombinasi ongkos nol dan upah bertahap menang pada putaran pertama (6/20). Putaran kedua mencapai paling banyak 4/20.

## Validasi pada sepuluh benih baru

Setiap baris mencakup 40 pasar dengan 50 atau 100 pemain dan minat praktik 25% atau 65%. Kolom kedua menunjukkan persentase hari hadir yang berakhir dengan penyerahan. Enam kolom berikutnya menghitung pasar lulus.

| Skenario | Terisi | Semua | Stabil | 180/60 | Selisih | Level 25 | Kas ≥10% | Keluar/masuk |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Coba 70% | 62,2% | 10 | 32 | 39 | 40 | 35 | 17 | 81,8% |
| Coba 40% | 34,0% | 3 | 14 | 25 | 39 | 31 | 25 | 64,2% |
| Coba 20% | 16,6% | 0 | 1 | 6 | 27 | 26 | 28 | 49,9% |
| Termurah | 58,4% | 3 | 12 | 19 | 31 | 31 | 17 | 60,3% |
| Tanpa belanja pilihan | 62,4% | 5 | 20 | 30 | 40 | 31 | 20 | 63,5% |
| Akun tambahan 10% | 61,4% | 11 | 32 | 39 | 40 | 33 | 17 | 78,7% |

Kelima syarat lainnya lulus 40/40 di setiap baris. Penjualan Builder dan profesi lain masing-masing mencapai 60%, pendapatan bersih per energi melampaui upah tertinggi, perputaran mingguan mencapai 10% dan sedikitnya separuh pemain baru mampu membeli bahan pada hari ketiga.

Pada uji utama, median waktu ke level 25 mencapai 9 hari untuk 1.200 pemain awal dan 12 hari untuk 160 pendatang hari 90. Rasio 1,33 memenuhi batas 1,5. Memakai median gabungan hanya menaikkan hasil menjadi 13/40. Per pasar, angkatan baru hanya 3–5 orang.

## Ke mana uang mengalir

Rata-rata saldo per pemain naik dari 956 ke 1.154 RC antara hari 60 dan 180. Rata-rata rasio per pasar 1,215. Delapan pasar melampaui perubahan 10% per empat pekan sejak pekan 13, terburuk 13,18%. Satu pasar mencapai 1,510 kali saldo hari 60. Rata-rata median akhir 309 RC dan 10% teratas memegang 43,9% uang.

| Profesi akhir | Bagian uang rata-rata | Pasar di bawah 10% | Jual bersih dikurangi beli per akun |
|---|---:|---:|---:|
| Miner | 14,65% | 8 | −945 RC |
| Blacksmith | 31,37% | 0 | +138 RC |
| Jewelcraft | 15,11% | 7 | −1.241 RC |
| Alchemy | 13,39% | 11 | −1.520 RC |
| Builder | 25,48% | 2 | −216 RC |

Patokan merata 20%. Alchemy memiliki 636 akun dan Blacksmith 592. Selisih belanja ikut menjelaskan rendahnya saldo Alchemy. Riwayat akun mencakup profesi sebelumnya. Dengan akun tambahan, 10% teratas memegang 47,7%.

Rasio keluar/masuk memakai empat pekan bergulir sejak pekan 9, di luar modal awal. Tak satu pun pasar utama selalu berada di rentang 80–120%. OS-ECO-003 §5 hanya meminta pelaporan. Saat peluang mencoba turun dari 70% ke 20%, rata-rata potongan pasar turun dari 64.543 ke 35.022 RC dan upah terbit naik dari 175.819 ke 193.035 RC. Memilih barang termurah juga menekan potongan. Tanpa Toko, kosmetik dan pindah profesi, tiga pengeluaran itu hilang meski titipan tetap berjalan.

## Pemeriksaan model Claude

Model lama mengundi ulang profesi, mengizinkan penggantian saat uang kurang, mematikan titipan bersama belanja pilihan dan menurunkan upah saat acuan awal nol. Salinan memakai siklus empat profesi, mengganti hanya saat penawaran kosong dan membuka pekan pertama dengan upah penuh. Neraca lama berhenti saat barang terjual. Pembeli membayar paket penuh dengan benar. Dari 303.404 unit yang dibeli untuk titipan, pemain menyerahkan 298.783 (73.380 dari simpanan) dan menyimpan 4.621. Sebanyak 36.945 percobaan gagal karena anggaran.

`node periksa.mjs` mengulang 460 pasar dengan hasil identik dan neraca cocok. [Metode](README.md) · [Angka beku](beku.json) · [Hasil lengkap](hasil.json)
