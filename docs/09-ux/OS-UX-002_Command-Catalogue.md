| Field | Nilai |
|---|---|
| Document ID | OS-UX-002 |
| Title | Command Catalogue |
| Version | 0.2 |
| Status | Draft |
| Owner | Vivaldi (Product Owner) |
| Created | 2026-12-31 |
| Last Updated | 2026-12-31 |
| Approved By | Belum ada |
| Related ADR | Belum ada |
| Related CR | Tidak ada |
| Supersedes | Tidak ada |

# Katalog command rilis pertama

## 1. Aturan bersama

- Kedudukan draf dan arti penanda mengikuti [OS-UX-001 bagian 1](OS-UX-001_Discord-UX-Specification.md#1-kedudukan-draf).
- Nama command, subcommand dan opsi memakai bahasa Inggris (OQ-130). Deskripsi dan pesan tetap memakai bahasa Indonesia sebagai bahasa utama (OQ-020). Discord dapat menampilkan nama lain menurut bahasa aplikasinya, tetapi pilihan itu terpisah dari bahasa permainan pada FR-010.
- Semua command memerlukan server yang disetujui (FR-154) dan tunduk pada batas SEC-009.
- Tidak ada command khusus admin. Tindakan Owner berada di situs.
- Izin seluruh command adalah pemain biasa. Nama izin **menunggu Phase 9**.
- Kolom operasi layanan dan kode kesalahan **menunggu Phase 8**, sehingga tidak diisi dengan nama karangan.
- Pendaftaran command global menunggu Phase 10 selesai.

Satu command dengan beberapa subcommand dihitung sebagai satu command global. Draf ini memakai 16 dari 100 command. Tidak ada command yang mendekati 25 opsi.

## 2. Ringkasan

| Command | Kegunaan | Jenjang di `/help` | Profesi aktif | Memakai energi dan jeda | Jawaban sukses |
|---|---|---|---|---|---|
| `/start` | Membuat profil dan memilih profesi pertama | Dasar | Tidak | Hanya saat menekan pekerjaan pertama | Pribadi, hasil kerja umum |
| `/work` | Bekerja untuk uang dan EXP | Harian | Ya | Ya | Umum |
| `/craft` | Membuat barang | Harian | Ya | Ya | Umum |
| `/market` | Membeli dan menjual paket | Harian | Tidak | Tidak | Pribadi |
| `/quest` | Melihat target dan mengambil hadiah | Harian | Ya untuk mengambil hadiah hari pertama | Tidak | Pribadi |
| `/profile` | Melihat perkembangan | Dasar | Tidak | Tidak | Pribadi |
| `/bag` | Melihat dan mengatur barang | Dasar | Tidak | Tidak | Pribadi |
| `/request` | Meminta barang atau memenuhi permintaan | Jual beli | Tidak | Tidak | Pribadi |
| `/shop` | Membeli barang umum dan kosmetik | Jual beli | Tidak | Tidak | Pribadi |
| `/profession` | Melihat dan berpindah profesi | Lanjutan | Tidak | Tidak | Pribadi |
| `/exam` | Mengambil ujian level 25 | Lanjutan | Ya | Ya | Umum |
| `/workshop` | Memasang peningkatan dan perawatan | Lanjutan | Tidak | Tidak | Pribadi |
| `/practice` | Belajar dari barang profesi lain | Lanjutan | Ya | Ya | Umum |
| `/settings` | Mengatur bahasa, gelar, kosmetik dan pemberitahuan | Dasar | Tidak | Tidak | Pribadi |
| `/report` | Mengirim keluhan atau banding | Masalah akun | Tidak | Tidak | Pribadi |
| `/help` | Menjelaskan command sesuai kebutuhan | Dasar | Tidak | Tidak | Pribadi |

Permintaan Onee-sama yang meminta sejumlah pekerjaan memerlukan pekerjaan dari `/craft`. Membuka `/request` sendiri tidak memakai energi.

## 3. Rincian

### `/start`

| Hal | Rancangan |
|---|---|
| Deskripsi | Mulai perjalananmu dan pilih profesi pertama |
| Opsi | Tidak ada |
| Isi | Sambutan, lima profesi, rincian profesi dan pekerjaan dasar pertama |
| Penolakan | Akun dibekukan, maintenance |
| Setelahnya | Profil yang sudah selesai melihat langkah berikutnya |
| Sumber | FR-011, FR-016, FR-041, FR-102 |

### `/work`

| Hal | Rancangan |
|---|---|
| Deskripsi | Bekerja sesuai profesimu untuk mendapat uang dan EXP |
| Opsi | Tidak ada |
| Isi | Upah, dua EXP, hitungan kerja dan cerita bila muncul |
| Penolakan | Profesi belum dipilih, jeda, energi kurang, akun dibekukan, maintenance |
| Setelahnya | Jawab cerita, Kerja lagi atau Lihat keadaanku |
| Sumber | FR-002, FR-007, FR-017, FR-045, FR-060 |

### `/craft`

| Hal | Rancangan |
|---|---|
| Deskripsi | Buat barang dari profesi aktifmu |
| Opsi | `item` wajib dengan saran otomatis. `amount` opsional untuk produksi massal |
| Isi | Produksi dasar langsung berjalan. Lainnya menampilkan pratinjau |
| Penolakan | Tahap terkunci, level kurang, bahan atau alat kurang, asal atau mutu tidak sah, jumlah massal tidak sah, jeda, energi, akun, fitur mati |
| Setelahnya | Buat lagi, Jual hasil atau Jawab cerita |
| Sumber | FR-008, FR-027, FR-028, FR-030, FR-035, FR-036, FR-046, FR-052, FR-053, FR-073 |

Saran otomatis memuat enam pekerjaan graf untuk satu profesi, yaitu dua cabang pada tiga tahap. Builder mendapat tiga tambahan: kit kerja, peningkatan bengkel dan paket perawatan. Paling banyak sembilan pilihan tampil.

`amount` tidak berlaku untuk barang tambahan Builder. Bagi profesi Beginner, isinya hanya boleh satu.

### `/market`

| Subcommand | Opsi | Isi |
|---|---|---|
| `browse` | `item`, `stage` opsional | Daftar penawaran dan tombol Beli paket ini |
| `sell` | `item`, `amount`, `price` wajib | Pratinjau paket, potongan dan uang bersih perkiraan |
| `mine` | Tidak ada | Penawaran aktif, masa tersisa dan tombol Tarik |

Penolakan: saldo kurang, paket berubah atau habis, milik sendiri, barang terkunci atau terikat, harga tidak di atas biaya, batas penawaran, akun, fitur mati, maintenance. Sumber: FR-009, FR-018 sampai FR-020, FR-077, FR-078.

Penawaran milik sendiri tetap dapat ditarik saat fitur pasar dimatikan. Penarikan ditolak saat maintenance atau akun dibatasi.

### `/quest`

| Hal | Rancangan |
|---|---|
| Deskripsi | Lihat target hari ini dan ambil hadiahmu |
| Opsi | Tidak ada |
| Isi | Quest pemula, target harian, hadiah tujuh hari dan jumlah permintaan Onee-sama yang terbuka |
| Tombol | Ambil hadiah harian, Ambil hadiah hari ke-n, Lihat permintaan Onee-sama |
| Penolakan | Target belum tercapai, belum bekerja hari ini, sudah diambil, akun, fitur mati, maintenance |
| Sumber | FR-009, FR-102 sampai FR-104, FR-106, FR-107 |

Hadiah harian menyebut profesi yang akan menerima EXP. Hadiah hari pertama menyebut barang untuk profesi yang sedang aktif sebelum pemain mengambilnya.

### `/profile`

| Hal | Rancangan |
|---|---|
| Deskripsi | Lihat perkembangan pemain |
| Opsi | `player` opsional |
| Isi milik sendiri | Data publik, saldo, energi, jeda, cerita terbuka dan ruang belajar |
| Isi pemain lain | Profesi aktif, level, tingkat, gelar dan kosmetik |
| Tombol | Bagikan profil publik, Jawab cerita |
| Sumber | FR-001, FR-010, FR-012, FR-022, FR-069, FR-109 |

### `/bag`

| Subcommand | Opsi | Isi |
|---|---|---|
| `view` | `category` opsional | Bahan, alat dan kosmetik. Rincian unit memuat pembuat, tahap, mutu, seri, sisa pemakaian, ikatan dan kunci |
| `lock` | `item`, `amount` | Mengunci barang bebas |
| `unlock` | `item`, `amount` | Membuka kunci tanpa mengubah ikatan |
| `split` | `item`, `amount` | Memisahkan sebagian tumpukan |

Penolakan: barang sedang ditawarkan, jumlah tidak tersedia, barang bukan milik pemain. Kategori koleksi tidak ditampilkan karena temuan belum masuk rilis pertama. Sumber: FR-023 sampai FR-026, FR-032, FR-036, FR-156.

### `/request`

| Subcommand | Opsi | Isi |
|---|---|---|
| `browse` | `item` opsional | Permintaan Onee-sama lebih dahulu, lalu permintaan pemain. Tombol Penuhi permintaan ini |
| `post` | `item`, `stage`, `amount`, `payment` wajib. `min-quality` opsional | Pratinjau bayaran yang ditahan dan masa berlaku |
| `mine` | Tidak ada | Permintaan aktif dan tombol Tarik |

Penolakan: syarat barang tidak cocok, jumlah tidak lengkap, milik sendiri, kuota habis, sudah pernah memenuhi permintaan Onee-sama itu, bayaran tidak sah, batas permintaan, akun, fitur mati, maintenance. Sumber: FR-082, FR-083, FR-085 sampai FR-087.

### `/shop`

| Hal | Rancangan |
|---|---|
| Deskripsi | Beli barang umum dan kosmetik |
| Opsi | `section`: barang atau kosmetik |
| Isi | Harga, sisa jatah hari ini dan keterangan bahwa barang umum tidak berlaku untuk ujian atau pekerjaan lanjutan |
| Penolakan | Jatah habis, saldo kurang, kosmetik sudah dimiliki, akun, fitur mati, maintenance |
| Sumber | FR-021, FR-022, FR-079 |

Tahap barang umum setara dasar. Daftar pastinya mengikuti konfigurasi Phase 7 dan tidak memuat alat atau struktur.

### `/profession`

| Subcommand | Opsi | Isi |
|---|---|---|
| `view` | `profession` opsional | Level, tingkat, pekerjaan, pemasok dan pembeli |
| `switch` | `profession` wajib | Biaya, jeda sesudahnya dan progres yang tersimpan |

Penolakan: jeda pindah, saldo kurang, profesi sudah aktif, akun, maintenance. Pemain tanpa profesi diarahkan ke `/start`. Sumber: FR-012, FR-040, FR-041.

### `/exam`

| Hal | Rancangan |
|---|---|
| Deskripsi | Hadapi ujian Onee-sama |
| Opsi | Tidak ada. Cabang dipilih dari dua tombol |
| Isi | Syarat, masukan sah, energi dan hasil kelulusan |
| Penolakan | Level belum cukup, sudah lulus, masukan tidak sah, alat kurang, jeda, energi, akun, maintenance |
| Sumber | FR-027, FR-053, FR-070, FR-071 |

### `/workshop`

| Subcommand | Opsi | Isi |
|---|---|---|
| `view` | Tidak ada | Tingkat dan hitungan tiap kelompok pekerjaan |
| `upgrade` | Tidak ada | Memakai satu peningkatan bengkel |
| `maintain` | `group` dengan saran otomatis | Memakai satu paket untuk kelompok yang memenuhi ambang |

Penolakan: barang tidak ada, bengkel sudah maksimal, bengkel belum maksimal untuk perawatan, hitungan belum cukup, kelompok sudah siap, akun, maintenance. Sumber: FR-034, FR-054, FR-055.

### `/practice`

| Hal | Rancangan |
|---|---|
| Deskripsi | Belajar dari satu barang buatan profesi lain |
| Opsi | `item` opsional |
| Isi | Penawaran satuan yang sah, harga, hitungan, energi, potongan, EXP pemain dan nasib barang |
| Penolakan | Quest pemula belum selesai, penawaran berubah, hitungan, energi, saldo atau jeda kurang, akun, fitur mati, maintenance |
| Sumber | FR-003, FR-004, FR-026, FR-075 |

### `/settings`

| Hal | Rancangan |
|---|---|
| Deskripsi | Atur bahasa, tampilan profil dan pemberitahuan |
| Opsi | Tidak ada |
| Isi | Menu bahasa, gelar yang dimiliki, kosmetik yang dimiliki dan pemberitahuan transaksi |
| Sumber | FR-010, FR-022, FR-084, FR-109 |

### `/report`

| Subcommand | Isi | Tersedia bagi |
|---|---|---|
| `complaint` | Formulir jenis masalah dan cerita | Semua pemain, termasuk yang dibekukan |
| `appeal` | Sanksi yang sedang berlaku dan formulir alasan | Pemain yang ditangguhkan |

Sumber: FR-115, FR-116, FR-118. Saat maintenance, keduanya diusulkan tetap diterima karena tidak mengubah nilai. Ini perlu dicocokkan dengan FR-150, yang menolak aksi baru pemain.

### `/help`

| Hal | Rancangan |
|---|---|
| Deskripsi | Lihat cara bermain dan langkah berikutnya |
| Opsi | `topic` opsional |
| Isi | Empat command harian, langkah pemain dan menu topik |
| Sumber | OS-UX-001 bagian 10 |

## 4. Hal yang diserahkan ke fase lain

| Hal | Menunggu |
|---|---|
| Nama operasi layanan dan kode kesalahan per command | Phase 8 |
| Nama permission dan pemeriksaannya | Phase 9 |
| Command yang harus menunda respons | Phase 5, dibuktikan lewat pengujian |
| Isi pilihan yang memakai angka ekonomi | Phase 7 |


```
OPEN QUESTION (OQ-137): Apakah keluhan dan banding tetap diterima saat maintenance?
Context : FR-118 tidak menyebut maintenance. FR-150 menolak semua aksi baru pemain.
Blocking: Tidak
Options : (a) diterima; (b) ditolak dengan pemberitahuan
Impact  : (b) menutup jalur bantuan saat gangguan. (a) memerlukan penegasan pada FR-150. Usulan Claude adalah (a).
```
