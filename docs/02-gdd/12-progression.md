# Bab 12 · Progression

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Level pemain mencatat kemajuan akun. Tahap profesi menunjukkan pekerjaan yang sudah dapat dilakukan pemain dalam profesi itu.

## Aturan inti

GAME-441 EXP pemain dan EXP tiap profesi terpisah. Saat pemain pindah, progres profesi lama tersimpan dan hanya profesi aktif yang dapat digunakan (GAME-016, OQ-002).

GAME-442 Quest menjadi jalur progres utama. Aksi dasar, `work`, latihan, praktik, pekerjaan lanjutan, achievement dan event juga memberi EXP. Sketsa, galeri dan pameran hanya memberi poin koleksi (OQ-025, CR-002, USULAN, CR-005). Quest disebut jalur utama bila quest harian dan titipan memberi sedikitnya 40% EXP profesi pemain reguler sampai level 25 (PO 2027-01-01, OQ-087, CR-024).

GAME-443 `work` memberi EXP pemain dan profesi aktif. Latihan GAME-239 hanya menambah EXP profesi itu. Praktik hanya memberi EXP pemain. Pekerjaan dasar, lintas profesi pada graf dan pekerjaan lanjutan memberi EXP profesi aktif pelaksana (GAME-214, GAME-215, OQ-037, CR-002, USULAN, CR-005).

GAME-444 Quest harian dan mingguan memberi EXP pemain dan EXP profesi aktif, agar quest tetap menjadi jalur kemajuan utama. Ujian memberi EXP profesi aktif. Quest pemula, achievement dan event memberi EXP pemain saja. Titipan GAME-706 memberi EXP pemain dan EXP profesi aktif (USULAN, OQ-025, OQ-037, CR-003, CR-021).

GAME-445 Setiap sumber progres biasa memberi `EXP_SUMBER` pada jalur yang dituju, dibedakan per tahap barang untuk praktik dan terpisah untuk latihan. EXP praktik dengan alat buatan Blacksmith lebih besar daripada barang lain pada tahap yang sama. Bonus cerita mengikuti GAME-233 dan GAME-234. Level naik saat EXP kumulatif mencapai `AMBANG_EXP` berikutnya, dengan selisih ambang yang meningkat hingga `LEVEL_MAKSIMUM` tiap jalur (USULAN, CR-005, CR-021).

GAME-446 Saat level profesi mencapai `LEVEL_RESEP`, resep tersedia bila tahapnya juga terbuka. Level pemain tampil di profil sebagai gengsi dan hanya dipakai untuk mencocokkan lawan pencurian GAME-644 (PO 2026-12-24. Syarat `LEVEL_RESEP`: USULAN).

GAME-447 Setelah memilih profesi, pemain memulai early game dengan pekerjaan dasar. Quest pemula tersedia sejak awal dan membukakan produksi lintas profesi setelah selesai. Keberhasilan produksi itu untuk pertama kali membuka mid game (PO 2026-12-24. Batas mid game: USULAN).

GAME-448 Setiap profesi memiliki tingkat keahlian Beginner, Intermediate, Advance, Master lalu Legendary (PO 2026-12-23, OQ-060, CR-003). Gerbangnya berada di level profesi 25, 50, 75 dan 100 (PO 2026-12-23). Tingkat ditentukan oleh ujian terakhir yang lulus, bukan oleh level (USULAN, GAME-449).

GAME-449 Naik ke tingkat keahlian berikutnya memerlukan kelulusan ujian lisensi dari Onee-sama (PO 2026-12-23, CR-003). Setiap ujian memuat pekerjaan lanjutan dengan semua masukan wajib buatan pemain lain (OQ-029, GAME-208).

GAME-458 Setelah pemain lulus, EXP tertahan langsung menaikkan level ke level yang sesuai (PO 2026-12-23, OQ-060, CR-003). Kenaikan itu berhenti di gerbang berikutnya, dan sisanya kembali tertahan (PO 2026-12-24). Setelah lulus gerbang 100, level tetap di `LEVEL_MAKSIMUM` dan seluruh EXP profesi berikutnya tetap dihitung dan disimpan. Kelebihan itu belum memiliki kegunaan (PO 2026-12-30, OQ-086, CR-008).

