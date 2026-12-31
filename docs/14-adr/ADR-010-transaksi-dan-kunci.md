| Field | Nilai |
|---|---|
| Document ID | OS-ADR-010 |
| Title | Satu pembungkus transaksi dengan kunci baris dan dua kunci unik |
| Status | Proposed |
| Date | 2026-12-31 |
| Owner | Vivaldi (Architect) |
| Approved By | menunggu PO di Gate 4 |
| Related | NFR-004, SEC-005 sampai SEC-008, FR-004, FR-018, FR-019, FR-078, FR-150, FR-153, RSK-003, RSK-008, ADR-003, ADR-005 |

# ADR-010: Satu pembungkus transaksi dengan kunci baris dan dua kunci unik

## Context

Dua klik, dua kanal, pekerja tenggat dan pembekuan dapat mengejar uang atau barang yang sama. Laptop juga dapat mati di tengah aksi. ID interaksi Discord saja tidak cukup: dua klik pada tombol yang sama membawa dua ID, dan pemain yang mengulang setelah laptop mati juga membawa ID baru.

## Options considered

1. `READ COMMITTED` dengan kunci baris yang urutannya tetap. Perilakunya mudah dibaca, tetapi urutannya harus dipatuhi semua aksi.
2. `SERIALIZABLE`. PostgreSQL menolak hasil yang tidak dapat diurutkan. Aksi yang kalah harus diulang dan lebih sulit diperkirakan.
3. Kunci Redis. Kunci dapat kedaluwarsa saat transaksi PostgreSQL masih berjalan.

## Decision

Setiap perubahan nilai melewati satu fungsi pembungkus di `packages/platform`. Satu aksi menjadi satu transaksi `READ COMMITTED` yang memuat catatan aksi, perubahan nilai, ledger, audit dan pesan keluar.

Urutan kuncinya tetap:

1. Gerbang maintenance dan fitur. Aksi mengambil kunci advisory bersama, tombol panel mengambil kunci advisory eksklusif. Status dibaca setelah kunci didapat.
2. Kunci percobaan yang unik: ID interaksi Discord, ID permintaan situs, atau nama tugas beserta periodenya.
3. Baris pemain, menurut ID internal dari kecil ke besar.
4. Penawaran, permintaan atau pengajuan.
5. Unit dan tumpukan barang, menurut ID dari kecil ke besar.
6. Penghitung bersama seperti nomor seri dan jatah Toko.

Hak sekali pakai memiliki kunci hak yang unik, terpisah dari kunci percobaan. Contohnya ID pengajuan pada tombol konfirmasi, atau pasangan pemain dan hari untuk klaim harian. Kiriman kedua membaca hasil yang tersimpan. Penolakan aturan permainan membatalkan perubahan nilai, sedangkan catatan percobaannya tetap tersimpan. Gangguan teknis membatalkan seluruhnya. Pembungkus mengulang deadlock dan konflik serialisasi dengan kunci serta waktu penerimaan yang sama.

## Reasoning

Kunci baris berada di transaksi yang sama dengan nilai yang dijaga. Kunci hak menutup kasus yang tidak terlihat oleh ID interaksi. Gerbang memakai kunci advisory karena kunci baris bersama dapat membuat tombol maintenance menunggu lama. Pada uji singkat PostgreSQL 16 dengan 20 koneksi dan transaksi 50 ms, tombol menunggu 3.759 ms dengan `FOR SHARE` dan 64 ms dengan kunci advisory.

## Consequences

Positif: satu tempat untuk diperiksa dan diuji. Setelah laptop mati, aksi tersimpan utuh atau tidak terjadi.

Negatif: aksi dari pemain yang sama saling menunggu. Setiap aksi baru wajib mengikuti urutan kunci, dan pelanggarannya baru terlihat saat dua aksi bersaing.

## Risks

Kode AI dapat melewati pembungkus (RSK-008). Batasi akses tulis ke pembungkus, dan wajibkan uji persaingan untuk setiap aksi nilai. Uji TASK-057 oleh Codex belum dijalankan, sehingga pola ini belum terbukti.

## Revisit condition

Satu ketidakcocokan saldo atau barang yang berasal dari pola ini, atau lebih dari 1% aksi diulang karena deadlock selama uji empat minggu.
