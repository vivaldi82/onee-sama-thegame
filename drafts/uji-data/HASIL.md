# Uji rancangan data Phase 6

Dijalankan Claude pada 2026-12-31 dan diulang 2027-01-01 setelah TASK-065, CR-020, CR-021 sampai CR-025 dan ADR-017, PostgreSQL 16.16 di mesin cloud. Semua harga, resep dan sebaran aksi adalah data uji. Kecepatannya bukan ukuran laptop PO.

## Isi folder

| Berkas | Guna |
|---|---|
| `skema.sql` | Spesifikasi 50 tabel, fungsi dan hak akses. Belum menjadi migrasi |
| `alat.mjs` | Purwarupa pembungkus transaksi dan 12 pencocokan |
| `coba.mjs` | Uji persaingan, asal barang, jeda, beban dan hak akses |
| `dugaan.mjs` | Kueri pemeriksaan akun ganda, pencatatan kasus, putusan dan banding. Ambang datang dari pemanggil |
| `coba-dugaan.mjs` | Uji FR-161, termasuk 1.000 akun selama 28 hari. Memakai ambang data uji TASK-080, bukan ambang rilis |
| `ukur.mjs`, `ukur.json` | Ukuran, pemadatan dan waktu kueri |
| `buat-spesifikasi.mjs` | Mencocokkan skema dengan SRS dan mengisi tabel di OS-DB-001 dan OS-DB-004 |

`coba.mjs`, `coba-dugaan.mjs` dan `ukur.mjs` menghapus skema `public`. Pakai basis data kosong. Pasang `pg` dengan `npm ci` di `drafts/uji-transaksi/`.

## Kebenaran

Dua belas pencocokan OS-DB-002 §7 diperiksa setelah setiap kelompok, dan semuanya kosong.

| Uji | Hasil |
|---|---|
| 20 permintaan Onee-sama serentak pada pekan kosong, 20 kali | Selalu delapan yang muat dalam anggaran, dengan satu baris pekan |
| Permintaan pertama pekan baru macet 1,5 detik, 15 pemain terus bekerja | 2.269 aksi selesai, terlama 16 ms |
| Klik ganda, 100 kali | Satu upah setiap kali |
| Tombol konfirmasi ditekan dua kali dengan interaksi berbeda, 100 kali | Satu pembelian. Penolakan karena uang kurang tidak menghabiskan pengajuan |
| Pekerja datang sebelum tenggat | Ditolak, lalu berhasil setelah tenggat |
| Dua pembeli, penarikan dan kedaluwarsa pada satu paket, 100 kali | Tidak pernah lebih dari satu akhir |
| Saldo cukup untuk satu dari dua pembelian, 50 kali | Satu pembelian |
| 60 alat dibuat serentak | Nomor seri tanpa celah |
| Tiga perintah koreksi atas satu selisih | Satu koreksi |
| Urutan cerita, 40 putaran untuk lima dan dua cerita | Setiap putaran lengkap dan tidak ada cerita berurutan yang sama |
| Stok lama dan baru dijual, lalu dijual lagi | 6 dari 12 unit baru dihitung laku, sekali saja |
| Jeda yang saling tumpang tindih | Dihitung sekali |
| Lima penawaran jatuh tempo selama bot mati | Tidak ditutup, tenggat mundur sepanjang jeda, lalu semuanya ditutup |
| Tiga transaksi panjang terus memegang kunci sinyal selama 9 detik | Umur sinyal paling lama 2,5 detik dengan batas yang kembali 2 detik. Dengan 500 ms tetap, sinyal tidak pernah tersimpan |
| Satu sumber dan satu pengeluaran baru | Cukup didaftarkan di `ledger_kind` |
| Bekal belajar dibeli 10 kali serentak, koleksi 20 kali serentak dengan jatah 8 | 1 dan 8 berhasil. Benda di tingkat tertinggi tidak memotong uang |
| Titipan selama 12 hari, tiap hari diserahkan 5 kali serentak | Satu berhasil setiap hari, tanpa mengubah jumlah uang. Keempat profesi lain muncul sekali sebelum berulang |
| Isi titipan | Dua bahan sejenis dari dua pembuat diterima. Satu unit, dua jenis berbeda dan profesi lain ditolak tanpa efek |
| Titipan berupa alat | Satu alat baru diterima sekali. Buatan sendiri, Toko dan alat terpakai ditolak |
| Barang tahap lain | Diterima hanya bila pasar tidak menawarkan dua unit sejenis pada tahap yang diminta |
| Profesi titipan diganti | Ditolak selama pasar punya penawarannya. Profesi yang diganti tetap mendapat giliran |
| Quest pemula belum selesai | Tidak ada titipan |
| Koleksi bulan ini penuh | Titipan dapat menaikkan benda set lama. Selama satu benda belum penuh, benda set lama ditolak dan barang titipan tidak hilang |
| Satu pekerjaan, beberapa permintaan Onee-sama | Hanya permintaan yang berakhir paling dulu, atau pilihan pemain, yang bertambah. Lima kiriman yang sama menambah satu |
| Pilihan permintaan (CR-025) | Bertahan pada beberapa pekerjaan. Setelah diganti, terpenuhi atau ditutup, pekerjaan berikutnya mengikuti urutan biasa. Permintaan barang dan yang berakhir tidak dapat dipilih |
| Semua set koleksi penuh | Titipan memberi EXP tanpa mengubah koleksi. Ditolak selama satu benda belum penuh |
| Satu tempat tersisa pada permintaan, delapan pemain | Satu berhasil |
| Alat terpakai dan barang Toko pada permintaan Onee-sama | Ditolak tanpa efek. Alat baru diterima |
| Label Toko | Bertahan setelah tumpukan dipecah dan dijual dua kali |
| Nilai tengah harga | Sama dengan hitungan pecahan bulat pada 200 sampel acak. Satu penjualan 10 kali harga tidak menggeser batas |
| 20 aksi serentak selama 8 detik | Tanpa galat. 1.315 percobaan per detik dengan p95 25,2 ms. Setelah CR-025, 1.091 per detik dengan p95 31,3 ms saat uji lain berjalan di mesin yang sama |
| Saldo pada waktu lampau | 1.500 dari 1.500 sama dengan salinan saat itu |
| Dashboard dibuka 72 kali selama beban: uang awal ditambah arus dibanding uang akhir | Selalu cocok dalam satu snapshot. Tanpa snapshot, 71 dari 72 menampilkan selisih semu |
| Uang di 10% akun teratas pada 15 waktu lampau | Sama dengan salinan saat itu |
| Akun aktif 10, 11 dan 20 orang | Akun teratas 1, 2 dan 2. Pekerjaan sesaat sebelum pekan, sesudah jam hitung atau yang ditolak tidak dihitung |
| Peran basis data dan CHECK | Semua perintah terlarang ditolak |

