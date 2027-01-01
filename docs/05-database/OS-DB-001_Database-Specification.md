| Field | Nilai |
|---|---|
| Document ID | OS-DB-001 |
| Title | Database Specification |
| Version | 0.9.7 |
| Status | Review |
| Owner | Vivaldi (Architect) |
| Created | 2026-12-31 |
| Last Updated | 2027-01-01 |
| Approved By | — |
| Related ADR | ADR-001, ADR-002, ADR-003, ADR-010, ADR-011, ADR-012, ADR-016, ADR-017 |
| Related CR | CR-005, CR-007, CR-008, CR-012, CR-013, CR-015, CR-016, CR-017, CR-018, CR-020, CR-021, CR-022, CR-023, CR-024, CR-025 |
| Supersedes | — |

# Database Specification

[Domain](OS-DOM-001_Domain-Model.md) · [ERD](OS-ERD-001_Entity-Relationship-Diagram.md) · [Tabel](OS-DB-001_Database-Specification.md) · [Transaksi](OS-DB-002_Concurrency-Transaction-Design.md) · [Migrasi](OS-DB-003_Migration-Strategy.md) · [Cakupan](OS-DB-004_Schema-Gap-Analysis.md)

Acuan bentuk data untuk PostgreSQL 16. DDL lengkapnya ada di [`skema.sql`](../../drafts/uji-data/skema.sql). Berkas itu spesifikasi, bukan migrasi. Bagian 5 dibuat dari berkas yang sama, sehingga isinya tidak dapat berbeda.

## 1. Aturan umum

| Hal | Ketetapan |
|---|---|
| Kunci utama | ID buatan. ID Discord hanya kolom unik di `player_identity` dan `server` |
| Uang | `bigint` dalam satuan terkecil Rosa Coins, tanpa pecahan. Saldo dan sisihan memiliki CHECK tidak negatif, juga pada saldo setelah setiap baris ledger |
| Waktu | `timestamptz` dari PostgreSQL. Hari dan pekan disimpan sebagai `date` menurut WIB. Pekan dimulai Senin |
| Kode | `smallint`. Artinya tertulis pada kolomnya. Kode baru ditambahkan lewat migrasi dan tidak dipakai ulang |
| Angka ekonomi | Tidak ada di skema. Nilainya berada di konfigurasi, dan `economy_version` mencatat versi yang dipakai tiap aksi |
| Kolom waktu ubah | Tabel yang dapat berubah menyimpan waktu dibuat dan diubah bila riwayatnya tidak tercatat di tempat lain. `stack`, `unit`, `offer`, `buy_request`, `player_right` dan kemajuan pemain memakai nomor aksi atau riwayat sebagai gantinya, supaya baris yang sering ditulis tetap kecil |
| Penghapusan | Tidak ada kolom "terhapus" umum. Hanya tumpukan yang habis, pengajuan lama, tanda terima lama dan pesan lama yang dihapus. Barang, akun, sanksi dan penawaran berakhir lewat statusnya |
| Batas simpan barang | Tidak ada (OQ-041) |
| Urutan kolom | Kolom besar lebih dahulu supaya PostgreSQL tidak menyisipkan ruang kosong |

## 2. Keputusan rancangan

1. **Saldo ada di baris akun.** Satu kunci melindungi saldo, energi, jeda dan hitungan kerja. Aksi hanya memperbarui satu baris untuk semuanya.
2. **Nomor transaksi adalah nomor aksi.** Kedua pihak, potongan dan barang memakai nomor yang sama, sehingga tidak perlu tabel transaksi terpisah.
3. **Asal terpisah dari tumpukan.** `lot` menyimpan pembuat dan waktu terbit satu kali. `stack` hanya menyimpan pemegang dan jumlah. Cara ini menjawab kebutuhan TASK-059 tentang asal setelah tumpukan dipecah atau digabung.
4. **Penanda penyerahan pertama.** `sold` pada barang dan `first_sale` pada riwayat membuat setiap unit dihitung sekali sebagai barang laku, meski dijual ulang.
5. **Saldo pada jam tertentu.** Setiap baris ledger menyimpan saldo sesudahnya. Fungsi `balance_at` membaca baris terakhir sebelum jam itu. Bila barisnya sudah dipadatkan, saldo dihitung dari baris berikutnya dikurangi perubahannya. Bila tidak ada baris berikutnya, saldo sekarang dipakai.
6. **Identitas terpisah.** Bila OQ-009a mengizinkan penghapusan, satu baris `player_identity` dikosongkan atau dihapus. Riwayat hanya memuat nomor akun. `case_file.body` perlu diperiksa terpisah karena isinya tulisan pemain.
7. **Riwayat lama dipadatkan.** Baris yang berumur lebih dari 35 hari dipindahkan ke `history_pack`. Angka 35 memberi ruang untuk dua periode 7 hari pada dashboard dan pemeriksaan sengketa terbaru.
8. **Angka command seumur akun tidak ditulis pada setiap aksi.** Jumlahnya dihitung dari baris yang masih ada ditambah `command_total`, yang bertambah saat pemadatan.

### Waktu yang dipakai angka dashboard

- Uang, harga dan barang laku memakai waktu setelah kunci didapat (`at`). Dengan begitu saldo awal ditambah arus selalu sama dengan saldo akhir.
- Pekerjaan, energi dan target harian memakai waktu penerimaan pertama (FR-059).
- TASK-059 mengusulkan waktu penerimaan untuk semua angka. Cara itu dapat menampilkan selisih uang palsu bila sebuah aksi diterima sebelum tengah malam dan selesai sesudahnya. Potongan pasar juga mengikuti waktu selesai (FR-020).
- Aksi menahan kunci paling lama beberapa detik. Ringkasan hari dibuat lima menit setelah hari berganti.

### Kebutuhan data CR-020

OS-ARC-001 §12 menyerahkan bentuk penyimpanan dua angka dashboard ke Phase 6. Tabel yang ada sudah cukup.

| Kebutuhan | Dipenuhi oleh |
|---|---|
| Saldo akun aktif pada jam pembanding | `balance_at` untuk uang bebas ditambah sisihan. Saldo akun yang dibekukan tetap di kolom yang sama |
| Keanggotaan akun aktif pada jam pembanding | Pekerjaan berhasil di `activity` dalam 7 hari permainan sampai jam itu. Ringkasan harian tidak dipakai karena tidak menyimpan jam |
| Waktu produksi dan profesi pembuat setiap unit | `lot` dan `unit`. Keduanya tidak berubah saat tumpukan dipecah, digabung atau berpindah pemilik |
| Penyerahan pertama setiap unit | `item_move.first_sale` beserta waktunya |
| Satu waktu hitung | Semua kueri satu tampilan dashboard berjalan dalam satu transaksi `REPEATABLE READ READ ONLY` |
| Uang dan pemain aktif 120 hari permainan sebelumnya (ECO-211) | `day_close` pada hari pembanding: `active_money` dibagi `active`. Daftar akunnya tidak diperlukan untuk angka ini. Bila perlu diperiksa, keanggotaannya dapat disusun lagi dari `day_player.worked` selama 7 hari sampai hari itu. Saldo akun tidak aktif ialah `money` dikurangi `active_money`, sehingga kedua cara hitung dapat dipakai |

Ringkasan `day_*` tidak pernah dihapus atau dipadatkan. `day_close` hanya memakai satu baris per hari.

Transaksi biasa (`READ COMMITTED`) tidak cukup, karena setiap kueri melihat keadaan yang berbeda. Saat permainan ramai, cara itu menampilkan selisih uang semu pada 71 dari 72 pembacaan, sedangkan satu snapshot selalu cocok ([uji](../../drafts/uji-data/HASIL.md)). Transaksi ini tidak mengunci pemain dan tetap dibatasi 3 detik.

### Titipan, bekal dan koleksi (FR-159 dan FR-160)

- `errand` menyimpan satu titipan per akun dan hari. Kolom `remaining` melanjutkan giliran profesi dari baris sebelumnya, sehingga empat profesi lain masing-masing muncul sekali sebelum berulang. Barang yang diserahkan dibaca dari `item_move` dengan nomor aksi klaim.
- `collectible` menyimpan tingkat tiap benda. Asal setiap kenaikan ada di `activity`: pembelian atau titipan, dengan `ref` nomor benda.
- Jatah harian bekal dan koleksi berada di `player`, seperti jatah Toko. Hiasan profil memakai `player_right` jenis 7.
- Potongan pasar kini persentase tetap, jadi `week` tidak lagi menyimpan jumlah uang dan tarif. Tabel itu hanya memuat anggaran permintaan Onee-sama, dan barisnya dibuat oleh permintaan pertama pekan itu ([ADR-017](../14-adr/ADR-017-anggaran-pekan-saat-dibutuhkan.md)). Tanpa baris, anggaran pekan itu masih penuh.
- Giliran saat pemain absen atau berganti profesi menunggu OQ-167. Purwarupa memakai asumsi: hari absen tidak menghabiskan giliran dan profesi aktif dilewati. Jawaban lain, termasuk saran di register, tidak mengubah kolomnya.
- Nomor benda dan set bulanan berada di konfigurasi, sehingga set baru tidak memerlukan migrasi.

### Data untuk mengenali akun ganda

PO meminta sistem membedakan akun farming dari keluarga atau teman yang bermain bersama (2027-01-01 14:29), lalu menyetujui CR-022. Setelah hari berganti, pekerja membaca 28 hari terakhir dan mencatat akun penerima yang diduga (FR-161).

