# TASK-025. Pemakaian rutin alat L3

Eksplorasi Phase 2. Semua rancangan di bawah berstatus **USULAN ATURAN**. Claude menyusun brief. Codex menjalankan simulasi lokal. Acuan angka dan batas ada di [parameter](parameter.json), [D](../permintaan/beku.json), [asumsi lama](../permintaan/LOG-PUTARAN.md) dan [ambang asli](../parameter.json).

## 1. Tiga cara memakai alat

Pemain melanjutkan pekerjaan dalam 2–3 sesi hari kerja, masing-masing 5–8 menit dengan 3–5 aksi bermakna (OS-LOOP-001, Session Model). Misalnya, beli alat, jalankan pekerjaan, lalu pakai hasilnya atau sumbangkan bahan. Pemain boleh menyiapkan belanja pada sesi sebelumnya. Tiap usulan menempel pada satu pekerjaan yang sudah berhasil. Pilihan dasar tetap tersedia saat stok kosong. Jatah dan jeda pekerjaan tetap sama (GAME-251, GAME-361–380). Tidak ada kewajiban hadir bersama, hadiah uang baru, barang yang bisa dijual kembali dari bonus, atau jalan pintas menuju lisensi. Penjual menerima uang pembeli setelah potongan. Perbaikan mandiri mengeluarkan uang dan jasa menghabiskan bahan. Ini mendukung pilar bantuan antarpemain, kebutuhan setiap profesi, pekerjaan antarsesi dan koleksi setelah level maksimum.

| Kegiatan | Manfaat dibanding ikut tanpa alat | Celah dan pencegahan yang diusulkan |
|---|---|---|
| Latihan saat `work` | Upah dan EXP biasa tetap. Sebelum Legendary, alat L3 memberi tambahan EXP profesi. GAME-223–225, GAME-443, GAME-448–452. | Spam upah atau pindah profesi untuk mengulang bonus. Kaitkan bonus dengan satu pekerjaan sukses dan profesi saat itu, patuhi energi bersama, tahan EXP di gerbang, tetap wajib ujian. Uji dominasi atas quest sebelum persetujuan. |
| Album harian | Saat target graf harian tercapai, peluang mendapatkan motif pribadi mulai 20%. Alat menaikkan peluang. Motif boleh berulang dan tidak punya nilai jual. GAME-684, GAME-696, GAME-705, GAME-724. | Mengundi ulang dari web dan Discord. Tetapkan undian sekali per akun dan hari WIB pada pekerjaan pemicu, catat hak bersama klaim pertama. Alat aus sekalipun undian gagal. |
| Pameran | Tiap pekerjaan graf biasa memberi satu poin sketsa pribadi. Pemain boleh menyerahkan satu bahan L3 yang diminta untuk menambah poin. Alat menambah detail hanya saat bahan diserahkan. Poin sebatas catatan koleksi selama musim. Hitungan dan hadiah event lama tetap. GAME-763–764, GAME-769–772, GAME-728. | Mengganti cabang permintaan sampai murah, mendaur ulang stok sendiri atau mengklaim per unit hasil. Tetapkan satu cabang per pekerjaan, cek asal, habiskan unit sekali bersama pencatatan poin dan aus. Abaikan jumlah hasil massal. |

Gunakan jalur biasa GAME-161–163, GAME-183, GAME-241–246. Builder dalam usulan ini dapat memakai alat presisi atau industri untuk kegiatan sampingan saja. Alat tambahan tidak menggantikan masukan resep, pasokan ujian atau boss (GAME-208, GAME-686, GAME-933–943). Pertahankan pembuat asal, kondisi dan kuota perbaikan (GAME-164–182, GAME-221). Untuk aksi serentak, cek saldo bebas, stok dan pemakaian terakhir sekali bersama efeknya (GAME-173, GAME-252, GAME-372–375, GAME-841–844). Jika tambahan tidak tersedia, jalur biasa tetap jalan. Larangan hasil sendiri berlaku per akun. Kolusi lintas akun tetap risiko OQ-030. Pencegahan ini rancangan, simulasi tidak menguji konkurensi.

## 2. Rencana sebelum validasi

Pasar campuran seimbang 10, 50 dan 100 pemain memakai lima benih TASK-021 yang sama. Kontrol D menjalankan aturan lama. D0 memakai angka D tetapi menunda pembelian alat L3 sampai ada manfaat rutin terukur. D0 dan semua usulan meniadakan pesanan spekulatif serta pembelian langsung lain untuk alat L3. Alat yang sudah dibeli bisa dipakai pada kegiatan lama. Ini membatasi pilihan termasuk penggabungan, sehingga bandingkan dengan kedua kontrol.

