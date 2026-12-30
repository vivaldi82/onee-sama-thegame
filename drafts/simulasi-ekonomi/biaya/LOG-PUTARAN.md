# TASK-026. Biaya produksi dan penjualan

Eksplorasi Phase 2. Claude menulis brief dan Codex menjalankan empat langkah di worktree ini. Semua perubahan angka dan kegiatan berstatus **USULAN ATURAN**. [Parameter](parameter.json), [kontrol](../kegiatan/beku.json), [model harga dan stok TASK-024](../permintaan/LOG-PUTARAN.md) dan [ambang asli](../parameter.json) menjadi acuan. Tidak ada keputusan GDD.

## 1. Mengapa produksi kalah dari upah

Codex mengulang gabungan TASK-025 untuk 30 pasar seimbang dengan benih 41011, 42013, 43019, 44021, 45007, 46021, 47017, 48017, 49003, 50021. Semua keluaran lama identik setelah mengeluarkan kolom tambahan rincian. Satu kelompok berarti satu profesi dan tingkat keahlian pada satu ukuran dan benih. Perubahan tingkat saat ujian bisa menambah kelompok. Produksi lintas, L1, L2, L3 dan L3 berturut-turut menjadi pembanding Beginner hingga Legendary (GAME-062, GAME-461). Hanya penjualan aktual yang memberi penerimaan (GAME-523–524).

[CSV per kelompok gagal](kelompok-gagal.csv) memuat diagnosis dan validasi campuran seimbang. Saring asal TASK-025, pekan 5, modal 0 untuk 281 kegagalan awal. Kolom rugi mengukur kekurangan terhadap upah untuk semua energi produksi pembanding. Nilai nol masih gagal. Kolom neto menghitung penerimaan setelah potongan dikurangi bahan dan alokasi alat, dibagi energi. Kolom nilai menjumlahkan harga penawaran sisa setelah potongan hipotetis. Nilai itu tidak masuk saldo. Kolom energiKurang, stokPenuh dan masukan menghitung percobaan produksi pembanding yang terhenti karena energi, batas stok atau ketersediaan dan keterjangkauan masukan. Satu akun dapat mencoba berulang kali.

| Profesi | Gagal | Kosong | Bruto | Bahan | Alat | Potongan | Upah | Kurang | Stok | Tambah | Pesanan |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Miner | 20 | 1 | 17,22 | 9,50 | 5,77 | 1,60 | 2,29 | 1,94 | 356 | 150 | 0 |
| Blacksmith | 78 | 0 | 10,57 | 5,24 | 3,00 | 0,42 | 2,94 | 1,03 | 542 | 301 | 0 |
| Jewelcraft | 33 | 1 | 18,00 | 10,52 | 4,85 | 1,64 | 2,62 | 1,63 | 757 | 294 | 0 |
| Alchemy | 40 | 3 | 18,48 | 10,59 | 4,87 | 1,67 | 2,73 | 1,38 | 785 | 283 | 0 |
| Builder | 110 | 3 | 10,97 | 10,23 | 0,00 | 0,37 | 2,85 | 2,48 | 1172 | 777 | 0 |

Kolom Bruto sampai Kurang memakai jumlah uang dibagi total energi kelompok gagal yang berproduksi. Kurang = bahan + alat + potongan + upah pembanding dikurangi bruto, sebelum pembulatan. Biaya alat membagi harga beli dan perbaikan nominal sepanjang siklus. Builder tidak memakai alat pada resep. Sebanyak 98 kelompok rugi, 175 menutup biaya tetapi tidak melampaui upah, 8 tidak menghasilkan sampel. Jika hanya potongan penjual dihapus, 70 kelompok akan unggul bila harga, pembelian dan biaya lain tetap. Ini hitungan pembukuan dan tidak mengubah model.

