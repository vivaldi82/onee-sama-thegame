# Bab 18 · Quest

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Quest pemula membiayai pembelian pertama. Quest harian memberi tujuan antarsesi dan ujian Onee-sama mengukur kemampuan memakai pasokan mitra. Titipan dan Toko Onee-sama memberi kegiatan pilihan yang membuat hasil kerja pemain lain terpakai dan uang keluar.

## Aturan inti

GAME-681 Quest pemula menjadi sumber uang pertama dan quest menjadi jalur progres utama (OQ-037, OQ-025).

GAME-682 Pemilihan profesi pertama dan penyelesaian pekerjaan dasar pertama menjadi langkah berurutan tanpa pembelian. Setiap langkah mencairkan `BAGIAN_LANGKAH` dari `HADIAH_QUEST` saat selesai (USULAN, GAME-058).

GAME-683 Total pembayaran seluruh langkah sama dengan hadiah quest pemula. Langkah terakhir membuka produksi lintas profesi dan memberi EXP quest Bab 12 (PO 2026-12-24. Pembagian hadiah: USULAN).

GAME-684 Quest harian meminta penyelesaian `TARGET_HARIAN` pekerjaan graf yang sudah terbuka. Ketika target hari itu tercapai, pemain berhak atas EXP pemain dan EXP profesi aktif sekali per hari, yang cair menurut GAME-705 (USULAN).

GAME-685 Onee-sama membuka ujian lisensi saat level profesi aktif mencapai gerbang 25, 50, 75 atau 100 (PO 2026-12-23, OQ-060, CR-003). Peserta dapat menjalankan resep yang diuji sebelum resep itu terbuka untuk umum (USULAN).

GAME-686 Setiap unit wajib dalam ujian berasal dari produksi lintas profesi atau lanjutan pemain lain sesuai cabang (OQ-029). Ujian level 25 meminta satu pekerjaan lanjutan tingkat 1. Level 50 meminta pekerjaan lanjutan tingkat 1 pada kedua cabang profesi aktif. Level 75 meminta pekerjaan lanjutan tingkat 2 dengan masukan dari sedikitnya dua pembuat berbeda. Level 100 meminta satu pekerjaan lanjutan tingkat 3 dan hasil lanjutan kelima profesi buatan pemain lain (PO 2026-12-23, CR-003. Tingkat pada ujian level 50: PO 2026-12-26. Tingkat pada ujian level 25: PO 2026-12-27). Dua pekerjaan ujian level 50 boleh diselesaikan terpisah dan kemajuannya tersimpan. Hasil lanjutan pada ujian level 100 berjumlah satu unit dari tiap profesi, pada tingkat lanjutan mana pun, dan diserahkan bersama pekerjaan ujian. Bahan dan barang habis pakai habis. Alat aus satu pemakaian (PO 2026-12-30, OQ-085, CR-008).

GAME-687 Kelulusan memberi lisensi tingkat keahlian berikutnya pada profesi yang diuji. Ujian yang belum terpenuhi dapat dicoba lagi tanpa batas waktu dan tanpa hukuman (USULAN, CR-003).

GAME-697 Quest mingguan meminta penyelesaian `TARGET_MINGGUAN` pekerjaan lintas profesi atau lanjutan yang memakai masukan buatan pemain lain. Saat target tercapai, pemain berhak atas EXP pemain, EXP profesi aktif dan `HASIL_LANGKA` unit bahan langka sekali per minggu, yang cair menurut GAME-705 (USULAN, OQ-050, GAME-693). Satu unit masukan atau satu alat terpakai buatan pemain lain sudah memenuhi syarat ini (PO 2026-12-30, OQ-095, CR-009).

GAME-698 Quest mingguan juga dapat memberi satu barang langka berefek khas quest menurut `PELUANG_LANGKA` (USULAN, GAME-147, OQ-043).

