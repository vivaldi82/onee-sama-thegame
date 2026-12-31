# TASK-057 · Transaksi dan pemulihan

**Lulus untuk uang dan barang. Kuota `UNLOGGED` gagal bertahan. Pembacaan tenggat bisa berubah setelah gangguan terdeteksi.** Seluruh 940 commit yang diakui klien bertahan. Sebanyak 26 transaksi lain tersimpan tanpa jawaban.

Jalankan `node drafts/uji-transaksi/jalankan.mjs` dari root dengan Docker, image lokal `postgres:16-alpine` dan `pg` 8.23.1. Uji 31 Desember 2026 memakai Node 24.18.0, PostgreSQL 16.14, proses terpisah dan jeda berbenih tetap. [Keluaran skenario](skenario.json) menggabungkan putaran per kelompok.

## Hasil 14 skenario

R = `READ COMMITTED`, S = `SERIALIZABLE`. Putaran 1–6 per isolasi. Kolom terakhir menunjukkan p95 aksi R/S dalam ms dan jumlah pengulangan S.

| No. | Putaran | Hasil | R/S · ulang S |
|---|---:|---|---:|
| 1 | 200 | Satu pembelian, jawaban kedua klik sama | 24,7/28,9 · 178 |
| 2 | 200 | Pembeli A/B menang R 69/131, S 85/115. Yang kalah tidak membayar | 24,4/28,8 · 184 |
| 3 | 200 | Satu lunas, satu ditolak. Saldo akhir pembeli nol | 24,0/28,3 · 187 |
| 4 | 200 | Beli/tarik/kedaluwarsa R 75/115/10, S 73/119/8. Satu akhir | 90,3/93,4 · 394 |
| 5 | 2 × 200 | Lunas/beku dahulu. Pembeli R 94/106, S 103/97. Penjual R 78/122, S 83/117 | 24,9/30,2 · 182 dan 24,5/29,6 · 180 |
| 6 | 200 + 200 terbalik di R | Dua pembelian lunas. Urutan tetap 0 deadlock, terbalik 200 | 27,6/32,3 · 180 |
| 7 | 4 | Node mati sebelum/sesudah commit × ID sama/baru. Keempat hasil sama dengan kontrol | |
| 8 | 20 | PostgreSQL mati paksa. 966 transaksi utuh, tidak ada efek sebagian | |
| 9 | 200 + 3 kematian | Pekerja menang 77/123. Pesan ganda setelah ambil/terima/tandai 0/1/0. Pemegang lama ditolak | |
| 10 | 4 × 200 | 20 aksi berjalan selesai, dua aksi baru ditolak. P95 tombol maintenance/fitur advisory 83,5/82,3 ms, `FOR SHARE` 90,4/88,5 ms | |
| 11 | 2 × 200 + 3 kematian + 1 batas | Dua urutan jeda menyisakan 250 ms. Bot mati sendiri 250 ms, saat maintenance 300 ms, gangguan singkat menyisakan 164,079 ms tanpa jeda | |
| 12 | 200 | Aksi/pekerja pertama/kedua membuka pekan 11/96/93 kali. Satu acuan dari saldo sebelum aksi | |
| 13 | 2 + 2 ulang | Kegagalan ledger atau audit membatalkan semuanya. Keduanya berhasil sekali setelah pulih | |
| 14 | 200 × 3 × 50 + 30 per tabel | Dua akun dan kuota admin terpisah. Tiap tabel menerima 3.021, mengaudit 27.009 penolakan. Maksimum 5 per 10 detik | |

Pemeriksa mencocokkan saldo dengan ledger, total uang dan biaya, pemilik atau sisihan tiap unit, hak dan nomor bersama. Ketiga kontrol terdeteksi. Tanpa kunci baris ada dua pelunasan. Tanpa kunci hak jawaban klik berbeda. Ledger terpisah membuat dua saldo tidak cocok.

## Usulan untuk ADR

- **ADR-003. Pertahankan 1, ubah 9.** Pertahankan `fsync`, `full_page_writes` dan `synchronous_commit`. Kuota tabel biasa bertahan 20/20, `UNLOGGED` 0/20. P95 saat 50 permintaan serentak 162,2 dan 161,0 ms.
- **ADR-010. Pertahankan 2–6.** Pilih R dengan kunci terurut. Pada 3.000 aksi per isolasi, R memerlukan 0 pengulangan, S 1.485. Kode kunci sama, S lebih sering masuk jalur pemulihan konflik. P95 82,0 ms pada keduanya mencakup penahanan sampai tenggat 60 ms. Saat tombol teramati menunggu, 68/78 permintaan tambahan lolos dengan `FOR SHARE`, 0/77 dengan advisory.
- **ADR-011. Pertahankan 7 untuk penerimaan, ubah pemeriksaan tenggat pada 8.** Dengan batas 600 ms, pembaca pada 500 ms melihat tenggat 250 ms sudah habis. Pada 700 ms jeda berlaku surut dan hak tampak aktif. Tunda penyelesaian permanen sampai sinyal mengonfirmasi layanan melewati tenggat atau pemulihan mencatat gabungan jeda. Uji ini membandingkan dua pembacaan.
- **ADR-012. Pertahankan pengiriman 8.** Pakai penanda unik tiap pengambilan dan periksa masa berlakunya. Jeda uji 30/60/120 ms. Satu pesan pulih pada percobaan keempat, satu tetap tercatat gagal setelah empat percobaan tanpa menahan pesan lain. Tujuan perlu mengenali ID pesan bila efek ganda dilarang.

## Beban laptop

[Data beban](beban.json) mencakup 100 akun, 10 aksi bot dan 10 situs tiap 10 detik selama 10 menit per pool. Batas koneksi dan kunci 2 detik. Waktu dalam ms.

| Pool | p95 aksi | p95 tunggu | p95 kuota | Pesan tertua saat diambil | MiB | Waktu SQL pekerja |
|---:|---:|---:|---:|---:|---:|---:|
| 5 | 58,677 | 32,049 | 9,841 | 51,22 | 106,7 | 2,615% |
| 10 | 46,122 | 0,080 | 11,308 | 43,78 | 264,0 | 1,644% |
| 20 | 50,157 | 0,091 | 12,360 | 52,51 | 268,1 | 1,729% |

Pool 10 paling cepat pada pembagian ini. Kuota mengukur panggilan tambahan. Memori maksimum kontainer mencakup cache, disampel tiap 50 detik. Persentase memakai waktu eksekusi `pg_stat_statements`. [Uji Claude](../uji-ringan/HASIL.md) memakai mesin dan beban berbeda. NFR-001 dan mutasi lain dalam NFR-004 belum terbukti.

**Phase 16.** Penghentian kontainer tidak menguji kehilangan daya pada WSL2 atau cakram. PO dapat memakai perangkat uji khusus tanpa data penting, cadangan teruji dan pencatat pengakuan commit di perangkat lain. Putuskan daya saat beban berjalan sesuai prosedur perangkat uji. Setelah boot, cocokkan seluruh ID yang diakui dan ulangi pemeriksaan saldo, biaya, unit serta riwayat sebelum menyimpulkan hasil.
