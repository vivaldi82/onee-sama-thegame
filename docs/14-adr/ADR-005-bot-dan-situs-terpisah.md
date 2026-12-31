| Field | Nilai |
|---|---|
| Document ID | OS-ADR-005 |
| Title | Bot dan situs berjalan terpisah dengan satu jalur tulis |
| Status | Retroactive, menunggu tinjauan PO. Bagian penulis nilai diperjelas dan perlu keputusan PO |
| Date | 2026-12-31 |
| Owner | Vivaldi (Architect) |
| Approved By | menunggu PO di Gate 4 |
| Related | RULEBOOK §5.4, OQ-021, FR-009, FR-154, SEC-008, ADR-010, ADR-012 |

# ADR-005: Bot dan situs berjalan terpisah dengan satu jalur tulis

## Context

Playbook menetapkan basis data bersama untuk membaca, antrian untuk perintah ke bot, dan melarang dua penulis untuk data yang sama. Aturan itu ditulis ketika situs hanya berupa panel admin. Sejak OQ-021, pemain juga membeli, menjual dan mengeklaim quest di situs, dan hasilnya perlu segera tampil.

## Options considered

1. Situs memanggil `game-core` dan menulis lewat pembungkus transaksi yang sama dengan bot. Hasil langsung tersedia. Kunci basis data menjaga persaingan.
2. Situs mengirim setiap perubahan nilai ke antrian dan bot yang menulis. Hanya satu proses yang menulis, tetapi pasar di situs ikut berhenti saat bot mati dan situs harus menunggu jawaban lewat antrian.
3. API ketiga menjadi satu-satunya penulis. Batasnya rapi, dengan satu proses lagi untuk dijalankan di laptop.

## Decision

Bot dan situs adalah proses terpisah. Keduanya mengubah permainan hanya melalui aksi `game-core` di dalam pembungkus transaksi ADR-010. Situs memakai outbox ADR-012 untuk hal yang hanya dapat dilakukan bot, misalnya mengirim pesan dan keluar dari server.

`apps/admin` dari ADR-016 mengikuti aturan yang sama sebagai proses ketiga.

## Reasoning

Risiko dua penulis berasal dari dua salinan aturan atau dua cara mengunci. Di sini aturan dan urutan kuncinya satu. SEC-008 memang mengharuskan kedua kanal bersaing atas saldo yang sama, dan PostgreSQL menyelesaikan persaingan itu tanpa antrian perantara. Larangan dua penulis dibaca sebagai larangan dua jalur tulis, bukan dua proses.

## Consequences

Positif: pasar di situs tetap berjalan saat bot dimulai ulang. Pemain menerima hasil pembelian dalam permintaan yang sama.

Negatif: bot dan situs harus memakai versi aturan yang sama, sehingga keduanya diganti bersama saat rilis. Kesalahan di `game-core` memengaruhi kedua kanal.

## Risks

Kode situs menulis tabel langsung. Larang impor `packages/db` dari `apps/` lewat pemeriksaan lapisan.

## Revisit condition

Perintah dari situs ke bot melewati 1 menit pada p95 ketika keduanya sehat, atau ada klien keempat yang perlu mengubah permainan.
