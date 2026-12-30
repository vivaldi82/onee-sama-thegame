# TASK-032, uji minat rendah

Semua rancangan dan angka di sini berupa asumsi simulasi. GDD 1.0 tetap berlaku. Claude memeriksa Y15. Codex memakai `origin/main` fdd4ad2, TASK-030§Aturan uji, TASK-031§Arti memuaskan beserta batas kas sesi kedua dan TASK-032. Tidak ada pengurangan umur, energi, profesi atau ambang. Kontrol A berasal dari TASK-026 melalui TASK-031. Y15 berasal dari `../bahan-mentah/beku-4.json`. Barang dan keputusan beli memakai `../bahan-mentah/barang.mjs`.

## Kerapuhan Y15

Sepuluh benih validasi keempat TASK-031, masing-masing 50 dan 100 pemain. Minat menentukan latihan, pameran dan belanja galeri seperti semula. Angka sketsa ialah peluang tetap per akun dari undian terpisah. Pemain yang menolak melewatkan kesempatan kosong dan bisa bertindak lagi selama ada waktu. Tidak ada tambahan jatah. Kriteria 18/20 dihitung atas enam syarat, dengan lima butir dan kas terhadap A dilaporkan terpisah. Selain matriks lima tingkat, uji setiap perubahan himpunan peminat dari nol sampai 65%. Hasil hanya berlaku pada benih ini.
- rapuh lulus neraca, nonnegativitas dan determinisme. 500 kasus × 2 dengan 6 pekerja.
- titik0 lulus neraca, nonnegativitas dan determinisme. 572 kasus × 2 dengan 6 pekerja.
- titik1 lulus neraca, nonnegativitas dan determinisme. 658 kasus × 2 dengan 6 pekerja.
- titik2 lulus neraca, nonnegativitas dan determinisme. 430 kasus × 2 dengan 6 pekerja.
- titik3 lulus neraca, nonnegativitas dan determinisme. 440 kasus × 2 dengan 6 pekerja.

| Peluang membuat sketsa | Minat 25% | 35% | 45% | 55% | 65% |
| --- | --- | --- | --- | --- | --- |
| 100% | 2 | 7 | 10 | 16 | 19 |
| 75% | 0 | 3 | 7 | 11 | 13 |
| 50% | 0 | 0 | 2 | 6 | 10 |
| 25% | 0 | 0 | 0 | 0 | 3 |

Isi sel menunjukkan pasar sehat dari 20. Pada minat 25% dan sketsa 25%, uang gagal 20 kali. Saat peluang sketsa turun dari 100% menjadi 25%, upah lima pekan per pemain naik dari 110,9 ke 152,6 dan perubahan uang rata-rata naik dari 18,4% ke 29,7%.

Pada sketsa 100%, `titik.mjs` menyatukan 687 titik termasuk lima pembanding langsung. Undian 32 bit memakai syarat ketat minat > undian. Titik pertama dengan 18/20 sehat ialah 0,6024539526551962 pada kisi undian. Nilai sebelumnya 0,601661344524473 menghasilkan 17. Sampai 65% hasil tetap ≥18. Lima butir mencapai 18 pada titik yang sama. Bila kas juga harus menyamai A, hasil terbaik hanya 5/20. Tidak ada interpolasi.

## Penalaan

Benih tetap TASK-021 (5 × 2 ukuran per minat, pasar 10 pemain terpisah). Syarat masuk sebelum melihat benih baru ialah menyamai atau melampaui Y15 pada 65% untuk jumlah pasar sehat dan kelima butir, serta menjaga rata-rata kas tiap profesi terhadap A di kedua minat. Bandingkan juga jumlah yang menjaga kas per pasar. Utamakan kelulusan pada 25% dan uji tanpa belanja galeri. Pemilihan akhir tetap memerlukan perbandingan dengan Y15 pada validasi.

### Praktik

Uji kemajuan EXP pemain dengan meneliti barang pemain lain setelah beberapa kali work. Asumsi nilai EXP dari TASK-025. Hanya jika manfaat pribadi melampaui harga, biaya praktik dan upah yang dilepas, dengan sisa kas minimum. Satu energi saat produksi buntu. Bahan habis. Alat utuh masuk ruang belajar pribadi, tidak beredar lagi seperti pajangan Y15. Risiko penarikan alat dari pasar perlu ditinjau. Minat latihan, pameran dan galeri tidak berubah. Uji berikutnya memisahkan kesediaan mengambil praktik dari nilai EXP.
- kontrol lulus neraca, nonnegativitas dan determinisme. 60 kasus × 2 dengan 6 pekerja.
- praktik lulus neraca, nonnegativitas dan determinisme. 720 kasus × 2 dengan 6 pekerja.

