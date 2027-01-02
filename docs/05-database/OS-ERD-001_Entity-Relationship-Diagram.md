| Field | Nilai |
|---|---|
| Document ID | OS-ERD-001 |
| Title | Entity Relationship Diagram |
| Version | 0.9.5 |
| Status | Review |
| Owner | Vivaldi (Architect) |
| Created | 2026-12-31 |
| Last Updated | 2027-01-02 |
| Approved By | — |
| Related ADR | ADR-001, ADR-002, ADR-003, ADR-010, ADR-011, ADR-012, ADR-016, ADR-017 |
| Related CR | CR-005, CR-007, CR-008, CR-012, CR-013, CR-015, CR-016, CR-017, CR-018, CR-021, CR-022, CR-023, CR-024, CR-025 |
| Supersedes | — |

# Entity Relationship Diagram

[Domain](OS-DOM-001_Domain-Model.md) · [ERD](OS-ERD-001_Entity-Relationship-Diagram.md) · [Tabel](OS-DB-001_Database-Specification.md) · [Transaksi](OS-DB-002_Concurrency-Transaction-Design.md) · [Migrasi](OS-DB-003_Migration-Strategy.md) · [Cakupan](OS-DB-004_Schema-Gap-Analysis.md)

Diagram hanya memuat kunci dan kolom yang menjelaskan hubungan. Isi lengkap ada di OS-DB-001. Garis putus-putus berarti nomor aksi disimpan tanpa kunci asing, karena catatan aksinya dapat dipindahkan ke riwayat padat.

## 1. Akun dan barang

```mermaid
erDiagram
  player ||--|| player_identity : "dikenali lewat"
  player ||--o{ player_profession : "berkembang di"
  player ||--o{ player_right : "memakai hak"
  player ||--o{ daily_quest : "mengerjakan"
  player ||--o{ workshop_group : "menghitung"
  player ||--o{ story_order : "mengurutkan cerita"
  player ||--o{ story : "menemui"
  player ||--o{ lot : "membuat"
  player ||--o{ stack : "memegang"
  player ||--o{ unit : "memiliki"
  item_kind ||--o{ lot : "jenis"
  item_kind ||--o{ unit : "jenis"
  item_kind ||--o| serial_counter : "nomor berikutnya"
  item_kind ||--o{ workshop_group : "kelompok"
  lot ||--o{ stack : "asal"
  player {
    integer id PK
    bigint coins
    bigint held
    smallint profession
  }
  player_identity {
    integer player_id PK
    bigint discord_id UK
    text name
  }
  lot {
    bigint id PK
    integer maker_id FK
    timestamptz made_at
    integer qty
  }
  stack {
    bigint id PK
    bigint lot_id FK
    integer owner_id FK
    integer qty
    bigint offer_id FK
  }
  unit {
    bigint id PK
    integer owner_id FK
    integer maker_id FK
    integer serial
    integer durability
  }
```

## 2. Perdagangan dan quest

```mermaid
erDiagram
  player ||--o{ offer : "menjual"
  offer |o--o{ stack : "menyisihkan"
  offer |o--o{ unit : "menyisihkan"
  player ||--o{ buy_request : "meminta"
  player ||--o{ trade : "menjual atau membeli"
  offer |o..o| trade : "nomor aksi"
  buy_request |o..o| trade : "nomor aksi"
  week ||--o{ onee_quest : "menanggung anggaran"
  item_kind ||--o{ week_reward : "terbit sebagai hadiah"
  onee_quest ||--o{ onee_quest_player : "diikuti"
  player ||--o{ onee_quest_player : "mengikuti"
  onee_quest |o--o{ player : "dipilih"
  player ||--o{ errand : "menerima titipan"
  player ||--o{ collectible : "memiliki"
  economy_version ||--o{ week : "acuan"
  offer {
    bigint id PK
    integer seller_id FK
    bigint price
    timestamptz due_at
    smallint state
  }
  trade {
    bigint action_id PK
    integer seller_id FK
    integer buyer_id FK
    bigint gross
    bigint fee
  }
  week {
    date start PK
    bigint quest_budget
  }
```

## 3. Riwayat

```mermaid
erDiagram
  activity ||..o{ ledger : "nomor aksi"
  activity ||..o{ item_move : "nomor aksi"
  activity ||..o| receipt : "kunci percobaan"
  activity ||..o| trade : "nomor aksi"
  activity ||..o{ outbox : "nomor aksi"
  ledger_kind ||--o{ ledger : "jenis"
  player ||--o{ ledger : "saldo"
  lot ||..o{ item_move : "asal"
  unit ||..o{ item_move : "unit"
  player ||--o{ command_total : "pemakaian lama"
  player ||--o{ draft : "mengajukan"
  activity {
    bigint id PK
    timestamptz received_at
    integer player_id
    smallint server_id
    smallint result
  }
  ledger {
    bigint action_id PK
    smallint line PK
    bigint coins_delta
    bigint coins_after
  }
  item_move {
    bigint action_id PK
    smallint line PK
    integer from_id
    integer to_id
    integer qty
  }
```

`history_pack` berdiri sendiri. Isinya catatan lama dari `activity`, `ledger` dan `item_move`.

## 4. Moderasi dan operasi

```mermaid
erDiagram
  player ||--o{ case_file : "bersangkutan"
  case_file ||--o| suspicion : "bukti dugaan"
  case_file |o--o{ sanction : "dasar"
  sanction |o--o{ case_file : "dibanding"
  player ||--o{ sanction : "dikenai"
  case_file ||--o{ correction : "membuktikan"
  correction |o--o{ correction : "menyesuaikan"
  player ||--o{ correction : "menerima"
  player ||--o{ staff : "diangkat"
  staff ||--o{ owner_session : "masuk"
  staff ||--o| owner_pin : "PIN"
  player ||--o{ site_session : "masuk"
  player ||--o{ rate_limit : "dibatasi"
  switch ||--o{ pause : "berhenti"
```

`server`, `heartbeat` dan tabel `day_*` tidak memiliki hubungan yang memengaruhi aksi pemain.