| Yang perlu dilihat | Sudah tercatat di |
|---|---|
| Siapa membeli dari siapa, harga, jumlah dan waktunya | `trade` |
| Jeda antara penawaran dipasang dan dibeli | `offer.opened_at` dan `trade.at`, disambung lewat `offer.closed_action_id` |
| Jam bermain, urutan aksi, server, serta aksi baca dan penolakan | `activity` |
| Barang yang dibeli dipakai, dijual lagi atau dibiarkan | `item_move`, `stack`, `unit` |
| Kemajuan dan belanja untuk diri sendiri | `ledger`, `daily_quest`, `errand`, `collectible`, `player_right` |
| Umur akun | `player.created_at`. Waktu pembuatan akun Discord terbaca dari `player_identity.discord_id` |

- Semua aksi 35 hari terakhir dapat dikueri langsung. Jendela deteksi 28 hari muat di dalamnya, jadi umur pemadatan tidak boleh diturunkan di bawah itu. Pada data §3, membaca seluruh aksi 28 hari milik 100 akun memakan 65 ms dan seluruh jual belinya 3,5 ms.
- `trade` dan `offer` tidak pernah dipadatkan, sehingga pola jual beli dapat dibaca sejak hari pertama.
- Aksi, uang dan barang yang lebih tua dibuka dari `history_pack` tanpa kehilangan isi. Satu akun untuk satu hari memakan sekitar 8 ms, atau kira-kira 3 detik untuk setahun. Cukup untuk memeriksa satu kasus, tetapi terlalu lambat untuk menyisir semua akun.
- Alamat IP, perangkat, isi obrolan dan siapa yang bersama di voice tidak dicatat. CR-022 menetapkan pemeriksaan hanya memakai data permainan.

Hasil pemeriksaan disimpan sebagai `case_file` jenis 4 dan satu baris `suspicion`:

- Satu akun penerima hanya punya satu kasus terbuka, dijaga indeks `case_suspect`. Pemeriksaan ulang memperbarui bukti kasus itu.
- `evidence` memuat satu isi per akun pemasok: jendela yang diperiksa (`from`, `to`), nilai yang diberikan dan dibalas (`value`, `back`), uang yang dibayar dua arah (`paid`, `paid_back`), harga yang dibayar dan harga sejenis (`actual`, `usual`), jeda pembelian (`wait`, `fast`), jumlah kerja dan produksi (`work`, `jobs`), hari belanja pribadi (`own_days`), aksi per jam (`hours`) dan ciri yang terpenuhi (`signs`).
- Bukti disalin karena riwayat aksinya dipadatkan setelah 35 hari. Daftar transaksi tidak disalin. Daftar itu dibaca dari `trade` menurut pasangan akun dan jendelanya.
- Pemasok yang tidak memiliki ciri janggal tidak masuk kasus, supaya Owner tidak menindaknya karena keliru.
- Kasus yang sudah diputus tetap menyimpan pemasok dan golongannya. Kasus baru dibuat hanya bila ada pemasok yang belum pernah dinilai pada golongan itu. Catatan penutupan sebelumnya dibaca dari kasus lama.
- Ambang tidak disimpan di basis data, log atau repositori. Pekerja membacanya dari konfigurasi layanan (GAME-831).

### Kebutuhan data CR-023 sampai CR-025

| Kebutuhan | Dipenuhi oleh |
|---|---|
| Satu pekerjaan untuk satu permintaan Onee-sama (GAME-553) | `onee_quest_player.progress` bertambah pada satu permintaan. Nomornya disimpan di `activity.ref` pada aksi produksi |
| Pilihan permintaan yang bertahan di situs dan Discord (GAME-553, CR-025) | `player.quest_pick`. Kolom ini ikut terbaca saat akun dikunci untuk bekerja, sehingga tidak menambah kueri. Setiap pilihan tercatat di `activity` |
| Alat yang belum pernah terpakai (GAME-553) | `unit.used`. Riwayat aus tidak cukup karena dipadatkan setelah 35 hari, dan sisa daya tahan tidak cukup bila alat kelak dapat diperbaiki |
| Nilai tengah penjualan terakhir (GAME-554) | `trade` lewat `trade_price`. Jumlah penjual dan pembeli yang berbeda dihitung dari penjualan yang sama |
| Label Toko (GAME-522) | `lot.source` dan `unit.source` dari isi penawaran. Asal tidak berubah saat tumpukan dipecah atau berpindah pemilik |
| Titipan menaikkan benda dari set lama (GAME-709) | `collectible` sudah menyimpan benda dari semua set. Pembagian set ada di konfigurasi. Bila semua set penuh, titipan hanya mengisi `errand.claim_action_id` dan EXP (CR-025) |

## 3. Ukuran

Diukur pada PostgreSQL 16.16 di mesin cloud dengan data buatan: 100 akun, 200 percobaan sehari dan 42 hari ([hasil](../../drafts/uji-data/HASIL.md)). Sebaran aksinya karangan untuk uji ukuran.

| Tabel | Byte per baris | Dengan indeks |
|---|---:|---:|
| `activity` | 70 | 125 |
| `ledger` | 93 | 210 |
| `item_move` | 78 | 132 |
| `trade` | 85 | 170 |
| `lot` | 77 | 133 |
| `stack` | 80 | 193 |

Setelah dipadatkan, seluruh catatan aksi, uang dan barang memakai **8,7 byte per aksi**. Batas NFR-008 adalah 40 byte. Semua catatan dibuka kembali dan cocok.

Perkiraan untuk 100 pemain yang aktif setiap hari: riwayat 35 hari terakhir sekitar 115 MB dan ukurannya tetap. Riwayat padat bertambah 64 MB per tahun, `trade` 25 MB dan `lot` 49 MB. Contoh ini belum memuat situs yang ramai atau alasan penolakan yang panjang. NFR-008 tetap diuji pada program sebenarnya.

### Cara memadatkan

1. Pekerja membaca satu jenis riwayat untuk satu hari dan sepuluh akun, terurut menurut akun dan waktu.
2. Nilai ditulis per kolom sebagai selisih dari nilai sebelumnya, lalu dikompresi dengan Brotli tingkat 6. Cara ini berasal dari [TASK-043](../../drafts/uji-ukuran-log/HASIL.md).
3. Pekerja membuka hasilnya kembali dan membandingkannya dengan baris asal.
4. Fungsi `pack_history` menghapus baris asal dan menyimpan paket dalam satu transaksi. Fungsi membatalkan semuanya bila jumlah barisnya berbeda atau umurnya belum 35 hari.

Pembaca riwayat membuka paket memakai kolom hari dan rentang akun. Nomor `codec` mencatat susunan kolom, sehingga kolom baru tidak merusak paket lama.

## 4. Golongan ledger

Golongan 1 menjadi pembilang ukuran 10% antarpemain (OQ-022). Golongan 1, 2 dan 3 menjadi pembaginya.

### 4.1 Jenis

| Kode | Jenis | Golongan | Perubahan |
|---:|---|---|---|
| 1 | Uang disisihkan untuk permintaan | 0, bukan perpindahan | Saldo turun, sisihan naik sama besar |
| 2 | Sisihan dikembalikan | 0 | Kebalikan kode 1 |
| 3 | Koreksi Owner | 0 | Saldo naik atau turun |
| 10 | Pembayaran penawaran ke penjual | 1, pemain ke pemain | Pembeli turun p − f |
| 11 | Penerimaan penjual | 1 | Penjual naik p − f |
| 12 | Pembayaran permintaan ke pemasok | 1 | Sisihan peminta turun p − f |
| 13 | Penerimaan pemasok | 1 | Pemasok naik p − f |
| 20 | Upah `work` | 2, sistem ke pemain | Naik |
| 21 | Langkah pemula | 2 | Naik |
| 22 | Hadiah tujuh hari | 2 | Naik |
| 23 | Hadiah permintaan Onee-sama | 2 | Naik |
| 30 | Potongan pasar | 3, pemain ke sistem | Pembeli turun f |
| 31 | Potongan permintaan | 3 | Sisihan peminta turun f |
| 32 | Barang Toko | 3 | Turun |
| 33 | Kosmetik | 3 | Turun |
| 34 | Pindah profesi | 3 | Turun |
| 35 | Bekal belajar | 3 | Turun |
| 36 | Benda koleksi | 3 | Turun |
| 37 | Hiasan profil | 3 | Turun |

Harga p dan potongan f juga tersimpan di `trade`. Pembeli membayar p dalam dua baris, sehingga potongan terpisah dari uang yang sampai ke penjual. Layar tetap menampilkan p sebagai harga dan f sebagai potongan penjual.

### 4.2 Menambah sumber atau pengeluaran

Phase 7 belum selesai dan dapat menambah jenis uang. Jenis baru didaftarkan sebagai satu baris `ledger_kind` lewat migrasi, tanpa mengubah tabel `ledger`. Laporan dan pencocokan membaca golongannya, sehingga jenis itu langsung ikut terhitung. [Uji rancangan](../../drafts/uji-data/HASIL.md) menambahkan satu sumber dan satu pengeluaran dengan cara ini.

| Bentuk pengeluaran | Yang ditambahkan |
|---|---|
| Biaya pada aksi, misalnya perawatan atau kerja | Satu jenis golongan 3 |
| Potongan berupa persen atau bertingkat | Tidak ada. `trade.fee` menyimpan hasilnya. Bila satu jual beli punya beberapa potongan, `trade.fee` memuat jumlahnya |
| Biaya berkala untuk semua akun | Satu jenis golongan 3 dan pekerjaan dengan kunci per akun dan periode |
| Batas pendapatan per hari atau pekan | Kolom hitungan pada `player`, seperti `shop_used` |
| Barang atau hak baru yang dijual sistem | Baris `item_kind`, atau kode baru pada `player_right` |

