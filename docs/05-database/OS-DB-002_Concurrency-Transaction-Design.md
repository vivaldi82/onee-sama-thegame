| Field | Nilai |
|---|---|
| Document ID | OS-DB-002 |
| Title | Concurrency & Transaction Design |
| Version | 0.9.7 |
| Status | Review |
| Owner | Vivaldi (Architect) |
| Created | 2026-12-31 |
| Last Updated | 2027-01-01 |
| Approved By | — |
| Related ADR | ADR-001, ADR-002, ADR-003, ADR-010, ADR-011, ADR-012, ADR-016, ADR-017 |
| Related CR | CR-005, CR-007, CR-008, CR-012, CR-013, CR-015, CR-016, CR-017, CR-018, CR-021, CR-022, CR-023, CR-024, CR-025 |
| Supersedes | — |

# Concurrency & Transaction Design

[Domain](OS-DOM-001_Domain-Model.md) · [ERD](OS-ERD-001_Entity-Relationship-Diagram.md) · [Tabel](OS-DB-001_Database-Specification.md) · [Transaksi](OS-DB-002_Concurrency-Transaction-Design.md) · [Migrasi](OS-DB-003_Migration-Strategy.md) · [Cakupan](OS-DB-004_Schema-Gap-Analysis.md)

Acuan untuk pertanyaan "aksi ini dikunci bagaimana". Dasarnya ADR-010, ADR-011, ADR-012 dan ADR-017. Dokumen ini menambahkan rincian tabel serta angka yang diserahkan ke Phase 6.

## 1. Pembungkus transaksi

Setiap aksi yang mengubah data memakai satu transaksi `READ COMMITTED`:

1. Ambil gerbang bersama: `pg_advisory_xact_lock_shared(1)`. Pada pernyataan berikutnya, baca `switch`.
2. Bila aksi menilai tenggat, ambil kunci sinyal bersama: `pg_advisory_xact_lock_shared(2)`. Baca `heartbeat` dan `pause` pada pernyataan berikutnya.
3. Simpan kunci percobaan ke `receipt`. Bila kuncinya sudah ada, catat pengulangan di `activity`, kembalikan hasil tersimpan dan selesai.
4. Pasang savepoint. Kunci baris `player` dari ID terkecil. Baca waktu PostgreSQL setelah kunci didapat dan pakai sebagai `at` pada semua baris riwayat.
5. Periksa pengajuan (`draft.used_action_id`), sanksi, lalu aturan permainan. Kunci objek lain menurut §2.
6. Tulis perubahan, `ledger`, `item_move`, `activity` dan `outbox`. Simpan hasil di `receipt`, lalu commit.

Bila aturan permainan menolak, aksi kembali ke savepoint. Hanya `activity` dan hasil penolakan yang tersimpan. Bila terjadi galat teknis, seluruh transaksi batal. Aplikasi mencatat galat itu sebagai baris `activity` baru setelah basis data pulih.

Waktu dari PostgreSQL dibawa di JavaScript sebagai teks. `Date` membuang mikrodetik, sehingga urutan dan perbandingan waktu dapat salah.

Aksi baca hanya menulis satu baris `activity` tanpa gerbang, tanda terima atau kunci akun.

### Kunci yang mencegah pengulangan

| Asal | Kunci `receipt` | Setelah ditolak |
|---|---|---|
| Discord | `d:` dan ID interaksi | Penolakan yang sama ditampilkan |
| Situs dan aplikasi Owner | `s:` dan ID permintaan (UUID versi 7) | Penolakan yang sama ditampilkan |
| Pekerja | `j:` dengan nama pekerjaan dan sasaran atau periodenya, misalnya `j:offer:81` | Kunci dilepas supaya pekerjaan dapat dicoba lagi |

Tombol konfirmasi memakai dua perlindungan. Setiap klik punya ID interaksi sendiri, sedangkan pengajuannya sama. Karena baris `player` pemilik pengajuan sudah terkunci, klik kedua selalu melihat `draft.used_action_id` dan mendapat hasil klik pertama. Penolakan tidak menghabiskan pengajuan, sehingga pemain dapat menekan lagi setelah uangnya cukup (ADR-010).

Hak sekali seumur akun dijaga kunci utama `player_right`. Hak harian dijaga `daily_quest`, dan satu pemenuhan per permintaan Onee-sama dijaga `onee_quest_player`.

