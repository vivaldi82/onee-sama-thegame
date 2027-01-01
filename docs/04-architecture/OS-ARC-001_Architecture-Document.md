| Field | Nilai |
|---|---|
| Document ID | OS-ARC-001 |
| Title | Architecture Document |
| Version | 1.2 |
| Status | Amended (disetujui PO lewat CR) |
| Owner | Vivaldi (Architect) |
| Created | 2026-12-31 |
| Last Updated | 2027-01-01 |
| Approved By | Vivaldi (Product Owner), Gate 4 dan CR-020. Perubahan 1.2 menunggu persetujuan bersama ADR-017 |
| Approval Date | 2027-01-01 |
| Related ADR | ADR-001 sampai ADR-017 |
| Related CR | CR-014, CR-015, CR-016, CR-017, CR-018, CR-020, CR-021 |
| Supersedes | — |

# Architecture Document

[Diagram](OS-ARC-002_Architecture-Diagrams.md) · [SRS 1.4](../03-requirements/OS-SRS-001_Software-Requirements-Specification.md) · [Lingkup rilis pertama](../01-product/OS-MVP-001_MVP-Scope-Baseline.md) · [ADR](../14-adr/)

## 1. Ringkasan

Onee-sama terdiri dari satu bot Discord, satu situs pemain dan satu aplikasi Windows untuk Owner. Ketiganya menjalankan aturan yang sama dari `packages/game-core` dan menyimpan nilai di satu PostgreSQL. PostgreSQL juga menyimpan antrian pekerjaan dan hitungan batas permintaan, sehingga tidak ada layanan data kedua. Semua berjalan di laptop PO dengan Docker Compose, lalu dapat dipindahkan ke satu EC2 ARM tanpa mengubah kode.

Dokumen ini menentukan komponen mana yang boleh memanggil komponen lain. Alasan tiap pilihan ada di ADR. Tabel basis data ditulis di Phase 6, angka permainan di Phase 7, kontrak di Phase 8 dan rincian keamanan di Phase 9.

## 2. Hal yang membentuk rancangan

PO menetapkan performa dan ketersediaan sebagai prioritas utama (2026-12-31 16:56). Bila dua pilihan sama-sama memenuhi SRS, urutan menimbangnya:

1. Pilih yang lebih cepat dan lebih sedikit bagian yang dapat menghentikan permainan.
2. Lalu yang memakai memori, koneksi dan data jaringan lebih sedikit.
3. Lalu yang lebih sedikit kodenya untuk dirawat.

Keutuhan uang dan barang (NFR-004) adalah syarat, sehingga tidak ditukar dengan kecepatan. Karena itu `fsync` tetap menyala. Menurut urutan ini, rilis pertama berjalan tanpa Redis (CR-015), sehingga satu layanan yang dapat menghentikan permainan hilang. Next.js dipertahankan karena halaman pertama dibuat di server dan masih muat dalam target §13.

| Hal | Acuan | Akibat pada rancangan |
|---|---|---|
| Aksi yang terputus tidak boleh menghilangkan atau menggandakan uang dan barang | NFR-004, SEC-007 | Satu aksi adalah satu transaksi PostgreSQL |
| Situs dan Discord dapat memakai saldo yang sama bersamaan | SEC-008 | Kedua kanal memakai aksi dan kunci yang sama |
| 20 command serentak, respons awal p95 1 detik dan hasil p95 3 detik | NFR-001 sampai NFR-003 | Bot menunda respons lebih dahulu. Tidak ada panggilan ke Discord di dalam transaksi |
| Laptop dapat mati mendadak dan biayanya Rp0 | RSK-016, OQ-017 | Tidak ada nilai yang hanya hidup di memori proses. Pengawas berada di luar laptop |
| Program inti sekecil dan seringan mungkin, tetap dapat diperbesar | PO 2026-12-31, OQ-077 | Batas memori dan koneksi di §13. Fitur di luar rilis pertama tidak dibuat |
| Pindah ke satu EC2 ARM | Charter, SRS §8 | Citra dan konfigurasi yang sama di kedua tempat |
| Satu pengembang dibantu AI | SRS §8 | Proses sesedikit mungkin dan batas lapisan diperiksa otomatis |

## 3. Pilihan gaya arsitektur

| Pertimbangan | Modular monolith | Microservices | Hybrid (pasar terpisah) |
|---|---|---|---|
| Satu pembelian mengubah uang, barang, quest dan audit | Satu transaksi | Transaksi dibagi antarlayanan dan dipulihkan dengan langkah pembatalan | Tetap terbagi di pasar |
| Dijalankan di laptop | Bot, situs, layanan admin dan PostgreSQL | Proses tambahan untuk tiap layanan | Sedikitnya satu proses tambahan |
| Dirawat satu orang | Satu rilis | Versi antarlayanan harus dicocokkan | Dua jalur rilis |
| Memperbesar satu bagian saja | Tidak bisa | Bisa | Bisa untuk pasar |

Pilihannya modular monolith ([ADR-013](../14-adr/ADR-013-modular-monolith.md)). Memperbesar satu bagian belum diperlukan untuk sekitar lima server, sedangkan transaksi bersama diperlukan sejak pembelian pertama.

## 4. Komponen

