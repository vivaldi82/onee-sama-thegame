# CR-014 · Batas ringan untuk bot dan situs

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-014 |
| Tanggal Diajukan | 2026-12-31 |
| Pengaju | Claude, atas permintaan PO 2026-12-31 16:52 UTC+9 |
| Kelas | Major. Perubahan ini menambah ambang pada SRS. |
| Requested Change | Tambahkan NFR-009 tentang memori dan NFR-010 tentang ukuran halaman. |
| Reason | PO: "ok saya mau size dari core programnya sekecil mungkin dan seringan mungkin, agar seluruh proses responsif namun tetap scalable". SRS §5 menyatakan batas ukuran bot dan situs belum diputuskan (OQ-077). |
| Affected Systems | Bot, situs, PostgreSQL dan Redis. |
| Affected Documents | OS-SRS-001, OS-RTM-001 dan OS-MVP-001. |
| Affected Requirements | NFR-009 dan NFR-010 baru. NFR-001 sampai NFR-003 tetap mengukur kecepatan. |
| Database Impact | Tidak ada perubahan skema. |
| Economy Impact | Tidak ada. |
| Security Impact | Tidak ada. |
| Migration Required | Tidak ada. |
| Player Communication | Belum ada rilis. |
| Decision | Proposed |
| Decision Date | — |
| Decision Rationale | — |
| Related ADR | ADR-006, ADR-009 |
| Implemented In | — |

## Teks usulan

| ID | Aspek | Kondisi uji | Ambang usulan | Rilis |
|---|---|---|---|---|
| NFR-009 | Memori | Beban NFR-001 selama 1 jam di laptop PO | Bot dan pekerja paling banyak 200 MB, situs 300 MB, PostgreSQL 300 MB, Redis 32 MB | MVP |
| NFR-010 | Ukuran halaman | Kunjungan pertama ke tiap halaman pemain, setelah kompresi | JavaScript paling banyak 250 KB. Seluruh halaman termasuk gambar paling banyak 1 MB | MVP |

Angka ini usulan. Dasarnya [pengukuran awal](../../drafts/uji-ringan/HASIL.md) pada contoh kosong. Uji ulang dilakukan saat irisan pertama bot dan situs selesai, sebelum fitur berikutnya dibuat. Bila aturan permainan membuat batas tidak tercapai, hasilnya dibawa ke PO.
