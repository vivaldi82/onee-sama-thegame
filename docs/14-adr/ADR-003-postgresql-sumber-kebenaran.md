| Field | Nilai |
|---|---|
| Document ID | OS-ADR-003 |
| Title | PostgreSQL menyimpan nilai, Redis hanya mengantar |
| Status | Retroactive, menunggu tinjauan PO |
| Date | 2026-12-31 |
| Owner | Vivaldi (Architect) |
| Approved By | menunggu PO di Gate 4 |
| Related | NFR-004, SEC-006, SEC-007, SEC-009, RULEBOOK §5.2, ADR-010, ADR-012 |

# ADR-003: PostgreSQL menyimpan nilai, Redis hanya mengantar

## Context

Uang dan barang tidak boleh hilang atau ganda setelah proses mati. Redis yang disetel menulis ke cakram setiap detik masih dapat kehilangan tulisan terakhir.

## Options considered

1. PostgreSQL untuk semua keadaan, Redis untuk antrian dan hitungan sementara.
2. Saldo di Redis lalu disalin ke PostgreSQL. Lebih cepat, tetapi ada selang ketika keduanya berbeda.
3. PostgreSQL saja, tanpa Redis. Lebih sedikit layanan, tetapi antrian dan pembatas laju dibuat sendiri dan stack RULEBOOK §1 harus diubah lewat CR.

## Decision

PostgreSQL 16 menjadi satu-satunya sumber kebenaran. Redis 7 dipakai untuk antrian BullMQ, pembatas laju SEC-009 dan cache baca bila pengukuran menunjukkan kebutuhan.

Bot dan situs masing-masing memakai pool paling banyak 10 koneksi dengan batas tunggu. Rinciannya di OS-ARC-001 §13. PgBouncer tidak dipakai pada rilis pertama.

## Reasoning

Satu transaksi PostgreSQL dapat mencakup saldo, barang, ledger dan audit. Seluruh isi Redis harus boleh dihapus tanpa mengubah hak pemain.

## Consequences

Positif: kehilangan Redis tidak mengubah uang, barang, tenggat atau izin.

Negatif: setiap koneksi PostgreSQL adalah proses sendiri, sehingga menambah proses aplikasi juga menambah koneksi. dua layanan harus dijalankan. Saat Redis mati, batas laju tidak dapat dihitung, sehingga command dan aksi pengubah data ditolak sementara. Pesan keluar tertunda sampai Redis pulih.

## Risks

Cache dapat menunjukkan data lama. Setiap keputusan nilai harus membaca PostgreSQL di dalam transaksi.

## Revisit condition

Jumlah koneksi semua pool mendekati 30, atau [CR-015](../15-change-requests/CR-015-tanpa-bullmq-dan-redis.md) disetujui. Beban baca memerlukan replika, atau Redis terbukti hanya dipakai untuk pembatas laju setelah rilis pertama.
