# TASK-027 · Catatan simulasi Builder

[Ringkasan PO](HASIL-BUILDER.md) · Eksplorasi Phase 2, 28 Desember 2026

## Catatan pelaksanaan

- Sebelum uji, Codex menetapkan kontrol A, ambang asli, lima benih penalaan dan sepuluh benih baru, kedua minat, urutan pemilihan dan pembagian pasar di [parameter](parameter.json) dan [rencana](rencana.mjs).
- Langkah 1 dan 2. Sebanyak 2940 kasus penalaan × 2, sehat 0. Pilihan yang dibekukan di [beku.json](beku.json) ialah B3 dan Jewelcraft. Untuk langkah 4, B3 menang pada penalaan.
- Langkah 3. Sebanyak 1960 kasus validasi × 2, sehat 0. Tidak ada pemilihan ulang.
- Langkah 4. Sebanyak 180 kasus tambahan × 2, sehat 0. Gabungan menggunakan kembali 60 kasus validasi yang sama. Berhenti setelah langkah ini.
- Enam pekerja lokal. Setiap pasangan hasil identik. Neraca harian uang, barang per cabang dan tahap, barang langka, koleksi serta nonnegativitas lulus. Pemeriksa membaca ulang ketiga arsip dan membandingkan seluruh kontrol A minat 65% penalaan dengan TASK-026 (semuaLokal 16). Kecocokan mencakup 15 pasar lengkap.

## Cara mengulang dan membaca hasil

Dari direktori ini dengan Node.js v24.18.0. Perintah pertama mengulang keempat langkah secara berurutan. Untuk satu tahap tersedia --penalaan, --validasi atau --kegiatan. Perintah kedua hanya membaca dan memeriksa hasil. Opsi --tulis pada perintah kedua membangun ulang kedua laporan sesudah pemeriksaan.

~~~text
node simulasi.mjs
node periksa.mjs
~~~

Arsip [penalaan](penalaan.json.gz), [validasi](validasi.json.gz) dan [kegiatan](kegiatan.json.gz) berisi JSON terkompresi. Setiap entri memuat label, id, parameter x dan runs. Kunci kasus ialah label, id, minat, ukuran, skenario dan benih. Kasus berulang dan varian dengan benih sama tidak independen. Penalaan memakai 17, 43, 89, 131, 211. Validasi dan pembandingan kegiatan memakai 61001, 62003, 63011, 64007, 65003, 66037, 67021, 68023, 69001, 70001. Tidak ada benih validasi yang dipakai TASK-021–026.

Model menyesuaikan [skrip biaya](../biaya/model.mjs) dan resep A. Upah 1/2/3/5/6, potongan 1, batas hadiah 0, uji event 30. Stok awal kosong, 5 pekan, pembuka 1 pekan. Harga mengikuti biaya, energi, upah, tambahan harga dan kelangkaan. Batas dan metode TASK-021/022 tetap. Angka sintetis, tanpa klaim rentang aman.

1. Uang setelah pekan pembuka boleh bergeser hingga 20%. Anggaran event paling banyak 5% dari uang pada akhir pembuka. Transaksi barang pasar antarorang minimal 10% dari jumlah transaksi uang.
2. Tiap profesi harus menjual minimal 60% unit produksi termasuk spesialti, menjual kedua cabang dan memenuhi 50% niat produksi di tahap sasaran. Struktur di tabel hanya menghitung penyangga dan tungku semua tahap di pasar lama tanpa hadiah. Penjualan jasa tidak menambah unit terjual.
3. Selisih kas maksimum 1,02 per energi, yaitu 30% upah rata-rata. Kas mencakup belanja, jasa dan biaya di luar upah. Gagal berarti kelompok profesi × tingkat × pasar tidak mengalahkan upah, termasuk seri dan sampel kosong. Perhitungan atas resep pembanding membebankan biaya alat per siklus. Stok tersisa belum menghasilkan kas (GAME-062/523). Pembelian rekreasi ikut kas, di luar biaya resep.
4. Jumlah pasar sehat didahulukan, lalu penalti rata-rata terendah. Uang, event dan pasar masing-masing bernilai satu jika gagal. Barang memakai bagian pelanggaran dari tiga syarat per profesi. Kesetaraan memakai satu dikurangi batas dibagi selisih bila melampaui batas. Insentif memakai bagian kelompok gagal. Rata-rata keenam nilai hanya panduan pemilihan. Setiap pasar berbobot sama. Saat validasi, A memperoleh penalti lebih rendah pada kedua minat walau B3 mengurangi kelompok gagal.

## 1. Penalaan, Builder mandiri

30 pasar per pilihan mencakup dua minat dan tiga ukuran. Uji faktorial berawal dari A. Langkah bonus 0, 1, 2, 3, 4, 6, 9 dan 12 menambah satu EXP latihan dan dua poin detail pameran per langkah untuk struktur L3. Bonus tidak mengubah minat atau uang. Umur baru 4/3/2 memberi 10/8/6 pemakaian nominal termasuk perbaikan. Energi 2/1 dan hasil 1/2 per aksi. Setiap perubahan diterapkan juga pada produksi dasar untuk energi dan hasil. Dua masukan wajib tetap berlaku. Tidak ada yang cukup, bahkan untuk syarat penjualan Builder sendiri di semua pasar.

Tabel memuat perubahan tunggal, pemegang rekor penjualan dan kedua sub-profesi. Lolos jual menghitung pasar yang menjual minimal 60% dari seluruh produksi Builder. Rekor B24, B28, B40 hanya 15/30. Barang dan Setara menghitung pasar yang lolos masing-masing syarat. Tabel lengkap ada di akhir.

