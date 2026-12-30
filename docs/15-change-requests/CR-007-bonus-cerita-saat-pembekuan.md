# CR-007 · Bonus cerita saat akun dibekukan

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-007 |
| Tanggal Diajukan | 2026-12-30 |
| Pengaju | Claude, menurut keputusan PO atas OQ-076 |
| Kelas | Major. Perubahan ini menentukan hasil permainan. |
| Requested Change | Tahan bonus pilihan aman bila tenggat cerita lewat saat akun dibekukan. Berikan sekali sesudah pembekuan berakhir. |
| Reason | [TASK-038](../ai/tasks/TASK-038-review-penerapan-cr-006.md#hasil) menemukan bahwa GAME-235 memberi bonus pada tenggat, sedangkan GAME-807 menggagalkan perubahan nilai selama pembekuan. |
| Affected Systems | Cerita pekerjaan, EXP pemain, persediaan dan moderasi. |
| Affected Documents | [OS-GDD-001](../02-gdd/OS-GDD-001_Game-Design-Document.md), [Bab 06](../02-gdd/06-job.md) dan [OS-GDD-002](../02-gdd/OS-GDD-002_Rule-Index.md) 1.2 → 1.3. Draf SRS dan RTM 0.5 lewat [TASK-039](../ai/tasks/TASK-039-revisi-srs-rtm-0-5.md). |
| Affected Requirements | GAME-235 → FR-007 |
| Database Impact | Hak bonus yang ditahan harus tersimpan sampai diberikan. Rancangannya menunggu Phase 6. |
| Economy Impact | Tidak ada sumber nilai atau parameter baru. Bonus yang sama terbit lebih lambat. Simulasi tidak diajukan karena model tidak memuat pembekuan akun. |
| Security Impact | Akun beku tidak menerima nilai. Uji pemberian ganda saat pembekuan berakhir. |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Belum ada rilis. |
| Decision | Approved |
| Decision Date | 2026-12-30 |
| Decision Rationale | PO memilih menahan bonus sampai pembekuan dicabut dan menyetujui teks di bawah. |
| Related ADR | — |
| Implemented In | Dokumen pada 2026-12-30: GDD dan Rule Index 1.3 serta draf SRS dan RTM 0.5. Belum ada implementasi bot. |

## Teks yang disetujui

Di [GAME-235](../02-gdd/06-job.md), kalimat berikut disisipkan sesudah kalimat yang diakhiri "memakai pilihan aman tanpa kit". Kalimat lain tetap. Label asal menjadi (USULAN, CR-005, OQ-076, CR-007).

> Jika akun pelaksana sedang dibekukan atau ditangguhkan saat itu, `BONUS_AMAN` ditahan dan diberikan sekali setelah seluruh pembekuan dan penangguhan akun berakhir.

| Kasus | Hasil |
|---|---|
| Pembekuan berakhir sebelum tenggat | Pemain masih dapat menjawab. Tidak ada bonus yang ditahan. |
| Tenggat lewat saat akun dibekukan | Cerita selesai sebagai pilihan aman. Bonus ditahan. |
| Satu dari dua pembatasan berakhir | Bonus tetap ditahan sampai keduanya berakhir (GAME-806). |
| Semua pembatasan berakhir | Bonus diberikan sekali. Pengulangan tidak memberi bonus kedua. |

## Cakupan

- Keputusan PO pada 2026-12-30: "OQ-076 bonus ditahan sampai pembekuan dicabut". Persetujuan teks pada hari yang sama: "ok saya setuju CR-007 dan do the git thing ke main".
- Teks ini berlaku untuk cerita `work` dan cerita pekerjaan graf karena GAME-235 mengatur keduanya.
- Penangguhan ikut disebut karena GAME-805 mendefinisikannya sebagai pembekuan akun selama `MASA_SUSPEND`. Akibatnya, pemain yang terbukti melanggar juga menerima bonus sesudah masa sanksinya habis. Ini sejalan dengan GAME-845, yang tidak membedakan sebab pembekuan.
