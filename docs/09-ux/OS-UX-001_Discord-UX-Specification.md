| Field | Nilai |
|---|---|
| Document ID | OS-UX-001 |
| Title | Discord UX Specification |
| Version | 0.1 |
| Status | Draft |
| Owner | Vivaldi (Product Owner) |
| Created | 2026-12-31 |
| Last Updated | 2026-12-31 |
| Approved By | Belum ada |
| Related ADR | Belum ada |
| Related CR | Tidak ada |
| Supersedes | Tidak ada |

# Rancangan pengalaman di Discord

## 1. Kedudukan draf

Dokumen ini adalah eksplorasi Phase 10 untuk [lingkup rilis pertama](../01-product/OS-MVP-001_MVP-Scope-Baseline.md). Isinya belum boleh menjadi dasar kode.

| Masukan yang disyaratkan Phase 10 | Keadaan pada 2026-12-31 |
|---|---|
| GDD 1.0 atau lebih | Ada, OS-GDD-001 1.8 |
| MVP Scope Baseline | Ada, OS-MVP-001 1.0 |
| API Specification, Internal Service Contract dan Error Code Catalogue | Belum ada, menunggu Phase 8 |
| Permission Matrix | Belum ada, menunggu Phase 9 |

Penanda berikut dipakai di keempat dokumen UX:

- **Menunggu Phase n**: kolom sengaja dibiarkan kosong sampai fase itu selesai.
- **USULAN**: pilihan rancangan Claude yang belum dinilai Product Owner.
- `NAMA_PARAMETER`: angka milik GDD atau Economy Design Document. Draf ini tidak mengisi nilainya.

Dokumen pasangan: [katalog command](OS-UX-002_Command-Catalogue.md), [katalog pesan](OS-UX-003_Message-and-Error-Copy-Catalogue.md) dan [rancangan situs](OS-UX-004_Web-UX-and-Wireframes.md).

## 2. Prinsip

1. Pemain cukup mengingat empat command untuk bermain setiap hari: `/work`, `/produksi`, `/pasar` dan `/quest`. Command lain muncul sebagai tombol atau saran saat dibutuhkan.
2. Satu pesan memuat satu keputusan. Pesan hasil paling banyak menawarkan satu langkah utama.
3. Setiap penolakan menyebut sebab dan langkah berikutnya.
4. Biaya, jumlah dan akibat permanen selalu tampil sebelum tombol konfirmasi.
5. Situs lebih nyaman untuk menelusuri pasar dan tas. Discord tetap dapat menyelesaikan tindakan yang sama (GAME-001).

## 3. Siapa yang melihat jawaban bot

USULAN. Aturan ini menjaga channel tetap ramai oleh kabar yang menarik, sementara urusan pribadi tetap tertutup.

| Jenis jawaban | Terlihat oleh | Contoh |
|---|---|---|
| Hasil bermain | Semua orang di channel | Hasil `/work`, produksi, cerita dan kelulusan ujian |
| Data pribadi | Pemain itu saja | Saldo, tas, energi, ruang belajar, keluhan dan banding |
| Pilihan dan konfirmasi | Pemain itu saja | Pratinjau produksi, pembelian dan pindah profesi |
| Penolakan | Pemain itu saja | Energi kurang, bahan kurang dan jeda belum selesai |
| Daftar pasar dan permintaan | Pemain itu saja | `/pasar lihat`, `/permintaan lihat` |

Pesan hasil yang terlihat semua orang tidak pernah menyebut saldo, isi tas atau riwayat. Profil orang lain hanya memuat data publik menurut FR-010.

`/work` langsung menampilkan hasil di channel. Bila ditolak, jawaban pribadi menggantikannya. Karena Discord menetapkan sifat pribadi atau umum pada respons awal, jawaban sementara dibuat pribadi dan hasil sukses dikirim sebagai pesan umum lanjutan. Kelayakan pola ini **menunggu Phase 5**.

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
| Umur konfirmasi | 60 detik. Setelah itu tombol mati dan tidak ada yang berubah | USULAN |
| Umur daftar | 10 menit, di bawah batas tindak lanjut Discord 15 menit | USULAN |
| Tombol cerita | Berlaku sampai `MASA_KEJADIAN`, walaupun lebih lama dari 15 menit | GAME-235 |
| Pemeriksaan ulang | Harga, stok, saldo, energi dan jeda diperiksa lagi saat tombol ditekan | FR-003, FR-078 |
| Setelah bot dimulai ulang | Tombol lama tetap dijawab, dengan hasil atau pesan `umum.tombol_kedaluwarsa` | **Menunggu Phase 5** |

