# Uji Toko Onee-sama dengan upah tetap

**Draf kedua CR-021 lulus empat skenario wajib menurut OQ-166.** Batasnya 72/80 per skenario. Di seluruh skenario, saldo gabungan terendah per akun profesi mencapai 0,877 kali rata-rata (batas 0,75). Median waktu ke level 25 ialah 9 hari untuk angkatan pertama dan 11–12 hari untuk angkatan hari 90 (batas 13,5).

| Skenario | Lama | Gabungan | OQ-164 penuh | OQ-166 | Hasil |
|---|---:|---:|---:|---:|---|
| Acak | 37 | 47 | 14 | 75 | Lulus |
| Termurah | 41 | 56 | 12 | 79 | Lulus |
| Praktik demi keuntungan sendiri | 43 | 52 | 14 | 78 | Lulus |
| Praktik tersebut + termurah | 49 | 59 | 13 | 79 | Lulus |
| Titipan 50% | 34 | 44 | 7 | 73 | Tambahan |
| Belanja 80%, minat ×0,5 | 19 | 29 | 6 | 59 | Di bawah 72 |
| Belanja 70%, minat ×0,5 | 13 | 21 | 2 | 51 | Di bawah 72 |
| Akun tambahan 10% | 29 | 37 | 9 | 73 | Tambahan |
| 200 pemain (20 pasar) | 14 | 19 | 6 | 20 | Tambahan |

Lima baris terakhir memakai pembeli acak dan tidak menentukan kelulusan. Seluruh sembilan kegagalan wajib terjadi di pasar 50 pemain. Enam melampaui rasio saldo hari 180/60 sebesar 1,2 dan tiga melampaui perubahan 20% per empat pekan.

Saat minat titipan dan bekal setelah level 50 turun separuh, titipan terpenuhi pada 38% hari hadir, dibanding 55% pada acak. Pada minat belanja 80% dan 70%, berturut-turut 13 dan 22 pasar melampaui rasio 1,2. Masing-masing empat pasar naik lebih dari 20% dalam empat pekan. Di enam dan empat pasar, selisih pendapatan bersih per energi melampaui 30% rata-rata, dengan Builder tertinggi dan Blacksmith terendah. Penyebab bisa bertumpang tindih.

## Saldo dan belanja

Saldo hari 180 dalam RC per akun mengikuti urutan Miner, Blacksmith, Jewelcraft, Alchemy, Builder. Belanja dalam RC per pemain per pekan mengikuti urutan bekal, koleksi, hiasan. Dua kolom terakhir menunjukkan rata-rata bagian uang 10% akun terkaya dan bagian produksi Builder yang laku.

| Skenario | Saldo per profesi | Belanja | 10% teratas | Builder laku |
|---|---|---|---:|---:|
| Acak | 283/275/230/251/223 | 49,6/47,1/9,9 | 21,4% | 97,1% |
| Termurah | 274/282/238/253/226 | 51,0/48,4/9,9 | 20,7% | 97,1% |
| Praktik sendiri | 262/269/229/253/215 | 48,6/46,2/8,8 | 21,6% | 97,1% |
| Keduanya | 263/277/235/250/220 | 49,5/47,0/9,9 | 21,5% | 97,2% |
| Titipan 50% | 284/305/237/251/245 | 57,9/54,9/11,1 | 21,5% | 96,6% |
| Belanja 80% | 308/344/267/274/267 | 35,9/64,7/24,1 | 24,8% | 96,5% |
| Belanja 70% | 337/381/279/287/285 | 30,9/55,8/36,1 | 26,8% | 96,5% |
| Akun tambahan | 251/306/222/240/224 | 57,2/54,6/14,0 | 24,1% | 97,0% |
| 200 pemain | 269/291/220/246/219 | 48,8/46,5/10,1 | 22,4% | 98,8% |

Dalam uji akun tambahan, pemilik menyimpan rata-rata 416 RC pada akun utama, sedangkan pemain reguler pembanding menyimpan 269 RC. Belanja memakai seluruh hari sejak masuk hingga keluar, termasuk hari absen, tanpa akun tambahan.

## Cara mengulang

Jalankan `node periksa.mjs` di folder ini. Neraca uang dan barang cocok di 660 pasar dan hasil pengulangan identik. [Calon beku](beku.json) memakai 20 benih baru, 180 hari, 50 dan 100 pemain, minat praktik 25% dan 65%. Uji 200 pemain memakai 10 benih per minat. [Rincian](hasil.json) memuat kegagalan per syarat dan rasio uang keluar terhadap uang masuk.

Model mencatat hadiah koleksi terpisah dari pembelian. Keempat skor sama dengan model asal di semua skenario. Minat belanja bersifat sintetis. Model mengasumsikan masih ada benda yang dapat dinaikkan tingkatnya sepanjang bulan.
