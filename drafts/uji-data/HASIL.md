# Uji rancangan data Phase 6

Dijalankan Claude pada 2026-12-31 dan diulang 2027-01-01 setelah TASK-065, CR-020, CR-021 dan ADR-017, PostgreSQL 16.16 di mesin cloud. Semua harga, resep dan sebaran aksi adalah data uji. Kecepatannya bukan ukuran laptop PO.

## Isi folder

| Berkas | Guna |
|---|---|
| `skema.sql` | Spesifikasi 49 tabel, fungsi dan hak akses. Belum menjadi migrasi |
| `alat.mjs` | Purwarupa pembungkus transaksi dan 12 pencocokan |
| `coba.mjs` | Uji persaingan, asal barang, jeda, beban dan hak akses |
| `ukur.mjs`, `ukur.json` | Ukuran, pemadatan dan waktu kueri |
| `buat-spesifikasi.mjs` | Mencocokkan skema dengan SRS dan mengisi tabel di OS-DB-001 dan OS-DB-004 |

`coba.mjs` dan `ukur.mjs` menghapus skema `public`. Pakai basis data kosong. Pasang `pg` dengan `npm ci` di `drafts/uji-transaksi/`.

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
| 20 aksi serentak selama 10 detik | 13.121 percobaan, 1.215 per detik, p95 28,0 ms, tanpa galat |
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

## Ukuran dan kecepatan baca

Data: 100 akun, 200 percobaan sehari, 42 hari. Rinciannya ada di OS-DB-001 §3 dan §6.

- Setelah dipadatkan, catatan aksi, uang dan barang memakai 8,7 byte per aksi. Batas NFR-008 adalah 40 byte.
- Seluruh catatan satu hari dibuka kembali dan sama dengan asalnya.
- Pemadatan satu hari memakan 0,8 detik.
- Kueri uang 10% teratas ditambahkan setelah pengukuran pertama dan diukur pada data serupa: 72 ms.
- Semua aksi 28 hari milik 100 akun terbaca dalam 65 ms, dan jual beli tiap pasangan dalam 3,5 ms. Riwayat padat satu akun untuk satu hari dibuka dalam 8 ms.

## Belum diuji

- Praktik, pemenuhan permintaan Onee-sama, ujian, bengkel dan blokir permanen.
- Giliran titipan menurut jawaban OQ-167.
- Cerita yang ditarik atau ditambahkan saat urutan berjalan.
- Pencocokan malam yang memakai riwayat padat, dan ukuran pada pola main yang sebenarnya.
- Batas tunggu sinyal yang kembali 2 detik di laptop PO. Pembukaan pekan dan kunci sinyal sudah diuji di sana lewat TASK-065.
