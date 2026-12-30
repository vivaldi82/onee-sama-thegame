# Catatan eksperimen TASK-023

Semua parameter baru merupakan usulan Phase 2 di [parameter.json](parameter.json). Nilai lain mengikuti [TASK-022](../lanjutan/parameter.json), termasuk keenam ambang TASK-021 dan rumus penalti. Makin kecil penalti, makin sedikit pelanggaran menurut rumus itu. Satu kasus lolos hanya jika keenam syarat terpenuhi bersama.

## 1. Kelayakan sebelum pencarian

Untuk mengalahkan upah, tiap pasangan profesi dan keahlian perlu sedikitnya satu produksi pembanding dan satu penjualan hasilnya. Pasar 10 pemain memuat 10 pasangan, pasar 50 dan 100 masing-masing 25. Master dan Legendary sama-sama menjual L3 (GAME-062/459). Artinya minimal 5, 10 dan 10 unit L3 harus laku per pasar, bahkan jika menjual satu unit sudah menutup seluruh biaya kelompok.

[Hitungan mundur](kelayakan.json) mulai dari satu produksi per pasangan. Untuk tiap cabang, bulatkan kebutuhan bahan ke atas dalam satuan resep pemasok. Untuk alat, bagi jumlah pemakaian dengan umur penuh, bulatkan jumlah alat ke atas lalu hitung resep. Tambahkan kebutuhan kedua cabang. Ambil nilai terbesar antara kebutuhan ini dan jumlah produksi pembanding pada tahap itu. Ulangi sampai dasar. Kalikan dengan energi resep. Ini batas bawah bersyarat dengan stok kosong, masukan tepat satu tahap di bawah dan alat dapat dipakai bersama tanpa kehilangan kapasitas. Belum termasuk bahan dan energi untuk jasa, kegagalan, kehadiran atau perebutan alat. L1 sebenarnya boleh memakai tingkat lebih tinggi (GAME-208/461).

| Model | Umur alat termasuk perbaikan | Energi minimum per profesi pada 10 pemain, urutan Miner, Blacksmith, Jewelcraft, Alchemy, Builder | Pada 50 dan 100 pemain |
|---|---:|---|---|
| Awal | 6 | 14 / 9 / 14 / 14 / 9 | 17 / 10 / 17 / 17 / 10 |
| TASK-022 A | 6 | 12 / 27 / 17 / 46 / 27 | 15 / 33 / 21 / 58 / 30 |
| C, dihitung setelah penalaan | 8 | 9 / 18 / 9 / 9 / 18 | 10 / 20 / 10 / 10 / 20 |

Kapasitas maksimum per profesi selama lima pekan adalah 24 × 5 × jumlah pemain profesi, yakni 240, 1.200 dan 2.400 energi. Batas energi saja belum membuktikan keenam syarat bisa terpenuhi. Ada beberapa batas yang lebih ketat.

- Pada A, laba lintas Alchemy per energi bahkan bila semua laku adalah (14 − 4 − 10 − (25 + 14 + 2)/6)/2 = −3,42. Upah Beginner 1. Tanpa hadiah alat atau bahan, harga dan resep itu menggagalkan insentif di pasar campuran.
- Pada C, satu alat bisa memasok delapan produksi. Makin awet alat, makin sedikit penjualan pengganti. Bila Blacksmith atau Builder memproduksi 10 alat, minimal 6 harus terbeli. Penjualan keenam untuk pembeli yang sama pada satu jalur dan tahap perlu sedikitnya 40 pemakaian sebelumnya bila ia selalu memperbaiki sampai habis. Pembeli lain dan pemakaian akhir mengubah batas ini.
- Tanpa Builder, Miner dan Blacksmith tidak dapat memasok hasil lintas. Jalur lanjutan, boss dan Mahakarya terputus (GAME-210/321–331/938/976). Hanya bekerja lewat `work` meniadakan jual beli dan produksi. Kedua skenario pasti gagal. Kesetaraan bisa lolos ketika semua profesi sama-sama tidak menjual apa pun.
- Dengan saldo akhir pekan pertama B, hadiah terikat maksimal 0,05 B. Upah dan hadiah sesudah itu dikurangi seluruh biaya harus berada dalam ±0,20 B. Untuk sedikitnya 10% transaksi pasar, setiap sembilan transaksi lain perlu satu transaksi barang antarorang. Membatasi produksi bisa mengurangi penjualan serta biaya yang mengeluarkan uang dari ekonomi. Kas total profesi tanpa upah dan hadiah sama dengan negatif biaya. Semua profesi tidak mungkin sekaligus untung dalam ukuran kas itu, tetapi kesetaraan hanya membatasi selisih.

## 2. Harga dan perilaku

