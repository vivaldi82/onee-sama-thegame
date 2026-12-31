| Field | Nilai |
|---|---|
| Document ID | OS-ADR-008 |
| Title | Satu berkas konfigurasi dan satu modul pembaca |
| Status | Accepted (retroaktif) |
| Date | 2026-12-31 |
| Owner | Vivaldi (Architect) |
| Approved By | Vivaldi (Product Owner), Gate 4, 2026-12-31 |
| Related | RULEBOOK §5.6, §5.10 dan §5.13, FR-144, OQ-110 |

# ADR-008: Satu berkas konfigurasi dan satu modul pembaca

## Context

Bot dan situs memerlukan alamat basis data, token dan pengaturan yang sama. Angka ekonomi harus dapat dilacak ke Economy Design Document dan tidak boleh diubah dari panel.

## Options considered

1. Satu `.env` di akar repo untuk rahasia dan alamat, ditambah berkas konfigurasi ekonomi yang ikut versi.
2. Satu `.env` per aplikasi. Lebih terpisah, tetapi nilai bersama mudah berbeda.
3. Layanan rahasia terkelola. Cocok untuk AWS, berlebihan untuk laptop.

## Decision

Rahasia dan alamat dibaca dari satu `.env` yang tidak masuk Git. Angka ekonomi disimpan di berkas berversi dalam repo. `packages/platform` membaca dan memeriksa keduanya sekali saat mulai. Proses berhenti bila ada nilai yang hilang atau salah. Setiap aksi mencatat versi angka ekonomi yang dipakai.

## Reasoning

Pemisahan ini menjaga rahasia di luar repo dan membuat setiap perubahan angka melewati CR serta tinjauan.

## Consequences

Positif: kesalahan konfigurasi terlihat saat mulai, bukan saat pemain bertransaksi.

Negatif: mengubah angka ekonomi memerlukan rilis dan mulai ulang.

## Risks

`.env` terbaca oleh setiap program milik pengguna Windows yang sama. Phase 9 menetapkan izin berkas dan rotasi. Token bot pengembangan dan bot uji harus berbeda.

## Revisit condition

Penyiapan AWS di Phase 16, atau PO meminta angka ekonomi yang dapat diubah tanpa rilis.
