| Field | Nilai |
|---|---|
| Document ID | OS-UX-005 |
| Title | Onee-sama Owner Dashboard |
| Version | 0.13 |
| Status | Working Draft |
| Owner | Vivaldi |
| Created | 2026-12-31 |
| Last Updated | 2027-01-01 |
| Approved By | — |
| Related ADR | ADR-016 |
| Related CR | CR-016, CR-020 sampai CR-023 |
| Supersedes | — |

# Dashboard Owner

Rancangan layar Ringkasan pada aplikasi Owner. Dokumen ini eksplorasi Phase 10 dan belum boleh menjadi dasar kode. Batas angka menunggu Phase 7, sumber data menunggu Phase 6 dan hak akses menunggu Phase 9. Aplikasinya disahkan lewat CR-016, dan rancangan datanya ada di OS-ARC-001 §12.

Arahan PO (17:34): "Ok saya setuju menu di kiri, saya mau dashboard ini modern dan data driven sehingga saya tau signifikansi setiap angka dan impactnya terhadap ekonomi atau hal hal yang ada di game,".

Tanggapan PO atas sketsa pertama (17:59): "Terkait sketsa dashboard, banyak informasi, tapi malah jadi pusing". Versi 0.3 memindahkan penjelasan ke panel yang terbuka saat diklik dan tabel ke halaman Ekonomi.