Dua bentuk terakhir dan biaya berkala tetap memerlukan rancangan dan CR sendiri.

### 4.3 Pemeriksaan

Untuk setiap transaksi, jumlah baris golongan 1 harus nol. Pemeriksaan malam memakai aturan ini bersama pencocokan pada OS-DB-002 §7.

## 5. Tabel

"Kosong" menunjukkan apakah kolom boleh NULL. Kunci, aturan antar kolom dan indeks ditulis di bawah tiap tabel.

<!-- TABEL -->

### Acuan

#### economy_version

Versi parameter ekonomi yang berlaku. Angkanya sendiri berada di konfigurasi terpusat menurut Economy Design Document.

Dasar: FR-144, SEC-006, RULEBOOK §5.6

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `id` | smallint | Tidak |  | Nomor versi (kunci utama) |
| `config_hash` | bytea | Tidak |  | Sidik isi konfigurasi, untuk memastikan proses memakai angka yang sama (unik) |
| `active_from` | timestamptz | Tidak | `now()` | Mulai berlaku |

#### item_kind

Daftar jenis barang rilis pertama. Diisi lewat migrasi, bukan oleh pemain atau panel.

Dasar: FR-030, FR-047, FR-051, FR-053, FR-079

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `id` | smallint | Tidak |  | ID jenis (kunci utama) |
| `code` | text | Tidak |  | Kode tetap yang dipakai Message Catalogue dan Economy Design Document (unik) |
| `class` | smallint | Tidak |  | 1 bahan, 2 barang habis pakai, 3 perlengkapan, 4 struktur, 5 barang tambahan Builder. CHECK `class between 1 and 5` |
| `profession` | smallint | Ya |  | Profesi pembuat. Kosong bila hanya diterbitkan sistem. CHECK `profession between 1 and 5` |
| `branch` | smallint | Ya |  | Cabang produksi. CHECK `branch between 1 and 2` |
| `stage` | smallint | Tidak |  | 1 dasar, 2 lintas profesi, 3 lanjutan. CHECK `stage between 1 and 3` |
| `is_unit` | boolean | Tidak | `dihitung` | Benar bila setiap unit punya baris sendiri (FR-024) |

- `unique (id, is_unit)`

#### ledger_kind

Jenis baris uang dan golongannya. Jenis yang tidak terdaftar ditolak.

Dasar: FR-005, FR-021, FR-143, FR-160, SEC-006

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `id` | smallint | Tidak |  | Kode jenis, daftar di §4.1 (kunci utama) |
| `code` | text | Tidak |  | Kode tetap (unik) |
| `flow` | smallint | Tidak |  | 0 bukan perpindahan, 1 pemain ke pemain, 2 sistem ke pemain, 3 pemain ke sistem. CHECK `flow between 0 and 3` |

#### server

Server Discord yang pernah disetujui Owner.

Dasar: FR-001, FR-013, FR-154

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `id` | smallint | Tidak | `identity` | ID internal yang dicatat pada setiap aksi Discord (kunci utama) |
| `discord_id` | bigint | Tidak |  | ID server di Discord (unik) |
| `name` | text | Tidak |  | Nama saat terakhir dilihat |
| `approved_at` | timestamptz | Ya |  | Waktu persetujuan terakhir |
| `revoked_at` | timestamptz | Ya |  | Terisi bila persetujuan dicabut |
| `created_at` | timestamptz | Tidak | `now()` | Waktu dibuat |
| `updated_at` | timestamptz | Tidak | `now()` | Waktu diubah |

### Akun

#### player

Keadaan permainan satu akun, termasuk saldo. Baris ini adalah kunci utama semua aksi akun itu.

Dasar: FR-001, FR-002, FR-011, FR-012, FR-019, FR-034, FR-040, FR-041, FR-058, FR-059, FR-060, FR-069, FR-074, FR-079, FR-109, FR-160, CR-021, CR-025

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `id` | integer | Tidak | `identity` | ID internal (kunci utama) |
| `coins` | bigint | Tidak | `0` | Saldo bebas. CHECK `coins >= 0` |
| `held` | bigint | Tidak | `0` | Uang yang disisihkan untuk permintaan aktif. CHECK `held >= 0` |
| `exp` | bigint | Tidak | `0` | EXP pemain. CHECK `exp >= 0` |
| `job_ready_at` | timestamptz | Tidak | `'-infinity'` | Akhir jeda bersama |
| `profession_since` | timestamptz | Ya |  | Aktivasi profesi terakhir, dasar JEDA_PINDAH |
| `energy_day` | date | Tidak | `'-infinity'` | Hari WIB untuk energy_day_used |
| `energy_week` | date | Tidak | `'-infinity'` | Senin WIB untuk energy_week_used |
| `shop_day` | date | Tidak | `'-infinity'` | Hari WIB untuk shop_used |
| `study_day` | date | Tidak | `'-infinity'` | Hari WIB bekal belajar terakhir dibeli. Paling banyak satu per hari |
| `collect_day` | date | Tidak | `'-infinity'` | Hari WIB untuk collect_used |
| `last_job_day` | date | Tidak | `'-infinity'` | Hari pekerjaan graf atau work terakhir, syarat hadiah tujuh hari |
| `energy_day_used` | integer | Tidak | `0` | Energi terpakai pada energy_day. CHECK `energy_day_used >= 0` |
| `energy_week_used` | integer | Tidak | `0` | Energi terpakai pada energy_week. CHECK `energy_week_used >= 0` |
| `shop_used` | integer | Tidak | `0` | Unit Toko terbeli pada shop_day. CHECK `shop_used >= 0` |
| `collect_used` | integer | Tidak | `0` | Benda koleksi terbeli pada collect_day. CHECK `collect_used >= 0` |
| `work_count` | integer | Tidak | `0` | Hitungan work untuk praktik. CHECK `work_count >= 0` |
| `quest_pick` | integer | Ya |  | Permintaan pekerjaan Onee-sama yang dipilih. Kosong sebelum pernah memilih. Pilihan yang sudah berakhir dibiarkan dan diabaikan |
| `workshop_level` | smallint | Tidak | `0` | Tingkat bengkel pribadi. CHECK `workshop_level >= 0` |
| `profession` | smallint | Ya |  | Profesi aktif. Kosong sebelum pilihan pertama. CHECK `profession between 1 and 5` |
| `first_profession` | smallint | Ya |  | Pilihan pertama, tidak pernah berubah. CHECK `first_profession between 1 and 5` |
| `quiet_bonus` | boolean | Tidak | `false` | Hak BONUS_AWAL yang ditetapkan saat pilihan pertama |
| `title` | smallint | Ya |  | Gelar yang ditampilkan |
| `cosmetics` | smallint[] | Tidak | `'{}'` | Kosmetik yang sedang dipakai |
| `created_at` | timestamptz | Tidak | `now()` | Waktu akun dikenal |

- `check ((profession is null) = (first_profession is null))`

#### player_identity

Data yang mengenali orangnya. Terpisah supaya dapat dihapus atau disamarkan tanpa menyentuh saldo dan riwayat (OQ-009a).

Dasar: FR-001, FR-010, FR-084, FR-151, FR-157

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `player_id` | integer | Tidak |  | Akun (kunci utama, → player) |
| `discord_id` | bigint | Ya |  | ID pengguna Discord. Kosong hanya setelah penghapusan identitas (unik) |
| `name` | text | Tidak |  | Nama tampilan. Nama yang sama diperbolehkan |
| `avatar` | text | Ya |  | Kode gambar profil Discord |
| `language` | smallint | Tidak | `1` | 1 Indonesia, 2 Inggris. CHECK `language in (1,2)` |
| `notify` | boolean | Tidak | `true` | Pemberitahuan lewat DM |
| `updated_at` | timestamptz | Tidak | `now()` | Waktu diubah |

- `create index player_identity_name on player_identity (lower(name) text_pattern_ops)`

#### player_profession

Kemajuan akun pada satu profesi.

Dasar: FR-012, FR-043, FR-068, FR-070, FR-071

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `player_id` | integer | Tidak |  | Akun (→ player) |
| `profession` | smallint | Tidak |  | Profesi. CHECK `profession between 1 and 5` |
| `license` | smallint | Tidak | `1` | 1 Beginner, 2 Intermediate. CHECK `license between 1 and 2` |
| `exp` | bigint | Tidak | `0` | Seluruh EXP, termasuk kelebihan di atas batas level. CHECK `exp >= 0` |
| `gate_on` | date | Ya |  | Hari pertama mencapai level 25 |
| `cap_on` | date | Ya |  | Hari pertama mencapai level 50 |

- `primary key (player_id, profession)`

#### player_right

Hak sekali seumur akun. Kunci utamanya mencegah pemberian kedua.

Dasar: FR-013, FR-016, FR-041, FR-070, FR-102, FR-106, FR-107, FR-108, FR-109, FR-123, FR-159, FR-160

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `player_id` | integer | Tidak |  | Akun (→ player) |
| `kind` | smallint | Tidak |  | 1 langkah pemula, 2 hadiah tujuh hari, 3 bonus awal, 4 lulus ujian, 5 pencapaian, 6 gelar, 7 kosmetik. CHECK `kind between 1 and 7` |
| `ref` | smallint | Tidak |  | Nomor langkah, hari, profesi, gelar atau kosmetik |
| `day` | date | Tidak |  | Hari WIB saat hak dipakai |
| `action_id` | bigint | Tidak |  | Aksi yang memberi hak |