Stok menghitung unit tersisa. Tambah menunjukkan jumlah penjualan tambahan paling sedikit agar setiap kelompok bersampel unggul, mulai dari penawaran termahal. Perlu 1805 dari 3612 unit yang tersisa. Semua kelompok bersampel dalam diagnosis akan unggul jika seluruh hasilnya laku karena model memasang harga di atas biaya berikut upah. Ini batas optimistis, pembeli memilih yang termurah dan belum tentu ada. Pesanan menghitung penjualan kelompok melalui permintaan eksplisit yang terpenuhi (GAME-547–550), di luar pembelian langsung. Gabungan hanya membuka permintaan barang L3 nonalat. Nol pesanan terpenuhi tidak membuktikan tidak ada minat. Lihat detail.pesan, bayar dan kembali per pasar dalam arsip. Jangan menambahkan kehilangan penerimaan akibat stok ke biaya sekali lagi.

### Stok awal dan lama pengamatan

| Pekan | Stok | Kelompok | Rugi | Tertinggal | Kosong | Gagal | Tambahan | Selisih |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 5 | 0 | 606 | 98 | 175 | 8 | 281 | 1805 | 2,41 |
| 5 | 1 | 606 | 89 | 188 | 7 | 284 | 1731 | 2,51 |
| 10 | 0 | 606 | 58 | 199 | 4 | 261 | 1702 | 2,35 |
| 10 | 1 | 606 | 55 | 189 | 1 | 245 | 1515 | 2,40 |
| 20 | 0 | 606 | 32 | 157 | 4 | 193 | 984 | 2,70 |
| 20 | 1 | 606 | 31 | 152 | 1 | 184 | 912 | 2,80 |

Stok 1 berarti satu unit dasar per cabang per akun lama, disertakan dalam neraca awal tanpa penerbitan uang. Penjual menerima uang bila laku tetapi unit bawaan tidak dihitung sebagai produksi atau penjualan resep baru. Di sini Tambahan adalah unit, Selisih adalah rata-rata jarak kas antarprofesi per energi. Menambah stok awal tidak mengatasi kegagalan lima minggu. Memperpanjang waktu mengurangi kelompok gagal pada kedua kondisi tetapi tidak menghapusnya. Pemain memperkirakan pemakaian alat sampai akhir periode, sehingga mengubah lama pengamatan juga mengubah keputusan pembelian. Ini simulasi terpisah dengan benih sama. Hanya lima minggu tanpa stok awal dipakai untuk penilaian. Batas perubahan uang empat minggu tidak ditafsirkan untuk jangka panjang.

## 2. Penalaan sebelum validasi

Kontrol memakai gabungan latihan dan pameran, harga berdasarkan biaya, upah 1/2/3/5/6, potongan 1, hadiah 0, minat 65%. Lihat [keputusan pembelian dan risiko](../kegiatan/LOG-PUTARAN.md). Lima benih 17, 43, 89, 131, 211 berlaku di setiap ukuran. Tiap kasus menguji enam syarat dengan ambang asli. Peringkat mengutamakan jumlah pasar sehat, lalu rata-rata penalti TASK-022 yang lebih kecil. Penalti merata-ratakan kegagalan uang, event dan pangsa, bagian syarat barang yang gagal, bagian selisih kas di atas toleransi serta bagian kelompok gagal. Setiap pasar berbobot sama. Jumlah kelompok gagal gabungan memberi bobot lebih besar pada pasar besar.

Codex mengambil sampel kombinasi dengan pengacakan tetap. Setiap parameter punya peluang separuh untuk diundi dari daftarnya, selebihnya mengikuti induk. Tahap alat menyilangkan jumlah masukan, hasil, energi, tambahan harga dan daya tahan masing-masing pembuat alat. Tahap semua juga mengubah bahan, hasil, energi dan harga tiga pemasok karena kegagalan Blacksmith meningkat pada perbaikan lokal tahap pertama. Setiap tahap lokal mengubah satu parameter di sekitar maksimal 3 induk terbaik yang memenuhi uang, event dan pangsa. Pencarian tidak mencakup semua kombinasi. Beberapa kasus mengulang kondisi yang sama.

