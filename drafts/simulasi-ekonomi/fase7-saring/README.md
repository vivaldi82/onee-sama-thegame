# Penyaringan arah perbaikan setelah TASK-070

Hitungan ringan untuk memilih calon yang layak diuji penuh. Hasilnya bukan validasi dan angkanya belum menjadi parameter permainan. Model disalin dari `../rilis-pertama/`.

Jalankan `node saring.mjs "$(cat rancangan.json)" segar` di folder ini. Lamanya sekitar 13 detik. `segar` memakai lima benih yang tidak dipakai saat memilih calon. Tanpa `segar`, benihnya sama dengan penalaan TASK-070. Keluarannya disimpan di `hasil-segar.txt`.

Setiap baris mencakup 20 pasar: 50 dan 100 pemain, minat praktik 25% dan 65%, selama 180 hari. Kolom pertama ialah jumlah pasar yang lulus semua syarat, diikuti jumlah lulus untuk sembilan syarat pada urutan `syarat` di `saring.mjs`.

| Calon | Lulus semua | Uang stabil | Hari 180/60 | Selisih profesi | Saldo hari 180 | Uang di 10% teratas |
|---|---:|---:|---:|---:|---:|---:|
| Aturan sekarang | 0/20 | 0/20 | 2,74 | 7/20 | 3.402 | 30% |
| Satu `work` berupah per hari | 0/20 | 0/20 | 2,21 | 8/20 | 1.661 | 33% |
| Upah turun paling rendah 50% | 0/20 | 1/20 | 1,79 | 11/20 | 2.041 | 35% |
| Upah turun paling rendah 25% | 8/20 | 17/20 | 1,26 | 11/20 | 1.333 | 38% |
| Titipan saja | 0/20 | 0/20 | 1,87 | 20/20 | 1.862 | 43% |
| Titipan dan upah paling rendah 50% | 12/20 | 16/20 | 1,15 | 20/20 | 1.113 | 52% |
| Sama, hanya 40% hari diisi | 10/20 | 13/20 | 1,28 | 20/20 | 1.328 | 44% |
| Sama, hanya 20% hari diisi | 6/20 | 6/20 | 1,50 | 20/20 | 1.628 | 38% |

## Titipan setelah arah dipilih

PO memilih titipan dan upah paling rendah 50%. Pemeriksaan lanjutan memakai `rancangan-titipan.json` dan keluarannya ada di `hasil-titipan.txt`. Temuannya:

| Cara memilih barang titipan | Lulus semua | Hari 180/60 | Uang di 10% teratas | Uang Miner, Blacksmith, Jewelcraft, Alchemy, Builder |
|---|---:|---:|---:|---|
| Diundi dari semua barang satuan | 12/20 | 1,15 | 52% | 9, 46, 5, 8, 30% |
| Profesi diundi, sisa paket disimpan | 5/20 | 1,47 | 41% | 15, 32, 14, 17, 23% |
| Sama, ongkos 5 RC | 5/20 | 1,38 | 43% | 14, 31, 13, 17, 24% |
| Sama, ongkos 5 RC dan upah langsung 50% | 7/20 | 1,29 | 44% | 14, 31, 13, 18, 24% |

Hasil 12/20 di tabel pertama bergantung pada undian yang lebih sering mengambil alat mahal, sehingga tidak dipakai sebagai rancangan. Penjualan bahan dalam paket juga membuat bahan satuan jarang tersedia. Karena itu sisa paket perlu dapat disimpan.

## Arti calon

- **Upah turun:** tingkat upah dinilai saat pekan dibuka dari uang seluruh pemain dibanding acuan 1.000 per pemain aktif. Pada varian 50%, upah menjadi 75% mulai 100% acuan dan 50% mulai 130%. Pada varian 25%, menjadi 50% lalu 25%.
- **Titipan:** pada 70% hari hadir, pemain membeli satu barang buatan profesi lain dan barang itu habis. Model tidak memberi EXP atau uang sebagai imbalan.
- **Batas stok pasar** dinaikkan empat kali pada semua calon.

## Yang belum terjawab

- Kegagalan yang tersisa pada titipan dan upah 50% berasal dari uang yang masih bergerak lebih dari 10% per empat pekan (4 pasar) dan waktu pemain baru ke level 25 (6 pasar). Angkatan hari 90 hanya tiga sampai lima orang, sehingga nilai kedua mudah berubah.
- Titipan memusatkan uang: 10% pemain teratas memegang 52% dan saldo median 196 pada undian bebas. Penyebabnya dijelaskan pada bagian di atas.
- Partisipasi 70%, 40% dan 20% adalah asumsi. Pemain nyata mungkin hanya mengisi titipan yang murah.
- Barang lanjutan jarang laku pada semua calon, karena rilis pertama hanya membutuhkannya untuk ujian dan praktik.
- Tanpa pembelian pilihan, model juga mematikan titipan. Keadaan terburuk itu belum diuji terpisah.
- Beberapa calon dengan upah penuh bagi Beginner dicoba lalu ditolak, karena pemain Intermediate dapat menerima upah lebih rendah daripada Beginner.
