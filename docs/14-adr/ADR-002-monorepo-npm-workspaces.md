| Field | Nilai |
|---|---|
| Document ID | OS-ADR-002 |
| Title | Satu repositori dengan npm workspaces |
| Status | Accepted (retroaktif) |
| Date | 2026-12-31 |
| Owner | Vivaldi (Architect) |
| Approved By | Vivaldi (Product Owner), Gate 4, 2026-12-31 |
| Related | RULEBOOK §1, ADR-013 |

# ADR-002: Satu repositori dengan npm workspaces

## Context

Bot dan situs memakai aturan permainan serta akses data yang sama. Satu orang memelihara keduanya dengan bantuan AI.

## Options considered

1. Satu repo dengan npm workspaces. Tanpa alat tambahan, versi paket selalu cocok.
2. Repo terpisah. Batasnya tegas, tetapi perubahan aturan memerlukan rilis di beberapa repo.
3. Alat monorepo khusus seperti Turborepo. Pembangunan bisa lebih cepat, dengan satu alat lagi untuk dipelihara.

## Decision

Kode disimpan di satu repo npm workspaces: `apps/bot`, `apps/web`, `apps/admin` (ADR-016), `packages/game-core`, `packages/db` dan `packages/platform`.

## Reasoning

Perubahan resep atau transaksi harus sampai ke bot dan situs bersamaan. Satu commit menjamin keduanya memakai aturan yang sama.

## Consequences

Positif: satu versi aturan, satu CI dan satu tempat dokumen.

Negatif: bot dan situs dirilis bersama meski hanya satu yang berubah. npm tidak mencegah sebuah paket mengimpor paket tetangganya, sehingga aturan lapisan perlu pemeriksaan sendiri.

## Risks

Paket bertambah tanpa alasan. Paket baru memerlukan ADR.

## Revisit condition

Pembangunan dan pengujian di CI melewati 10 menit karena jumlah paket, atau ada pengguna `game-core` di luar repo ini.