Penalaan menguji bonus tunggal, kemudian pasangan latihan dan pameran karena pemicunya berbeda dan hanya pameran menyerap bahan. Nilai bahan pasangan mengikuti pameran tunggal. Album dan pameran berbagi pekerjaan graf sehingga tidak ditumpuk. Urutkan menurut kasus sehat lalu penalti terkecil TASK-022. Pilih yang menghasilkan pembelian, ambil dua terbaik dari empat pemenang. Minat, umur, upah, potongan, batas hadiah dan ambang dinilai terpisah, tanpa memilih ulang. Sepuluh benih validasi sudah disisihkan.


Putaran awal 4.425 kasus, dua kali per kasus. Gabungan 16 EXP, 30 poin bahan dan 16 poin alat mencapai penalti 0,2017 di batas pencarian. Sebelum validasi, perluas sampai 32 EXP, 60 poin bahan dan 32 poin alat. Arsip penalaan akhir mencakup kisi awal. Dari 6.405 kasus, bekukan gabungan 12 EXP, 30 poin bahan dan 24 poin alat (0,1994), serta pameran 30 dan 12 poin (0,2023). Kedua pilihan tetap memakai angka ekonomi D. Tidak ada perubahan berdasarkan hasil validasi.

## 3. Cara membaca pilihan pemain

Harga dinyatakan dalam satuan uang permainan. Angka kesediaan membayar di [parameter](parameter.json) hanya untuk memperkirakan pilihan. Pemain tidak dapat menukar hadiah dengan uang. Tiap akun lama yang tidak dibatasi pada upah memiliki peluang minat 65,0%. Bobot nilai pribadi seragam antara 0,5–1,5 dan tetap untuk semua kegiatan akun itu. Efeknya berkorelasi. Pemain baru dan akun yang hanya mengambil upah tidak berbelanja untuk kegiatan ini. Undian minat, motif dan cabang terpisah dari acak D. Benih sama tidak menjamin urutan tindakan yang sama setelah keputusan berubah.

- Latihan bernilai 1 per EXP tambahan. Album bernilai 20 per motif dikali kenaikan peluang. Pameran bernilai 1 per poin. Kalikan dengan bobot pribadi. Pameran memilih satu dari enam cabang bahan acak. Pemain menilai poin bahan dikurangi harga, lalu menambah nilai detail. Jika menyerahkan bahan saja merugikan, kurangi nilai tambah alat sebesar kerugian itu. Pemberian bahan tanpa alat tetap terjadi bila sepadan. Semua bonus terpisah dari resep dan hadiah lama.
- Perkiraan pemakaian mencakup aksi kini ditambah sisa hari dikali rata-rata kesempatan per hari sejak awal, bulatkan ke bawah, paling banyak umur nominal. Pameran hanya menambah kesempatan bila bahan tersedia, terjangkau dan gabungannya bernilai positif. Dalam gabungan, pemain memperkirakan kesempatan mendatang senilai aksi sekarang. Ini dapat melebihkan manfaat bila latihan dan pameran berbeda nilainya.
- Pemain membeli unit termurah buatan pihak lain bila nilai tambahan per aksi dikali perkiraan pemakaian menutup harga serta seluruh perbaikan sampai pemakaian itu. Saldo setelah transaksi minimal 70. Saat alat habis daya, hitung lagi manfaat tambahan selama bagian umur yang bisa dipulihkan. Jasa untuk kegiatan rutin memakai bahan dasar. Alat tak tersedia atau keputusan tidak layak berarti kegiatan tetap berjalan tanpa alat. Tidak ada target frekuensi di skrip.
- Contoh harga acuan D untuk satu siklus penuh, sebelum premi kelangkaan. Blacksmith 34 + 16 untuk perbaikan, sehingga perlu nilai 6,25 per pemakaian. Builder 40 + 22 untuk perbaikan, sehingga perlu nilai 7,75 per pemakaian. Harga pasar aktual bisa berbeda. Buku per alat dalam arsip merekam harga, perkiraan saat membeli, biaya perawatan rutin dan manfaat tambahan yang diperoleh sampai hari 35. Untuk album hanya motif akibat kenaikan peluang yang dihitung. Penghitungan ini mengabaikan nilai sisa serta biaya dan manfaat pemakaian lain. Jumlah pulih tidak berarti pemain menerima uang kembali.
- Penjualan aktual mengukur GAME-062. Pengeluaran rekreasi memengaruhi kas profesi GAME-231, sedangkan laba resep memakai biaya alat per siklus. Perbandingan itu peka terhadap barang yang belum terjual. Model tidak menjalankan progresi EXP penuh, waktu per detik, pergantian profesi, party, pengujian akun ganda terkoordinasi atau penilaian koleksi oleh manusia. Pengamatan mewarisi penyederhanaan TASK-024 termasuk stok awal kosong, harga berdasarkan biaya dan target produksi. Uji umur mengubah seluruh alat baru serta harga acuannya.

