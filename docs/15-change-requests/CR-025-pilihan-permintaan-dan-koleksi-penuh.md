# CR-025 · Pilihan permintaan dan koleksi penuh

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-025 |
| Tanggal Diajukan | 2027-01-01 |
| Pengaju | Claude, untuk OQ-170, OQ-171 dan OQ-172 |
| Kelas | Major. Menambah perilaku pada dua aturan. |
| Requested Change | Terapkan teks di bawah pada Bab 14 dan 18 serta SRS. |
| Reason | TASK-082 menemukan tiga keadaan pada layar yang belum punya aturan. |
| Affected Systems | Permintaan Onee-sama, titipan dan koleksi. |
| Affected Documents | OS-GDD-001, OS-GDD-002, Bab 14 dan 18, OS-SRS-001, OS-RTM-001, OS-MVP-001, OS-OQ-001. Menyusul di pekerjaannya masing-masing: `docs/05-database/` dan `docs/09-ux/`. |
| Affected Requirements | GAME-553, GAME-709. FR-074, FR-159. Tidak ada aturan atau FR baru. |
| Database Impact | Pilihan permintaan berlaku lebih dari satu pekerjaan dan di kedua kanal, sehingga perlu disimpan. OS-DB-001 masih menulis bahwa pilihan hanya dikirim bersama perintah kerja. |
| Economy Impact | Tidak ada angka yang berubah. Saat semua koleksi penuh, titipan tetap menarik barang dari peredaran. |
| Security Impact | Tidak ada. |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Pemain melihat permintaan yang sedang dipilih, dan diberi tahu bahwa koleksinya penuh sebelum menyerahkan barang. |
| Decision | Approved oleh PO |
| Decision Date | 2027-01-01, 21:07 UTC+9 |
| Related ADR | — |
| Implemented In | GDD 1.15, Rule Index 1.14, SRS 1.12, RTM 1.11, OS-MVP-001 1.8. `docs/05-database/` dan `docs/09-ux/` menyusul. |

## Teks GDD

GAME-553 Ditambah: "Pilihan itu berlaku sampai pemain menggantinya, atau sampai permintaan itu terpenuhi atau ditutup (PO 2027-01-01, OQ-171, CR-025)."

GAME-709 Ditambah: "Setelah set bulan ini penuh, pemain juga boleh memilih benda set lama yang belum dimilikinya, dan benda itu mulai pada tingkat 1 (PO 2027-01-01, OQ-172, CR-025). Bila semua benda dari semua set sudah penuh, titipan tetap memberi `EXP_TITIPAN` tanpa kenaikan koleksi, dan pemain diberi tahu sebelum menyerahkan barang (PO 2027-01-01, OQ-170, CR-025)."

## Teks SRS

- FR-074 menguji bahwa pilihan bertahan pada beberapa pekerjaan dan berhenti saat permintaannya selesai. Kembali ke urutan biasa setelah itu ialah USULAN Claude.
- FR-159 menguji pembukaan benda set lama dan keadaan semua koleksi penuh.

## Change log

| Tanggal | Perubahan |
|---|---|
| 2027-01-01 | Ditulis setelah persetujuan PO dan langsung diterapkan |
