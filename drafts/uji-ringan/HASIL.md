# Ukuran awal program inti

Dijalankan Claude pada 2026-12-31 di mesin Linux cloud, Node.js 22.24 dan PostgreSQL 16. Laptop PO belum diukur. Aplikasi yang diukur hanya contoh kosong, belum ada aturan permainan.

## Memori dan pustaka

| Yang diukur | Memori (RSS) | Ukuran di cakram |
|---|---|---|
| Node.js kosong | 38 MB | — |
| `discord.js` | 74 MB | — |
| Bot: `discord.js`, Drizzle, `pg`, `ioredis`, `pino`, `zod` | 87 MB | 59 MB |
| Bot yang sama dengan BullMQ | 93 MB | 70 MB |
| Redis kosong | 7 MB | — |
| Situs Next.js satu halaman, diam | 76 MB | 45 MB hasil bangun, 388 MB saat pengembangan |
| Situs Next.js setelah 5.000 permintaan, 20 serentak | 220 MB | — |
| Server React kecil tanpa Next.js, beban sama | 61 MB | — |

Halaman Next.js itu mengirim 176 KB JavaScript terkompresi ke peramban. Waktu p95 dengan 20 permintaan serentak tanpa jeda ialah 82 ms, sedangkan server kecil 8 ms. Server kecil tidak memiliki navigasi, formulir, sesi atau pembangunan komponen peramban, sehingga angkanya bukan pembanding fitur yang setara.

## Koneksi PostgreSQL

Setiap aksi uji memuat pembelian: gerbang, kunci percobaan, kunci dua pemain, dua saldo, ledger, audit dan pesan keluar. `fsync` menyala. Kolom kedua mengirim 100 kelompok berisi 20 aksi serentak. Kolom keempat menjalankan 5.000 aksi dengan 100 aksi selalu berjalan.

| Koneksi per pool | p95 kelompok 20 | p95 menunggu koneksi | p95 dengan 100 aksi terus-menerus | Aksi per detik |
|---:|---:|---:|---:|---:|
| 3 | 16,2 ms | 13,5 ms | 53,6 ms | 2.119 |
| 5 | 10,0 ms | 7,7 ms | 41,4 ms | 2.748 |
| 10 | 8,4 ms | 5,2 ms | 34,5 ms | 3.547 |
| 20 | 8,1 ms | 0,3 ms | 41,1 ms | 3.008 |

Jumlah uang tetap sama setelah semua uji. Satu koneksi memakai sekitar 1,6 MB memori pribadi pada skema kecil ini. Skema sebenarnya akan memakai lebih banyak. Membuka koneksi baru memakan sekitar 1,6 ms.

Sepuluh koneksi cukup untuk 20 command serentak. Dua puluh tidak lebih cepat secara berarti. Angka ini dari satu putaran, tanpa Docker, Discord atau bot sungguhan, sehingga bukan bukti NFR-001 sampai NFR-003.

## Ringkasan dashboard

PostgreSQL 16 di mesin cloud, 9 juta baris ledger sintetis selama 90 hari dan 500 akun. Setiap kueri dijalankan sekali.

| Kueri | Waktu |
|---|---:|
| Jumlah semua saldo | 0,9 ms |
| Uang masuk dan keluar per sumber, satu hari | 47 ms |
| Jumlah per sumber, tujuh hari | 311 ms |
| Jumlah per hari dan sumber, 90 hari | 6.316 ms |

Uji ini tidak memuat aksi pemain yang berjalan bersamaan, sehingga pengaruhnya pada bot belum terbukti. Skripnya `ringkasan.sql`.

## Mengulang

`rss.mjs`, `ringan.cjs`, `beban.mjs` dan `pool.mjs` memakai path serta porta uji di `/tmp`. Sesuaikan sebelum dijalankan di tempat lain.