## 4. Penalaan dan pembekuan

Benih 17, 43, 89, 131, 211. 0/6405 kasus sehat. Pakai menghitung semua penggunaan alat L3 per pemain per minggu di pasar 50 pemain. L3 menunjukkan laku/produksi seluruh L3 di pasar yang sama. Angka lain mencakup ketiga ukuran. Gagal menghitung kelompok tingkat dan profesi yang tidak mengalahkan upah, termasuk tanpa sampel. Penalti lebih kecil lebih baik. Ia merata-ratakan pelanggaran uang, hadiah, pangsa pasar, bagian syarat barang yang gagal, bagian selisih kas di atas toleransi dan bagian kelompok gagal. Lolos tetap memerlukan semua syarat di semua pasar seimbang.

| Pilihan | Bonus | Pakai | L3 | Barang | Setara | Gagal | Penalti |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| D | tanpa tambahan | 0,029 | 49/164 | 0 | 2 | 233 | 0,2307 |
| D0 | tanpa tambahan | 0,000 | 0/98 | 0 | 0 | 246 | 0,2500 |
| Latihan | +8 EXP | 1,006 | 179/313 | 0 | 0 | 236 | 0,2492 |
| Album | +40 pp | 0,692 | 135/253 | 0 | 2 | 239 | 0,2441 |
| Pameran | 30 + 12 poin | 1,278 | 3275/3403 | 0 | 1 | 148 | 0,2023 |
| Gabungan | +12 EXP, 30 + 24 poin | 2,182 | 3394/3568 | 7 | 1 | 146 | 0,1994 |

### Manfaat dan pembelian

Pameran menuliskan poin bahan + poin detail. pp berarti poin persentase. Beli dan pulih menghitung semua ukuran selama lima minggu. Kenaikan manfaat minimum dalam kisi berarti ada yang membeli, bukan semua akun berminat. Penalaan mencakup 150 pasangan pameran dan 196 gabungan. Tabel menahan poin bahan di 30. Semua baris lain ada di [ringkasan penalaan](penalaan.json).

