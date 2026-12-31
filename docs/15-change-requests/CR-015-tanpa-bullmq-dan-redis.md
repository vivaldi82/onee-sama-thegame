# CR-015 · Rilis pertama tanpa BullMQ dan Redis

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-015 |
| Tanggal Diajukan | 2026-12-31 |
| Pengaju | Claude, atas permintaan PO 2026-12-31 16:52 UTC+9 |
| Kelas | Major. Perubahan ini mengubah stack di RULEBOOK §1. |
| Requested Change | Pekerja mengambil pesan dan tenggat langsung dari PostgreSQL. Batas permintaan SEC-009 juga dihitung di PostgreSQL. BullMQ dan Redis tidak dipasang pada rilis pertama. |
| Reason | PO meminta program inti sekecil dan seringan mungkin. ADR-012 sudah menyimpan setiap pekerjaan di PostgreSQL, dan SEC-005 mewajibkan setiap percobaan dicatat di sana. Redis hanya mengulang keduanya. PO (17:12): "Baiklah, Redis bisa kita tambahkan nanti jika bot sudah mulai mengalami lag". |
| Affected Systems | Pekerja, batas permintaan dan Docker Compose. |
| Affected Documents | RULEBOOK §1 dan §5, OS-MVP-001 §7, OS-ARC-001, OS-ARC-002, ADR-003, ADR-009, ADR-010 dan ADR-012. |
| Affected Requirements | Tidak ada kriteria yang berubah. SEC-009 dan NFR-004 tetap diuji. |
| Database Impact | Satu catatan batas permintaan per akun. Rancangannya di Phase 6. |
| Economy Impact | Tidak ada. |
| Security Impact | Serangan permintaan beruntun membebani PostgreSQL. Pencegahan sebelum mencapai aplikasi tetap dirancang di Phase 9. |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Belum ada rilis. |
| Decision | Approved |
| Decision Date | 2026-12-31 |
| Decision Rationale | PO memilih "Sahkan dan masukkan ke main" pada kartu Gate 4, 2026-12-31 23:28 UTC+9. Kartu itu menyebut isi CR ini dalam daftar yang disahkan. |
| Related ADR | ADR-003, ADR-012 |
| Implemented In | Dokumen pada 2026-12-31: RULEBOOK §1 dan §5, OS-MVP-001 1.1, OS-ARC-001 dan OS-ARC-002 1.0. Belum ada implementasi. |

## Untung dan rugi

| | Tetap dengan BullMQ dan Redis | Tanpa keduanya (dipilih PO) |
|---|---|---|
| Bagian yang harus hidup | Bot, situs, PostgreSQL, Redis | Bot, situs, PostgreSQL |
| Bila Redis mati | Pemain tidak dapat bertindak | Tidak berlaku |
| Memori yang dihemat | — | Sekitar 13 MB pada contoh kosong. Penghematannya kecil |
| Pengiriman ulang pesan | Sudah disediakan BullMQ | Ditulis sendiri: jeda ulang, batas percobaan dan pengambilan dengan `FOR UPDATE SKIP LOCKED` |
| Saat pemain bertambah | Antrian siap untuk banyak pekerja | Beberapa pekerja dan shard tetap dapat berbagi PostgreSQL. Redis ditambahkan bila pengukuran menunjukkan kebutuhan |

Keuntungan utamanya adalah satu layanan lebih sedikit yang dapat mati. Memori bukan alasan utama.

## Kapan Redis ditinjau lagi

Bila bot mulai lambat, cari dahulu bagian yang lambat lewat ukuran di OS-ARC-001 §12. Redis membantu bila penyebabnya antrian, batas permintaan atau pembacaan berulang. Redis tidak mempercepat Discord, internet rumah atau transaksi yang saling menunggu.

Redis perlu ditinjau bila hitungan batas permintaan membuat NFR-001 gagal, pesan tertua melewati 5 menit saat Discord sehat, atau pekerja menghabiskan lebih dari 20% waktu PostgreSQL.
