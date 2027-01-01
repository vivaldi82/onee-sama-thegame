# Celah uang dan harga acuan

**Satu pembelian mahal menaikkan batas hadiah dari 20 ke 29 RC dalam uji.** Uang baru terbit saat pemain memenuhi permintaan Owner. Titipan harian hanya memberi EXP dan koleksi.

Rilis pertama, [CR-021](../../../docs/15-change-requests/CR-021-titipan-harian-dan-upah-menyesuaikan.md) dan [angka uji TASK-077](../toko-onee-sama/beku.json). Hasil per akun per pekan. Nol berarti tanpa tambahan dari celah. ECO-101 dan ECO-102 hanya menilai penerbitan. Transfer ke akun utama masuk TASK-078.

| Jalur | Langkah dan hasil | Penahan, perubahan terkecil dan dampak |
|---|---|---|
| ECO-101 · Terbuka | 24 kali `work` memberi Beginner 240 RC atau Intermediate 360 RC. Estimasi 480 sudah usang. | GAME-056–057, 377–379. Jatah energi berlaku per akun. Tanpa transfer, seluruh upah tetap di akun pekerja. Pertahankan hak pemain yang hanya bekerja. |
| ECO-102 · Terbuka | Pilih profesi untuk 80 RC tanpa kerja. Pekerjaan dasar pertama memberi 120 lagi. Tujuh hari kerja dan klaim memberi 7 × 20. Total 340 sekali, ulangan 0. | GAME-682–683, 692, 695, 699–704. Memindahkan 80 ke pekerjaan dasar pertama menutup pencairan pasif, tetapi menunda modal pemula satu aksi. |
| ECO-103 · Keliru | Gabungkan 5 penjualan 2 RC. Potongan turun dari 5 ke 1 RC per paket karena pembulatan. | GAME-063, 522, 524. Tarif 5% atas harga utuh tetap berlaku. Penjual menghemat paling banyak satu RC per penggabungan dua transaksi. |
| ECO-104 · Terbuka | Beli satu unit 200 RC sebelum pemasangan. Batas naik 9 RC per unit. Hadiah lama tetap, tambahan otomatis 0. | GAME-552–555, 557. Semua kuota berbagi anggaran 500 RC per pekan untuk 50 pemain. Median menahan lonjakan, tetapi lebih lambat mengikuti kenaikan nyata. |
| ECO-105 · Keliru | Tambah akun aktif sebelum Senin. Hemat 0 RC. | GAME-063. Tarif 5% tetap untuk semua jumlah pemain. |
| ECO-106 · Keliru | Tunda penjualan 60 RC hingga Senin lalu ulangi. Hemat 0 RC. | GAME-063–064, 524, 550. Potong 3 RC sekali. Waktu jual tetap bebas. |
| ECO-107 · Terbuka | Jika boleh menjual ulang barang Toko, beli 40, jual 44, terima 41. Untung 21 RC bila 3 unit/hari laku. Bonus cerita graf juga bisa dijual¹. | GAME-155, 234–237, 537–540. Uang baru 0. Membatasi barang Toko untuk pemakaian sendiri menutup margin, tetapi pemain kehilangan pembeli untuk stok berlebih. |
| ECO-108 · Tertutup | Buat kit dari bonus kit lalu ulangi. Hasil 0. Dari nol, 24 resep Miner sejenis memberi 72 unit biasa, 4 tambahan bengkel dan 2 dari dua perawatan. | GAME-158, 236–237, 344–349, 849. Kit habis meski gagal. Dua bahan terikat saat sukses tak bisa menjadi kit. Bonus tidak mengisi penghitung lagi. |

¹ Dari 24 aksi graf tunggal, 24 × 10% cerita × 35% sukses berisiko × 3 = 2,52 unit rata-rata. Jika semua laku satuan pada 20 RC, penjual menerima rata-rata 47,88 RC bersih. GAME-155 mengizinkan hadiah bebas. Hak jual ulang barang yang dibeli di Toko belum tegas.

## Dua risiko pada permintaan Owner

| Jalur | Contoh per akun dalam satu pekan | Usulan dan dampak |
|---|---|---|
| Alat aus · Terbuka | Pakai alat 9 dari 10 kali lalu serahkan. Hadiah tetap 100 RC. GAME-163, 168, 553–555 mengeluarkan alat tanpa membedakan sisa umur dalam acuan. | Terapkan syarat belum terpakai GAME-707. Pemilik alat bekas harus menghabiskannya atau mencari pembeli. |
| Aksi rangkap · Terbuka | GAME-466, 553, 557 membatasi per permintaan. Bila dua permintaan menghitung pekerjaan yang sama, satu aksi bisa memberi 2 × 100 RC. | Hitung satu aksi untuk satu permintaan Owner pilihan pemain. Dua hadiah perlu dua aksi. Quest harian tetap berjalan. |

