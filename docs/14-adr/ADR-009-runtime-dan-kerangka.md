| Field | Nilai |
|---|---|
| Document ID | OS-ADR-009 |
| Title | Node.js, JavaScript, discord.js dan Next.js |
| Status | Accepted (retroaktif) |
| Date | 2026-12-31 |
| Owner | Vivaldi (Architect) |
| Approved By | Vivaldi (Product Owner), Gate 4, 2026-12-31 |
| Related | RULEBOOK §1, NFR-006, ADR-001, ADR-004 |

# ADR-009: Node.js, JavaScript, discord.js dan Next.js

## Context

Stack sudah dikunci sebelum Phase 0 dan belum pernah dicatat alasannya. PO tidak menargetkan belajar bahasa pemrograman (OQ-018), dan AI menulis seluruh kode.

## Options considered

1. JavaScript dengan tipe di JSDoc. Kode berjalan tanpa tahap kompilasi dan tetap dapat diperiksa `tsc`.
2. TypeScript. Pemeriksaan tipe lebih ringkas ditulis, dengan tahap kompilasi. Mengganti ke sini memerlukan CR.
3. Bahasa lain untuk bot. Aturan permainan tidak dapat dipakai langsung oleh situs Next.js.

## Decision

Bot memakai Node.js dan discord.js v14, situs memakai Next.js. Antrian memakai PostgreSQL tanpa BullMQ (CR-015). Seluruh kode berupa JavaScript dengan JSDoc yang diperiksa `tsc` di CI. Phase 11 mengunci versi tepatnya.

## Reasoning

Satu bahasa memungkinkan bot dan situs memakai `game-core` yang sama.

Pada 2026-12-31 PO meminta program inti sekecil dan seringan mungkin. Tinjauan memori ada di [pengukuran awal](../../drafts/uji-ringan/HASIL.md). Next.js memakai 220 MB setelah beban, sedangkan server React kecil 61 MB. Next.js tetap diusulkan karena pilihan kecil itu mengharuskan proyek menulis dan merawat sendiri navigasi, formulir, sesi dan pembangunan halaman. Selisih sekitar 160 MB tidak sebanding dengan kode tambahan itu. PO memilih rilis pertama tanpa BullMQ dan Redis, lihat [CR-015](../15-change-requests/CR-015-tanpa-bullmq-dan-redis.md).

## Consequences

Positif: satu bahasa dan satu cara menguji untuk seluruh proyek.

Negatif: tipe di JSDoc lebih panjang ditulis dan mudah terlewat, sehingga pemeriksaan harus wajib di CI. Next.js membawa lebih banyak dependensi daripada situs statis dan sering merilis perubahan besar.

## Risks

Pada 2026-12-31 npm mencatat discord.js 14.29.0 sebagai versi terbaru dan versi 15 masih pengembangan. Next.js sudah 16.5.3. Periksa ulang dukungan Node.js LTS sebelum mengunci versi.

## Revisit condition

Situs melewati 300 MB pada beban NFR-001, atau JavaScript halaman pemain melewati 250 KB terkompresi. discord.js v14 berhenti menerima perbaikan keamanan, atau jalur kenaikan ke v15 stabil.