Enam syarat dan lima butir lolos 20/20 pada P0. Namun pada minat 25%, Alchemy kehilangan 7,2 per pekan dari A. Tak satu pun dari 24 rancangan menjaga rata-rata kas setiap profesi di kedua minat sekaligus menyamai Y15 pada 65%. Praktik menambah jual beli dan biaya. Uji pembebasan sebagian potongan dan penyeimbang otomatis.

### Potongan dan permintaan otomatis

Setiap pekan hitung kenaikan uang dari saldo awal termasuk titipan. Sebelum mencapai batas kenaikan, setiap penjualan kedua per penjual bebas biaya, atau semua bebas. Di atas batas berlaku potongan biasa. Harga penawaran tetap menutup biaya penuh. Jika stok menumpuk, pemain bisa belajar lebih sering. Bandingkan prioritas penjual berdasarkan kas per energi dengan pembagian biaya keluar per akun. Perhitungan enam syarat tetap memakai kas per energi.
- potongan lulus neraca, nonnegativitas dan determinisme. 720 kasus × 2 dengan 6 pekerja.

D18 lolos lima butir 20/20 dan menjaga kas juga di 12/20. Pada minat rendah, uang naik rata-rata 18,9%, dekat batas 20%. D8 menjaga kesetaraan dengan prioritas per energi, menghentikan pembebasan pada kenaikan uang 15%, lolos 20/20 dan 7/20 bersama kas. Periksa apakah kebutuhan logam dan kristal bisa mengembalikan volume Miner pada D8.

### Bahan Miner

Ubah sekaligus hasil per aksi Miner, jumlah logam dan kristal yang dipakai pemasok berikutnya serta batas stok. Bonus work tetap dua unit terikat.
- mineral lulus neraca, nonnegativitas dan determinisme. 720 kasus × 2 dengan 6 pekerja.

M16 menjaga kas dan lima butir di 9/20, tetapi Miner hanya menjual 97,6 unit pada minat 25%. M15 menaikkan penjualan menjadi 128,7 dan tetap lolos lima butir 20/20. Bersama kas, hasilnya 7/20. Lanjutkan M15 karena volume mendekati A dengan kenaikan uang 14% pada minat rendah.

### Ambang biaya

Bandingkan ambang pembebasan, prioritas profesi dan nilai EXP pada M15. Cari ambang yang menjaga kas tanpa mendekati perubahan uang 20%. Setelah itu uji kepekaan terhadap kesediaan praktik dan sketsa.
- ambang lulus neraca, nonnegativitas dan determinisme. 720 kasus × 2 dengan 6 pekerja.

H5 mencapai 20/20, tetapi hanya 6/20 bersama kas. Ambang 15%, 16%, 17% dan 18% pada setelan H5 memberi hasil yang sama di penalaan. Kesamaan ini bergantung pada lompatan saldo mingguan. Uji pembebasan setiap penjualan kedua atau ketiga saat uang sudah di atas ambang untuk memperkecil lompatan biaya.

### Pembebasan bertahap dan kesediaan

Uji tiga tingkat kesediaan praktik independen dari minat awal. Potongan 0 ketika uang belum tumbuh sampai ambang pertama, lalu 1 kecuali penjualan berkala bebas biaya. Pada ambang kedua, potong 1 setiap transaksi. Biaya 1 tetap dicadangkan penjual saat memilih resep. Penjualan mencakup jasa. Pada uji kesediaan, penolakan bersifat tetap per pemain.
- tangga lulus neraca, nonnegativitas dan determinisme. 720 kasus × 2 dengan 6 pekerja.

T12 dan T15 lolos lima butir di 20/20 pasar dan menjaga kas di 13. Pada kesediaan praktik 50%, T3 mencapai 19 dan 9. Kesediaan merupakan asumsi perilaku. Untuk perbandingan selanjutnya, gunakan 75% dengan uji terpisah 0%, 25%, 50%, 100% dan kelompok peminat yang sama dengan latihan. Pembatasan praktik pada peminat latihan menguji seberapa besar hasil bergantung pada tambahan peminat.

### Ketahanan sebelum pembekuan

