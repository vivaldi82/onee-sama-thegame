| Field | Nilai |
|---|---|
| Document ID | OS-DB-004 |
| Title | Schema Gap Analysis |
| Version | 0.9.5 |
| Status | Review |
| Owner | Vivaldi (Architect) |
| Created | 2026-12-31 |
| Last Updated | 2027-01-01 |
| Approved By | — |
| Related ADR | ADR-001, ADR-002, ADR-003, ADR-010, ADR-011, ADR-012, ADR-016, ADR-017 |
| Related CR | CR-005, CR-007, CR-008, CR-012, CR-013, CR-015, CR-016, CR-017, CR-018, CR-020, CR-021, CR-022, CR-023, CR-024, CR-025 |
| Supersedes | — |

# Schema Gap Analysis

[Domain](OS-DOM-001_Domain-Model.md) · [ERD](OS-ERD-001_Entity-Relationship-Diagram.md) · [Tabel](OS-DB-001_Database-Specification.md) · [Transaksi](OS-DB-002_Concurrency-Transaction-Design.md) · [Migrasi](OS-DB-003_Migration-Strategy.md) · [Cakupan](OS-DB-004_Schema-Gap-Analysis.md)

Playbook meminta skema lama dibandingkan dengan kebutuhan. PO menutup OQ-008 pada 2026-12-20: proyek dimulai dari nol dan 15 tabel lama tidak dipakai. Karena itu tidak ada selisih yang perlu diputuskan. Dokumen ini memeriksa cakupan skema baru terhadap SRS 1.12 dan lingkup rilis pertama.

## 1. Kategori

| Kategori playbook | Isi |
|---|---|
| (a) Dibutuhkan rilis pertama | Semua tabel di OS-DB-001 |
| (b) Disiapkan untuk nanti | Tidak ada |
| (c) dan (d) Dari skema lama | Tidak ada, karena skema lama tidak dipakai |

## 2. Yang sengaja tidak dibuat

| Fitur | Tambahan saat fiturnya dikerjakan | Mengubah tabel sekarang? |
|---|---|---|
| Perbaikan alat | Hitungan perbaikan pada `unit` | Menambah kolom |
| Penggabungan mutu | Alasan baru di `item_move` | Tidak |
| Lelang | Tabel lelang dan tawaran, jenis ledger baru | Menambah kode |
| Jual langsung dan hadiah ulang tahun | Tabel pengajuan dua pihak, tanggal lahir | Menambah kode |
| Pernikahan, rumah dan pencurian | Tabel sendiri | Tidak |
| Temuan, boss, party dan event | Tabel sendiri | Tidak |
| Mahakarya dan tingkat keahlian di atas Intermediate | Kode lisensi, tingkat lanjutan 2 dan 3 sudah muat pada `tier` | Melonggarkan CHECK |
| Quest mingguan | Tabel serupa `daily_quest` | Tidak |
| Peran moderator dan pengelola event | Kode peran pada `staff` | Melonggarkan CHECK |
| Bonus server milik PO | Data server sudah tercatat pada setiap aksi Discord | Tidak |
| Gambling | Menunggu OQ-003 | Belum dinilai |

Penambahan ini tidak mengubah kunci utama yang ada. Setiap fitur tetap memerlukan rancangan dan CR sendiri.

Batas `tier` 0 sampai 3 mengikuti aturan GDD tentang tiga tingkat lanjutan. Rilis pertama hanya memakai tingkat 1, dan `game-core` yang menolaknya.

## 3. Cakupan kebutuhan

SRS 1.12 memuat 114 FR dan SEC untuk rilis pertama. Sebanyak 104 memakai tabel dan sepuluh tidak memerlukannya.

Dibuat oleh `node drafts/uji-data/buat-spesifikasi.mjs --tulis`. Skrip berhenti bila tabel merujuk kebutuhan yang tidak ada, merujuk kebutuhan setelah rilis pertama, atau bila ada kebutuhan rilis pertama tanpa tabel dan tanpa alasan.