### Angka teknis yang ditetapkan

| Hal | Nilai | Alasan |
|---|---|---|
| `BATAS_SINYAL` | 60 detik | Nilai CR-017, enam kali jarak sinyal. TASK-064 menguji tepat di batasnya |
| Jarak sinyal | 10 detik | ADR-011 |
| `lock_timeout` | 2 detik | ADR-010 |
| `lock_timeout` khusus sinyal bot | 500 ms. Menjadi 2 detik bila sinyal terakhir sudah 30 detik | Selama bot mengantre, pemain di belakangnya ikut menunggu. Batas pendek menurunkan tunggu terlama dari sekitar 2,1 detik menjadi 0,62 detik (TASK-065). Bila transaksi panjang terus bersambung, batas pendek saja membuat sinyal tidak pernah tersimpan, sehingga batasnya kembali 2 detik |
| Pengulangan deadlock (`40P01`) | Paling banyak 3 kali, kunci dan waktu penerimaan tetap | Deadlock berarti urutan kunci dilanggar, jadi kejadiannya juga dicatat sebagai galat |
| Pengulangan `55P03` | Aksi pemain 1 kali, sinyal bot terus dicoba setiap detik | Pemain tidak menunggu lebih dari sekitar 4 detik. Sinyal yang berhenti akan terbaca sebagai layanan mati |
| Masa pengajuan | 15 menit | Sama dengan masa token interaksi Discord. Pengajuan yang lewat dijawab "sudah kedaluwarsa" |
| Tanda terima dan pengajuan disimpan | 7 hari | Permintaan situs yang ID-nya lebih tua dari 1 hari ditolak, sehingga penghapusan tidak membuka pengulangan |
| Pesan keluar, satu pengambilan | 20 pesan, masa pengerjaan 60 detik | Satu kelompok selesai jauh sebelum batasnya pada laju Discord |
| Pesan keluar, jeda ulang | 5 detik, 30 detik, 2 menit, 10 menit, 1 jam | Enam percobaan. Waktu tunggu dari Discord didahulukan bila ada |
| Pesan terkirim atau gagal disimpan | 30 hari | Kejadian asalnya tetap ada di riwayat |
| Umur riwayat sebelum dipadatkan | 35 hari | OS-DB-001 §2 |

Angka ini mengatur kerja program dan tidak memengaruhi ekonomi. Perubahan setelah Gate 6 memerlukan CR.

## 2. Urutan kunci

| Urutan | Objek | Bentuk kunci |
|---:|---|---|
| 1 | Gerbang | Advisory 1. Bersama untuk aksi, eksklusif untuk tombol panel |
| 2 | Sinyal | Advisory 2. Bersama untuk penilai tenggat, eksklusif untuk bot |
| 3 | `receipt` | Kunci utama |
| 4 | `player` | `FOR UPDATE`, ID naik. Baris milik satu akun di `player_profession`, `daily_quest`, `workshop_group` dan `story_order` ikut terlindungi |
| 5 | `offer`, `buy_request`, `onee_quest`, `story`, `case_file`, `sanction`, `correction` | `FOR UPDATE`. Bila lebih dari satu, urut tabel seperti di kolom ini, lalu ID naik |
| 6 | `stack`, lalu `unit` | `FOR UPDATE`, ID naik |
| 7 | `player_right`, `onee_quest_player` | Kunci utama saat ditulis |
| 8 | `week`, `week_reward`, lalu `serial_counter` menurut jenis, lalu advisory praktik | Paling akhir supaya aksi lain menunggu sesingkat mungkin |

`stack` memiliki kunci unik. Penggabungan ke baris yang sudah ada hanya terjadi pada akun yang barisnya sudah dikunci di langkah 4.

ID penjual dibaca sebelum transaksi untuk menentukan urutan `player`. Aman karena penjual pada satu penawaran tidak pernah berubah.

Penguncian optimistik hanya dipakai untuk pesan keluar, lewat `lease_token`. Data nilai selalu memakai kunci baris.

## 3. Aksi bernilai

Semua aksi memakai §1. Kolom Kunci hanya menyebut yang ditambahkan aksi itu. P berarti `player`. "Sinyal" berarti langkah 2 berlaku, dan kunci itu selalu diambil sebelum `receipt`. Urutan terbalik dapat membuat dua kiriman dari aksi yang sama saling menunggu di belakang bot.