| Komponen | Tanggung jawab | Boleh memanggil | Tidak boleh | Acuan |
|---|---|---|---|---|
| `apps/bot`, adapter Discord | Menerima command dan tombol, menunda respons, menerjemahkan masukan, memanggil aksi, menyusun balasan | `game-core`, `platform`, Discord | Mengakses basis data langsung atau memutuskan aturan permainan | FR-009, FR-154, NFR-001, SEC-001 |
| `apps/bot`, pekerja | Memproses tenggat, mengantar outbox, menjalankan pemeriksaan malam | `game-core`, `platform`, Discord | Menghitung nilai di luar `game-core` | FR-078, FR-084, FR-087 |
| `apps/web`, halaman pemain | Login, profil, pasar, papan, quest, persediaan | `game-core`, `platform`, OAuth2 Discord | Mengakses basis data langsung | FR-009, FR-010, SEC-001, SEC-002 |
| `apps/admin`, layanan admin | Fungsi Owner dan tampilannya, hanya di `127.0.0.1` atau jaringan pribadi ([ADR-016](../14-adr/ADR-016-aplikasi-owner.md)) | `game-core`, `platform`, OAuth2 Discord | Dibuka ke internet, atau mengubah nilai tanpa alasan dan dua konfirmasi | FR-005, FR-006, FR-143 sampai FR-155, FR-158, SEC-002 sampai SEC-004 |
| Aplikasi Owner (Tauri) | Jendela Windows yang membuka tampilan `apps/admin` | `apps/admin` | Menyimpan rahasia, memuat aturan atau menghubungi basis data | CR-016 |
| `packages/game-core` | Semua aturan permainan, aksi, pembacaan dan perhitungan waktu permainan | `db`, `platform` | Mengenal Discord, Next.js, HTTP atau teks untuk pemain | FR pada §6 |
| `packages/platform` | Pembungkus transaksi, kunci, audit, gerbang, izin, outbox, antrian, konfigurasi dan log | `db` | Mengenal aturan permainan | SEC-003 sampai SEC-009, NFR-004, NFR-008 |
| `packages/db` | Skema, migrasi, koneksi dan pembatas integritas | PostgreSQL | Mengimpor paket lain di repo | SEC-006, SEC-007 |
| PostgreSQL 16 | Menyimpan semua nilai, hak, riwayat, sesi dan pekerjaan yang belum selesai | — | — | NFR-004, SEC-006 |
| Pengawas luar | Memberi kabar bila sinyal bot atau situs berhenti | — | Menerima data pemain | NFR-005 |

## 5. Layer Dependency Rules

```
apps/bot, apps/web, apps/admin  →  packages/game-core  →  packages/platform  →  packages/db
        └──────────────────────────────────→  packages/platform
```

Panah menunjukkan arah impor. `game-core` juga boleh mengimpor `db`. Arah sebaliknya dilarang.

| ID | Aturan | Pemeriksaan otomatis di Phase 11 |
|---|---|---|
| L1 | `game-core`, `platform` dan `db` tidak mengimpor `discord.js`, `next` atau `react`, termasuk tipe dalam JSDoc | ESLint `no-restricted-imports`, daftar dependensi tiap paket dan pencarian `import(` di komentar |
| L2 | `apps/*` tidak mengimpor `packages/db`, `drizzle-orm` atau `pg` | ESLint dan daftar dependensi |
| L3 | `platform` tidak mengimpor `game-core`, dan `db` tidak mengimpor keduanya | ESLint |
| L4 | Hanya `platform` membuka transaksi. Modul lain menerima transaksi dari pembungkus | Koneksi `db` hanya diekspor kepada `platform` dan ESLint menolak `.transaction(` di luar paket itu |
| L5 | Paket hanya dipakai lewat berkas masuk yang diekspor | Bagian `exports` di `package.json` |
| L6 | `process.env` hanya dibaca modul konfigurasi | ESLint `no-restricted-properties` |
| L7 | Komponen situs dan panel yang berjalan di peramban tidak mengimpor `game-core` atau `platform` | Penanda `server-only`, pembangunan Next.js dan ESLint |
| L8 | Aksi Owner diekspor lewat berkas masuk tersendiri dan hanya diimpor `apps/admin` | Bagian `exports` dan ESLint |

CI gagal bila satu aturan dilanggar. Uji `game-core` berjalan tanpa `discord.js` terpasang, sehingga kebocoran lapisan juga terlihat dari kegagalan uji.

ID server, saluran dan pengguna masuk ke `game-core` sebagai teks biasa. `game-core` mengembalikan kode hasil dan data. Aplikasi mengubahnya menjadi teks dari Message Catalogue.

## 6. Isi game-core

`game-core` memiliki tiga lapisan. **Aksi** mewakili satu keputusan pemain, staf atau tenggat, misalnya membeli paket. Aksi menyusun langkah dari beberapa **modul**. Semua modul memakai **dasar**. Modul tidak memanggil modul lain di lapisannya, sehingga pembelian yang juga memajukan quest disusun oleh aksi.