GAME-705 Hadiah quest harian dan mingguan, termasuk GAME-698, cair saat pemain mengklaimnya di situs atau di Discord, dan hanya klaim sah pertama yang berlaku. Hadiah yang belum diklaim tidak hangus ketika hari atau minggu berganti. EXP profesinya masuk ke profesi yang aktif saat target tercapai. Hadiah quest pemula dan ujian cair otomatis saat langkah atau ujiannya selesai (PO 2026-12-27, GAME-001, GAME-682, GAME-692).

GAME-699 Pemain baru memperoleh hadiah pada tujuh hari yang berbeda, sekali per akun. Hari yang terlewat hanya menunda hadiah berikutnya dan tidak menghanguskannya (PO 2026-12-23, PO 2026-12-24).

GAME-700 Hadiah satu hari dapat diklaim setelah pemain menyelesaikan satu pekerjaan graf atau `work` pada hari itu, paling banyak satu hadiah per hari menurut GAME-381 (PO 2026-12-24). Pekerjaan dan klaim harus terjadi pada hari yang sama (PO 2026-12-30, OQ-096, CR-009). Hadiah itu dapat diklaim di situs atau di Discord, dan hanya klaim sah pertama yang berlaku (PO 2026-12-31, OQ-138, CR-019).

GAME-701 Isi hadiah mengikuti `HADIAH_TUJUH_HARI` dan terdiri atas uang serta barang setara hasil dasar. Hadiah tidak memberi EXP, kelulusan, bahan langka atau barang langka berefek (USULAN).

GAME-702 Hadiah hari pertama memuat satu alat sederhana sesuai profesi aktif: penyangga untuk Miner, tungku untuk Blacksmith, dan perlengkapan untuk Jewelcraft serta Alchemy. Builder menerima bahan karena resepnya tidak memakai alat (PO 2026-12-24). Profesi aktif dilihat saat klaim (PO 2026-12-30, OQ-096, CR-009).

GAME-703 Alat sederhana setara hasil dasar bermutu terendah dan terikat pada penerimanya. Alat itu tidak dapat dijual, dihadiahkan, digabung atau dipakai untuk pekerjaan lanjutan (PO 2026-12-24. Larangan penggabungan: USULAN).

### Titipan Onee-sama

GAME-706 Setelah quest pemula selesai, Onee-sama menitipkan satu permintaan per hari. Titipan meminta barang graf buatan pemain lain dari satu profesi selain profesi aktif pemain: satu alat atau struktur, atau dua bahan sejenis dan setahap. Onee-sama juga menyebut tahap barang yang diminta hari itu. Profesi yang diminta bergilir, sehingga keempat profesi lain muncul sekali sebelum berulang (USULAN, CR-021).

GAME-707 Pemain boleh menyerahkan jenis apa pun dari profesi dan tahap yang diminta. Bila pemain lain tidak menawarkan satu jenis barang pada tahap itu dalam jumlah cukup, tahap lain diterima. Kekurangan uang tidak membuka tahap lain. Barang Toko, barang terikat, buatan sendiri dan alat yang sudah terpakai ditolak. Sisa paket boleh disimpan untuk titipan berikutnya (USULAN, CR-021).

GAME-708 Bila pasar tidak memiliki penawaran dari profesi yang diminta, pemain dapat berganti ke profesi lain pada giliran itu tanpa biaya (USULAN, CR-021).

GAME-709 Saat diserahkan, barang keluar dari peredaran dan pemain menerima `EXP_TITIPAN` untuk pemain dan profesi aktif serta satu tingkat benda koleksi pilihannya dari set yang sedang berjalan. Semuanya terjadi bersama atau tidak sama sekali. Titipan tidak memberi uang (USULAN, CR-021). Bila semua benda set itu sudah mencapai `TINGKAT_KOLEKSI`, pemain memilih benda dari set lama yang belum penuh (PO 2027-01-01, OQ-168, CR-024). Setelah set bulan ini penuh, pemain juga boleh memilih benda set lama yang belum dimilikinya, dan benda itu mulai pada tingkat 1 (PO 2027-01-01, OQ-172, CR-025). Bila semua benda dari semua set sudah penuh, titipan tetap memberi `EXP_TITIPAN` tanpa kenaikan koleksi, dan pemain diberi tahu sebelum menyerahkan barang (PO 2027-01-01, OQ-170, CR-025).