| Kegiatan | Bonus | Beli | Pulih/beli | Pakai | Gagal | Penalti |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| latihan | +0 EXP | 0 | 0/0 | 0,000 | 246 | 0,2500 |
| latihan | +1 EXP | 0 | 0/0 | 0,000 | 246 | 0,2500 |
| latihan | +2 EXP | 0 | 0/0 | 0,000 | 246 | 0,2500 |
| latihan | +3 EXP | 0 | 0/0 | 0,000 | 246 | 0,2500 |
| latihan | +4 EXP | 0 | 0/0 | 0,000 | 246 | 0,2500 |
| latihan | +5 EXP | 162 | 141/162 | 0,205 | 241 | 0,2653 |
| latihan | +6 EXP | 341 | 286/341 | 0,433 | 240 | 0,2624 |
| latihan | +7 EXP | 469 | 424/469 | 0,773 | 237 | 0,2609 |
| latihan | +8 EXP | 620 | 566/620 | 1,006 | 236 | 0,2492 |
| latihan | +10 EXP | 781 | 730/781 | 1,314 | 235 | 0,2608 |
| latihan | +12 EXP | 860 | 819/860 | 1,372 | 237 | 0,2611 |
| latihan | +16 EXP | 994 | 961/994 | 1,621 | 236 | 0,2627 |
| latihan | +20 EXP | 1012 | 990/1012 | 1,641 | 237 | 0,2632 |
| latihan | +24 EXP | 1018 | 1002/1018 | 1,648 | 235 | 0,2628 |
| latihan | +32 EXP | 1042 | 1032/1042 | 1,647 | 233 | 0,2625 |
| album | +0 pp | 0 | 0/0 | 0,000 | 246 | 0,2500 |
| album | +5 pp | 0 | 0/0 | 0,000 | 246 | 0,2500 |
| album | +10 pp | 0 | 0/0 | 0,000 | 246 | 0,2500 |
| album | +15 pp | 0 | 0/0 | 0,000 | 246 | 0,2500 |
| album | +20 pp | 0 | 0/0 | 0,000 | 246 | 0,2500 |
| album | +25 pp | 118 | 57/118 | 0,110 | 242 | 0,2545 |
| album | +30 pp | 253 | 123/253 | 0,351 | 242 | 0,2467 |
| album | +40 pp | 455 | 285/455 | 0,692 | 239 | 0,2441 |
| album | +50 pp | 618 | 445/618 | 0,882 | 239 | 0,2532 |
| album | +60 pp | 691 | 539/691 | 1,038 | 240 | 0,2530 |
| album | +70 pp | 740 | 635/740 | 1,085 | 244 | 0,2593 |
| album | +80 pp | 755 | 701/755 | 1,101 | 240 | 0,2485 |
| pameran | 30 + 0 poin | 0 | 0/0 | 0,000 | 164 | 0,2329 |
| pameran | 30 + 1 poin | 0 | 0/0 | 0,000 | 164 | 0,2329 |
| pameran | 30 + 2 poin | 0 | 0/0 | 0,000 | 164 | 0,2329 |
| pameran | 30 + 3 poin | 0 | 0/0 | 0,000 | 164 | 0,2329 |
| pameran | 30 + 4 poin | 0 | 0/0 | 0,000 | 164 | 0,2329 |
| pameran | 30 + 5 poin | 120 | 91/120 | 0,128 | 158 | 0,2300 |
| pameran | 30 + 6 poin | 303 | 259/303 | 0,384 | 158 | 0,2307 |
| pameran | 30 + 7 poin | 395 | 345/395 | 0,608 | 160 | 0,2295 |
| pameran | 30 + 8 poin | 565 | 497/565 | 0,875 | 158 | 0,2239 |
| pameran | 30 + 10 poin | 738 | 684/738 | 1,154 | 156 | 0,2098 |
| pameran | 30 + 12 poin | 824 | 769/824 | 1,278 | 148 | 0,2023 |
| pameran | 30 + 16 poin | 908 | 888/908 | 1,548 | 149 | 0,2047 |
| pameran | 30 + 20 poin | 932 | 912/932 | 1,482 | 148 | 0,2097 |
| pameran | 30 + 24 poin | 972 | 951/972 | 1,527 | 141 | 0,2062 |
| pameran | 30 + 32 poin | 991 | 984/991 | 1,538 | 137 | 0,2042 |

Pisahkan pengaruh konsumsi bahan dari alat. Dengan bahan saja, kelompok gagal berubah dari 246 menjadi 164. Menambah alat dan latihan ikut mengubah pembagian energi dan belanja. Jangan mengatribusikan seluruh kenaikan penjualan pada alat.

| Kondisi | Bahan diserahkan | Alat dibeli | Pakai | Barang | Gagal |
| --- | ---: | ---: | ---: | ---: | ---: |
| D0 | 0 | 0 | 0,000 | 0 | 246 |
| Bahan saja | 11498 | 0 | 0,000 | 0 | 164 |
| Bahan + 12 | 10333 | 824 | 1,278 | 0 | 148 |
| Bahan + 24 | 10595 | 972 | 1,527 | 1 | 141 |
| Gabungan | 10187 | 1361 | 2,182 | 7 | 146 |

### Kepekaan perilaku dan umur

Ubah satu faktor dari pilihan beku. Pakai dan beli untuk pasar 50 pemain. Barang dan setara menghitung pasar yang memenuhi syarat dari 15. Umur termasuk perbaikan. Pada umur lebih panjang, pembelian juga bisa bertambah karena biaya setiap pemakaian berkurang.

#### Gabungan

Minat pemain

| Nilai | Pakai | Beli | Barang | Setara | Gagal | Penalti |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0% | 0,000 | 0 | 0 | 0 | 246 | 0,2500 |
| 25% | 0,918 | 158 | 0 | 1 | 224 | 0,2426 |
| 45% | 1,922 | 332 | 1 | 1 | 194 | 0,2403 |
| 65% | 2,182 | 380 | 7 | 1 | 146 | 0,1994 |
| 85% | 2,595 | 463 | 8 | 0 | 122 | 0,1944 |
| 100% | 2,646 | 465 | 7 | 1 | 129 | 0,1976 |

Umur alat

| Nilai | Pakai | Beli | Barang | Setara | Gagal | Penalti |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 6 | 1,433 | 335 | 10 | 0 | 151 | 0,2234 |
| 8 | 2,182 | 380 | 7 | 1 | 146 | 0,1994 |
| 10 | 3,061 | 429 | 0 | 1 | 149 | 0,2128 |
| 14 | 3,629 | 370 | 0 | 0 | 140 | 0,2237 |