| Putaran | Varian | Indeks | Gagal | Barang | Setara | Penalti |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| kontrol | 1 | 0 | 146 | 7 | 1 | 0,1994 |
| alat | 110 | 58 | 108 | 0 | 2 | 0,1880 |
| alatLokal | 60 | 33 | 108 | 0 | 0 | 0,1773 |
| semua | 110 | 44 | 61 | 0 | 0 | 0,2022 |
| semuaLokal | 118 | 16 | 89 | 0 | 3 | 0,1730 |

Indeks mulai dari nol dalam [ringkasan penalaan](penalaan.json). Pemenang putaran bisa gagal syarat pemilihan. Di antara pilihan berbeda yang memenuhi uang, event dan pangsa pada seluruh pasar, A memakai peringkat utama. B meminimalkan kenaikan terburuk pada proporsi kelompok gagal per profesi dibanding kontrol, lalu jumlah kelompok gagal, lalu peringkat utama. Kandidat berbeda dari kontrol. Uji satu faktor tidak ikut memilih. Dari 6525 kasus penalaan termasuk rentang, tidak ada yang sehat.

| Model | Asal | Indeks | Gagal | Uang | Event | Pasar | Barang | Setara | Insentif | Penalti |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A | semuaLokal | 16 | 89/301 | 15 | 15 | 15 | 0 | 3 | 0 | 0,1730 |
| B | semua | 44 | 61/301 | 15 | 15 | 15 | 0 | 0 | 0 | 0,2022 |

### Angka [kandidat beku](beku.json)

| Model | Profesi | Masukan per jalur bahan | Energi | Hasil | Tambahan | Umur penuh | Biaya L3 | Harga L3 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Kontrol | Miner | 1 | 1 | 2 | 0% | n/a | 20,25 | 15 |
| Kontrol | Blacksmith | 1 | 2 | 1 | 0% | 8 | 20,25 | 34 |
| Kontrol | Jewelcraft | 1 | 1 | 2 | 0% | n/a | 19,00 | 14 |
| Kontrol | Alchemy | 1 | 1 | 2 | 0% | n/a | 19,00 | 14 |
| Kontrol | Builder | 1 + 1 | 2 | 1 | 0% | 8 | 26,00 | 40 |
| A | Miner | 1 | 1 | 2 | 0% | n/a | 19,60 | 14 |
| A | Blacksmith | 1 | 2 | 1 | 10% | 10 | 21,60 | 39 |
| A | Jewelcraft | 1 | 1 | 2 | 0% | n/a | 19,20 | 14 |
| A | Alchemy | 1 | 1 | 2 | 0% | n/a | 18,20 | 14 |
| A | Builder | 1 + 1 | 2 | 1 | 50% | 10 | 25,00 | 59 |
| B | Miner | 1 | 1 | 2 | 0% | n/a | 19,13 | 14 |
| B | Blacksmith | 1 | 2 | 1 | 50% | 12 | 21,13 | 53 |
| B | Jewelcraft | 1 | 1 | 2 | 0% | n/a | 18,33 | 14 |
| B | Alchemy | 1 | 1 | 3 | 25% | n/a | 17,33 | 11 |
| B | Builder | 1 + 1 | 1 | 1 | 50% | 8 | 23,00 | 47 |

| Profesi | Bahan | Alat | Biaya | Uji biaya | Energi | Hasil | Harga L3 | Uji harga |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Miner | 12 | 7,60 | 19,60 | 14,90–291,30 | 1 | 2 | 14 | 9–155 |
| Blacksmith | 14 | 7,60 | 21,60 | 14,60–206,83 | 2 | 1 | 39 | 13–220 |
| Jewelcraft | 14 | 5,20 | 19,20 | 13,13–129,67 | 1 | 2 | 14 | 9–132 |
| Alchemy | 13 | 5,20 | 18,20 | 13,50–198,75 | 1 | 2 | 14 | 9–265 |
| Builder | 25 | 0,00 | 25,00 | 20,00–454,00 | 2 | 1 | 59 | 18–369 |