Harga paket satuan = potongan + 1 + pembulatan ke bawah dari (biaya resep + energi × upah pembanding) / jumlah hasil. Alat membebankan harga beli dan seluruh ongkos perbaikan dibagi umur dalam pemakaian (GAME-176–182/335). Upah acuan minimal sebesar upah pembuat dan pembanding tertinggi tahap itu. Dasar dan jasa memakai upah tertinggi. Jasa menutup harga maksimum bahan dasar. Dengan C, alat baru bertahan 3 pemakaian, lalu 1 mandiri, 3 setelah jasa dan 1 mandiri. Jasa Blacksmith 12 dan Builder 17. Setiap penawaran baru lolos pemeriksaan laba bila seluruh hasil resep laku.

C memakai satu masukan per jalur. Miner, Jewelcraft dan Alchemy menghasilkan dua unit dengan satu energi. Blacksmith dan Builder menghasilkan satu alat dengan dua energi. Pemain memilih stok cabang yang lebih sedikit dan berhenti saat kedua cabang mencapai dua kali jumlah produsen dikali hasil resep, per tahap. Niat awal tetap dihitung walau batal. Pemain mencari barang termurah pada cabang dan tahap pilihan. Untuk boss dan Mahakarya, mereka mengutamakan alat yang masih bisa dipakai, lalu tahap rendah dan cabang berstok banyak. Tidak ada jaminan bahwa kombinasi seluruh pembelian paling murah.

Harga penawaran baru naik bila ada pencarian hari ini atau kemarin, sebanding dengan bagian sasaran stok yang kosong. Harga paket bulat tidak berubah saat ditawarkan. Sinyal ini perkiraan minat, termasuk pencarian yang gagal. Tidak ada pesanan mengikat, penjualan sebagian paket, pembelian sistem, barter atau transaksi langsung (GAME-522–524/528–530/547–550/561–565). Pembelian jasa berlangsung seketika saat syarat terpenuhi. Stok pembuka alternatif berasal dari produksi sebelum pengamatan. Kas penjual menerima hasilnya, tetapi penjualan stok lama tidak menambah rasio laku produksi baru.

## 3. Penalaan pada lima benih lama

Setiap pilihan diuji pada 10, 50 dan 100 pemain, kecuali dua rotasi pasar kecil. Dari 8.680 kasus, 0 lolos. Prioritas pertama jumlah pasar sehat, kemudian rata-rata penalti TASK-022. Minat pemain, kehadiran, peluang menang, quest dan stok pembuka hanya diuji kepekaannya. Tidak ada penalaan dari benih validasi.

| Putaran | Hasil dan alasan |
|---|---|
| Kontrol | Penalti A 0,3108. Harga tetap berbasis biaya pada resep awal TASK-023 memberi 0,2577. Harga dari biaya aktual dan sinyal permintaan memberi 0,2407 dengan batas stok lama, 0,5007 dengan batas stok mengikuti permintaan. |
| Gabungan | Setelah percobaan pertama dengan batas adaptif saja mencapai 0,2413, ulangi pencarian berpasangan. Bandingkan titik awal dan 150 kombinasi acak pada dua cara membatasi stok. Terbaik 0,2407. |
| Perhalusan | Empat putaran masing-masing 48 tetangga dari tiga pilihan teratas, dua parameter berubah satu tingkat. Skor terbaik terkumpul 0,2407 → 0,2312 → 0,2312 → 0,2206. Tiga kelompok perubahan satu faktor berikutnya tidak memperbaiki hasil. |
| Perilaku pada resep C | Harga tetap 0,2604. Biaya aktual tanpa premi 0,2493. Dengan premi 0,2206. Batas produksi mengikuti sinyal 0,4635. Stok dasar satu atau dua unit per cabang per pemain 0,2465 atau 0,2773. Harga tetap memakai upah tertinggi dan masukan tepat satu tahap di bawah agar harga dapat diketahui di muka. |
| Kepekaan | Target quest 8 menghasilkan 0,2154, tetapi mengubah akses bahan langka. Tidak dipilih berdasarkan skor ekonomi saja. Hadiah 30 meloloskan 13/15 uji uang dibanding 15/15 tanpa hadiah. |
| Usulan GAME-461 | Izinkan masukan lebih tinggi untuk L2 dan L3 ketika masukan tepat gagal. Penalti 0,2266, uang 14/15. |
| Usulan GAME-179 | Hapus pemulihan jatah perbaikan mandiri setelah jasa. Penalti 0,2285, uang 15/15. Kedua aturan diuji sendiri-sendiri dan kalah dari C. |

## 4. Profesi keenam