GAME-710 Titipan berganti pukul 00.00 WIB. Titipan yang terlewat tidak menumpuk dan tidak memberi hukuman. Dua penyerahan bersamaan hanya berlaku satu (USULAN, CR-021).

### Toko Onee-sama

GAME-711 Pemain dapat membeli satu bekal belajar per hari seharga `HARGA_BEKAL`. Bekal langsung memberi `EXP_BEKAL` kepada profesi aktif. Pada level 50 rilis pertama, EXP-nya disimpan seperti kelebihan EXP lain (USULAN, CR-021).

GAME-712 Set koleksi berganti setiap bulan. Setiap benda memiliki tingkat yang naik satu setiap kali pemain memperolehnya, sampai `TINGKAT_KOLEKSI`. Benda dari set lama tetap dimiliki dan tetap tampil (USULAN, CR-021). Satu set berisi enam benda (PO 2027-01-01, CR-024).

GAME-713 Pemain memilih sendiri benda yang dibeli seharga `HARGA_KOLEKSI`, paling banyak `JATAH_KOLEKSI` per hari. Tidak ada undian (USULAN, CR-021).

GAME-714 Benda koleksi terikat pada akun, tampil di profil dan hanya mengubah tampilan menurut GAME-061 (USULAN, CR-021).

GAME-715 Toko menjual hiasan profil dalam beberapa tingkat harga, dari murah sampai sangat mahal, dengan pilihan yang berganti (USULAN, CR-021). Hiasan terikat pada akun (USULAN, CR-023).

## Aturan tepi

GAME-688 Saat hari atau minggu berganti menurut Bab 10, hitungan periode itu yang belum selesai tidak dibawa atau dibayar. Langkah pemula dan ujian tidak kedaluwarsa bersama quest harian (PO 2026-12-24, OQ-047).

GAME-689 Jika pemasok sepi, pemain tetap dapat menyelesaikan target harian melalui pekerjaan dasar tanpa memperoleh kelulusan ujian (PO 2026-12-24).

## Kondisi kegagalan

GAME-690 Masukan dasar, hadiah tanpa pembuat, hasil gabungan tanpa tahap, atau satu unit yang salah satu pembuat asalnya adalah peserta menggagalkan ujian sebelum pemakaian (GAME-208, GAME-139, hasil gabungan USULAN).

GAME-691 Jika hadiah tidak muat pada batas yang berlaku, langkah dan pembayarannya tidak diselesaikan sebagian. Pemain dapat mencoba kembali setelah tersedia ruang (USULAN, OQ-040, OQ-041).

## Interaksi dengan sistem lain

GAME-692 Pembayaran langkah pertama menyertai pilihan profesi pertama sebelum `work` tersedia. Pembuatan profil saja tidak mencairkan uang (USULAN, GAME-055, GAME-223, CR-002).

GAME-693 Quest dapat memberi barang bermutu tinggi (OQ-053, CR-002). Bahan langka untuk Mahakarya dari quest hanya mengisi kebutuhan tambahan Bab 25 (USULAN).

GAME-694 Pekerjaan ujian mengikuti energi dan jeda pekerjaan biasa. Pencairan hadiah tidak memotong energi kedua kali (USULAN, OQ-046).

## Anti-exploit

GAME-695 Pindah profesi atau server tidak mengulang langkah pemula. Dua permintaan bersamaan untuk langkah atau target harian yang sama hanya memberi satu pembayaran atau hadiah (GAME-014, GAME-054).

