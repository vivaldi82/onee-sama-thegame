| Field | Nilai |
|---|---|
| Document ID | OS-DB-003 |
| Title | Migration Strategy |
| Version | 0.9 |
| Status | Review |
| Owner | Vivaldi (Architect) |
| Created | 2026-12-31 |
| Last Updated | 2026-12-31 |
| Approved By | — |
| Related ADR | ADR-001, ADR-002, ADR-003, ADR-010, ADR-011, ADR-012, ADR-016 |
| Related CR | CR-005, CR-007, CR-008, CR-012, CR-013, CR-015, CR-016, CR-017, CR-018 |
| Supersedes | — |

# Migration Strategy

[Domain](OS-DOM-001_Domain-Model.md) · [ERD](OS-ERD-001_Entity-Relationship-Diagram.md) · [Tabel](OS-DB-001_Database-Specification.md) · [Transaksi](OS-DB-002_Concurrency-Transaction-Design.md) · [Migrasi](OS-DB-003_Migration-Strategy.md) · [Cakupan](OS-DB-004_Schema-Gap-Analysis.md)

Cara mengubah skema tanpa kehilangan data pemain.

## 1. Aturan

1. Skema hanya berubah lewat migrasi SQL bernomor di `packages/db/migrations/`, misalnya `0007_offer_note.sql`. Nomornya berurutan dan tidak dipakai ulang.
2. Migrasi yang sudah diterapkan di lingkungan mana pun selain mesin penulisnya tidak pernah diedit atau dihapus. Kesalahannya diperbaiki dengan migrasi baru.
3. Drizzle membuat rancangan SQL dari skema kode. Penulis memeriksa dan melengkapinya, karena hak akses, fungsi, kolom hasil hitungan dan sebagian indeks ditulis tangan.
4. Setiap migrasi menyebut CR atau FR yang mendasarinya di baris pertama.
5. Setelah Gate 6, perubahan skema memerlukan CR (RULEBOOK §6).
6. Migrasi pertama dibuat di Phase 12 atau 13 dari `skema.sql`. Tidak ada migrasi dari skema lama (OQ-008).

## 2. Menjalankan

1. Buat cadangan dan pastikan cadangan itu dapat dibuka.
2. Aktifkan maintenance. Tunggu aksi yang berjalan selesai.
3. Jalankan perintah migrasi dengan pemilik skema, bukan peran aplikasi. Perintah mengambil kunci advisory supaya dua migrasi tidak berjalan bersamaan.
4. Perintah mencocokkan sidik setiap migrasi lama. Bila berbeda, perintah berhenti sebelum mengubah apa pun.
5. Setiap migrasi berjalan dalam satu transaksi dengan `lock_timeout` 5 detik.
6. Jalankan pencocokan OS-DB-002 §7. Nyalakan aplikasi setelah semuanya cocok.

Aplikasi memeriksa nomor migrasi terakhir saat mulai dan menolak berjalan bila berbeda dari yang diharapkannya.

Pada tahap lokal, penghentian singkat dapat diterima. `CREATE INDEX CONCURRENTLY` baru dipakai bila pembuatan indeks menahan permainan lebih dari satu menit. Migrasi seperti itu berjalan tanpa transaksi dan berdiri sendiri.

## 3. Mengisi data lama

Contoh: kolom baru yang wajib berisi nilai.

1. Migrasi A menambahkan kolom yang boleh kosong. Kode baru menulis kolom itu.
2. Skrip pengisian memproses 1.000 baris per transaksi menurut ID dan menyimpan ID terakhir. Skrip dapat dihentikan lalu dilanjutkan.
3. Pemeriksa menghitung baris kosong dan mencocokkan jumlah nilai sebelum dan sesudah.
4. Migrasi B memasang CHECK dengan `NOT VALID`, memvalidasinya, lalu menjadikan kolom wajib.
5. Kolom lama dihapus pada rilis berikutnya, setelah tidak ada kode yang membacanya.

Pengisian yang mengubah uang atau barang tidak memakai cara ini. Perubahan itu adalah koreksi, sehingga tercatat di `ledger` atau `item_move`.

`ledger`, `item_move` dan `activity` tidak pernah diisi ulang. Kolom baru pada tabel itu boleh kosong untuk baris lama, dan paket di `history_pack` mendapat nomor `codec` baru.

## 4. Kembali ke keadaan sebelumnya

- Migrasi yang gagal batal sendiri karena berada dalam satu transaksi.
- Migrasi yang sudah selesai diperbaiki dengan migrasi baru. Skrip "turun" tidak dibuat, karena skrip itu jarang diuji dan dapat menghapus data baru.
- Cadangan hanya dipulihkan bila data rusak dan belum ada pemain yang bermain sejak migrasi. Bila sudah ada, PO memutuskan karena permainan setelah cadangan akan hilang.

## 5. Data awal

`item_kind`, `ledger_kind` dan baris awal `switch` serta `heartbeat` diisi lewat migrasi. Versi ekonomi ditambahkan saat konfigurasi baru dirilis. Data uji berada di `scripts/seed/`, dan perintahnya menolak basis data produksi.

## 6. Pemeriksaan sebelum digabung

- Semua migrasi dijalankan dari basis data kosong. Hasilnya harus sama dengan skema kode.
- Migrasi baru dijalankan pada salinan data uji yang berisi, lalu pencocokan OS-DB-002 §7 diulang.
- Migrasi yang menghapus kolom atau tabel memerlukan persetujuan PO tersendiri.