Tabel kedua memakai A. Biaya dan harga dalam uang permainan. Harga acuan menghitung satu tahap masukan di bawah hasil, dengan upah tertinggi, sebelum premi kelangkaan. Biaya per resep mencakup bahan dan satu kali keausan alat bila diperlukan. Harga per unit dimulai dari potongan ditambah satu di atas pembulatan turun biaya dan upah energi dibagi jumlah hasil. Tambahan harga berlaku dari lintas sampai L3, dibulatkan ke satuan terdekat. Saat bertransaksi, pemain menggunakan biaya aktual dan upah sesuai tingkat dengan batas bawah per tahap, lalu premi kelangkaan hingga 15% sebelum pembulatan. Harga satuan berlaku juga untuk penjualan hasil resep massal per unit. Ini perilaku penjual sintetis, tanpa kewajiban harga pada GAME-522.

Kolom uji biaya dan harga menunjukkan minimum dan maksimum acuan L3 dari kontrol dan pencarian resep, tanpa uji upah, potongan atau hadiah terpisah. Harga mahal juga mencakup kombinasi yang gagal. Kebutuhan kedua jalur tetap (GAME-206–208, GAME-228, GAME-281–282, GAME-321–335, GAME-340). Alat baru dapat dipakai 2/3/4/5 kali sebelum perbaikan. Satu kali perbaikan profesi dan dua pemulihan mandiri masing-masing satu penggunaan memberi umur nominal penuh. Bonus dapat mengubah pemakaian aktual (GAME-161–165, GAME-176–183). Model tidak menguji semua ciri profesi GAME-231 seperti jeda Jewelcraft.

| Model | Faktor | Nilai uji | Lolos uang dan event di semua pasar |
| --- | ---: | ---: | ---: |
| A | upah | 1/2/3/5/6, 1/2/3/4/5, 2/3/4/5/6, 4/5/6/7/8, 8/9/10/11/12, 1/2/3/4/6, 1/2/4/5/6, 1/3/4/5/6 | 1/2/3/5/6, 1/2/3/4/5, 1/2/3/4/6, 1/2/4/5/6, 1/3/4/5/6 |
| A | biaya | 1, 2, 3, 4, 6 | 1 |
| A | batas | 0, 30, 60, 120, 240, 480, 960, 1920 | 0, 30, 60 |
| B | upah | 1/2/3/5/6, 1/2/3/4/5, 2/3/4/5/6, 4/5/6/7/8, 8/9/10/11/12, 1/2/3/4/6, 1/2/4/5/6, 1/3/4/5/6 | 1/2/3/5/6, 1/2/3/4/5, 1/2/3/4/6, 1/2/4/5/6, 1/3/4/5/6 |
| B | biaya | 1, 2, 3, 4, 6 | 1, 2 |
| B | batas | 0, 30, 60, 120, 240, 480, 960, 1920 | 0, 30, 60 |

Perubahan satu faktor dari kandidat dengan lainnya tetap. Biaya di sini potongan per transaksi. Batas adalah anggaran per permintaan, nol mematikan permintaan berbayar. Tidak ada rentang aman untuk seluruh syarat.

## 3. Validasi sesudah pembekuan

Benih baru 51001, 52009, 53017, 54013, 55021, 56003, 57037, 58013, 59011, 60013 terpisah dari semua benih simulasi terdahulu dan penalaan. Tidak ada pemilihan ulang. Kas mengukur aliran bersih di luar upah termasuk belanja, per energi produksi dan jasa. Kas negatif tidak berarti saldo negatif. Setara mensyaratkan selisih tertinggi dan terendah dalam satu pasar paling besar 1,02. Barang menuntut kedua cabang laku, sedikitnya 60% unit tiap profesi terjual dan 50% rencana non-dasar tercapai. Insentif menuntut setiap kelompok unggul.

