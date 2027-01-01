| Field | Nilai |
|---|---|
| Document ID | OS-DOM-001 |
| Title | Domain Model |
| Version | 0.9.3 |
| Status | Review |
| Owner | Vivaldi (Architect) |
| Created | 2026-12-31 |
| Last Updated | 2027-01-01 |
| Approved By | — |
| Related ADR | ADR-001, ADR-002, ADR-003, ADR-010, ADR-011, ADR-012, ADR-016, ADR-017 |
| Related CR | CR-005, CR-007, CR-008, CR-012, CR-013, CR-015, CR-016, CR-017, CR-018, CR-021, CR-022, CR-023, CR-024 |
| Supersedes | — |

# Domain Model

[Domain](OS-DOM-001_Domain-Model.md) · [ERD](OS-ERD-001_Entity-Relationship-Diagram.md) · [Tabel](OS-DB-001_Database-Specification.md) · [Transaksi](OS-DB-002_Concurrency-Transaction-Design.md) · [Migrasi](OS-DB-003_Migration-Strategy.md) · [Cakupan](OS-DB-004_Schema-Gap-Analysis.md)

Dokumen ini menjelaskan data permainan dengan bahasa permainan. Lingkupnya rilis pertama menurut OS-MVP-001 1.1.

## 1. Konsep dan tabelnya

| Konsep | Arti | Tabel |
|---|---|---|
| Akun | Satu pemain di semua server, dengan saldo, energi, jeda dan profesi aktif | `player` |
| Identitas | ID Discord, nama, bahasa dan pemberitahuan. Dapat dihapus tanpa menyentuh akun | `player_identity` |
| Kemajuan profesi | EXP dan lisensi pada satu profesi | `player_profession` |
| Hak sekali seumur akun | Langkah pemula, hadiah tujuh hari, bonus awal, ujian, pencapaian, gelar dan kosmetik | `player_right` |
| Quest harian | Target satu hari dan haknya yang tidak hangus | `daily_quest` |
| Bengkel | Tingkat bengkel pribadi beserta hitungan tiap kelompok hasil | `player.workshop_level`, `workshop_group` |
| Jenis barang | Bahan, barang habis pakai, perlengkapan, struktur dan barang tambahan Builder | `item_kind` |
| Asal | Satu hasil penerbitan: siapa pembuatnya, profesinya, tahapnya dan kapan | `lot` |
| Tumpukan | Bagian suatu asal yang dipegang satu akun | `stack` |
| Unit | Satu perlengkapan, struktur atau barang tambahan Builder | `unit`, `serial_counter` |
| Aksi | Satu percobaan, berhasil atau ditolak. Nomornya menjadi nomor transaksi bersama | `activity`, `receipt`, `draft` |
| Catatan uang | Satu perubahan saldo atau sisihan | `ledger`, `ledger_kind` |
| Catatan barang | Satu perubahan kepemilikan, jumlah, ikatan atau daya tahan | `item_move` |
| Riwayat padat | Catatan lama dalam bentuk terkompresi | `history_pack`, `command_total` |
| Penawaran | Satu paket dengan satu harga | `offer` |
| Permintaan pemain | Barang yang dicari beserta bayaran yang disisihkan | `buy_request` |
| Jual beli selesai | Penjual, pembeli, harga dan potongan | `trade` |
| Permintaan Onee-sama | Target, hadiah, kuota dan kemajuan tiap pemain | `onee_quest`, `onee_quest_player`, `week_reward` |
| Titipan | Permintaan harian Onee-sama kepada satu akun | `errand` |
| Koleksi | Benda koleksi dan tingkatnya | `collectible` |
| Pekan | Anggaran permintaan Onee-sama untuk satu pekan | `week` |
| Cerita | Cerita yang muncul serta urutan acak milik pemain | `story`, `story_order` |
| Kasus | Keluhan, banding atau dugaan | `case_file` |
| Bukti dugaan akun ganda | Satu penerima beserta pemasoknya, golongan dan hitungan saat diperiksa | `suspicion` |
| Sanksi | Pembekuan, penangguhan atau blokir permanen | `sanction` |
| Koreksi | Selisih terbukti dan pemulihannya | `correction` |
| Operasi | Server, maintenance, jeda, sinyal, pesan keluar, batas permintaan, staf dan sesi | `server`, `switch`, `pause`, `heartbeat`, `outbox`, `rate_limit`, `staff`, `site_session`, `owner_session`, `owner_pin`, `economy_version` |
| Ringkasan | Angka dashboard untuk hari yang sudah lewat | `day_money`, `day_player`, `day_price`, `day_energy`, `day_close` |

## 2. Hal yang selalu benar

1. Uang hanya berada di dua tempat: saldo bebas dan sisihan. Jumlah keduanya pada semua akun adalah uang beredar. Pembekuan akun tidak memindahkan uang.
2. Setiap perubahan uang punya baris `ledger`. Setiap perubahan barang punya baris `item_move`. Keduanya tersimpan bersama perubahan itu atau tidak sama sekali.
3. Asal tidak pernah berubah. Memecah, menggabungkan, menjual dan menjual ulang hanya mengubah pemegang bagiannya.
4. Barang yang ditawarkan tetap milik penjual, tetapi tidak dapat dipakai sampai penawaran berakhir.
5. Unit yang habis kehilangan pemiliknya. Nomor seri dan pembuatnya tetap tercatat.
6. Akun tidak bergantung pada server. Server hanya dicatat pada aksi, sehingga bonus server milik PO dapat ditambahkan nanti tanpa mengubah akun.
7. Data turunan seperti level, tingkat keahlian dan urutan pelanggaran dihitung dari data asalnya, tidak disimpan dua kali.
8. Dugaan tidak mengubah akun. Hanya putusan Owner atas kasus yang menghasilkan sanksi, dan satu kasus menghasilkan paling banyak satu pelanggaran bagi tiap akun.

## 3. Asal barang

Pemain melihat satu tumpukan untuk barang dengan jenis, tingkat, pembuat dan ikatan yang sama. Di dalamnya basis data dapat menyimpan beberapa baris, satu untuk setiap asal. Penjualan mengambil asal tertua lebih dahulu.

Contoh: Aki membuat 6 bijih pekan lalu dan 12 bijih pekan ini. Tasnya menampilkan 18 bijih. Aki menjual 12, sehingga 6 bijih lama dan 6 bijih baru berpindah. Pembelinya lalu menjual ulang 8 bijih. Barang buatan pekan ini yang laku tetap 6 dari 12, karena setiap bagian hanya dihitung pada penyerahan pertama. [Skrip uji](../../drafts/uji-data/coba.mjs) memeriksa contoh ini.

Mengambil asal tertua adalah pilihan rancangan. Pemain tidak melihat perbedaannya karena semua barang dalam tumpukan itu setara.

## 4. Tidak dimodelkan sekarang

Perbaikan alat, penggabungan mutu, lelang, jual langsung, pernikahan, rumah, pencurian, temuan, boss, Mahakarya, event, party dan gambling tidak mendapat tabel. Rinciannya ada di [OS-DB-004](OS-DB-004_Schema-Gap-Analysis.md).
