# CR-017 · Waktu saat layanan terputus dan bantuan saat maintenance

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-017 |
| Tanggal Diajukan | 2026-12-31 |
| Pengaju | Claude, atas jawaban PO 2026-12-31 19:58 UTC+9 |
| Kelas | Major. Perubahan ini menambah aturan pada SRS yang sudah Approved. |
| Requested Change | (1) Waktu permainan yang berhenti saat maintenance juga berhenti saat layanan terputus mendadak. (2) Keluhan dan banding tetap diterima saat maintenance, lalu ditindak sesudahnya. |
| Reason | Laptop dapat mati sewaktu-waktu. Tanpa aturan ini, penawaran dan cerita habis masanya saat pemain tidak dapat bermain. Pemain juga tetap memerlukan jalur bantuan. PO menyetujui butir pertama dan menulis tentang butir kedua: "Keluhan dan banding tetap diterima saat maintenance, tapi akan tetap di aksi setelah maintenance selesai". |
| Affected Systems | Waktu dan tenggat, maintenance, keluhan dan banding. |
| Affected Documents | OS-SRS-001, OS-RTM-001, OS-ARC-001, ADR-011, OS-UX-002 dan OS-UX-003. Bunyi tenggat di GDD dicocokkan saat penerapan. |
| Affected Requirements | FR-118 dan FR-150. |
| Database Impact | Satu catatan sinyal terakhir dan daftar rentang penghentian. Rancangannya di Phase 6. |
| Economy Impact | Tidak ada nilai baru. Penawaran bertahan lebih lama menurut jam biasa, sebesar lama gangguan. |
| Security Impact | Keluhan dan banding tetap memakai batas permintaan SEC-009 dan dicatat di audit. |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Pesan maintenance menyebut bahwa keluhan dan banding tetap diterima. |
| Decision | Approved |
| Decision Date | 2026-12-31 |
| Decision Rationale | PO memilih "Sahkan dan masukkan ke main" pada kartu Gate 4, 2026-12-31 23:28 UTC+9. Kartu itu menyebut isi CR ini dalam daftar yang disahkan. |
| Related ADR | ADR-011 |
| Implemented In | Dokumen pada 2026-12-31: SRS dan RTM 1.4, OS-SRS-002 1.3, OS-MVP-001 1.1, OS-ARC-001 1.0. GDD tidak menyebut maintenance, jadi tidak berubah. OS-UX-002 dan OS-UX-003 menyusul dari cabang Phase 10. Belum ada implementasi. |

## Teks usulan untuk FR-150

- GIVEN tenggat yang berhenti saat maintenance masih berjalan WHEN layanan terputus tanpa maintenance lebih lama dari `BATAS_SINYAL`, lalu pulih THEN sisa waktunya sama dengan saat sinyal terakhir. Uji tenggat yang semula lewat saat layanan terputus.
- GIVEN tenggat tampak lewat setelah sinyal terakhir WHEN belum ada sinyal pada atau sesudah tenggat itu THEN sistem belum menyelesaikannya secara permanen. Setelah layanan pulih, hasilnya mengikuti sisa waktu yang sudah dihitung.
- GIVEN gangguan tidak lebih lama dari `BATAS_SINYAL` WHEN layanan pulih THEN waktu tetap berjalan seperti biasa.
- GIVEN gangguan tumpang tindih dengan maintenance atau fitur yang dimatikan WHEN semuanya berakhir THEN waktu yang sama hanya dihitung sekali.
- GIVEN jeda aksi, jeda pindah profesi, sanksi berwaktu dan hari WIB masih berjalan WHEN layanan terputus THEN masing-masing berakhir pada waktu semula, sama seperti OQ-125.
- GIVEN maintenance aktif dan bot masih berjalan WHEN pemain mengirim keluhan atau banding yang sah THEN kasus tersimpan sekali dan pemain diberi tahu bahwa kasus ditindak setelah maintenance. Aksi pemain lain tetap ditolak.
- GIVEN kasus menunggu saat maintenance WHEN Owner membukanya THEN isi kasus dapat dibaca, tetapi keputusan, penggantian dan pencabutan sanksi baru dapat dilakukan setelah maintenance berakhir.

Usulan awal `BATAS_SINYAL` adalah 60 detik. Angka ini batas teknis dan dikunci di Phase 6.

## Batas

- Keluhan dan banding tidak dapat dikirim bila bot benar-benar mati, misalnya saat laptop dimulai ulang.
- Sanksi berwaktu tetap berjalan saat maintenance, sehingga dapat berakhir sebelum bandingnya diputuskan (FR-118).
- Larangan mengambil keputusan selama maintenance adalah tafsir Claude atas kata "di aksi setelah maintenance selesai". Tindakan staf lain tetap mengikuti FR-150.