Tombol Kerja lagi dan Buat lagi muncul setelah hasil sukses. Keduanya baru dapat dipakai setelah jeda bersama berakhir. Karena memulai aksi baru, tombol ini diusulkan ikut memakai jatah command SEC-009. Tombol lanjutan dan jawaban cerita tidak memakainya.

## 6. Konfirmasi

| Tindakan | Konfirmasi | Yang harus terlihat |
|---|---|---|
| `/work` dan produksi dasar | Tidak ada | Jumlah energi ada di hasil |
| Produksi dengan masukan buatan pemain | Satu langkah | Bahan, asal, alat dan pemakaian tersisa, energi, hasil |
| Produksi massal | Satu langkah | Jumlah pelaksanaan serta seluruh bahan, energi dan keausan |
| Beli, jual, pasang dan penuhi permintaan | Satu langkah | Paket utuh, harga, potongan dan mutu |
| Pindah profesi | Satu langkah | Biaya, jeda berikutnya dan progres yang tetap tersimpan |
| Praktik | Satu langkah | Harga, hitungan, energi, potongan dan nasib barang. Alat menyebut kata terikat permanen (FR-026) |
| Ujian | Satu langkah | Masukan yang terpakai dan akses yang didapat |
| Peningkatan dan perawatan bengkel | Satu langkah | Satu barang habis dan kelompok yang mendapat perawatan |
| Tarik penawaran atau permintaan | Tidak ada | Seluruh isi kembali |
| Kunci dan buka kunci | Tidak ada | Dapat dibalik |

Bila data berubah sebelum konfirmasi, tindakan lama batal dan pemain melihat pratinjau baru.

## 7. Lima menit pertama

Acuan: FR-011, FR-016, FR-041 dan FR-102.

1. Pemain memakai `/mulai`, atau command lain sebelum punya profil. Bot membuat profil lalu menampilkan sambutan dan satu kalimat tentang permainan.
2. Bot menampilkan lima profesi. Setiap pilihan memuat pekerjaannya dan pembeli hasil kedua cabang dasarnya.
3. Pemain memilih satu profesi dari menu dan melihat rinciannya. Profesi sepi diberi keterangan bonus EXP. Tombolnya berbunyi Pilih, diikuti nama profesi.
4. Profesi aktif tanpa biaya. Bagian pertama uang quest pemula masuk otomatis.
5. Bot menawarkan dua pekerjaan dasar sebagai tombol. Pemain menekan salah satu dan langsung menerima barang.
6. Bagian kedua uang quest masuk otomatis dan produksi lintas profesi terbuka.
7. Pesan penutup menunjukkan bahwa `/work` tersedia setelah jeda, hasil pertama dapat dijual, dan `/quest` menyimpan hadiah hari pertama.

| Profesi | Pekerjaan dasar | Pembeli hasilnya |
|---|---|---|
| Miner | Tambang logam, Tambang kristal | Blacksmith, Jewelcraft |
| Blacksmith | Tempa presisi, Tempa industri | Jewelcraft, Alchemy |
| Jewelcraft | Pemurnian mineral, Pemotongan kristal | Alchemy, Builder |
| Alchemy | Peracikan pengikat, Peracikan ekstraktan | Builder, Miner |
| Builder | Konstruksi tambang, Konstruksi bengkel | Miner, Blacksmith |

Bila pemain berhenti di tengah, `/mulai` melanjutkan dari langkah terakhir. Profil yang sudah selesai menampilkan ringkasan dan langkah berikutnya.

## 8. Alur utama

### 8.1 `/work` dan cerita

1. Bot memeriksa profesi, energi dan jeda, lalu memberi uang, EXP pemain, EXP profesi dan satu hitungan kerja.
2. Bila cerita muncul, pesan hasil lebih dahulu menyatakan bahwa upah sudah diterima. Cerita tampil di bawahnya dengan pilihan Aman dan Berisiko.
3. Pilihan Berisiko memuat petunjuk peluang dan bonus. Bila pemain memiliki kit, muncul tombol terpisah Berisiko dengan kit. Teksnya menyebut kit habis juga saat gagal.
4. Builder yang memilih kit menentukan Pemotongan kristal atau Peracikan pengikat sebelum undian.
5. Tanpa jawaban sampai batas waktu, cerita berakhir aman tanpa kit.

Cerita pekerjaan graf memakai susunan yang sama tanpa tombol kit. Jika pesan cerita tertimbun, `/profil` menampilkan tombol Jawab cerita selama masih berlaku.

### 8.2 `/produksi`