<div style="break-before: page"></div>

## Titipan dan Toko menurut CR-021

| Jalur | Langkah dan hasil per akun per pekan | Penahan, perubahan terkecil dan dampak |
|---|---|---|
| 1 · Tertutup | Serahkan dua kali, beli kembali hasil sendiri atau pakai satu unit untuk praktik dan titipan. Nol klaim tambahan. | GAME-081–084, 093, 135, 470–471, 531, 707–710. Periksa pembuat tiap unit dan keluarkan unit terpakai sekali. Sisa paket tetap sah. |
| 2 · Terbuka | Tahan atau borong stok hingga tahap tak cukup (GAME-707) atau profesi kosong (GAME-708). Ganti 60 dengan 30 RC, hemat 30 sebelum biaya borong. Maksimal 7 giliran, uang baru 0. | GAME-523, 706–710. Saldo kurang tak membuka pilihan. Periksa kelangkaan pada awal hari dan saat penyerahan. Ini menahan penarikan sesaat, tetapi pemain yang kehabisan stok siang hari ikut tertahan. |
| 3 · Tertutup | Pindah profesi, klik serentak di dua kanal, ulangi lewat tengah malam. Tambahan 0. Tujuh titipan memberi 700 EXP per jalur dan 7 tingkat. Tujuh bekal memberi 350 EXP profesi seharga 525 RC. | GAME-002, 051, 381, 706–711. Batasi per akun, kegiatan dan tanggal penerimaan WIB. Pertahankan hasil aksi lama. Dua aksi berbeda sebelum dan sesudah 00.00 sah. |
| 4 · Tertutup | Pecah harga 20 RC menjadi 10 + 10. Potongan naik dari 1 ke 2. Hemat maksimal 0. | GAME-041, 063, 522, 550. Jumlah pembulatan ke atas ≥ pembulatan jumlah. Harga harus melampaui potongan, minimal 2 RC. |
| 5 · Tertutup | Coba jual, pindahkan atau batalkan setelah menerima manfaat. Pengembalian 0 RC. Koleksi terikat, EXP langsung masuk profesi, hiasan hanya di profil. | GAME-059–061, 155, 441, 549, 711–715. Pengembalian pesanan pemain tak berlaku di Toko. Tegaskan ikatan hiasan. Jika gagal, batalkan debit bersama manfaat agar pemain tak rugi. |

## Uji harga acuan untuk OQ-120

Jalankan [`node uji.mjs`](uji.mjs) di folder ini. Pada 20 penjualan satuan sejenis seharga 20 RC, satu pasangan bertransaksi pada 200 RC. Tiap pembelian menggusur penjualan tertua yang sama dengan pembanding 20 RC. Sampel tetap memuat tiga penjual dan tiga pembeli. Semua nilai dalam RC.

| Pembelian 10× | Rata-rata GAME-554 | Median | Median bersyarat | Dibayar pembeli | Kelebihan bayar | Potongan penjual |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 29 (+45%) | 20 | 20 | 200 | 180 | 10 |
| 3 | 47 (+135%) | 20 | 20 | 600 | 540 | 30 |
| 10 | 110 (+450%) | 110 | 110 | 2.000 | 1.800 | 100 |
| 11 | 119 (+495%) | 200 | 200 | 2.200 | 1.980 | 110 |

Potongan sudah termasuk dalam pembayaran. Satu paket 5 unit seharga 1.000 terkena potongan 50. Rata-rata tertimbang menjadi 1.380 ÷ 24 = 57,5. Batas satu unit 58, kedua median 20. Pada 11 harga 20 dan 9 harga 30, mengganti satu harga 20 dengan 200 menggeser median dari 20 ke 25.

**Pasar sepi.** Dari 3 atau 8 penjualan awal, tambahan 1, 3 atau 11 menghasilkan 4/6/14 atau 9/11/19 penjualan. Ketiga cara tetap memakai harga pengganti GAME-554 (contoh Toko 40, lainnya 20). Perubahan 0, biaya sama dengan tabel. Median bersyarat juga memakai pengganti saat penjual atau pembeli kurang dari tiga. Satu penjualan biasa yang menggeser penjual ketiga dapat menaikkan acuan dari 20 ke 40.

**Saran untuk OQ-120** melalui CR pada GAME-554 dan FR-085. Gunakan median harga satuan sebelum potongan dari 20 penjualan terakhir, satu pengamatan per paket termasuk praktik. Ambil rata-rata urutan ke-10 dan ke-11, kalikan jumlah wajib lalu bulatkan ke atas sekali. Pertahankan pengganti saat sampel kurang. Gunakan jumlah pihak untuk pemeriksaan Owner saja. Sebelas transaksi mahal masih dapat menentukan median.