Uji enam susunan pada peluang sketsa 25%, tanpa galeri, tanpa sketsa, tanpa pembebasan dan dengan bengkel maksimal 16 pekan. Prioritaskan yang lolos 20/20 pada uji awal, kemudian jumlah pasar sehat pada sketsa 25%, tanpa galeri dan tanpa sketsa, kelulusan uang serta penjualan Builder pada uji panjang, lalu lima butir bersama kas dan volume Miner. Semua memakai kesediaan praktik 75%. Bandingkan T10, T12, T14, T15 dan dua aturan tanpa bagian pembebasan bertahap, satu dengan tarif praktik.
- saring lulus neraca, nonnegativitas dan determinisme. 660 kasus × 2 dengan 6 pekerja.
- lama lulus neraca, nonnegativitas dan determinisme. 180 kasus × 2 dengan 6 pekerja.

S0 lolos 18/20 bila sketsa 25%, 19/20 tanpa belanja galeri dan 16/20 tanpa sketsa. T10 lolos 16, 20 dan 13. Keduanya menjaga lima butir 20/20 serta uang dan penjualan Builder 20/20 pada 16 pekan. Y15 lolos 9/10 pada minat 65% dan 2/10 pada 25%. T14, T12 dan T15 hanya mencapai 47, 43 dan 31 dari 60 uji kepekaan itu. S1 tidak memenuhi prasyarat pemilihan.

## Satu validasi

Bekukan S0 dan T10 sebelum memakai sepuluh benih baru dalam `parameter.json`. S0 membebaskan biaya sampai saldo pembuka pekan mencapai 115% saldo awal simulasi. T10 membebaskan sampai 110%, membebaskan tiap penjualan ketiga sampai 121% lalu memotong seluruh penjualan. Uji A, Y15 dan kedua kandidat pada benih yang sama. Semua kelompok di bawah merupakan bagian dari satu validasi, tanpa penalaan ulang.

Untuk lima pekan, bandingkan jumlah pasar sehat dan kelima butir pada 65% dengan Y15 sebelum merekomendasikan kandidat. Utamakan hasil pada 25% lalu kas. Untuk 16 pekan, periksa semua jendela empat pekan sesudah pekan pembuka dan penjualan dari produksi pekan 12 sampai 16. Pembekuan tidak mengubah GDD.
- utama-A lulus neraca, nonnegativitas dan determinisme. 760 kasus × 2 dengan 6 pekerja.
- utama-Y15 lulus neraca, nonnegativitas dan determinisme. 760 kasus × 2 dengan 6 pekerja.
- utama-S0 lulus neraca, nonnegativitas dan determinisme. 760 kasus × 2 dengan 6 pekerja.
- utama-T10 lulus neraca, nonnegativitas dan determinisme. 760 kasus × 2 dengan 6 pekerja.
- panjang-A lulus neraca, nonnegativitas dan determinisme. 60 kasus × 2 dengan 6 pekerja.
- panjang-Y15 lulus neraca, nonnegativitas dan determinisme. 120 kasus × 2 dengan 6 pekerja.
- panjang-S0 lulus neraca, nonnegativitas dan determinisme. 120 kasus × 2 dengan 6 pekerja.
- panjang-T10 lulus neraca, nonnegativitas dan determinisme. 120 kasus × 2 dengan 6 pekerja.
- peka-Y15 lulus neraca, nonnegativitas dan determinisme. 460 kasus × 2 dengan 6 pekerja.
- peka-S0 lulus neraca, nonnegativitas dan determinisme. 880 kasus × 2 dengan 6 pekerja.
- peka-T10 lulus neraca, nonnegativitas dan determinisme. 880 kasus × 2 dengan 6 pekerja.

## Bukti validasi

### Pasar utama selama lima pekan

Setiap tingkat minat mencakup sepuluh benih pada masing-masing ukuran 50 dan 100 pemain. Uji utama menggabungkan 65% dan 25% saja. Rata-rata memberi bobot sama kepada setiap pasar. Untuk laba per pembelian, bobot mengikuti jumlah barang yang dibeli. A tidak menawarkan empat barang baru.