#### Pameran

Minat pemain

| Nilai | Pakai | Beli | Barang | Setara | Gagal | Penalti |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0% | 0,000 | 0 | 0 | 0 | 246 | 0,2500 |
| 25% | 0,619 | 114 | 0 | 0 | 230 | 0,2599 |
| 45% | 1,045 | 193 | 0 | 0 | 192 | 0,2327 |
| 65% | 1,278 | 233 | 0 | 1 | 148 | 0,2023 |
| 85% | 1,274 | 235 | 0 | 1 | 149 | 0,2077 |
| 100% | 1,233 | 239 | 0 | 2 | 147 | 0,1847 |

Umur alat

| Nilai | Pakai | Beli | Barang | Setara | Gagal | Penalti |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 6 | 0,653 | 156 | 10 | 0 | 157 | 0,2296 |
| 8 | 1,278 | 233 | 0 | 1 | 148 | 0,2023 |
| 10 | 1,832 | 268 | 0 | 0 | 156 | 0,2288 |
| 14 | 2,222 | 249 | 0 | 0 | 157 | 0,2519 |

### Kepekaan angka ekonomi

Hanya kolom terakhir memenuhi uang dan anggaran event di seluruh 15 pasar saat satu angka berubah. Tidak ada rentang aman untuk enam syarat. Hadiah nol berarti tidak ada permintaan berbayar.

| Pilihan | Faktor | Jumlah nilai | Memenuhi dua syarat |
| --- | ---: | ---: | ---: |
| Gabungan | upah | 8 | 1/2/3/4/5, 2/3/4/5/6, 1/2/3/4/6, 1/2/4/5/6, 1/3/4/5/6, 1/2/3/5/6 |
| Gabungan | biaya | 5 | 1 |
| Gabungan | batas | 8 | 30, 60, 0 |
| Pameran | upah | 8 | 1/2/3/4/5, 2/3/4/5/6, 1/2/3/4/6, 1/2/4/5/6, 1/3/4/5/6, 1/2/3/5/6 |
| Pameran | biaya | 5 | 1 |
| Pameran | batas | 8 | 30, 60, 0 |

## 5. Validasi sesudah pembekuan

Benih 41011, 42013, 43019, 44021, 45007, 46021, 47017, 48017, 49003, 50021 belum digunakan di TASK-021–024 atau penalaan ini. 0/1280 kasus sehat termasuk kontrol dan pengulangan kondisi. Jumlah kasus tidak menunjukkan jumlah sampel independen. Semua kandidat memakai lima profesi dan syarat boss D. Skor gabungan 0,2015 dibanding D 0,2228. Di pasar 10 pemain penalti gabungan 0,3031 lebih buruk daripada D 0,2720. Setiap baris di bawah memuat sepuluh percobaan. Boss berarti terlaksana/direncanakan.

| Model | Pemain | Uang | Event | Pasar | Barang | Setara | Insentif | Gagal | L3 | Pakai | Boss | Penalti |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| D | 10 | 10 | 10 | 10 | 0 | 0 | 0 | 98/106 | 37/196 | 0,052 | 92/92 | 0,2720 |
| D | 50 | 10 | 10 | 10 | 0 | 1 | 0 | 194/250 | 70/299 | 0,024 | 546/546 | 0,2060 |
| D | 100 | 10 | 10 | 10 | 0 | 3 | 0 | 192/250 | 143/446 | 0,020 | 1085/1085 | 0,1903 |
| D0 | 10 | 10 | 10 | 10 | 0 | 1 | 0 | 97/106 | 0/160 | 0,000 | 92/92 | 0,2750 |
| D0 | 50 | 10 | 10 | 10 | 0 | 1 | 0 | 197/250 | 0/219 | 0,000 | 552/552 | 0,2242 |
| D0 | 100 | 10 | 10 | 10 | 0 | 0 | 0 | 191/250 | 0/253 | 0,000 | 1087/1088 | 0,2271 |
| Gabungan | 10 | 10 | 10 | 10 | 0 | 0 | 0 | 83/106 | 582/661 | 0,932 | 92/92 | 0,3031 |
| Gabungan | 50 | 10 | 10 | 10 | 4 | 1 | 0 | 102/250 | 6862/7050 | 2,324 | 540/544 | 0,1603 |
| Gabungan | 100 | 10 | 10 | 10 | 6 | 0 | 0 | 96/250 | 15770/16229 | 2,538 | 1070/1072 | 0,1411 |
| Pameran | 10 | 10 | 10 | 10 | 0 | 0 | 0 | 84/106 | 582/667 | 0,306 | 92/92 | 0,3021 |
| Pameran | 50 | 10 | 10 | 10 | 0 | 0 | 0 | 112/250 | 6938/7158 | 1,328 | 547/547 | 0,1834 |
| Pameran | 100 | 10 | 10 | 10 | 0 | 1 | 0 | 103/250 | 15409/15840 | 1,608 | 1039/1042 | 0,1543 |