| Aksi | Kunci, berurutan | Perubahan dalam satu transaksi | Pengaman kedua |
|---|---|---|---|
| Pilih profesi pertama | P | Profesi, hak bonus menurut populasi, langkah pemula 1, ledger 21 | `player_right` jenis 1 |
| `work` | P, `story_order` | Energi, jeda, hitungan kerja, EXP, ledger 20, cerita bila muncul | `receipt` |
| Pilih permintaan pekerjaan Onee-sama | sinyal, P | `player.quest_pick`. Permintaan barang, yang sudah selesai atau berakhir ditolak | Baris P |
| Produksi satuan atau massal | sinyal, P, `stack`, `unit`, `onee_quest_player`, `serial_counter` | Bahan habis, alat aus, barang terbit, bengkel, EXP, energi, quest harian, kemajuan permintaan Onee-sama, cerita | CHECK jumlah dan daya tahan |
| Jawab cerita | P, `story`, `stack` atau `unit` | Kit habis bila dipakai, hasil undian, bonus, cerita ditutup | `story.state` |
| Praktik | sinyal, P pembeli dan penjual, `offer`, `stack` atau `unit`, advisory praktik | Pembelian seperti di bawah, hitungan kerja, energi, jeda, EXP, barang habis atau terikat | Stok dihitung setelah kunci praktik |
| Pasang penawaran | P, `stack` atau `unit` | Barang disisihkan, `offer` dibuka | Jumlah penawaran aktif dihitung setelah P terkunci |
| Beli paket | sinyal, P kedua pihak, `offer`, barang | Ledger 10, 11 dan 30, barang berpindah, `trade`, pesan untuk penjual | `offer.state` |
| Tarik penawaran | sinyal, P penjual, `offer`, barang | Barang kembali | `offer.state` |
| Penawaran kedaluwarsa | sinyal, P penjual, `offer`, barang | Barang kembali | `offer.state`, `j:offer:<ID>` |
| Pasang permintaan | P | Ledger 1, `buy_request` dibuka | CHECK saldo |
| Tarik atau kedaluwarsa permintaan | sinyal, P, `buy_request` | Ledger 2 | `buy_request.state` |
| Penuhi permintaan | sinyal, P kedua pihak, `buy_request`, barang | Ledger 12, 13 dan 31, barang berpindah, `trade` | `buy_request.state` |
| Pasang permintaan Onee-sama | P pembuat, `week` | Baris pekan dibuat bila belum ada, pemakaian anggaran bertambah, `onee_quest` dibuka | CHECK anggaran |
| Penuhi permintaan Onee-sama | sinyal, P, `onee_quest`, barang, `onee_quest_player`, `week_reward` | Barang keluar, hadiah terbit, kuota bertambah | CHECK kuota |
| Batal atau kedaluwarsa permintaan Onee-sama | sinyal, P Owner bila dibatalkan, `onee_quest` | Status ditutup. Anggaran tidak kembali | `onee_quest.state` |
| Beli di Toko | P | Ledger 32, jatah harian, barang terbit tanpa pembuat | Jatah diperiksa setelah P terkunci |
| Beli bekal belajar | P | Ledger 35, EXP profesi aktif | `study_day` diperiksa setelah P terkunci |
| Beli benda koleksi | P, `collectible` | Ledger 36, tingkat naik satu, jatah harian | `collect_used`. Benda yang sudah di tingkat tertinggi ditolak tanpa memotong uang |
| Beli hiasan profil | P, `player_right` | Ledger 37, hak hiasan | `player_right` jenis 7 |
| Lihat atau ganti titipan | sinyal, P, `errand` | Baris hari ini dibuat setelah quest pemula selesai. Profesinya diganti hanya bila pasar tidak punya penawaran dari profesi itu | Kunci utama akun dan hari |
| Serahkan titipan | sinyal, P, `errand`, `stack` atau `unit`, `collectible` | `item_move` 6, EXP, tingkat koleksi naik satu. Tanpa uang. Bila semua set penuh dan pemain sudah diberi tahu, hanya EXP | `claim_action_id` |
| Beli kosmetik | P, `player_right` | Ledger 33, hak kosmetik | `player_right` jenis 7 |
| Pindah profesi | P | Ledger 34, profesi aktif, waktu pindah | `profession_since` |
| Ujian | P, `stack` atau `unit`, `player_right` | Bahan habis, lisensi, pencapaian, gelar | `player_right` jenis 4 |
| Klaim quest harian | P, `daily_quest` | EXP bagi profesi yang tercatat | `claim_action_id` |
| Klaim hadiah tujuh hari | P, `player_right` | Ledger 22, barang terbit | `player_right` jenis 2, satu per hari |
| Pasang peningkatan atau perawatan bengkel | P, `unit` | Satu unit habis, tingkat atau kesiapan berubah | `unit.gone_at` |
| Kunci atau lepas barang | P, `stack` atau `unit` | Status kunci pemain | Barang yang disisihkan ditolak CHECK |
| Koreksi uang atau barang | P Owner dan pemain, `correction`, barang | Ledger 3 atau `item_move` 8 dan 9 | `applied_action_id`, indeks unik selisih |
| Sanksi, pencabutan dan banding | P staf dan pemain, `case_file`, `sanction` | Status kasus dan sanksi. Bonus cerita yang ditahan cair setelah pembatasan terakhir berakhir | Pembatasan dibaca setelah P terkunci |
| Catat hasil dugaan | advisory 4, `case_file` terbuka per penerima, `suspicion` | Kasus dibuat atau buktinya diperbarui. Akun tidak disentuh | `case_suspect`, `j:suspect:<hari>` |
| Nyatakan akun ganda terbukti | P Owner, akun utama dan pemasok yang dipilih, lalu `case_file`, `sanction`, `offer`, `buy_request`, barang | Kasus diputus, akun utama ditangguhkan, tiap pemasok mendapat satu blokir dari putusan ini seperti baris di bawah | `case_file.state`, `sanction_case` |
| Blokir permanen | P Owner dan pemain, `offer`, `buy_request`, barang | Sanksi, semua penawaran dan permintaan ditutup, isinya kembali | `offer.state` |