| Rancangan | Minat | Uang | Event | Pasar | Barang | Setara | Insentif | Sehat | Lima butir | Dengan kas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 25% | 20 | 20 | 20 | 0 | 5 | 0 | 0 | n/a | n/a |
| A | 35% | 20 | 20 | 20 | 0 | 3 | 0 | 0 | n/a | n/a |
| A | 45% | 20 | 20 | 20 | 0 | 2 | 0 | 0 | n/a | n/a |
| A | 55% | 20 | 20 | 20 | 0 | 0 | 0 | 0 | n/a | n/a |
| A | 65% | 20 | 20 | 20 | 0 | 2 | 0 | 0 | n/a | n/a |
| Y15 | 25% | 16 | 20 | 20 | 18 | 2 | 11 | 2 | 2 | 0 |
| Y15 | 35% | 20 | 20 | 20 | 20 | 5 | 11 | 5 | 5 | 1 |
| Y15 | 45% | 20 | 20 | 20 | 20 | 12 | 15 | 11 | 11 | 3 |
| Y15 | 55% | 20 | 20 | 20 | 20 | 12 | 18 | 12 | 12 | 0 |
| Y15 | 65% | 20 | 20 | 20 | 20 | 14 | 18 | 13 | 13 | 0 |
| S0 | 25% | 20 | 20 | 20 | 20 | 20 | 20 | 20 | 19 | 10 |
| S0 | 35% | 20 | 20 | 20 | 20 | 20 | 20 | 20 | 20 | 10 |
| S0 | 45% | 20 | 20 | 20 | 20 | 20 | 20 | 20 | 19 | 7 |
| S0 | 55% | 20 | 20 | 20 | 20 | 20 | 19 | 19 | 18 | 2 |
| S0 | 65% | 20 | 20 | 20 | 20 | 20 | 20 | 20 | 20 | 6 |
| T10 | 25% | 20 | 20 | 20 | 20 | 20 | 19 | 19 | 19 | 8 |
| T10 | 35% | 20 | 20 | 20 | 20 | 20 | 19 | 19 | 19 | 10 |
| T10 | 45% | 20 | 20 | 20 | 20 | 20 | 19 | 19 | 19 | 8 |
| T10 | 55% | 20 | 20 | 20 | 20 | 20 | 20 | 20 | 19 | 2 |
| T10 | 65% | 20 | 20 | 20 | 20 | 20 | 19 | 19 | 19 | 5 |

Dari 40 pasar, hitung kelima butir seperti TASK-031. Angka bersama kas juga mensyaratkan minimal 60% penjualan Builder selama 16 pekan mulai dari bengkel maksimal. Kolom kas sendiri membandingkan seluruh profesi dengan A per benih dan ukuran.

| Pilihan | Builder ≥60% | K dan B untung | Sehat | Laku vs A | Batas bonus dan Builder | Kelima | Kas saja | Dengan kas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Y15 | 40 | 40 | 15 | 40 | 31 | 15 | 9 | 0 |
| S0 | 40 | 39 | 40 | 40 | 40 | 39 | 17 | 16 |
| T10 | 40 | 40 | 38 | 40 | 40 | 38 | 14 | 13 |

Aturan lama berlaku utuh. Batas perubahan uang 20%, komitmen event 5%, pangsa transaksi pasar antarorang minimal 10% (proksi OQ-022). Setiap profesi menjual kedua cabang, minimal 60% produksi dan mencapai separuh niat tahap. Rentang kas per energi paling tinggi 30% upah rata-rata. Setiap kelompok profesi dan keahlian harus mengalahkan work setelah biaya, termasuk stok tersisa. Tanpa sampel berarti gagal.

Batas tambahan memakai selisih laku maksimal 5 poin dari A, keunggulan Builder terhadap yang terendah maksimal sama dengan batas rentang kas, manfaat bersih perlengkapan terhadap total upah dan bonus bengkel terhadap hasil biasa masing-masing maksimal 10%. Kedua rasio terakhir pada S0 paling tinggi 2,2% dan 8,3%. Ukuran tersebut tidak membuktikan pemain merasa bebas memilih.

### Kas dan kegiatan tiap profesi

Unit dan aksi mencakup lima pekan per pemain. Aksi menjumlahkan produksi, jasa, work, kegiatan akhir, sketsa serta praktik. Kas per pekan mencakup perdagangan, jasa dan biaya, tanpa upah. Angka negatif berarti belanja lebih besar daripada penerimaan. Satu pasar dapat merugikan beberapa profesi.

