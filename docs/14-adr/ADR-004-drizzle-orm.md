| Field | Nilai |
|---|---|
| Document ID | OS-ADR-004 |
| Title | Drizzle ORM untuk akses data dan migrasi |
| Status | Accepted (retroaktif) |
| Date | 2026-12-31 |
| Owner | Vivaldi (Architect) |
| Approved By | Vivaldi (Product Owner), Gate 4, 2026-12-31 |
| Related | RULEBOOK §5.8, NFR-004, ADR-009, ADR-010 |

# ADR-004: Drizzle ORM untuk akses data dan migrasi

## Context

Kode memerlukan kueri SQL yang dapat ditinjau, kunci baris, transaksi dan migrasi bernomor. Bahasa proyek adalah JavaScript dengan pemeriksaan tipe lewat JSDoc.

## Options considered

1. Drizzle. Bentuk kuerinya dekat dengan SQL dan mendukung `FOR UPDATE`.
2. Prisma. Kueri biasa ringkas, tetapi penguncian baris memerlukan SQL mentah.
3. SQL langsung dengan `pg`. Kendali penuh, tanpa skema bersama untuk pemeriksaan tipe.

## Decision

Drizzle ORM menjadi lapisan akses data. Migrasi berupa berkas SQL bernomor yang ditinjau sebelum dijalankan. SQL mentah boleh dipakai di `packages/db` untuk kunci dan laporan yang tidak dapat ditulis jelas dengan Drizzle.

## Reasoning

Transaksi di proyek ini bergantung pada urutan kunci. SQL yang terlihat lebih mudah diperiksa daripada kueri yang dibuat tersembunyi.

## Consequences

Positif: skema dan kueri berada di satu tempat dan dapat diperiksa tipenya.

Negatif: pada 2026-12-31 versi stabilnya masih 0.45, sedangkan 1.0 berstatus beta. Kenaikan versi mungkin mengubah cara menulis kueri.

## Risks

Migrasi buatan alat dapat menghapus kolom tanpa disadari. Tinjau setiap berkas SQL dan ambil cadangan sebelum menjalankannya.

## Revisit condition

Lebih dari seperempat kueri di luar laporan membutuhkan SQL mentah, atau versi 1.0 stabil terbit sebelum Phase 13.
