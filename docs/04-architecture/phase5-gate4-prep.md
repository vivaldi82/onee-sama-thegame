# Persiapan Gate 4

Bahan dari Claude untuk PO, bukan persetujuan (RULEBOOK §8). Disusun 2026-12-31 atas OS-ARC-001 dan OS-ARC-002 0.9 serta 15 ADR. Penilaian dilakukan di sesi terpisah.

## Yang harus selesai sebelum penilaian

| Hal | Pemilik | Keadaan |
|---|---|---|
| Uji transaksi dan pemulihan (TASK-057) | Codex | Belum dijalankan. ADR-010 sampai ADR-012 disesuaikan bila hasilnya berbeda |
| Tinjauan di sesi terpisah | Claude, sesi lain | Menunggu TASK-057 |
| Jeda satu hari kalender (Playbook §12.2) | PO | Isi terakhir berubah 2026-12-31. PO dapat mengecualikannya |

## Pemeriksaan Playbook Phase 5 §K dan §O

| Butir | Bukti | Keadaan |
|---|---|---|
| Tiap komponen memiliki tanggung jawab dan acuan SRS | OS-ARC-001 §4 | Terpenuhi dalam draf |
| 100 FR rilis pertama memiliki tempat | OS-ARC-001 §6, dicocokkan dengan skrip: tidak ada yang kurang atau dobel | Terpenuhi dalam draf |
| Aturan lapisan dan rencana pemeriksaan otomatis | OS-ARC-001 §5, L1 sampai L7 | Terpenuhi dalam draf |
| `game-core` tidak mengenal Discord | L1 dan OS-ARC-002 §2 | Terpenuhi dalam draf |
| Batas Redis | OS-ARC-001 §8, ADR-003 | Terpenuhi dalam draf |
| Waktu dari basis data | OS-ARC-001 §9, ADR-011 | Terpenuhi dalam draf |
| Sedikitnya enam ADR dengan akibat negatif dan syarat tinjau ulang | 15 ADR | Tertulis, belum Accepted |
| ADR untuk keputusan lama | ADR-001 sampai ADR-009 | Tertulis, belum Accepted |
| Jalur menuju sharding | OS-ARC-001 §14 | Terpenuhi dalam draf |
| Dokumen Approved 1.0 | — | Belum, menunggu PO |

## Yang ikut disetujui bila PO memilih GO

- Situs boleh mengubah permainan langsung lewat `game-core`, tanpa menunggu bot (ADR-005). Ini menafsirkan larangan dua penulis di RULEBOOK §5.4.
- Situs dibuka lewat Tailscale Funnel selama berjalan di laptop (ADR-014). PO perlu membuat akun sebelum uji dengan pemain.
- Kabar gangguan dikirim oleh Healthchecks.io paket gratis (ADR-015). PO perlu membuat akun sebelum uji dengan pemain.
- [CR-015](../15-change-requests/CR-015-tanpa-bullmq-dan-redis.md), pilihan PO: rilis pertama tanpa BullMQ dan Redis (disarankan), atau tetap memakai keduanya. Bila tetap dipakai, pemain tidak dapat bertindak saat Redis mati.
- [CR-014](../15-change-requests/CR-014-batas-ringan-bot-dan-situs.md): batas memori, ukuran halaman dan waktu buka halaman 2,5 detik menjadi kebutuhan resmi. Angkanya diuji pada irisan pertama.
- Pool 10 koneksi untuk bot dan 10 untuk situs, tanpa PgBouncer (OS-ARC-001 §13).
- Selama di laptop tidak ada janji persentase waktu tersedia (OS-ARC-001 §10).
- Penilaian RSK-023 sampai RSK-026.

## Yang tetap terbuka sesudah Gate 4

| Hal | Tenggat |
|---|---|
| OQ-022, dasar ukuran kriteria 10% | Sebelum Gate 5 |
| OQ-127, waktu permainan saat laptop mati | Sebelum Gate 6 |
| OQ-012, bonus server PO | Rancangan memuat kedua pilihan |
| OQ-128, salinan cadangan | Sebelum uji dengan pemain |
| Cara memeriksa pengundang bot (FR-154) | Phase 8 dan 9 |