1. Pemain memilih barang dari saran otomatis. Resep yang belum terbuka tetap terlihat di `/bantuan`, dengan syarat pembukanya, tetapi tidak dapat dijalankan.
2. Produksi dasar langsung berjalan. Produksi lain menampilkan pratinjau dua masukan, sumber setiap unit dan alat.
3. Bila tersedia beberapa tumpukan atau alat, pemain memilih dari menu. Barang terkunci tampak sebagai tidak tersedia. Mutu masukan terendah memengaruhi hasil, sehingga pratinjau menyebutnya.
4. Bila alat berada pada pemakaian terakhir, pratinjau mengatakan alat akan hilang setelah pekerjaan selesai.
5. Setelah sukses, bot menampilkan hasil, mutu dan nomor seri bila ada, serta tambahan dari bengkel secara terpisah.

Saat bahan kurang, bot menyebut barang yang kurang, jumlahnya dan profesi pembuatnya. Tombolnya Cari di pasar dan Pasang permintaan. Untuk produksi lintas profesi, Toko juga ditawarkan bila barang jenis itu tersedia. Untuk pekerjaan lanjutan dan ujian, Toko tidak ditawarkan karena barangnya tidak sah.

### 8.3 Pasar dan papan permintaan

1. `/pasar lihat` menampilkan daftar dengan nama barang, jumlah, harga seluruh paket, asal produksi, tahap dan mutu.
2. Pemain membuka satu penawaran, memeriksa rincian, lalu menekan Beli paket ini.
3. Penjual memilih barang bebas, jumlah dan harga. Pratinjau menampilkan potongan minggu ini, uang bersih perkiraan, serta aturan bahwa tarif mengikuti pekan penyelesaian.
4. `/permintaan pasang` menahan bayaran sejak permintaan aktif. Pemenuh harus menyerahkan seluruh jumlah sekaligus.
5. Permintaan Onee-sama tampil paling atas dengan sisa kuota dan tenggat.

Barang milik sendiri diberi label Milikmu dan tidak memiliki tombol beli atau penuhi.

### 8.4 Ujian

`/ujian` hanya menampilkan ujian level 25 untuk profesi aktif. Pemain memilih salah satu dari dua pekerjaan lanjutan tingkat 1. Daftar periksa menunjukkan masukan yang sah dan yang belum. Bila sebuah unit tidak sah, bot menyebut sebabnya, misalnya buatan sendiri, dari Toko atau tanpa pembuat pemain. Kegagalan pemeriksaan tidak memakai barang.

Setelah lulus, bot menampilkan tingkat Intermediate, EXP tertahan yang masuk dan pekerjaan yang terbuka. Pada level 50, profil menjelaskan bahwa EXP berikutnya disimpan untuk ujian yang belum dibuka.

### 8.5 Keluhan dan banding

`/keluhan kirim` membuka formulir berisi jenis masalah dan cerita pemain. `/keluhan banding` hanya tersedia bagi akun yang sedang ditangguhkan. Keduanya tetap dapat dipakai saat akun dibekukan. Jawaban menyatakan bahwa Owner akan meninjau, tanpa menjanjikan hasil atau lama tunggu.

## 9. Jeda, energi dan keadaan khusus

| Keadaan | Tampilan |
|---|---|
| Jeda belum selesai | Waktu selesai dan tindakan yang tidak memakai energi, misalnya pasar |
| Energi hari ini kurang | Kebutuhan, sisa harian dan mingguan, serta waktu isi ulang |
| Akhir pekan | Hanya sisa jatah mingguan yang ditampilkan |
| Terlalu banyak command | Sisa waktu tunggu sampai command berikutnya diterima |
| Maintenance | Tindakan baru belum diterima dan tenggat pasar serta cerita dihentikan sementara |
| Satu fitur dimatikan | Nama fitur, serta hak menarik penawaran atau permintaan bila berlaku |
| Akun dibekukan | Profil dan keluhan tetap tersedia. Tindakan yang mengubah nilai berhenti |
| Bot ditambahkan ke server yang belum disetujui | Alasan bila bot dapat menulis, lalu bot keluar |

Proses yang mungkin melewati batas respons awal Discord menampilkan keadaan sedang diproses. Penetapan command yang memakainya **menunggu Phase 5** dan pengukuran NFR-001 serta NFR-002.

## 10. Bantuan bertingkat

