# Persiapan Gate 2

Gate 2 sudah dinilai pada 2026-12-31. Lihat [Gate Log](../00-project/OS-GATE-001_Gate-Log.md) dan [tinjauan akhir](phase3-exit-review.md). Isi di bawah adalah catatan sebelum penilaian.

Bahan dari Claude untuk PO, bukan persetujuan (RULEBOOK §8). Disusun 2026-12-31 atas SRS dan RTM 0.9.5, OS-SRS-002 0.9.4 dan GDD 1.6. Keadaan setiap butir §K dan §O beserta buktinya ada di [TASK-048](../ai/tasks/TASK-048-keputusan-oq-116-119-dan-kesiapan-g2.md#hasil) dan [TASK-049](../ai/tasks/TASK-049-finalisasi-dokumen-phase-3.md#hasil).

## Yang harus selesai sebelum penilaian

| Hal | Pemilik | Keadaan |
|---|---|---|
| OQ-122 dan OQ-123, hitungan panel ekonomi | PO | Selesai. PO menyetujui kedua saran pada 2026-12-31. |
| Jeda satu hari kalender (Playbook §12.2) | — | Isi terakhir berubah 2026-12-31, sehingga penilaian paling cepat 2027-01-01. Setiap perubahan isi setelah itu memulai jeda baru. |
| Tinjauan akhir di sesi terpisah | Claude | Dilakukan setelah jeda, sebelum PO menilai. |

## Yang ikut disetujui bila dokumen naik ke 1.0

- Aturan GDD yang masih berlabel USULAN tetap menjadi sumber FR. Angkanya diuji di Phase 7.
- Prioritas Must pada SRS adalah usulan. Lingkup rilis pertama ditentukan di Phase 4.
- Cara menghitung p95 dan waktu tersedia di §5 adalah usulan metode uji.
- Command yang ditolak aturan permainan memakai jatah SEC-009. Ini tafsir Claude atas OQ-116. Sudah disampaikan kepada PO pada 2026-12-31 dan tidak ada keberatan.

## Yang tetap terbuka sesudah Gate 2

| Hal | Tenggat |
|---|---|
| OQ-021 (pembagian rilis situs) dan OQ-051 (lingkup boss) | Sebelum Gate 3 |
| OQ-022 (dasar ukuran kriteria 10%) | Sebelum Gate 5 |
| OQ-081, OQ-082, OQ-084, OQ-087, OQ-097, OQ-098, OQ-114, OQ-115 dan OQ-120 | Menurut register, sebagian besar untuk parameter Phase 7 |
| OQ-003 (gambling) | Sebelum gambling dikerjakan. Bab 13 tidak masuk SRS. |
| T3 dan T4 dari TASK-034 | Phase 7 dan saat kapasitas penyimpanan dibatasi |
| T5 dan T6 dari TASK-034 | Koreksi redaksi pada revisi Loop berikutnya |