Usulan Perakit mengambil logam Miner dan potong Jewelcraft. Cabang pelat menggantikan logam pada produksi Blacksmith. Cabang panel menggantikan potong pada produksi Builder. Perakit menghasilkan dua unit per energi. Jasa tetap memakai bahan lama. Boss dan Mahakarya membutuhkan tambahan hasil Perakit. Ini mengubah graf OS-LOOP-002 dan GAME-201/231/324–325/330–331/461/933–934/968–970. Tidak ada perubahan pada dokumen tersebut.

Urutan jumlah lolos di kedua tabel berikut ialah uang, event, pasar, barang, setara, insentif. Setiap perbandingan lima dan enam profesi memakai populasi serta lima benih identik. Jalur acak setelah keputusan pemain dapat berbeda.

| Pemain | Penalti lima | Penalti enam | Lolos lima | Lolos enam | Laku / target Perakit |
|---:|---:|---:|---|---|---|
| 10 | 0,2361 | 0,5508 | 5/5/5/0/0/0 | 0/5/5/0/0/0 | 46,1% / 11,1% |
| 50 | 0,2172 | 0,3257 | 5/5/5/0/3/0 | 5/5/5/0/0/0 | 59,1% / 42,3% |
| 100 | 0,2084 | 0,3261 | 5/5/5/0/5/0 | 5/5/5/0/0/0 | 59,3% / 43,7% |

Tolak susunan ini. Dua pemain per profesi memerlukan 12 pemain (OQ-019). Pada 10 pemain, Alchemy dan Builder masing-masing hanya memiliki satu orang. Memindahkan kekurangan ke Miner dan Jewelcraft atau ke Blacksmith dan Perakit memberi penalti 0,5527 dan 0,5345. Semua rotasi gagal batas uang. Hasil ini berlaku untuk graf Perakit yang diuji.

## 5. Validasi terpisah

Bekukan hanya C di [beku.json](beku.json). Gunakan sepuluh benih baru yang tidak ada di TASK-021/022. Ulangi awal, A, B dan C masing-masing pada 26 kombinasi ukuran dan skenario, lalu C dengan hadiah aktif pada enam kombinasi. Tidak ada kasus sehat dari 1.100. Berikut hasil C. Persentase menunjukkan rata-rata perubahan uang setelah pekan pembuka.

| Kelompok | Skenario | Uji | Jumlah lolos | Uang |
|---|---|---:|---|---:|
| validasi | campuran | 30 | 29/30/30/0/9/0 | 16,1% |
| validasi | baru | 30 | 30/30/0/0/2/0 | 15,3% |
| validasi | legendary | 30 | 24/30/30/0/0/0 | 18,3% |
| validasi | duaTingkat | 30 | 29/30/30/0/6/0 | 15,2% |
| validasi | ganda | 30 | 29/30/30/0/9/0 | 16,9% |
| validasi | work | 30 | 0/30/0/0/30/0 | 76,4% |
| validasi | harian | 30 | 29/30/30/0/9/0 | 16,1% |
| validasi | jarang | 30 | 30/30/30/0/20/0 | 3,7% |
| validasi | timpang | 10 | 0/10/10/0/0/0 | 29,2% |
| validasi | kosong | 10 | 0/10/0/0/0/0 | 38,6% |
| eventAktif | campuran | 30 | 29/30/30/0/14/0 | 16,7% |
| eventAktif | harian | 30 | 7/10/30/0/13/0 | 26,8% |

C melewati batas uang pada 10 pemain dengan benih 18013. Dari 250 kelompok L3 di pasar seimbang, semua memproduksi, 134 tidak menerima uang penjualan dan sisanya belum menutup biaya beserta upah. Pada 10 pemain hanya 10 unit L3 terjual di sepuluh uji, jauh di bawah kebutuhan minimum 50. Harga memberi laba jika semua laku, tetapi pembeli jarang membutuhkan L3. L1 bisa memakainya ketika pasokan lebih rendah habis. L2 dan L3 sendiri memerlukan tingkat tepat di bawah. Ujian dan progresi tidak dimodelkan. Belum ada bukti bahwa semua kombinasi lima profesi mustahil.

## Reproduksi

Dari folder ini, jalankan `node simulasi.mjs` lalu `node periksa.mjs`. Opsi `--penalaan` dan `--validasi` memisahkan tahap. Skrip mencocokkan pilihan dengan berkas beku sebelum validasi. Arsip `penalaan.json.gz` dan `validasi.json.gz` berisi hasil per konfigurasi, skenario dan benih. JSON tanpa kompresi berisi ringkasan. Urutan `goods` ialah produksi termasuk hadiah, keluar, sisa, terjual dan stok pembuka (nol bila tidak dicantumkan). Model baru memakai rumus TASK-022 untuk enam syarat tanpa mengubah ambang. Jumlah kasus mencakup pengulangan kontrol. Hasil tidak mengukur inflasi harga, perilaku pemain nyata atau keamanan akun.
