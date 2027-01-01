# TASK-074 · Titipan dengan tahap yang diminta

**Calon CR-021 lulus kedua skenario wajib** menurut OQ-164. Dari 80 pasar, 75 lulus saat pemain memilih acak dan 77 saat memilih yang termurah. Batasnya 72 per skenario. Hasil ini berlaku untuk pemain sintetis dan angka uji Phase 7.

Setiap baris memakai 20 benih baru yang sama, 50 dan 100 pemain, minat praktik 25% dan 65%, selama 180 hari. Peluang mencoba titipan pada hari hadir 70% kecuali bila tercantum lain.

| Skenario | Lama | Gabungan saja | Usulan penuh | Rasio saldo terendah | Hari ke level 25¹ | Putusan penuh |
|---|---:|---:|---:|---:|---:|---|
| Acak | 36 | 56 | 75 | 0,892 | 9 / 11 | Lulus |
| Termurah | 32 | 55 | 77 | 0,835 | 9 / 11 | Lulus |
| Praktik demi keuntungan sendiri | 30 | 56 | 74 | 0,740 | 9 / 11 | **Gagal** |
| Praktik demi keuntungan sendiri dan termurah | 28 | 52 | 75 | 0,765 | 9 / 11 | Lulus |
| Tanpa Toko, kosmetik dan pindah profesi | 45 | 72 | 78 | 0,928 | 9 / 11 | Lulus |
| Akun tambahan 10% | 36 | 58 | 76 | 0,879 | 9 / 11 | Lulus |
| Termurah, mencoba 50% | 31 | 61 | 58 | 0,888 | 10 / 12 | Gagal |
| Termurah, mencoba 55% | 32 | 64 | 68 | 0,869 | 9 / 12 | Gagal |
| Termurah, mencoba 60% | 34 | 65 | 76 | 0,861 | 9 / 12 | Lulus |
| Termurah, mencoba 65% | 32 | 55 | 72 | 0,877 | 9 / 12 | Lulus |

¹ Median angkatan hari 1 / hari 90. Syarat lama menilai semuanya per pasar. Dua kolom berikutnya mensyaratkan pula saldo per akun setiap profesi ≥0,75 kali rata-rata 6.000 akun aktif dan median angkatan baru ≤1,5 kali angkatan pertama. Keduanya dihitung lintas pasar. Usulan penuh menambahkan kembali uang pemain yang berhenti saat mengukur perubahan empat pekan.

## Penyebab kegagalan

Pada dua skenario wajib, uang bertambah lebih dari 10% dalam empat pekan di 5 dan 3 pasar setelah koreksi. Tanpa koreksi, 24 dan 25 pasar gagal uji kestabilan. Syarat lama juga menggagalkan 27 dan 30 pasar karena bagian uang suatu profesi di bawah 10%. Penyebab bisa bertumpang tindih.

**60% adalah peluang mencoba terendah yang lulus di antara titik uji.** Saat itu pemain mengisi titipan pada 49,8% hari hadir. Hasil tidak naik terus. Pada 55% dan 50%, rata-rata potongan yang terkumpul turun dari 74.325 menjadi 71.118 dan 67.861 Rosa Coins per pasar. Uang tumbuh terlalu cepat di 12 dan 20 pasar. Pada 50%, satu pasar juga gagal rasio saldo hari 180/60 dan satu lagi gagal batas selisih pendapatan.

Saat pemain memilih praktik demi keuntungan sendiri, penerimaan bersih Blacksmith dari penjualan untuk praktik turun dari 71.383 menjadi 42.790 Rosa Coins per pasar. Saldo relatifnya 0,73986, sehingga 74 pasar belum cukup. Pada uji akun tambahan, rata-rata saldo akun utama mencapai 2.982 dibanding 1.502 untuk akun reguler pembanding. Kedua uji ini tidak menentukan kelulusan calon.

## Pemeriksaan model

Model mengundi tahap setiap hari setelah quest pemula, termasuk saat pemain melewatkan titipan. Untuk GAME-707, hanya penawaran pemain lain yang sejenis dan setahap yang menentukan kecukupan. Simpanan mengurangi kebutuhan beli. Jika penawaran cukup, dana kurang tidak membuka tahap lain. Penghitung pekan kini mencakup tarif 10% mulai 105% acuan. Potongan transaksi sudah benar, termasuk 15% mulai 115%. Harga jual tetap memakai 15%.

Pada benih yang sama, model asal meluluskan 79 pasar acak dan 79 termurah menurut usulan penuh. Setelah koreksi, jumlahnya turun 4 dan 2. Jalankan `node periksa.mjs` di folder ini untuk memeriksa batas tarif, paket, neraca dan kesamaan 800 pasar uji serta 160 pembanding dengan [hasil tersimpan](hasil.json).
