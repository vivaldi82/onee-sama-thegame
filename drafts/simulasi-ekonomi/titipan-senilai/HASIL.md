# TASK-073 · Titipan satu alat, satu struktur atau dua bahan

**Calon beku gagal menurut TASK-072 (35/80) dan lulus tipis menurut usulan (73/80, batas 72).** Kedua syarat gabungan terpenuhi. Pada minat praktik 65% dengan 100 pemain, hanya 14/20 pasar lulus.

Tiap baris menguji 80 pasar selama 180 hari dengan 20 benih baru yang sama, 50 atau 100 pemain dan minat praktik 25% atau 65%. Terisi berarti penyerahan per hari hadir yang memenuhi syarat.

| Skenario | Terisi | Lama | Usulan | Hasil usulan |
|---|---:|---:|---:|---|
| Utama, peluang mencoba 70% | 62,05% | 35 | 73 | Lulus |
| 20% | 16,19% | 8 | 0 | Gagal |
| 40% | 33,65% | 37 | 33 | Gagal |
| 45% | 38,38% | 40 | 54 | Gagal |
| 50% | 43,01% | 40 | 73 | Lulus |
| 55% | 47,72% | 35 | 75 | Lulus |
| 60% | 52,50% | 29 | 76 | Lulus |
| 65% | 57,38% | 32 | 78 | Lulus |
| Barang termurah | 56,83% | 14 | 20 | Gagal |
| Praktik menurut keuntungan sendiri | 63,13% | 21 | 70 | Gagal juga pada saldo |
| Tanpa Toko, kosmetik dan pindah profesi | 62,80% | 44 | 76 | Lulus |
| 10% akun tambahan | 62,07% | 35 | 73 | Lulus |

**50% adalah peluang terendah yang lulus dalam uji ini.** Pada 20%, 40% dan 45%, uang tumbuh lebih dari 10% dalam empat pekan di 80, 46 dan 24 pasar. Pembelian termurah menurunkan potongan pasar rata-rata dari 75.244 ke 56.218 RC. Pertumbuhan uang melampaui batas di 58 pasar dan selisih pendapatan di 26 pasar. Bila praktik mengikuti keuntungan pribadi, 10 pasar tidak stabil dan saldo Blacksmith hanya 0,674 kali rata-rata.

## Keadilan tiga perubahan syarat

- **Saldo.** Rata-rata 6.000 akun akhir sebesar 977 RC. Miner 991 RC (1,014×), Blacksmith 1.121 (1,147×), Jewelcraft 932 (0,954×), Alchemy 924 (0,946×) dan Builder 919 (0,941×). Penggabungan wajar karena 25 pasar gagal syarat kas lama, dibanding rata-rata 31,7 setelah 200 pengocokan label per pasar. Batas bawah 0,75× masih meloloskan ketimpangan saat pembeli memilih barang termurah (Blacksmith 1,503×).
- **Level 25.** Median gabungan 9 hari bagi 2.400 pemain awal dan 11 hari bagi 320 pendatang hari ke-90. Penggabungan wajar untuk sampel lokal 3 atau 5 pendatang, tetapi menyamarkan 7 pasar yang melewati batas 1,5×.
- **Kestabilan.** Mengembalikan saldo pemain yang pergi selama empat pekan mengukur pengaruh aturan, tetapi menyamarkan berkurangnya uang yang bisa dibelanjakan. Sebelum koreksi, 29 pasar gagal. Sesudahnya, 6 naik berlebihan dan 1 turun berlebihan. Rasio saldo aktif hari 180 terhadap hari 60 rata-rata 1,079.

## Pemeriksaan model Claude

Pilihan satuan pertama bisa menghalangi paket terjangkau atau membuat pembeli termurah membayar lebih. Model kini memeriksa harga paket utuh dan pasangan satuan. Satu penawaran tersisa tetap mencegah pergantian profesi (GAME-708). Koreksi mengubah kelulusan utama dari 28 ke 35 pasar menurut syarat lama dan dari 70 ke 73 menurut usulan. Untuk barang termurah, hasilnya turun dari 17 ke 14 dan dari 24 ke 20.

Simpanan sejenis dan setahap, uang pemain keluar dan jumlah akun tiap profesi setelah pengocokan cocok. Jalankan `node periksa.mjs` di folder ini untuk mengulang [hasil](hasil.json).