| Uji | Perubahan A | Laku Builder | Lolos jual | Struktur | Gagal | Barang | Setara | Selisih | Penalti |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A | Kontrol | 44,9% | 0 | 43,3% | 287/602 | 0 | 3 | 2,43 | 0,2047 |
| B1 | hasilBuilder 2 | 27,1% | 0 | 25,9% | 292/602 | 0 | 0 | 3,23 | 0,2350 |
| B2 | energiBuilder 1 | 40,7% | 0 | 39,4% | 275/602 | 0 | 0 | 4,87 | 0,2510 |
| B3 | umurBuilder 3 | 49,3% | 0 | 47,9% | 278/602 | 0 | 1 | 2,41 | 0,2034 |
| B4 | umurBuilder 2 | 58,1% | 13 | 57,2% | 301/602 | 9 | 0 | 3,54 | 0,2310 |
| B5 | bonusStruktur 1 | 45,0% | 0 | 43,5% | 283/602 | 0 | 3 | 2,41 | 0,2048 |
| B6 | bonusStruktur 2 | 45,0% | 0 | 43,4% | 287/602 | 0 | 3 | 2,38 | 0,2047 |
| B7 | bonusStruktur 3 | 44,9% | 0 | 43,3% | 286/602 | 0 | 3 | 2,41 | 0,2064 |
| B8 | bonusStruktur 4 | 44,9% | 0 | 43,3% | 281/602 | 0 | 1 | 2,48 | 0,2092 |
| B9 | bonusStruktur 6 | 45,1% | 0 | 43,5% | 282/602 | 0 | 1 | 2,46 | 0,2082 |
| B10 | bonusStruktur 9 | 45,1% | 0 | 43,5% | 281/602 | 0 | 1 | 2,47 | 0,2085 |
| B11 | bonusStruktur 12 | 45,0% | 0 | 43,5% | 281/602 | 0 | 1 | 2,48 | 0,2093 |
| B24 | bonusStruktur 2, umurBuilder 2 | 59,0% | 15 | 58,0% | 299/602 | 9 | 1 | 3,72 | 0,2304 |
| B28 | bonusStruktur 3, umurBuilder 2 | 58,9% | 15 | 58,0% | 290/602 | 11 | 1 | 3,68 | 0,2285 |
| B40 | bonusStruktur 9, umurBuilder 2 | 59,1% | 15 | 58,0% | 286/602 | 7 | 1 | 3,77 | 0,2292 |
| Jewelcraft | Jewelcraft | n/a | n/a | 43,7% | 259/488 | 0 | 2 | 2,92 | 0,2250 |
| Alchemy | Alchemy | n/a | n/a | 36,3% | 291/488 | 0 | 4 | 2,69 | 0,2279 |

## 2. Dua usulan empat profesi

Masing-masing profesi memiliki dua pemasok dan dua pembeli berbeda. [Pemeriksa graf](resep.mjs) memeriksa dua cabang, dua pemasok eksternal, dua konsumen dan jalur dari tiap profesi ke seluruh profesi. Tidak ada pusat menurut ukuran ini. Itu belum menjamin pendapatan setara. Kedua cabang tetap bisa dipakai. Tidak ada profesi pengganti.

| Pemasok | Builder di Jewelcraft | Builder di Alchemy |
| --- | --- | --- |
| Miner | Logam ke Blacksmith, kristal ke Jewelcraft | Sama |
| Blacksmith | Presisi ke Jewelcraft, industri ke Alchemy | Sama |
| Jewelcraft | Mineral murni ke Alchemy, penyangga ke Miner | Mineral murni ke Alchemy, kristal potong ke Miner |
| Alchemy | Pengikat ke Blacksmith, ekstraktan ke Miner | Tungku ke Blacksmith, ekstraktan ke Miner |

- Jewelcraft mengganti Pemotongan kristal dengan Builder. Konstruksi memakai kristal dan Tempa presisi. Perbaikan memakai kristal, rumah memakai kristal dan pengikat. Blacksmith memakai logam dan pengikat. Miner mempertahankan struktur.
- Alchemy mengganti Peracikan pengikat dengan Builder. Konstruksi memakai mineral murni dan Tempa industri. Perbaikan memakai mineral murni, rumah memakai kristal potong dan logam. Miner memakai kristal potong dan ekstraktan. Blacksmith mempertahankan tungku.
- Pemain induk berbagi kas, energi, tingkat dan hasil uji antarcabang. Hanya cabang struktur mengikuti biaya energi, hasil, umur dan tambahan harga Builder A. Hadiah alat pertama untuk profesi tanpa alat berubah menjadi bahan pengganti. Profesi itu memakai struktur tersisa untuk kegiatan. Pameran mengundi lima bahan yang tersisa. Diskon spesialti Builder hilang, efek induk bertahan. Perbaikan dan rumah memakai satu energi jasa menurut pendekatan TASK-026. Ujian akhir, boss dan Mahakarya meminta satu pasokan per profesi tersisa. Efek perubahan ini melekat pada usulan, sehingga perbandingan tidak mengisolasi nama induk.
- Jalur 1 menguji parameter GAME-163/176–182/231/333/362–364. Tinjau OQ-028/035/044/046/052. Jalur 2 mengubah OS-LOOP-001 (contoh kerja, peredaran, pilar) dan OS-LOOP-002 (graf, resep, uji hapus, spesialti). Selain daftar di ringkasan, tinjau GAME-140/149/183/206–211/254/281–282/334–335/401–402/934/969 dan OQ-019/029/060. Revisi OQ-027 memerlukan keputusan PO. OQ-031/032 tidak perlu dibuka kembali.