GAME-459 Tingkat keahlian menentukan bahan tingkat lanjut yang dapat dibuat pemain dalam profesi itu (PO 2026-12-23, OQ-060, CR-003). Pembagiannya mengikuti tabel di bawah (PO 2026-12-23).

GAME-460 Pekerjaan di atas tingkat keahlian pemain gagal tanpa konsumsi, kecuali pekerjaan yang sedang diujikan (USULAN, CR-003).

GAME-461 Pekerjaan lanjutan tingkat 2 dan 3 memakai masukan tingkat tepat di bawahnya buatan pemain lain, melalui sepuluh jalur yang sama di Bab 09. Masukan dengan tingkat lebih rendah atau lebih tinggi ditolak (PO 2026-12-25, CR-003).

GAME-462 `AMBANG_EXP` profesi disusun agar waktu kumulatif menuju level tumbuh menurut kuadrat level. Dengan ritme bermain biasa, level 25 tercapai setelah `WAKTU_GERBANG`, level 50 setelah empat kali waktu itu, level 75 setelah sembilan kali dan level 100 setelah enam belas kali (PO 2026-12-23, CR-003).

GAME-463 Pekerjaan dengan tingkat lebih tinggi memberi EXP lebih besar per energi, sehingga ambang yang membesar tidak menuntut energi harian tambahan (USULAN, CR-003).

GAME-464 Pemain dapat membuat barang pada tingkat keahliannya dan semua tingkat di bawahnya. Barang graf yang tingkatnya di bawah keahlian pemain dapat dibuat massal, sampai `JUMLAH_MASSAL` dalam satu aksi, dan hasilnya dapat dijual di pasar (PO 2026-12-24). Satu barang dalam produksi massal berarti satu kali menjalankan resep dengan keluaran `JUMLAH_HASIL` (PO 2026-12-27, USULAN, CR-005).

GAME-465 Produksi massal hanya menghemat waktu. Bahan dan energi tetap dihitung per barang, sedangkan jeda kerja hanya berlaku sekali per aksi (PO 2026-12-24, RSK-002). Keausan, EXP dan undian mutu juga dihitung per barang. Jika bahan, energi atau daya tahan alat tidak cukup untuk seluruh jumlah yang diminta, aksi ditolak tanpa konsumsi (USULAN. Daya tahan alat: PO 2026-12-25). Daya tahan dianggap cukup bila alat masih memiliki sisa di atas nol saat barang terakhir mulai dibuat, sama seperti pemakaian terakhir pada pekerjaan biasa (PO 2026-12-26, GAME-163).

GAME-466 Satu aksi produksi massal dihitung sebagai satu pekerjaan untuk kesempatan pameran, target quest harian, quest mingguan, event dan permintaan Onee-sama, serta untuk satu undian kejadian menurut `PELUANG_KEJADIAN`, berapa pun jumlah barangnya (PO 2026-12-25, GAME-232, GAME-553, GAME-684, GAME-697, GAME-763, USULAN, CR-005). Pekerjaan itu dihitung untuk satu permintaan Onee-sama saja, menurut GAME-553 (USULAN, CR-023).

GAME-467 Pada produksi massal, efek spesialti dan barang langka berefek berlaku per barang, sama seperti bila setiap barang dibuat satu per satu. `BONUS_HASIL`, `BONUS_EXP` dan `BONUS_EXP_LANGKA` diberikan untuk tiap barang, `PELUANG_HEMAT` diundi untuk tiap barang, dan barang langka berefek aus untuk tiap barang (PO 2026-12-26, GAME-149, GAME-153, GAME-402, GAME-405). Jika barang langka itu kehabisan daya tahan di tengah aksi, efeknya tidak berlaku bagi barang berikutnya dan aksi tetap selesai (USULAN). Tambahan bengkel mengikuti GAME-349 (USULAN, CR-005).

| Tingkat keahlian | Rentang level yang lazim | Ujian untuk masuk | Yang terbuka |
|---|---|---|---|
| Beginner | 0–25 | Tidak ada | Pekerjaan dasar dan lintas profesi |
| Intermediate | 26–50 | Level 25 | Pekerjaan lanjutan tingkat 1 |
| Advance | 51–75 | Level 50 | Pekerjaan lanjutan tingkat 2 dan boss |
| Master | 76–100 | Level 75 | Pekerjaan lanjutan tingkat 3 |
| Legendary | 100 | Level 100 | Mahakarya |

