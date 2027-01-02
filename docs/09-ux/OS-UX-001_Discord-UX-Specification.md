| Field | Nilai |
|---|---|
| Document ID | OS-UX-001 |
| Title | Discord UX Specification |
| Version | 0.11 |
| Status | Draft |
| Owner | Vivaldi (Product Owner) |
| Created | 2026-12-31 |
| Last Updated | 2027-01-02 |
| Approved By | Belum ada |
| Related ADR | Belum ada |
| Related CR | CR-016, CR-017, CR-018, CR-019 dan CR-021 sampai CR-025 |
| Supersedes | Tidak ada |

# Rancangan pengalaman di Discord

## 1. Kedudukan draf

Dokumen ini adalah eksplorasi Phase 10 untuk [lingkup rilis pertama](../01-product/OS-MVP-001_MVP-Scope-Baseline.md). Isinya belum boleh menjadi dasar kode.

| Masukan yang disyaratkan Phase 10 | Keadaan pada 2026-12-31 |
|---|---|
| GDD 1.0 atau lebih | Ada, OS-GDD-001 1.9 (CR-018) |
| MVP Scope Baseline | Ada, OS-MVP-001 1.1 |
| API Specification, Internal Service Contract dan Error Code Catalogue | Belum ada, menunggu Phase 8 |
| Permission Matrix | Belum ada, menunggu Phase 9 |

Penanda berikut dipakai di keempat dokumen UX:

- **Menunggu Phase n**: kolom sengaja dibiarkan kosong sampai fase itu selesai.
- **USULAN**: pilihan rancangan Claude yang belum dinilai Product Owner.
- `NAMA_PARAMETER`: angka milik GDD atau Economy Design Document. Draf ini tidak mengisi nilainya.

Dokumen pasangan: [katalog command](OS-UX-002_Command-Catalogue.md), [katalog pesan](OS-UX-003_Message-and-Error-Copy-Catalogue.md) dan [rancangan situs dan aplikasi Owner](OS-UX-004_Web-UX-and-Wireframes.md).

