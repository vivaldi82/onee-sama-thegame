# CR-019 · Hadiah tujuh hari di situs dan Discord

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-019 |
| Tanggal Diajukan | 2027-01-02 |
| Pengaju | Claude, untuk OQ-138 |
| Kelas | Major. Menegaskan tempat klaim pada satu aturan permainan. |
| Requested Change | Terapkan teks di bawah pada Bab 18 dan SRS. |
| Reason | Product Owner memutuskan pada 2026-12-31: "Hadiah login 7 hari bisa diambil dari discord maupun dari web". GAME-705 mengatur klaim di dua tempat untuk quest harian dan mingguan saja. GAME-700 dan FR-106 belum menyebut tempat klaim hadiah tujuh hari. |
| Affected Systems | Hadiah tujuh hari, Beranda situs dan `/quest`. |
| Affected Documents | OS-GDD-001, OS-GDD-002, Bab 18, OS-SRS-001, OS-RTM-001, OS-OQ-001, OS-UX-001 sampai OS-UX-004. |
| Affected Requirements | GAME-700. FR-009, FR-106. Tidak ada aturan atau FR baru. |
| Database Impact | Tidak ada perubahan skema. OS-DB-002 sudah menetapkan satu hak per hari pada `player_right` di bawah kunci pemain. Situs dan bot memakai aksi yang sama. |
| Economy Impact | Tidak ada angka yang berubah. Isi, jumlah dan batas sekali per akun tetap. |
| Security Impact | Situs memakai pemeriksaan sesi dan kepemilikan akun yang sudah berlaku. Kedua kanal tidak dapat memberi hadiah ganda karena haknya sama. |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Beranda situs menampilkan tombol Ambil setelah pemain bekerja hari itu. Sebelum bekerja, halaman menyebut bahwa pemain perlu bekerja dulu di Discord. |
| Decision | Approved oleh PO |
| Decision Date | 2027-01-02, 15:33 UTC+9 |
| Related ADR | — |
| Implemented In | GDD 1.16, Rule Index 1.15, SRS 1.13, RTM 1.12, OS-UX-001 0.11, OS-UX-002 0.10, OS-UX-003 0.11, OS-UX-004 0.12 |

## Teks GDD

GAME-700 Ditambah: "Hadiah itu dapat diklaim di situs atau di Discord, dan hanya klaim sah pertama yang berlaku (PO 2026-12-31, OQ-138, CR-019)."

Syarat bekerja pada hari yang sama tidak berubah. Pekerjaannya tetap hanya berjalan di Discord (GAME-001).

## Teks SRS

Tambahan pada FR-106, dengan FR-009 sebagai acuan kanal:

- GIVEN pemain sudah menyelesaikan satu pekerjaan graf atau `work` hari ini WHEN ia mengklaim di situs THEN hadiah yang cair sama dengan hasil klaim di Discord, dan Discord menampilkan hadiah hari itu sudah diambil. Ulangi dengan kanal dibalik.
- GIVEN hadiah hari ini siap diambil WHEN klaim dari situs dan Discord masuk bersamaan THEN hanya satu hadiah terbit dan klaim lain tidak mengubah keadaan. Ulangi dengan masing-masing kanal sebagai pemenang.
- GIVEN pemain belum bekerja hari ini WHEN ia mengklaim di situs THEN hadiah tidak cair dan urutan tetap.

FR-009 menambah GAME-700 pada sumbernya. RTM menambah pasangan GAME-700 dengan FR-009.

## Change log

| Tanggal | Perubahan |
|---|---|
| 2027-01-02 | Diajukan kepada PO |
| 2027-01-02 | Disetujui PO dan diterapkan |