GAME-468 Setelah quest pemula, pemain dengan profesi aktif boleh memilih praktik di Discord dengan membeli satu unit hasil graf profesi lain melalui penawaran satuan pemain lain. Praktik menerima tahap dasar, lintas profesi dan lanjutan tingkat 1 sampai 3. Kegagalan produksi bukan syarat. Praktik tidak menggantikan resep, ujian, EXP profesi atau target pekerjaan graf (USULAN, CR-005).

GAME-469 Praktik memakai `KERJA_PRAKTIK` hitungan GAME-240 atau `KERJA_SURPLUS` yang positif dan lebih kecil bila stok mencapai `STOK_SURPLUS`. Hitung unit yang memenuhi syarat asal dan tersedia dalam penawaran satuan global untuk jenis, cabang, tahap dan tingkat yang sama tepat sebelum pembelian, termasuk unit terpilih. Kecualikan penawaran sendiri, barang tidak sah dan penawaran kedaluwarsa. Periksa stok saat konfirmasi dan penyelesaian. Jika harga, unit atau biaya hitungan berubah, tolak tanpa transaksi (USULAN, CR-005).

GAME-470 Praktik menghabiskan bahan atau barang habis pakai dan menyimpan perlengkapan atau struktur utuh di ruang belajar pribadi menurut GAME-096. Berikan `EXP_SUMBER` pemain yang meningkat dari dasar hingga tingkat lanjutan tertinggi. Pada level pemain maksimum, tidak ada uang atau hadiah pengganti (USULAN, CR-005).

GAME-471 Pembayaran praktik, potongan pasar, penerimaan unit, pemakaian atau pengikatan, hitungan kerja, energi, jeda dan EXP berlaku bersama sekali. Kekurangan salah satu syarat membatalkan semuanya. Pembelian biasa tetap terpisah dan tidak memberi EXP. Praktik, sketsa, pengisian galeri, pemasangan perabot, peningkatan bengkel dan aktivasi perawatan hanya berjalan di Discord menurut GAME-001. Pembelian biasa dan tampilan profil tetap tersedia di kedua kanal (USULAN, CR-005).

GAME-472 Setelah quest pemula, pemain dengan profesi aktif boleh membuat sketsa pribadi tanpa membeli barang. Setiap sketsa yang berhasil memberi `POIN_SKETSA` dan membuka satu tempat galeri yang tetap dapat diisi kemudian. Membuat atau mengisi sketsa tidak memicu hadiah pekerjaan (USULAN, CR-005).

GAME-473 Pemilik boleh mengisi tempat kosong sekali dengan satu hasil graf profesi lain yang memenuhi GAME-474. Ia boleh memasangnya dari stok tersedia, termasuk setelah pembelian biasa. Setelah konfirmasi, ikat unit utuh menurut GAME-096 dan berikan `POIN_ILUSTRASI` sesuai tahap sekali. Poin sketsa dan ilustrasi melekat pada profil dan tidak dapat ditukar atau dipindahkan (USULAN, CR-005).

GAME-474 Untuk praktik, galeri, latihan serta bahan dan alat pameran, hanya hasil graf buatan pemain lain yang sah. Tolak unit tanpa pembuat pemain atau tahap, buatan pengguna sendiri, hasil gabungan dengan salah satu asal tanpa pembuat atau buatan pengguna, serta alat yang tidak dapat dipakai. Periksa seluruh asal walaupun barang berpindah tangan atau pengguna berganti profesi (USULAN, CR-005).

## Aturan tepi

GAME-450 Pemain yang belum lulus ujian tetap berada di level gerbang profesi itu dan tetap menerima EXP profesi sebagai EXP tertahan (PO 2026-12-23, OQ-060, CR-003).

GAME-451 Tingkat keahlian, lisensi dan EXP tertahan tersimpan terpisah untuk setiap profesi. Lisensi satu profesi tidak berlaku bagi profesi lain (USULAN, OQ-002, CR-003).

## Kondisi kegagalan

GAME-452 Kekurangan satu jalur pemasok menggagalkan ujian meskipun EXP dari semua sumber melampaui ambang (OQ-029).

GAME-453 Kelulusan satu gerbang tidak membuka gerbang berikutnya, berapa pun EXP yang tertahan (USULAN, CR-003).

## Interaksi dengan sistem lain

GAME-454 Pemain dapat mencapai endgame tanpa pencurian, kompetisi, marriage atau gambling (OQ-026, GAME-011).