| Minat | Model | Uang | Event | Pasar | Barang | Setara | Insentif | Gagal | Selisih | Penalti |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 65% | Kontrol | 30 | 30 | 30 | 9 | 1 | 0 | 283/611 | 2,68 | 0,2008 |
| 65% | A | 30 | 30 | 30 | 0 | 2 | 0 | 205/611 | 2,57 | 0,1796 |
| 65% | B | 29 | 30 | 30 | 0 | 0 | 0 | 133/611 | 3,58 | 0,2029 |
| 25% | Kontrol | 30 | 30 | 30 | 0 | 0 | 0 | 437/611 | 2,49 | 0,2430 |
| 25% | A | 30 | 30 | 30 | 0 | 2 | 0 | 381/611 | 2,29 | 0,2231 |
| 25% | B | 29 | 30 | 30 | 0 | 0 | 0 | 294/611 | 3,39 | 0,2507 |

Kolom syarat menghitung pasar yang memenuhi. Tabel berikut memisahkan ukuran, sepuluh pasar setiap baris. Boss menghitung pertarungan terlaksana dibanding rencana (GAME-933).

| Minat | Model | Pemain | Uang | Event | Pasar | Barang | Setara | Insentif | Gagal | Boss | Penalti |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 65% | Kontrol | 10 | 10 | 10 | 10 | 0 | 0 | 0 | 82/111 | 88/91 | 0,3045 |
| 65% | Kontrol | 50 | 10 | 10 | 10 | 3 | 0 | 0 | 111/250 | 554/554 | 0,1655 |
| 65% | Kontrol | 100 | 10 | 10 | 10 | 6 | 1 | 0 | 90/250 | 1119/1122 | 0,1323 |
| 65% | A | 10 | 10 | 10 | 10 | 0 | 0 | 0 | 84/111 | 86/88 | 0,3071 |
| 65% | A | 50 | 10 | 10 | 10 | 0 | 0 | 0 | 65/250 | 524/526 | 0,1404 |
| 65% | A | 100 | 10 | 10 | 10 | 0 | 2 | 0 | 56/250 | 1110/1110 | 0,0912 |
| 65% | B | 10 | 9 | 10 | 10 | 0 | 0 | 0 | 58/111 | 92/94 | 0,2967 |
| 65% | B | 50 | 10 | 10 | 10 | 0 | 0 | 0 | 48/250 | 527/527 | 0,1673 |
| 65% | B | 100 | 10 | 10 | 10 | 0 | 0 | 0 | 27/250 | 1120/1120 | 0,1448 |
| 25% | Kontrol | 10 | 10 | 10 | 10 | 0 | 0 | 0 | 94/111 | 88/91 | 0,3157 |
| 25% | Kontrol | 50 | 10 | 10 | 10 | 0 | 0 | 0 | 169/250 | 532/533 | 0,2097 |
| 25% | Kontrol | 100 | 10 | 10 | 10 | 0 | 0 | 0 | 174/250 | 1111/1111 | 0,2037 |
| 25% | A | 10 | 10 | 10 | 10 | 0 | 1 | 0 | 87/111 | 86/88 | 0,2957 |
| 25% | A | 50 | 10 | 10 | 10 | 0 | 0 | 0 | 150/250 | 545/546 | 0,2000 |
| 25% | A | 100 | 10 | 10 | 10 | 0 | 1 | 0 | 144/250 | 1099/1100 | 0,1737 |
| 25% | B | 10 | 9 | 10 | 10 | 0 | 0 | 0 | 81/111 | 92/94 | 0,3303 |
| 25% | B | 50 | 10 | 10 | 10 | 0 | 0 | 0 | 113/250 | 539/539 | 0,2235 |
| 25% | B | 100 | 10 | 10 | 10 | 0 | 0 | 0 | 100/250 | 1100/1100 | 0,1982 |