| Model | Pemain | Miner | Blacksmith | Jewelcraft | Alchemy | Builder |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| A dan B3 | 10 | 2 | 2 | 2 | 2 | 2 |
| A dan B3 | 50 | 10 | 10 | 10 | 10 | 10 |
| A dan B3 | 100 | 20 | 20 | 20 | 20 | 20 |
| Jewelcraft | 10 | 3 | 2 | 3 | 2 | di induk |
| Jewelcraft | 50 | 13 | 12 | 13 | 12 | di induk |
| Jewelcraft | 100 | 25 | 25 | 25 | 25 | di induk |
| Alchemy | 10 | 3 | 2 | 3 | 2 | di induk |
| Alchemy | 50 | 13 | 12 | 13 | 12 | di induk |
| Alchemy | 100 | 25 | 25 | 25 | 25 | di induk |

Pada 10 pemain, anggota ketiga bergantian Beginner dan Legendary. Pada 50 pemain tingkat bergilir. Uji balik menukar penerima pemain sisa di kedua ukuran. Akun tambahan berarti satu akun per profesi di luar jumlah orang. Pada pasar timpang, A dan B3 memakai 23/10/8/7/2, Jewelcraft 23/13/2/12. Pada pasar kosong, masing-masing 12/12/13/13/0 dan 16/17/0/17. Tidak ada pasokan luar.

## 3. Validasi pada benih baru

Setiap baris berikut memuat 10 pasar. Kolom Lolos struktur hanya menunjukkan berapa kali struktur sendiri mencapai batas, sebagai pembanding lintas susunan. Penilaian resmi tetap memakai seluruh produksi per profesi.

| Model | Minat | Pemain | Struktur | Lolos struktur | Gagal | Barang | Setara | Selisih | Penalti |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A | 25% | 10 | 38,0% | 0 | 88/108 | 0 | 0 | 3,08 | 0,2993 |
| A | 25% | 50 | 42,8% | 0 | 152/250 | 0 | 0 | 1,88 | 0,1987 |
| A | 25% | 100 | 43,6% | 0 | 151/250 | 0 | 1 | 1,38 | 0,1675 |
| A | 65% | 10 | 41,1% | 0 | 78/108 | 0 | 0 | 3,32 | 0,2901 |
| A | 65% | 50 | 47,5% | 0 | 61/250 | 0 | 0 | 2,29 | 0,1336 |
| A | 65% | 100 | 49,3% | 0 | 44/250 | 0 | 4 | 1,75 | 0,0951 |
| B3 | 25% | 10 | 42,4% | 0 | 92/108 | 0 | 0 | 3,33 | 0,3100 |
| B3 | 25% | 50 | 49,0% | 0 | 151/250 | 0 | 2 | 1,81 | 0,1918 |
| B3 | 25% | 100 | 49,5% | 0 | 141/250 | 0 | 2 | 1,48 | 0,1688 |
| B3 | 65% | 10 | 44,8% | 0 | 82/108 | 0 | 0 | 3,77 | 0,3002 |
| B3 | 65% | 50 | 54,4% | 0 | 53/250 | 0 | 0 | 2,32 | 0,1314 |
| B3 | 65% | 100 | 55,0% | 0 | 35/250 | 0 | 0 | 2,02 | 0,1080 |
| Jewelcraft | 25% | 10 | 32,6% | 0 | 80/87 | 0 | 0 | 3,46 | 0,3456 |
| Jewelcraft | 25% | 50 | 42,6% | 0 | 130/200 | 0 | 1 | 1,88 | 0,1947 |
| Jewelcraft | 25% | 100 | 47,8% | 0 | 120/200 | 0 | 2 | 1,80 | 0,1812 |
| Jewelcraft | 65% | 10 | 35,8% | 0 | 72/87 | 0 | 0 | 3,59 | 0,3110 |
| Jewelcraft | 65% | 50 | 47,6% | 0 | 71/200 | 0 | 1 | 2,42 | 0,1645 |
| Jewelcraft | 65% | 100 | 57,1% | 2 | 60/200 | 1 | 2 | 1,98 | 0,1319 |

### Dampak bagi lima profesi

Tiap pasangan minat dan profesi mencakup 30 pasar. Nilai kas per energi dapat negatif karena mencakup pembelian di luar produksi. Selisih rata-rata dihitung dari rentang tiap pasar.

| Minat | Profesi | Laku A | Laku B3 | Gagal A | Gagal B3 | Kas A | Kas B3 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 25% | Miner | 77,8% | 78,2% | 72/121 | 79/121 | -1,09 | -1,50 |
| 25% | Blacksmith | 52,9% | 52,9% | 98/122 | 97/122 | -1,50 | -1,85 |
| 25% | Jewelcraft | 76,2% | 77,2% | 79/121 | 76/121 | -0,97 | -0,99 |
| 25% | Alchemy | 75,5% | 76,5% | 78/123 | 77/123 | -1,02 | -1,05 |
| 25% | Builder | 43,0% | 48,4% | 64/121 | 55/121 | -1,38 | -0,77 |
| 65% | Miner | 85,7% | 87,0% | 21/121 | 24/121 | -1,30 | -1,42 |
| 65% | Blacksmith | 60,1% | 59,3% | 60/122 | 59/122 | -1,49 | -1,74 |
| 65% | Jewelcraft | 83,7% | 84,7% | 28/121 | 36/121 | -1,52 | -1,47 |
| 65% | Alchemy | 83,5% | 83,4% | 28/123 | 27/123 | -1,28 | -1,75 |
| 65% | Builder | 47,3% | 52,7% | 46/121 | 24/121 | -1,08 | -0,48 |

