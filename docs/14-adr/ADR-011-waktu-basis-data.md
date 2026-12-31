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

## Reasoning

Penawaran yang habis tidak dapat dibeli meski pekerja terlambat. Hari dan pekan dihitung dari waktu penerimaan dalam WIB, sehingga energi tidak memerlukan tugas pengisian tengah malam. Tarif pekan dibuka sekali di bawah gerbang eksklusif sebelum aksi pertama pekan itu, sesuai FR-020.

## Consequences

Positif: laptop yang mati saat pergantian hari tidak melewatkan hak atau mengisi energi dua kali.

Negatif: setiap pembaca tenggat harus memakai fungsi yang sama. Indeks waktu saja tidak cukup untuk mencari tenggat yang sudah lewat, sehingga pekerja menyaring calon lalu menghitung ulang.

## Risks

Jam laptop dapat salah. Bandingkan waktu PostgreSQL dengan waktu interaksi Discord dan beri peringatan bila berbeda. Batas selisih ditetapkan di Phase 17. Tenggat yang jatuh dalam 60 detik pertama gangguan dapat dinilai lewat lebih dahulu, lalu berlaku lagi setelah gangguan diketahui. Pekerja tidak menyelesaikan tenggat saat sinyal basi, dan hal yang sudah selesai tidak dibuka lagi.

## Revisit condition

Penghitungan tenggat menyebabkan NFR-002 gagal, atau PO mengubah aturan jenis waktu yang berhenti.