Penjelasan tambahan:

- **Kemajuan permintaan Onee-sama** ditulis produksi tanpa mengunci `onee_quest` dan tanpa menilai tenggat. Bila permintaan ditutup pada saat yang sama, kemajuan dapat tertulis sesudahnya, tetapi tidak memberi apa pun. Hadiah hanya terbit lewat aksi "Penuhi permintaan Onee-sama", yang mengunci permintaan lalu memeriksa status, tenggat dan kuota. Mengunci permintaan pada setiap produksi akan membuat semua pembuat barang saling menunggu.
- **Pekerjaan untuk satu permintaan.** Produksi memilih satu permintaan pekerjaan yang masih aktif dan belum dipenuhi pemain itu: pilihan pemain, atau yang tenggatnya paling dekat setelah ditambah jeda. Bila tenggatnya sama, ID terkecil dipakai. Pilihan disimpan di baris pemain dan berlaku sampai diganti, hitungan pekerjaannya cukup, atau permintaannya ditutup (CR-025). Sesudah itu pilihan diabaikan dan pekerjaan kembali mengikuti tenggat terdekat, tanpa menolak pekerjaannya (USULAN, FR-074). Kolomnya tidak perlu dikosongkan karena permintaan yang sudah berakhir tidak dibuka lagi. Hanya permintaan yang dibuka pada atau sebelum waktu aksi yang dihitung. Bila sinyal bot sudah lebih tua dari `BATAS_SINYAL`, tenggatnya dinilai pada sinyal itu (OS-ARC-001), karena pekerjaan yang masuk ke permintaan lain tidak dapat ditarik kembali.
- **Putusan atas dugaan.** Menutup kasus dan menyatakannya terbukti sama-sama membawa waktu ubah kasus yang Owner lihat. Bila pemeriksaan harian sudah memperbarui buktinya, keduanya ditolak dan Owner membaca ulang. Akun yang dipilih harus ada di dalam bukti. Urutan sanksi akun utama dihitung setelah akunnya terkunci. Bila akun utama sudah punya tiga pelanggaran, pilihannya diserahkan kepada Owner (GAME-824).
- **Blokir dari beberapa putusan.** Setiap putusan menulis barisnya sendiri, juga bila pemasoknya sudah diblokir. Akun tetap diblokir selama satu baris masih berlaku. Dengan begitu hasilnya tidak bergantung pada urutan putusan dan banding.
- **Banding atas blokir permanen** mengunci `sanction`, lalu memeriksa apakah blokir itu sudah pernah dibanding. Banding yang dikabulkan hanya membatalkan putusan yang dirujuk. Putusan lain tetap berlaku (PO, OQ-169).
- **Pencatatan dugaan** berjalan satu per satu lewat advisory 4. Tanpa itu, pekerjaan untuk dua hari yang berjalan bersamaan dapat melewati bukti salah satunya.
- **Titipan dan isi pasar.** Pergantian profesi dan penerimaan tahap lain bergantung pada penawaran pemain lain. Penawaran itu hanya dibaca, tidak dikunci. Penawaran yang muncul atau hilang pada saat yang sama dapat membuat hasilnya mengikuti keadaan sesaat sebelumnya, tanpa memengaruhi uang atau barang orang lain. Yang dihitung hanya barang yang memang dapat diserahkan: buatan profesi itu, bukan buatan penerima titipan, bukan barang Toko dan belum terpakai.
- **Stok praktik.** Dua praktik atas dua unit berbeda dapat sama-sama membaca stok sebelum yang lain selesai. Karena itu praktik mengambil kunci advisory `(3, jenis × 4 + tingkat)` di urutan 8, setelah menutup penawarannya, lalu menghitung stok pada pernyataan berikutnya. Unitnya sendiri ditambahkan kembali ke hitungan. Penjual yang menarik barang tidak perlu kunci ini. Penarikannya terjadi sebelum atau sesudah hitungan itu.
- **Produksi massal** memakai satu transaksi. Hitungan bengkel berjalan berurutan di memori, lalu ditulis sekali.
- **Undian** dilakukan setelah semua kunci didapat. Hasilnya disimpan di `activity.detail`, sehingga pengulangan tidak mengundi lagi.
- **Cerita yang tenggatnya lewat** ditutup pekerja dengan bonus aman. Bila akun dibatasi, statusnya menjadi 3 dan bonusnya cair setelah pembatasan berakhir (CR-007).
- **Sanksi yang berakhir sendiri** tidak memerlukan pekerjaan. Aksi membandingkan `ends_at` dengan waktu PostgreSQL.