### Per profesi pada minat 65%

| Profesi | Kelompok | Kontrol | A | B | Laku kontrol | Laku A | Laku B | Kas A | Kas B |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Miner | 123 | 26 | 24 | 23 | 86,1% | 85,7% | 84,0% | -1,35 | -1,57 |
| Blacksmith | 124 | 82 | 66 | 25 | 66,7% | 58,9% | 51,8% | -1,67 | -0,73 |
| Jewelcraft | 121 | 29 | 37 | 24 | 84,7% | 83,7% | 84,8% | -1,28 | -0,93 |
| Alchemy | 122 | 30 | 34 | 6 | 84,0% | 83,4% | 67,0% | -1,36 | -1,56 |
| Builder | 121 | 116 | 44 | 55 | 56,0% | 47,0% | 45,3% | -0,94 | -2,99 |

Kontrol, A dan B menghitung kelompok gagal. Laku dan Kas memakai rata-rata antarpercobaan. Pada A, Jewelcraft dan Alchemy lebih sering gagal daripada kontrol. Pada B, jumlah gagal membaik di semua profesi tetapi kas Builder turun paling jauh. Kedua kandidat gagal ambang penjualan Builder di setiap pasar seimbang pada minat ini.

### Skenario buruk

Baru berarti pemula, legendary menyeragamkan tingkat, duaTingkat memasangkan Beginner dan Legendary, ganda menambah akun tiap profesi, work hanya mengambil upah, jarang menurunkan peluang mengambil upah, harian mempersingkat jeda event. Timpang dan kosong menguji kekurangan dan ketiadaan Builder pada 50 pemain. Harian tanpa hadiah mengulang kondisi tanpa permintaan berbayar. Tanda + menunjukkan uji tambahan dengan anggaran positif per permintaan. Nol dari 1920 kasus validasi sehat, termasuk kontrol dan kondisi berulang.

