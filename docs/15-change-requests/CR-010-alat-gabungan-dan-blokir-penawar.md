# CR-010 · Biaya acuan alat gabungan dan blokir penawar tertinggi

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-010 |
| Tanggal Diajukan | 2026-12-31 |
| Pengaju | Claude, menurut keputusan PO atas OQ-118 dan OQ-119 |
| Kelas | Major. Perubahan ini menentukan harga terendah dan hasil lelang. |
| Requested Change | Tambahkan teks di bawah pada GAME-580 dan GAME-821. |
| Reason | TASK-046 menemukan dua kasus yang belum diatur GDD. |
| Affected Systems | Jual beli langsung, penggabungan alat, lelang dan moderasi. |
| Affected Documents | OS-GDD-001 dan OS-GDD-002 1.5 → 1.6, Bab 15 dan 21. SRS dan RTM setelahnya. |
| Affected Requirements | GAME-580, GAME-821. Tidak ada aturan baru. |
| Database Impact | Tidak ada tambahan. Rancangannya menunggu Phase 6. |
| Economy Impact | Harga terendah alat gabungan lebih rendah daripada jumlah biaya alat yang dihabiskan. Lelang yang kehilangan penawar tertinggi dapat berakhir dengan harga lebih rendah. Belum disimulasikan. |
| Security Impact | Tawaran akun yang diblokir tidak lagi menahan barang atau uang. |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Belum ada rilis. |
| Decision | Approved |
| Decision Date | 2026-12-31 |
| Decision Rationale | PO sudah menyetujui arahnya pada 2026-12-31 10:07 UTC+9: "untuk 3 keputusan lainnya saya setuju sesuai rekomendasi mu". Teks termasuk tambahan biaya nol disetujui pada 10:10: "Saya setuju CR-010 dimasukan GDD dan panel admin dihitung terpisah". |
| Related ADR | — |
| Implemented In | Dokumen pada 2026-12-31: GDD dan Rule Index 1.6. SRS dan RTM diselaraskan lewat TASK-049. Belum ada implementasi bot. |

## Perubahan teks

| Aturan | Tambahan | Asal |
|---|---|---|
| GAME-580, baris baru pada tabel biaya produksi acuan | Barang: "Perlengkapan dan struktur hasil penggabungan". Biaya per unit: "Biaya resep satu barang pada tahap dan tingkat yang diwariskan menurut GAME-290. Jumlah barang yang digabung dan mutunya tidak dihitung. Hasil tanpa tahap dihitung nol." | OQ-118 |
| GAME-821 | "Bila penawar tertinggi pada lelang pemain lain diblokir permanen sebelum tenggat, tawarannya gugur dan uangnya dibebaskan. Lelang berjalan lagi dari harga awal sampai tenggat yang sama, dan tawaran berikutnya diperlakukan sebagai tawaran pertama menurut GAME-542." | OQ-119 |

Barang gabungan yang sudah aus tetap dikali sisa daya tahannya seperti barang bekas lain.

## Hasil tanpa tahap

"Hasil tanpa tahap dihitung nol" adalah tambahan Claude yang disetujui PO. Menurut GAME-290, hasil penggabungan tidak bertahap bila salah satu bahannya tidak dibuat pemain, misalnya alat hadiah. Tanpa tahap, tidak ada resep yang dapat dipakai sebagai patokan.