## 4. Persaingan yang diperiksa

| Persaingan | Yang terjadi |
|---|---|
| Klik ganda | Klik kedua menunggu `receipt` atau `player`, lalu mendapat hasil pertama |
| Dua pembeli, penarikan dan kedaluwarsa pada satu paket | Semua mengunci penjual. Yang pertama mengubah `offer.state`, sisanya ditolak |
| Satu saldo untuk dua pembelian | Pembelian kedua membaca saldo setelah yang pertama selesai |
| Barang dipakai sambil dijual | Keduanya mengunci `player` pemilik |
| Dua akun saling membeli | Kedua aksi mengunci akun dengan ID lebih kecil dahulu, sehingga tidak saling menunggu |
| Pembekuan saat pembelian | Pembelian memeriksa sanksi setelah akun terkunci. Pembekuan mengunci akun yang sama |
| Dua koreksi atas satu selisih | Satu selisih hanya punya satu baris, dan baris itu hanya dapat dijalankan sekali |
| Dua permintaan Onee-sama untuk sisa anggaran | `week` dikunci dan CHECK menolak kelebihan |
| Nomor seri serentak | Penghitung dikunci sampai commit. Transaksi yang batal mengembalikan nomornya, sehingga tidak ada celah |

**Saldo negatif** ditutup tiga lapis: aturan aksi setelah kunci, CHECK pada `player`, dan CHECK pada saldo setelah di `ledger`. Jalan untuk mengurangi saldo tanpa kunci baris tidak ada, karena `UPDATE` sendiri mengunci baris.

**Barang tanpa catatan** dicegah lewat pembungkus. Basis data tidak memaksanya dengan trigger, karena trigger menambah kerja pada setiap aksi. Pemeriksaan malam (§7) menemukan pelanggarannya, dan pengujian wajib menjalankan pemeriksaan yang sama setelah setiap uji nilai.

## 5. Pekan, maintenance dan tenggat

**Anggaran pekan** dibuat oleh permintaan Onee-sama pertama pekan itu ([ADR-017](../14-adr/ADR-017-anggaran-pekan-saat-dibutuhkan.md)). Pemasangan menjalankan `insert ... on conflict do nothing` pada `week`, mengunci barisnya, lalu memeriksa sisa anggaran. Aksi pemain tidak menyentuh tabel itu, sehingga pergantian pekan tidak menahan siapa pun. Dashboard menampilkan anggaran penuh bila barisnya belum ada.

