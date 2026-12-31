# Persiapan Gate 4

Bahan dari Claude untuk PO, bukan persetujuan (RULEBOOK §8). Disusun 2026-12-31 atas OS-ARC-001 dan OS-ARC-002 0.9 serta 16 ADR. Penilaian dilakukan di sesi terpisah.

PO memutuskan GO WITH CONDITIONS pada 2026-12-31 23:28 (UTC+9). Dokumen ini disimpan sebagai catatan keadaan sebelum keputusan.

## Yang harus selesai sebelum penilaian

| Hal | Pemilik | Keadaan |
|---|---|---|
| Uji transaksi dan pemulihan (TASK-057) | Codex | Selesai dan lolos. Claude mengulangnya di laptop dan menerimanya. ADR-003 dan ADR-010 sampai ADR-012 sudah disesuaikan |
| Uji pembukaan pekan dan penundaan tenggat (TASK-064) | Codex | Selesai. Satu celah ditemukan dan ditutup di ADR-010 dan ADR-011 |
| Tinjauan di sesi terpisah | Claude, sesi lain | Selesai, lihat [laporan](phase5-exit-review.md) |
| Jeda satu hari kalender (Playbook §12.2) | PO | Isi terakhir berubah 2026-12-31. PO dapat mengecualikannya |

## Pemeriksaan Playbook Phase 5 §K dan §O

| Butir | Bukti | Keadaan |
|---|---|---|
| Tiap komponen memiliki tanggung jawab dan acuan SRS | OS-ARC-001 §4 | Terpenuhi dalam draf |
| 100 FR rilis pertama memiliki tempat | OS-ARC-001 §6, dicocokkan dengan skrip: tidak ada yang kurang atau dobel | Terpenuhi dalam draf |
| Aturan lapisan dan rencana pemeriksaan otomatis | OS-ARC-001 §5, L1 sampai L8 | Terpenuhi dalam draf |
| `game-core` tidak mengenal Discord | L1 dan OS-ARC-002 §2 | Terpenuhi dalam draf |
| Batas Redis | OS-ARC-001 §8, ADR-003. Redis tidak dipakai pada rilis pertama | Terpenuhi dalam draf |
| Pola transaksi dan pemulihan | [TASK-057](../../drafts/uji-transaksi/HASIL.md): 14 skenario lolos dua kali, tanpa uang atau barang ganda atau hilang | Terbukti dalam batas uji di bawah |
| Waktu dari basis data | OS-ARC-001 §9, ADR-011 | Terpenuhi dalam draf |
| Sedikitnya enam ADR dengan akibat negatif dan syarat tinjau ulang | 16 ADR | Tertulis, belum Accepted |
| ADR untuk keputusan lama | ADR-001 sampai ADR-009 | Tertulis, belum Accepted |
| Jalur menuju sharding | OS-ARC-001 §14 | Terpenuhi dalam draf |
| Dokumen Approved 1.0 | — | Belum, menunggu PO |

## Yang sudah dan belum terbukti

TASK-057 menguji pembelian, penarikan, kedaluwarsa dan pembekuan. Pada putaran Codex, 940 transaksi yang diakui bertahan setelah PostgreSQL dimatikan paksa 20 kali. Pada putaran Claude, 990 transaksi bertahan. Uji beban di laptop hanya dijalankan sekali oleh Codex.

Yang belum terbukti:

| Hal | Diuji di |
|---|---|
| Listrik laptop putus, penyimpanan WSL2 dan cakram | Phase 16 |
| Pembukaan pekan dan kunci sinyal di bawah beban (ADR-010, ADR-011) | Phase 6 |
| NFR-004 untuk aksi nilai selain empat aksi di atas | Setiap irisan fitur |
| NFR-001 dan target CR-014 dengan aturan permainan sebenarnya | Irisan pertama |
| Pengiriman ke Discord sungguhan. Satu pesan dapat terkirim dua kali, tanpa mengubah nilai | Irisan pertama |

## Yang ikut disetujui bila PO memilih GO

- Situs boleh mengubah permainan langsung lewat `game-core`, tanpa menunggu bot (ADR-005). Ini menafsirkan larangan dua penulis di RULEBOOK §5.4.
- Situs dibuka lewat Tailscale Funnel selama berjalan di laptop (ADR-014). PO perlu membuat akun sebelum uji dengan pemain.
- Kabar gangguan dikirim oleh Healthchecks.io paket gratis (ADR-015). PO perlu membuat akun sebelum uji dengan pemain.
- [CR-015](../15-change-requests/CR-015-tanpa-bullmq-dan-redis.md): rilis pertama tanpa BullMQ dan Redis. PO sudah memilihnya (17:12), sehingga Gate 4 hanya mengesahkannya.
- [CR-014](../15-change-requests/CR-014-batas-ringan-bot-dan-situs.md): batas memori, ukuran halaman dan waktu buka halaman 2,5 detik menjadi kebutuhan resmi. Angkanya diuji pada irisan pertama.
- [CR-016](../15-change-requests/CR-016-aplikasi-owner-terpisah.md): fungsi Owner pindah ke aplikasi Windows. PO sudah menyetujui arahnya. Yang masih perlu disahkan:
  - panel staf di situs menyusul setelah rilis pertama. PO sudah sepakat (19:58);
  - Tauri dipakai sebagai pembungkus dan dibangun di GitHub Actions ([ADR-016](../14-adr/ADR-016-aplikasi-owner.md)). Cadangannya jendela aplikasi Edge;
  - masuk memakai login Discord dan PIN. PIN juga menjadi konfirmasi kedua untuk koreksi uang atau barang dan blokir permanen. Angkanya dikunci di Phase 9;
  - ukuran `.exe` dan pemasangnya masing-masing di bawah 10 MB;
  - target memori bertambah 100 MB.
- [CR-017](../15-change-requests/CR-017-layanan-terputus-dan-bantuan-saat-maintenance.md): waktu permainan berhenti saat layanan terputus lebih dari 60 detik. Keluhan dan banding diterima saat maintenance dan diputuskan sesudahnya. PO sudah menyetujui isinya (19:58).
- Pool 10 koneksi untuk bot, 10 untuk situs dan 3 untuk layanan admin, tanpa PgBouncer (OS-ARC-001 §13).
- Selama di laptop tidak ada janji persentase waktu tersedia (OS-ARC-001 §10).
- Penilaian RSK-023 sampai RSK-026.

## Yang tetap terbuka sesudah Gate 4

| Hal | Tenggat |
|---|---|
| OQ-022, dasar ukuran kriteria 10% | Dijawab PO (20:57): nilai Rosa Coins antarpemain dibagi semua perpindahan dalam 7 hari. Charter dan FR-143 disesuaikan lewat CR. Kondisi G3 untuk OQ ini terjawab |
| OQ-012, bentuk dan besaran bonus server PO | Ditunda PO sampai ada data uji (20:05). Tidak masuk rilis pertama. OS-MVP-001 §6 dan tenggat di Charter disesuaikan lewat CR |
| OQ-128, salinan cadangan | Sebelum uji dengan pemain |
| Login Discord dari aplikasi Owner ke `127.0.0.1` | Dicoba di Phase 9 |
| Cara memeriksa pengundang bot (FR-154) | Phase 8 dan 9 |