| Minat | Profesi | A unit / kas / aksi | Y15 | S0 | T10 | S0 kas < A | Laku S0 terendah |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 65% | Miner | 143,1 / -33,4 / 118,2 | 83,7 / -17,2 / 117,9 | 145,4 / -10,2 / 118,1 | 144,7 / -10,0 / 118,2 | 1 | 96,2% |
| 65% | Blacksmith | 24,7 / -24,2 / 81,7 | 24,5 / -14,3 / 117,8 | 31,2 / -8,3 / 118,1 | 31,1 / -8,4 / 118,1 | 3 | 95% |
| 65% | Jewelcraft | 141,9 / -23,4 / 118,7 | 85,8 / -18,0 / 118,1 | 100,6 / -10,6 / 118,3 | 100,5 / -10,7 / 118,4 | 3 | 95,4% |
| 65% | Alchemy | 140,7 / -21,7 / 118,1 | 85,7 / -16,8 / 118,0 | 99,6 / -10,6 / 118,0 | 99,9 / -10,5 / 117,9 | 6 | 95,3% |
| 65% | Builder | 19,7 / -16,5 / 80,8 | 42,4 / -14,8 / 118,1 | 52,5 / -8,4 / 118,1 | 52,5 / -8,4 / 118,1 | 7 | 88,5% |
| 25% | Miner | 125,6 / -17,5 / 118,0 | 40,5 / -10,2 / 117,9 | 120,3 / -8,3 / 117,9 | 119,7 / -8,3 / 118,2 | 0 | 94,2% |
| 25% | Blacksmith | 21,2 / -29,3 / 81,8 | 14,3 / -10,2 / 118,0 | 25,8 / -6,9 / 117,8 | 25,8 / -7,0 / 117,9 | 0 | 94,2% |
| 25% | Jewelcraft | 124,5 / -14,4 / 118,5 | 47,8 / -9,3 / 118,1 | 84,7 / -8,8 / 118,1 | 84,3 / -8,9 / 118,2 | 5 | 94,3% |
| 25% | Alchemy | 123,2 / -16,1 / 118,3 | 47,3 / -9,1 / 118,1 | 85,0 / -8,9 / 118,5 | 84,5 / -9,1 / 118,2 | 3 | 92,9% |
| 25% | Builder | 17,0 / -26,8 / 81,4 | 28,5 / -8,7 / 118,0 | 44,8 / -7,0 / 118,2 | 44,6 / -7,1 / 118,3 | 1 | 89,2% |

Pada energi dan uang keluar tetap, misalkan E adalah energi produksi dan jasa per profesi dan K adalah kas A. Ambil h tertinggi dari K/E. Agar semua kas mencapai K dan jarak tidak melampaui batas d, tiap profesi harus menerima sedikitnya nilai terbesar antara K dan pembulatan ke atas dari (h − d) × E. Jumlahnya tidak boleh melebihi kas tersedia. Harga saja tidak bisa mengatasi pelanggaran ini.

| Pilihan | Mustahil dengan arus tetap | Kas di bawah A | Kas dan lima butir |
| --- | --- | --- | --- |
| Y15 | 25 | 31 | 0 |
| S0 | 14 | 23 | 16 |
| T10 | 15 | 26 | 13 |

| Pilihan | Variasi antarbenih | Gagal ≥8/10 | Gagal 1–7/10 | Terbanyak dari 10 |
| --- | --- | --- | --- | --- |
| Y15 | 84,1% | 0 | 10 | 4 |
| S0 | 88,4% | 0 | 0 | 0 |
| T10 | 82,1% | 0 | 2 | 1 |

Variasi ialah bagian jumlah kuadrat simpangan kas per energi dari rata-rata lima profesi yang tersisa setelah mengurangi rata-rata simpangan tiap profesi pada ukuran dan minat yang sama. Bagian ini juga memuat interaksi perilaku. Kolom kegagalan menghitung kelompok insentif menurut profesi, keahlian, minat dan ukuran.

Contoh S0 pada benih 251031, 50 pemain dan minat 65%. Kelima profesi memerlukan kas gabungan minimal 129, sementara kas gabungan aktual -2431. Kekurangan 2560 membatasi hasil pada arus dan energi ini.

### Pembelian dan kegagalan

| Barang S0 | Harga | Neto 65% | Neto 25% | Pembeli untung | Terjual | Dibuat |
| --- | --- | --- | --- | --- | --- | --- |
| K | 3 | 0,84 | 0,72 | 767/1198 | 5312 | 5614 |
| B | 3 | 30,14 | 24,00 | 2773/2998 | 2998 | 3384 |
| R | 2 | 6,03 | 5,04 | 1986/2114 | 4774 | 5271 |
| P | 16 | 7,83 | 7,83 | 1514/1514 | 1514 | 1530 |

K adalah perlengkapan kerja, B peningkatan bengkel, R perawatan, P perabot. K dihitung dari bahan tersedia yang benar-benar terjangkau saat bonus dipakai. Dari 7334 unit yang diberikan, 6357 menggantikan pembelian. Untuk B dan R hitung hasil tambahan yang terjual setelah biaya pasar. Kemungkinan menggusur penjualan biasa belum dihitung. P mencerminkan nilai pribadi.

| S0 | Minat | Ukuran | Benih | Pembelian K | Dibayar | Hemat |
| --- | --- | --- | --- | --- | --- | --- |
| Rugi atau impas | 25% | 100 | 257087 | 145 | 435 | 431 |