### Skenario buruk dan pemeriksaan pembanding

Kolom Uang sampai Insentif menghitung pasar yang memenuhi tiap syarat. Boss menunjukkan terlaksana dari seluruh niat. Harian memperpendek jeda event. Pada batas nol kondisinya berulang. Uji event menaikkan batas menjadi 30. Jarang mengurangi pilihan sukarela mengambil upah. Kosong menghilangkan Builder atau seluruh Jewelcraft termasuk cabang Builder. Tidak ada produksi L1–L3 pada kasus kosong. Tidak ada perdagangan pada skenario hanya upah.

| Model | Minat | Skenario | N | Uang | Event | Pasar | Barang | Setara | Insentif | Gagal | Boss |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A | 25% | utama campuran | 30 | 30 | 30 | 30 | 0 | 1 | 0 | 391/608 | 1707/1711 |
| A | 25% | utama baru | 30 | 30 | 30 | 30 | 0 | 5 | 0 | 150/150 | 0/0 |
| A | 25% | utama legendary | 30 | 3 | 30 | 30 | 0 | 0 | 0 | 136/150 | 2758/2774 |
| A | 25% | utama duaTingkat | 30 | 30 | 30 | 30 | 0 | 5 | 0 | 226/382 | 1403/1405 |
| A | 25% | utama ganda | 30 | 30 | 30 | 30 | 0 | 3 | 0 | 391/608 | 1743/1746 |
| A | 25% | utama work | 30 | 0 | 30 | 0 | 0 | 30 | 0 | 600/600 | 0/0 |
| A | 25% | utama harian | 30 | 30 | 30 | 30 | 0 | 1 | 0 | 391/608 | 1707/1711 |
| A | 25% | utama jarang | 30 | 30 | 30 | 30 | 0 | 7 | 0 | 412/608 | 1720/1720 |
| A | 25% | utama timpang | 10 | 0 | 10 | 10 | 0 | 0 | 0 | 164/222 | 286/467 |
| A | 25% | utama kosong | 10 | 0 | 10 | 0 | 0 | 0 | 0 | 200/200 | 0/447 |
| A | 65% | utama campuran | 30 | 30 | 30 | 30 | 0 | 4 | 0 | 183/608 | 1692/1695 |
| A | 65% | utama baru | 30 | 30 | 30 | 30 | 0 | 5 | 0 | 150/150 | 0/0 |
| A | 65% | utama legendary | 30 | 18 | 30 | 30 | 0 | 0 | 1 | 67/150 | 2746/2763 |
| A | 65% | utama duaTingkat | 30 | 30 | 30 | 30 | 0 | 2 | 0 | 160/382 | 1410/1416 |
| A | 65% | utama ganda | 30 | 30 | 30 | 30 | 0 | 3 | 0 | 187/608 | 1748/1752 |
| A | 65% | utama work | 30 | 0 | 30 | 0 | 0 | 30 | 0 | 600/600 | 0/0 |
| A | 65% | utama harian | 30 | 30 | 30 | 30 | 0 | 4 | 0 | 183/608 | 1692/1695 |
| A | 65% | utama jarang | 30 | 21 | 30 | 30 | 0 | 8 | 0 | 223/608 | 1753/1753 |
| A | 65% | utama timpang | 10 | 0 | 10 | 10 | 0 | 0 | 0 | 143/222 | 283/471 |
| A | 65% | utama kosong | 10 | 0 | 10 | 0 | 0 | 0 | 0 | 200/200 | 0/447 |
| B3 | 25% | utama campuran | 30 | 30 | 30 | 30 | 0 | 4 | 0 | 384/608 | 1722/1726 |
| B3 | 25% | utama baru | 30 | 30 | 30 | 30 | 0 | 2 | 0 | 150/150 | 0/0 |
| B3 | 25% | utama legendary | 30 | 4 | 30 | 30 | 0 | 0 | 0 | 136/150 | 2705/2734 |
| B3 | 25% | utama duaTingkat | 30 | 30 | 30 | 30 | 0 | 2 | 0 | 225/382 | 1404/1406 |
| B3 | 25% | utama ganda | 30 | 30 | 30 | 30 | 0 | 1 | 0 | 379/608 | 1726/1731 |
| B3 | 25% | utama work | 30 | 0 | 30 | 0 | 0 | 30 | 0 | 600/600 | 0/0 |
| B3 | 25% | utama harian | 30 | 30 | 30 | 30 | 0 | 4 | 0 | 384/608 | 1722/1726 |
| B3 | 25% | utama jarang | 30 | 30 | 30 | 30 | 0 | 4 | 0 | 428/608 | 1722/1725 |
| B3 | 25% | utama timpang | 10 | 0 | 10 | 10 | 0 | 0 | 0 | 162/222 | 272/475 |
| B3 | 25% | utama kosong | 10 | 0 | 10 | 0 | 0 | 0 | 0 | 200/200 | 0/447 |
| B3 | 65% | utama campuran | 30 | 30 | 30 | 30 | 0 | 0 | 0 | 170/608 | 1718/1725 |
| B3 | 65% | utama baru | 30 | 30 | 30 | 30 | 0 | 2 | 0 | 150/150 | 0/0 |
| B3 | 65% | utama legendary | 30 | 20 | 30 | 30 | 0 | 0 | 1 | 66/150 | 2722/2748 |
| B3 | 65% | utama duaTingkat | 30 | 30 | 30 | 30 | 0 | 1 | 0 | 146/382 | 1402/1404 |
| B3 | 65% | utama ganda | 30 | 30 | 30 | 30 | 1 | 1 | 0 | 179/608 | 1720/1726 |
| B3 | 65% | utama work | 30 | 0 | 30 | 0 | 0 | 30 | 0 | 600/600 | 0/0 |
| B3 | 65% | utama harian | 30 | 30 | 30 | 30 | 0 | 0 | 0 | 170/608 | 1718/1725 |
| B3 | 65% | utama jarang | 30 | 24 | 30 | 30 | 0 | 4 | 0 | 235/608 | 1716/1718 |
| B3 | 65% | utama timpang | 10 | 0 | 10 | 10 | 0 | 0 | 0 | 136/222 | 286/479 |
| B3 | 65% | utama kosong | 10 | 0 | 10 | 0 | 0 | 0 | 0 | 200/200 | 0/447 |
| Jewelcraft | 25% | utama campuran | 30 | 30 | 30 | 30 | 0 | 3 | 0 | 330/487 | 1673/1673 |
| Jewelcraft | 25% | utama baru | 30 | 30 | 30 | 30 | 0 | 6 | 0 | 120/120 | 0/0 |
| Jewelcraft | 25% | utama legendary | 30 | 0 | 30 | 30 | 0 | 0 | 0 | 118/120 | 2772/2780 |
| Jewelcraft | 25% | utama duaTingkat | 30 | 30 | 30 | 30 | 0 | 1 | 0 | 201/317 | 1405/1405 |
| Jewelcraft | 25% | utama ganda | 30 | 30 | 30 | 30 | 0 | 0 | 0 | 335/487 | 1672/1672 |
| Jewelcraft | 25% | utama work | 30 | 0 | 30 | 0 | 0 | 30 | 0 | 480/480 | 0/0 |
| Jewelcraft | 25% | utama harian | 30 | 30 | 30 | 30 | 0 | 3 | 0 | 330/487 | 1673/1673 |
| Jewelcraft | 25% | utama jarang | 30 | 30 | 30 | 30 | 0 | 4 | 0 | 343/487 | 1662/1662 |
| Jewelcraft | 25% | utama timpang | 10 | 0 | 10 | 10 | 0 | 0 | 0 | 125/173 | 180/467 |
| Jewelcraft | 25% | utama kosong | 10 | 0 | 10 | 0 | 0 | 0 | 0 | 150/150 | 0/469 |
| Jewelcraft | 65% | utama campuran | 30 | 30 | 30 | 30 | 1 | 3 | 0 | 203/487 | 1635/1635 |
| Jewelcraft | 65% | utama baru | 30 | 30 | 30 | 30 | 0 | 6 | 0 | 120/120 | 0/0 |
| Jewelcraft | 65% | utama legendary | 30 | 18 | 30 | 30 | 0 | 0 | 0 | 68/120 | 2772/2780 |
| Jewelcraft | 65% | utama duaTingkat | 30 | 30 | 30 | 30 | 0 | 0 | 0 | 161/317 | 1405/1405 |
| Jewelcraft | 65% | utama ganda | 30 | 30 | 30 | 30 | 0 | 1 | 0 | 200/487 | 1646/1646 |
| Jewelcraft | 65% | utama work | 30 | 0 | 30 | 0 | 0 | 30 | 0 | 480/480 | 0/0 |
| Jewelcraft | 65% | utama harian | 30 | 30 | 30 | 30 | 1 | 3 | 0 | 203/487 | 1635/1635 |
| Jewelcraft | 65% | utama jarang | 30 | 23 | 30 | 30 | 0 | 6 | 0 | 229/487 | 1684/1684 |
| Jewelcraft | 65% | utama timpang | 10 | 0 | 10 | 10 | 0 | 0 | 0 | 124/173 | 180/467 |
| Jewelcraft | 65% | utama kosong | 10 | 0 | 10 | 0 | 0 | 0 | 0 | 150/150 | 0/469 |
| A | 25% | event campuran | 30 | 30 | 30 | 30 | 0 | 2 | 0 | 391/608 | 1710/1716 |
| A | 25% | event harian | 30 | 20 | 10 | 30 | 0 | 4 | 0 | 385/608 | 1715/1721 |
| A | 65% | event campuran | 30 | 30 | 30 | 30 | 0 | 4 | 0 | 182/608 | 1700/1702 |
| A | 65% | event harian | 30 | 20 | 10 | 30 | 0 | 3 | 0 | 178/608 | 1728/1729 |
| B3 | 25% | event campuran | 30 | 30 | 30 | 30 | 0 | 6 | 0 | 391/608 | 1717/1719 |
| B3 | 25% | event harian | 30 | 20 | 10 | 30 | 0 | 6 | 0 | 365/608 | 1713/1718 |
| B3 | 65% | event campuran | 30 | 30 | 30 | 30 | 1 | 1 | 0 | 178/608 | 1728/1731 |
| B3 | 65% | event harian | 30 | 20 | 10 | 30 | 0 | 2 | 0 | 173/608 | 1743/1745 |
| Jewelcraft | 25% | event campuran | 30 | 30 | 30 | 30 | 0 | 2 | 0 | 329/487 | 1672/1672 |
| Jewelcraft | 25% | event harian | 30 | 20 | 10 | 30 | 0 | 3 | 0 | 330/487 | 1657/1657 |
| Jewelcraft | 65% | event campuran | 30 | 30 | 30 | 30 | 0 | 3 | 0 | 206/487 | 1638/1638 |
| Jewelcraft | 65% | event harian | 30 | 20 | 10 | 30 | 1 | 2 | 0 | 201/487 | 1685/1685 |
| Jewelcraft | 25% | balik campuran | 20 | 18 | 20 | 20 | 0 | 0 | 0 | 201/288 | 561/564 |
| Jewelcraft | 65% | balik campuran | 20 | 19 | 20 | 20 | 0 | 1 | 0 | 132/288 | 558/561 |