| Bagian | Lapisan | Isi | FR rilis pertama |
|---|---|---|---|
| akun | Dasar | Pendaftaran, status, pembekuan, profil | FR-001, FR-010, FR-011, FR-013, FR-022, FR-151, FR-152, FR-157 |
| ekonomi | Dasar | Saldo, sisihan, ledger, potongan pasar | FR-005, FR-016, FR-019, FR-020, FR-021, FR-145 |
| persediaan | Dasar | Unit, tumpukan, asal, ikatan, keausan, kunci barang | FR-023, FR-024, FR-025, FR-026, FR-027, FR-028, FR-030, FR-032, FR-034, FR-035, FR-036, FR-146, FR-156 |
| waktu | Dasar | Hari, pekan, jeda dan tenggat yang dapat berhenti | FR-059, FR-060 |
| profesi | Modul | Profesi aktif, cabang, penyeimbang profesi sepi | FR-012, FR-040, FR-041, FR-042 |
| kemajuan | Modul | EXP, level, ujian, pencapaian dan gelar | FR-043, FR-068, FR-069, FR-070, FR-071, FR-072, FR-108, FR-109 |
| kegiatan | Modul | Energi, `work`, cerita dan pengambilan bahan | FR-002, FR-007, FR-017, FR-045, FR-046, FR-047, FR-048, FR-058, FR-061, FR-062 |
| produksi | Modul | Resep, bengkel, perawatan dan produksi massal | FR-008, FR-049, FR-051, FR-052, FR-053, FR-054, FR-055, FR-056, FR-057, FR-073, FR-074 |
| praktik | Modul | Permintaan dan imbalan praktik | FR-003, FR-004, FR-075 |
| pasar | Modul | Penawaran, pengajuan beli dan Toko | FR-018, FR-077, FR-078, FR-079 |
| permintaan | Modul | Papan permintaan pemain dan Onee-sama | FR-082, FR-083, FR-085, FR-086, FR-087, FR-155 |
| quest | Modul | Langkah, target berkala, hadiah tujuh hari | FR-102, FR-103, FR-104, FR-106, FR-107 |
| moderasi | Modul | Dugaan, sanksi, keluhan, banding dan koreksi | FR-115, FR-116, FR-117, FR-118, FR-119, FR-120, FR-123, FR-158 |
| operasi | Modul | Maintenance, tombol fitur, server yang disetujui, konfigurasi yang diizinkan | FR-144, FR-150, FR-153, FR-154 |
| statistik | Modul, hanya membaca | Angka panel ekonomi dan statistik pemain | FR-044, FR-143, FR-149 |

FR-009 dipenuhi oleh kedua aplikasi. FR-006, FR-084, FR-147 dan FR-148 berada di `platform` dan dipakai panel. Bagian untuk fitur Post-MVP tidak dibuat sekarang.

Angka acak dibuat di server oleh fungsi yang diberikan kepada aksi, dan hasilnya disimpan bersama catatan aksi. Pengulangan membaca hasil itu tanpa mengundi lagi.

## 7. Alur satu aksi

1. Aplikasi menerima interaksi. Bot langsung menunda respons Discord.
2. Aplikasi memeriksa identitas. Untuk command Discord dan perubahan data di situs atau aplikasi Owner, `platform` memeriksa batas permintaan di PostgreSQL. Tombol yang melanjutkan command terbuka dan jawaban cerita tidak memakai jatah itu (SEC-009). Percobaan yang ditolak karena batas ini tetap masuk audit.
3. Aplikasi memanggil aksi dengan masukan, pelaku, ID percobaan dan ID server bila ada.
4. Pembungkus membuka transaksi, mengambil gerbang, mengambil kunci sinyal bila aksinya menilai tenggat, menyimpan ID percobaan, lalu memeriksa izin.
5. Aksi mengunci baris menurut urutan [ADR-010](../14-adr/ADR-010-transaksi-dan-kunci.md), memeriksa aturan dan menulis perubahan.
6. Pembungkus menulis ledger, audit dan pesan keluar, lalu menuntaskan transaksi.
7. Aplikasi menampilkan hasil. Pekerja mengirim pesan kepada pemain lain.

Bila laptop mati sebelum langkah 6 selesai, aksi dianggap tidak terjadi. Bila mati sesudahnya, hasil sudah tersimpan dan pengulangan menampilkannya. Tombol konfirmasi membawa ID pengajuan. Pemain yang menekannya lagi setelah layanan pulih mendapat hasil pembelian pertama.

Pola respons di Discord, menjawab hal yang menunggu Phase 5 di [OS-UX-001](../09-ux/OS-UX-001_Discord-UX-Specification.md):