Pada gabungan, pasar sedang mencatat 5772 pemakaian rutin dari 5811 pemakaian alat L3. Pemain membeli 807 alat seharga total 29119 dan membayar 12574 untuk perawatan rutin. Manfaat menutup biaya untuk 791 alat. Pasar ini menyerahkan 6046 bahan pameran. Sebagai pembanding, 0,439 dan kebutuhan bersyarat 3,06 di [TASK-024](../permintaan/HASIL-PAGI.md) berasal dari E yang mewajibkan L3 untuk boss. Keduanya tidak menjadi target D.

### Penyebab kegagalan gabungan

Kolom pertama setelah profesi menghitung pasar di bawah ambang jual, kolom kedua di bawah ambang rencana. Gagal dan tanpa sampel menghitung kelompok. Kas merupakan rata-rata kas profesi per energi, di luar upah dan termasuk belanja.

| Profesi | Jual | Rencana | Gagal | Kelompok | Tanpa sampel | Kas |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Miner | 0 | 7 | 20 | 120 | 1 | -1,36 |
| Blacksmith | 10 | 10 | 78 | 121 | 0 | -0,85 |
| Jewelcraft | 0 | 7 | 33 | 123 | 1 | -1,48 |
| Alchemy | 0 | 8 | 40 | 122 | 3 | -1,19 |
| Builder | 20 | 11 | 110 | 120 | 3 | -1,93 |

Builder berada di bawah ambang jual pada 20 pasar. Selisih kas antarprofesi berkisar 0,63–4,68. Hanya pasar 50 pemain benih 48017 memenuhi lima syarat lain. Tabel berikut menunjukkan semua kelompok gagal di sana. Penghasilan bersih per energi sudah memperhitungkan produksi yang belum laku.

| Profesi | Tingkat | Bersih | Upah | Selisih |
| --- | ---: | ---: | ---: | ---: |
| Blacksmith | Beginner | 0,57 | 1 | -0,43 |
| Blacksmith | Intermediate | -0,18 | 2 | -2,18 |
| Blacksmith | Master | 4,10 | 5 | -0,90 |
| Blacksmith | Legendary | 3,78 | 6 | -2,22 |
| Jewelcraft | Advance | 0,51 | 3 | -2,49 |
| Alchemy | Intermediate | 0,21 | 2 | -1,79 |
| Builder | Advance | -2,71 | 3 | -5,71 |
| Builder | Legendary | 3,93 | 6 | -2,07 |

### Kepekaan setiap ambang

Baca hasil dari kiri ke kanan pada urutan nilai yang sama. Angka tebal adalah nilai asli. Uji ulang perhitungan pada arsip yang sama tanpa menala. Sendiri menghitung batas tunggal, syarat menggabungkannya dengan batas lain dalam kelompok yang sama, semua menghitung irisan enam syarat sebagai diagnosis saja. Uang diukur setelah pekan pembuka. Anggaran memakai jumlah hadiah yang dicadangkan dibagi uang akhir pekan pembuka. Pangsa memakai hitungan transaksi barang antarorang. Selisih kas memakai upah rata-rata. Pembanding mengubah nilai upah yang harus dikalahkan. Cakupan mengubah bagian kelompok yang harus mengalahkan upah penuh. Sampel kosong tetap gagal.

Gabungan

| Batas | Nilai | Sendiri | Syarat | Semua |
| --- | ---: | ---: | ---: | ---: |
| Perubahan uang | 15% / **20%** / 25% | 30 / 30 / 30 | 30 / 30 / 30 | 0 / 0 / 0 |
| Anggaran event | 4% / **5%** / 6% | 30 / 30 / 30 | 30 / 30 / 30 | 0 / 0 / 0 |
| Pangsa pasar | 8% / **10%** / 12% | 30 / 30 / 30 | 30 / 30 / 30 | 0 / 0 / 0 |
| Terjual | 50% / **60%** / 70% | 24 / 10 / 0 | 19 / 10 / 0 | 0 / 0 / 0 |
| Rencana tercapai | 40% / **50%** / 60% | 20 / 19 / 11 | 10 / 10 / 7 | 0 / 0 / 0 |
| Selisih kas | 20% / **30%** / 40% | 1 / 1 / 3 | 1 / 1 / 3 | 0 / 0 / 0 |
| Cabang laku | 1 / **2** | 30 / 30 | 10 / 10 | 0 / 0 |
| Pembanding upah | 90% / **100%** / 110% | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| Kelompok unggul | 90% / **100%** | 0 / 0 | 0 / 0 | 0 / 0 |