### Kepekaan terhadap perilaku

Pada sepuluh benih lama, susunan peminat pertama dengan 18/20 sehat muncul pada 60,2454% (dibulatkan). Angka itu tidak berlaku otomatis pada benih baru.

| Sketsa Y15 lama | 25% | 35% | 45% | 55% | 65% |
| --- | --- | --- | --- | --- | --- |
| 100% | 2 | 7 | 10 | 16 | 19 |
| 75% | 0 | 3 | 7 | 11 | 13 |
| 50% | 0 | 0 | 2 | 6 | 10 |
| 25% | 0 | 0 | 0 | 0 | 3 |

| Pilihan | Sketsa | 25% | 35% | 45% | 55% | 65% |
| --- | --- | --- | --- | --- | --- | --- |
| Y15 | 100% | 2 | 5 | 11 | 12 | 13 |
| Y15 | 75% | 1 | 2 | 8 | 7 | 12 |
| Y15 | 50% | 0 | 0 | 2 | 2 | 7 |
| Y15 | 25% | 0 | 0 | 0 | 0 | 0 |
| Y15 | 0% | 0 | 0 | 0 | 0 | 0 |
| S0 | 100% | 20 | 20 | 20 | 19 | 20 |
| S0 | 75% | 19 | 18 | 19 | 20 | 20 |
| S0 | 50% | 17 | 18 | 18 | 19 | 20 |
| S0 | 25% | 19 | 18 | 20 | 20 | 20 |
| S0 | 0% | 13 | 15 | 14 | 17 | 19 |
| T10 | 100% | 19 | 19 | 19 | 20 | 19 |
| T10 | 75% | 20 | 20 | 19 | 20 | 20 |
| T10 | 50% | 18 | 20 | 19 | 19 | 20 |
| T10 | 25% | 14 | 15 | 18 | 20 | 19 |
| T10 | 0% | 6 | 7 | 11 | 10 | 15 |

Sel menunjukkan pasar sehat dari 20. Uji berikut mengubah satu asumsi dari rancangan masing-masing. Kelompok yang sama berarti hanya peminat latihan yang bersedia praktik. Tanpa galeri menghilangkan belanja pajangan sambil mempertahankan sketsa.

| Skenario | Y15 65% / 25% | S0 | T10 |
| --- | --- | --- | --- |
| Tanpa galeri | 1 / 1 | 19 / 20 | 20 / 20 |
| Praktik 0% | n/a | 17 / 0 | 17 / 2 |
| Praktik 25% | n/a | 18 / 4 | 20 / 11 |
| Praktik 50% | n/a | 20 / 18 | 20 / 18 |
| Praktik 100% | n/a | 19 / 20 | 20 / 20 |
| Kelompok yang sama | n/a | 16 / 0 | 16 / 2 |
| Selalu potong 1 | n/a | 20 / 20 | 20 / 20 |
| Selalu butuh dua work | n/a | 20 / 19 | 20 / 20 |

### Skenario terpisah

Baru berarti semua akun mulai dari nol. Work membatasi setiap akun pada work. Kosong berarti tanpa Builder. Tanpa latihan dan pameran masih mengizinkan galeri dan praktik. Skenario berikut tidak ikut menentukan peringkat uji utama.

| Skenario | Pasar | A | Y15 | S0 | T10 | S0 uang / event / pasar / barang / setara / insentif |
| --- | --- | --- | --- | --- | --- | --- |
| 10 pemain | 20 | 0 | 0 | 0 | 0 | 13 / 20 / 20 / 0 / 15 / 0 |
| Tanpa latihan dan pameran | 40 | 0 | 0 | 32 | 32 | 40 / 40 / 40 / 40 / 40 / 32 |
| baru | 40 | 0 | 20 | 40 | 40 | 40 / 40 / 40 / 40 / 40 / 40 |
| legendary | 40 | 0 | 1 | 0 | 0 | 0 / 40 / 40 / 4 / 40 / 39 |
| duaTingkat | 40 | 0 | 20 | 40 | 40 | 40 / 40 / 40 / 40 / 40 / 40 |
| ganda | 40 | 0 | 18 | 38 | 39 | 40 / 40 / 40 / 40 / 40 / 38 |
| work | 40 | 0 | 0 | 0 | 0 | 0 / 40 / 0 / 0 / 40 / 0 |
| harian | 40 | 0 | 15 | 40 | 38 | 40 / 40 / 40 / 40 / 40 / 40 |
| jarang | 40 | 0 | 18 | 36 | 36 | 40 / 40 / 40 / 40 / 40 / 36 |
| timpang | 20 | 0 | 0 | 0 | 0 | 10 / 20 / 20 / 0 / 2 / 0 |
| kosong | 20 | 0 | 0 | 0 | 0 | 19 / 20 / 20 / 0 / 3 / 0 |
| Event biasa | 40 | 0 | 18 | 40 | 39 | 40 / 40 / 40 / 40 / 40 / 40 |
| Event harian | 40 | 0 | 10 | 20 | 19 | 33 / 20 / 40 / 40 / 40 / 40 |

