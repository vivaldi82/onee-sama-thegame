# Uji rancangan data Phase 6

Dijalankan Claude pada 2026-12-31, PostgreSQL 16.16 di mesin cloud. Semua harga, resep dan sebaran aksi adalah data uji. Kecepatannya bukan ukuran laptop PO.

## Isi folder

| Berkas | Guna |
|---|---|
| `skema.sql` | Spesifikasi 47 tabel, fungsi dan hak akses. Belum menjadi migrasi |
| `alat.mjs` | Purwarupa pembungkus transaksi dan 12 pencocokan |
| `coba.mjs` | Uji persaingan, asal barang, jeda, beban dan hak akses |
| `ukur.mjs`, `ukur.json` | Ukuran, pemadatan dan waktu kueri |
| `buat-spesifikasi.mjs` | Mencocokkan skema dengan SRS dan mengisi tabel di OS-DB-001 dan OS-DB-004 |

`coba.mjs` dan `ukur.mjs` menghapus skema `public`. Pakai basis data kosong. Pasang `pg` dengan `npm ci` di `drafts/uji-transaksi/`.

## Kebenaran

Dua belas pencocokan OS-DB-002 §7 diperiksa setelah setiap kelompok, dan semuanya kosong.

| Uji | Hasil |
|---|---|
| 20 aksi serentak membuka pekan | Satu baris pekan |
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
| 20 aksi serentak selama 10 detik | 13.637 percobaan, 1.273 per detik, p95 26,7 ms, tanpa galat |
| Saldo pada waktu lampau | 1.500 dari 1.500 sama dengan salinan saat itu |
| Peran basis data dan CHECK | Semua perintah terlarang ditolak |

Dua kesalahan rancangan ditemukan dan diperbaiki:

- Pekerjaan yang ditolak menyimpan kuncinya, sehingga penawaran tidak pernah dapat kedaluwarsa. Kunci pekerjaan yang ditolak sekarang dilepas.
- Tombol konfirmasi yang ditekan dua kali punya dua ID interaksi. Pengajuan sekarang menyimpan aksi yang memakainya.

## Ukuran dan kecepatan baca

Data: 100 akun, 200 percobaan sehari, 42 hari. Rinciannya ada di OS-DB-001 §3 dan §6.

- Setelah dipadatkan, catatan aksi, uang dan barang memakai 8,7 byte per aksi. Batas NFR-008 adalah 40 byte.
- Seluruh catatan satu hari dibuka kembali dan sama dengan asalnya.
- Pemadatan satu hari memakan 0,8 detik.

## Belum diuji

- Pembukaan pekan dan kunci sinyal di bawah beban (TASK-065).
- Praktik, permintaan Onee-sama, ujian, bengkel dan blokir permanen.
- Pencocokan malam yang memakai riwayat padat, dan ukuran pada pola main yang sebenarnya.
- Laptop PO.
