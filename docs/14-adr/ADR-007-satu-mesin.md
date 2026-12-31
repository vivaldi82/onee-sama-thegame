| Field | Nilai |
|---|---|
| Document ID | OS-ADR-007 |
| Title | Satu mesin: laptop dahulu, lalu satu EC2 ARM |
| Status | Accepted (retroaktif) |
| Date | 2026-12-31 |
| Owner | Vivaldi (Architect) |
| Approved By | Vivaldi (Product Owner), Gate 4, 2026-12-31 |
| Related | OQ-017, OQ-024, NFR-007, RSK-010, RSK-012, RSK-016, ADR-006, ADR-014 |

# ADR-007: Satu mesin: laptop dahulu, lalu satu EC2 ARM

## Context

Biaya selama tahap lokal harus Rp0. Perkiraan tahun pertama sekitar lima server Discord. Target sesudahnya satu EC2 ARM tanpa basis data terkelola.

## Options considered

1. Satu mesin untuk semua proses. Murah dan sederhana, dengan satu titik gagal.
2. EC2 dan RDS. Pencadangan lebih mudah, dengan biaya bulanan tambahan.
3. Beberapa mesin. Lebih tahan gangguan, tetapi tidak sesuai anggaran dan tenaga.

## Decision

Semua proses berjalan pada satu mesin. Tahap pertama adalah laptop PO. Tahap berikutnya satu EC2 ARM dengan Compose yang sama. Pemindahan dilakukan dengan menghentikan layanan, memulihkan cadangan basis data di mesin baru, mencocokkan jumlah uang dan barang, lalu menyalakan bot di sana.

## Reasoning

Beban NFR-001 kecil untuk satu mesin. Tidak ada target ketersediaan selama lokal.

## Consequences

Positif: biaya Rp0 pada tahap pertama dan satu cara menjalankan.

Negatif: semua server Discord kehilangan permainan saat mesin mati. Pemindahan memerlukan waktu henti.

## Risks

Bot lama di laptop dapat hidup kembali setelah pindah dan menulis ke basis data lama. Ganti token bot saat pindah supaya salinan lama tidak dapat masuk ke Discord, lalu matikan alamat situs lama.

## Revisit condition

Ketersediaan sebulan di AWS di bawah 99%, waktu merawat basis data melampaui 2 jam sebulan, atau p95 NFR-001 dan NFR-002 gagal pada mesin terbesar yang muat dalam anggaran OQ-024.