Pameran

| Batas | Nilai | Sendiri | Syarat | Semua |
| --- | ---: | ---: | ---: | ---: |
| Perubahan uang | 15% / **20%** / 25% | 30 / 30 / 30 | 30 / 30 / 30 | 0 / 0 / 0 |
| Anggaran event | 4% / **5%** / 6% | 30 / 30 / 30 | 30 / 30 / 30 | 0 / 0 / 0 |
| Pangsa pasar | 8% / **10%** / 12% | 30 / 30 / 30 | 30 / 30 / 30 | 0 / 0 / 0 |
| Terjual | 50% / **60%** / 70% | 20 / 0 / 0 | 20 / 0 / 0 | 0 / 0 / 0 |
| Rencana tercapai | 40% / **50%** / 60% | 20 / 20 / 3 | 0 / 0 / 0 | 0 / 0 / 0 |
| Selisih kas | 20% / **30%** / 40% | 0 / 1 / 2 | 0 / 1 / 2 | 0 / 0 / 0 |
| Cabang laku | 1 / **2** | 30 / 30 | 0 / 0 | 0 / 0 |
| Pembanding upah | 90% / **100%** / 110% | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| Kelompok unggul | 90% / **100%** | 0 / 0 | 0 / 0 | 0 / 0 |

Insentif satu-satunya syarat yang selalu gagal pada gabungan dan yang sendirian menggagalkan satu pasar. Bahkan bila hanya 90,0% kelompok perlu unggul, tidak satu pun memenuhi. GAME-062 melindungi setiap profesi dan tingkat dari pilihan upah yang selalu lebih menarik. Pertahankan arahnya. Jendela pendek dan kelompok kosong membatasi ketepatan pengukuran, tetapi hanya 8 dari 281 kegagalan tanpa sampel. Periksa penjualan, biaya dan waktu tunggu dua profesi alat. Anggaran D nol membuat batas event mudah terpenuhi. Dengan hadiah 30, 30/30 pasar campuran dan 10/30 pasar event harian memenuhi anggaran.

### Skenario buruk

Baru memulai dari nol, legendary menyeragamkan tingkat tertinggi, duaTingkat menyisakan Beginner dan Legendary, ganda menambah akun, work hanya mengambil upah, jarang mengurangi pilihan mengambil upah dan harian memperpendek jarak event. Pasar timpang kekurangan Builder, kosong tanpa Builder. Harian dengan hadiah nol mengulang kondisi tanpa permintaan berbayar.