**Maintenance dan tombol fitur** mengambil advisory 1 secara eksklusif, mengubah `switch`, lalu membuka atau menutup baris `pause` dengan waktu setelah kunci didapat.

**Sinyal bot** mengambil advisory 2 secara eksklusif, lalu membaca waktu. Bila sinyal terakhir berumur lebih dari 60 detik, baris `pause` dengan sebab 3 disimpan dalam transaksi yang sama.

**Tenggat** disimpan sebagai `opened_at` dan `due_at` tanpa jeda. `is_due` menjumlahkan gabungan selang `pause` untuk fitur itu dan untuk seluruh permainan. `due_at` hanya batas awal bagi pekerja, karena jeda selalu memundurkan tenggat. Dua pemeriksaan memakai waktu yang berbeda (ADR-011):

- Pembeli atau pemasok ditolak bila `is_due` benar pada waktu PostgreSQL saat itu. Penawarannya tidak berubah.
- Penyelesaian permanen, seperti kedaluwarsa, memerlukan `is_due` benar pada `heartbeat.seen_at`. Memakai waktu saat itu adalah kesalahan: TASK-065 menemukan 250 penawaran yang ditutup selama bot mati, padahal tenggatnya kemudian mundur. Pencocokan §7 tidak menangkapnya, sehingga pengujian produk harus memuat kasus ini.

Tenggat pasar, permintaan, cerita dan permintaan Onee-sama ikut berhenti. Jeda kerja, `JEDA_PINDAH`, sanksi, hari dan pekan tetap berjalan.

## 6. Pekerjaan tanpa pemain

| Pekerjaan | Cara mengambil | Bila terhenti |
|---|---|---|
| Tenggat | Baca paling banyak 50 baris menurut `due_at`, lalu jalankan satu aksi per baris | Baris yang belum selesai muncul lagi pada putaran berikutnya |
| Pesan keluar | `FOR UPDATE SKIP LOCKED`, beri `lease_token` baru, commit, kirim, lalu tandai bila tandanya masih sama | Dapat diambil lagi setelah 60 detik. Pesan dapat terkirim dua kali |
| Dugaan akun ganda | Setelah hari berganti, baca 28 hari dalam satu transaksi `REPEATABLE READ READ ONLY` pada satu koneksi tanpa proses paralel, lalu catat hasilnya dalam transaksi kedua | Diulang seluruhnya. Hasilnya tidak berganda |
| Ringkasan hari | Hapus dan tulis ulang lima tabel `day_*` untuk satu hari dalam satu transaksi | Diulang seluruhnya |
| Pemadatan | `pack_history` per jenis, hari dan sepuluh akun | Paket yang belum commit tidak menghapus apa pun |
| Pembersihan | Hapus `receipt`, `draft` dan `outbox` lama, paling banyak 1.000 baris per transaksi | Dilanjutkan pada putaran berikutnya |

## 7. Pencocokan malam

Hasil yang tidak nol menulis "Catatan uang tidak cocok" di dashboard dan disimpan di `day_close.mismatches`:

1. Saldo dan sisihan setiap akun sama dengan nilai sesudah pada baris ledger terakhirnya.
2. Setiap baris ledger melanjutkan nilai baris sebelumnya.
3. Sisihan setiap akun sama dengan jumlah bayaran permintaannya yang aktif.
4. Baris golongan 1 berjumlah nol pada setiap transaksi.
5. `trade` cocok dengan ledger untuk harga bersih dan potongannya.
6. Tumpukan setiap akun sama dengan jumlah riwayat barangnya.
7. Daya tahan unit sama dengan nilai awal dikurangi seluruh aus.
8. Pemilik unit sama dengan penerima terakhirnya.
9. Nomor seri tiap jenis berurutan tanpa celah.
10. Isi penawaran aktif sama dengan jumlah yang ditawarkan.
11. Penyerahan pertama tidak melebihi jumlah yang dibuat.
12. Setiap baris uang dan barang punya aksi yang berhasil.