- `primary key (player_id, kind, ref)`
- `create unique index player_right_seven on player_right (player_id, day) where kind = 2`

#### daily_quest

Target harian per akun. Haknya tidak hangus.

Dasar: FR-103, FR-104

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `player_id` | integer | Tidak |  | Akun (→ player) |
| `day` | date | Tidak |  | Hari WIB |
| `jobs` | smallint | Tidak | `0` | Pekerjaan yang dihitung. CHECK `jobs >= 0` |
| `profession` | smallint | Ya |  | Profesi aktif ketika target tercapai. Kosong sebelum tercapai. CHECK `profession between 1 and 5` |
| `claim_action_id` | bigint | Ya |  | Aksi klaim. Kosong bila belum diambil |

- `primary key (player_id, day)`
- `check (claim_action_id is null or profession is not null)`

#### errand

Titipan Onee-sama untuk satu akun pada satu hari. Baris dibuat saat pemain pertama kali melihat atau menyerahkannya hari itu. Barang yang diserahkan tercatat di item_move dengan nomor aksi klaim.

Dasar: FR-159, CR-021

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `player_id` | integer | Tidak |  | Akun (→ player) |
| `day` | date | Tidak |  | Hari WIB |
| `profession` | smallint | Tidak |  | Profesi pembuat barang yang diminta. CHECK `profession between 1 and 5` |
| `stage` | smallint | Tidak |  | Tahap barang yang diminta, sama dengan item_kind.stage. CHECK `stage between 1 and 3` |
| `remaining` | smallint[] | Tidak |  | Profesi yang belum mendapat giliran setelah hari ini. Baris berikutnya melanjutkan isi ini |
| `claim_action_id` | bigint | Ya |  | Aksi penyerahan. Kosong bila belum diserahkan (unik) |

- `primary key (player_id, day)`

#### collectible

Benda koleksi milik akun beserta tingkatnya. Benda dan set bulanannya didaftarkan di konfigurasi. Setiap kenaikan tercatat di activity dengan ref nomor benda.

Dasar: FR-159, FR-160, CR-021

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `player_id` | integer | Tidak |  | Akun (→ player) |
| `item` | smallint | Tidak |  | Nomor benda. Tidak dipakai ulang oleh set lain |
| `level` | smallint | Tidak | `1` | Tingkat. Batas TINGKAT_KOLEKSI diperiksa aplikasi. CHECK `level > 0` |

- `primary key (player_id, item)`

#### workshop_group

Hitungan bengkel dan perawatan per kelompok hasil.

Dasar: FR-034, FR-054, FR-055, FR-057

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `player_id` | integer | Tidak |  | Akun (→ player) |
| `kind_id` | smallint | Tidak |  | Jenis, cabang dan tahap (→ item_kind) |
| `tier` | smallint | Tidak | `0` | Tingkat lanjutan. 0 bila bukan lanjutan. CHECK `tier between 0 and 3` |
| `remainder` | integer | Tidak | `0` | Sisa menuju unit tambahan berikutnya. CHECK `remainder >= 0` |
| `upkeep` | integer | Tidak | `0` | Hitungan menuju AMBANG_RAWAT. CHECK `upkeep >= 0` |
| `ready` | boolean | Tidak | `false` | Paket perawatan sudah diaktifkan |

- `primary key (player_id, kind_id, tier)`

### Barang

#### lot

Satu hasil penerbitan barang bertumpuk. Menyimpan asal yang tidak berubah saat tumpukan dipecah, digabung atau dijual.

Dasar: FR-024, FR-027, FR-028, FR-032, FR-056, FR-077, FR-143

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `id` | bigint | Tidak | `identity` | ID asal (kunci utama) |
| `action_id` | bigint | Tidak |  | Aksi yang menerbitkan |
| `made_at` | timestamptz | Tidak |  | Waktu terbit |
| `maker_id` | integer | Ya |  | Pembuat. Kosong untuk Toko dan hadiah (→ player) |
| `qty` | integer | Tidak |  | Jumlah saat terbit. CHECK `qty > 0` |
| `kind_id` | smallint | Tidak |  | Jenis (→ item_kind) |
| `tier` | smallint | Tidak | `0` | Tingkat lanjutan. CHECK `tier between 0 and 3` |
| `maker_profession` | smallint | Ya |  | Profesi pembuat saat itu. CHECK `maker_profession between 1 and 5` |
| `source` | smallint | Tidak |  | 1 produksi, 2 Toko, 3 hadiah, 4 cerita, 5 koreksi. CHECK `source between 1 and 5` |
| `is_unit` | boolean | Tidak | `false` | Penjaga supaya jenis per unit tidak masuk tumpukan. CHECK `not is_unit` |

- `foreign key (kind_id, is_unit) references item_kind (id, is_unit)`
- `unique (id, kind_id)`
- `check ((maker_id is null) = (maker_profession is null))`
- `create index lot_made on lot using brin (made_at)`

#### stack

Bagian lot yang dipegang satu akun dalam satu keadaan. Pemain melihat baris yang asal dan ikatannya sama sebagai satu tumpukan.

Dasar: FR-007, FR-023, FR-024, FR-025, FR-048, FR-156

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `id` | bigint | Tidak | `identity` | ID untuk urutan kunci (kunci utama) |
| `lot_id` | bigint | Tidak |  | Asal |
| `owner_id` | integer | Tidak |  | Pemilik (→ player) |
| `qty` | integer | Tidak |  | Jumlah. Baris dihapus saat habis. CHECK `qty > 0` |
| `offer_id` | bigint | Ya |  | Penawaran yang menyisihkan barang ini |
| `kind_id` | smallint | Tidak |  | Salinan dari lot, dijaga kunci asing |
| `bound` | smallint | Tidak | `0` | 0 bebas, 1 bahan kit terikat. CHECK `bound in (0,1)` |
| `locked` | boolean | Tidak | `false` | Dikunci pemain |
| `sold` | boolean | Tidak | `false` | Sudah pernah diserahkan ke pemain lain atau permintaan |

- `foreign key (lot_id, kind_id) references lot (id, kind_id)`
- `check (offer_id is null or (bound = 0 and not locked))`
- `create unique index stack_same on stack (owner_id, kind_id, lot_id, bound, locked, sold, coalesce(offer_id, 0))`
- `create index stack_offer on stack (offer_id) where offer_id is not null`
- `create index stack_lot on stack (lot_id)`

#### unit

Satu perlengkapan, struktur atau barang tambahan Builder. Barisnya tetap ada setelah habis supaya seri dan pembuatnya tercatat.

Dasar: FR-008, FR-023, FR-024, FR-026, FR-030, FR-032, FR-034, FR-035, FR-036, FR-075, FR-077, FR-087, FR-156, FR-159

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `id` | bigint | Tidak | `identity` | ID unit (kunci utama) |
| `action_id` | bigint | Tidak |  | Aksi yang menerbitkan |
| `made_at` | timestamptz | Tidak |  | Waktu terbit |
| `gone_at` | timestamptz | Ya |  | Waktu habis atau terpakai. Umur alat dihitung dari made_at |
| `offer_id` | bigint | Ya |  | Penawaran yang menyisihkan unit ini |
| `maker_id` | integer | Ya |  | Pembuat. Kosong untuk Toko dan hadiah (→ player) |
| `owner_id` | integer | Ya |  | Pemilik. Kosong setelah unit habis (→ player) |
| `serial` | integer | Ya |  | Nomor seri per jenis. Hanya buatan pemain. CHECK `serial > 0` |
| `durability` | integer | Ya |  | Sisa daya tahan. Kosong untuk barang tambahan Builder. CHECK `durability >= 0` |
| `kind_id` | smallint | Tidak |  | Jenis |
| `tier` | smallint | Tidak | `0` | Tingkat lanjutan. CHECK `tier between 0 and 3` |
| `quality` | smallint | Ya |  | Mutu. Kosong untuk barang tambahan Builder. CHECK `quality > 0` |
| `maker_profession` | smallint | Ya |  | Profesi pembuat saat itu. CHECK `maker_profession between 1 and 5` |
| `source` | smallint | Tidak |  | Sama dengan lot.source. CHECK `source between 1 and 5` |
| `bound` | smallint | Tidak | `0` | 0 bebas, 1 alat awal sederhana, 2 ruang belajar permanen. CHECK `bound between 0 and 2` |
| `locked` | boolean | Tidak | `false` | Dikunci pemain |
| `sold` | boolean | Tidak | `false` | Sama dengan stack.sold |
| `used` | boolean | Tidak | `false` | Pernah terpakai. Tidak pernah kembali ke false |
| `is_unit` | boolean | Tidak | `true` | Penjaga supaya bahan tidak menjadi unit. CHECK `is_unit` |

- `foreign key (kind_id, is_unit) references item_kind (id, is_unit)`
- `unique (kind_id, serial)`
- `check (serial is null or maker_id is not null)`
- `check ((gone_at is null) = (owner_id is not null))`
- `check ((maker_id is null) = (maker_profession is null))`
- `check (durability is distinct from 0 or owner_id is null)`
- `check (offer_id is null or (bound = 0 and not locked and owner_id is not null))`
- `create index unit_owner on unit (owner_id, kind_id) where owner_id is not null`
- `create index unit_offer on unit (offer_id) where offer_id is not null`
- `create index unit_made on unit using brin (made_at)`

#### serial_counter

Nomor seri berikutnya untuk tiap jenis. Barisnya dikunci paling akhir supaya nomor berurutan tanpa celah.

Dasar: FR-030

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `kind_id` | smallint | Tidak |  | Jenis (kunci utama, → item_kind) |
| `next` | integer | Tidak | `1` | Nomor berikutnya. CHECK `next > 0` |

