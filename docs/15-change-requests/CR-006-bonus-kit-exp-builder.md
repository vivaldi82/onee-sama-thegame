# CR-006 · Syarat bonus bahan kit dan EXP produk tambahan Builder

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-006 |
| Tanggal Diajukan | 2026-12-29 |
| Pengaju | Codex atas permintaan PO untuk meninjau T1 dan T2 |
| Kelas | Major. Kedua penjelasan menentukan hasil permainan lintas bab. |
| Requested Change | Batasi bahan cerita work pada keberhasilan dengan kit yang dikonsumsi. Pertahankan nol EXP untuk empat resep tambahan Builder meski barang event terpasang. |
| Reason | [TASK-034](../ai/tasks/TASK-034-review-cr-005.md#hasil) menunjukkan dua tafsir yang menghasilkan jumlah bahan atau EXP berbeda. |
| Affected Systems | Cerita work, persediaan, produksi Builder, efek barang langka dan progres profesi. |
| Affected Documents | [OS-GDD-001](../02-gdd/OS-GDD-001_Game-Design-Document.md) dan [OS-GDD-002](../02-gdd/OS-GDD-002_Rule-Index.md) 1.1 → 1.2. [OS-SRS-001](../03-requirements/OS-SRS-001_Software-Requirements-Specification.md) dan [OS-RTM-001](../03-requirements/OS-RTM-001_Requirement-Traceability-Matrix.md) 0.3 → 0.4 (draf). OS-GDD-003 1.1 dan OS-LOOP-001/002 1.4 tetap berlaku. |
| Affected Requirements | GAME-236 → FR-007 dan GAME-153 bersama GAME-344 → FR-008. GAME-344 tidak berubah. Periksa regresi satu hitungan kerja pada FR-002. |
| Database Impact | Tidak ada perubahan skema yang diajukan. |
| Economy Impact | T1 menjaga pasokan bahan agar tetap memerlukan kit. T2 mencegah tambahan EXP dari resep tanpa EXP. Lihat [simulasi lokal](../../drafts/simulasi-ekonomi/cr-006/HASIL.md) dan batasnya di bawah. Tidak ada perubahan parameter. |
| Security Impact | Tidak ada hak akses baru. FR-007 menguji kepemilikan, pemakaian kit serentak, tenggat dan pengulangan jawaban. FR-008 menguji bonus yang dapat muncul lewat kombinasi efek. Tindak lanjuti saat merinci SEC dan pengujian. |
| Migration Required | Tidak ada migrasi yang diusulkan. |
| Testing Required | Kasus T1 dan T2 di bawah serta regresi FR-002. Pemeriksaan dokumen dan simulasi selesai. Uji implementasi menunggu fase pengembangan. |
| Player Communication | Belum ada rilis. Sebelum menjawab, pemain harus mengetahui kit tetap habis saat gagal. Jelaskan nol EXP pada resep tambahan Builder. |
| Decision | Approved |
| Decision Date | 2026-12-29 |
| Decision Rationale | PO menyetujui T1 dan T2 agar bahan cerita tetap terkait dengan konsumsi kit dan resep GAME-344 tetap tanpa EXP. PO mengizinkan penerapan pada 2026-12-30 setelah laporan simulasi. |
| Related ADR | Tidak ada perubahan arsitektur yang diusulkan. |
| Implemented In | Dokumen lokal pada 2026-12-30, GDD dan Rule Index 1.2 serta draf SRS dan RTM 0.4. Belum ada implementasi bot atau versi rilis. |

## T1 · Hanya keberhasilan dengan kit memberi bahan

Pada [GAME-236](../02-gdd/06-job.md), teks berikut menggantikan kalimat yang diawali “Keberhasilan juga memberi”. Peluang, profesi saat pekerjaan asal dan konsumsi kit saat gagal tetap berlaku.

> Hanya pilihan berisiko pada cerita `work` yang berhasil setelah menghabiskan satu kit memberi tambahan `BAHAN_KIT` unit dasar terikat tanpa pembuat pemain. Blacksmith mendapat Tambang logam dan Jewelcraft mendapat Tambang kristal. Keberhasilan tanpa kit hanya memberi bonus EXP pemain menurut GAME-233 dan GAME-234.

[Inventaris sumber dan sink](../02-gdd/OS-GDD-003_Source-Sink-Inventory.md) serta [pemetaan S0](CR-005-ekonomi-s0.md) mengaitkan pasokan ini dengan keberhasilan memakai kit. OQ-071 membatasi profesi pemakai. Bila bahan juga terbit tanpa kit, pemain dapat memperoleh pasokan tanpa membeli produk Builder dan permintaan bahan Miner dapat turun.

| Kasus | Kit terpakai | Bonus cerita work |
|---|---|---|
| Aman atau kedaluwarsa tanpa jawaban sah | 0 | EXP aman, tanpa bahan |
| Berisiko tanpa kit, berhasil | 0 | EXP berisiko, tanpa bahan |
| Berisiko tanpa kit, gagal | 0 | Tidak ada |
| Berisiko dengan kit, berhasil | 1 | EXP berisiko dan bahan terikat sesuai profesi asal |
| Berisiko dengan kit, gagal | 1 | Tidak ada |
| Meminta opsi dengan kit saat kit tidak tersedia atau ruang setelah konsumsi tidak cukup bila batas berlaku | 0 | Tolak sebelum undian. Pemain masih dapat menjawab sebelum tenggat. |

Uji profesi lain, perpindahan profesi setelah work, jawaban berulang dan benturan dengan kedaluwarsa (GAME-235–238). Hasil work asal, termasuk satu hitungan GAME-240, tetap utuh. Bonus cerita tidak memberi hitungan kedua. Aturan cerita pekerjaan graf tetap terpisah.

## T2 · Produk tambahan Builder tetap tanpa EXP

[GAME-153](../02-gdd/04-item.md) memuat tambahan berikut. Pengecualian khusus ini mempertahankan [GAME-344](../02-gdd/09-recipe.md) tanpa memperluas perubahan ke pekerjaan lain.

> Pada produksi barang tambahan Builder menurut GAME-344, barang event yang terpasang tidak memberi `BONUS_EXP_LANGKA`. Keausan barang terpasang tetap mengikuti GAME-149.

Uji kit kerja, peningkatan bengkel pribadi, paket perawatan dan perabot masing-masing dengan dan tanpa barang event. Produksi sah memberi hasil resep, memakai energi dan memulai jeda sesuai GAME-379. EXP pemain, EXP profesi dan EXP tertahan tidak bertambah. Barang event terpasang tetap aus sekali pada pekerjaan berhasil. Resep yang gagal mengikuti GAME-288 tanpa keausan. Sebagai pembanding, uji pekerjaan graf yang memberi EXP profesi dengan barang event aktif tanpa efek lain dan pastikan bonusnya tetap berlaku. Efek quest, boss dan spesialti tidak berubah.

## Keputusan dan bukti penerapan

Pada 29 Desember 2026 PO menyatakan “Saya menyetujui kedua usulan T1 dan T2 dalam CR-006.” Setelah menerima laporan simulasi, pada 30 Desember PO menyatakan “Ok saya setuju dengan rekomendasi, lanjutkan”. [TASK-036](../ai/tasks/TASK-036-review-fr-cr-006.md#hasil) mencatat pemeriksaan kedua teks sebelum penerapan.

[Simulasi ekonomi](../../drafts/simulasi-ekonomi/cr-006/HASIL.md) memakai ulang sampel S0 selama lima pekan. Hasil ulang cocok dengan data tersimpan.

- **T1.** Di 40 pasar, saat peluang memilih risiko tanpa pembelian kit ditetapkan 50%, pembanding yang memberi bahan tanpa kit menghasilkan 8.114 unit bahan cerita dan memakai 5.140 kit. T1 menghasilkan 7.334 unit dan memakai 5.312 kit. Penjualan Miner berubah dari 79.550 ke 79.689 unit dan Builder dari 29.000 ke 29.170 unit. T1 dan pembanding ini sama-sama memenuhi enam indikator S0 di 40/40 pasar pada skenario ini. Arah perubahan penjualan berbeda antar pasar dan kenaikan volume tidak menjamin kenaikan laba.
- **T2.** Pada 120 akun Beginner dari 600 Builder sintetis, dengan peluang barang event aktif 50% dan bonus indeks 0,25, sebanyak 13 akun akan mencapai ambang ilustratif lebih cepat tanpa pengecualian. Rata-rata hari mencapai ambang 13 adalah 6,94 dengan T2 dan 6,76 tanpa T2. Kurva EXP dan waktu menuju gerbang sebenarnya masih menunggu Phase 7.

[Core Loop](../01-product/OS-LOOP-001_Core-Loop-Document.md), [Job Ecosystem Map](../01-product/OS-LOOP-002_Job-Ecosystem-Map.md) dan inventaris sudah mengaitkan bahan dengan kit. Pengecualian EXP mempertahankan larangan dalam GAME-344. Kedua penjelasan mempertahankan keputusan pokok CR-005 sehingga GDD memakai versi 1.2 Amended menurut Playbook §6. Lingkup rilis dan nilai parameter tetap terbuka.

Penerapan mencapai langkah dokumentasi Playbook §7.1. [TASK-037](../ai/tasks/TASK-037-review-simulasi-cr-006.md) dan [TASK-038](../ai/tasks/TASK-038-review-penerapan-cr-006.md) menunggu sesi tinjauan Claude. Regresi pada bot masih diperlukan setelah implementasi.
