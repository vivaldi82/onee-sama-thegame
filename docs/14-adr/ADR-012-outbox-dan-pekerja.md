| Field | Nilai |
|---|---|
| Document ID | OS-ADR-012 |
| Title | Pesan keluar dan tenggat bertahan di PostgreSQL |
| Status | Proposed |
| Date | 2026-12-31 |
| Owner | Vivaldi (Architect) |
| Approved By | menunggu PO di Gate 4 |
| Related | FR-084, FR-117, FR-154, NFR-004, NFR-008, SEC-007, ADR-003, ADR-005 |

# ADR-012: Pesan keluar dan tenggat bertahan di PostgreSQL

## Context

Penjualan perlu memberi tahu pemain, dan panel perlu meminta bot keluar dari server. Bila sistem menyimpan transaksi lalu menulis ke Redis secara terpisah, laptop dapat mati di antara keduanya.

## Options considered

1. Tulis pesan keluar di transaksi yang sama, lalu antarkan lewat BullMQ.
2. Tulis langsung ke BullMQ setelah transaksi. Lebih sedikit tabel, tetapi pesan dapat hilang.
3. Kirim ke Discord di dalam transaksi. Kunci basis data tertahan selama menunggu Discord, dan pesan dapat terkirim untuk transaksi yang batal.

4. Tulis pesan keluar di PostgreSQL dan biarkan pekerja mengambilnya langsung, tanpa BullMQ. Satu layanan lebih sedikit, tetapi pengiriman ulang ditulis sendiri. Pilihan ini memerlukan [CR-015](../15-change-requests/CR-015-tanpa-bullmq-dan-redis.md), yang disarankan Claude dan menunggu PO.

## Decision

Aksi menulis pesan keluar ke PostgreSQL di dalam transaksinya. Pekerja di proses bot mengantarkannya lewat BullMQ dan menandai yang selesai. Saat mulai dan secara berkala, pekerja mencari pesan yang belum selesai. Pekerja juga membaca tenggat langsung dari PostgreSQL. Setiap tugas yang mengubah nilai memakai pembungkus ADR-010.

## Reasoning

PostgreSQL menyimpan pekerjaan yang harus terjadi. Redis hanya mempercepat dan mengatur pengulangannya. BullMQ dapat menjalankan ulang tugas ketika pekerjanya mati, sehingga tugas harus aman diulang.

## Consequences

Positif: mengosongkan Redis tidak menghilangkan pesan atau pengembalian barang.

Negatif: pesan dapat terkirim dua kali bila bot mati setelah Discord menerima pesan dan sebelum statusnya tersimpan. Pesan ganda diterima, nilai ganda tidak. Ada penundaan sampai pekerja membaca ulang.

## Risks

Pesan yang selalu gagal dapat menumpuk, misalnya karena pemain menutup DM. Batasi pengulangan dan simpan alasannya. Penjualan tetap sah.

## Revisit condition

Pesan tertua yang belum selesai berumur lebih dari 5 menit saat Discord sehat, atau pekerja mengganggu respons bot pada uji NFR-001.