### Riwayat

#### activity

Satu baris untuk setiap percobaan di Discord, situs, aplikasi Owner dan pekerja, termasuk baca dan penolakan. ID-nya menjadi nomor transaksi bersama.

Dasar: FR-074, FR-148, FR-149, FR-161, SEC-005, SEC-006, NFR-008

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `id` | bigint | Tidak | `identity` | ID aksi (kunci utama) |
| `received_at` | timestamptz | Tidak |  | Waktu penerimaan pertama |
| `ref` | bigint | Ya |  | Aksi asal bila ini pengulangan, atau ID sasaran menurut command. Pada produksi dan praktik: permintaan Onee-sama yang menerima hitungannya |
| `player_id` | integer | Ya |  | Pelaku. Kosong untuk pekerja dan pengunjung yang belum dikenal |
| `target_id` | integer | Ya |  | Akun sasaran, bila ada |
| `server_id` | smallint | Ya |  | Server asal. Wajib untuk channel 1 |
| `channel` | smallint | Tidak |  | 1 Discord, 2 situs, 3 aplikasi Owner, 4 pekerja. CHECK `channel between 1 and 4` |
| `command` | smallint | Tidak |  | Kode command, halaman atau pekerjaan |
| `result` | smallint | Tidak |  | 0 berhasil, 1 pengulangan, selain itu kode penolakan |
| `economy_version` | smallint | Tidak |  | Versi ekonomi yang dipakai |
| `energy` | smallint | Tidak | `0` | Energi yang terpakai. CHECK `energy >= 0` |
| `detail` | jsonb | Ya |  | Hasil undian, alasan dan nilai sebelum serta sesudah tindakan panel. Tanpa rahasia dan isi obrolan |

- `check (channel <> 1 or server_id is not null)`
- `create index activity_player on activity (player_id, received_at)`
- `create index activity_time on activity using brin (received_at)`

#### ledger

Seluruh perubahan uang. Hanya bertambah.

Dasar: FR-005, FR-017, FR-018, FR-020, FR-021, FR-044, FR-143, FR-145, FR-160, SEC-006, SEC-007

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `action_id` | bigint | Tidak |  | Nomor transaksi bersama |
| `at` | timestamptz | Tidak |  | Waktu PostgreSQL setelah baris player terkunci |
| `coins_delta` | bigint | Tidak |  | Perubahan saldo bebas |
| `held_delta` | bigint | Tidak |  | Perubahan uang yang disisihkan |
| `coins_after` | bigint | Tidak |  | Saldo bebas sesudahnya. CHECK `coins_after >= 0` |
| `held_after` | bigint | Tidak |  | Sisihan sesudahnya. CHECK `held_after >= 0` |
| `player_id` | integer | Tidak |  | Akun (→ player) |
| `line` | smallint | Tidak |  | Urutan baris dalam aksi |
| `kind` | smallint | Tidak |  | Jenis (→ ledger_kind) |
| `profession` | smallint | Ya |  | Profesi aktif akun saat kejadian |

- `primary key (action_id, line)`
- `check (coins_delta <> 0 or held_delta <> 0)`
- `check (kind not in (1,2) or coins_delta + held_delta = 0)`
- `create index ledger_player on ledger (player_id, at desc, action_id desc, line desc)`
- `create index ledger_time on ledger using brin (at)`

#### item_move

Seluruh perubahan kepemilikan, jumlah, ikatan dan daya tahan barang. Hanya bertambah.

Dasar: FR-018, FR-023, FR-026, FR-036, FR-049, FR-083, FR-087, FR-120, FR-143, FR-146, FR-159, SEC-006

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `action_id` | bigint | Tidak |  | Nomor transaksi bersama |
| `at` | timestamptz | Tidak |  | Waktu PostgreSQL setelah baris player terkunci |
| `lot_id` | bigint | Ya |  | Asal, untuk barang bertumpuk |
| `unit_id` | bigint | Ya |  | Unit, untuk barang per unit |
| `from_id` | integer | Ya |  | Akun yang melepas. Kosong bila barang terbit |
| `to_id` | integer | Ya |  | Akun yang menerima. Kosong bila barang keluar dari permainan |
| `qty` | integer | Tidak |  | Jumlah unit, atau poin daya tahan untuk reason 4. CHECK `qty > 0` |
| `line` | smallint | Tidak |  | Urutan baris dalam aksi |
| `reason` | smallint | Tidak |  | 1 terbit, 2 terpakai, 3 berpindah, 4 aus, 5 diikat, 6 diserahkan ke Onee-sama, 7 habis daya tahannya, 8 koreksi masuk, 9 koreksi keluar. CHECK `reason between 1 and 9` |
| `first_sale` | boolean | Tidak | `false` | Penyerahan pertama bagian ini ke pihak lain |

- `primary key (action_id, line)`
- `check (num_nonnulls(lot_id, unit_id) = 1)`
- `check (from_id is not null or to_id is not null)`
- `create index item_move_lot on item_move (lot_id) where lot_id is not null`
- `create index item_move_unit on item_move (unit_id) where unit_id is not null`
- `create index item_move_time on item_move using brin (at)`

#### history_pack

Riwayat lama yang sudah dipadatkan. Satu baris memuat satu jenis riwayat untuk satu hari dan sekelompok akun.

Dasar: SEC-005, NFR-008

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `source` | smallint | Tidak |  | 1 activity, 2 ledger, 3 item_move. CHECK `source between 1 and 3` |
| `day` | date | Tidak |  | Hari WIB |
| `part` | smallint | Tidak |  | Nomor kelompok dalam hari itu |
| `first_player` | integer | Ya |  | Akun terkecil dalam kelompok |
| `last_player` | integer | Ya |  | Akun terbesar dalam kelompok |
| `first_id` | bigint | Tidak |  | ID terkecil |
| `last_id` | bigint | Tidak |  | ID terbesar |
| `row_count` | integer | Tidak |  | Jumlah catatan. CHECK `row_count > 0` |
| `codec` | smallint | Tidak |  | Versi susunan kolom dan kompresi |
| `checksum` | bytea | Tidak |  | SHA-256 isi sebelum dikompresi |
| `body` | bytea | Tidak |  | Isi terkompresi |
| `packed_at` | timestamptz | Tidak | `now()` | Waktu dipadatkan |

- `primary key (source, day, part)`

#### command_total

Pemakaian command yang barisnya sudah dipadatkan. Jumlah sepanjang waktu ialah nilai ini ditambah baris yang masih ada di activity.

Dasar: FR-149, SEC-005

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `player_id` | integer | Tidak |  | Akun (→ player) |
| `command` | smallint | Tidak |  | Kode command |
| `uses` | bigint | Tidak |  | Jumlah pemakaian. CHECK `uses > 0` |

- `primary key (player_id, command)`

### Jual beli

#### offer

Satu paket yang dijual pemain.

Dasar: FR-003, FR-004, FR-020, FR-077, FR-078, FR-117

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `id` | bigint | Tidak | `identity` | ID penawaran (kunci utama) |
| `price` | bigint | Tidak |  | Harga seluruh paket sebelum potongan. CHECK `price > 0` |
| `opened_at` | timestamptz | Tidak |  | Awal masa penawaran |
| `due_at` | timestamptz | Tidak |  | Tenggat sebelum ditambah lama jeda |
| `closed_action_id` | bigint | Ya |  | Aksi yang menutup. Pada penjualan sama dengan nomor transaksi |
| `seller_id` | integer | Tidak |  | Penjual (→ player) |
| `qty` | integer | Tidak |  | Jumlah unit. CHECK `qty > 0` |
| `kind_id` | smallint | Tidak |  | Jenis (→ item_kind) |
| `tier` | smallint | Tidak | `0` | Tingkat lanjutan. CHECK `tier between 0 and 3` |
| `quality` | smallint | Ya |  | Mutu. Kosong untuk barang tanpa mutu |
| `state` | smallint | Tidak | `0` | 0 aktif, 1 terjual, 2 ditarik, 3 kedaluwarsa, 4 ditutup karena blokir permanen. CHECK `state between 0 and 4` |

- `check ((state = 0) = (closed_action_id is null))`
- `check (due_at > opened_at)`
- `create index offer_browse on offer (kind_id, tier, id) where state = 0`
- `create index offer_seller on offer (seller_id) where state = 0`
- `create index offer_due on offer (due_at) where state = 0`
- `create index offer_time on offer using brin (opened_at)`
- `alter table stack add foreign key (offer_id) references offer`
- `alter table unit add foreign key (offer_id) references offer`

#### trade

Ringkasan satu jual beli antarpemain yang selesai. Dasar harga acuan dan dashboard.

Dasar: FR-018, FR-020, FR-083, FR-085, FR-143, FR-161, SEC-006

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `action_id` | bigint | Tidak |  | Nomor transaksi bersama (kunci utama) |
| `at` | timestamptz | Tidak |  | Waktu selesai |
| `gross` | bigint | Tidak |  | Harga sebelum potongan. CHECK `gross > 0` |
| `fee` | bigint | Tidak |  | Potongan. Persentase tetap dari gross, dibulatkan ke atas (CR-021). CHECK `fee >= 0` |
| `seller_id` | integer | Tidak |  | Penerima uang (→ player) |
| `buyer_id` | integer | Tidak |  | Pembayar (→ player) |
| `qty` | integer | Tidak |  | Jumlah unit. CHECK `qty > 0` |
| `kind_id` | smallint | Tidak |  | Jenis (→ item_kind) |
| `tier` | smallint | Tidak | `0` | Tingkat lanjutan |
| `quality` | smallint | Tidak | `0` | Mutu. 0 bila tanpa mutu, supaya indeks harga terpakai. CHECK `quality >= 0` |
| `via` | smallint | Tidak |  | 1 pasar, 2 pasar untuk praktik, 3 permintaan pemain. CHECK `via between 1 and 3` |

