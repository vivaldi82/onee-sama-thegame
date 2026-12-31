| Field | Nilai |
|---|---|
| Document ID | OS-UX-002 |
| Title | Command Catalogue |
| Version | 0.1 |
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
- Nama command memakai bahasa Indonesia, kecuali `/work` yang sudah disebut GDD. Ini USULAN. Discord dapat menampilkan nama lain menurut bahasa aplikasinya, tetapi pilihan itu terpisah dari bahasa permainan pada FR-010.
- Semua command memerlukan server yang disetujui (FR-154) dan tunduk pada batas SEC-009.
- Tidak ada command khusus admin. Tindakan Owner berada di situs.
- Izin seluruh command adalah pemain biasa. Nama izin **menunggu Phase 9**.
- Kolom operasi layanan dan kode kesalahan **menunggu Phase 8**, sehingga tidak diisi dengan nama karangan.
- Pendaftaran command global menunggu Phase 10 selesai.

Satu command dengan beberapa subcommand dihitung sebagai satu command global. Draf ini memakai 16 dari 100 command. Tidak ada command yang mendekati 25 opsi.

## 2. Ringkasan

| Command | Kegunaan | Jenjang di `/bantuan` | Profesi aktif | Memakai energi dan jeda | Jawaban sukses |
|---|---|---|---|---|---|
| `/mulai` | Membuat profil dan memilih profesi pertama | Dasar | Tidak | Hanya saat menekan pekerjaan pertama | Pribadi, hasil kerja umum |
| `/work` | Bekerja untuk uang dan EXP | Harian | Ya | Ya | Umum |
| `/produksi` | Membuat barang | Harian | Ya | Ya | Umum |
| `/pasar` | Membeli dan menjual paket | Harian | Tidak | Tidak | Pribadi |
| `/quest` | Melihat target dan mengambil hadiah | Harian | Ya untuk mengambil hadiah hari pertama | Tidak | Pribadi |
| `/profil` | Melihat perkembangan | Dasar | Tidak | Tidak | Pribadi |
| `/tas` | Melihat dan mengatur barang | Dasar | Tidak | Tidak | Pribadi |
| `/permintaan` | Meminta barang atau memenuhi permintaan | Jual beli | Tidak | Tidak | Pribadi |
| `/toko` | Membeli barang umum dan kosmetik | Jual beli | Tidak | Tidak | Pribadi |
| `/profesi` | Melihat dan berpindah profesi | Lanjutan | Tidak | Tidak | Pribadi |
| `/ujian` | Mengambil ujian level 25 | Lanjutan | Ya | Ya | Umum |
| `/bengkel` | Memasang peningkatan dan perawatan | Lanjutan | Tidak | Tidak | Pribadi |
| `/praktik` | Belajar dari barang profesi lain | Lanjutan | Ya | Ya | Umum |
| `/pengaturan` | Mengatur bahasa, gelar, kosmetik dan pemberitahuan | Dasar | Tidak | Tidak | Pribadi |
| `/keluhan` | Mengirim keluhan atau banding | Masalah akun | Tidak | Tidak | Pribadi |
| `/bantuan` | Menjelaskan command sesuai kebutuhan | Dasar | Tidak | Tidak | Pribadi |

Permintaan Onee-sama yang meminta sejumlah pekerjaan memerlukan pekerjaan dari `/produksi`. Membuka `/permintaan` sendiri tidak memakai energi.

## 3. Rincian

### `/mulai`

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

### `/produksi`

| Hal | Rancangan |
|---|---|
| Deskripsi | Buat barang dari profesi aktifmu |
| Opsi | `barang` wajib dengan saran otomatis. `jumlah` opsional untuk produksi massal |
| Isi | Produksi dasar langsung berjalan. Lainnya menampilkan pratinjau |
| Penolakan | Tahap terkunci, level kurang, bahan atau alat kurang, asal atau mutu tidak sah, jumlah massal tidak sah, jeda, energi, akun, fitur mati |
| Setelahnya | Buat lagi, Jual hasil atau Jawab cerita |
| Sumber | FR-008, FR-027, FR-028, FR-030, FR-035, FR-036, FR-046, FR-052, FR-053, FR-073 |

