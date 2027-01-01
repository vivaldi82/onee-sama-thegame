# CR-024 · Ukuran quest, harga Toko dan koleksi penuh

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-024 |
| Tanggal Diajukan | 2027-01-01 |
| Pengaju | Claude, untuk OQ-082, OQ-087, OQ-097 dan OQ-168 |
| Kelas | Major. Menambah ukuran pada dua aturan dan satu pilihan pada titipan. |
| Requested Change | Terapkan teks di bawah pada Bab 06, 12, 14 dan 18 serta SRS. |
| Reason | Tiga aturan belum punya ukuran atau jalan keluar yang dapat diuji. |
| Affected Systems | Quest harian, titipan, koleksi dan Toko. |
| Affected Documents | OS-GDD-001, OS-GDD-002, Bab 06, 12, 14 dan 18, OS-SRS-001, OS-RTM-001, OS-SRS-002, OS-MVP-001, OS-OQ-001, OS-ECO-001. Menyusul di pekerjaannya masing-masing: `docs/05-database/` dan `docs/09-ux/`. |
| Affected Requirements | GAME-231, GAME-442, GAME-539, GAME-709, GAME-712. FR-044, FR-072, FR-079, FR-103, FR-159. Tidak ada aturan atau FR baru. |
| Database Impact | Tidak ada tabel baru. Penyerahan titipan harus dapat menaikkan benda dari set lama. |
| Economy Impact | Kandidat EXP quest harian naik dari 200 menjadi 400 agar ukuran quest terpenuhi. Hasil uji ada di [porsi quest](../../drafts/simulasi-ekonomi/quest-utama/README.md). |
| Security Impact | Tidak ada. |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Pilihan benda dari set lama tampil saat semua benda bulan itu penuh. |
| Decision | Approved oleh PO. Kartu itu juga memuat ukuran OQ-082, yang dipisahkan karena pembandingnya keliru. Koreksinya disetujui PO pada kartu kedua. |
| Decision Date | 2027-01-01, 17:34 UTC+9. GAME-231 pukul 21:01 UTC+9 |
| Related ADR | — |
| Implemented In | GDD 1.13, Rule Index 1.12, SRS 1.10, RTM 1.10, OS-SRS-002 1.8, OS-MVP-001 1.6, OS-ECO-001 0.8.6. Untuk GAME-231: GDD 1.14, Rule Index 1.13, SRS 1.11, OS-MVP-001 1.7, OS-ECO-001 0.9. `docs/05-database/` dan `docs/09-ux/` menyusul. |

## Teks GDD

GAME-231 Ditambah: "Batasnya: selisih pendapatan bersih per energi antara profesi tertinggi dan terendah paling banyak 30% dari pendapatan bersih rata-rata kelima profesi (PO 2027-01-01, OQ-082, CR-024)."

GAME-442 Ditambah: "Quest disebut jalur utama bila quest harian dan titipan memberi sedikitnya 40% EXP profesi pemain reguler sampai level 25 (PO 2027-01-01, OQ-087, CR-024)."

GAME-539 Ditambah: "Harga wajar ialah harga dasar biaya produksi barang yang sama menurut Economy Design Document, dan `HARGA_SISTEM` dua kali harga itu (PO 2027-01-01, OQ-097, CR-024)."

GAME-709 Ditambah: "Bila semua benda set itu sudah mencapai `TINGKAT_KOLEKSI`, pemain memilih benda dari set lama yang belum penuh (PO 2027-01-01, OQ-168, CR-024)."

GAME-712 Ditambah: "Satu set berisi enam benda (PO 2027-01-01, CR-024)."

## Teks SRS

- FR-044 menguji batas 30% dari pendapatan rata-rata.
- FR-072 menguji batas 40% dan melaporkan porsi quest harian saja.
- FR-079 menguji `HARGA_SISTEM` tepat dua kali harga dasar. Pembulatan pecahan ke atas ialah USULAN Claude.
- FR-159 menguji pilihan set lama. Set lama baru terbuka setelah keenam benda bulan itu penuh.
- FR-103 merujuk FR-072.

## Yang tidak sesuai dengan kartu persetujuan

1. Dokumen ekonomi menulis bahwa quest sudah menyumbang separuh EXP. Hitungan itu dibuat sebelum CR-021 dan mengandaikan quest selesai setiap hari. Simulasi dengan angka lama hanya memberi 30%. Kandidat EXP quest harian karena itu dinaikkan, dan batas 40% yang disetujui PO tidak diubah.
2. Porsi quest menghitung quest harian dan titipan, karena keduanya permintaan harian pada Bab 18. Quest harian saja memberi 32%.
3. Kartu membandingkan selisih pendapatan antarprofesi dengan upah. Uji ekonomi memakai pendapatan rata-rata. PO memilih pendapatan rata-rata pada pukul 21:01 (OQ-082).

## Yang belum dijawab

Bila semua benda yang dimiliki pemain sudah penuh, termasuk set lama, titipan belum memiliki pengganti tingkat koleksi. Dengan 50 tingkat dan enam benda, pemain paling rajin memperoleh paling banyak 279 dari 300 tingkat sebulan. Keadaan itu tidak dapat terjadi pada set yang dimulai dari awal bulan dengan kandidat sekarang. Pertanyaannya dicatat sebagai OQ-170 dan dijawab lewat CR-025.

## Change log

| Tanggal | Perubahan |
|---|---|
| 2027-01-01 | Ditulis setelah persetujuan PO dan langsung diterapkan |
| 2027-01-01 | GAME-231 ditambahkan setelah PO memutuskan OQ-082 |