- `check (seller_id <> buyer_id)`
- `check (fee < gross)`
- `create index trade_price on trade (kind_id, tier, quality, at desc) where via in (1,2)`
- `create index trade_time on trade using brin (at)`

#### buy_request

Permintaan barang oleh pemain. Bayarannya berada di player.held.

Dasar: FR-009, FR-020, FR-082, FR-083, FR-117

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `id` | bigint | Tidak | `identity` | ID permintaan (kunci utama) |
| `pay` | bigint | Tidak |  | Bayaran yang disisihkan. CHECK `pay > 0` |
| `opened_at` | timestamptz | Tidak |  | Awal masa permintaan |
| `due_at` | timestamptz | Tidak |  | Tenggat sebelum ditambah lama jeda |
| `closed_action_id` | bigint | Ya |  | Aksi yang menutup |
| `player_id` | integer | Tidak |  | Peminta (→ player) |
| `qty` | integer | Tidak |  | Jumlah unit. CHECK `qty > 0` |
| `kind_id` | smallint | Tidak |  | Jenis (→ item_kind) |
| `tier` | smallint | Tidak | `0` | Tingkat lanjutan. CHECK `tier between 0 and 3` |
| `min_quality` | smallint | Ya |  | Mutu minimal |
| `state` | smallint | Tidak | `0` | Sama dengan offer.state. 1 berarti dipenuhi. CHECK `state between 0 and 4` |

- `check ((state = 0) = (closed_action_id is null))`
- `check (due_at > opened_at)`
- `create index buy_request_browse on buy_request (kind_id, id) where state = 0`
- `create index buy_request_player on buy_request (player_id) where state = 0`
- `create index buy_request_due on buy_request (due_at) where state = 0`

#### week

Anggaran permintaan Onee-sama untuk satu pekan. Baris dibuat oleh permintaan pertama pekan itu. Tanpa baris berarti anggarannya belum terpakai (ADR-017).

Dasar: FR-086, FR-155, CR-021

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `start` | date | Tidak |  | Senin WIB (kunci utama). CHECK `extract(isodow from start) = 1` |
| `opened_at` | timestamptz | Tidak |  | Waktu permintaan pertama pekan itu |
| `quest_budget` | bigint | Tidak |  | ANGGARAN_ONEE_SAMA yang berlaku. CHECK `quest_budget >= 0` |
| `quest_reserved` | bigint | Tidak | `0` | Hadiah uang yang sudah diperhitungkan |
| `action_id` | bigint | Tidak |  | Aksi yang membuat baris ini |
| `economy_version` | smallint | Tidak |  | Versi acuan yang dipakai (→ economy_version) |

- `check (quest_reserved between 0 and quest_budget)`

#### onee_quest

Permintaan Onee-sama.

Dasar: FR-021, FR-086, FR-087, FR-155

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `id` | integer | Tidak | `identity` | ID permintaan (kunci utama) |
| `opened_at` | timestamptz | Tidak |  | Waktu dipasang |
| `due_at` | timestamptz | Tidak |  | Tenggat sebelum ditambah lama jeda |
| `reward_coins` | bigint | Tidak | `0` | Uang per pemenuh. CHECK `reward_coins >= 0` |
| `action_id` | bigint | Tidak |  | Aksi pemasangan |
| `closed_action_id` | bigint | Ya |  | Aksi penutupan |
| `week_start` | date | Tidak |  | Pekan yang menanggung anggaran (→ week) |
| `goal_qty` | integer | Tidak |  | Jumlah unit atau pekerjaan per pemenuh. CHECK `goal_qty > 0` |
| `quota` | integer | Tidak |  | KUOTA_PEMENUH. CHECK `quota > 0` |
| `filled` | integer | Tidak | `0` | Pemenuh yang sudah selesai |
| `reward_qty` | integer | Ya |  | Jumlah hadiah barang. CHECK `reward_qty > 0` |
| `goal_kind` | smallint | Ya |  | Jenis barang. Kosong bila yang diminta pekerjaan (→ item_kind) |
| `goal_tier` | smallint | Ya |  | Tingkat lanjutan |
| `goal_quality` | smallint | Ya |  | Mutu minimal |
| `reward_kind` | smallint | Ya |  | Hadiah barang (→ item_kind) |
| `reward_quality` | smallint | Ya |  | Mutu hadiah alat |
| `reward_right` | smallint | Ya |  | Hadiah gelar atau kosmetik, sama dengan player_right.kind. CHECK `reward_right in (6,7)` |
| `reward_ref` | smallint | Ya |  | Nomor gelar atau kosmetik |
| `state` | smallint | Tidak | `0` | 0 aktif, 1 kuota penuh, 2 kedaluwarsa, 3 dibatalkan. CHECK `state between 0 and 3` |

- `check (filled between 0 and quota)`
- `check ((state = 0) = (closed_action_id is null))`
- `check (reward_coins > 0 or reward_kind is not null or reward_right is not null)`
- `check ((reward_kind is null) = (reward_qty is null))`
- `check ((reward_right is null) = (reward_ref is null))`
- `create index onee_quest_due on onee_quest (due_at) where state = 0`
- `alter table player add foreign key (quest_pick) references onee_quest`

#### onee_quest_player

Kemajuan dan pemenuhan satu akun. Kunci utamanya membatasi satu hadiah per akun.

Dasar: FR-074, FR-087

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `quest_id` | integer | Tidak |  | Permintaan (→ onee_quest) |
| `player_id` | integer | Tidak |  | Akun (→ player) |
| `progress` | integer | Tidak | `0` | Pekerjaan yang sudah dihitung. CHECK `progress >= 0` |
| `done_action_id` | bigint | Ya |  | Aksi pemenuhan. Kosong bila belum selesai |

- `primary key (quest_id, player_id)`

#### week_reward

Barang yang diterbitkan sebagai hadiah Onee-sama per pekan.

Dasar: FR-087

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `week_start` | date | Tidak |  | Senin WIB pekan pemberian. Tidak merujuk week, supaya pemenuhan tidak bergantung pada baris anggaran. CHECK `extract(isodow from week_start) = 1` |
| `kind_id` | smallint | Tidak |  | Jenis (→ item_kind) |
| `qty` | integer | Tidak |  | Unit terbit. CHECK `qty > 0` |

- `primary key (week_start, kind_id)`

### Cerita

#### story_order

Urutan cerita acak milik satu akun untuk satu profesi dan kelompok.

Dasar: FR-045, CR-018

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `player_id` | integer | Tidak |  | Akun (→ player) |
| `profession` | smallint | Tidak |  | Profesi. CHECK `profession between 1 and 5` |
| `grp` | smallint | Tidak |  | 0 work, 1 dan 2 cabang. CHECK `grp between 0 and 2` |
| `last` | smallint | Ya |  | Cerita terakhir yang muncul |
| `remaining` | smallint[] | Tidak |  | Cerita tersisa menurut urutan |

- `primary key (player_id, profession, grp)`

#### story

Cerita yang muncul dan penyelesaiannya.

Dasar: FR-007, FR-045, FR-046

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `action_id` | bigint | Tidak |  | Aksi yang memunculkan (kunci utama) |
| `opened_at` | timestamptz | Tidak |  | Waktu muncul |
| `due_at` | timestamptz | Tidak |  | Tenggat sebelum ditambah lama jeda |
| `closed_action_id` | bigint | Ya |  | Aksi yang menutup |
| `message_id` | bigint | Ya |  | Pesan umum di Discord yang perlu diperbarui |
| `channel_id` | bigint | Ya |  | Channel pesan itu |
| `player_id` | integer | Tidak |  | Akun (→ player) |
| `story` | smallint | Tidak |  | Nomor cerita |
| `profession` | smallint | Tidak |  | Profesi asal. CHECK `profession between 1 and 5` |
| `grp` | smallint | Tidak |  | Kelompok asal. CHECK `grp between 0 and 2` |
| `state` | smallint | Tidak | `0` | 0 terbuka, 1 dijawab, 2 bonus aman otomatis, 3 bonus aman ditahan karena akun dibatasi (CR-007). CHECK `state between 0 and 3` |

- `check ((state in (0,3)) = (closed_action_id is null))`
- `create index story_player on story (player_id) where state in (0,3)`
- `create index story_due on story (due_at) where state = 0`

### Moderasi

#### staff

Hak staf. Rilis pertama hanya berisi Owner.

Dasar: FR-119, FR-147, SEC-001

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `id` | smallint | Tidak | `identity` | ID pengangkatan (kunci utama) |
| `player_id` | integer | Tidak |  | Akun (→ player) |
| `role` | smallint | Tidak |  | 1 Owner. Peran lain ditambahkan lewat migrasi saat fiturnya dibuat. CHECK `role = 1` |
| `granted_at` | timestamptz | Tidak | `now()` | Mulai berlaku |
| `revoked_at` | timestamptz | Ya |  | Akhir berlaku |

- `create unique index staff_active on staff (player_id, role) where revoked_at is null`

#### case_file

Keluhan, banding dan dugaan pelanggaran.