Saran otomatis memuat enam pekerjaan graf untuk satu profesi, yaitu dua cabang pada tiga tahap. Builder mendapat tiga tambahan: kit kerja, peningkatan bengkel dan paket perawatan. Paling banyak sembilan pilihan tampil.

`jumlah` tidak berlaku untuk barang tambahan Builder. Bagi profesi Beginner, isinya hanya boleh satu.

### `/pasar`

| Subcommand | Opsi | Isi |
|---|---|---|
| `lihat` | `barang`, `tahap` opsional | Daftar penawaran dan tombol Beli paket ini |
| `jual` | `barang`, `jumlah`, `harga` wajib | Pratinjau paket, potongan dan uang bersih perkiraan |
| `jualanku` | Tidak ada | Penawaran aktif, masa tersisa dan tombol Tarik |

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

### `/profil`

| Hal | Rancangan |
|---|---|
| Deskripsi | Lihat perkembangan pemain |
| Opsi | `pemain` opsional |
| Isi milik sendiri | Data publik, saldo, energi, jeda, cerita terbuka dan ruang belajar |
| Isi pemain lain | Profesi aktif, level, tingkat, gelar dan kosmetik |
| Tombol | Bagikan profil publik, Jawab cerita |
| Sumber | FR-001, FR-010, FR-012, FR-022, FR-069, FR-109 |

### `/tas`

| Subcommand | Opsi | Isi |
|---|---|---|
| `lihat` | `kategori` opsional | Bahan, alat dan kosmetik. Rincian unit memuat pembuat, tahap, mutu, seri, sisa pemakaian, ikatan dan kunci |
| `kunci` | `barang`, `jumlah` | Mengunci barang bebas |
| `buka-kunci` | `barang`, `jumlah` | Membuka kunci tanpa mengubah ikatan |
| `pecah` | `barang`, `jumlah` | Memisahkan sebagian tumpukan |

Penolakan: barang sedang ditawarkan, jumlah tidak tersedia, barang bukan milik pemain. Kategori koleksi tidak ditampilkan karena temuan belum masuk rilis pertama. Sumber: FR-023 sampai FR-026, FR-032, FR-036, FR-156.

### `/permintaan`

| Subcommand | Opsi | Isi |
|---|---|---|
| `lihat` | `barang` opsional | Permintaan Onee-sama lebih dahulu, lalu permintaan pemain. Tombol Penuhi permintaan ini |
| `pasang` | `barang`, `tahap`, `jumlah`, `bayaran` wajib. `mutu-minimal` opsional | Pratinjau bayaran yang ditahan dan masa berlaku |
| `permintaanku` | Tidak ada | Permintaan aktif dan tombol Tarik |

Penolakan: syarat barang tidak cocok, jumlah tidak lengkap, milik sendiri, kuota habis, sudah pernah memenuhi permintaan Onee-sama itu, bayaran tidak sah, batas permintaan, akun, fitur mati, maintenance. Sumber: FR-082, FR-083, FR-085 sampai FR-087.

### `/toko`

| Hal | Rancangan |
|---|---|
| Deskripsi | Beli barang umum dan kosmetik |
| Opsi | `bagian`: barang atau kosmetik |
| Isi | Harga, sisa jatah hari ini dan keterangan bahwa barang umum tidak berlaku untuk ujian atau pekerjaan lanjutan |
| Penolakan | Jatah habis, saldo kurang, kosmetik sudah dimiliki, akun, fitur mati, maintenance |
| Sumber | FR-021, FR-022, FR-079 |

Tahap barang umum setara dasar. Daftar pastinya mengikuti konfigurasi Phase 7 dan tidak memuat alat atau struktur.

### `/profesi`

| Subcommand | Opsi | Isi |
|---|---|---|
| `lihat` | `profesi` opsional | Level, tingkat, pekerjaan, pemasok dan pembeli |
| `pindah` | `profesi` wajib | Biaya, jeda sesudahnya dan progres yang tersimpan |

