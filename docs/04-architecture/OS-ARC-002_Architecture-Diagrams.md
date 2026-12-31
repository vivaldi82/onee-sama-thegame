| Field | Nilai |
|---|---|
| Document ID | OS-ARC-002 |
| Title | Architecture Diagrams |
| Version | 0.9 |
| Status | Review |
| Owner | Vivaldi (Architect) |
| Created | 2026-12-31 |
| Last Updated | 2026-12-31 |
| Approved By | menunggu PO di Gate 4 |
| Related ADR | ADR-003, ADR-005, ADR-010, ADR-012, ADR-013, ADR-014, ADR-015, ADR-016 |
| Related CR | CR-016 (Proposed) |
| Supersedes | — |

# Architecture Diagrams

Tanggung jawab setiap kotak ada di [OS-ARC-001 §4](OS-ARC-001_Architecture-Document.md#4-komponen).

## 1. Konteks

```mermaid
flowchart LR
  pemain[Pemain]
  staf[Owner]
  onee[Onee-sama: bot, situs dan layanan admin]
  discord[Discord: Gateway, API, OAuth2]
  tunnel[Tailscale Funnel, selama lokal]
  awas[Pengawas luar]
  cadangan[Salinan cadangan di luar laptop]
  aws[AWS EC2 ARM, tahap berikutnya]

  pemain -->|command dan tombol| discord
  discord <-->|interaksi, balasan, login| onee
  pemain -->|membuka situs| tunnel
  staf -->|aplikasi Windows, tanpa internet publik| onee
  tunnel --> onee
  onee -->|sinyal sehat| awas
  awas -->|kabar gangguan| staf
  onee -->|cadangan| cadangan
  onee -.->|pindah tanpa ubah kode| aws
```

## 2. Komponen

```mermaid
flowchart TB
  subgraph apps[Aplikasi]
    bot[apps/bot: adapter Discord]
    kerja[apps/bot: pekerja]
    web[apps/web: halaman pemain]
    panel[apps/admin: layanan admin]
    exe[Aplikasi Owner, Tauri]
  end
  core[packages/game-core]
  plat[packages/platform]
  db[packages/db]
  pg[(PostgreSQL 16)]
  redis[(Redis 7)]

  bot --> core
  kerja --> core
  web --> core
  exe --> panel
  panel --> core
  bot --> plat
  kerja --> plat
  web --> plat
  panel --> plat
  core --> plat
  core --> db
  plat --> db
  db --> pg
  plat --> redis
```

Panah menunjukkan arah panggilan. Tidak ada panah dari `game-core` ke aplikasi atau Discord.

## 3. Membeli satu paket

```mermaid
sequenceDiagram
  actor P as Pembeli
  participant A as Bot atau situs
  participant R as Redis
  participant C as game-core
  participant D as PostgreSQL
  participant K as Pekerja
  P->>A: Tekan Konfirmasi beli
  A-->>P: Sedang diproses
  A->>R: Periksa batas permintaan
  A->>C: Beli dengan ID percobaan dan ID pengajuan
  C->>D: Mulai transaksi, ambil gerbang, simpan ID percobaan
  C->>D: Kunci pembeli dan penjual, lalu penawaran dan barang
  C->>D: Periksa ulang harga, saldo, tenggat dan status akun
  alt Sah
    C->>D: Ubah uang dan barang, tulis ledger, audit dan outbox
    D-->>C: Transaksi tuntas
    C-->>A: Hasil pembelian
    A-->>P: Pembelian berhasil
    K->>D: Ambil outbox
    K-->>K: Kirim kabar kepada penjual
  else Pengajuan sudah selesai
    C->>D: Baca hasil pertama
    C-->>A: Hasil yang sama
    A-->>P: Pembelian sudah berhasil
  else Tidak sah
    C->>D: Batalkan perubahan nilai, simpan percobaan dan alasannya
    C-->>A: Kode penolakan
    A-->>P: Alasan penolakan
  end
```

## 4. Penempatan

```mermaid
flowchart TB
  net[Internet]
  subgraph laptop[Laptop PO, Windows]
    fun[Tailscale Funnel]
    exe[Aplikasi Owner]
    subgraph compose[WSL2, Docker Compose]
      web[web]
      adm[admin, hanya 127.0.0.1]
      bot[bot dan pekerja]
      pg[(postgres, volume Docker)]
      redis[(redis, volume Docker)]
    end
    cad[Cadangan di cakram lain]
  end
  discord[Discord]
  awas[Pengawas luar]
  luar[Salinan di luar laptop]

  net --> fun --> web
  exe --> adm
  bot -->|koneksi keluar| discord
  web --> pg
  adm --> pg
  bot --> pg
  web --> redis
  adm --> redis
  bot --> redis
  bot --> awas
  web --> awas
  pg --> cad --> luar
```

Di AWS, EC2 ARM menggantikan laptop. Isi kotak Compose tetap sama. Aplikasi Owner tetap di laptop dan mencapai `admin` lewat jaringan pribadi Tailscale. HTTPS untuk situs dipilih di Phase 16.