Dasar: FR-115, FR-116, FR-118, FR-123, FR-158, FR-161

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `id` | integer | Tidak | `identity` | Nomor kasus (kunci utama) |
| `created_at` | timestamptz | Tidak | `now()` | Waktu diajukan |
| `updated_at` | timestamptz | Tidak | `now()` | Waktu diubah |
| `player_id` | integer | Tidak |  | Akun yang bersangkutan (→ player) |
| `sanction_id` | integer | Ya |  | Sanksi yang dibanding |
| `kind` | smallint | Tidak |  | 1 keluhan, 2 banding, 3 dugaan pelanggaran, 4 dugaan akun ganda dari pemeriksaan harian. CHECK `kind between 1 and 4` |
| `state` | smallint | Tidak | `0` | 0 menunggu, 1 diterima atau terbukti, 2 ditolak. CHECK `state between 0 and 2` |
| `body` | text | Tidak |  | Penjelasan pelapor. Hanya dibaca staf berwenang. CHECK `length(body) <= 4000` |
| `decision` | text | Ya |  | Alasan keputusan |
| `decided_action_id` | bigint | Ya |  | Aksi keputusan |

- `check ((state = 0) = (decided_action_id is null))`
- `check ((kind = 2) = (sanction_id is not null))`
- `create index case_open on case_file (created_at) where state = 0`
- `create index case_player on case_file (player_id)`
- `create unique index case_suspect on case_file (player_id) where kind = 4 and state = 0`

#### suspicion

Bukti kasus dugaan akun ganda sebagaimana saat diperiksa. Satu baris untuk tiap kasus jenis 4. Tanpa ambang.

Dasar: FR-161

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `case_id` | integer | Tidak |  | Kasus. Akun penerimanya ada di case_file.player_id (kunci utama, → case_file) |
| `net` | bigint | Tidak |  | Nilai bersih yang diterima dari semua pemasok, untuk urutan daftar |
| `level` | smallint | Tidak |  | 1 perlu dilihat, 2 kuat dugaan. Tertinggi selama kasus terbuka. CHECK `level in (1,2)` |
| `evidence` | jsonb | Tidak |  | Satu isi per ID akun pemasok: jendela yang diperiksa dan seluruh hitungannya. CHECK `jsonb_typeof(evidence) = 'object' and evidence <> '{}'` |

#### sanction

Pembekuan, penangguhan dan blokir. Beberapa baris dapat berlaku bersamaan, satu untuk tiap putusan.

Dasar: FR-115, FR-116, FR-117, FR-152, FR-158, FR-161

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `id` | integer | Tidak | `identity` | ID sanksi (kunci utama) |
| `starts_at` | timestamptz | Tidak |  | Mulai berlaku |
| `ends_at` | timestamptz | Ya |  | Akhir otomatis. Kosong untuk pembekuan dan blokir permanen |
| `lifted_at` | timestamptz | Ya |  | Dicabut lebih awal |
| `action_id` | bigint | Tidak |  | Aksi pemberian |
| `player_id` | integer | Tidak |  | Akun (→ player) |
| `case_id` | integer | Ya |  | Kasus dasar (→ case_file) |
| `kind` | smallint | Tidak |  | 1 pembekuan pemeriksaan, 2 penangguhan, 3 blokir permanen. CHECK `kind between 1 and 3` |
| `annulled` | boolean | Tidak | `false` | Banding dikabulkan, sehingga tidak dihitung sebagai pelanggaran |

- `check ((kind = 2) = (ends_at is not null))`
- `check (ends_at is null or ends_at > starts_at)`
- `create index sanction_player on sanction (player_id)`
- `create unique index sanction_case on sanction (case_id, player_id) where kind in (2,3) and not annulled`
- `alter table case_file add foreign key (sanction_id) references sanction`

#### correction

Selisih terbukti dan pemulihannya. Satu selisih hanya dapat dipulihkan sekali.

Dasar: FR-006, FR-120, FR-123, FR-145, FR-146

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `id` | integer | Tidak | `identity` | ID selisih (kunci utama) |
| `coins` | bigint | Ya |  | Selisih uang. Positif menambah, negatif mengurangi |
| `origin_action_id` | bigint | Tidak |  | Transaksi yang menimbulkan selisih |
| `lot_id` | bigint | Ya |  | Asal barang bertumpuk yang dipulihkan |
| `unit_id` | bigint | Ya |  | Unit yang dipulihkan |
| `applied_action_id` | bigint | Ya |  | Aksi pemulihan. Kosong bila belum dijalankan (unik) |
| `case_id` | integer | Tidak |  | Kasus (→ case_file) |
| `player_id` | integer | Tidak |  | Akun (→ player) |
| `qty` | integer | Ya |  | Selisih jumlah barang. CHECK `qty <> 0` |
| `reverses_id` | integer | Ya |  | Koreksi keliru yang disesuaikan (→ correction) |

- `check (num_nonnulls(coins, lot_id, unit_id) = 1)`
- `check ((lot_id is null and unit_id is null) = (qty is null))`
- `check (coins <> 0)`
- `create unique index correction_coins on correction (player_id, origin_action_id, coalesce(reverses_id, 0)) where coins is not null`
- `create unique index correction_item on correction (player_id, origin_action_id, coalesce(lot_id, 0), coalesce(unit_id, 0), coalesce(reverses_id, 0)) where coins is null`

### Operasi

#### receipt

Kunci percobaan yang mengubah data. Pengulangan membaca hasil pertama.

Dasar: FR-004, FR-051, FR-060, FR-078, NFR-004, SEC-006

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `key` | text | Tidak |  | d: ID interaksi, s: ID permintaan situs atau aplikasi Owner, j: nama pekerjaan dan sasarannya (kunci utama) |
| `action_id` | bigint | Tidak |  | Aksi pertama |
| `received_at` | timestamptz | Tidak |  | Waktu penerimaan pertama |
| `reply` | jsonb | Ya |  | Hasil yang ditampilkan ulang |

- `create index receipt_time on receipt using brin (received_at)`

#### draft

Pratinjau atau pengajuan yang menunggu tombol konfirmasi. Tombol hanya membawa ID ini.

Dasar: FR-006, FR-026, FR-078, FR-120, SEC-004

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `id` | uuid | Tidak |  | ID pengajuan (kunci utama) |
| `created_at` | timestamptz | Tidak | `now()` | Waktu dibuat |
| `expires_at` | timestamptz | Tidak |  | Batas pemakaian |
| `player_id` | integer | Tidak |  | Satu-satunya akun yang boleh memakainya (→ player) |
| `command` | smallint | Tidak |  | Kode aksi yang akan dijalankan |
| `payload` | jsonb | Tidak |  | Sasaran, jumlah dan harga yang disetujui |
| `reason` | text | Ya |  | Alasan. Wajib untuk aplikasi Owner |
| `used_action_id` | bigint | Ya |  | Aksi yang berhasil memakainya. Penolakan membiarkannya kosong |
| `reply` | jsonb | Ya |  | Hasil yang ditampilkan bila tombol ditekan lagi |

- `create index draft_expiry on draft (expires_at)`

#### rate_limit

Lima waktu terakhir per akun dan hitungan.

Dasar: SEC-009

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `player_id` | integer | Tidak |  | Akun (→ player) |
| `counter` | smallint | Tidak |  | 1 pemain, 2 panel. CHECK `counter in (1,2)` |
| `hits` | timestamptz[] | Tidak |  | Paling banyak lima waktu, terbaru di akhir |

- `primary key (player_id, counter)`
- `check (cardinality(hits) between 1 and 5)`

#### outbox

Pesan yang akan dikirim ke Discord.

Dasar: FR-084, SEC-007

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `id` | bigint | Tidak | `identity` | ID pesan (kunci utama) |
| `action_id` | bigint | Tidak |  | Aksi penyebab |
| `created_at` | timestamptz | Tidak | `now()` | Waktu dibuat |
| `next_at` | timestamptz | Tidak | `now()` | Waktu percobaan berikutnya |
| `lease_until` | timestamptz | Ya |  | Batas pengerjaan |
| `lease_token` | uuid | Ya |  | Tanda pengambil terakhir |
| `sent_at` | timestamptz | Ya |  | Waktu terkirim |
| `player_id` | integer | Ya |  | Penerima DM (→ player) |
| `channel_id` | bigint | Ya |  | Channel tujuan |
| `message` | smallint | Tidak |  | Kode Message Catalogue |
| `attempts` | smallint | Tidak | `0` | Jumlah percobaan |
| `state` | smallint | Tidak | `0` | 0 menunggu, 1 terkirim, 2 gagal, 3 tidak dikirim karena pemberitahuan mati. CHECK `state between 0 and 3` |
| `payload` | jsonb | Tidak |  | Isian pesan |
| `error` | text | Ya |  | Alasan gagal terakhir |

- `check (num_nonnulls(player_id, channel_id) = 1)`
- `create index outbox_due on outbox (next_at) where state = 0`

#### switch

Maintenance dan tombol fitur.

Dasar: FR-150, FR-153

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `feature` | smallint | Tidak |  | 0 seluruh permainan, selain itu kode fitur (kunci utama) |
| `closed` | boolean | Tidak | `false` | Sedang ditutup |
| `changed_at` | timestamptz | Tidak | `now()` | Waktu berubah |
| `action_id` | bigint | Ya |  | Aksi perubahan |

#### pause

Selang saat tenggat berhenti.

Dasar: FR-059, FR-150, FR-153, CR-017

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `id` | integer | Tidak | `identity` | ID selang (kunci utama) |
| `from_at` | timestamptz | Tidak |  | Awal |
| `until_at` | timestamptz | Ya |  | Akhir. Kosong selama masih berlangsung |
| `feature` | smallint | Tidak |  | 0 berlaku untuk semua fitur (→ switch) |
| `cause` | smallint | Tidak |  | 1 maintenance, 2 tombol fitur, 3 layanan mati. CHECK `cause between 1 and 3` |