- Semua command dan tombol yang memanggil aksi ditunda lebih dahulu, tanpa daftar pengecualian. Formulir harus dibuka sebagai respons pertama, sehingga tombol pembuka formulir tidak ditunda dan tidak memanggil aksi.
- Penundaan bersifat pribadi. Setelah aksi selesai, bot lebih dahulu mengubah pesan pribadi itu menjadi hasil atau penolakan, lalu mengirim hasil umum sebagai pesan lanjutan. Urutannya penting karena pesan lanjutan pertama mengganti pesan yang ditunda dan tetap mengikuti sifat pribadinya ([Discord](https://docs.discord.com/developers/interactions/receiving-and-responding)).
- Tombol hanya membawa ID. Isi, pemilik dan batas waktunya disimpan di PostgreSQL, sehingga tombol lama tetap dijawab setelah bot dimulai ulang.
- Token interaksi berlaku 15 menit, sedangkan cerita dapat dijawab lebih lama. Isi cerita tampil sebagai pesan umum dengan satu tombol Jawab cerita. Tombol itu membuka pilihan lewat balasan pribadi dengan token baru, supaya kit di tas pemain tidak terlihat orang lain. Pilihan pribadi yang kedaluwarsa dapat dibuka lagi dari tombol yang sama atau dari `/profile`.
- Bot mengubah pesan umum itu lewat izin channel setelah cerita selesai. Bila gagal diubah, tombolnya tetap dijawab dengan hasil yang tersimpan.

Pola ini perlu dicoba di Discord sebelum OS-UX-001 disetujui.

Bot memeriksa status server saat menerima interaksi. Interaksi dari server yang belum disetujui ditolak sebelum aksi permainan dipanggil.

## 8. Pemilik tulisan, antrian dan batas permintaan

| Data | Satu-satunya jalur tulis | Proses yang boleh menjalankan |
|---|---|---|
| Saldo, barang, kemajuan, penawaran, sanksi | Aksi `game-core` dalam pembungkus transaksi | Bot, situs, layanan admin, pekerja |
| Ledger, audit, catatan aksi, outbox | Pembungkus di `platform`, dalam transaksi aksi | Bot, situs, layanan admin, pekerja |
| Sesi situs dan sesi Owner, terpisah | `platform` | Situs untuk pemain, layanan admin untuk Owner |
| Status pengiriman outbox | `platform` | Pekerja |
| Hitungan batas permintaan | `platform` | Bot, situs, layanan admin |
| Status maintenance, tombol fitur dan server yang disetujui | Aksi operasi | Layanan admin. Bot dan situs hanya membaca |
| Skema | Migrasi bernomor | Perintah migrasi sebelum aplikasi dinyalakan |

Beberapa proses dapat menjalankan jalur yang sama, tetapi tidak ada data dengan dua jalur tulis. Tafsir larangan dua penulis ini memerlukan keputusan PO ([ADR-005](../14-adr/ADR-005-bot-dan-situs-terpisah.md)).

Redis dan BullMQ tidak dipakai pada rilis pertama (PO 2026-12-31 17:12, [CR-015](../15-change-requests/CR-015-tanpa-bullmq-dan-redis.md)). PostgreSQL menggantikannya:

- **Antrian.** Pesan keluar dan tenggat adalah baris di PostgreSQL. Pekerja mengambil sekelompok baris dengan `FOR UPDATE SKIP LOCKED`, menandainya dengan batas waktu pengerjaan, lalu menutup transaksi sebelum menghubungi Discord. Bila pekerja mati, baris itu dapat diambil lagi setelah batasnya lewat.
- **Pengiriman ulang.** Setiap baris menyimpan jumlah percobaan dan waktu percobaan berikutnya. Jedanya memanjang setiap kali gagal. Setelah batas percobaan, baris ditandai gagal beserta alasannya.
- **Batas permintaan.** Setiap akun memiliki satu catatan per hitungan (pemain dan panel admin) yang memuat waktu lima kesempatan terakhir. Catatan diperiksa dan diubah dalam satu perintah sebelum transaksi aksi dibuka. Tabelnya tabel biasa, sehingga hitungan tetap ada setelah PostgreSQL mati mendadak ([ADR-003](../14-adr/ADR-003-postgresql-sumber-kebenaran.md)).

Bila Redis ditambahkan nanti, Redis tidak boleh menentukan saldo, kepemilikan, hak klaim, sisa energi, jeda, sanksi, sesi atau izin. Mengosongkannya tidak boleh mengubah hasil permainan. Tanda peninjauannya ada di CR-015.

### Jenis baris ledger

PO meminta seluruh transaksi tercatat riwayatnya, termasuk pembelian dari Toko bot (2026-12-31 20:57). Setiap baris ledger memuat waktu, ID aksi, akun, jumlah, jenis dan nomor transaksi. Barangnya dapat ditelusuri lewat nomor yang sama. Baris ledger tidak diubah atau dihapus. Koreksi ditulis sebagai baris baru.

| Golongan | Contoh jenis pada rilis pertama | Bagian antarpemain (OQ-022) |
|---|---|---|
| Pemain ke pemain | Penerimaan penjual dari pasar, dan pembayaran permintaan pemain | Dihitung. Jual langsung ikut bila fiturnya sudah ada |
| Sistem ke pemain | Upah `work`, hadiah quest, hadiah tujuh hari, bayaran permintaan Onee-sama | Hanya masuk pembagi |
| Pemain ke sistem | Toko bot, bekal belajar, benda koleksi, hiasan profil, kosmetik, biaya pasar, biaya pindah profesi | Hanya masuk pembagi |
| Bukan perpindahan | Uang disisihkan atau dikembalikan, koreksi Owner | Dicatat, tetapi tidak dihitung |

Satu pembayaran dihitung sekali meski ledger mencatat pembayar dan penerima. Pada penjualan dengan potongan, uang yang diterima penjual masuk golongan pertama dan potongannya masuk golongan ketiga. Setiap jenis hanya memiliki satu golongan. Jenis yang tidak dikenal ditolak oleh basis data.

### Urutan cerita per pemain

PO meminta peluang cerita 10% dan urutan acak yang tersimpan untuk setiap pemain (2026-12-31 20:51). Aturan permainannya disetujui lewat [CR-018](../15-change-requests/CR-018-peluang-dan-urutan-cerita.md). Rancangan datanya:

- Satu baris untuk tiap akun, profesi dan kelompok cerita (`work` atau cabang). Isinya nomor cerita yang tersisa dalam urutan acak dan nomor cerita terakhir. Baris baru dibuat saat cerita pertama muncul.
- Saat cerita muncul, aksi mengambil nomor terdepan dalam transaksi yang sama. Kiriman ulang tidak memajukan urutan. Bila transaksi batal, urutannya tetap.
- Setelah nomor habis, daftar diacak lagi. Bila ada lebih dari satu cerita, nomor pertamanya tidak boleh sama dengan nomor terakhir. Pada kelompok berisi dua cerita, aturan ini membuat keduanya selalu bergantian.
- Cerita yang ditarik dilewati. Bila semua cerita dalam satu kelompok ditarik, aksi selesai tanpa cerita. Cerita baru ikut pada pengacakan berikutnya.

Pada uji kosong PostgreSQL 16, pemain yang sudah membuka seluruh 15 kelompok memakai sekitar 1,6 KB termasuk indeks. Untuk 500 pemain jumlahnya sekitar 0,8 MB. Bentuk tabelnya ditetapkan di Phase 6.

## 9. Waktu, tenggat dan pekerja

Rancangan waktu ada di [ADR-011](../14-adr/ADR-011-waktu-basis-data.md) dan pengantaran di [ADR-012](../14-adr/ADR-012-outbox-dan-pekerja.md).

| Pekerjaan | Pemicu | Bila proses mati di tengah |
|---|---|---|
| Mengembalikan paket atau bayaran yang habis masa | Pekerja membaca PostgreSQL setiap beberapa detik | Transaksi batal, lalu barisnya ditemukan lagi. Pembelian setelah tenggat tetap ditolak |
| Mengakhiri cerita yang tidak dijawab | Sama, atau saat pemain beraksi lagi | Cerita diselesaikan sekali dengan kunci hak yang sama |
| Hari dan energi baru | Dihitung dari waktu aksi | Tidak ada tugas tengah malam yang dapat terlewat |
| Anggaran pekan untuk permintaan Onee-sama | Permintaan Onee-sama pertama pekan itu | Baris pekan dan permintaannya tersimpan bersama atau tidak sama sekali. Pemain tidak menunggu pergantian pekan ([ADR-017](../14-adr/ADR-017-anggaran-pekan-saat-dibutuhkan.md)) |
| Akhir pembekuan dan bonus tertahan | Status dibaca dari waktu. Pekerja memberi bonus yang sah | Kunci hak bonus mencegah pemberian kedua |
| Mengirim pemberitahuan | Outbox | Dikirim ulang. Pesan ganda mungkin terjadi |
| Menyimpan ringkasan harian dashboard | 10 menit setelah hari permainan berganti | Dihitung ulang dari ledger dan mengganti baris hari itu |
| Memadatkan log lama | Pekerja, satu kelompok per transaksi | Log asli tetap ada sampai salinan padat tersimpan |
| Mencocokkan saldo dengan ledger dan barang dengan riwayat | Setiap malam | Dijalankan ulang. Selisih memberi kabar kepada PO, tanpa koreksi otomatis |

Pekerja berada di proses bot pada rilis pertama, dengan berkas masuk sendiri. Kunci advisory memastikan satu instans bot dan pekerja saja yang aktif per basis data.

### Layanan terputus dan maintenance

PO menyetujui aturan berikut pada 2026-12-31 19:58 dan mengesahkannya di Gate 4 lewat [CR-017](../15-change-requests/CR-017-layanan-terputus-dan-bantuan-saat-maintenance.md).

- Selama tersambung ke Discord, bot menyimpan satu sinyal waktu di PostgreSQL setiap 10 detik.
- Bila sinyal terakhir lebih tua dari 60 detik, waktu permainan dianggap berhenti sejak sinyal itu. Fungsi tenggat di bot dan situs memakai aturan yang sama. Pasar di situs tetap dapat dipakai bila hanya bot yang mati.
- Saat layanan pulih, bot menyimpan rentang penghentian sebelum menerima aksi dan sebelum pekerja menyelesaikan tenggat. Ini juga berlaku setelah laptop bangun dari tidur.
- Tenggat baru diselesaikan permanen setelah ada sinyal pada atau sesudah tenggat itu. Dengan begitu, hal yang sudah diselesaikan tidak dapat berlaku lagi karena gangguan yang baru diketahui kemudian (ADR-011).
- Aksi yang menilai tenggat dan bot yang menyimpan sinyal memakai kunci sinyal yang sama, sehingga situs tidak dapat menjual paket berdasarkan sinyal yang sedang diganti (ADR-011).
- Gerbang maintenance menolak aksi pemain kecuali pengiriman keluhan dan banding. Keduanya hanya menyimpan kasus dan tidak mengubah nilai atau sanksi. Keputusannya menunggu maintenance berakhir.

## 10. Berjalan di laptop dan pindah ke AWS

Pada uji dengan pemain, Compose menjalankan `postgres`, `bot`, `web` dan `admin`. Migrasi dijalankan sebelum ketiga aplikasi. Hanya situs yang dibuka ke internet ([ADR-014](../14-adr/ADR-014-operasi-di-laptop.md)). Layanan admin hanya menerima koneksi dari laptop. Setelah pindah ke AWS, aplikasi Owner mencapainya lewat jaringan pribadi Tailscale ([ADR-016](../14-adr/ADR-016-aplikasi-owner.md)).

Setelah mati mendadak:

1. PostgreSQL memulihkan transaksi yang sudah tuntas dari WAL. `fsync`, `full_page_writes` dan `synchronous_commit` harus menyala.
2. Bot, situs dan layanan admin menunggu PostgreSQL sehat.
3. Bot mencatat rentang penghentian menurut §9, lalu pekerja membaca outbox dan tenggat yang tertinggal.
4. Pemeriksaan saldo dan barang dijalankan sekali sebelum aksi pemain dibuka.

Pengaturan PostgreSQL melindungi dari proses atau laptop yang mati. Cakram yang rusak hanya dapat dipulihkan dari cadangan. Karena itu cadangan disimpan di cakram lain dan satu salinan di luar laptop (OQ-128). Jadwal dan uji pemulihannya ditulis di Phase 16.

### Ketersediaan

| Gangguan | Selama di laptop | Setelah di AWS |
|---|---|---|
| Bot atau situs berhenti | Docker menyalakannya lagi. Yang satu tetap berjalan saat yang lain mati | Sama |
| Proses hidup tetapi tidak merespons | Pemeriksaan sehat gagal, proses menghentikan dirinya lalu dinyalakan lagi. Docker tidak memulai ulang kontainer hanya karena statusnya tidak sehat | Sama |
| PostgreSQL berhenti | Dinyalakan lagi dan memulihkan transaksi tuntas. Situs menampilkan halaman gangguan, bot menjawab dengan pesan gangguan | Sama |
| Laptop mati, tidur atau dimulai ulang oleh Windows | Tidak terlayani sampai PO masuk ke Windows. Pengawas luar memberi kabar | Mesin berjalan terus. Layanan menyala sendiri setelah mesin dimulai ulang |
| Internet atau listrik rumah putus | Tidak terlayani | Tidak bergantung pada rumah PO |
| Program lain menghabiskan memori laptop | Dapat melambat atau berhenti | Mesin hanya untuk Onee-sama |
| Layanan admin berhenti | Permainan tetap berjalan. Owner tidak dapat bertindak sampai Docker menyalakannya lagi | Sama |
| Cakram rusak | Dipulihkan dari cadangan. Perubahan setelah cadangan terakhir hilang | Sama, dengan salinan cakram terjadwal |
| Tailscale Funnel terganggu | Situs tidak terbuka, bot tetap berjalan | Funnel tidak dipakai |

Selama di laptop, tidak ada janji persentase waktu tersedia. Yang dijanjikan ialah transaksi yang sudah tuntas bertahan saat proses atau laptop mati (NFR-004). TASK-057 membuktikannya untuk proses dan PostgreSQL yang dimatikan paksa pada pembelian. Listrik laptop yang putus belum diuji. Gangguan harus terdeteksi dalam 5 menit (NFR-005). Setelah pindah, targetnya 99% per bulan (NFR-007), yang masih mengizinkan sekitar 7 jam gangguan dalam 30 hari. Mesinnya tetap satu, sehingga kerusakan mesin itu tetap menghentikan layanan.

Untuk mengurangi gangguan di laptop selama uji dengan pemain: matikan mode tidur saat tersambung listrik, atur jam aktif Windows Update, nyalakan Docker saat masuk ke Windows dan sisakan memori. Langkahnya ditulis di Phase 16.

### Pindah mesin

Untuk pindah: nyalakan maintenance, hentikan bot, situs dan layanan admin, buat cadangan akhir, pulihkan di AWS, cocokkan total uang serta barang, ganti token bot dan alamat OAuth2, lalu nyalakan layanan. Ukuran mesin menunggu hasil uji beban dan OQ-024.

## 11. Konfigurasi dan rahasia

| Jenis | Tempat | Cara berubah |
|---|---|---|
| Token, sandi dan alamat layanan | `.env` di akar repo pada laptop, tidak masuk Git | PO mengganti nilainya dan memulai ulang layanan |
| Angka ekonomi | Berkas berversi di repo | CR, simulasi bila perlu, lalu rilis |
| Maintenance, tombol fitur, server yang disetujui | PostgreSQL | Panel, dengan alasan dan dua konfirmasi |

Di AWS, layanan membaca rahasia yang sama dari tempat yang dipilih di Phase 16. Modul konfigurasi tidak berubah. Setiap catatan aksi menyimpan versi angka ekonomi.

## 12. Pengamatan

Setiap percobaan mendapat satu ID aksi yang muncul di log proses, audit, ledger dan outbox. Log proses memakai JSON dan tidak memuat token, cookie, isi pesan atau catatan bebas pemain. Audit permainan disimpan di PostgreSQL dan berbeda dari log proses.

Pemeriksaan sehat bot mencakup koneksi Discord, PostgreSQL dan umur putaran pekerja terakhir. Situs dan layanan admin memeriksa PostgreSQL. Ukuran yang dicatat sejak uji pertama:

- waktu respons awal dan hasil akhir, dipisah menurut command;
- lama menunggu kunci dan jumlah transaksi yang diulang;
- waktu isi utama dan tanggapan sentuhan di peramban pemain, tanpa identitas pemain;
- lama pemeriksaan batas permintaan dan bagian waktu PostgreSQL yang dipakai pekerja;
- umur pesan outbox tertua dan tenggat tertua yang belum diproses;
- jumlah penolakan batas permintaan dan galat;
- ukuran log per aksi dan sisa ruang cakram;
- selisih waktu PostgreSQL dengan waktu interaksi Discord.

Deteksi laptop mati dijelaskan di [ADR-015](../14-adr/ADR-015-deteksi-gangguan.md).

### Angka untuk dashboard Owner

PO meminta dashboard yang menunjukkan arti setiap angka dan pengaruhnya pada ekonomi (2026-12-31 17:34). Angkanya dihitung tanpa menambah pekerjaan pada aksi pemain:

| Angka | Cara menghitung |
|---|---|
| Hari yang sudah lewat | Tiga ringkasan harian di bawah. Baris dibuat pekerja dari ledger dan riwayat |
| Hari ini | Dihitung dari ledger saat dashboard dibuka, lalu dipakai ulang selama 60 detik. Layar menampilkan waktu perhitungannya |
| Uang beredar | Jumlah saldo bebas, saldo beku dan uang yang disisihkan saat ini. Nilai akhir tiap hari disimpan di ringkasan |
| Pemain aktif 7 hari | Akun berbeda dari ringkasan per akun. Jumlah harian tidak boleh dijumlahkan, karena satu pemain dapat aktif beberapa hari |
| Perbandingan mingguan | Hari ini dan 6 hari sebelumnya, terhadap periode yang sama digeser 7 hari dan berhenti pada jam yang sama. Potongan hari pembanding itu dihitung langsung dari ledger, riwayat pekerjaan dan pembelian. Hari yang belum selesai diberi tanda |

| Ringkasan harian | Satu baris untuk | Isi |
|---|---|---|
| Uang | Hari dan jenis baris ledger | Jumlah uang dan jumlah transaksi |
| Akun dan profesi | Hari, akun dan profesi yang aktif saat kejadian | Penanda pernah bekerja dan uang yang diterima dari pemain lain serta Onee-sama |
| Harga | Hari, jenis, tahap, tingkat dan mutu | Jumlah harga sebelum potongan dan jumlah unit dari pembelian penawaran pasar |

Pendapatan rata-rata per profesi (FR-143) dihitung dari ringkasan kedua. Akun yang tidak bekerja di profesi itu selama periode dikeluarkan bersama penerimaannya.

Target produk 10% (OQ-022) dihitung dari ringkasan uang selama 7 hari permainan: nilai pemain ke pemain dibagi nilai semua perpindahan pada tabel golongan di §8. Dashboard juga menampilkan jumlah transaksinya, karena satu transaksi mahal dapat menaikkan persentase. Bila belum ada perpindahan, layar menulis "belum ada data".

PO memilih menambah dua angka (2026-12-31 17:59). Keduanya disetujui lewat [CR-020](../15-change-requests/CR-020-dashboard-dan-ukuran-ekonomi.md), dan rumusnya ada di FR-143:

| Angka | Data yang diperlukan |
|---|---|
| Barang buatan yang laku per profesi | Jumlah unit yang dibuat selama periode, dan berapa dari unit itu yang sudah dibeli atau diserahkan untuk permintaan pemain lain. Waktu produksi, profesi pembuat dan penyerahan pertama setiap unit harus tetap tercatat setelah tumpukan dipecah, digabung atau berpindah pemilik |
| Uang di 10% pemain teratas | Saldo akun aktif saat dashboard dibuka, serta saldo dan keanggotaan akun aktif pada jam pembanding 7 hari sebelumnya |

Saldo, ledger, pekerjaan dan audit dibaca dengan satu waktu hitung yang sama. Ketiga ringkasan harian di atas belum memuat data pada tabel ini. Bentuk penyimpanannya ditetapkan di Phase 6.

- Rata-rata mingguan dihitung dari jumlah dan banyaknya data, bukan dari rata-rata harian.
- Ledger tetap menjadi acuan. Pemeriksaan malam mencocokkan ringkasan hari terakhir dengan ledger. Ringkasan dapat dihapus dan dibuat ulang.
- Kueri dashboard hanya membaca, dibatasi 3 detik dan memakai pool admin. Kueri yang terlalu lama dibatalkan. Bila itu terjadi, layar menampilkan angka terakhir beserta waktunya.
- Perubahan pengaturan, maintenance, tombol fitur dan quest Onee-sama diambil dari audit sebagai penanda di grafik. Penanda membantu melihat keadaan sebelum dan sesudahnya, tetapi tidak membuktikan penyebab.
- Batas "aman" atau "perlu diperhatikan" berasal dari Economy Design Document di Phase 7. Sebelum ada, dashboard hanya menunjukkan naik atau turun.

[Uji awal](../../drafts/uji-ringan/HASIL.md#ringkasan-dashboard) dengan 100.000 baris ledger per hari: satu hari terbaca dalam 47 ms, tujuh hari 311 ms dan 90 hari 6,3 detik. Karena itu grafik panjang memakai ringkasan.

## 13. Batas sumber daya

Angka di bagian ini adalah usulan sampai diukur di laptop dengan aturan permainan yang sebenarnya. Dasarnya [pengukuran awal](../../drafts/uji-ringan/HASIL.md) pada contoh kosong. Target memori menjadi NFR-009 lewat [CR-014](../15-change-requests/CR-014-batas-ringan-bot-dan-situs.md).

| Layanan | Target pada beban NFR-001 | Batas keras kontainer | Koneksi PostgreSQL |
|---|---:|---:|---:|
| Bot dan pekerja | 200 MB | 384 MB | Pool 10, ditambah 1 untuk kunci satu instans |
| Situs | 300 MB | 512 MB | Pool 10 |
| Layanan admin | 100 MB | 192 MB | Pool 3 |
| PostgreSQL | 300 MB, termasuk `shared_buffers` 128 MB | 768 MB | `max_connections` 40 |
| Jumlah | 900 MB | 1.856 MB | 24 terpakai, 16 cadangan untuk migrasi, cadangan data dan pemeriksaan |

WSL2 dan Docker Desktop memakai memori tambahan di luar jumlah itu. Laptop memiliki 15,6 GB, tetapi hanya 2,5 GB kosong saat diperiksa pada 2026-12-31, sehingga program lain perlu ditutup saat uji beban.

Aturan supaya program tetap ringan:

- Hanya bagian untuk rilis pertama yang dibuat. Pustaka baru perlu alasan tertulis, ukuran memorinya dan persetujuan PO.
- Bot hanya meminta intent `Guilds`. Cache pesan, anggota, pengguna, kehadiran dan reaksi `discord.js` dimatikan. Cache server, channel dan role tetap ada karena pustaka memerlukannya.
- Halaman situs dibuat di server. Komponen yang berjalan di peramban hanya dipakai untuk bagian yang memang berinteraksi.
- Daftar panjang dibaca per halaman, tidak dimuat seluruhnya ke memori.

Target buka halaman situs, diusulkan sebagai NFR-011 dalam CR-014: isi utama terlihat dalam 2,5 detik dan halaman menanggapi sentuhan dalam 200 milidetik, pada 75% kunjungan ponsel. Sasaran yang dikejar ialah 1,5 detik, tanpa menggagalkan uji bila belum tercapai. Cara mencapainya:

- HTML pertama sudah memuat isi utama. Bagian lambat, seperti riwayat, menyusul tanpa menahan isi itu.
- Satu halaman paling banyak menjalankan 5 kueri utama. Kueri dalam satu halaman yang tidak saling bergantung digabung, supaya tidak memakai banyak koneksi.
- JavaScript paling banyak 250 KB terkompresi. Gambar disimpan dalam WebP atau AVIF dengan ukuran layar yang sesuai, dan gambar utama paling banyak 150 KB. Gambar di bawah layar dimuat saat dibutuhkan.
- Paling banyak dua berkas huruf, disajikan dari situs sendiri. Teks langsung tampil dengan huruf bawaan.
- Berkas statis memakai nama yang berubah menurut isinya dan disimpan peramban selama setahun. Kunjungan berikutnya tidak mengunduhnya lagi lewat internet rumah.
- Tombol menunjukkan sedang diproses begitu ditekan, tetapi keberhasilan hanya tampil setelah transaksi tuntas.

Aturan koneksi:

- Koneksi dibuka saat proses mulai dan dipakai bergantian. Permintaan yang tidak mendapat koneksi dalam 2 detik ditolak dengan pesan mencoba lagi, karena `pg` menunggu tanpa batas bila tidak diatur ([node-postgres](https://node-postgres.com/apis/pool)). `lock_timeout` juga diusulkan 2 detik.
- Satu aksi memakai satu koneksi. Aksi tidak meminta koneksi kedua saat memegang yang pertama, supaya pool tidak saling menunggu. Pekerja memakai paling banyak dua koneksi dari pool bot.
- Kunci satu instans memakai koneksi langsung yang selalu terbuka. Kunci ini tidak bertahan lewat PgBouncer dalam mode transaksi. Gerbang ADR-010 aman karena berlaku per transaksi.
- PgBouncer belum dipakai. Tinjau bila jumlah pool semua proses mendekati 30.

Uji [TASK-057](../../drafts/uji-transaksi/HASIL.md#beban-laptop) di laptop dengan 100 akun mendukung pool 10: p95 aksi 46,1 ms, dibandingkan 58,7 ms pada pool 5 dan 50,2 ms pada pool 20. Kontainer PostgreSQL memakai paling banyak 264 MiB. Uji itu memakai tabel sederhana dan belum membuktikan NFR-001.

## 14. Jalur saat pemain bertambah

| Tahap | Tanda | Perubahan |
|---|---|---|
| 1. Satu bot dan satu situs | Rilis pertama | Rancangan dokumen ini |
| 2. Pekerja terpisah | Pekerja mengganggu NFR-001, atau antrian tertinggal lebih dari 5 menit | Jalankan berkas pekerja sebagai kontainer sendiri |
| 3. Beberapa shard | Discord mewajibkannya, atau satu koneksi tidak lagi memenuhi NFR-001 | Pakai ShardingManager. Kunci instans dipindahkan dari bot ke tiap shard. Hitung ulang pool, atau pasang PgBouncer |
| 4. Beberapa mesin | Mesin terbesar sesuai anggaran tidak cukup | ADR baru dan perubahan constraint satu mesin |

Hal yang sudah disiapkan: tidak ada keadaan permainan di memori, waktu berasal dari PostgreSQL, batas permintaan dihitung bersama di PostgreSQL, dan pesan keluar membawa server tujuan. Hal yang akan menyulitkan: menyimpan cerita di memori, memakai cache anggota Discord untuk keputusan, dan menganggap pekerja selalu satu proses dengan bot. Ketiganya dilarang.

## 15. Keputusan yang belum ada

| Keputusan | Ruang yang disediakan |
|---|---|
| OQ-012, bonus di server PO | PO menunda bonus sampai ada data uji (2026-12-31 20:05), sehingga langkah bonus tidak dibuat pada rilis pertama. Setiap aksi dari Discord tetap mencatat ID server. Bonus nanti menjadi langkah terpisah dengan sumber ledger sendiri dan batas menurut RSK-017. Aksi situs tidak memiliki server |
| CR-015, menambahkan Redis nanti | Antrian dan batas permintaan hanya berada di `platform`, sehingga dapat dipindahkan ke Redis tanpa mengubah `game-core` |
| OQ-126, daftar tombol fitur | Tiap aksi membawa kelompok fitur. Daftar kelompok ditetapkan sebelum Gate 7 |
| OQ-128, salinan cadangan | Tujuan salinan hanya nilai konfigurasi |
| OQ-011, akses audit yang lebih luas | Pembacaan log memakai izin sendiri |

Dua bagian masih perlu dibuktikan sebelum rancangan rincinya selesai:

- FR-154 mensyaratkan pengundang adalah pemilik server. Peristiwa bot masuk server tidak menyebut pengundangnya. Phase 8 dan 9 perlu menguji pemasangan lewat OAuth2 situs, yang memberi identitas pengundang dan server, atau pembacaan audit log Discord, yang memerlukan izin tambahan.
- Pola transaksi sudah lolos [TASK-057](../../drafts/uji-transaksi/HASIL.md). Pembukaan pekan dan penundaan tenggat diuji di [TASK-064](../ai/tasks/TASK-064-periksa-pekan-dan-tenggat.md#hasil-diisi-pelaksana), dan perbaikannya sudah masuk ADR-010 dan ADR-011. Keduanya juga lolos uji beban di [TASK-065](../ai/tasks/TASK-065-uji-beban-pekan-dan-sinyal.md#hasil-diisi-pelaksana). Pembukaan pekan kemudian dihapus lewat ADR-017. Yang tersisa adalah listrik laptop yang putus di Phase 16.

## 16. Penerusan

| Fase | Yang dipakai dari dokumen ini |
|---|---|
| 6, data | §7 sampai §9, ADR-003, ADR-004 dan ADR-010 sampai ADR-012 |
| 7, ekonomi | §11 dan §15 |
| 8, kontrak | §4 sampai §8 |
| 9, keamanan | §8, §10 dan §11, serta ADR-008, ADR-014 dan ADR-016 |
| 10, tampilan | Kode hasil pada §5, penundaan respons pada §7 dan batas SRS §8 |
| 11, standar | §5, ADR-002 dan ADR-009 |
| 16 dan 17, operasi | §10, §12 dan §13, ADR-006, ADR-007, ADR-014 dan ADR-015 |