<!-- CAKUPAN -->
| Kebutuhan | Tabel atau alasan |
|---|---|
| FR-001 | `server`, `player`, `player_identity` |
| FR-002 | `player` |
| FR-003 | `offer` |
| FR-004 | `offer`, `receipt` |
| FR-005 | `ledger_kind`, `ledger` |
| FR-006 | `correction`, `draft` |
| FR-007 | `stack`, `story` |
| FR-008 | `unit` |
| FR-009 | `buy_request`, `site_session` |
| FR-010 | `player_identity` |
| FR-011 | `player` |
| FR-012 | `player`, `player_profession` |
| FR-013 | `server`, `player_right` |
| FR-016 | `player_right` |
| FR-017 | `ledger` |
| FR-018 | `ledger`, `item_move`, `trade` |
| FR-019 | `player` |
| FR-020 | `ledger`, `offer`, `trade`, `buy_request` |
| FR-021 | `ledger_kind`, `ledger`, `onee_quest` |
| FR-022 | Aturan tampilan. Kosmetik tidak dibaca saat menghitung hasil |
| FR-023 | `stack`, `unit`, `item_move` |
| FR-024 | `lot`, `stack`, `unit` |
| FR-025 | `stack` |
| FR-026 | `unit`, `item_move`, `draft` |
| FR-027 | `lot` |
| FR-028 | `lot` |
| FR-030 | `item_kind`, `unit`, `serial_counter` |
| FR-032 | `lot`, `unit` |
| FR-034 | `player`, `workshop_group`, `unit` |
| FR-035 | `unit` |
| FR-036 | `unit`, `item_move` |
| FR-040 | `player` |
| FR-041 | `player`, `player_right`, `day_player` |
| FR-042 | Diperiksa dari riwayat produksi dan stok, tanpa data baru |
| FR-043 | `player_profession` |
| FR-044 | `ledger`, `day_player` |
| FR-045 | `story_order`, `story` |
| FR-046 | `story` |
| FR-047 | `item_kind` |
| FR-048 | `stack` |
| FR-049 | `item_move` |
| FR-051 | `item_kind`, `receipt` |
| FR-052 | Aturan level dan stok |
| FR-053 | `item_kind` |
| FR-054 | `workshop_group` |
| FR-055 | `workshop_group` |
| FR-056 | `lot` |
| FR-057 | `workshop_group` |
| FR-058 | `player`, `day_energy` |
| FR-059 | `player`, `pause` |
| FR-060 | `player`, `receipt` |
| FR-061 | Aturan aksi tanpa energi |
| FR-062 | Diselesaikan kunci baris player |
| FR-068 | `player_profession` |
| FR-069 | `player` |
| FR-070 | `player_profession`, `player_right` |
| FR-071 | `player_profession` |
| FR-072 | Kurva berada di konfigurasi |
| FR-073 | Batas berada di konfigurasi |
| FR-074 | `player`, `activity`, `onee_quest_player` |
| FR-075 | `unit` |
| FR-077 | `lot`, `unit`, `offer` |
| FR-078 | `offer`, `receipt`, `draft` |
| FR-079 | `item_kind`, `player` |
| FR-082 | `buy_request` |
| FR-083 | `item_move`, `trade`, `buy_request` |
| FR-084 | `player_identity`, `outbox` |
| FR-085 | `trade` |
| FR-086 | `week`, `onee_quest` |
| FR-087 | `unit`, `item_move`, `onee_quest`, `onee_quest_player`, `week_reward` |
| FR-102 | `player_right` |
| FR-103 | `daily_quest` |
| FR-104 | `daily_quest` |
| FR-106 | `player_right` |
| FR-107 | `player_right` |
| FR-108 | `player_right` |
| FR-109 | `player`, `player_right` |
| FR-115 | `case_file`, `sanction` |
| FR-116 | `case_file`, `sanction` |
| FR-117 | `offer`, `buy_request`, `sanction` |
| FR-118 | `case_file` |
| FR-119 | `staff` |
| FR-120 | `item_move`, `correction`, `draft` |
| FR-123 | `player_right`, `case_file`, `correction` |
| FR-143 | `ledger_kind`, `lot`, `ledger`, `item_move`, `trade`, `day_money`, `day_player`, `day_price`, `day_energy`, `day_close` |
| FR-144 | `economy_version` |
| FR-145 | `ledger`, `correction` |
| FR-146 | `item_move`, `correction` |
| FR-147 | `staff`, `owner_session` |
| FR-148 | `activity` |
| FR-149 | `activity`, `command_total` |
| FR-150 | `switch`, `pause` |
| FR-151 | `player_identity` |
| FR-152 | `sanction` |
| FR-153 | `switch`, `pause` |
| FR-154 | `server` |
| FR-155 | `week`, `onee_quest` |
| FR-156 | `stack`, `unit` |
| FR-157 | `player_identity` |
| FR-158 | `case_file`, `sanction` |
| FR-159 | `player_right`, `errand`, `collectible`, `unit`, `item_move` |
| FR-160 | `ledger_kind`, `player`, `player_right`, `collectible`, `ledger` |
| FR-161 | `activity`, `trade`, `case_file`, `suspicion`, `sanction` |
| SEC-001 | `staff` |
| SEC-002 | `site_session` |
| SEC-003 | Aturan izin di game-core. Hak peran basis data ada di OS-DB-001 §7 |
| SEC-004 | `draft` |
| SEC-005 | `activity`, `history_pack`, `command_total`, `site_session` |
| SEC-006 | `economy_version`, `ledger_kind`, `activity`, `ledger`, `item_move`, `trade`, `receipt` |
| SEC-007 | `ledger`, `outbox` |
| SEC-008 | Diselesaikan urutan kunci OS-DB-002 |
| SEC-009 | `rate_limit` |
| SEC-010 | Penempatan jaringan menurut ADR-016 |
| SEC-011 | `owner_session`, `owner_pin` |

<!-- /CAKUPAN -->
Tabel `story_order` mengikuti CR-018 yang sudah disetujui. Cerita yang ditarik dilewati saat dibaca dari `remaining`. Cerita baru ikut pada pengacakan berikutnya. Kedua hal itu dikerjakan aplikasi dan belum diuji di purwarupa.

Kebutuhan data CR-020 diperiksa di OS-DB-001 §2.