- `check (until_at > from_at)`
- `create unique index pause_open on pause (feature) where until_at is null`
- `create index pause_until on pause (until_at)`

#### heartbeat

Satu baris sinyal hidup bot.

Dasar: NFR-005, CR-017

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `one` | boolean | Tidak | `true` | Penjaga satu baris (kunci utama). CHECK `one` |
| `seen_at` | timestamptz | Tidak |  | Sinyal terakhir |

#### site_session

Sesi pemain di situs.

Dasar: FR-009, SEC-002, SEC-005

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `token_hash` | bytea | Tidak |  | SHA-256 token. Token aslinya tidak disimpan (kunci utama) |
| `created_at` | timestamptz | Tidak | `now()` | Waktu masuk |
| `expires_at` | timestamptz | Tidak |  | Akhir sesi |
| `revoked_at` | timestamptz | Ya |  | Waktu keluar atau dicabut |
| `player_id` | integer | Tidak |  | Akun (→ player) |

- `create index site_session_player on site_session (player_id)`

#### owner_session

Sesi aplikasi Owner, terpisah dari sesi pemain.

Dasar: FR-147, SEC-011

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `token_hash` | bytea | Tidak |  | SHA-256 token (kunci utama) |
| `created_at` | timestamptz | Tidak | `now()` | Waktu masuk |
| `expires_at` | timestamptz | Tidak |  | Akhir sesi |
| `revoked_at` | timestamptz | Ya |  | Waktu keluar atau dicabut |
| `pin_ok_at` | timestamptz | Ya |  | PIN terakhir yang benar pada sesi ini |
| `staff_id` | smallint | Tidak |  | Hak yang dipakai (→ staff) |

#### owner_pin

PIN aplikasi Owner. Batas percobaan ditetapkan di Phase 9.

Dasar: SEC-011

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `staff_id` | smallint | Tidak |  | Pemilik PIN (kunci utama, → staff) |
| `pin_hash` | text | Tidak |  | Hash PIN |
| `failed` | smallint | Tidak | `0` | Salah berturut-turut. CHECK `failed >= 0` |
| `locked_until` | timestamptz | Ya |  | Akhir kunci |
| `updated_at` | timestamptz | Tidak | `now()` | Waktu diubah |

### Ringkasan dashboard

#### day_money

Uang per hari dan jenis.

Dasar: FR-143

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `day` | date | Tidak |  | Hari WIB |
| `kind` | smallint | Tidak |  | Jenis ledger (→ ledger_kind) |
| `total` | bigint | Tidak |  | Jumlah coins_delta ditambah held_delta |
| `moved` | bigint | Tidak |  | Jumlah nilai positif, dipakai untuk pemain ke pemain |
| `actions` | integer | Tidak |  | Banyaknya transaksi berbeda |

- `primary key (day, kind)`

#### day_player

Akun, profesi aktif dan penerimaan per hari.

Dasar: FR-041, FR-044, FR-143

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `day` | date | Tidak |  | Hari WIB |
| `player_id` | integer | Tidak |  | Akun (→ player) |
| `profession` | smallint | Tidak |  | Profesi aktif saat kejadian |
| `worked` | boolean | Tidak |  | Pernah bekerja pada hari dan profesi itu |
| `income` | bigint | Tidak | `0` | Uang dari pemain lain dan Onee-sama |

- `primary key (day, profession, player_id)`

#### day_price

Penjualan pasar per hari.

Dasar: FR-143

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `day` | date | Tidak |  | Hari WIB |
| `kind_id` | smallint | Tidak |  | Jenis (→ item_kind) |
| `tier` | smallint | Tidak |  | Tingkat lanjutan |
| `quality` | smallint | Tidak |  | Mutu. 0 bila tanpa mutu |
| `gross` | bigint | Tidak |  | Jumlah harga sebelum potongan |
| `units` | bigint | Tidak |  | Jumlah unit |
| `sales` | integer | Tidak |  | Jumlah pembelian |

- `primary key (day, kind_id, tier, quality)`

#### day_energy

Pemakaian energi per hari dan jenis aksi.

Dasar: FR-058, FR-143

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `day` | date | Tidak |  | Hari WIB |
| `command` | smallint | Tidak |  | Kode aksi |
| `energy` | integer | Tidak |  | Energi terpakai |
| `actions` | integer | Tidak |  | Aksi berhasil |
| `players` | integer | Tidak |  | Akun berbeda |

- `primary key (day, command)`

#### day_close

Keadaan saat hari berakhir.

Dasar: FR-143, CR-020

| Kolom | Tipe | Kosong | Bawaan | Isi |
|---|---|---|---|---|
| `day` | date | Tidak |  | Hari WIB (kunci utama) |
| `money` | bigint | Tidak |  | Jumlah saldo bebas dan sisihan semua akun |
| `top_money` | bigint | Tidak |  | Saldo 10% akun aktif terkaya, jumlah akunnya dibulatkan ke atas (CR-020) |
| `active_money` | bigint | Tidak |  | Saldo bebas dan sisihan semua akun aktif, termasuk akun yang dibekukan (ECO-211) |
| `median` | bigint | Tidak |  | Saldo tengah akun aktif |
| `p90` | bigint | Tidak |  | Saldo persentil 90 akun aktif |
| `active` | integer | Tidak |  | Akun aktif 7 hari |
| `mismatches` | integer | Tidak |  | Hasil pencocokan malam. 0 berarti semua cocok |
| `computed_at` | timestamptz | Tidak |  | Waktu hitung |

<!-- /TABEL -->
## 6. Indeks

Setiap indeks menambah pekerjaan pada setiap aksi, sehingga hanya kueri nyata yang mendapat indeks. Waktu di bawah berasal dari data pada §3.

| Kueri | Indeks | Waktu |
|---|---|---:|
| Halaman pasar menurut jenis | `offer_browse` | 0,03 ms. Pada 500 penawaran aktif, PostgreSQL masih memilih kunci utama. Indeks ini berguna setelah penawaran yang tertutup menumpuk |
| Isi tas satu akun | `stack_same`, `unit_owner` | 0,38 ms |
| Riwayat uang satu akun | `ledger_player` | 0,02 ms |
| Saldo 100 akun tujuh hari lalu | `ledger_player` | 1,5 ms |
| Uang 10% teratas pada jam yang sama tujuh hari lalu | `activity_time`, `ledger_player` | 72 ms |
| Harga acuan dari penjualan terakhir | `trade_price` | 0,06 ms |
| Dugaan akun ganda, 1.000 akun selama 28 hari | `trade_time`, `activity_player`, `offer_time` | Mesin cloud: 1,5 detik sendiri, paling lama 5,6 detik saat ramai. Laptop PO: 7,5 dan 16,2 detik |
| Log satu akun tujuh hari | `activity_player` | 0,07 ms |
| Jejak satu asal atau unit | `item_move_lot`, `item_move_unit` | 0,01 ms |
| Uang masuk dan keluar 14 hari | `ledger_time` | 12 ms |
| Barang laku tujuh hari | `item_move_time`, `lot_made` | 6,6 ms |
| Tenggat yang sudah lewat | `offer_due`, `buy_request_due`, `story_due`, `onee_quest_due` | Belum diukur |
| Pencarian nama | `player_identity_name`, dari awal nama tanpa membedakan huruf besar | Belum diukur |

Tabel riwayat memakai indeks BRIN untuk waktu. Ukurannya sangat kecil karena baris baru selalu di ujung tabel.

Tidak dibuat:

- indeks menurut server, karena akun tidak terikat server dan belum ada layar yang mencarinya;
- indeks menurut command atau kode hasil pada `activity`. Pemeriksaan jarang ini memakai rentang waktu;
- indeks pada `trade.seller_id` dan `trade.buyer_id`. Riwayat pemain dibaca dari `ledger`, dan pemeriksaan akun ganda membaca seluruh jendela sekaligus;
- indeks papan peringkat, karena fiturnya menyusul setelah rilis pertama;
- indeks pada isi `jsonb`.

## 7. Hak akses basis data

ADR-016 meminta penilaian akun basis data yang lebih terbatas untuk situs. Rancangan ini memakai tiga peran di luar pemilik skema:

| Peran | Dipakai | Batas |
|---|---|---|
| `game_bot` | Bot dan pekerja | Tidak dapat membaca PIN atau sesi Owner. Tidak dapat mengubah staf, persetujuan server, tombol fitur dan koreksi |
| `game_site` | Situs | Seperti di atas. Juga tidak dapat membaca kasus, bukti dugaan, koreksi atau pesan keluar, dan tidak dapat memberi sanksi |
| `game_admin` | Layanan admin | Dapat menjalankan tindakan Owner |

Tidak satu pun peran itu dapat mengubah atau menghapus `activity`, `ledger`, `item_move`, `trade`, `lot`, `player_right` dan `history_pack`. Satu-satunya jalan untuk memindahkan riwayat ialah `pack_history`, yang hanya dapat dijalankan bot. Perintah migrasi memakai pemilik skema.

Batas ini mengurangi akibat kebocoran akun situs, tetapi tidak menggantikan pemeriksaan izin di `game-core`. Rincian ancamannya ditulis di Phase 9.

## 8. Pertanyaan yang berhubungan

Tidak ada OPEN QUESTION baru. OQ-009a menunggu Phase 9 dan sudah diberi ruang lewat `player_identity`. OQ-161 gugur lewat CR-021. OQ-167 tentang giliran titipan tidak memblokir bentuk data.