| Minat | Model | Kondisi | Uji | Uang | Event | Pasar | Barang | Setara | Insentif | Sehat |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 65% | Kontrol | baru | 30 | 30 | 30 | 30 | 0 | 1 | 0 | 0 |
| 65% | Kontrol | legendary | 30 | 23 | 30 | 30 | 0 | 0 | 0 | 0 |
| 65% | Kontrol | duaTingkat | 30 | 30 | 30 | 30 | 0 | 0 | 0 | 0 |
| 65% | Kontrol | ganda | 30 | 30 | 30 | 30 | 8 | 3 | 0 | 0 |
| 65% | Kontrol | work | 30 | 0 | 30 | 0 | 0 | 30 | 0 | 0 |
| 65% | Kontrol | harian | 30 | 30 | 30 | 30 | 9 | 1 | 0 | 0 |
| 65% | Kontrol | jarang | 30 | 22 | 30 | 30 | 0 | 3 | 0 | 0 |
| 65% | Kontrol | timpang | 10 | 0 | 10 | 10 | 0 | 0 | 0 | 0 |
| 65% | Kontrol | kosong | 10 | 0 | 10 | 0 | 0 | 0 | 0 | 0 |
| 65% | A | baru | 30 | 30 | 30 | 30 | 0 | 6 | 0 | 0 |
| 65% | A | legendary | 30 | 12 | 30 | 30 | 0 | 0 | 0 | 0 |
| 65% | A | duaTingkat | 30 | 30 | 30 | 30 | 0 | 0 | 0 | 0 |
| 65% | A | ganda | 30 | 30 | 30 | 30 | 0 | 1 | 0 | 0 |
| 65% | A | work | 30 | 0 | 30 | 0 | 0 | 30 | 0 | 0 |
| 65% | A | harian | 30 | 30 | 30 | 30 | 0 | 2 | 0 | 0 |
| 65% | A | jarang | 30 | 25 | 30 | 30 | 0 | 5 | 0 | 0 |
| 65% | A | timpang | 10 | 0 | 10 | 10 | 0 | 0 | 0 | 0 |
| 65% | A | kosong | 10 | 0 | 10 | 0 | 0 | 0 | 0 | 0 |
| 65% | B | baru | 30 | 30 | 30 | 30 | 0 | 0 | 0 | 0 |
| 65% | B | legendary | 30 | 0 | 30 | 30 | 0 | 0 | 17 | 0 |
| 65% | B | duaTingkat | 30 | 29 | 30 | 30 | 0 | 1 | 0 | 0 |
| 65% | B | ganda | 30 | 30 | 30 | 30 | 0 | 0 | 0 | 0 |
| 65% | B | work | 30 | 0 | 30 | 0 | 0 | 30 | 0 | 0 |
| 65% | B | harian | 30 | 29 | 30 | 30 | 0 | 0 | 0 | 0 |
| 65% | B | jarang | 30 | 30 | 30 | 30 | 0 | 2 | 0 | 0 |
| 65% | B | timpang | 10 | 0 | 10 | 10 | 0 | 0 | 0 | 0 |
| 65% | B | kosong | 10 | 0 | 10 | 0 | 0 | 0 | 0 | 0 |
| 25% | Kontrol | baru | 30 | 30 | 30 | 30 | 0 | 1 | 0 | 0 |
| 25% | Kontrol | legendary | 30 | 3 | 30 | 30 | 0 | 0 | 0 | 0 |
| 25% | Kontrol | duaTingkat | 30 | 30 | 30 | 30 | 0 | 3 | 0 | 0 |
| 25% | Kontrol | ganda | 30 | 30 | 30 | 30 | 0 | 0 | 0 | 0 |
| 25% | Kontrol | work | 30 | 0 | 30 | 0 | 0 | 30 | 0 | 0 |
| 25% | Kontrol | harian | 30 | 30 | 30 | 30 | 0 | 0 | 0 | 0 |
| 25% | Kontrol | jarang | 30 | 30 | 30 | 30 | 0 | 3 | 0 | 0 |
| 25% | Kontrol | timpang | 10 | 0 | 10 | 10 | 0 | 0 | 0 | 0 |
| 25% | Kontrol | kosong | 10 | 0 | 10 | 0 | 0 | 0 | 0 | 0 |
| 25% | A | baru | 30 | 30 | 30 | 30 | 0 | 6 | 0 | 0 |
| 25% | A | legendary | 30 | 2 | 30 | 30 | 0 | 0 | 0 | 0 |
| 25% | A | duaTingkat | 30 | 30 | 30 | 30 | 0 | 7 | 0 | 0 |
| 25% | A | ganda | 30 | 30 | 30 | 30 | 0 | 3 | 0 | 0 |
| 25% | A | work | 30 | 0 | 30 | 0 | 0 | 30 | 0 | 0 |
| 25% | A | harian | 30 | 30 | 30 | 30 | 0 | 2 | 0 | 0 |
| 25% | A | jarang | 30 | 30 | 30 | 30 | 0 | 4 | 0 | 0 |
| 25% | A | timpang | 10 | 0 | 10 | 10 | 0 | 0 | 0 | 0 |
| 25% | A | kosong | 10 | 0 | 10 | 0 | 0 | 0 | 0 | 0 |
| 25% | B | baru | 30 | 30 | 30 | 30 | 0 | 0 | 0 | 0 |
| 25% | B | legendary | 30 | 0 | 30 | 30 | 0 | 0 | 0 | 0 |
| 25% | B | duaTingkat | 30 | 29 | 30 | 30 | 0 | 0 | 0 | 0 |
| 25% | B | ganda | 30 | 29 | 30 | 30 | 0 | 0 | 0 | 0 |
| 25% | B | work | 30 | 0 | 30 | 0 | 0 | 30 | 0 | 0 |
| 25% | B | harian | 30 | 29 | 30 | 30 | 0 | 0 | 0 | 0 |
| 25% | B | jarang | 30 | 30 | 30 | 30 | 0 | 1 | 0 | 0 |
| 25% | B | timpang | 10 | 0 | 10 | 10 | 0 | 0 | 0 | 0 |
| 25% | B | kosong | 10 | 0 | 10 | 0 | 0 | 0 | 0 | 0 |
| 65% | Kontrol | campuran + 30 | 30 | 30 | 30 | 30 | 12 | 0 | 0 | 0 |
| 65% | Kontrol | harian + 30 | 30 | 20 | 10 | 30 | 12 | 2 | 0 | 0 |
| 65% | A | campuran + 30 | 30 | 30 | 30 | 30 | 0 | 2 | 0 | 0 |
| 65% | A | harian + 30 | 30 | 20 | 10 | 30 | 0 | 2 | 0 | 0 |
| 65% | B | campuran + 30 | 30 | 29 | 30 | 30 | 0 | 0 | 0 | 0 |
| 65% | B | harian + 30 | 30 | 20 | 10 | 30 | 0 | 1 | 0 | 0 |
| 25% | Kontrol | campuran + 30 | 30 | 30 | 30 | 30 | 0 | 0 | 0 | 0 |
| 25% | Kontrol | harian + 30 | 30 | 20 | 10 | 30 | 1 | 0 | 0 | 0 |
| 25% | A | campuran + 30 | 30 | 30 | 30 | 30 | 0 | 4 | 0 | 0 |
| 25% | A | harian + 30 | 30 | 20 | 10 | 30 | 0 | 3 | 0 | 0 |
| 25% | B | campuran + 30 | 30 | 27 | 30 | 30 | 0 | 0 | 0 | 0 |
| 25% | B | harian + 30 | 30 | 15 | 10 | 30 | 0 | 0 | 0 | 0 |

