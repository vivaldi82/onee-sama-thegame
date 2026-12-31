# CR-013 · Halaman keluhan dan sanksi di panel

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-013 |
| Tanggal Diajukan | 2026-12-31 |
| Pengaju | Claude, menurut penilaian Gate 3 |
| Kelas | Major. Perubahan ini menambah satu FR yang menyangkut hak akses dan sanksi. |
| Requested Change | Tambahkan FR-158 dan UC-025, lalu masukkan keduanya ke lingkup rilis pertama. |
| Reason | CR-012 bagian C memasukkan keluhan dan sanksi ke panel, tetapi bagian D tidak menulis kebutuhannya. FR-118 hanya menguji pengajuan dari Discord, dan FR-152 hanya pembatasan sementara. |
| Affected Systems | Panel admin. |
| Affected Documents | OS-SRS-001, OS-RTM-001, OS-SRS-002 dan OS-MVP-001. |
| Affected Requirements | FR-158 baru. FR-006, FR-116, FR-117, FR-118, FR-145, FR-146 dan FR-152 tidak berubah. |
| Database Impact | Kasus keluhan, pelanggaran dan banding perlu disimpan. Rancangannya menunggu Phase 6. |
| Economy Impact | Tidak ada. Penggantian tetap lewat koreksi yang sudah diatur. |
| Security Impact | Isi kasus hanya dapat dibaca Owner. Setiap keputusan memerlukan alasan, dua konfirmasi dan catatan audit. |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Belum ada rilis. |
| Decision | Approved |
| Decision Date | 2026-12-31 |
| Decision Rationale | PO memilih "Sahkan, temuan chat menyusul" pada kartu Gate 3, 2026-12-31 16:16 UTC+9. Kartu itu menyebut CR ini dalam daftar yang disahkan. |
| Related ADR | — |
| Implemented In | Dokumen pada 2026-12-31: SRS dan RTM 1.3, OS-SRS-002 1.2 dan OS-MVP-001 1.0. Belum ada implementasi bot. |

Aturan GAME tidak berubah. Urutan sanksi, masa penangguhan, blokir permanen dan banding tetap mengikuti Bab 21.

## Risiko

Owner memutus semua kasus sendiri selama belum ada moderator. Beban ini sudah dicatat di CR-012.
