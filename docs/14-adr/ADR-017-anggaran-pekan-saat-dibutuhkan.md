| Field | Nilai |
|---|---|
| Document ID | OS-ADR-017 |
| Title | Baris pekan dibuat saat permintaan Onee-sama dipasang |
| Status | Accepted |
| Date | 2027-01-01 |
| Owner | Vivaldi (Architect) |
| Approved By | Vivaldi (Product Owner), 2027-01-01 17:10 |
| Related | CR-021, FR-020, FR-059, FR-086, FR-087, ADR-010, ADR-011, OS-DB-002 |

# ADR-017: Baris pekan dibuat saat permintaan Onee-sama dipasang

## Context

ADR-010 menghitung jumlah uang pada awal setiap pekan untuk menetapkan tarif potongan pasar. Supaya jumlah itu tepat, pembukaan pekan menahan semua aksi pemain sampai penghitungan selesai. Pada uji beban TASK-065, satu transaksi yang macet 3 detik saat pekan dibuka membuat pemain lain menunggu sampai 3,1 detik.

CR-021 menetapkan persentase potongan yang sama setiap pekan. Jumlah uang pembuka dan tarif pekan tidak dipakai lagi. Satu-satunya isi pekan yang tersisa adalah anggaran uang untuk permintaan Onee-sama (`ANGGARAN_ONEE_SAMA`), dan aksi pemain tidak membacanya.

## Options considered

1. Baris pekan dibuat oleh permintaan Onee-sama pertama pekan itu, dalam transaksi yang sama. Pemain tidak pernah menunggu. Sebelum ada permintaan, pekan itu belum punya baris, sehingga pembaca anggaran perlu mengartikan "tidak ada baris" sebagai "belum terpakai".
2. Pertahankan cara ADR-010. Tidak ada perubahan, tetapi setiap Senin semua pemain dapat tertahan untuk data yang tidak mereka butuhkan.
3. Pekerja membuat baris pekan setiap Senin. Pemain tidak menunggu, tetapi ada satu pekerjaan berjadwal yang dapat terlewat saat laptop mati.

## Decision

Pilihan 1. ADR ini menggantikan tiga bagian:

- ADR-010, Decision: paragraf "Pembukaan pekan dijalankan sebagai transaksi terpisah" dan paragraf "Pemeriksaan pembukaan dan tarif memakai pekan", kecuali aturan energi yang diulang di bawah.
- ADR-010, Decision: kalimat "Percobaan berikutnya memeriksa pembukaan lagi dengan waktu penerimaan semula". Percobaan berikutnya tetap memakai waktu penerimaan semula.
- ADR-011, Reasoning: kalimat "Tarif pekan dibuka sekali sebelum aksi pertama pekan itu".

Aturan penggantinya:

- Aksi pemain tidak memeriksa, membuat atau mengunci baris pekan.
- Pemasangan permintaan Onee-sama menyimpan baris pekan bila belum ada, lalu mengunci baris itu, memeriksa sisa anggaran dan menambah pemakaiannya. Baris itu berada di urutan kunci ke-8. Pekannya mengikuti waktu PostgreSQL setelah akun pembuat terkunci.
- Catatan hadiah barang per pekan (`week_reward`) tidak merujuk baris anggaran, sehingga pemain yang memenuhi permintaan juga tidak bergantung padanya.
- Potongan pasar dihitung dari persentase tetap menurut FR-020, tanpa membaca pekan.
- Energi harian dan mingguan tetap dibebankan menurut waktu penerimaan pertama (FR-059).

Gerbang maintenance, urutan kunci, batas tunggu 2 detik dan bagian lain ADR-010 serta ADR-011 tetap berlaku.

## Reasoning

Kunci eksklusif dibuat supaya jumlah uang pembuka tepat. Setelah jumlah itu tidak dihitung, kunci tersebut tidak melindungi apa pun. Kunci pada baris pekan sudah cukup untuk mencegah dua permintaan melampaui anggaran bersama, karena permintaan kedua baru membaca sisa setelah yang pertama selesai.

[Uji rancangan](../../drafts/uji-data/HASIL.md) di mesin cloud memakai PostgreSQL 16:

- Dua puluh permintaan dipasang serentak pada pekan yang belum punya baris, diulang 20 kali. Setiap kali hanya delapan yang muat dalam anggaran diterima, dengan satu baris pekan.
- Permintaan pertama pekan baru sengaja dimacetkan 1,5 detik. Selama itu 15 pemain terus bekerja, dan aksi terlama selesai dalam 16 milidetik.

## Consequences

Positif: pergantian pekan tidak menahan pemain. Pembungkus transaksi kehilangan satu pemeriksaan pada setiap aksi dan satu jalur pengulangan. Peran basis data situs tidak lagi dapat menulis anggaran.

Negatif: dashboard dan laporan harus menampilkan anggaran penuh bila baris pekan belum ada. Baris pekan tidak dapat dipakai sebagai tanda bahwa pekan sudah dimulai.

## Risks

Aturan baru dapat memerlukan angka yang sama bagi semua pemain sejak awal pekan, misalnya tarif yang berubah. Baris yang dibuat belakangan tidak memenuhi kebutuhan itu.

Yang belum terbukti: uji ini belum dijalankan di laptop PO, dan pemenuhan permintaan Onee-sama belum punya uji basis data.

## Revisit condition

Tinjau bila ada aturan yang membutuhkan jumlah uang, tarif atau nilai bersama pada awal pekan.