Setelah pemadatan, butir 1 dan 2 tetap dapat diperiksa dari baris yang tersisa. Butir 6 dan 7 memakai jumlah pada hari pemadatan terakhir ditambah riwayat sesudahnya. Pekerja menghitung jumlah itu dari paket. Bagian ini belum dicoba.

## 8. Bukti dan yang belum terbukti

[Uji rancangan](../../drafts/uji-data/HASIL.md) menjalankan §1 sampai §4 pada skema lengkap untuk `work`, produksi, penawaran, pembelian, penarikan, kedaluwarsa, permintaan pemain, koreksi, seri dan urutan cerita. Kedua belas pencocokan lulus setelah setiap uji.

[TASK-065](../ai/tasks/TASK-065-uji-beban-pekan-dan-sinyal.md#hasil-diisi-pelaksana) menjalankan pembukaan pekan dan kunci sinyal di bawah beban pada laptop PO, dengan 100 akun dan 20 aksi serentak:

- Uji ini memakai skema sebelum CR-021 (`456540d`), ketika `week` masih menyimpan saldo dan pembukaannya menahan semua aksi. ADR-017 menghapus pembukaan itu.
- Sepuluh pergantian pekan memberi satu baris `week` dengan saldo yang tepat, tanpa aksi hilang.
- Sinyal bot tersimpan 90 dari 90 kali saat pembelian terus berjalan, dan tidak pernah ada jeda palsu.
- Satu transaksi yang macet 3 detik saat pekan dibuka membuat pemain lain menunggu sampai 3,1 detik. Dua dari 300 aksi perlu dicoba ulang, dan keduanya berhasil.

Setelah tinjauan, Claude mengulang uji layanan mati dan sinyal di bawah transaksi panjang dengan aturan §5 dan batas waktu §1. Keduanya lulus di mesin cloud. Batas yang kembali 2 detik belum dijalankan di laptop.

Uji ADR-017 memasang 20 permintaan serentak pada pekan kosong sebanyak 20 kali dan tidak pernah melampaui anggaran. Saat permintaan pertama pekan itu macet 1,5 detik, aksi pemain terlama selesai dalam 16 ms. Keduanya dijalankan di mesin cloud.

Uji CR-022 sampai CR-024 menjalankan pemeriksaan pada 1.000 akun dan 5,6 juta aksi sambil 20 pemain terus bertransaksi. p95 aksi pemain naik dari 24 menjadi 34 ms, jauh di bawah batas 1 detik NFR-001. Kasus, sanksi, banding, hitungan pekerjaan dan set koleksi lama juga diuji dengan kiriman serentak. Semuanya dijalankan di mesin cloud.

[TASK-081](../ai/tasks/TASK-081-uji-kasus-akun-ganda.md#hasil-diisi-pelaksana) mengulang beban itu di laptop PO dengan PostgreSQL dibatasi 300 MB. p95 aksi pemain 45 ms saat diperiksa. Setelan awal dengan `shared_buffers` 128 MB kehabisan ruang, sedangkan `shared_buffers` 32 MB dan `max_parallel_maintenance_workers` 0 lulus dua kali. Karena itu kedua nilai terakhir menjadi usulan setelan. OS-ARC-001 §13 masih menulis 128 MB sebagai usulan dan disesuaikan saat angka itu diukur pada program sebenarnya.

Uji yang sama menemukan tiga celah pada penutupan kasus, blokir dari dua putusan dan banding. Claude memperbaikinya dan mengulang semua urutannya di mesin cloud, masing-masing 50 kali, tanpa kegagalan.

[TASK-083](../ai/tasks/TASK-083-uji-pilihan-dan-perbaikan-kasus.md#hasil-diisi-pelaksana) mengulang perbaikan itu dan menguji pilihan permintaan di laptop PO. Semuanya lulus, termasuk 2.000 langkah acak yang dibandingkan dengan model terpisah. Codex juga menemukan dua celah waktu pada pemilihan permintaan lewat pembacaan. Claude menutup keduanya dan mengujinya di mesin cloud. Penutupan itu belum dijalankan di laptop.

Belum terbukti pada skema ini:

- praktik, ujian, bengkel, penangguhan keempat dan hadiah barang dari permintaan Onee-sama. Rancangannya memakai kunci yang sama, tetapi ujinya baru ada bersama kode di Phase 13 sampai 15;
- pesan bagi pemain saat `55P03`, yang ditulis di Phase 10.
