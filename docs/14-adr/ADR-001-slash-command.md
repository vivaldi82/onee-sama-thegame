| Field | Nilai |
|---|---|
| Document ID | OS-ADR-001 |
| Title | Pemain memakai slash command, bot tidak membaca isi pesan |
| Status | Accepted (retroaktif) |
| Date | 2026-12-31 |
| Owner | Vivaldi (Architect) |
| Approved By | Vivaldi (Product Owner), Gate 4, 2026-12-31 |
| Related | GAME-001, GAME-902, SRS §8, ADR-009 |

# ADR-001: Pemain memakai slash command, bot tidak membaca isi pesan

## Context

Seluruh interaksi pemain di Discord perlu pintu masuk yang tetap. Isi pesan termasuk izin khusus yang ditinjau Discord setelah bot melewati 10.000 pengguna (SRS §8), dan GAME-902 melarang penyimpanan isi obrolan.

## Options considered

1. Slash command dan komponen pesan. Ada pilihan otomatis dan pemeriksaan jenis masukan dari Discord. Jumlah command dan opsinya terbatas.
2. Command teks berawalan. Bebas bentuknya, tetapi bot harus membaca isi pesan.
3. Keduanya. Setiap aksi memiliki dua pintu yang harus diuji.

## Decision

Pemain memakai slash command, tombol, menu dan formulir Discord. Bot tidak meminta izin membaca isi pesan.

## Reasoning

Pilihan ini memenuhi larangan GAME-902 tanpa pengamanan tambahan dan memberi ID unik pada setiap interaksi untuk ADR-010. Interaksi diterima lewat koneksi Gateway keluar, sehingga laptop tidak perlu alamat masuk untuk bot.

## Consequences

Positif: masukan sudah terstruktur, dan izin bot kecil.

Negatif: respons pertama harus tiba dalam 3 detik. Batas 100 command global memaksa pengelompokan di Phase 10.

## Risks

Command global yang salah terdaftar terlihat oleh semua server. Pendaftaran global baru boleh setelah Phase 10.

## Revisit condition

Discord mengubah batas interaksi sehingga aksi yang sudah disetujui tidak dapat ditampilkan.