Empat kesalahan ditemukan dan diperbaiki:

- Pekerjaan yang ditolak menyimpan kuncinya, sehingga penawaran tidak pernah dapat kedaluwarsa. Kunci pekerjaan yang ditolak sekarang dilepas.
- Tombol konfirmasi yang ditekan dua kali punya dua ID interaksi. Pengajuan sekarang menyimpan aksi yang memakainya.
- Purwarupa menutup penawaran berdasarkan jam saat itu, bukan sinyal bot. Codex menemukannya di TASK-065.
- Fungsi `paused` gagal bila sinyal terakhir lebih tua dari pembukaan penawaran. Kasus itu muncul setelah perbaikan di atas.

## Dugaan akun ganda

| Uji | Hasil |
|---|---|
| Kelompok uji TASK-080, 1.430 akun | Golongan, pemasok dan nilainya sama dengan kueri TASK-080: 9 kuat dan 23 perlu dilihat |
| Pemeriksaan diulang, termasuk lima kali serentak | Tetap satu kasus. Saldo, pesan dan hitungan pelanggaran tidak berubah |
| Kasus ditutup | Tetap tertutup untuk pemasok dan golongan yang sama. Muncul lagi dengan catatan lama saat ada pemasok baru atau golongannya naik |
| Nilai pada bukti | Sama dengan ledger |
| Putusan dikirim 10 kali, lima di antaranya dengan kunci berbeda | Satu pelanggaran bagi akun utama, satu blokir bagi tiap pemasok yang dipilih. Pemasok lain tetap dapat bermain |
| Kasus berikutnya | Penangguhan 7 hari |
| Blokir saat penawarannya sedang dibeli | Penawaran terjual atau ditutup, tidak pernah keduanya. Sisihan permintaan kembali |
| Kasus ditutup setelah buktinya berubah | Ditolak, Owner membaca ulang |
| Banding dikirim lima kali, lalu dikabulkan | Satu banding. Akun dapat bermain lagi, penawarannya tidak dipasang kembali, banding kedua ditolak |
| 1.000 akun, 28 hari, 5,6 juta aksi, 112.000 jual beli | 1,5 detik tanpa pemain |
| Pemeriksaan yang sama, enam kali berturut-turut, saat 20 pemain bertransaksi | Paling lama 5,6 detik. p95 aksi pemain 34 ms, dibanding 24 ms tanpa pemeriksaan. Terlama 128 ms |

Data 1.000 akun dibuat acak dan hanya memuat tiga kelompok dugaan, sehingga angka itu mengukur kecepatan, bukan ketepatan deteksi.

