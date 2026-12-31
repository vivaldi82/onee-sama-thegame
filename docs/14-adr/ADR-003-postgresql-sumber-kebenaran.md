| Field | Nilai |
|---|---|
| Document ID | OS-ADR-003 |
| Title | PostgreSQL menyimpan nilai dan antrian, tanpa Redis |
| Status | Accepted (retroaktif) |
| Date | 2026-12-31 |
| Owner | Vivaldi (Architect) |
| Approved By | Vivaldi (Product Owner), Gate 4, 2026-12-31 |
| Related | NFR-004, SEC-006, SEC-007, SEC-009, RULEBOOK §5.2, ADR-010, ADR-012 |

# ADR-003: PostgreSQL menyimpan nilai dan antrian, tanpa Redis

## Context

Uang dan barang tidak boleh hilang atau ganda setelah proses mati. Redis yang disetel menulis ke cakram setiap detik masih dapat kehilangan tulisan terakhir.

## Options considered

1. PostgreSQL untuk semua keadaan, Redis untuk antrian dan hitungan sementara.
2. Saldo di Redis lalu disalin ke PostgreSQL. Lebih cepat, tetapi ada selang ketika keduanya berbeda.
3. PostgreSQL saja, tanpa Redis. Lebih sedikit layanan, tetapi antrian dan pembatas laju dibuat sendiri dan stack RULEBOOK §1 diubah lewat CR-015.

## Decision

PostgreSQL 16 menjadi satu-satunya sumber kebenaran, juga untuk antrian dan hitungan batas permintaan SEC-009. Redis tidak dipasang pada rilis pertama. PO memilihnya pada 2026-12-31 17:12: "Redis bisa kita tambahkan nanti jika bot sudah mulai mengalami lag".

Hitungan batas permintaan memakai tabel biasa, bukan `UNLOGGED`. `fsync`, `full_page_writes` dan `synchronous_commit` tetap menyala.

Bot dan situs masing-masing memakai pool paling banyak 10 koneksi dengan batas tunggu. Rinciannya di OS-ARC-001 §13. PgBouncer tidak dipakai pada rilis pertama.

## Reasoning

Satu transaksi PostgreSQL dapat mencakup saldo, barang, ledger dan audit. Antrian di basis data yang sama ikut tersimpan atau batal bersama transaksinya. [TASK-057](../../drafts/uji-transaksi/HASIL.md) mematikan PostgreSQL secara paksa 20 kali. Hitungan di tabel biasa bertahan setiap kali, sedangkan tabel `UNLOGGED` selalu kosong setelahnya. Kecepatannya hampir sama: p95 162,2 ms dan 161,0 ms saat 50 permintaan datang serentak. Pool 10 memberi p95 aksi paling rendah dibandingkan pool 5 dan 20.

Bila Redis ditambahkan nanti, seluruh isinya harus boleh dihapus tanpa mengubah hak pemain.

## Consequences

Positif: satu layanan lebih sedikit yang harus hidup, dicadangkan dan diperbarui.

Negatif: setiap koneksi PostgreSQL adalah proses sendiri, sehingga menambah proses aplikasi juga menambah koneksi. Setiap percobaan menambah satu tulisan kecil untuk batas permintaan. Pengiriman ulang ditulis dan diuji sendiri.

## Risks

Cache dapat menunjukkan data lama. Setiap keputusan nilai harus membaca PostgreSQL di dalam transaksi.

## Revisit condition

Jumlah koneksi semua pool mendekati 30, beban baca memerlukan replika, atau salah satu tanda di [CR-015](../15-change-requests/CR-015-tanpa-bullmq-dan-redis.md) muncul.