| Model | Skenario | Uji | Uang | Event | Pasar | Barang | Setara | Insentif | Sehat |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| D | baru | 30 | 30 | 30 | 30 | 0 | 2 | 0 | 0 |
| D | legendary | 30 | 11 | 30 | 30 | 0 | 0 | 0 | 0 |
| D | duaTingkat | 30 | 30 | 30 | 30 | 0 | 5 | 0 | 0 |
| D | ganda | 30 | 30 | 30 | 30 | 0 | 3 | 0 | 0 |
| D | work | 30 | 0 | 30 | 0 | 0 | 30 | 0 | 0 |
| D | harian | 30 | 30 | 30 | 30 | 0 | 4 | 0 | 0 |
| D | jarang | 30 | 30 | 30 | 30 | 0 | 15 | 0 | 0 |
| D | timpang | 10 | 0 | 10 | 10 | 0 | 0 | 0 | 0 |
| D | kosong | 10 | 0 | 10 | 0 | 0 | 0 | 0 | 0 |
| D0 | baru | 30 | 30 | 30 | 30 | 0 | 2 | 0 | 0 |
| D0 | legendary | 30 | 14 | 30 | 30 | 0 | 1 | 0 | 0 |
| D0 | duaTingkat | 30 | 30 | 30 | 30 | 0 | 4 | 0 | 0 |
| D0 | ganda | 30 | 29 | 30 | 30 | 0 | 6 | 0 | 0 |
| D0 | work | 30 | 0 | 30 | 0 | 0 | 30 | 0 | 0 |
| D0 | harian | 30 | 30 | 30 | 30 | 0 | 2 | 0 | 0 |
| D0 | jarang | 30 | 30 | 30 | 30 | 0 | 15 | 0 | 0 |
| D0 | timpang | 10 | 0 | 10 | 10 | 0 | 0 | 0 | 0 |
| D0 | kosong | 10 | 0 | 10 | 0 | 0 | 0 | 0 | 0 |
| Gabungan | baru | 30 | 30 | 30 | 30 | 0 | 2 | 0 | 0 |
| Gabungan | legendary | 30 | 23 | 30 | 30 | 0 | 0 | 0 | 0 |
| Gabungan | duaTingkat | 30 | 30 | 30 | 30 | 0 | 0 | 0 | 0 |
| Gabungan | ganda | 30 | 30 | 30 | 30 | 9 | 0 | 0 | 0 |
| Gabungan | work | 30 | 0 | 30 | 0 | 0 | 30 | 0 | 0 |
| Gabungan | harian | 30 | 30 | 30 | 30 | 10 | 1 | 0 | 0 |
| Gabungan | jarang | 30 | 17 | 30 | 30 | 0 | 1 | 0 | 0 |
| Gabungan | timpang | 10 | 0 | 10 | 10 | 0 | 0 | 0 | 0 |
| Gabungan | kosong | 10 | 0 | 10 | 0 | 0 | 0 | 0 | 0 |
| Pameran | baru | 30 | 30 | 30 | 30 | 0 | 2 | 0 | 0 |
| Pameran | legendary | 30 | 20 | 30 | 30 | 0 | 0 | 0 | 0 |
| Pameran | duaTingkat | 30 | 30 | 30 | 30 | 0 | 0 | 0 | 0 |
| Pameran | ganda | 30 | 30 | 30 | 30 | 0 | 0 | 0 | 0 |
| Pameran | work | 30 | 0 | 30 | 0 | 0 | 30 | 0 | 0 |
| Pameran | harian | 30 | 30 | 30 | 30 | 0 | 1 | 0 | 0 |
| Pameran | jarang | 30 | 19 | 30 | 30 | 0 | 1 | 0 | 0 |
| Pameran | timpang | 10 | 0 | 10 | 10 | 0 | 0 | 0 | 0 |
| Pameran | kosong | 10 | 0 | 10 | 0 | 0 | 0 | 0 | 0 |

Uji khusus hadiah positif 30 per permintaan.

| Model | Skenario | Uji | Uang | Event | Pasar | Barang | Setara | Insentif |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| D | campuran | 30 | 30 | 30 | 30 | 0 | 5 | 0 |
| D | harian | 30 | 20 | 10 | 30 | 0 | 4 | 0 |
| D0 | campuran | 30 | 30 | 30 | 30 | 0 | 2 | 0 |
| D0 | harian | 30 | 20 | 10 | 30 | 0 | 5 | 0 |
| Gabungan | campuran | 30 | 30 | 30 | 30 | 12 | 1 | 0 |
| Gabungan | harian | 30 | 20 | 10 | 30 | 10 | 1 | 0 |
| Pameran | campuran | 30 | 30 | 30 | 30 | 0 | 1 | 0 |
| Pameran | harian | 30 | 20 | 10 | 30 | 0 | 1 | 0 |

## 6. Reproduksi dan batas keputusan

Dari root worktree dengan Node.js, jalankan dua perintah ini.

```text
node drafts/simulasi-ekonomi/kegiatan/simulasi.mjs
node drafts/simulasi-ekonomi/kegiatan/periksa.mjs
```

Opsi --penalaan kemudian --validasi memisahkan kedua tahap. Pemeriksa biasa hanya membaca. Opsi --tulis menyusun ulang laporan dan bagian 3–6 log. Simulasi mengulang tiap kasus dua kali dengan paling banyak enam pekerja, menyisakan dua inti dan cadangan RAM sesuai ruang bebas. Arsip .json.gz menyimpan keluaran per kasus. Periksa saldo termasuk dana pesanan, stok per jenis dan tahap, keausan dan pembelian, spesialti, bahan langka, koleksi, batas hadiah, nilai nonnegatif dan determinisme. Pemeriksa menghitung kembali syarat dan mencocokkan D dengan model TASK-024.

Tidak ada keputusan baru. PO perlu menilai manfaat koleksi, risiko latihan menggeser quest dan kelayakan usulan sebelum memilih. OPEN QUESTION lama pada GAME-062, GAME-686/690/694, GAME-970/379, OQ-022 dan OQ-030 mengikuti [log sebelumnya](../permintaan/LOG-PUTARAN.md). Register tidak diubah.