## 4. Kegiatan pada B3

Latihan menambah 12 EXP sebelum Legendary saat memakai alat L3 untuk work. Pameran memberi sketsa, 30 poin untuk bahan L3 dan 24 poin tambahan dengan alat L3. Alat aus. Pemain memperkirakan sisa pemakaian dan biaya perbaikan sebelum membeli. Poin tidak dapat diuangkan dan EXP tambahan tidak langsung mengubah tingkat dalam model. Tanpa kegiatan, pembelian alat L3 spekulatif tetap nonaktif seperti A. Kedua minat memberi hasil identik dalam kondisi ini. Setiap baris memuat 30 pasar. Alat mencakup produk Blacksmith dan Builder.

| Minat | Kegiatan | Alat L3 dibeli | Bahan L3 dipakai | Laku Builder | Gagal Builder | Gagal total | Selisih |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 25% | keduanya | 832 | 7524 | 48,4% | 55/121 | 384/608 | 2,21 |
| 25% | latihan | 611 | 0 | 47,3% | 50/121 | 412/608 | 2,18 |
| 25% | pameran | 615 | 8465 | 47,9% | 55/121 | 388/608 | 2,21 |
| 25% | tanpa | 0 | 0 | 45,6% | 81/121 | 450/608 | 1,98 |
| 65% | keduanya | 2363 | 21049 | 52,7% | 24/121 | 170/608 | 2,70 |
| 65% | latihan | 1507 | 0 | 49,6% | 43/121 | 393/608 | 2,64 |
| 65% | pameran | 1674 | 21566 | 51,0% | 32/121 | 202/608 | 2,53 |
| 65% | tanpa | 0 | 0 | 45,6% | 81/121 | 450/608 | 1,98 |

