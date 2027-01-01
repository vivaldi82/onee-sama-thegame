| Field | Nilai |
|---|---|
| Document ID | OS-UX-002 |
| Title | Command Catalogue |
| Version | 0.9 |
| Status | Draft |
| Owner | Vivaldi (Product Owner) |
| Created | 2026-12-31 |
| Last Updated | 2027-01-01 |
| Approved By | Belum ada |
| Related ADR | Belum ada |
| Related CR | CR-016, CR-017 dan CR-021 sampai CR-024. CR-019 belum ditulis |
| Supersedes | Tidak ada |

# Katalog command rilis pertama

## 1. Aturan bersama

- Kedudukan draf dan arti penanda mengikuti [OS-UX-001 bagian 1](OS-UX-001_Discord-UX-Specification.md#1-kedudukan-draf).
- Nama command, subcommand dan opsi memakai bahasa Inggris (OQ-130). Deskripsi dan pesan tetap memakai bahasa Indonesia sebagai bahasa utama (OQ-020). Discord dapat menampilkan nama lain menurut bahasa aplikasinya, tetapi pilihan itu terpisah dari bahasa permainan pada FR-010.
- Semua command memerlukan server yang disetujui (FR-154) dan tunduk pada batas SEC-009, termasuk command yang hanya membaca. Perubahan yang dilakukan pemain di situs berbagi jatah yang sama. Penolakan karena batas ini menyebut sisa tunggu.
- Setiap command ditunda secara pribadi lebih dahulu. Kolom Jawaban sukses menyebut tempat hasil akhirnya tampil. Urutannya ada di [OS-UX-001 bagian 3](OS-UX-001_Discord-UX-Specification.md#3-siapa-yang-melihat-jawaban-bot).
- Tidak ada command khusus admin. Tindakan Owner berada di aplikasi Owner ([CR-016](../15-change-requests/CR-016-aplikasi-owner-terpisah.md)).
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
| `/quest` | Melihat target, mengisi titipan dan mengambil hadiah | Harian | Ya untuk mengambil hadiah hari pertama | Tidak | Pribadi |
| `/profile` | Melihat perkembangan | Dasar | Tidak | Tidak | Pribadi |
| `/bag` | Melihat dan mengatur barang | Dasar | Tidak | Tidak | Pribadi |
| `/request` | Meminta barang atau memenuhi permintaan | Jual beli | Tidak | Tidak | Pribadi |
| `/shop` | Membeli barang umum, bekal belajar, koleksi dan hiasan | Jual beli | Tidak | Tidak | Pribadi |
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
| Penolakan | Sudah memilih profesi, termasuk dari server lain. Akun dibatasi, maintenance |
| Setelahnya | Profil yang sudah selesai melihat langkah berikutnya |
| Sumber | FR-011, FR-016, FR-041, FR-102 |

### `/work`

| Hal | Rancangan |
|---|---|
| Deskripsi | Bekerja sesuai profesimu untuk mendapat uang dan EXP |
| Opsi | Tidak ada |
| Isi | Upah, dua EXP, tambahan hitungan kerja dan cerita bila muncul. Jumlah hitungan yang dimiliki tampil di jawaban pribadi |
| Penolakan | Profesi belum dipilih, jeda, energi kurang, akun dibatasi, fitur mati, maintenance |
| Setelahnya | Jawab cerita, Kerja lagi atau Lihat keadaanku |
| Sumber | FR-002, FR-007, FR-017, FR-045, FR-060 |

### `/craft`

| Hal | Rancangan |
|---|---|
| Deskripsi | Buat barang dari profesi aktifmu |
| Opsi | `item` wajib dengan saran otomatis. `amount` opsional untuk produksi massal |
| Isi | Satu pelaksanaan produksi dasar langsung berjalan. Lainnya, termasuk produksi dasar secara massal, menampilkan pratinjau |
| Penolakan | Profesi sudah berganti, tahap terkunci, level kurang, bahan atau alat kurang, cabang, tahap atau asal tidak sah, mutu alat kurang untuk pekerjaan lanjutan, jumlah massal tidak sah, sisa pemakaian alat tidak cukup, jeda, energi, akun, fitur mati, maintenance |
| Setelahnya | Buat lagi, Jual hasil atau Jawab cerita |
| Sumber | FR-008, FR-027, FR-028, FR-030, FR-035, FR-036, FR-046, FR-052, FR-053, FR-073 |

Saran otomatis memuat enam pekerjaan graf untuk satu profesi, yaitu dua cabang pada tiga tahap. Builder mendapat tiga tambahan: kit kerja, peningkatan bengkel dan paket perawatan. Paling banyak sembilan pilihan tampil.

Jawaban pribadi menyebut permintaan pekerjaan Onee-sama yang bertambah. Satu pekerjaan hanya dihitung untuk satu permintaan (FR-074). Pemain memilihnya lewat `/request browse`.

`amount` adalah jumlah pelaksanaan resep, bukan jumlah unit hasil. Pada tingkat Beginner isinya hanya boleh satu. Pada tingkat Intermediate, jumlah lebih dari satu berlaku untuk resep dasar dan lintas profesi sampai `JUMLAH_MASSAL`. Opsi ini tidak berlaku untuk barang tambahan Builder.

### `/market`

| Subcommand | Opsi | Isi |
|---|---|---|
| `browse` | `item`, `stage` opsional | Daftar penawaran dan tombol Beli paket ini. Hasil lanjutan menyebut tingkatnya |
| `sell` | `item`, `amount`, `price` wajib | Pratinjau paket, potongan pasar dan uang bersih |
| `mine` | Tidak ada | Penawaran aktif, masa tersisa dan tombol Tarik |

Penolakan: saldo kurang, paket berubah atau habis, milik sendiri, barang terkunci atau terikat, stok bebas kurang, harga pecahan, harga tidak di atas potongannya, pekerjaan lanjutannya belum terbuka, batas penawaran, akun, fitur mati, maintenance. Sumber: FR-009, FR-018 sampai FR-020, FR-077, FR-078.

Penawaran milik sendiri tetap dapat ditarik saat hanya fitur pasar yang dimatikan. Penarikan ditolak saat maintenance atau akun dibatasi. Barangnya tetap tersisih dengan aman.

### `/quest`

| Hal | Rancangan |
|---|---|
| Deskripsi | Lihat target hari ini dan ambil hadiahmu |
| Opsi | Tidak ada |
| Isi | Quest pemula, target harian, titipan hari ini, hadiah tujuh hari dan jumlah permintaan Onee-sama yang terbuka |
| Tombol | Pilih barang titipan, Cari barang titipan di pasar, Ganti profesi titipan, Ambil hadiah harian tanggal n, Ambil hadiah hari ke-n, Lihat permintaan Onee-sama |
| Penolakan | Target belum tercapai, belum bekerja hari ini, hari sudah berganti, sudah diambil, tujuh hadiah sudah selesai, titipan sudah diisi, barang titipan tidak sah, akun, fitur mati, maintenance |
| Sumber | FR-009, FR-102 sampai FR-104, FR-106, FR-107, FR-159 |

Hak hadiah harian tidak hangus, sehingga beberapa hak dapat siap bersamaan. Setiap hak tampil di baris sendiri dengan tanggal dan profesi yang akan menerima EXP. Pemain memilih mana yang diambil lebih dahulu. Kemajuan target hari ini tampil terpisah. Target harian hanya menghitung pekerjaan graf, bukan `/work`.

Hadiah tujuh hari memerlukan satu pekerjaan graf atau `/work` pada tanggal WIB yang sama dengan klaimnya. Resep tambahan Builder tidak dihitung. Tanggal, urutan dan profesi diperiksa lagi saat klaim. Hadiah hari pertama menyebut barang untuk profesi yang sedang aktif sebelum pemain mengambilnya. Setelah hadiah ketujuh, bagian ini hilang.

Titipan tampil setelah quest pemula selesai. Alurnya ada di [OS-UX-001 bagian 8.5](OS-UX-001_Discord-UX-Specification.md#85-titipan-harian). Titipan ditempatkan di `/quest` supaya jumlah command tidak bertambah. Penempatan ini usulan Claude. Setelah keenam benda set bulan ini penuh, pilihan hadiahnya berisi benda dari set lama yang belum penuh (CR-024).

### `/profile`

| Hal | Rancangan |
|---|---|
| Deskripsi | Lihat perkembangan pemain |
| Opsi | `player` opsional |
| Isi milik sendiri | Data publik, saldo, energi, hitungan kerja, jeda, semua cerita yang masih terbuka, bonus yang ditahan, EXP tertahan, pencapaian ujian tiap profesi dan ruang belajar |
| Isi pemain lain | Level pemain, profesi aktif, level dan tingkat profesi, gelar, kosmetik dan benda koleksi |
| Tombol | Bagikan profil publik, Jawab cerita, Atur hiasan |
| Sumber | FR-001, FR-010, FR-012, FR-007, FR-022, FR-069, FR-071, FR-108, FR-109 |

Atur hiasan membuka daftar semua hiasan milik pemain, termasuk yang sudah tidak dijual di Toko. Pemain memasang atau melepasnya di sana tanpa biaya (GAME-715). Tombol Pasang di profil dan Pakai di profil dari `/shop` membuka daftar yang sama dengan hiasan itu sudah terpilih.

### `/bag`

| Subcommand | Opsi | Isi |
|---|---|---|
| `view` | `category` opsional | Bahan, alat dan kosmetik. Rincian unit memuat pembuat, tahap, mutu, seri, sisa pemakaian, ikatan dan kunci |
| `lock` | `item`, `amount` | Mengunci barang bebas |
| `unlock` | `item`, `amount` | Membuka kunci tanpa mengubah ikatan |
| `split` | `item`, `amount` | Memisahkan sebagian tumpukan |
| `merge` | `item` | Menyatukan tumpukan bahan atau barang habis pakai yang cocok |

Tumpukan cocok bila jenis, cabang, tahap, tingkat, pembuat, asal, kegunaan dan ikatannya sama. Alat dan struktur tidak pernah menyatu, karena tiap unit punya kondisi dan riwayat sendiri. Penggabungan untuk menaikkan mutu (FR-031) belum masuk rilis pertama dan tidak memakai kata yang sama di layar.

Penolakan: barang sedang ditawarkan, jumlah bukan angka bulat, melebihi stok bebas, tumpukan tidak cocok, barang sudah habis atau bukan milik pemain, alat berada di ruang belajar, maintenance. Benda koleksi dari titipan dan Toko tampil di profil, bukan di tas, karena tidak dapat dipindahkan atau dipakai. Temuan belum masuk rilis pertama. Sumber: FR-023 sampai FR-026, FR-032, FR-036, FR-156.

### `/request`

| Subcommand | Opsi | Isi |
|---|---|---|
| `browse` | `item` opsional | Permintaan Onee-sama lebih dahulu, lalu permintaan pemain. Tombol Penuhi permintaan ini |
| `post` | `item`, `stage`, `amount`, `payment` wajib. `min-quality` wajib untuk alat dan struktur, dan ditolak untuk barang tanpa mutu. `level` wajib untuk hasil lanjutan, dengan satu pilihan yaitu 1 | Pratinjau bayaran yang ditahan, potongan yang ditanggung pemenuh dan masa berlaku |
| `mine` | Tidak ada | Permintaan aktif dan tombol Tarik |

Bot mengisi unit yang cocok secara otomatis bila tidak ada pilihan lain. Bila ada beberapa alat yang memenuhi syarat, pemain memilih unitnya sampai jumlahnya lengkap.

Permintaan Onee-sama ada dua jenis. Permintaan barang mengambil barang sah buatan pemain. Permintaan pekerjaan menghitung pekerjaan graf pemain dan memberi hadiah setelah jumlahnya tercapai. Hadiah Onee-sama tidak dipotong. Alat yang sudah pernah dipakai tidak diterima (FR-087).

Bila lebih dari satu permintaan cocok dengan pekerjaan pemain, yang paling dulu berakhir dihitung. Tombol Hitung untuk ini memilih permintaan lain sebelum pemain bekerja. Pilihan berlaku sampai diubah, atau sampai permintaannya terpenuhi atau ditutup (usulan sementara, OQ-171). Pekerjaan yang sudah terhitung tidak ikut pindah.

Permintaan sendiri dapat ditarik saat hanya fitur ini yang dimatikan, dengan syarat yang sama seperti `/market`.

Penolakan: syarat barang tidak cocok, jumlah tidak lengkap, milik sendiri, alat sudah pernah dipakai untuk permintaan Onee-sama, kuota habis, permintaan sudah ditutup, sudah pernah memenuhi permintaan Onee-sama itu, Owner atau staf ikut serta, mutu minimal belum diisi, pekerjaan lanjutannya belum terbuka, bayaran tidak di atas potongannya, batas permintaan, akun, fitur mati, maintenance. Sumber: FR-074, FR-082, FR-083, FR-085 sampai FR-087.

### `/shop`

| Hal | Rancangan |
|---|---|
| Deskripsi | Beli barang umum, bekal, koleksi dan hiasan |
| Opsi | `section`: barang, bekal, koleksi atau hiasan |
| Isi | Harga, sisa jatah hari ini dan keterangan bahwa barang umum tidak berlaku untuk ujian, pekerjaan lanjutan, permintaan atau titipan Onee-sama. Koleksi menyebut set dan tanggal pergantiannya. Hiasan menyebut bahwa barangnya terikat pada akun. Pembelian memakai satu konfirmasi |
| Penolakan | Jatah habis, jumlah melebihi sisa jatah atau tingkat tertinggi, saldo kurang, bekal hari ini sudah dipakai, benda sudah di tingkat tertinggi, hiasan sudah dimiliki (UC-027), akun, fitur mati, maintenance |
| Sumber | FR-021, FR-022, FR-079, FR-160 |

Tahap barang umum setara dasar. Daftar pastinya mengikuti konfigurasi Phase 7 dan tidak memuat alat atau struktur.

### `/profession`

| Subcommand | Opsi | Isi |
|---|---|---|
| `view` | `profession` opsional | Level, tingkat, pekerjaan, pemasok dan pembeli |
| `switch` | `profession` wajib | Biaya, jeda sesudahnya dan progres yang tersimpan |

Memilih profesi yang sudah aktif hanya memberi tahu keadaannya, tanpa biaya atau jeda (OQ-146). Penolakan: jeda pindah, saldo kurang, perpindahan lain sudah berhasil, akun, maintenance. Pemain tanpa profesi diarahkan ke `/start`. Sumber: FR-012, FR-040, FR-041.

### `/exam`

| Hal | Rancangan |
|---|---|
| Deskripsi | Hadapi ujian Onee-sama |
| Opsi | Tidak ada. Cabang dipilih dari dua tombol |
| Isi | Syarat, masukan sah, energi, hasil kelulusan, pencapaian dan EXP tertahan yang masuk |
| Penolakan | Level belum cukup, sudah lulus, masukan tidak sah, barang jadi dipakai sebagai pengganti pekerjaan ujian, alat atau mutunya kurang, jeda, energi, akun, maintenance |
| Sumber | FR-027, FR-053, FR-070, FR-071, FR-108 |

### `/workshop`

| Subcommand | Opsi | Isi |
|---|---|---|
| `view` | Tidak ada | Tingkat bengkel. Untuk tiap kelompok pekerjaan: sisa hitungan tambahan biasa, hitungan perawatan dan tanda siap |
| `upgrade` | Tidak ada | Memakai satu peningkatan bengkel |
| `maintain` | `group` dengan saran otomatis | Memakai satu paket untuk kelompok yang memenuhi ambang |

Paket yang sudah dipakai menunggu sampai satu resep di kelompok itu tidak mendapat tambahan biasa. Saat itu satu unit tambahan terbit dan hitungan perawatannya kembali nol. Kelompok lain tidak berubah.

Penolakan: barang tidak ada, bengkel sudah maksimal, bengkel belum maksimal untuk perawatan, hitungan belum cukup, kelompok sudah siap, akun, maintenance. Sumber: FR-034, FR-054, FR-055.

### `/practice`

| Hal | Rancangan |
|---|---|
| Deskripsi | Belajar dari satu barang buatan profesi lain |
| Opsi | `item` opsional |
| Isi | Penawaran satuan yang sah, harga, hitungan, energi, potongan pasar, EXP pemain dan nasib barang |
| Penolakan | Quest pemula belum selesai, barang tidak memenuhi syarat praktik, harga, unit atau biaya hitungan berubah, hitungan, energi atau saldo kurang, jeda, akun, fitur mati, maintenance |
| Sumber | FR-003, FR-004, FR-026, FR-075 |

### `/settings`

| Hal | Rancangan |
|---|---|
| Deskripsi | Atur bahasa, tampilan profil dan pemberitahuan |
| Opsi | Tidak ada |
| Isi | Menu bahasa, gelar dan kosmetik yang dimiliki, serta pemberitahuan transaksi. Gelar dan kosmetik memiliki pilihan Tanpa gelar dan Tanpa kosmetik untuk melepasnya |
| Sumber | FR-010, FR-022, FR-084, FR-109 |

### `/report`

| Subcommand | Isi | Tersedia bagi |
|---|---|---|
| `complaint` | Formulir jenis masalah dan cerita | Semua pemain, termasuk yang dibekukan |
| `appeal` | Sanksi yang sedang berlaku dan formulir alasan. Pada blokir permanen, formulir menyebut bahwa banding hanya dapat diajukan satu kali untuk tiap keputusan. Bila ada beberapa keputusan, pemain memilih salah satunya lebih dahulu (OQ-169) | Pemain yang ditangguhkan dan pemain yang diblokir permanen. Banding atas penangguhan tetap ditinjau setelah masanya berakhir |

Penolakan: tidak ada sanksi yang dapat diajukan banding, banding atas blokir permanen yang sama sudah pernah diputuskan atau masih ditinjau (GAME-822). Sumber: FR-115 sampai FR-118. Saat maintenance, keduanya diterima dan ditindak setelah maintenance selesai (OQ-137, FR-150). Bot membalas dengan `akun.keluhan_diterima_maintenance` untuk keluhan, `akun.banding_diterima_maintenance` untuk banding atas penangguhan dan `akun.banding_blokir_maintenance` untuk banding atas blokir permanen. Banding kedua atas blokir yang sama dijawab dengan `akun.banding_blokir_sudah`.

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
| Bukti bahwa penundaan pribadi dan pesan umum terpisah berjalan | Uji coba di Discord sebelum OS-UX-001 disetujui |
| Isi pilihan yang memakai angka ekonomi | Phase 7 |

OQ-137 sudah diputuskan. OQ-144 dan OQ-146 dicatat di [OS-UX-001 bagian 14](OS-UX-001_Discord-UX-Specification.md#14-keputusan-dan-pertanyaan-terbuka).