### Uji laptop dan perbaikannya

Codex menjalankan [TASK-081](../../docs/ai/tasks/TASK-081-uji-kasus-akun-ganda.md#hasil-diisi-pelaksana) di laptop PO dengan PostgreSQL 300 MB. Pemeriksaan memakan 7,4 sampai 7,5 detik sendirian dan paling lama 16,2 detik bersama pemain. p95 aksi pemain 45 ms. Setelan memori awal gagal. Yang lulus: `shared_buffers` 32 MB dan `max_parallel_maintenance_workers` 0.

Empat celah diperbaiki Claude. Celah keempat ditemukan Codex lewat pembacaan, tanpa uji:

| Celah | Perbaikan | Uji ulang, 50 kali |
|---|---|---|
| Kasus dapat ditutup walau buktinya baru bertambah | Penutupan memeriksa waktu ubah kasus seperti putusan | 25 ditolak, 25 membuka kasus baru |
| Putusan kedua tidak tercatat pada pemasok yang sudah diblokir | Satu baris blokir untuk tiap putusan | Kedua putusan tercatat |
| Banding atas putusan pertama membebaskan akun walau putusan kedua berlaku | Sama seperti di atas | Akun tetap diblokir oleh putusan kedua pada kedua urutan |
| Dua hari yang dicatat bersamaan dapat melewati satu bukti | Pencatatan berjalan satu per satu | Kedua bukti tersimpan dalam satu kasus |

Codex mengusulkan tabel tambahan untuk celah kedua dan ketiga. Tabel `sanction` sudah dapat memuatnya, sehingga tidak ada tabel baru. Jalankan `DATABASE_URL=... node drafts/uji-kasus-ganda/uji.mjs`. Hasilnya di [`hasil-ulang.json`](../uji-kasus-ganda/hasil-ulang.json), sedangkan `hasil.json` memuat uji sebelum perbaikan.

### Pilihan permintaan di laptop

Codex menjalankan [TASK-083](../../docs/ai/tasks/TASK-083-uji-pilihan-dan-perbaikan-kasus.md#hasil-diisi-pelaksana) di laptop PO. Keempat perbaikan di atas lulus, begitu juga pilihan permintaan dan titipan saat koleksi penuh. Dari pembacaan, Codex menemukan dua celah waktu. Claude menutupnya di `alat.mjs` dan menambahkan uji yang gagal bila salah satu perbaikannya dilepas:

| Celah | Perbaikan | Uji |
|---|---|---|
| Setelah layanan mati, pilihan yang masih berlaku dapat dianggap berakhir karena jedanya belum tersimpan | Memilih dan bekerja memakai kunci sinyal. Sinyal yang lebih tua dari 60 detik dipakai sebagai waktu penilaian | 20 kali saat bot sedang menyimpan jeda, dan sekali sebelum jeda disimpan. Semua pekerjaan masuk ke pilihan pemain |
| Permintaan yang terbit setelah waktu aksi dapat ikut dihitung | Hanya permintaan yang dibuka sampai waktu aksi | Permintaan disisipkan tepat sebelum daftar dibaca. Pekerjaan tidak masuk ke sana dan pilihan ke sana ditolak |

## Ukuran dan kecepatan baca

Data: 100 akun, 200 percobaan sehari, 42 hari. Rinciannya ada di OS-DB-001 §3 dan §6.

- Setelah dipadatkan, catatan aksi, uang dan barang memakai 8,7 byte per aksi. Batas NFR-008 adalah 40 byte.
- Seluruh catatan satu hari dibuka kembali dan sama dengan asalnya.
- Pemadatan satu hari memakan 0,8 detik.
- Kueri uang 10% teratas ditambahkan setelah pengukuran pertama dan diukur pada data serupa: 72 ms.
- Semua aksi 28 hari milik 100 akun terbaca dalam 65 ms, dan jual beli tiap pasangan dalam 3,5 ms. Riwayat padat satu akun untuk satu hari dibuka dalam 8 ms.

## Belum diuji

- Praktik, ujian, bengkel, penangguhan keempat dan hadiah barang dari permintaan Onee-sama.
- Koreksi nilai setelah akun ganda terbukti. Cara koreksinya sama dengan yang sudah diuji.
- Dua perbaikan waktu setelah TASK-083 di laptop PO. Ujinya baru dijalankan di mesin cloud.
- Giliran titipan menurut jawaban OQ-167.
- Cerita yang ditarik atau ditambahkan saat urutan berjalan.
- Pencocokan malam yang memakai riwayat padat, dan ukuran pada pola main yang sebenarnya.
- Batas tunggu sinyal yang kembali 2 detik di laptop PO. Pembukaan pekan dan kunci sinyal sudah diuji di sana lewat TASK-065.
