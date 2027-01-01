| Field | Nilai |
|---|---|
| Document ID | OS-UX-004 |
| Title | Web Admin UX Specification & Wireframes |
| Version | 0.11 |
| Status | Draft |
| Owner | Vivaldi (Product Owner) |
| Created | 2026-12-31 |
| Last Updated | 2027-01-01 |
| Approved By | Belum ada |
| Related ADR | ADR-016 |
| Related CR | CR-012, CR-013, CR-016, CR-017 dan CR-021 sampai CR-025. CR-019 belum ditulis |
| Supersedes | Tidak ada |

# Rancangan situs dan aplikasi Owner

## 1. Kedudukan dan cakupan

Dokumen ini memuat halaman pemain di situs dan halaman Owner di aplikasi Windows terpisah ([CR-016](../15-change-requests/CR-016-aplikasi-owner-terpisah.md)). Kedudukan draf mengikuti [OS-UX-001 bagian 1](OS-UX-001_Discord-UX-Specification.md#1-kedudukan-draf). Arah layout berasal dari [catatan situs](../01-product/website-layout-notes.md) dan lingkup rilis dari OS-MVP-001.

Gambar kotak di bawah menunjukkan isi dan urutan, bukan ukuran atau gaya akhir. Contoh memakai `...` untuk data supaya tidak dibaca sebagai angka permainan.

Aplikasi Owner hanya berjalan di laptop dan memakai layanan admin yang tidak dapat dicapai dari internet (SEC-010). Situs tidak memiliki halaman Owner, tautan ke sana atau pesan yang menyebut keberadaannya. Panel staf di situs dibuat setelah rilis pertama. Layar Ringkasan dan gaya aplikasi Owner diatur OS-UX-005.

## 2. Peta halaman

| Tempat | Halaman | Akses |
|---|---|---|
| Situs | Landing page | Semua orang |
| Situs | Beranda, Pasar, Tas, Toko, Profil, Cari pemain | Pemain yang masuk dengan Discord |
| Aplikasi Owner | Ringkasan, Ekonomi, Pemain, Kasus, Quest Onee-sama, Server, Fitur, Pengaturan, Log | Owner dengan login Discord dan PIN |

Menu aplikasi Owner disusun menurut pekerjaan:

1. Melihat keadaan: Ringkasan, Ekonomi.
2. Mengurus orang: Pemain, Kasus.
3. Menjalankan permainan: Quest Onee-sama, Server, Fitur, Pengaturan.
4. Memeriksa jejak: Log.

Menu berada di kiri (OQ-139). Kesembilan halaman selalu terlihat. Hak akses staf tidak muncul pada rilis pertama karena hanya ada Owner.

## 3. Aturan bersama

| Hal | Aturan |
|---|---|
| Ponsel | Halaman pemain dirancang mulai lebar 360 px. Navigasi utama berada di bawah: Beranda, Pasar, Tas, Toko dan Profil |
| Komputer | Navigasi situs berada di atas. Aplikasi Owner dirancang untuk jendela 1360 × 700 piksel |
| Ukuran sentuh | Tombol sedikitnya 44 px |
| Memuat | Kerangka bagian tetap tampil dengan tulisan Memuat |
| Kosong | Menyebut keadaan dan satu langkah berikutnya |
| Gagal | Menyebut data belum dimuat dan menyediakan Muat ulang. Data lama diberi waktu pembaruan |
| Transaksi | Tombol terkunci setelah ditekan. Hasil ditampilkan setelah server menjawab |
| Batas permintaan | Perubahan oleh pemain di situs berbagi jatah dengan command Discord. Perubahan di aplikasi Owner memakai jatah sendiri. Membaca halaman tidak memakai jatah. Pesan penolakan menyebut sisa tunggu (SEC-009) |
| Sebelum setuju | Beli, pasang permintaan dan penuhi permintaan menampilkan potongan pasar dan pihak yang menanggungnya, sama seperti di Discord |
| Data pemain lain | Hanya isi profil publik yang dikirim ke peramban, termasuk saat alamat halaman dibuka langsung |
| Papan ketik | Semua kontrol dapat dicapai dengan Tab, dengan garis fokus yang jelas |
| Status | Selalu ditulis dengan kata, tidak hanya warna |

### Gerakan

Arahan PO (2027-01-01 10:22): "Ok saya melihat UI Animation yang kelihatannya bagus untuk kamu pelajari, [...] install ini sebagai skill dan terapkan di UI Website dan Admin panel kita". Rujukannya [React Bits](https://github.com/DavidHDev/react-bits). PO meminta versi Pro diabaikan (10:24). Sketsa memakai polanya dengan kode sendiri. Gerakan aplikasi Owner ada di OS-UX-005 bagian 5.1.

| Saat | Gerakan | Pola asal |
|---|---|---|
| Pindah menu, tab atau pilihan | Latar merah anggur meluncur ke pilihan baru dan sedikit memipih di tengah jalan | PillNav, RubberSegment, GlideSelect |
| Saklar ditekan | Bulatan memanjang saat bergeser | SquishSwitch |
| Saldo berubah | Hanya digit yang berubah yang bergulir | Counter |
| Tombol menunggu server | Tombol menyusut menjadi lingkaran dengan putaran, lalu hasilnya ditampilkan | SlideCommit, StatusMark |
| Hadiah diambil | Kelopak mawar menyebar sekali dari tombol | ClickSpark |
| Baris berkurang atau berpindah | Baris lain bergeser ke tempat barunya | AnimatedList |
| Kabar singkat | Garis menunjukkan sisa waktu. Kabar berhenti menghitung saat disorot dan dapat digeser ke bawah | SwipeToast |
| Kursor di atas kartu | Cahaya lembut mengikuti kursor | SpotlightCard |
| Gambar barang pada rincian | Miring mengikuti kursor. Barang bermutu tinggi mendapat satu kilatan saat dibuka | TiltedCard, GlareHover |
| Halaman sambutan dibuka | Judul muncul kata demi kata, satu kali | SplitText |

1. Gerakan menjawab tindakan pemain atau menunjukkan perubahan keadaan. Tidak ada gerakan hiasan yang berulang terus. Putaran pada tombol berhenti saat server menjawab.
2. Perubahan kecil berlangsung 0,12 sampai 0,34 detik. Kemunculan isi paling lama 0,65 detik. Kelopak hadiah dan kilatan barang boleh sampai 0,9 detik karena tidak menutupi isi. Kurvanya `cubic-bezier(.18,.78,.22,1)`.
3. Angka dan tombol langsung bisa dibaca dan dipakai. Tidak ada angka yang dihitung naik dari nol.
4. Utamakan gerak posisi, ukuran skala dan `opacity`, karena ringan untuk ponsel. Perubahan lebar hanya untuk tombol yang sedang menunggu, dan gerak latar hanya untuk kilatan barang.
5. Pada mode gerak minimal semua gerakan mati, termasuk cahaya dan kemiringan yang mengikuti kursor, dan hasil akhirnya langsung tampil. Kabar yang diusap tetap mengikuti jari. Arti keadaan tidak boleh bergantung pada gerakan.
6. Latar WebGL atau kanvas, efek kursor, teks berjalan dan teks berkedip tidak dipakai karena berat atau mengganggu bacaan.
7. Kepala halaman dan menu tampil lebih dahulu, lalu isinya menyusul pada tugas berikutnya supaya pembukaan di ponsel tidak tersendat.
8. React Bits berlisensi MIT dengan Commons Clause. Kodenya boleh dipakai di dalam situs dan aplikasi, tetapi komponennya tidak boleh dijual atau dibagikan ulang sebagai pustaka. Komponen yang memerlukan pustaka tambahan, misalnya `motion` atau `gsap`, perlu alasan tertulis dan persetujuan PO (RULEBOOK §5.12).

Pola yang cocok tetapi belum dipakai: HoldButton untuk tindakan Owner yang tidak dapat dibatalkan, FuseButton untuk waktu membatalkan, Stepper untuk penyerahan tiga langkah dan ActivityRibbon untuk grafik panjang.

### Arah warna

Product Owner sudah memilih dasar gelap polos dengan merah anggur dan aksen burgundi. Nilai berikut disetujui sebagai titik awal contoh visual (OQ-134) dan memenuhi batas kontras.

| Peran | Warna | Pasangan dan kontras terhitung |
|---|---|---|
| Latar | `#161616` | |
| Permukaan kotak | `#202020` | |
| Teks utama | `#F2E8DC` | 14,95:1 di latar, 13,46:1 di kotak |
| Teks kedua | `#B8ADA3` | 8,22:1 di latar, 7,41:1 di kotak |
| Tombol utama | `#722F37` dengan teks utama | 7,97:1 |
| Garis penanda dan fokus | `#B4485A` | 3,46:1 di latar, 3,12:1 di kotak. Tidak dipakai untuk teks biasa |
| Peringatan | `#E0A94A` | 8,57:1 di latar, 7,71:1 di kotak |
| Berhasil | `#7FB58A` | 6,89:1 di kotak |

Batas yang dipakai adalah 4,5:1 untuk teks biasa dan 3:1 untuk garis penanda. Satu tombol merah saja tampil sebagai tindakan utama di setiap bagian. Tema terang, banner dan tema halaman tidak termasuk rilis pertama. Jenis huruf dipilih bersama contoh visual setelah arah ini disetujui.

## 4. Halaman pemain

[Sketsa interaktif](../../drafts/situs-pemain/situs-pemain.html) memperlihatkan halaman di bagian ini beserta keadaan khususnya: akhir pekan, barang titipan tidak dijual, aksi ditolak, pasar atau papan ditutup, perawatan dan akun dibatasi. Angka dan nama di dalamnya hanya contoh. Bila sketsa berbeda dari dokumen ini, dokumen ini yang diikuti.

### 4.1 Landing page

```
+--------------------------------------------------+
| [NAMA PERMAINAN]              Masuk dengan Discord|
| Sambutan singkat                                 |
| Lima profesi yang saling membutuhkan             |
| [Undang ke server]  [Lihat cara bermain]         |
+--------------------------------------------------+
| Cara bermain: pilih, buat, jual, beli            |
+--------------------------------------------------+
| Lima profesi, masing-masing dengan pembelinya    |
+--------------------------------------------------+
| Undangan masa uji: siapa yang boleh mengundang   |
+--------------------------------------------------+
```

- Undang ke server menjelaskan dua syarat FR-154 sebelum membuka Discord.
- Pengunjung yang belum memiliki profil diarahkan ke `/start`, karena pilihan profesi berjalan di Discord.
- Halaman tidak menampilkan jumlah pemain, testimoni atau klaim lain yang belum terbukti.

### 4.2 Beranda

```
+--------------------------------------+
| Sapaan Onee-sama                     |
| Langkah berikutnya: ...              |
| [Tombol langkah itu]                 |
+--------------------------------------+
| Energi hari ini ...  Minggu ini ...  |
| Kerja berikutnya: ...                |
+--------------------------------------+
| Hadiah siap diambil                  |
| Harian, tanggal ... untuk ... [Ambil]|
| Hari ke-n, sampai ...         [Ambil]|
+--------------------------------------+
| Titipan hari ini                     |
| 2 ... atau 2 ... buatan pemain lain  |
|                       [Lihat titipan]|
+--------------------------------------+
| Baru selesai                         |
| Laku: barang ... uang bersih ...     |
| Terpenuhi: permintaan ... waktu ...  |
+--------------------------------------+
```

Satu langkah berikutnya dipilih menurut urutan berikut. Urutan ini USULAN.

1. Quest pemula belum selesai.
2. Hadiah siap diambil.
3. Cerita belum dijawab.
4. Ujian tersedia.
5. Energi dan jeda memungkinkan bekerja.
6. Lihat pasar.

Langkah yang hanya berjalan di Discord menyebut command yang harus dipakai.

- Energi menampilkan jatah harian dan mingguan pada hari kerja. Pada akhir pekan hanya jatah mingguan yang tampil. Bila energi kurang, halaman menyebut jatah yang membatasi dan waktu terisinya menurut WIB.
- Setiap hak hadiah harian tampil di baris sendiri dengan tanggal dan profesi penerima EXP. Pemain memilih urutan pengambilannya. Hak ini tidak hangus. Kemajuan target hari ini tampil terpisah dari hak yang sudah siap.
- Hadiah tujuh hari menyebut batas pengambilannya, yaitu pergantian hari WIB. Tanggal, urutan dan profesi diperiksa lagi saat tombol ditekan. Setelah hadiah ketujuh, baris ini hilang.
- Titipan hari ini tampil setelah quest pemula selesai (FR-159). Pop up-nya memuat profesi pembuat, tahap, hadiah dan waktu berakhir, lalu dua langkah: pilih barang dan pilih benda koleksi. Alur, barang yang ditolak dan pergantian profesi mengikuti [OS-UX-001 bagian 8.5](OS-UX-001_Discord-UX-Specification.md#85-titipan-harian). Langkah terakhir mengulang tahap, pembuat, EXP, tingkat akhir benda dan keterangan tanpa Rosa Coins. Cari di pasar membuka Pasar dengan jenis dan tahap yang sudah terisi. Hasilnya disaring menurut jenis barang dan hanya memuat buatan pemain lain, sehingga Kristal tidak ikut menampilkan Kristal potong. Mengetik di kolom pencarian mengembalikan pencarian biasa. Setelah diserahkan, kartunya menyebut waktu titipan berikutnya. Titipan tidak masuk daftar langkah berikutnya karena kartunya sudah memiliki tombol dan boleh dilewati.
- Pilihan benda pada titipan berisi set bulan ini. Setelah keenam bendanya penuh, pilihan itu berganti menjadi benda dari set lama dengan judul nama setnya, termasuk benda yang belum dimiliki, yang dimulai dari tingkat 1. Bila semua set penuh, langkah ini diganti keterangan bahwa titipan hanya memberi EXP (CR-025). Benda yang sudah di tingkat tertinggi tampil tanpa dapat dipilih (GAME-709, CR-024).
- Akun yang diblokir permanen melihat sebab blokir dan cara mengajukan satu banding lewat `/report appeal`. Setelah banding masuk, keterangannya berganti menjadi sedang ditinjau. Setelah banding ditolak, keterangannya menyebut keputusan itu. Tawaran mengajukan banding tidak tampil lagi pada kedua keadaan. Bila ada lebih dari satu keputusan blokir, situs menampilkan daftarnya: waktu, keadaan dan apakah banding masih dapat diajukan. Keputusan yang dibatalkan tetap terlihat sebagai sudah dibatalkan, dan akun tetap diblokir selama satu keputusan masih berlaku (PO 2027-01-01, OQ-169). Tombol yang mengubah nilai tidak tampil (GAME-822).
- Baru selesai memuat barang laku dan permintaan yang terpenuhi. Isinya tetap ada walaupun kabar DM dimatikan, dan membukanya tidak mengirim DM lagi.

Product Owner memutuskan hadiah tujuh hari dapat diambil di Discord dan situs (OQ-138). FR-106 belum menyebut kanalnya, sehingga penegasannya disiapkan lewat CR-019. Sebelum CR itu disahkan, baris ini hanya mengarahkan ke `/quest`. Sketsa menggambarkan keadaan setelah CR-019, yaitu dengan tombol Ambil di situs.

### 4.3 Pasar dan papan permintaan

```
+------------------------------------------+
| [Barang dijual] [Papan permintaan] [Milikku] |
| Cari barang ...   Tahap ...   Mutu ...   |
+------------------------------------------+
| Nama barang x jumlah                     |
| Buatan ... | tahap ... | mutu ...        |
| Harga paket ...          [Lihat paket]   |
+------------------------------------------+
```

- Rincian, formulir dan persetujuan di semua halaman muncul sebagai pop up di tengah layar laptop (PO, 2027-01-01 09:54), bukan panel di sisi kanan. Pada ponsel, isinya naik dari bawah layar selebar layar. Pop up ditutup lewat tombol silang, Escape atau ketukan di luarnya.
- Lihat paket membuka cabang, tahap, asal, potongan yang ditanggung penjual dan tombol Beli paket ini. Hasil lanjutan menyebut tingkatnya. Mutu hanya tampil pada alat dan struktur.
- Potongan pasar, jumlahnya, penanggungnya dan uang bersihnya tampil sebelum pemain membeli, menjual, meminta atau menyerahkan. Persentasenya sama setiap pekan dan dibulatkan ke atas (GAME-063). Harga yang tidak lebih besar daripada potongannya ditolak (FR-020).
- Alat dan struktur dibedakan lewat nomor seri, sisa pemakaian dan pembuat pada daftar, pilihan, konfirmasi dan Milikku. Barang yang bukan buatan pemain menyebut asalnya di tempat yang sama.
- Barang umum dari Toko boleh dijual lagi di pasar (OQ-151). Label Barang Toko tampil pada kartu, daftar jualan dan tas, dan tetap ada setelah barangnya berpindah pemilik. Rincian paket menyebut bahwa barang itu tidak bisa dipakai untuk pekerjaan lanjutan, ujian, permintaan atau titipan Onee-sama.
- Harga, jumlah dan bayaran hanya menerima angka bulat. Titik diterima sebagai pemisah ribuan yang letaknya benar, sehingga `1.500` sah dan `1.5` ditolak tanpa mengubah stok atau saldo.
- Penolakan setelah persetujuan menyebut sebab, akibat pada barang dan uang, serta langkah berikutnya. Isian formulir tetap ada bila penolakannya berupa batas permintaan (SEC-009).
- Papan permintaan menempatkan permintaan Onee-sama paling atas dengan hadiah, sisa kuota dan tenggat. Permintaan barang hanya menerima alat yang belum pernah dipakai. Bila pemain hanya punya yang terpakai, kartunya menyebut sebab itu dan tombol Serahkan tidak tampil (GAME-553).
- Penuhi permintaan membuka tiga langkah: periksa syarat, pilih unit yang cocok sampai jumlahnya lengkap, lalu setujui penyerahan. Permintaan tetap dapat dipenuhi walaupun pemintanya sudah keluar dari server.
- Permintaan pekerjaan dari Onee-sama menampilkan hitungan, tanpa tombol Serahkan. Satu pekerjaan hanya dihitung untuk satu permintaan yang cocok. Permintaan yang dipilih diberi tanda Sedang dihitung, dan permintaan lain memiliki tombol Hitung untuk ini (FR-074). Tanpa pilihan, tanda itu ada pada permintaan cocok yang paling dulu berakhir. Pilihan berlaku sampai diubah, atau sampai permintaannya terpenuhi atau ditutup (CR-025). Pekerjaan yang sudah tercatat tidak berpindah. Pilihan di situs dan Discord sama.
- Formulir permintaan mewajibkan mutu minimal untuk alat dan struktur. Kolom itu tidak ada untuk barang tanpa mutu.
- Milikku memuat penawaran dan permintaan aktif, masa tersisa serta tombol Tarik.
- Jual barang dimulai dari Tas atau Milikku. Pasang permintaan dimulai dari papan permintaan.
- Bila fitur dimatikan, daftar tetap dapat dibaca. Tombol transaksi hilang, dan sisa tenggat yang dihentikan tetap terlihat. Tarik tersedia untuk penawaran dan permintaan milik akun tanpa pembatasan, selama maintenance tidak aktif (FR-153).

### 4.4 Tas

```
+--------------------------------------+
| [Bahan] [Alat] [Hiasan] [Ruang belajar] |
| Cari ...                             |
+--------------------------------------+
| Nama x jumlah       Terkunci/Terikat |
| Tahap ...  (alat: mutu, pemakaian)   |
+--------------------------------------+
| Rincian: pembuat, seri, asal         |
| [Jual] [Kunci/Buka kunci]            |
| [Pecah tumpukan] [Satukan]           |
+--------------------------------------+
```

Satukan hanya tampil bila ada tumpukan dengan jenis, cabang, tahap, tingkat, pembuat, asal, kegunaan dan ikatan yang sama. Alat, struktur dan barang tambahan Builder tetap satu per satu (GAME-155), sehingga tidak memiliki tombol Pecah atau Satukan. Barang yang terkunci sekaligus terikat menampilkan kedua status. Buka kunci melepas kunci yang dipasang pemain, sedangkan ikatan permanen tetap ada. Hiasan selalu terikat pada akun dan tidak punya tombol Jual (GAME-715).

Tombol yang tidak tersedia digantikan keterangan sebabnya. Barang terikat tidak memiliki tombol Jual. Barang yang sedang ditawarkan mengarah ke Milikku. Memakai barang untuk pekerjaan, bengkel atau praktik tetap dilakukan di Discord.

Menghancurkan barang, saringan profesi pada pencarian pemain dan peringatan khusus alat hampir habis masih berada di Idea Backlog. Ketiganya tidak digambar.

### 4.5 Toko

Tiga bagian tampil terpisah: Barang umum, Koleksi dan Hiasan (FR-079, FR-160).

| Bagian | Isi |
|---|---|
| Barang umum | Bekal belajar di paling atas dengan harga, EXP dan status sudah dipakai hari ini. Di bawahnya harga satuan barang umum, sisa jatah hari ini dan batas penggunaannya |
| Koleksi | Nama set bulan ini, tanggal pergantian, sisa jatah hari ini dan semua benda beserta tingkat yang dimiliki. Pemain memilih bendanya sendiri. Rincian menyebut tingkat sesudah pembelian. Benda di tingkat tertinggi tidak punya tombol beli, dan jumlah yang melewatinya ditolak (GAME-712). Set lama tidak dijual. Bila keenam benda penuh, rinciannya menyebut bahwa titipan harian menaikkan benda dari set lama |
| Hiasan | Harga dan status sudah dimiliki. Hiasan yang sudah dimiliki tidak punya tombol beli (UC-027). Pilihan dapat berganti, sedangkan yang sudah dibeli tetap dimiliki. Rincian menyebut bahwa hiasan terikat pada akun sebelum pembelian (GAME-715) |

Hiasan adalah nama yang dilihat pemain untuk kosmetik. Setiap pembelian memakai satu konfirmasi berisi jumlah, total harga dan sisa jatah. Bila jumlahnya melebihi sisa jatah, tidak ada yang terbeli. Pratinjau pada profil sendiri membantu pemain sebelum membeli, tetapi masih USULAN dari catatan situs. Tidak ada edisi musiman. Set koleksi yang berganti setiap bulan mengikuti GAME-712.

### 4.6 Profil dan pencarian

```
+--------------------------------------+
| (Foto profil Discord)                |
| Nama | gelar                         |
| Level pemain | profesi aktif | tingkat|
| Level tiap profesi                   |
| Koleksi: benda dan tingkatnya        |
| [Atur profil]  hanya milik sendiri   |
+--------------------------------------+
```

- Level pemain dan level profesi memakai label terpisah.
- Koleksi tampil di profil sendiri dan profil pemain lain (GAME-714), termasuk benda dari set lama. Benda yang belum dimiliki tidak ditampilkan di sini.
- Profil sendiri memuat pencapaian ujian tiap profesi, EXP yang tertahan dan jalan ke ruang belajar. Bila level profesi berhenti di 50, sisa EXP yang disimpan tetap terlihat.
- Profil sendiri menambahkan pilihan gelar, kosmetik, bahasa dan pemberitahuan. Gelar dan kosmetik dapat dilepas lewat pilihan Tanpa gelar dan Tanpa kosmetik. Saldo tampil di Beranda dan kepala halaman, tidak pada profil publik.
- Pencarian memuat satu kolom nama dan menampilkan semua yang cocok. Setiap hasil membuka profil publik orang itu. Hasil memuat nama, foto dan profesi aktif supaya dua nama yang sama dapat dibedakan.
- Pemain yang tidak ditemukan dan pengunjung yang belum masuk mendapat pesan sesuai OS-UX-003.
- Penggunaan foto profil Discord **menunggu** daftar data pribadi Phase 9.

## 5. Aplikasi Owner

Nama permission di seluruh bagian ini **menunggu Phase 9**. Tabel hanya menyebut wewenang yang dibutuhkan, dan server tetap wajib memeriksanya.

### 5.0 Membuka aplikasi

| Keadaan | Yang tampil |
|---|---|
| Belum masuk | Satu tombol, Masuk dengan Discord. Akun selain Owner ditolak tanpa menampilkan data |
| Sudah masuk, PIN belum diisi | Kolom PIN. Tidak ada angka atau nama pemain di belakangnya |
| Lama tidak dipakai | Layar terkunci dan PIN diminta lagi. Pembaruan angka otomatis tidak dihitung sebagai pemakaian. Isian formulir yang belum dikirim tetap ada setelah PIN benar |
| PIN salah | Sisa percobaan sebelum terkunci. Setelah terkunci, waktu dibuka kembali tampil dan Owner menerima DM |
| Lupa PIN | Keterangan bahwa PIN diatur ulang lewat perintah di mesin server. Aplikasi tidak memiliki tombol atur ulang |
| Layanan admin mati | Pesan untuk memeriksa server dan tombol Coba lagi |

Panjang PIN, lama tidak dipakai dan lama terkunci memakai nilai awal SEC-011 yang dikunci di Phase 9. Isian yang bertahan setelah PIN benar adalah USULAN.

### 5.1 Ringkasan

Susunan, rumus dan keadaan layar ini mengikuti OS-UX-005. Tabel berikut hanya mencatat wewenang dan sumbernya.

| Hal | Isi |
|---|---|
| Data | Kasus menunggu, termasuk dugaan akun ganda yang belum diputuskan, maintenance atau fitur mati, uang beredar serta uang masuk dan keluar per hari |
| Tindakan | Membuka halaman terkait |
| Wewenang | Baca ringkasan ekonomi dan kasus |
| Sumber | FR-143, FR-158, FR-161, UC-010 |

Peringatan lonjakan uang menunggu ambang Telemetry Phase 7. Jumlah pemain online dan inflasi pada sketsa Desember belum punya definisi di SRS, sehingga belum ditampilkan. FR-143 sudah mendefinisikan pemain aktif tujuh hari per profesi.

### 5.2 Ekonomi

| Hal | Isi |
|---|---|
| Data | Pemain aktif dan pendapatan rata-rata tujuh hari untuk tiap profesi. Harga rata-rata menurut jenis, tahap, tingkat dan mutu |
| Kosong | belum ada data, dibedakan dari nol |
| Keterangan cara hitung | Periodenya tujuh hari menurut WIB. Pemain aktif dan pendapatan dibagi menurut profesi yang aktif saat kejadian. Harga rata-rata adalah jumlah harga pembelian sebelum potongan dibagi jumlah unit yang terjual dari penawaran |
| Tab | Uang, Profesi, Harga pasar dan Barang laku. Isi dan rumusnya ada di OS-UX-005 |
| Tindakan | Mengurutkan dan membaca keterangan cara hitung |
| Wewenang | Baca ekonomi |
| Sumber | FR-143, UC-010 |

### 5.3 Pemain

```
+------------------------------------------------------------+
| Cari nama atau ID Discord ...                              |
+------------------------------------------------------------+
| Nama | ID | status | profesi | saldo                       |
| [Ringkasan] [Barang] [Riwayat uang] [Statistik] [Sanksi]   |
|                                                            |
| [Koreksi saldo] [Koreksi barang] [Batasi akun]             |
+------------------------------------------------------------+
```

| Bagian | Data | Tindakan | Wewenang | Sumber |
|---|---|---|---|---|
| Ringkasan | Progres, saldo, pembatasan aktif | Tidak ada | Baca profil pemain | FR-151, UC-018 |
| Barang | Unit, asal, ikatan, penawaran | Koreksi barang | Baca dan koreksi persediaan | FR-146, UC-013 |
| Riwayat uang | Entri ledger dengan saringan waktu dan jenis | Hanya baca | Baca ledger | FR-005, UC-019 |
| Statistik | Jumlah pemakaian tiap command sepanjang waktu di semua server, termasuk command baca dan pemakaian yang ditolak | Hanya baca | Baca statistik | FR-149, UC-016 |
| Sanksi | Urutan pelanggaran, masa dan kasus terkait | Bekukan untuk pemeriksaan, cabut pembekuan. Sebelum pencabutan, halaman menyebut pembatasan lain yang masih berlaku | Batasi akun | FR-115, FR-152, UC-020 |
| Koreksi saldo | Selisih terbukti, saldo sebelum dan sesudah, kasus | Tambah atau kurangi | Koreksi saldo | FR-145, UC-012 |

Kedua koreksi mengikuti bagian 6.1. Bila uang atau barang sudah berpindah ke pemain lain, halaman menautkan riwayat perpindahannya, sisa selisih dan entri kompensasi yang sudah ada. Bila saldo atau stok sasaran tidak cukup, tidak ada penarikan sebagian. Bila selisihnya sudah nol, tombol koreksi tidak tersedia. Koreksi tidak memulihkan hak hadiah yang sudah dipakai.

### 5.4 Kasus

```
+------------------------------------------------------------+
| [Keluhan dan banding] [Dugaan akun ganda] [Pelanggaran]    |
+-----------------------------+------------------------------+
| Daftar kasus                | Cerita pemain                |
| pengirim, waktu, status     | Bukti dan riwayat terkait    |
|                             | [Terima] [Tolak]             |
+-----------------------------+------------------------------+
```

| Jenis | Tindakan | Yang tampil sebelum konfirmasi |
|---|---|---|
| Keluhan | Tolak, atau terima lalu lanjut ke koreksi yang tertaut | Selisih terbukti dan akibatnya. Putusan kasus dan hasil koreksi tampil sebagai dua status terpisah |
| Banding | Kabulkan atau tolak, juga setelah masa penangguhan berakhir | Sanksi, sisa masa bila ada, urutan setelah putusan dan pembatasan lain yang tetap berlaku. Pada blokir permanen, layar menyebut bahwa ini satu-satunya banding atas keputusan itu, keputusan blokir lain yang masih berlaku, saldo dan barang yang tersisa, serta penawaran yang tidak dipasang lagi (GAME-822). Bila dikabulkan, pelanggaran keluar dari hitungan dan catatannya tetap ada. Bila keputusan blokir lain masih berlaku, konfirmasi dan hasilnya menyebut bahwa akun tetap diblokir (OQ-169) |
| Pelanggaran | Nyatakan tidak terbukti, tangguhkan, atau blokir permanen bila memenuhi syarat | Urutan pelanggaran, masa 1, 7 atau 30 hari, serta akibat pada pasar |

Keadaan akun pada kasus pelanggaran:

| Keadaan kasus | Akun | Pilihan Owner |
|---|---|---|
| Masih dugaan | Dibekukan bila sedang diperiksa | Nyatakan terbukti atau tidak terbukti |
| Terbukti, pelanggaran pertama sampai ketiga | Ditangguhkan 1, 7 atau 30 hari penuh | Tangguhkan |
| Terbukti, pelanggaran keempat atau berikutnya | Tetap dibekukan sampai ada putusan | Blokir permanen, atau tangguhkan 30 hari sejak putusan |
| Terbukti memasok akun lain, untuk akun pemasok | Diblokir permanen setelah putusan | Blokir permanen pada kasus pertama (GAME-829) |
| Terbukti dan paling parah, sejak pelanggaran pertama | Tetap dibekukan sampai ada putusan | Blokir permanen, atau sanksi menurut urutan pelanggarannya. Pilihan kedua adalah tafsir, karena FR-116 tidak menyebutnya |

Blokir permanen menarik penawaran dan permintaan yang masih terbuka. Transaksi yang sudah selesai tidak berubah.

Setiap putusan memakai dua konfirmasi, termasuk penolakan keluhan dan banding (FR-158). Pemain baru dikabari bahwa penggantian sudah masuk setelah koreksinya tersimpan dan cocok dengan bukti.

Saat maintenance, kasus baru tetap masuk dan dapat dibaca. Tombol keputusan, penggantian dan pencabutan sanksi terkunci dengan keterangan bahwa kasus ditindak setelah maintenance (FR-150). Kasus yang masuk selama maintenance diberi tanda.

Tombol blokir permanen tidak tersedia pada dugaan yang belum terbukti. Wewenang: baca dan putuskan kasus. Sumber: FR-116 sampai FR-118, FR-120, FR-123, FR-158 dan UC-025.

#### Dugaan akun ganda

Tab ini memuat hasil pemeriksaan harian (FR-161, UC-028). Aplikasi tidak menindak akun sebelum Owner memutuskan.

```
+------------------------------------------------------------+
| Pemeriksaan terakhir pukul ...                             |
| Kuat dugaan                                                |
|   Nama akun | menerima bersih ... dari n akun    [Periksa] |
| Perlu dilihat                                              |
|   Nama akun | menerima bersih ... dari n akun    [Periksa] |
+------------------------------------------------------------+

Pop up kasus
+-----------------------------+------------------------------+
| Ringkasan akun penerima     | [ ] Pemasok 1  [Lihat bukti] |
| Pelanggaran sebelumnya      | [ ] Pemasok 2  [Lihat bukti] |
| Keluarga atau akun ganda?   | [Nyatakan terbukti]          |
|                             | [Bekukan] [Tutup kasus]      |
+-----------------------------+------------------------------+
```

| Hal | Isi |
|---|---|
| Urutan | Kuat dugaan lebih dahulu. Dalam tiap golongan, urut menurut nilai bersih yang diterima |
| Bukti tiap pemasok | Nilai yang diberikan dan dibalas, harga dibanding penjualan sejenis, bagian kerja dan produksi, jumlah hari belanja pribadi, jeda pembelian, jam bermain dan urutan bermain terhadap akun utama. Semua transaksi dua arah yang membentuk totalnya dapat dibuka, masing-masing dengan waktu, nilai dan nomor catatan. Jumlahnya sama dengan total yang tampil. Semuanya tertutup sampai Lihat bukti dibuka |
| Keterangan | Aplikasi tidak menindak akun di daftar ini. Akun yang sudah dibekukan Owner diberi tanda. Keluarga atau teman yang bermain dengan akunnya sendiri boleh berdagang (GAME-825, GAME-830). Keluarga yang hanya bekerja untuk satu anggotanya dapat terlihat sama dengan akun ganda, sehingga Owner perlu bertanya lebih dahulu |
| Nyatakan terbukti | Aktif setelah sedikitnya satu pemasok dicentang. Layar menyebut akibat bagi setiap akun: pemasok yang dicentang diblokir permanen serta penawaran dan permintaannya ditarik, akun utama ditangguhkan 1, 7 atau 30 hari atau menunggu putusan Owner. Pemasok lain tidak terkena sanksi. Bila ada pembekuan selama pemeriksaan, layar menyebut nasibnya bagi tiap akun. USULAN: pembekuan pemasok yang tidak dicentang dicabut, dan pembekuan akun utama digantikan penangguhannya |
| Bekukan selama diperiksa | Mengikuti FR-115. Akun dan pemasok yang dibekukan disebut satu per satu |
| Tutup kasus | Kasus muncul lagi bila golongannya naik atau ada pemasok baru, beserta alasan penutupan sebelumnya (GAME-828) |
| Alasan | Wajib pada ketiga tindakan |
| Konfirmasi terakhir | PIN bila ada blokir permanen, konfirmasi biasa untuk pembekuan dan penutupan (bagian 6) |
| Nilai yang terbukti dipindahkan | Dikoreksi terpisah menurut bagian 6.1, setelah sanksi disahkan |
| Waktu pemeriksaan | Waktu pemeriksaan terakhir selalu tampil, juga bila tidak ada dugaan |
| Pemeriksaan gagal atau belum selesai | Daftar terakhir beserta waktunya |
| Bukti berubah sejak pop up dibuka | Nyatakan terbukti dan Tutup kasus ditolak tanpa perubahan apa pun (OS-DB-002). Pop up kembali ke bukti terbaru beserta pemberitahuan, centang pemasok dikosongkan, dan Owner membaca ulang sebelum memutuskan. Alasan yang sudah ditulis tetap ada, sedangkan PIN diisi lagi |
| Wewenang | Baca dan putuskan kasus. Akun lain tidak menerima isi atau ambang, dan percobaannya dicatat |
| Sumber | FR-115 sampai FR-118, FR-145, FR-146, FR-161, UC-028 |

Nilai ambang tidak ditulis di dokumen ini, di layar atau di pesan untuk pemain (GAME-831). Kuat dugaan tidak membuka tombol blokir tanpa pernyataan terbukti dari Owner.

### 5.5 Quest Onee-sama

| Hal | Isi |
|---|---|
| Data | Sisa anggaran minggu ini, permintaan aktif, pemenuhan, kuota dan tenggat |
| Formulir | Barang atau jumlah pekerjaan, syarat, hadiah, kuota, tenggat dan alasan. Untuk alat, tahap dan syarat belum pernah dipakai tampil di formulir, konfirmasi dan daftar aktif (GAME-553). Permintaan pekerjaan tidak memakai harga acuan |
| Tindakan | Pasang atau batalkan. Pembatalan meminta alasan, lalu konfirmasi. Permintaan yang sudah terpasang tidak dapat disunting |
| Pratinjau acuan | Nilai tengah harga satuan dari penjualan terakhir sebanyak `JUMLAH_ACUAN`, beserta jumlah penjual dan pembeli yang berbeda. Jumlah orang yang sedikit berarti acuannya berasal dari kelompok kecil. Bila penjualannya belum cukup, layar menyebut jumlah penjualan yang ada dan jenis harga penggantinya: harga sistem untuk barang Toko atau harga acuan untuk barang lain (GAME-554, FR-085). Jenis dan nilai per unitnya diulang pada konfirmasi |
| Pemeriksaan saat mengisi | Hadiah uang untuk barang tidak di bawah acuan per pemenuh. Hadiah untuk seluruh kuota muat di anggaran. Jenis hadiah diperbolehkan. Semua syarat yang gagal disebut bersamaan di bawah kolomnya masing-masing |
| Konfirmasi | Hadiah maksimum bila kuota penuh, sisa anggaran setelahnya, acuan harga yang dipakai serta jumlah penjual dan pembelinya |
| Setelah terpasang | Acuan dan hadiah tetap seperti saat dipasang. Pembatalan tidak menarik hadiah yang sudah diterima pemain. Anggaran yang dihitung saat dipasang tetap terpakai (GAME-555, usulan sementara OQ-152). Hasil setiap tindakan menautkan catatan log |
| Wewenang | Kelola quest Onee-sama |
| Sumber | FR-085 sampai FR-087, FR-155, UC-024 |

### 5.6 Server

| Hal | Isi |
|---|---|
| Data | Nama, ID, pemilik, status persetujuan dan keberadaan bot |
| Tindakan | Setujui lewat ID server atau cabut persetujuan |
| Konfirmasi | Pencabutan menyebut bot akan keluar dan data pemain tetap ada |
| Wewenang | Kelola persetujuan server |
| Sumber | FR-154, UC-023 |

### 5.7 Fitur

```
+------------------------------------------------------------+
| Maintenance seluruh permainan: Tidak aktif   [Aktifkan]    |
+------------------------------------------------------------+
| Fitur               Status       Terdampak                 |
| ...                 Aktif        ...          [Matikan]    |
+------------------------------------------------------------+
```

| Hal | Isi |
|---|---|
| Data | Status, waktu perubahan terakhir dan fitur yang bergantung |
| Tindakan | Aktifkan atau akhiri maintenance. Matikan atau nyalakan satu fitur |
| Konfirmasi | Akibat pada aksi baru, tenggat, penarikan dan fitur lain. Untuk maintenance, halaman menyebut bahwa keluhan dan banding tetap masuk dan keputusannya menunggu. Daftar fitur yang bergantung sudah tampil sebelum langkah pertama |
| Bila keduanya aktif | Tenggat berjalan lagi setelah maintenance dan penghentian fitur sama-sama berakhir. Waktu tumpang tindih dihitung sekali |
| Wewenang | Kelola maintenance dan kelola fitur, sebagai dua hak terpisah |
| Sumber | FR-150, FR-153, UC-017, UC-022 |

Daftar fitur menunggu OQ-126. Maintenance dipisahkan secara visual supaya tidak tertekan saat Owner ingin mematikan satu fitur.

### 5.8 Pengaturan

Owner melihat nama, nilai berlaku dan CR asal setiap pengaturan. Semuanya hanya baca pada rilis pertama. `JEDA_EVENT` belum tampil karena event ditunda. Angka ekonomi tetap berubah lewat CR. Wewenang: baca pengaturan. Sumber: FR-144.

### 5.9 Log

Log menampilkan waktu, pelaku, tindakan, sasaran, hasil dan alasan. Saringan mencakup rentang waktu, pelaku, tindakan dan hasil. Satu tindakan dapat memiliki beberapa catatan. Log membedakan tahap konfirmasi, percobaan ulang dan satu perubahan yang benar-benar berlaku, beserta rujukan ke entri kompensasinya. Tidak ada tombol ubah atau hapus. Wewenang: baca log admin. Sumber: FR-148 dan UC-015. Akses ke jejak yang lebih luas menunggu OQ-011.

## 6. Pengaman perubahan

Setiap perubahan nilai atau hak memakai urutan yang sama (FR-006, UC-021):

1. Owner mengisi perubahan dan alasan.
2. Halaman menunjukkan sasaran, keadaan sebelum dan sesudah, serta akibatnya. Belum ada yang berlaku.
3. Owner menekan tombol akhir yang menyebut tindakannya, misalnya Kurangi saldo sekarang.
4. Server memeriksa ulang izin, sesi dan data. Bila ada yang berubah, tindakan batal.
5. Halaman menampilkan hasil dan tautan ke log.

Kedua konfirmasi harus dilakukan akun yang sama untuk tindakan yang sama. Konfirmasi pertama tidak mengubah apa pun.

Tindakan berat memakai PIN sebagai konfirmasi kedua, bukan sebagai langkah tambahan (SEC-011). Tindakan berat adalah koreksi uang atau barang dan blokir permanen. Pada langkah 3, layar menampilkan ringkasan yang sama beserta kolom PIN. PIN salah tidak mengubah apa pun. Tindakan lain memakai dua konfirmasi biasa.

Fokus awal tidak ditempatkan pada tombol akhir. Menekan Enter pada formulir tidak boleh melewati langkah kedua.

### 6.1 Persetujuan koreksi

Koreksi saldo dan barang memerlukan satu persetujuan Owner sebelum kedua konfirmasi di atas. Ketiganya tampil sebagai langkah yang berbeda, walaupun pada rilis pertama dilakukan oleh orang yang sama.

1. Owner menyetujui isi koreksi: kasus, akun, arah, unit tertentu dan jumlah.
2. Pelaksana membuka koreksi dari persetujuan itu, mengisi alasan dan menekan konfirmasi pertama.
3. Pelaksana yang sama memasukkan PIN sebagai konfirmasi akhir. Server mencocokkan koreksi dengan persetujuannya. Unit atau jumlah yang berbeda memerlukan persetujuan baru.

## 7. Menunggu fase lain

| Hal | Menunggu |
|---|---|
| Alamat endpoint, pagination dan pembaruan data | Phase 8 |
| Nama permission, masa sesi, login ulang untuk tindakan berisiko dan data pribadi | Phase 9 |
| Ambang peringatan ekonomi | Phase 7 |
| Daftar fitur dengan tombol mati | OQ-126 |
| Jejak audit yang lebih luas | OQ-011 |
| Tambahan angka di Ringkasan dan Ekonomi | CR-020 |
| Klaim hadiah tujuh hari di situs | CR-019 |