Tanpa Builder dan pada work saja tidak ada penjualan barang baru. Hasil positif pasar pemula hanya berlaku selama uji. Kelompok yang belum naik tingkat tidak mewakili tingkat lanjut. Hadiah simulasi pembanding sebesar 30 per event, maksimal 5 pemenang × 6. Jeda biasa 14 hari, uji harian 1 hari. Batas 5% memakai komitmen penuh.

### Enam belas pekan

Alami mulai tanpa peningkatan. Maksimal memberikan bengkel penuh sebagai stok awal tanpa penjualan. Untuk A hanya ada keadaan alami. Kolom uang menghitung pasar yang melewati 20% dalam setidaknya satu dari 12 jendela empat pekan, mulai sesudah pekan pembuka. Perubahan penuh memakai saldo sebelum pekan pertama. Persentase laku akhir menelusuri pekan pembuatan setiap unit.

| Pilihan | Awal | Gagal uang / 40 | Jendela terburuk | Perubahan penuh rata-rata | Laku minimum | Minimum pekan 12–16 |
| --- | --- | --- | --- | --- | --- | --- |
| A | alami | 40 | 46,7% | 109% | 47,4% | 41,4% |
| Y15 | alami | 13 | 23,7% | 72,2% | 88% | 55,7% |
| Y15 | maksimal | 14 | 23,3% | 72,6% | 89,2% | 57% |
| S0 | alami | 0 | 18,3% | 48,8% | 94,9% | 82,9% |
| S0 | maksimal | 0 | 17,7% | 48,9% | 95,6% | 84,7% |
| T10 | alami | 0 | 16,8% | 49,3% | 95,3% | 85% |
| T10 | maksimal | 0 | 17% | 49,3% | 95,5% | 85,9% |

### Angka S0 dan rentang transaksi

Rentang harga terendah dan tertinggi yang benar-benar dibayar pada 40 pasar utama. Acuan memakai upah tertinggi, biaya dasar, satu unit per penawaran dan tanpa premi dinamis. Kedua cabang memakai acuan yang sama. A dan S0 memakai harga yang berubah sesuai biaya masukan.

| Profesi | Acuan A | Acuan S0 | Tambahan S0 setelah dasar | Spesialti S0 |
| --- | --- | --- | --- | --- |
| Miner | 5 / 9 / 12 / 14 / 14 | 3 / 6 / 8 / 9 / 11 | 10% | 9–43 |
| Blacksmith | 14 / 24 / 31 / 36 / 39 | 7 / 20 / 30 / 36 / 41 | 35% | 5–58 |
| Jewelcraft | 5 / 9 / 11 / 13 / 14 | 4 / 9 / 13 / 15 / 17 | 10% | 4–53 |
| Alchemy | 5 / 9 / 11 / 12 / 14 | 4 / 8 / 11 / 14 / 15 | 10% | 8–28 |
| Builder | 14 / 36 / 48 / 54 / 59 | 7 / 19 / 31 / 40 / 46 | 28% | 10–41 |

| Profesi | Barang | dasar | lintas | L1 | L2 | L3 |
| --- | --- | --- | --- | --- | --- | --- |
| Miner | logam | 3–15 | 3–18 | 6–21 | 7–22 | 9–19 |
| Miner | kristal | 3–15 | 3–18 | 6–23 | 7–23 | 8–19 |
| Blacksmith | presisi | 7–19 | 7–62 | 15–69 | 24–75 | 27–71 |
| Blacksmith | industri | 7–19 | 7–59 | 16–66 | 23–75 | 26–69 |
| Jewelcraft | murni | 3–16 | 2–32 | 8–35 | 10–41 | 12–28 |
| Jewelcraft | potong | 3–16 | 3–28 | 8–41 | 10–33 | 14–29 |
| Alchemy | pengikat | 3–16 | 4–24 | 6–27 | 9–31 | 12–24 |
| Alchemy | ekstraktan | 3–16 | 4–24 | 6–27 | 9–29 | 14–27 |
| Builder | tambang | 7–19 | 9–45 | 15–58 | 19–70 | 26–67 |
| Builder | bengkel | 7–19 | 9–45 | 15–68 | 19–73 | 24–68 |

