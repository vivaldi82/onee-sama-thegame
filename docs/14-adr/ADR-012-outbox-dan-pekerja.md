| Field | Nilai |
|---|---|
| Document ID | OS-ADR-012 |
| Title | Pesan keluar dan tenggat bertahan di PostgreSQL |
| Status | Accepted |
| Date | 2026-12-31 |
| Owner | Vivaldi (Architect) |
| Approved By | Vivaldi (Product Owner), Gate 4, 2026-12-31 |
| Related | FR-084, FR-117, FR-154, NFR-004, NFR-008, SEC-007, ADR-003, ADR-005 |

# ADR-012: Pesan keluar dan tenggat bertahan di PostgreSQL

## Context

Penjualan perlu memberi tahu pemain, dan panel perlu meminta bot keluar dari server. Bila sistem menyimpan transaksi lalu menulis ke antrian lain secara terpisah, laptop dapat mati di antara keduanya.

## Options considered

1. Tulis pesan keluar di transaksi yang sama, lalu antarkan lewat BullMQ.
2. Tulis langsung ke BullMQ setelah transaksi. Lebih sedikit tabel, tetapi pesan dapat hilang.
3. Kirim ke Discord di dalam transaksi. Kunci basis data tertahan selama menunggu Discord, dan pesan dapat terkirim untuk transaksi yang batal.
4. Tulis pesan keluar di PostgreSQL dan biarkan pekerja mengambilnya langsung, tanpa BullMQ. Satu layanan lebih sedikit, tetapi pengiriman ulang ditulis sendiri. PO memilih ini lewat [CR-015](../15-change-requests/CR-015-tanpa-bullmq-dan-redis.md).

## Decision

Aksi menulis pesan keluar ke PostgreSQL di dalam transaksinya. Pekerja di proses bot mengantarkannya:

1. Ambil sekelompok baris yang sudah waktunya dengan `FOR UPDATE SKIP LOCKED`, beri penanda baru yang unik untuk pengambilan itu beserta batas waktu pengerjaannya, lalu tuntaskan transaksi.
2. Kirim ke Discord di luar transaksi.
3. Tandai selesai, atau simpan alasan dan waktu percobaan berikutnya. Penandaan hanya berlaku bila penandanya masih sama dan batas waktunya belum lewat.

Pekerja memeriksa baris baru setiap detik dan segera setelah aksi di bot tuntas. Baris yang batas pengerjaannya lewat dapat diambil lagi. Bila Discord memberi waktu tunggu, waktu itu yang dipakai. Tenggat permainan dibaca langsung dari PostgreSQL. Setiap tugas yang mengubah nilai memakai pembungkus ADR-010.

## Reasoning

PostgreSQL sudah menyimpan pekerjaan yang harus terjadi, sehingga antrian kedua hanya menyalinnya. Pekerja dapat mati di tengah tugas, jadi setiap tugas harus aman diulang.

[TASK-057](../../drafts/uji-transaksi/HASIL.md) mematikan pekerja pada tiga titik. Pesan terkirim ganda hanya bila pekerja mati setelah tujuan menerima pesan dan sebelum status tersimpan. Pengambil lama ditolak saat mencoba menandai. Pesan yang selalu gagal berhenti setelah batas percobaan tanpa menahan pesan lain. Tujuannya tiruan, belum Discord.

## Consequences

Positif: pesan dan pengembalian barang ikut tersimpan bersama transaksinya, dan tidak ada layanan antrian yang dapat mati.

Negatif: pesan dapat terkirim dua kali bila bot mati setelah Discord menerima pesan dan sebelum statusnya tersimpan. Pesan ganda diterima, nilai ganda tidak. Ada penundaan sampai pekerja membaca ulang. Jeda ulang, batas percobaan dan pengambilan harus ditulis serta diuji sendiri. Angkanya ditetapkan di Phase 6.

## Risks

Pesan yang selalu gagal dapat menumpuk, misalnya karena pemain menutup DM. Batasi pengulangan dan simpan alasannya. Penjualan tetap sah.

## Revisit condition

Pesan tertua yang belum selesai berumur lebih dari 5 menit saat Discord sehat, pekerja mengganggu respons bot pada uji NFR-001, atau salah satu tanda di CR-015 muncul.