GAME-704 Pindah profesi, berganti server atau memulai ulang tidak mengulang hadiah tujuh hari dan tidak memberi alat sederhana kedua (USULAN, GAME-014, RSK-015).

GAME-696 Sistem menghitung satu pekerjaan sekali per target meskipun hasilnya bertambah karena spesialti. Pekerjaan yang sudah meluluskan ujian tidak berlaku bagi ujian berikutnya (USULAN).

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Uang | Bagian hadiah pemula dan hadiah tujuh hari (GAME-701) | Pembelian memindahkan uang. Bekal, koleksi dan hiasan keluar dari ekonomi (GAME-711, GAME-713, GAME-715). Sink lain mengikuti Bab 02 |
| Barang titipan | Produksi pemain lain | Keluar saat diserahkan (GAME-709) |
| EXP dan barang langka | Penyelesaian quest yang memenuhi syarat | EXP mengikuti Bab 12. Bahan langka dapat habis di Bab 25 (USULAN) |
| Bahan dan daya tahan | Pasokan pemain lain | Pekerjaan ujian Bab 07–09 |

## Balancing assumption

Uji pemain bersaldo nol saat pasar kosong hingga pembelian pertama. Bandingkan harga kedua masukan dengan hadiah total dan ukur uang baru dari akun berulang (RSK-002, RSK-015, RSK-018).

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `HADIAH_QUEST` | Satuan mata uang terkecil per quest | Bab 02, daya beli pertama |
| `BAGIAN_LANGKAH` | Satuan mata uang terkecil per langkah | Pembagian hadiah utuh tanpa pecahan |
| `TARGET_HARIAN` | Pekerjaan per hari | Sesi Bersambung dan energi tersisa |
| `TARGET_MINGGUAN` | Pekerjaan per minggu | Energi mingguan dan ketersediaan pemasok, dapat dicapai pemain yang hanya bermain akhir pekan |
| `HASIL_LANGKA` | Unit per pemberian menurut sumber | Bab 20, kebutuhan Mahakarya |
| `PELUANG_LANGKA` | Persen per pemberian dan sumber | Bab 04, laju barang langka berefek dari semua sumber |
| `HADIAH_TUJUH_HARI` | Satuan mata uang terkecil dan unit per hari | Modal pembelian pertama tanpa membuat akun ganda menguntungkan, Phase 7 |
| `EXP_TITIPAN` | EXP per titipan dan jalur | Alasan mengisi titipan tanpa mempercepat level 50 terlalu jauh, Phase 7 |
| `HARGA_BEKAL`, `EXP_BEKAL` | Uang dan EXP profesi per bekal | Uang yang keluar per hari dibandingkan manfaatnya, Phase 7 |
| `HARGA_KOLEKSI`, `JATAH_KOLEKSI` | Uang per tingkat dan pembelian per hari | Uang yang keluar per hari pada pemain yang rutin membeli, Phase 7 |
| `TINGKAT_KOLEKSI` | Tingkat tertinggi per benda | Jumlah benda per set dan banyaknya tingkat yang dapat diperoleh sebulan, Phase 7 |

## OPEN QUESTION

OPEN QUESTION: Besaran hadiah dan target belum ditetapkan. OQ-050 mencakup tujuan harian hingga musiman.

```text
DIPUTUSKAN PO 2026-12-23: OQ-061 Bagaimana urutan pencairan quest pemula dan akses awal ke `work`?
Context : GAME-055 menetapkan uang pertama, sedangkan GAME-223 hanya menyebut profesi aktif.
Blocking: Selesai.
Putusan : Cairkan `BAGIAN_LANGKAH` pertama bersama pemilihan profesi dan sisanya setelah pekerjaan dasar pertama.
Impact  : Jika pembayaran tertunda, upah dapat mendahului quest atau pembelian awal menghambat progres.
```