Harga pokok per unit dibulatkan ke bawah dari (bahan + penyusutan alat + energi × upah acuan) / hasil biasa. Tambahkan satu untuk melampaui upah dan satu untuk potongan maksimum, lalu tambahan profesi yang dibulatkan. Premi menutup sebagian selisih kas per energi terhadap beban biaya rata-rata, pengali 3, maksimum 12. Pesanan L3 menawar 125% dari acuan, dibulatkan ke atas. Masa tunggu 2 hari. Pesanan B, R, P menunggu 5 hari. Jasa Blacksmith 10–16, Builder 15–33, rumah 15–45 ditambah 15 keluar dari ekonomi. Perbaikan mandiri 1.

Peralatan biasa bertahan 4 pemakaian, 1 perbaikan mandiri menambah 1, lalu jasa profesi mengulang siklus. Barang hadiah pemula tetap mengikuti aturan lama. Energi harian 4 pada hari kerja, mingguan 24. Work, produksi, jasa, praktik, sketsa dan boss masing-masing 1, Mahakarya 0. Saldo awal 300, cadangan 70, kehadiran 88%, peluang work 30% kecuali kas rendah. Kuota tidak berubah.

Latihan memberi 12 EXP tambahan. Pameran memberi 1 poin sketsa, +30 bahan dan +24 alat. Sketsa pribadi bernilai 1 poin, ilustrasi menambah 1–5 poin seharga 22 nilai pribadi per poin sebelum pengali 0,5–1,5. Kesediaan dekorasi 65%, manfaat pribadi 12–32, batas 1 perabot. Satu resep membuat K/B/R/P masing-masing 14/12/21/2 unit. Keputusan pembelian memakai manfaat yang diharapkan, tanpa jaminan balik modal.

Spesialti berlaku 2 langkah. Simulasi mencatat peluang jeda Miner dan EXP Jewelcraft tanpa memodelkan kenaikan tingkat dari EXP. Blacksmith mengurangi aus 50%, Alchemy menambah 1 hasil bahan atau mengembalikan satu masukan alat, Builder mengurangi biaya mandiri hingga 1 dengan minimum 1. Dua alat gabungan mengurangi aus 25%. Quest, musim dan boss masing-masing dapat memberi satu bahan langka. Mahakarya memakai dua.

### Mengapa hasil berubah

S0 mencatat rata-rata 10,5 pembelian praktik per pemain, 394,0 EXP dan 2,7 alat yang disimpan untuk belajar. Pembelian memakai nilai 1 per EXP dikali preferensi 0,5–1,5. EXP tidak menghasilkan uang dan tidak langsung menaikkan lisensi. Pengguna memilih pemasok dengan kas per energi terendah di luar profesi sendiri bila profesinya tidak tertinggal dari rata-rata. Perilaku ini mengandaikan informasi pasar dan kesediaan mengikuti saran. Pemain hanya membayar bila manfaat melampaui harga, tarif dan upah yang dilepas.

Ketika hanya peminat awal yang mau praktik pada minat 25%, kelulusan uang / event / pasar / barang / kesetaraan / insentif menjadi 0 / 20 / 20 / 18 / 6 / 9 dari 20. S0 tanpa belanja galeri lolos 39/40. Selalu memotong 1 menghasilkan 40/40 pasar sehat dan 0/40 yang menjaga kas. S0 membebaskan 61,6% penjualan. Potongan dihitung ulang setiap pekan, termasuk jika saldo turun lagi.

Transaksi pasar antarorang mencakup 64,5% transaksi uang rata-rata dan 81,8% nilai gabungan. Batas OQ-022 tetap memakai jumlah transaksi. Pembebasan dapat mengundang penundaan penjualan. T10 juga memberi alasan mengatur urutan transaksi. Uji ini tidak memodelkan manipulasi tersebut.

### Pemeriksaan dan reproduksi

Dari root, jalankan `node drafts/simulasi-ekonomi/minat-rendah/periksa.mjs`. Tambahkan `--ulang` untuk mereproduksi seluruh arsip secara berurutan dan membandingkan isinya tanpa menulis hasil baru. Untuk satu kelompok, jalankan `node drafts/simulasi-ekonomi/minat-rendah/simulasi.mjs utama-S0 --cocok`. Nama kelompok mengikuti nama arsip tanpa .json.gz. Acuan asumsi lengkap ada di `parameter.json`, `beku.json` dan impor dari simulasi sebelumnya. Pembekuan memakai berkas eksklusif. Tidak ada penalaan setelah validasi.
