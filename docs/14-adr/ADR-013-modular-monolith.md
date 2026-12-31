| Field | Nilai |
|---|---|
| Document ID | OS-ADR-013 |
| Title | Modular monolith dengan aturan permainan di game-core |
| Status | Accepted |
| Date | 2026-12-31 |
| Owner | Vivaldi (Architect) |
| Approved By | Vivaldi (Product Owner), Gate 4, 2026-12-31 |
| Related | NFR-006, SEC-008, RSK-007, ADR-002, ADR-005, ADR-010 |

# ADR-013: Modular monolith dengan aturan permainan di game-core

## Context

Satu pembelian menyentuh uang, barang, tarif, quest dan audit. Seluruhnya harus berhasil bersama. Satu orang menjalankan sistem di satu mesin.

## Options considered

1. Modular monolith. Modul terpisah di kode dan berbagi satu transaksi basis data.
2. Microservices. Setiap bagian dapat dirilis sendiri, tetapi satu pembelian memerlukan transaksi lintas layanan dan lebih banyak proses.
3. Hybrid, misalnya pasar menjadi layanan sendiri. Batas transaksi tetap terbelah pada bagian yang paling berisiko.

## Decision

Onee-sama dibangun sebagai modular monolith. Semua aturan permainan berada di `packages/game-core` dan tidak mengenal Discord atau Next.js. Bot dan situs hanya memanggil aksi dan pembacaan yang diekspor paket itu.

## Reasoning

Transaksi bersama adalah kebutuhan utama permainan ini. Beban lima server tidak memerlukan pembagian layanan.

## Consequences

Positif: aturan dapat diuji tanpa Discord, dan situs tidak membuat salinan aturannya.

Negatif: bagian yang sibuk tidak dapat diperbesar sendiri. Batas modul bergantung pada pemeriksaan otomatis dan tinjauan.

## Risks

Modul dapat saling memanggil sampai sulit dipisah. OS-ARC-001 §5 menetapkan arah impor yang diperiksa di CI.

## Revisit condition

Satu modul memerlukan rilis atau mesin sendiri menurut hasil pengukuran, atau proyek dikerjakan lebih dari tiga pengembang.