Sketsa interaktif: [Sketsa dashboard Owner](https://claude.ai/artifact/SncLAKVSLmVb6cxRMfBoxa). Sumbernya ada di [`drafts/dashboard-owner/`](../../drafts/dashboard-owner/ringkasan.dc.html). Semua angka dan batas pada sketsa adalah contoh.

Versi 0.7 menerapkan hasil pemeriksaan Codex pada [TASK-059](../ai/tasks/TASK-059-periksa-dashboard-owner.md#hasil-diisi-pelaksana) dan keputusan OQ-022. Susunan dan gaya layar tidak berubah.

## 1. Aturan layar

1. Layar Ringkasan muat tanpa menggulir pada jendela aplikasi 1360 × 700 piksel. Layar ini hanya memuat empat bagian, dari atas ke bawah:
   - satu kalimat keadaan ekonomi beserta waktu perhitungan;
   - paling banyak tiga hal yang perlu diperiksa, masing-masing satu kalimat dan tombol Lihat;
   - empat kartu: uang beredar, uang masuk, uang keluar dan pemain aktif. Isinya angka, perubahan, gambar data kecil dan keadaan;
   - satu grafik uang masuk dan keluar per hari penuh.
2. Kartu atau tombol Lihat membuka pop up di tengah layar. Pop up memuat batas sehat, arti, dampak, hal yang bisa diperiksa, rincian dan cara menghitung. Rumus tetap tertutup sampai dibuka. Rincian selanjutnya ada di halaman Ekonomi, dengan tab Uang, Profesi, Harga pasar dan Barang laku. Uang di 10% pemain teratas, uang per pemain aktif, perbandingan uang keluar dengan uang masuk dan perputaran antarpemain ada di tab Uang.
3. Kalimat dampak memakai "dapat". Hal yang berubah bersamaan ditulis "pada waktu yang sama", tanpa menyebutnya sebagai penyebab. Kata "karena" tidak dipakai untuk menjelaskan perubahan angka. Kalimat hanya menyebut hal yang dihitung layar. Dugaan tentang alasan pemain, kelangkaan atau barang menumpuk diganti dengan hal yang perlu diperiksa.
4. Keadaan ditulis dengan kata: Perlu diperiksa, Dalam batas, Batas belum ada, atau Belum cukup data. Warna keadaan selalu disertai kata.
5. Semua kalimat berasal dari Message Catalogue dan dipilih menurut aturan tetap. Layar tidak mengarang penjelasan baru.
6. Dashboard hanya membaca. Tidak ada tombol yang mengubah ekonomi.

| Keadaan | Yang tampil |
|---|---|
| Batas sudah ada | Garis batas sehat di pop up. Jumlah masalah pada kalimat teratas hanya menghitung angka ekonomi di luar batas, sedangkan kasus pemain, termasuk dugaan akun ganda, tidak dihitung. Uang masuk, uang keluar dan perbandingan keduanya berasal dari arus yang sama, sehingga paling banyak dihitung satu masalah. Masalah diurutkan menurut jarak dari batas dibagi lebar batas. Batas satu sisi memakai nilai batas itu sebagai pembagi (OQ-147) |
| Batas belum ada | Naik atau turun tanpa penilaian. Batas 30% pada uang di 10% pemain teratas dan batas naik 20% pada uang per pemain aktif tetap tampil dan tetap dinilai, karena sudah ditetapkan PO (OQ-162). Perubahan diurutkan menurut persentase terbesar tanpa memandang arahnya. Arus uang diwakili uang masuk atau uang keluar, mana yang berubah lebih besar |
| Data masih sedikit | Nilai dan tulisan Belum cukup data, tanpa perubahan dan tanpa peringatan ekonomi. Kasus pemain tetap tampil bila ada. Garis sasaran tidak tampil. Grafik di Ringkasan muncul setelah satu pekan penuh. Tab Uang tetap menampilkan batang untuk hari yang sudah ada |
| Gagal memuat | Angka terakhir beserta waktu perhitungannya. Angka, grafik, pembanding dan isi pop up berasal dari perhitungan yang sama |

Rincian per profesi dan angka yang belum cukup data tidak masuk urutan di Ringkasan.

Rancangan data menghitung ulang angka hari ini paling cepat setiap 60 detik (OS-ARC-001 §12). Waktu perhitungan selalu tampil.

## 2. Angka yang sudah tercakup FR-143

Periode adalah 7 hari permainan terakhir termasuk hari ini, dimulai pukul 00.00 WIB hari pertama. M adalah jumlah semua saldo.

| Angka | Rumus | Sumber | Batas sehat |
|---|---|---|---|
| Uang beredar | M = jumlah saldo semua akun. Uang yang disisihkan dipisahkan dari saldo bebas dan beku sehingga setiap Rosa Coins dihitung sekali. Hadiah yang belum cair tidak ikut | Saldo dan sisihan, OS-ARC-001 §12 | Tidak dinilai sendiri. Lihat pertumbuhan pada §3 |
| Uang masuk per hari | Jumlah upah `work`, quest pemula, hadiah tujuh hari dan hadiah permintaan Onee-sama, saat uangnya cair | Ledger, OS-GDD-003 | Menunggu Phase 7 |
| Uang keluar per hari | Jumlah potongan pasar dan permintaan, pindah profesi, barang Toko, bekal belajar, benda koleksi serta hiasan profil, saat uangnya keluar. Pengembalian uang yang disisihkan tidak ikut | Ledger, OS-GDD-003 | Menunggu Phase 7 |
| Pemain aktif per profesi | Banyaknya akun berbeda yang bekerja sedikitnya sekali saat profesi itu aktif | Riwayat pekerjaan, OQ-117 dan OQ-122 | Menunggu Phase 7. OQ-019 hanya menetapkan 2 pemain per profesi per server |
| Pendapatan rata-rata | Uang yang diterima dari pemain lain setelah potongan, ditambah hadiah uang permintaan Onee-sama, dibagi jumlah pemain aktif profesi itu. Penerimaan masuk ke profesi yang aktif saat uang diterima. Upah `work`, quest pemula, hadiah tujuh hari dan koreksi tidak ikut. Pengeluaran tidak dikurangkan | Ledger, FR-143, OQ-117 dan OQ-122 | Menunggu Phase 7. `TOLERANSI_PENDAPATAN` menilai pendapatan per energi, sehingga tidak dipakai di sini |
| Harga rata-rata | Jumlah harga sebelum potongan dibagi jumlah unit, menurut jenis, tahap, tingkat dan mutu. Semua pembelian dalam periode ikut, termasuk untuk praktik | Pembelian penawaran pasar, OQ-123 | Menunggu Phase 7 |

Kartu Uang beredar menampilkan pertumbuhan sejak awal periode. Kartu lain menampilkan perubahan terhadap pekan lalu. Pop up menyebutkan dasar perbandingannya.

Koreksi Owner bukan sumber atau pengeluaran permainan. Koreksi tampil terpisah agar perubahan uang tetap cocok:

`M akhir − M awal = uang masuk − uang keluar + koreksi`

Bila kedua sisi berbeda, layar menampilkan "Catatan uang tidak cocok" di urutan pertama. Masalah ini tidak menunggu batas Phase 7. M awal dan M akhir dibaca dari saldo, bukan dihitung dari arus yang sedang diuji.

FR-149 menghitung pemakaian perintah untuk setiap pemain. Angka itu tetap di halaman Pemain. Jumlah pemakaian seluruh pemain belum diminta dan tidak ditambahkan.

Potongan pasar memakai persentase yang sama setiap pekan (CR-021). Karena potongan dibulatkan ke atas pada setiap transaksi, perubahan jumlahnya berasal dari nilai penjualan serta jumlah dan pembagian transaksinya. Pada contoh 5%, dua paket seharga 10 dipotong 2, sedangkan satu paket seharga 20 dipotong 1. Saran pemeriksaan membandingkan hal itu dan tidak menyebut tarif. Layar memakai label "Potongan pasar dan permintaan pemain" karena keduanya digabung. Barang umum, bekal belajar, benda koleksi dan hiasan dari Toko tampil terpisah. Titipan mengeluarkan barang dari permainan tanpa memindahkan uang Onee-sama, jadi tidak muncul pada uang masuk atau keluar.

## 3. Tambahan dari CR-020

PO menyetujui bagian ini lewat [CR-020](../15-change-requests/CR-020-dashboard-dan-ukuran-ekonomi.md) pada 2027-01-01. Kriteria ujinya ada di FR-143. Batas sehat dan syarat data cukup tetap menunggu Phase 7.

### Turunan dari data yang sama

| Tambahan | Rumus | Batas sehat |
|---|---|---|
| Perubahan mingguan | (periode ini − periode sebelumnya) ÷ periode sebelumnya. Bila pembanding nol, tulis "belum ada pembanding" | Tidak ada |
| Pertumbuhan uang | (M sekarang − M awal periode) ÷ M awal periode. Bila M awal nol, tampilkan jumlahnya | Menunggu Phase 7, RSK-002 |
| Uang keluar dibanding uang masuk | Total uang keluar ÷ total uang masuk selama periode. Bila uang masuk nol, tampilkan kedua jumlah tanpa persentase | Menunggu Phase 7 |
| Rincian sumber dan tujuan uang | Jumlah menurut setiap baris uang di OS-GDD-003 yang aktif pada rilis pertama | Tidak ada |
| Penanda di grafik | Waktu quest Onee-sama, maintenance, tombol fitur atau pengaturan berubah menurut audit | Tidak ada |
| Batas, arti, dampak dan saran | Teks tetap untuk setiap angka dan arah perubahan | Dari Economy Design Document |

Periode sebelumnya digeser tepat 7 hari dan berhenti pada jam yang sama. Pada pukul 16.40, hari kedelapan ke belakang juga hanya dihitung sampai 16.40. Tanpa penyesuaian ini, periode berjalan dibandingkan dengan periode yang lebih panjang. Kenaikan tampak lebih kecil atau berubah menjadi penurunan. Pada data uji TASK-059, uang masuk naik 55,56% bila dihitung sampai jam yang sama, tetapi hanya 3,70% terhadap hari penuh.

### Angka baru

PO memilih "Tambahkan keduanya" pada 2026-12-31 17:59 untuk barang buatan yang laku dan uang di 10% pemain teratas. Perputaran antarpemain menyusul setelah PO memutuskan OQ-022 pada 20:57.

| Angka | Rumus | Mengapa berguna | Yang belum pasti |
|---|---|---|---|
| Barang buatan yang laku, per profesi | Unit buatan periode ini yang sudah dibeli atau diserahkan untuk permintaan ÷ unit yang dibuat periode ini. Setiap unit dihitung sekali meski dijual ulang, sehingga hasilnya paling tinggi 100%. Stok lama dan barang sistem tidak ikut. Tanpa produksi, tampilkan "belum ada data" | Memperlihatkan seberapa banyak hasil kerja yang sampai ke pemain lain (RSK-019). Uang dan jumlah pemain tidak menunjukkannya | Asal unit harus tetap tercatat setelah tumpukan dipecah, digabung atau berpindah. Barang yang dibuat menjelang akhir periode punya lebih sedikit waktu untuk laku. Angka ini tidak menunjukkan stok yang tersisa |
| Uang di 10% pemain teratas | Saldo 10% akun aktif terkaya ÷ saldo semua akun aktif, dengan jumlah akun dibulatkan ke atas. Himpunan akun aktif dibentuk ulang pada setiap periode | OQ-040 meminta konsentrasi uang diukur. Batas sehat paling banyak 30% ditetapkan PO (OQ-162, ECO-209) | Pada kurang dari 30 akun, kelompok ini hanya 1 sampai 3 orang |
| Perputaran antarpemain | Nilai Rosa Coins dari pemain ke pemain ÷ nilai semua Rosa Coins yang berpindah, selama 7 hari permainan. Pasar, permintaan pemain dan jual langsung dihitung sebesar uang yang diterima. Pembaginya adalah pembilang ditambah uang masuk dan uang keluar. Uang yang disisihkan atau dikembalikan dan koreksi tidak ikut. Jumlah transaksi antarpemain tampil di sampingnya | Mengukur sasaran 10% di OS-CHT-001 (OQ-022) | Sasaran sedikitnya 10% sudah diputuskan PO. Syarat data cukup menunggu Phase 7. Jual langsung belum ada pada rilis pertama |
| Uang per pemain aktif | Saldo pemain aktif dibagi jumlah pemain aktif, dibanding nilai yang sama 120 hari permainan sebelumnya (ECO-211) | Memperlihatkan apakah uang menumpuk pada pemain yang masih bermain. Batas sehat naik paling banyak 20% ditetapkan PO (OQ-162). Di atas itu, Owner memeriksa menurut OS-ECO-001 §5 | Saldo bebas, beku dan yang disisihkan dijumlahkan. Saldo akun tidak aktif tidak dihitung |

Garis 60% pada sketsa memakai sasaran penjualan Builder dari simulasi. PO belum menetapkannya sebagai batas permainan. Garis itu hanya tampil pada baris Builder.

### Data yang diperlukan dari Phase 5 dan 6

Ringkasan harian pada OS-ARC-001 §12 belum cukup untuk angka berikut:

- saldo dan keanggotaan akun aktif pada jam pembanding, untuk uang di 10% pemain teratas;
- jumlah saldo dan jumlah pemain aktif 120 hari permainan sebelumnya, untuk uang per pemain aktif;
- waktu produksi, profesi pembuat dan penyerahan pertama setiap unit, untuk barang yang laku;
- satu waktu hitung yang sama untuk saldo, ledger, pekerjaan dan audit.

## 4. Kapan data cukup

| Angka | Usulan syarat |
|---|---|
| Perubahan mingguan | Ekonomi sudah berjalan sejak pukul 00.00 pada hari pertama periode sebelumnya, yaitu 14 hari permainan termasuk hari ini |
| Harga rata-rata | Rata-rata selalu tampil. Perubahannya dinilai bila jumlah pembelian minimum tercapai pada kedua periode, menunggu Phase 7. Syarat ini terpisah dari `JUMLAH_ACUAN` pada FR-085 |
| Pendapatan dan barang laku per profesi | Jumlah pemain aktif minimum, menunggu Phase 7 |
| Uang di 10% pemain teratas | Sedikitnya 30 akun aktif (OS-ECO-004 §2, ECO-209). Di bawah itu nilainya tetap tampil dengan tulisan Belum cukup data, dan batas 30% tetap terlihat |
| Uang per pemain aktif | Hari ke-180, karena pembanding paling awal ialah hari ke-60. Sebelum itu nilainya tetap tampil dengan tulisan Belum cukup data |
| Perputaran antarpemain | Jumlah transaksi minimum, menunggu Phase 7 |

Nilai dibandingkan dengan batas sebelum dibulatkan untuk tampilan. Nilai yang tepat pada batas sehat masih sehat, misalnya tepat 30% pada uang di 10% pemain teratas (OS-ECO-004 §1).

Profesi tanpa pemain aktif menampilkan "belum ada data", sedangkan pemain aktif tanpa penerimaan menghasilkan nol (FR-143).

## 5. Tampilan

- Menu berada di kiri dengan sembilan halaman OS-UX-004, masing-masing dengan ikon.
- Arahan PO (18:20): "ok ini lebih nyaman dibaca, paling perlu dipercantik lagi UI nya agar terlihat modern". Susunan dan isi layar tetap. Hanya gayanya yang berubah.
- PO menilai gaya ini "cukup baik" (19:01). Gaya pada sketsa `drafts/dashboard-owner/ringkasan.dc.html` menjadi acuan untuk halaman lain di aplikasi Owner. Batas sehat, rumus dan dua angka tambahan tetap mengikuti §2 sampai §4.
- Warna dasar mengikuti OQ-134. Setiap kartu punya warna tetap dengan gradasi gelap dan tulisan terang: merah anggur `#8E3444` untuk uang beredar, merah mawar `#B0465C` untuk uang masuk, cokelat pasir `#7D6450` untuk uang keluar dan abu keunguan `#55434A` untuk pemain aktif. Garis grafik memakai `#F59AAA` untuk uang masuk dan `#D5C0A8` untuk uang keluar.
- Warna di luar tiga warna OQ-134 ikut diterima PO sebagai bagian dari gaya ini. Warna kartu tidak menunjukkan baik atau buruk. Kartu yang perlu diperiksa mendapat garis tepi kuning `#F2BE63`.
- Hiasan mawar kertas berlapis di kanan atas merujuk pada nama Rosa Coins. Gambarnya SVG di dalam halaman, tanpa berkas gambar, dan diabaikan pembaca layar.
- Grafik kecil menempel di dasar kartu. Grafik utama memakai garis halus dan menampilkan angka hari itu saat ditunjuk.
- Gerakan mengikuti §5.1.
- Keadaan memakai label gelap dengan tanda dan kata: hijau untuk Dalam batas, kuning untuk Perlu diperiksa.
- Huruf memakai Segoe UI, Sitka dan Georgia yang sudah ada di Windows, sehingga tidak menambah ukuran aplikasi (NFR-012).
- Tidak ada animasi pembuka seperti pada video contoh. Dari video itu diambil menu kiri, kartu berwarna, ikon dan grafik di layar pertama. Claude hanya melihat gambar diamnya.

### 5.1 Gerakan

Arahan PO (19:01): "Tetap perhatikan Animasinya agar saya tetap nyaman menggunakannya sebagaimana kamu mengurus web calc-it-out". Tempo dan kurva utama diambil dari kode web Calc It Out. Nilai pop up dan grafik disesuaikan untuk aplikasi ini. Luncuran menu, cahaya kartu dan garis pandu mengikuti pola React Bits dengan kode sendiri. Aturan pemilihan dan lisensinya ada di [OS-UX-004, Gerakan](OS-UX-004_Web-UX-and-Wireframes.md#gerakan).

Panel kanan diganti pop up di tengah pada 2027-01-01 karena PO tidak menyukai rincian di sisi kanan pada situs (09:54). PO belum menilai perubahan ini di aplikasi Owner.

| Saat | Gerakan | Lama |
|---|---|---|
| Aplikasi dibuka | Empat kartu dan grafik naik 9 px berurutan, tanpa memudar | 0,41 detik, jeda 45, 80 dan 115 milidetik |
| Aplikasi dibuka | Garis grafik muncul dari kiri ke kanan | 0,62 detik |
| Pindah halaman atau tab | Isi muncul dan naik 10 px | 0,36 detik |
| Tab Barang laku dibuka | Batang memanjang dari kiri | 0,45 detik |
| Pop up dibuka | Pop up membesar dari 96% di tengah layar, latar meredup | 0,29 dan 0,22 detik |
| Pop up dibuka | Penanda batas bergeser ke tempatnya dan batang rincian memanjang | 0,5 dan 0,45 detik |
| Pop up ditutup | Pop up dan latar memudar | 0,15 detik |
| Pilihan menu atau tab berganti | Latar merah anggur meluncur ke pilihan baru | 0,34 detik |
| Kursor di atas kartu atau tombol Lihat | Naik 2 px | 0,24 detik |
| Tombol ditekan | Mengecil ke 96,5%, kartu ke 98,5% | 0,24 detik |
| Kursor di atas kartu | Cahaya lembut mengikuti kursor | 0,24 detik untuk muncul |
| Kursor di atas grafik | Keterangan hari muncul dan garis pandu meluncur ke hari itu | 0,18 dan 0,2 detik |

- Satu kurva untuk gerakan masuk, tekan dan geser: `cubic-bezier(.18,.78,.22,1)`.
- Angka langsung terbaca saat aplikasi dibuka. Angka tidak dihitung naik dari nol.
- Pembukaan hanya terjadi sekali. Membuka dan menutup pop up tidak mengulang gerakan kartu atau grafik.
- Tidak ada gerakan yang berulang terus.
- Semua gerakan mati bila Windows diatur mengurangi animasi. Cahaya kartu dan garis pandu disembunyikan, sedangkan keterangan hari tetap muncul.
- Saat pop up dibuka, fokus pindah ke tombol Tutup dan Tab berputar di dalam pop up. Setelah ditutup, fokus kembali ke kartu atau tombol yang membukanya.

## 6. Open Questions

Pertanyaan tentang upah `work` sudah terjawab oleh FR-143: upah tidak termasuk pendapatan rata-rata. Memasukkannya memerlukan CR.

```
OPEN QUESTION (OQ-147): Bagaimana masalah dihitung dan diurutkan di Ringkasan?
Context : §1. Uang keluar dan perbandingannya dengan uang masuk dapat melewati batas bersamaan. Batas satu sisi tidak punya lebar.
Blocking: Tidak, tetapi perlu sebelum penilaian otomatis dibuat
Options : Arus uang dihitung satu masalah dan batas satu sisi dibagi nilai batasnya (saran Claude, dipakai di sketsa); setiap angka dihitung sendiri
Impact  : Jumlah masalah dan urutannya berbeda untuk data yang sama.
```