GAME-455 Tingkat Legendary membuka endgame profesi itu dan kesempatan membuat Mahakaryanya, tanpa memberikan karya secara otomatis (PO 2026-12-23, OQ-050, CR-002, CR-003).

## Anti-exploit

GAME-456 Klaim ulang hadiah yang sama tidak menambah EXP. Pergantian server tidak membuka jalur progres baru (GAME-002, GAME-014).

GAME-457 Pemain yang menjual kembali hasil sendiri melalui mitra tidak dapat memakainya untuk lulus. Pembeli hasil akhir juga tidak memperoleh kelulusan (OQ-029).

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| EXP pemain | Quest, `work`, praktik, cerita, achievement dan event | Tidak dibelanjakan |
| EXP profesi | Pekerjaan, `work`, latihan, quest dan ujian | Pindah profesi menyimpan progres |
| Masukan ujian | Produksi mitra | Konsumsi dan keausan pada pekerjaan ujian |
| Praktik dan galeri | Barang graf buatan pemain lain | Bahan praktik habis. Alat praktik dan pajangan keluar permanen dari peredaran |
| Poin pribadi | Sketsa dan ilustrasi | Koleksi profil tanpa penukaran |

## Balancing assumption

Bandingkan waktu ke tiap ujian antara pemain yang mengikuti quest dan pemain yang hanya mengejar EXP. Uji juga saat pemasok sepi dan seluruh profesi sudah maksimal (RSK-020, RSK-021).

Hasil pekerjaan lanjutan tingkat 3 tidak menjadi masukan pekerjaan yang lebih tinggi. Uji permintaannya dari ujian, boss, Mahakarya dan pekerjaan lain (GAME-461).

Bandingkan harga dan penjualan barang tingkat rendah buatan pemain baru dengan hasil produksi massal pemain tingkat tinggi. Pemain baru harus tetap dapat menjual hasilnya (GAME-464, GAME-465).

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `EXP_SUMBER` | Poin per sumber dan jalur | Porsi quest dan pekerjaan per sesi |
| `AMBANG_EXP` | EXP kumulatif per level dan jalur | Jumlah sesi menuju level berikutnya |
| `LEVEL_MAKSIMUM` | Level per jalur | Level profesi 100 (CR-003). Level pemain menunggu Phase 7 |
| `WAKTU_GERBANG` | Hari dengan ritme Bersambung | 7 hari (PO 2026-12-23, CR-003), diuji di Phase 7 |
| `JUMLAH_MASSAL` | Barang per aksi menurut selisih tingkat | Energi harian dan pangsa pasar pemain baru, simulasi Phase 7 |
| `LEVEL_RESEP` | Level profesi per resep | Bab 09, akses resep ujian |
| `KERJA_PRAKTIK` | Hitungan work per praktik | Bandingkan laju EXP pemain dengan quest |
| `KERJA_SURPLUS` | Hitungan work saat stok cukup | Uji stok semu dan frekuensi praktik |
| `STOK_SURPLUS` | Unit layak sebelum pembelian | Uji ketersediaan bagi pemakai produksi |
| `POIN_SKETSA` | Poin per sketsa pribadi | Uji minat tanpa pembelian |
| `POIN_ILUSTRASI` | Poin per pajangan menurut tahap | Uji minat dan penarikan stok |

## OPEN QUESTION

OPEN QUESTION: Nilai kurva dan pembagian EXP per sumber menunggu Phase 7.

```text
DIPUTUSKAN PO 2026-12-23: OQ-060 Sejak tahap mana ujian wajib dan bagaimana level berhubungan dengan tahap?
Context : OS-LOOP-002 menyebut tahap lanjut dan endgame. OQ-029 sudah menetapkan syarat semua masukan.
Blocking: Selesai.
Putusan : Setiap profesi memiliki tingkat keahlian Beginner, Intermediate, Advance, Master dan Legendary. Ujian lisensi Onee-sama menjadi gerbang di level profesi 25, 50, 75 dan 100. EXP yang tertahan langsung dipakai setelah lulus (GAME-448–450, GAME-458). Laju EXP dan isi ujian mengikuti CR-003, dengan level 100 setelah 16 minggu bermain biasa.
Impact  : Menyamakan level dengan tahap meloloskan hadiah tanpa kerja sama.
```
