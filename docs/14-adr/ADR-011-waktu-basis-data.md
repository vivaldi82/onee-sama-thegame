| Field | Nilai |
|---|---|
| Document ID | OS-ADR-011 |
| Title | Waktu berasal dari basis data dan tenggat dapat berhenti |
| Status | Proposed |
| Date | 2026-12-31 |
| Owner | Vivaldi (Architect) |
| Approved By | menunggu PO di Gate 4 |
| Related | FR-020, FR-059, FR-060, FR-078, FR-150, FR-153, OQ-111, OQ-125, OQ-127, CR-017, RULEBOOK §5.3, ADR-010 |

# ADR-011: Waktu berasal dari basis data dan tenggat dapat berhenti

## Context

Jeda, tenggat dan pergantian hari harus sama di bot dan situs. Sebagian tenggat berhenti selama maintenance atau saat fiturnya dimatikan, dan penghentian yang tumpang tindih dihitung sekali. Pekerja dapat terlambat karena laptop mati.

## Options considered

1. Waktu PostgreSQL, dengan daftar rentang penghentian. Sisa waktu dapat dihitung ulang kapan saja.
2. Geser setiap tenggat saat penghentian berakhir. Pembacaan lebih sederhana, tetapi satu tombol menulis banyak baris dan pengulangan dapat menggeser dua kali.
3. Waktu proses Node dan tugas tertunda. Tenggat hilang atau salah bila proses mati.

## Decision

Waktu penerimaan aksi adalah waktu PostgreSQL pada awal transaksi pertama. Tenggat yang dapat berhenti menyimpan waktu mulai, lama berlaku dan kelompok fiturnya. Sistem mencatat rentang penghentian, menggabungkan yang tumpang tindih, lalu menambahkannya saat menghitung tenggat. Tenggat yang tetap berjalan disimpan sebagai waktu biasa. Layanan yang terputus lebih dari 60 detik dicatat sebagai rentang penghentian sejak sinyal terakhir (OQ-127, CR-017). Hak dinilai dari waktu tersebut, bukan dari saat pekerja memproses barisnya.

Penyelesaian tenggat bersifat permanen, misalnya mengembalikan paket atau menutup cerita. Karena itu penyelesaian baru dilakukan setelah ada sinyal yang disimpan pada atau sesudah tenggat, dengan semua rentang penghentian ikut dihitung. Aturan ini berlaku untuk pekerja dan untuk aksi pemain yang menyelesaikan tenggat. Sebelum sinyal itu ada, pembelian yang tampak terlambat ditolak tanpa mengubah penawaran. Saat bot menyimpan sinyal setelah gangguan lebih dari 60 detik, rentang penghentiannya disimpan dalam transaksi yang sama.

## Reasoning

Penawaran yang habis tidak dapat dibeli meski pekerja terlambat. Hari dan pekan dihitung dari waktu penerimaan dalam WIB, sehingga energi tidak memerlukan tugas pengisian tengah malam. Tarif pekan dibuka sekali sebelum aksi pertama pekan itu (FR-020), dengan cara yang ditulis di ADR-010.

[TASK-057](../../drafts/uji-transaksi/HASIL.md) menunjukkan masalah bila penyelesaian tidak ditunda: dalam selang sebelum gangguan diketahui, tenggat terbaca habis, lalu setelah pulih terbaca masih berlaku. Rentang penghentian selalu dimulai dari sinyal terakhir. Bila sinyal terakhir sudah melewati tenggat, gangguan sesudahnya tidak dapat menghidupkan tenggat itu lagi.

## Consequences

Positif: laptop yang mati saat pergantian hari tidak melewatkan hak atau mengisi energi dua kali.

Negatif: setiap pembaca tenggat harus memakai fungsi yang sama. Indeks waktu saja tidak cukup untuk mencari tenggat yang sudah lewat, sehingga pekerja menyaring calon lalu menghitung ulang. Saat bot sehat, penyelesaian mundur paling lama sekitar satu selang sinyal, yaitu 10 detik.

## Risks

Jam laptop dapat salah. Bandingkan waktu PostgreSQL dengan waktu interaksi Discord dan beri peringatan bila berbeda. Batas selisih ditetapkan di Phase 17. Dalam 60 detik pertama gangguan, situs dapat menolak pembelian yang ternyata masih berlaku setelah gangguan diketahui. Pemain dapat mencoba lagi. Penundaan penyelesaian belum diuji. Phase 6 menguji tenggat yang jatuh tepat sebelum, pada dan sesudah sinyal terakhir.

## Revisit condition

Penghitungan tenggat menyebabkan NFR-002 gagal, atau PO mengubah aturan jenis waktu yang berhenti.