Versi 0.3 memperbaiki temuan [TASK-058](../ai/tasks/TASK-058-periksa-draf-ux.md#hasil-diisi-pelaksana). Versi 0.5 mengikuti CR-016 dan CR-017 yang disetujui di Gate 4. Isi cerita ada di OS-UX-006 dan layar Ringkasan Owner di OS-UX-005. Pola jawaban pada OS-ARC-001 1.0 sudah disetujui, tetapi belum dicoba di Discord.

## 2. Prinsip

1. Pemain cukup mengingat empat command untuk bermain setiap hari: `/work`, `/craft`, `/market` dan `/quest`. Command lain muncul sebagai tombol atau saran saat dibutuhkan.
2. Satu pesan memuat satu keputusan. Pesan hasil paling banyak menawarkan satu langkah utama.
3. Setiap penolakan menyebut sebab dan langkah berikutnya.
4. Biaya, jumlah dan akibat permanen selalu tampil sebelum tombol konfirmasi.
5. Situs lebih nyaman untuk menelusuri pasar dan tas. Discord tetap dapat menyelesaikan tindakan yang sama (GAME-001).

## 3. Siapa yang melihat jawaban bot

Diputuskan Product Owner (OQ-129). Aturan ini menjaga channel tetap ramai oleh kabar yang menarik, sementara urusan pribadi tetap tertutup.

| Jenis jawaban | Terlihat oleh | Contoh |
|---|---|---|
| Hasil bermain | Semua orang di channel | Hasil `/work`, produksi, isi dan akhir cerita, serta kelulusan ujian |
| Data pribadi | Pemain itu saja | Saldo, tas, energi, ruang belajar, keluhan dan banding |
| Pilihan dan konfirmasi | Pemain itu saja | Pilihan cerita, pratinjau produksi, pembelian dan pindah profesi |
| Penolakan | Pemain itu saja | Energi kurang, bahan kurang dan jeda belum selesai |
| Daftar pasar dan permintaan | Pemain itu saja | `/market browse`, `/request browse` |

Pesan hasil yang terlihat semua orang tidak pernah menyebut saldo, isi tas atau riwayat. Tombolnya juga tidak boleh berubah menurut isi tas, misalnya karena pemain memiliki kit. Profil orang lain hanya memuat data publik menurut FR-010.

Urutan jawaban mengikuti OS-ARC-001 bagian 7:

1. Bot menunda respons secara pribadi untuk setiap command dan tombol yang menjalankan aksi. Tombol pembuka formulir tidak ditunda, karena formulir harus menjadi respons pertama.
2. Setelah aksi selesai, bot mengubah respons pribadi itu menjadi hasil atau penolakan.
3. Bila hasilnya untuk umum, bot baru mengirimnya sebagai pesan terpisah di channel.

Langkah 2 tidak boleh dilewati. Pesan lanjutan pertama mengganti respons yang ditunda dan ikut menjadi pribadi. Pola ini harus dicoba di Discord sebelum dokumen ini disetujui.

## 4. Bentuk pesan

### 4.1 Susunan embed

| Bagian | Isi | Aturan |
|---|---|---|
| Judul | Nama tindakan dan hasilnya | Satu baris, tanpa kalimat Onee-sama |
| Kalimat Onee-sama | Satu kalimat dari katalog | Hanya pada sambutan, hasil, ujian dan sanksi. Tidak mengganti informasi |
| Isi | Hasil atau biaya, satu baris per hal | Angka selalu disertai satuan |
| Keadaan setelahnya | Energi tersisa dan waktu jeda selesai | Hanya pada jawaban pribadi, atau lewat tombol Lihat keadaanku |
| Tombol | Langkah berikutnya | Paling banyak satu tombol utama |

Waktu memakai penanda waktu Discord supaya tampil menurut zona waktu pembaca. Pergantian hari tetap disebut pukul 00.00 WIB.

### 4.2 Empat jenis tampilan

| Jenis | Pembeda selain warna | Pemakaian |
|---|---|---|
| Berhasil | Judul diawali kata kerja selesai, misalnya Selesai menambang | Tindakan sudah berlaku |
| Ditolak | Judul diawali kata Belum bisa | Tidak ada biaya atau hasil |
| Informasi | Judul berupa kata benda | Daftar dan keadaan |
| Konfirmasi | Judul berupa pertanyaan | Tindakan belum berlaku |

Warna pasti menyusul arah warna situs di OS-UX-004. Pembaca tetap dapat membedakan keempatnya tanpa warna.

## 5. Tombol, menu dan batas waktu

| Aturan | Rancangan | Status |
|---|---|---|
| Pemilik interaksi | Hanya pemanggil yang dapat memakai tombol atau menu. Orang lain menerima pesan pribadi `umum.bukan_pemilik` | USULAN, FR-007 dan FR-046 untuk cerita |
| Klik ganda | Satu tindakan hanya berlaku sekali dan klik berikutnya menampilkan hasil yang sama | FR terkait |
| Umur konfirmasi | 60 detik. Setelah itu tombol mati. Bila aksinya sempat tersimpan, tombol menampilkan hasil itu | USULAN |
| Umur daftar | 10 menit, di bawah batas tindak lanjut Discord 15 menit | USULAN |
| Hak menjawab cerita | Berlaku sampai `MASA_KEJADIAN`, walaupun respons Discord hanya dapat ditindaklanjuti selama 15 menit. Pilihan pribadi yang sudah kedaluwarsa dibuka lagi lewat tombol Jawab cerita | GAME-235 |
| Pemeriksaan ulang | Hak, harga, barang, saldo, energi dan jeda diperiksa lagi saat tombol ditekan. Bagian 6 menjelaskan perubahan yang membatalkan | FR-003, FR-078 |
| Setelah bot dimulai ulang | Tombol lama tetap dijawab, karena isi, pemilik dan batas waktunya tersimpan di PostgreSQL | OS-ARC-001 bagian 7 |

Tombol Kerja lagi dan Buat lagi muncul setelah hasil sukses. Keduanya baru dapat dipakai setelah jeda bersama berakhir. Karena memulai aksi baru, keduanya diusulkan ikut memakai jatah SEC-009 (OQ-144). Tombol yang melanjutkan command terbuka dan jawaban cerita tidak memakai jatah itu.

## 6. Konfirmasi

| Tindakan | Konfirmasi | Yang harus terlihat |
|---|---|---|
| `/work` dan satu pelaksanaan produksi dasar | Tidak ada | Jumlah energi ada di hasil |
| Produksi dengan masukan buatan pemain | Satu langkah | Bahan, asal, alat dan pemakaian tersisa, energi, hasil |
| Produksi massal, termasuk produksi dasar | Satu langkah | Jumlah pelaksanaan dan jumlah unit hasil secara terpisah. Total bahan, energi dan keausan. Satu jeda, satu kesempatan cerita dan satu hitungan per target |
| Beli, jual, pasang dan penuhi permintaan pemain | Satu langkah | Paket utuh, harga, tahap, tingkat lanjutan, mutu bila ada, potongan pasar dan pihak yang menanggungnya |
| Penuhi permintaan Onee-sama | Satu langkah | Barang yang keluar dan hadiah utuh tanpa potongan. Hanya alat yang belum pernah dipakai yang dapat dipilih |
| Beli di Toko | Satu langkah | Jumlah, total harga dan sisa jatah |
| Serahkan titipan | Satu langkah | Jumlah, tahap, pembuat serta nomor seri bila ada. EXP untuk pemain dan profesi aktif, tingkat akhir benda yang dipilih dan keterangan tanpa Rosa Coins |
| Beli bekal belajar | Satu langkah | Harga, EXP dan profesi penerimanya |
| Beli benda koleksi | Satu langkah | Benda, tingkat sebelum dan sesudahnya, harga dan sisa jatah |
| Beli hiasan profil | Satu langkah | Harga dan pratinjau. Hiasan hanya mengubah tampilan dan terikat pada akun pembeli |
| Pindah profesi | Satu langkah | Biaya, jeda berikutnya dan progres yang tetap tersimpan |
| Praktik | Satu langkah | Harga, hitungan, energi, potongan pasar yang ditanggung penjual, serta nasib barang. Alat menyebut kata terikat permanen (FR-026) |
| Ujian | Satu langkah | Masukan yang terpakai dan akses yang didapat |
| Peningkatan dan perawatan bengkel | Satu langkah | Satu barang habis dan kelompok yang mendapat perawatan |
| Tarik penawaran atau permintaan | Tidak ada | Seluruh isi kembali |
| Kunci dan buka kunci | Tidak ada | Dapat dibalik |

Potongan pasar adalah persentase yang sama setiap pekan, dibulatkan ke atas (GAME-063, CR-021). Pratinjau menyebut persentase, jumlah potongan dan uang bersihnya. Harga harus lebih besar daripada potongannya (FR-020). Besar persentase mengikuti `BIAYA_PASAR`, yang berasal dari OS-ECO-001 dan belum tetap.

Perubahan berikut menentukan nasib persetujuan yang sudah tampil:

| Perubahan sebelum tombol ditekan | Akibat |
|---|---|
| Harga, unit, jumlah atau syarat transaksi berbeda | Tidak ada yang berlaku. Pemain melihat pratinjau baru dan menyetujuinya lagi |
| Praktik: biaya hitungan kerja berbeda | Sama dengan baris di atas |
| Praktik: stok di pasar berubah, tetapi harga, unit dan biaya hitungannya tetap | Tetap berlaku (FR-003) |
| Titipan: hari berganti atau titipan sudah diisi lewat kanal lain | Ditolak. Barang tetap dimiliki (FR-159) |
| Koleksi: benda yang dipilih sudah di tingkat tertinggi | Ditolak tanpa biaya. Pada titipan, barang tetap dimiliki dan pemain memilih benda lain |
| Titipan: benda dari set lama dipilih, padahal satu benda set bulan ini belum penuh | Ditolak. Barang tetap dimiliki dan pilihan set bulan ini dimuat ulang (FR-159) |
| Banding: banding atas blokir permanen yang sama sudah pernah diajukan | Ditolak. Keadaan banding pertama tidak berubah, baik masih ditinjau maupun sudah diputuskan (GAME-822, FR-118) |
| Saldo, energi, barang atau hak tidak lagi cukup | Ditolak dengan sebab yang sesuai |

## 7. Lima menit pertama

Acuan: FR-011, FR-016, FR-041 dan FR-102.

1. Pemain memakai `/start`, atau command lain sebelum punya profil. Bot membuat profil lalu menampilkan sambutan dan satu kalimat tentang permainan.
2. Bot menampilkan lima profesi. Setiap pilihan memuat pekerjaannya dan pembeli hasil kedua cabang dasarnya.
3. Pemain memilih satu profesi dari menu dan melihat rinciannya. Profesi sepi diberi keterangan bonus EXP profesi. Hak bonus ditentukan saat pilihan berhasil dan tetap milik profesi pertama itu, walaupun pemain sempat berpindah. Tombolnya berbunyi Pilih, diikuti nama profesi.
4. Profesi aktif tanpa biaya. Bagian pertama uang quest pemula masuk otomatis. EXP quest pemula hanya untuk akun, terpisah dari EXP pekerjaan.
5. Bot menawarkan dua pekerjaan dasar sebagai tombol. Pemain menekan salah satu dan langsung menerima barang.
6. Bagian kedua uang quest masuk otomatis dan produksi lintas profesi terbuka.
7. Pesan penutup menunjukkan bahwa `/work` tersedia setelah jeda, hasil pertama dapat dijual, dan `/quest` menyimpan hadiah hari pertama bila belum diambil.

| Profesi | Pekerjaan dasar | Pembeli hasilnya |
|---|---|---|
| Miner | Tambang logam, Tambang kristal | Blacksmith, Jewelcraft |
| Blacksmith | Tempa presisi, Tempa industri | Jewelcraft, Alchemy |
| Jewelcraft | Pemurnian mineral, Pemotongan kristal | Alchemy, Builder |
| Alchemy | Peracikan pengikat, Peracikan ekstraktan | Builder, Miner |
| Builder | Konstruksi tambang, Konstruksi bengkel | Miner, Blacksmith |

Bila pemain berhenti di tengah, `/start` melanjutkan dari langkah terakhir. Profil yang sudah selesai menampilkan ringkasan dan langkah berikutnya.

## 8. Alur utama

### 8.1 `/work` dan cerita

1. Bot memeriksa profesi, energi dan jeda, lalu memberi uang, EXP pemain, EXP profesi dan satu hitungan kerja.
2. Bila cerita muncul, pesan hasil di channel menyatakan bahwa upah sudah diterima, lalu memuat isi cerita dan satu tombol, Jawab cerita. Tombol ini sama bagi pemain yang memiliki kit maupun tidak.
3. Jawab cerita membuka pilihan pribadi: Aman, Berisiko dan petunjuk peluang dalam kalimat tanpa angka (OQ-135). Bila pemain memiliki kit dan ceritanya dari `/work`, pilihan dengan kit ikut tampil di sini.
4. Pilihan dengan kit menyebut dua hal sebelum undian: kit habis juga saat gagal, dan bahan yang didapat terikat pada pemain. Ini berlaku bagi kelima profesi. Builder juga memilih kristal potong atau pengikat setelah menekan tombol kit. Kit baru terpakai setelah pilihan itu.
5. Bila kit terakhir terpakai di tempat lain, pilihan lain tetap dapat dipakai. Bot meminta pemain memilih lagi dan belum menjalankan undian.
6. Akhir cerita tampil di channel tanpa menyebut kit. Rincian kit dan bahan terikat hanya ada di jawaban pribadi.
7. Tanpa jawaban sampai batas waktu, cerita berakhir aman tanpa kit. Selama akun dibatasi, bonusnya ditahan (FR-007). Pemberitahuannya pribadi, dan akhir ceritanya baru tampil bersama bonusnya.

Cerita tetap mengikuti profesi saat pekerjaan dilakukan, walaupun pemain sudah berpindah. Setiap cerita dijawab sendiri. Cerita pekerjaan graf memakai susunan yang sama tanpa pilihan kit.

`/profile` memuat semua cerita yang masih berlaku, sehingga pesan yang tertimbun, bot yang dimulai ulang dan maintenance tidak menghilangkan hak menjawab. Bila haknya sudah selesai, tombol lama menampilkan hasil amannya, atau keterangan bahwa bonusnya masih ditahan.

### 8.2 `/craft`

1. Pemain memilih barang dari saran otomatis. Resep yang belum terbuka tetap terlihat di `/help`, dengan syarat pembukanya, tetapi tidak dapat dijalankan.
2. Satu pelaksanaan produksi dasar langsung berjalan. Produksi lain menampilkan pratinjau dua masukan, sumber setiap unit dan alat.
3. Bila tersedia beberapa tumpukan atau alat, pemain memilih dari menu. Barang terkunci tampak sebagai tidak tersedia. Pratinjau menandai cabang, tahap atau asal yang tidak sah. Bahan dan barang habis pakai tidak memiliki mutu.
4. Mutu hanya diperiksa pada alat untuk pekerjaan lanjutan, dengan batas `MUTU_ALAT_LANJUTAN`. Alat dan struktur yang dihasilkan mendapat undian mutu sendiri per unit menurut `PELUANG_MUTU`. Mutu bahan tidak menjadi faktor karena bahan tidak bermutu.
5. Bila alat berada pada pemakaian terakhir, pratinjau mengatakan alat akan hilang setelah pekerjaan selesai.
6. Setelah sukses, bot menampilkan hasil, mutu dan nomor seri tiap alat atau struktur, serta tambahan dari bengkel secara terpisah.

Produksi massal pada rilis pertama hanya untuk pemain Intermediate, pada resep dasar dan lintas profesi. Pratinjau membedakan jumlah pelaksanaan dari jumlah unit hasil. Bila sisa pemakaian alat tidak cukup sampai pelaksanaan terakhir, seluruh aksi ditolak dan tidak ada bahan yang terpakai.

Resep tambahan Builder tidak memberi EXP, tidak memunculkan cerita dan tidak menambah hitungan target. Pratinjaunya menyebut hal itu.

Saat bahan kurang, bot menyebut barang yang kurang, jumlahnya dan profesi pembuatnya. Tombolnya Cari di pasar dan Pasang permintaan. Untuk produksi lintas profesi, Toko juga ditawarkan bila barang jenis itu tersedia. Untuk pekerjaan lanjutan dan ujian, Toko tidak ditawarkan karena barangnya tidak sah.

Satu pekerjaan hanya dihitung untuk satu permintaan pekerjaan Onee-sama (FR-074). Bila beberapa permintaan cocok, bot menghitung yang paling dulu berakhir. Permintaan yang tidak cocok dengan pekerjaan itu tidak ikut diurutkan. Pemain dapat memilih permintaan lain di `/request browse` sebelum bekerja. Pilihan itu berlaku bagi pekerjaan yang cocok sampai pemain mengubahnya, atau sampai permintaannya terpenuhi atau ditutup. Masa berlaku ini mengikuti CR-025. USULAN: setelah pilihan selesai, hitungan kembali ke yang paling dulu berakhir. Bila itu terjadi tepat sebelum pemain bekerja, pekerjaannya tidak ditolak. Pekerjaan yang sudah tercatat tidak berpindah. Jawaban pribadi setelah produksi menyebut permintaan yang bertambah.

### 8.3 Pasar dan papan permintaan

1. `/market browse` menampilkan daftar dengan nama barang, jumlah, harga seluruh paket, asal produksi dan tahap. Mutu hanya tampil pada alat dan struktur. Hasil lanjutan selalu menyebut tingkatnya, yaitu tingkat 1 pada rilis pertama. Barang yang berasal dari Toko selalu berlabel Barang Toko, termasuk setelah tumpukannya dipecah atau dijual lagi (GAME-155, GAME-522).
2. Pemain membuka satu penawaran, memeriksa rincian, lalu menekan Beli paket ini.
3. Penjual memilih barang bebas, jumlah dan harga. Pratinjau menampilkan potongan dan uang bersih yang diterima. Pembeli, peminta dan pemenuh juga melihat siapa yang menanggung potongan.
4. `/request post` menahan bayaran sejak permintaan aktif. Pemenuh harus menyerahkan seluruh jumlah sekaligus. Bot memilih atau meminta pemain memilih unit yang cocok sampai jumlahnya lengkap. Permintaan tetap dapat dipenuhi walaupun pemintanya sudah keluar dari server.
5. Permintaan Onee-sama tampil paling atas dengan sisa kuota dan tenggat. Permintaan barang memakai tombol Serahkan dan hanya menampilkan alat yang belum pernah dipakai (GAME-553). Bila pemain hanya punya alat terpakai, bot menyebut sebabnya. Permintaan jumlah pekerjaan menampilkan hitungan yang sudah dicapai. Bila ada lebih dari satu, permintaan yang sedang dihitung diberi tanda Sedang dihitung dan yang lain memiliki tombol Hitung untuk ini.

Barang milik sendiri diberi label Milikmu dan tidak memiliki tombol beli atau penuhi.

### 8.4 Ujian

`/exam` hanya menampilkan ujian level 25 untuk profesi aktif. Pemain memilih salah satu dari dua pekerjaan lanjutan tingkat 1. Daftar periksa menunjukkan masukan yang sah dan yang belum. Bila sebuah unit tidak sah, bot menyebut sebabnya, misalnya buatan sendiri, dari Toko atau tanpa pembuat pemain. Kegagalan pemeriksaan tidak memakai barang.

Setelah lulus, bot menampilkan tingkat Intermediate, EXP tertahan yang masuk dan pekerjaan yang terbuka. Pencapaian ujian tersimpan di profil untuk tiap profesi. EXP akun dari pencapaian, EXP profesi dari ujian dan EXP tertahan ditulis di baris terpisah. Syarat level tiap resep lanjutan tetap berlaku. Pada level 50, profil menjelaskan bahwa EXP berikutnya disimpan untuk ujian yang belum dibuka.

### 8.5 Titipan harian

Setelah quest pemula selesai, `/quest` dan Beranda menampilkan satu titipan per hari (FR-159, UC-026).

1. Pemain membaca profesi pembuat, tahap, jumlah, hadiah dan waktu berakhirnya. Nama barang yang diterima ikut tertulis, misalnya dua Logam atau dua Kristal.
2. Bila pemain memiliki barang yang sah, tombolnya Pilih barang. Bila belum, tombolnya Cari di pasar dengan jenis dan tahap yang sudah terisi. Hasilnya disaring menurut jenis barang, bukan potongan namanya, dan hanya memuat buatan pemain lain. Bot juga menyebut sebab barang sejenis di tas belum dapat diserahkan.
3. Pemain memilih barang, lalu satu benda koleksi yang naik satu tingkat. Benda di tingkat tertinggi tidak dapat dipilih. Setelah keenam benda set bulan ini penuh, daftar berganti menjadi benda dari set lama yang belum penuh, dikelompokkan menurut set (GAME-709, CR-024). Daftar itu juga memuat benda lama yang belum dimiliki, yang dimulai dari tingkat 1. Bila semua set sudah penuh, bot memberi tahu sebelum barang diserahkan bahwa titipan hanya memberi EXP (CR-025). Sebelum itu, bot tidak menampilkan set lama pada titipan.
4. Serahkan titipan menutup alur. Hasilnya menyebut EXP untuk pemain dan profesi, serta tingkat baru benda itu.

Barang Toko, barang terikat, buatan sendiri dan alat yang sudah terpakai tidak masuk daftar pilihan. Bila tahap yang diminta tidak dijual dalam jumlah cukup, bot menyebut bahwa tahap lain diterima. Bila profesi itu tidak memiliki penawaran sama sekali, bot menawarkan pergantian profesi tanpa biaya. Keduanya tidak muncul hanya karena uang pemain kurang.

Titipan boleh dilewati. Bot tidak mengirim pengingat dan tidak menegur pemain yang melewatkannya. Giliran profesi saat pemain absen atau berganti profesi menunggu OQ-167.

### 8.6 Toko Onee-sama

`/shop` memuat empat bagian: barang umum, bekal belajar, koleksi dan hiasan (FR-079, FR-160, UC-027).

- Bekal belajar menyebut EXP, profesi penerima dan jatah satu kali sehari. Pada level 50, bot menjelaskan bahwa EXP-nya disimpan.
- Koleksi menampilkan set bulan ini, tanggal pergantian, tingkat yang dimiliki dan sisa jatah. Pemain memilih bendanya sendiri. Jumlah yang melewati tingkat tertinggi ditolak tanpa biaya. Tidak ada kata atau animasi yang menyerupai undian. Toko hanya menjual set bulan ini. Bila keenam bendanya penuh, bot menyebut bahwa titipan harian menaikkan benda dari set lama, selama masih ada yang belum penuh.
- Hiasan menampilkan harga dan status sudah dimiliki. Pilihannya dapat berganti, sedangkan yang sudah dibeli tetap dimiliki. Hiasan terikat pada akun, sehingga tidak dapat dijual atau diberikan (GAME-715).

Setiap bagian menyebut bahwa koleksi dan hiasan hanya mengubah tampilan.

### 8.7 Keluhan dan banding

`/report complaint` membuka formulir berisi jenis masalah dan cerita pemain. `/report appeal` tersedia bagi akun yang sedang ditangguhkan dan akun yang diblokir permanen. Banding atas blokir permanen hanya dapat diajukan satu kali untuk keputusan yang sama (GAME-822, CR-022). Formulirnya menyebut batas itu sebelum dikirim. Bila akun diblokir oleh lebih dari satu keputusan, pemain memilih keputusan yang diajukan banding. Daftarnya memuat waktu, sebab dan keadaan tiap keputusan: masih berlaku, bandingnya ditinjau, bandingnya ditolak atau sudah dibatalkan (OQ-169). Keduanya tetap dapat dipakai saat akun dibekukan. Product Owner memutuskan keduanya juga diterima saat maintenance dan ditindak setelahnya (OQ-137, FR-150). Saat maintenance, jawabannya menyebut bahwa kasus baru ditindak setelah perawatan selesai. Bila bot mati sepenuhnya, keduanya tidak dapat dikirim. Jawaban menyatakan bahwa Owner akan meninjau, tanpa menjanjikan hasil atau lama tunggu.

Banding atas blokir permanen yang dikabulkan hanya membatalkan keputusan yang diajukan banding. Akun terbuka dengan saldo dan barang yang tersisa bila tidak ada keputusan blokir lain yang berlaku. Bila masih ada, akun tetap diblokir dan pesannya menyebut keputusan itu beserta cara mengajukan bandingnya (PO 2027-01-01, OQ-169). Pesannya menyebut bahwa penawaran yang sudah ditarik tidak dipasang lagi.

Pemain tidak menerima kabar saat akunnya masuk daftar dugaan akun ganda. Bila pelanggaran terbukti, pesan sanksi menyebut pelanggarannya tanpa cara deteksi atau ambangnya (GAME-828, GAME-831).

Bila satu pembatasan berakhir, pesannya menyebut pembatasan itu dan yang masih berlaku. Akun baru dinyatakan bebas bila tidak ada pembatasan lain.

## 9. Jeda, energi dan keadaan khusus

| Keadaan | Tampilan |
|---|---|
| Jeda belum selesai | Waktu selesai dan tindakan yang tidak memakai energi, misalnya pasar |
| Energi kurang | Kebutuhan, jatah yang membatasi (harian atau mingguan) dan waktu jatah itu terisi menurut WIB. Bila jatah mingguan habis, waktu yang tampil adalah awal pekan berikutnya |
| Akhir pekan | Hanya sisa jatah mingguan yang ditampilkan |
| Jatah permintaan habis | Sisa waktu tunggu. Command Discord dan perubahan di situs berbagi satu jatah. Membaca situs tetap bisa |
| Maintenance | Tindakan baru belum diterima, kecuali keluhan dan banding. Tenggat pasar, permintaan dan cerita dihentikan sementara |
| Layanan sempat terputus lebih lama dari `BATAS_SINYAL` | Tenggat pasar, permintaan dan cerita yang tampil sudah digeser selama gangguan. Jeda, sanksi berwaktu dan pergantian hari tetap memakai waktu semula (FR-150) |
| Satu fitur dimatikan | Nama fitur dan sisa tenggat yang dihentikan. Penawaran dan permintaan dapat ditarik oleh akun tanpa pembatasan, selama maintenance tidak aktif. Bila keduanya aktif, tenggat berjalan lagi setelah kedua penghentian berakhir |
| Akun dibekukan atau ditangguhkan | Profil dan keluhan tetap tersedia. Tindakan yang mengubah nilai berhenti, termasuk menarik penawaran |
| Akun diblokir permanen | Profil dan keluhan tetap tersedia, dan banding dapat diajukan satu kali untuk tiap keputusan. Tindakan yang mengubah nilai tertutup. Penawaran dan permintaannya sudah ditarik |
| Bot ditambahkan ke server yang belum disetujui | Alasan bila bot dapat menulis, lalu bot keluar |

Semua command dan tombol yang menjalankan aksi menampilkan keadaan sedang diproses lebih dahulu (bagian 3). Batas lamanya diuji lewat NFR-001 dan NFR-002.

## 10. Bantuan bertingkat

`/help` pertama kali hanya menampilkan empat command harian dan langkah berikutnya pemain. Menu di bawahnya membuka topik Memulai, Produksi, Jual beli, Ujian, Bengkel, Praktik dan Masalah akun.

Petunjuk konteks muncul paling banyak satu per pesan:

| Kejadian | Petunjuk |
|---|---|
| Hasil dasar pertama | Tunjukkan siapa yang membutuhkannya dan tombol Jual |
| Target harian tercapai | Tombol Ambil hadiah |
| Level 25 tercapai | Tombol Lihat ujian |
| Alat hampir habis | Tidak ditambahkan. Peringatan khusus masih berada di Idea Backlog |

Sisa pemakaian alat tetap tampil sebagai data di tas dan pratinjau.

## 11. Aksesibilitas

- Emoji hanya menjadi hiasan dan tidak menggantikan kata.
- Setiap tombol menyebut tindakannya. Label seperti OK atau Ya tidak dipakai.
- Daftar panjang memakai halaman dengan paling banyak 25 pilihan per menu.
- Pesan penting tidak dikirim sebagai gambar berisi teks.

## 12. Cakupan kebutuhan

Tabel ini mencakup semua FR yang masuk rilis pertama, utuh maupun sebagian. FR tanpa layar sendiri tetap terlihat lewat hasil atau penolakan yang disebut.

| FR | Tempat pemain atau Owner menemuinya |
|---|---|
| FR-001, FR-010, FR-012, FR-013, FR-022, FR-068, FR-069, FR-108, FR-109 | `/profile`, `/settings`, halaman Profil |
| FR-011, FR-016, FR-040, FR-041, FR-102 | `/start`, `/profession`, `/quest` |
| FR-002, FR-007, FR-017, FR-045, FR-046 | `/work` dan pesan cerita |
| FR-008, FR-027, FR-028, FR-030, FR-035, FR-036, FR-042, FR-043, FR-047, FR-048, FR-049, FR-051, FR-052, FR-053, FR-056, FR-057, FR-073, FR-074 | `/craft` |
| FR-058, FR-059, FR-060, FR-061, FR-062 | Energi dan jeda pada `/work`, `/craft`, `/practice` dan `/profile` |
| FR-070, FR-071 | `/exam` |
| FR-034, FR-054, FR-055 | `/workshop` |
| FR-003, FR-004, FR-026, FR-075 | `/practice` |
| FR-023, FR-024, FR-025, FR-032, FR-156 | `/bag`, halaman Tas |
| FR-009, FR-018, FR-019, FR-020, FR-077, FR-078 | `/market`, halaman Pasar |
| FR-082, FR-083, FR-085, FR-086, FR-087 | `/request`, papan permintaan, halaman Quest Onee-sama |
| FR-021, FR-079, FR-160 | `/shop`, halaman Toko dan biaya pada setiap konfirmasi |
| FR-084 | Pemberitahuan transaksi dan `/settings` |
| FR-103, FR-104, FR-106, FR-107, FR-159 | `/quest`, Beranda |
| FR-115, FR-116, FR-117, FR-118, FR-120, FR-123 | Pesan pembatasan, `/report`, halaman Kasus |
| FR-157 | Pencarian pemain di situs |
| FR-005, FR-006, FR-044, FR-072, FR-119, FR-143, FR-144, FR-145, FR-146, FR-147, FR-148, FR-149, FR-150, FR-151, FR-152, FR-153, FR-154, FR-155, FR-158, FR-161 | Aplikasi Owner pada OS-UX-004 |

FR-044 dan FR-072 menguji keseimbangan. Panel ekonomi membantu Owner melihat hasilnya, tetapi ujinya tetap milik Phase 7.

Use case pemain yang aktif, yaitu UC-001, UC-002, UC-009, UC-026 dan UC-027, tersedia lewat `/craft`, `/market`, `/practice`, `/quest` dan `/shop`. Alur lain belum memiliki use case tersendiri dan dirancang langsung dari FR. UC-028 berada di aplikasi Owner.

## 13. Pemberitahuan

Diputuskan Product Owner (OQ-131). Pemain menerima kabar barang laku dan permintaan terpenuhi lewat DM, dan dapat mematikannya di `/settings`. Putusan keluhan, banding dan sanksi juga dikirim lewat DM. Barang yang laku dan permintaan yang terpenuhi tetap tersimpan di Beranda, sehingga pemain yang mematikan DM masih dapat melihatnya. Setiap pemain mengatur kabarnya sendiri, dan membuka Beranda tidak mengirim ulang DM. DM yang gagal terkirim tidak membatalkan transaksi atau putusan.

## 14. Keputusan dan pertanyaan terbuka

Product Owner memutuskan OQ-129 sampai OQ-138 pada 2026-12-31. [Register](../00-project/OS-OQ-001_Open-Questions-Register.md) memuat rinciannya. OQ-137 berlaku lewat [CR-017](../15-change-requests/CR-017-layanan-terputus-dan-bantuan-saat-maintenance.md). OQ-138 berlaku lewat [CR-019](../15-change-requests/CR-019-hadiah-tujuh-hari-di-dua-kanal.md).

Dua dari tiga pertanyaan TASK-058 masih memakai saran Claude sebagai pegangan sampai Product Owner mengoreksinya.

```
OPEN QUESTION (OQ-144): Apakah tombol Kerja lagi dan Buat lagi memakai jatah 5 permintaan per 10 detik?
Context : SEC-009 membebaskan tombol lanjutan dari command yang masih terbuka. Kedua tombol ini memulai pekerjaan baru.
Blocking: Tidak
Options : (a) dihitung seperti command; (b) tidak dihitung
Impact  : (b) memberi jalan melewati batas permintaan. (a) memakai satu jatah untuk setiap penekanan. Usulan Claude adalah (a).
```

OQ-145 mengikuti UC-027, yang ditulis saat CR-021 diterapkan: pembelian hiasan yang sudah dimiliki ditolak tanpa biaya. Product Owner masih dapat mengoreksinya.

```
OPEN QUESTION (OQ-146): Apa jawaban bot bila pemain memilih profesi yang sudah aktif?
Context : FR-040 mengatur perpindahan ke profesi lain.
Blocking: Tidak
Options : (a) memberi tahu bahwa profesi itu sudah aktif; (b) memprosesnya sebagai perpindahan
Impact  : (b) memungut biaya dan memulai jeda tanpa perubahan. Usulan Claude adalah (a).
```