`/bantuan` pertama kali hanya menampilkan empat command harian dan langkah berikutnya pemain. Menu di bawahnya membuka topik Memulai, Produksi, Jual beli, Ujian, Bengkel, Praktik dan Masalah akun.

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
| FR-001, FR-010, FR-012, FR-013, FR-022, FR-068, FR-069, FR-108, FR-109 | `/profil`, `/pengaturan`, halaman Profil |
| FR-011, FR-016, FR-040, FR-041, FR-102 | `/mulai`, `/profesi`, `/quest` |
| FR-002, FR-007, FR-017, FR-045, FR-046 | `/work` dan pesan cerita |
| FR-008, FR-027, FR-028, FR-030, FR-035, FR-036, FR-042, FR-043, FR-047, FR-048, FR-049, FR-051, FR-052, FR-053, FR-056, FR-057, FR-073, FR-074 | `/produksi` |
| FR-058, FR-059, FR-060, FR-061, FR-062 | Energi dan jeda pada `/work`, `/produksi`, `/praktik` dan `/profil` |
| FR-070, FR-071 | `/ujian` |
| FR-034, FR-054, FR-055 | `/bengkel` |
| FR-003, FR-004, FR-026, FR-075 | `/praktik` |
| FR-023, FR-024, FR-025, FR-032, FR-156 | `/tas`, halaman Tas |
| FR-009, FR-018, FR-019, FR-020, FR-077, FR-078 | `/pasar`, halaman Pasar |
| FR-082, FR-083, FR-085, FR-086, FR-087 | `/permintaan`, papan permintaan, panel Quest Onee-sama |
| FR-021, FR-079 | `/toko`, halaman Toko dan biaya pada setiap konfirmasi |
| FR-084 | Pemberitahuan transaksi dan `/pengaturan` |
| FR-103, FR-104, FR-106, FR-107 | `/quest`, Beranda |
| FR-115, FR-116, FR-117, FR-118, FR-120, FR-123 | Pesan pembatasan, `/keluhan`, panel Kasus |
| FR-157 | Pencarian pemain di situs |
| FR-005, FR-006, FR-044, FR-072, FR-119, FR-143, FR-144, FR-145, FR-146, FR-147, FR-148, FR-149, FR-150, FR-151, FR-152, FR-153, FR-154, FR-155, FR-158 | Panel admin pada OS-UX-004 |

FR-044 dan FR-072 menguji keseimbangan. Panel ekonomi membantu Owner melihat hasilnya, tetapi ujinya tetap milik Phase 7.

Use case pemain yang aktif, yaitu UC-001, UC-002 dan UC-009, tersedia lewat `/produksi`, `/pasar` dan `/praktik`. Alur lain belum memiliki use case tersendiri dan dirancang langsung dari FR.

## 13. Pertanyaan terbuka

Pertanyaan di bawah belum diberi ID. Claude memasukkannya ke register setelah Product Owner menilai draf.

```
OPEN QUESTION: Apakah hasil bermain terlihat semua orang, sedangkan data pribadi dan penolakan hanya terlihat pemain itu?
Context : Bagian 3, berlaku untuk semua command.
Blocking: Ya, sebelum OS-UX-001 disetujui
Options : (a) seperti bagian 3; (b) semua jawaban pribadi dengan tombol bagikan; (c) semua jawaban terbuka
Impact  : (b) membuat channel sepi. (c) memenuhi channel dengan penolakan dan membuka data pribadi.
```

```
OPEN QUESTION: Lewat mana pemain menerima kabar barang laku, permintaan terpenuhi dan putusan keluhan?
Context : GAME-551 dan FR-118 tidak menyebut tempat pengiriman.
Blocking: Ya, sebelum OS-UX-001 disetujui
Options : (a) DM untuk transaksi yang dapat dimatikan, dan DM untuk putusan; (b) hanya Beranda dan command berikutnya; (c) keduanya dengan DM mati sejak awal
Impact  : DM bisa mengganggu atau gagal terkirim. Tanpa DM, pemain bisa terlambat tahu. Usulan Claude adalah (a), dengan Beranda tetap menyimpan kabar transaksi.
```

```
OPEN QUESTION: Apa nama uang di dalam permainan?
Context : Semua harga dan upah. GDD hanya menyebut mata uang terkecil.
Blocking: Ya, sebelum OS-UX-003 disetujui
Options : Dipilih Product Owner
Impact  : Nama yang terlambat berubah menyentuh hampir semua pesan.
```

```
OPEN QUESTION: Apakah petunjuk peluang cerita memakai persentase atau kata?
Context : FR-007 dan FR-046 mewajibkan petunjuk, tanpa bentuk pasti.
Blocking: Tidak
Options : (a) persentase; (b) kata seperti sering atau jarang
Impact  : Persentase lebih jujur dan mudah dibandingkan dengan peluang memakai kit. Kata menjaga suasana cerita tetapi mudah ditafsirkan berbeda. Usulan Claude adalah (a).
```
