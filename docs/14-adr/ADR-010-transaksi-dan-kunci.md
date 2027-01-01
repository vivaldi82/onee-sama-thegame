| Field | Nilai |
|---|---|
| Document ID | OS-ADR-010 |
| Title | Satu pembungkus transaksi dengan kunci baris dan dua kunci unik |
| Status | Accepted. Bagian pembukaan pekan superseded by [ADR-017](ADR-017-anggaran-pekan-saat-dibutuhkan.md) |
| Date | 2026-12-31 |
| Owner | Vivaldi (Architect) |
| Approved By | Vivaldi (Product Owner), Gate 4, 2026-12-31 |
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
2. Kunci sinyal bersama, hanya untuk aksi yang menilai tenggat (ADR-011).
3. Kunci percobaan yang unik: ID interaksi Discord, ID permintaan situs, atau nama tugas beserta periodenya.
4. Baris pemain, menurut ID internal dari kecil ke besar.
5. Penawaran, permintaan atau pengajuan.
6. Unit dan tumpukan barang, menurut ID dari kecil ke besar.
7. Kunci hak, bila aksinya sekali pakai.
8. Penghitung bersama seperti nomor seri dan jatah Toko.

Hak sekali pakai memiliki kunci hak yang unik, terpisah dari kunci percobaan. Kunci itu diambil setelah baris barang dan diperiksa sebelum keadaan penawaran, sehingga klik kedua mendapat hasil pertama dan bukan penolakan "sudah terjual". Penolakan aturan melepaskan kunci hak bersama perubahan nilai lainnya. Contohnya ID pengajuan pada tombol konfirmasi, atau pasangan pemain dan hari untuk klaim harian. Kiriman kedua membaca hasil yang tersimpan. Penolakan aturan permainan membatalkan perubahan nilai, sedangkan catatan percobaannya tetap tersimpan. Gangguan teknis membatalkan seluruhnya. Pembungkus mengulang deadlock dan konflik serialisasi dengan kunci serta waktu penerimaan yang sama.

Pembukaan pekan dijalankan sebagai transaksi terpisah sebelum aksi. Transaksi itu mengambil kunci eksklusif pada gerbang maintenance, yaitu gerbang yang dipegang bersama oleh semua aksi. Akibatnya semua aksi yang sedang berjalan selesai dahulu. Pada pernyataan SQL berikutnya, pembuka memeriksa lagi apakah pekan sudah dibuka. Bila sudah, hasil itu dipakai. Bila belum, saldo pembuka dihitung dan tarifnya disimpan, lalu aksi berikutnya masuk. Kunci dan penghitungan saldo dilarang berada dalam satu pernyataan, karena pernyataan itu membaca saldo dari sebelum kunci didapat. Setelah mendapat gerbang, aksi memeriksa lagi bahwa pekannya sudah dibuka. Bila belum, aksi membatalkan transaksinya, membuka pekan, lalu mulai lagi dengan waktu penerimaan yang sama. Aksi yang memegang kunci bersama dilarang meminta kunci eksklusif, karena dua aksi yang melakukannya akan saling mengunci.

Pemeriksaan pembukaan dan tarif memakai pekan yang berlaku setelah aksi mendapat gerbang. Energi harian dan mingguan dibebankan menurut waktu penerimaan pertama (FR-020, FR-059). Aksi yang diterima Minggu 23.59 dan selesai pada Senin karena itu memakai tarif pekan baru dan energi pekan lama.

Penantian kunci dibatasi 2 detik. Bila batas itu terlampaui (`55P03`), aksi batal seluruhnya sebagai gangguan teknis. Percobaan berikutnya memeriksa pembukaan lagi dengan waktu penerimaan semula. Bila tetap gagal, pemain diminta mencoba lagi.

## Reasoning

Kunci baris berada di transaksi yang sama dengan nilai yang dijaga. Kunci hak menutup kasus yang tidak terlihat oleh ID interaksi. Gerbang memakai kunci advisory karena kunci baris bersama dapat membuat tombol maintenance menunggu lama. Pada uji singkat PostgreSQL 16 dengan 20 koneksi dan transaksi 50 ms, tombol menunggu 3.759 ms dengan `FOR SHARE` dan 64 ms dengan kunci advisory.

[TASK-057](../../drafts/uji-transaksi/HASIL.md) menjalankan 14 skenario di laptop. Codex menjalankannya, lalu Claude mengulangnya. Tidak ada uang atau barang yang ganda atau hilang. Semua transaksi yang sudah diakui bertahan setelah PostgreSQL dimatikan paksa 20 kali per putaran. `READ COMMITTED` tidak mengulang satu pun dari 3.000 aksi, sedangkan `SERIALIZABLE` mengulang 1.485 kali pada putaran pertama dan 1.597 kali pada putaran kedua, dengan p95 yang sama pada putaran pertama (82,0 ms). Urutan kunci yang sengaja dibalik menghasilkan deadlock pada 200 dari 200 percobaan. Tiga pola yang sengaja salah semuanya terdeteksi.

[TASK-064](../ai/tasks/TASK-064-periksa-pekan-dan-tenggat.md#hasil-diisi-pelaksana) menguji pembukaan pekan saat aksi pekan lama masih berjalan. Dengan kunci dan penghitungan dalam satu pernyataan, saldo pembuka terbaca 99, padahal seharusnya 100. Dengan pernyataan terpisah hasilnya benar. Saat dua aksi dan dua pekerja membuka pekan bersamaan, satu berhasil dan tiga memakai hasilnya, tanpa deadlock.

## Consequences

Positif: satu tempat untuk diperiksa dan diuji. Setelah laptop mati, aksi tersimpan utuh atau tidak terjadi.

Negatif: aksi dari pemain yang sama saling menunggu. Setiap aksi baru wajib mengikuti urutan kunci, dan pelanggarannya baru terlihat saat dua aksi bersaing.

## Risks

Kode AI dapat melewati pembungkus (RSK-008). Batasi akses tulis ke pembungkus, dan wajibkan uji persaingan untuk setiap aksi nilai.

Yang belum terbukti:

- Pembukaan pekan dan kunci sinyal di bawah beban, termasuk antrean panjang pada kunci sinyal. Ujinya dibuat di Phase 6.
- Pesan bagi pemain saat penantian kunci melewati 2 detik.
- Aksi selain pembelian, penarikan, kedaluwarsa dan pembekuan.
- Listrik laptop yang putus dan penyimpanan WSL2. Uji hanya mematikan proses dan kontainer. Uji putus daya dilakukan di Phase 16.

## Revisit condition

Satu ketidakcocokan saldo atau barang yang berasal dari pola ini, atau lebih dari 1% aksi diulang karena deadlock selama uji empat minggu.