Penolakan: jeda pindah, saldo kurang, profesi sudah aktif, akun, maintenance. Pemain tanpa profesi diarahkan ke `/mulai`. Sumber: FR-012, FR-040, FR-041.

### `/ujian`

| Hal | Rancangan |
|---|---|
| Deskripsi | Hadapi ujian Onee-sama |
| Opsi | Tidak ada. Cabang dipilih dari dua tombol |
| Isi | Syarat, masukan sah, energi dan hasil kelulusan |
| Penolakan | Level belum cukup, sudah lulus, masukan tidak sah, alat kurang, jeda, energi, akun, maintenance |
| Sumber | FR-027, FR-053, FR-070, FR-071 |

### `/bengkel`

| Subcommand | Opsi | Isi |
|---|---|---|
| `lihat` | Tidak ada | Tingkat dan hitungan tiap kelompok pekerjaan |
| `pasang` | Tidak ada | Memakai satu peningkatan bengkel |
| `rawat` | `kelompok` dengan saran otomatis | Memakai satu paket untuk kelompok yang memenuhi ambang |

Penolakan: barang tidak ada, bengkel sudah maksimal, bengkel belum maksimal untuk perawatan, hitungan belum cukup, kelompok sudah siap, akun, maintenance. Sumber: FR-034, FR-054, FR-055.

### `/praktik`

| Hal | Rancangan |
|---|---|
| Deskripsi | Belajar dari satu barang buatan profesi lain |
| Opsi | `barang` opsional |
| Isi | Penawaran satuan yang sah, harga, hitungan, energi, potongan, EXP pemain dan nasib barang |
| Penolakan | Quest pemula belum selesai, penawaran berubah, hitungan, energi, saldo atau jeda kurang, akun, fitur mati, maintenance |
| Sumber | FR-003, FR-004, FR-026, FR-075 |

### `/pengaturan`

| Hal | Rancangan |
|---|---|
| Deskripsi | Atur bahasa, tampilan profil dan pemberitahuan |
| Opsi | Tidak ada |
| Isi | Menu bahasa, gelar yang dimiliki, kosmetik yang dimiliki dan pemberitahuan transaksi |
| Sumber | FR-010, FR-022, FR-084, FR-109 |

### `/keluhan`

| Subcommand | Isi | Tersedia bagi |
|---|---|---|
| `kirim` | Formulir jenis masalah dan cerita | Semua pemain, termasuk yang dibekukan |
| `banding` | Sanksi yang sedang berlaku dan formulir alasan | Pemain yang ditangguhkan |

Sumber: FR-115, FR-116, FR-118. Saat maintenance, keduanya diusulkan tetap diterima karena tidak mengubah nilai. Ini perlu dicocokkan dengan FR-150, yang menolak aksi baru pemain.

### `/bantuan`

| Hal | Rancangan |
|---|---|
| Deskripsi | Lihat cara bermain dan langkah berikutnya |
| Opsi | `topik` opsional |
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
OPEN QUESTION: Apakah nama command memakai bahasa Indonesia, kecuali /work?
Context : Seluruh OS-UX-002.
Blocking: Ya, sebelum OS-UX-002 disetujui
Options : (a) Indonesia dengan /work; (b) semuanya Inggris; (c) semuanya Indonesia, termasuk /kerja
Impact  : Mengganti nama setelah pemain terbiasa membingungkan mereka. Usulan Claude adalah (a), karena /work sudah dipakai di semua dokumen.
```

```
OPEN QUESTION: Apakah keluhan dan banding tetap diterima saat maintenance?
Context : FR-118 tidak menyebut maintenance. FR-150 menolak semua aksi baru pemain.
Blocking: Tidak
Options : (a) diterima; (b) ditolak dengan pemberitahuan
Impact  : (b) menutup jalur bantuan saat gangguan. (a) memerlukan penegasan pada FR-150. Usulan Claude adalah (a).
```