Asumsi minat bersama dan nilai pribadi dari TASK-025 paling menentukan. Perkiraan sisa pemakaian bergantung pada jangka lima minggu. Kehadiran, keseimbangan akun, harga dan pilihan bahan sintetis. Sampel kecil lebih mudah kehilangan kelompok. Jangan menafsirkan perbedaan ini sebagai prediksi perilaku nyata. Pertanyaan lama mengenai stok GAME-062, pemakaian saat ujian GAME-686/690/694, biaya GAME-970/379, OQ-022 dan OQ-030 tetap terbuka.

## Lampiran penalaan

Urutan penalti dari kecil ke besar. Tidak ada hasil validasi dalam tabel ini.

| Uji | Langkah bonus | Umur awal | Energi | Hasil | Laku Builder | Lolos jual | Struktur | Gagal | Sehat | Penalti |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| B3 | 0 | 3 | 2 | 1 | 49,3% | 0 | 47,9% | 278/602 | 0 | 0,203391 |
| B6 | 2 | 4 | 2 | 1 | 45,0% | 0 | 43,4% | 287/602 | 0 | 0,204684 |
| A | 0 | 4 | 2 | 1 | 44,9% | 0 | 43,3% | 287/602 | 0 | 0,204686 |
| B5 | 1 | 4 | 2 | 1 | 45,0% | 0 | 43,5% | 283/602 | 0 | 0,204844 |
| B31 | 4 | 3 | 2 | 1 | 49,7% | 0 | 48,3% | 278/602 | 0 | 0,206246 |
| B7 | 3 | 4 | 2 | 1 | 44,9% | 0 | 43,3% | 286/602 | 0 | 0,206422 |
| B35 | 6 | 3 | 2 | 1 | 49,7% | 0 | 48,2% | 279/602 | 0 | 0,206645 |
| B19 | 1 | 3 | 2 | 1 | 49,5% | 0 | 48,1% | 282/602 | 0 | 0,207324 |
| B23 | 2 | 3 | 2 | 1 | 49,7% | 0 | 48,3% | 280/602 | 0 | 0,207599 |
| B9 | 6 | 4 | 2 | 1 | 45,1% | 0 | 43,5% | 282/602 | 0 | 0,208215 |
| B10 | 9 | 4 | 2 | 1 | 45,1% | 0 | 43,5% | 281/602 | 0 | 0,208460 |
| B8 | 4 | 4 | 2 | 1 | 44,9% | 0 | 43,3% | 281/602 | 0 | 0,209186 |
| B11 | 12 | 4 | 2 | 1 | 45,0% | 0 | 43,5% | 281/602 | 0 | 0,209252 |
| B43 | 12 | 3 | 2 | 1 | 50,2% | 1 | 48,7% | 288/602 | 0 | 0,209874 |
| B27 | 3 | 3 | 2 | 1 | 49,6% | 0 | 48,1% | 277/602 | 0 | 0,210467 |
| B39 | 9 | 3 | 2 | 1 | 50,2% | 1 | 48,8% | 286/602 | 0 | 0,210877 |
| B15 | 0 | 2 | 2 | 2 | 35,8% | 0 | 34,9% | 292/602 | 0 | 0,216737 |
| B70 | 6 | 2 | 2 | 2 | 36,3% | 0 | 35,3% | 280/602 | 0 | 0,216797 |
| B55 | 2 | 2 | 2 | 2 | 36,3% | 0 | 35,3% | 288/602 | 0 | 0,217452 |
| B65 | 4 | 2 | 2 | 2 | 36,2% | 0 | 35,2% | 293/602 | 0 | 0,217497 |
| B80 | 12 | 2 | 2 | 2 | 36,3% | 0 | 35,3% | 297/602 | 0 | 0,217863 |
| B75 | 9 | 2 | 2 | 2 | 36,3% | 0 | 35,3% | 296/602 | 0 | 0,218287 |
| B50 | 1 | 2 | 2 | 2 | 35,8% | 0 | 34,8% | 294/602 | 0 | 0,219003 |
| B60 | 3 | 2 | 2 | 2 | 36,2% | 0 | 35,2% | 288/602 | 0 | 0,219729 |
| B68 | 6 | 3 | 2 | 2 | 30,5% | 0 | 29,5% | 295/602 | 0 | 0,223875 |
| B78 | 12 | 3 | 2 | 2 | 30,5% | 0 | 29,5% | 296/602 | 0 | 0,223947 |
| B73 | 9 | 3 | 2 | 2 | 30,5% | 0 | 29,5% | 296/602 | 0 | 0,223994 |
| B58 | 3 | 3 | 2 | 2 | 30,5% | 0 | 29,5% | 296/602 | 0 | 0,224382 |
| B63 | 4 | 3 | 2 | 2 | 30,5% | 0 | 29,5% | 297/602 | 0 | 0,224604 |
| B53 | 2 | 3 | 2 | 2 | 30,5% | 0 | 29,5% | 298/602 | 0 | 0,224821 |
| B48 | 1 | 3 | 2 | 2 | 30,5% | 0 | 29,5% | 299/602 | 0 | 0,225038 |
| B32 | 4 | 2 | 2 | 1 | 58,7% | 14 | 57,7% | 284/602 | 0 | 0,225471 |
| B20 | 1 | 2 | 2 | 1 | 58,7% | 14 | 57,8% | 292/602 | 0 | 0,228126 |
| B13 | 0 | 3 | 2 | 2 | 30,4% | 0 | 29,3% | 301/602 | 0 | 0,228235 |
| B28 | 3 | 2 | 2 | 1 | 58,9% | 15 | 58,0% | 290/602 | 0 | 0,228536 |
| B40 | 9 | 2 | 2 | 1 | 59,1% | 15 | 58,0% | 286/602 | 0 | 0,229195 |
| B24 | 2 | 2 | 2 | 1 | 59,0% | 15 | 58,0% | 299/602 | 0 | 0,230435 |
| B44 | 12 | 2 | 2 | 1 | 59,1% | 14 | 58,1% | 294/602 | 0 | 0,230526 |
| B36 | 6 | 2 | 2 | 1 | 59,0% | 14 | 58,0% | 295/602 | 0 | 0,230827 |
| B4 | 0 | 2 | 2 | 1 | 58,1% | 13 | 57,2% | 301/602 | 0 | 0,231026 |
| B41 | 12 | 4 | 2 | 2 | 27,3% | 0 | 26,0% | 290/602 | 0 | 0,234315 |
| B25 | 3 | 4 | 2 | 2 | 27,2% | 0 | 25,9% | 292/602 | 0 | 0,234574 |
| B29 | 4 | 4 | 2 | 2 | 27,2% | 0 | 26,0% | 292/602 | 0 | 0,234590 |
| B37 | 9 | 4 | 2 | 2 | 27,3% | 0 | 26,0% | 290/602 | 0 | 0,234591 |
| B1 | 0 | 4 | 2 | 2 | 27,1% | 0 | 25,9% | 292/602 | 0 | 0,234988 |
| B17 | 1 | 4 | 2 | 2 | 27,1% | 0 | 25,9% | 293/602 | 0 | 0,235088 |
| B21 | 2 | 4 | 2 | 2 | 27,2% | 0 | 25,9% | 293/602 | 0 | 0,235117 |
| B33 | 6 | 4 | 2 | 2 | 27,3% | 0 | 26,0% | 293/602 | 0 | 0,235143 |
| B71 | 6 | 2 | 1 | 1 | 47,9% | 0 | 46,8% | 274/602 | 0 | 0,235445 |
| B76 | 9 | 2 | 1 | 1 | 47,7% | 0 | 46,7% | 278/602 | 0 | 0,237685 |
| B81 | 12 | 2 | 1 | 1 | 47,8% | 0 | 46,7% | 271/602 | 0 | 0,239113 |
| B66 | 4 | 2 | 1 | 1 | 47,7% | 0 | 46,6% | 278/602 | 0 | 0,240106 |
| B16 | 0 | 2 | 1 | 1 | 47,5% | 0 | 46,4% | 291/602 | 0 | 0,241611 |
| B61 | 3 | 2 | 1 | 1 | 47,7% | 0 | 46,6% | 288/602 | 0 | 0,243030 |
| B56 | 2 | 2 | 1 | 1 | 47,7% | 0 | 46,6% | 281/602 | 0 | 0,243249 |
| B49 | 1 | 3 | 1 | 1 | 43,4% | 0 | 42,1% | 286/602 | 0 | 0,246266 |
| B51 | 1 | 2 | 1 | 1 | 47,6% | 0 | 46,5% | 290/602 | 0 | 0,246405 |
| B42 | 12 | 4 | 1 | 1 | 40,8% | 0 | 39,5% | 268/602 | 0 | 0,247560 |
| B38 | 9 | 4 | 1 | 1 | 40,8% | 0 | 39,5% | 268/602 | 0 | 0,247679 |
| B14 | 0 | 3 | 1 | 1 | 43,4% | 0 | 42,1% | 290/602 | 0 | 0,247692 |
| B34 | 6 | 4 | 1 | 1 | 40,7% | 0 | 39,5% | 268/602 | 0 | 0,247805 |
| B64 | 4 | 3 | 1 | 1 | 43,7% | 0 | 42,4% | 293/602 | 0 | 0,248462 |
| B54 | 2 | 3 | 1 | 1 | 43,4% | 0 | 42,1% | 294/602 | 0 | 0,249257 |
| B69 | 6 | 3 | 1 | 1 | 43,6% | 0 | 42,3% | 295/602 | 0 | 0,249442 |
| B22 | 2 | 4 | 1 | 1 | 40,6% | 0 | 39,4% | 270/602 | 0 | 0,249602 |
| B30 | 4 | 4 | 1 | 1 | 40,6% | 0 | 39,4% | 270/602 | 0 | 0,249674 |
| B26 | 3 | 4 | 1 | 1 | 40,6% | 0 | 39,4% | 271/602 | 0 | 0,249892 |
| B59 | 3 | 3 | 1 | 1 | 43,5% | 0 | 42,2% | 300/602 | 0 | 0,250047 |
| B2 | 0 | 4 | 1 | 1 | 40,7% | 0 | 39,4% | 275/602 | 0 | 0,250976 |
| B79 | 12 | 3 | 1 | 1 | 43,5% | 0 | 42,2% | 290/602 | 0 | 0,251216 |
| B74 | 9 | 3 | 1 | 1 | 43,5% | 0 | 42,2% | 291/602 | 0 | 0,251363 |
| B18 | 1 | 4 | 1 | 1 | 40,5% | 0 | 39,3% | 280/602 | 0 | 0,252806 |
| B46 | 0 | 2 | 1 | 2 | 32,8% | 0 | 31,7% | 287/602 | 0 | 0,258063 |
| B89 | 4 | 2 | 1 | 2 | 32,7% | 0 | 31,8% | 287/602 | 0 | 0,258923 |
| B95 | 12 | 2 | 1 | 2 | 32,8% | 0 | 31,8% | 291/602 | 0 | 0,259332 |
| B87 | 3 | 2 | 1 | 2 | 32,8% | 0 | 31,9% | 290/602 | 0 | 0,259349 |
| B93 | 9 | 2 | 1 | 2 | 32,8% | 0 | 31,8% | 291/602 | 0 | 0,259418 |
| B91 | 6 | 2 | 1 | 2 | 32,7% | 0 | 31,8% | 287/602 | 0 | 0,259853 |
| B83 | 1 | 2 | 1 | 2 | 32,8% | 0 | 31,8% | 297/602 | 0 | 0,260892 |
| B85 | 2 | 2 | 1 | 2 | 32,7% | 0 | 31,7% | 296/602 | 0 | 0,261043 |
| B84 | 2 | 3 | 1 | 2 | 29,0% | 0 | 27,9% | 287/602 | 0 | 0,266533 |
| B94 | 12 | 3 | 1 | 2 | 29,1% | 0 | 27,9% | 288/602 | 0 | 0,266612 |
| B90 | 6 | 3 | 1 | 2 | 29,0% | 0 | 27,9% | 288/602 | 0 | 0,266636 |
| B92 | 9 | 3 | 1 | 2 | 29,0% | 0 | 27,9% | 288/602 | 0 | 0,266642 |
| B88 | 4 | 3 | 1 | 2 | 29,0% | 0 | 27,9% | 288/602 | 0 | 0,266658 |
| B86 | 3 | 3 | 1 | 2 | 29,0% | 0 | 27,9% | 288/602 | 0 | 0,266717 |
| B82 | 1 | 3 | 1 | 2 | 29,0% | 0 | 27,9% | 287/602 | 0 | 0,267237 |
| B45 | 0 | 3 | 1 | 2 | 29,0% | 0 | 27,9% | 286/602 | 0 | 0,267358 |
| B12 | 0 | 4 | 1 | 2 | 26,5% | 0 | 25,4% | 301/602 | 0 | 0,271983 |
| B62 | 4 | 4 | 1 | 2 | 26,6% | 0 | 25,5% | 302/602 | 0 | 0,273049 |
| B77 | 12 | 4 | 1 | 2 | 26,6% | 0 | 25,5% | 302/602 | 0 | 0,273064 |
| B57 | 3 | 4 | 1 | 2 | 26,6% | 0 | 25,5% | 303/602 | 0 | 0,273261 |
| B72 | 9 | 4 | 1 | 2 | 26,6% | 0 | 25,5% | 303/602 | 0 | 0,273312 |
| B67 | 6 | 4 | 1 | 2 | 26,6% | 0 | 25,5% | 303/602 | 0 | 0,273332 |
| B47 | 1 | 4 | 1 | 2 | 26,6% | 0 | 25,5% | 303/602 | 0 | 0,273402 |
| B52 | 2 | 4 | 1 | 2 | 26,6% | 0 | 25,5% | 303/602 | 0 | 0,273418 |