## 4. Kepekaan minat dan batas bukti

Pada benih yang sama, ketika minat turun dari 65% ke 25%, kelompok gagal A berubah dari 205 menjadi 381, B dari 133 menjadi 294. Model memakai satu undian minat untuk latihan dan pameran per akun lama yang memenuhi syarat. Kedua perubahan terjadi bersamaan. Hasil tidak mengukur minat koleksi secara terpisah dari keinginan memperoleh EXP. Nilai pribadi, antisipasi pembelian, kehadiran, harga dan perbaikan bersifat sintetis. Simulasi tidak membuktikan durasi sesi, pencegahan kolusi atau keseimbangan jangka panjang.

Tidak ada OPEN QUESTION baru. Penilaian stok GAME-062, pasokan ujian GAME-686/690/694, energi dan jeda GAME-970/379, OQ-022 dan OQ-030 mengikuti [catatan sebelumnya](../permintaan/LOG-PUTARAN.md). Register tetap. Putaran berakhir di sini.

### Reproduksi

Dari root worktree, jalankan perintah berikut dengan Node.js tanpa dependensi tambahan.

    node drafts/simulasi-ekonomi/biaya/simulasi.mjs
    node drafts/simulasi-ekonomi/biaya/periksa.mjs

Opsi --penalaan menjalankan diagnosis dan penalaan lalu menyimpan kandidat. Opsi --validasi membaca dan memeriksa pilihan beku dahulu. Arsip diagnosis.json.gz, penalaan.json.gz dan validasi.json.gz menyimpan hasil mentah. Setiap kasus berjalan dua kali dengan pemeriksaan harian, maksimal enam pekerja dengan cadangan CPU dan RAM. Pemeriksa membaca ulang arsip, mencocokkan kontrol, matriks, benih, pembelian, neraca, biaya, enam syarat, penalti dan laporan. Opsi --tulis membangun ulang CSV dan kedua laporan. [Ringkasan PO](HASIL-PAGI.md) merujuk hasil TASK-021–025 dari arsip masing-masing.
