| Field | Nilai |
|---|---|
| Document ID | OS-ADR-006 |
| Title | Docker Compose menjalankan layanan |
| Status | Retroactive, menunggu tinjauan PO. Pemakaian untuk bot dan situs selama uji adalah usulan baru |
| Date | 2026-12-31 |
| Owner | Vivaldi (Architect) |
| Approved By | menunggu PO di Gate 4 |
| Related | NFR-004, RSK-011, RSK-014, ADR-007, ADR-014 |

# ADR-006: Docker Compose menjalankan layanan

## Context

PostgreSQL dan Redis harus berjalan dengan versi yang sama di laptop dan di AWS. Lingkungan lama pernah mengalami bentrokan porta 5432 (RSK-014).

## Options considered

1. Docker Compose di WSL2. Berkas yang sama dapat dibawa ke Linux di AWS.
2. Pemasangan langsung di Windows. Lebih ringan, tetapi konfigurasinya berbeda dari server tujuan.
3. Kubernetes lokal. Tidak ada kebutuhan pada satu mesin.

## Decision

PostgreSQL dan Redis berjalan lewat Docker Compose. Saat pengembangan, bot dan situs berjalan langsung dengan Node.js. Saat uji dengan pemain, bot dan situs juga berjalan sebagai kontainer dari berkas Compose yang sama.

## Reasoning

Uji empat minggu lebih berguna bila cara menjalankannya sama dengan nanti di AWS. Kebijakan mulai ulang Docker menghidupkan kembali proses yang berhenti. Proses yang macet harus menghentikan dirinya, karena Docker tidak memulai ulang kontainer yang hanya berstatus tidak sehat.

## Consequences

Positif: pindah mesin memakai citra dan konfigurasi yang sama.

Negatif: Docker dan WSL2 memakai memori laptop. Docker Desktop biasanya baru berjalan setelah PO masuk ke Windows, sehingga laptop yang mati tetap perlu dinyalakan oleh PO.

## Risks

Batas memori yang terlalu rendah dapat mematikan kontainer. Batas PostgreSQL dibuat lebih longgar karena satu proses yang dimatikan memaksa seluruh PostgreSQL memulihkan diri. Angkanya di OS-ARC-001 §13. Data PostgreSQL di folder Windows dapat lambat dan menangani penulisan ke cakram dengan cara lain. Simpan di volume Docker, bukan di folder `H:`. Bangun citra untuk amd64 dan arm64 sejak CI pertama.

## Revisit condition

Laptop kekurangan memori saat uji beban, atau satu mesin tidak lagi cukup.
