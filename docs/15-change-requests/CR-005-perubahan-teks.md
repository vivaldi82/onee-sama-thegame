# CR-005. Teks perubahan ekonomi S0

Lampiran [CR-005](CR-005-ekonomi-s0.md), disetujui PO dan diterapkan pada 2026-12-29 beserta ketiga saran. Basis `fdd4ad2` di worktree simulasi-ekonomi. Angka ekonomi menunggu Phase 7.

Setiap bagian menunjuk berkas dari root. Nomor sesudah `@@` adalah nomor baris asli mulai dari 1. Awalan `-` menandai teks lama persis dan `+` teks baru. Lepaskan hanya karakter penanda. Untuk sisipan, baris lama menjadi jangkar yang muncul lagi pada sisi baru. Terapkan dari nomor terbesar per berkas. Baris indeks yang tetap sama tidak perlu diganti. Pemeriksa di CR membaca format ini tanpa menulis baseline.

GDD 1.1 memuat 543 aturan, 282 berlabel USULAN. 35 aturan berubah dan 31 baru. Bab 13 tetap draf. ID baru adalah GAME-063, GAME-064, GAME-096, GAME-097, GAME-157, GAME-158, GAME-184, GAME-185, GAME-236, GAME-237, GAME-238, GAME-239, GAME-240, GAME-344, GAME-345, GAME-346, GAME-347, GAME-348, GAME-349, GAME-468, GAME-469, GAME-470, GAME-471, GAME-472, GAME-473, GAME-474, GAME-659, GAME-775, GAME-776, GAME-777, GAME-849.

## docs/02-gdd/01-player.md

```diff
@@ 15
-GAME-003 Pemain dapat melihat profil sendiri dan profil pemain lain (OQ-013).
+GAME-003 Pemain dapat melihat profil sendiri dan profil pemain lain, termasuk galeri, poin koleksi dan perabot yang dipajang. Ruang belajar hanya terlihat oleh pemilik melalui profilnya (OQ-013, USULAN, CR-005).
```

## docs/02-gdd/02-currency.md

```diff
@@ 25
-GAME-059 Uang keluar dari ekonomi melalui potongan penjualan di pasar, lelang dan jual beli langsung, biaya perbaikan mandiri, biaya pindah profesi, biaya peningkatan rumah, pembelian kosmetik dan pembelian barang umum dari sistem (PO 2026-12-22 23:06).
+GAME-059 Uang keluar dari ekonomi melalui potongan pasar termasuk permintaan pemain saat berlaku, potongan lelang dan jual beli langsung, biaya perbaikan mandiri, biaya pindah profesi, biaya peningkatan rumah, pembelian kosmetik dan pembelian barang umum dari sistem. Pembebasan GAME-063 tidak mengubah potongan lelang, biaya langsung, harga Toko atau hadiah permintaan Onee-sama (USULAN, CR-005).
@@ 29
-GAME-061 Kosmetik hanya mengubah tampilan profil tanpa memengaruhi hasil kerja, EXP, energi, jeda atau harga (USULAN).
+GAME-061 Kosmetik, poin koleksi, pajangan dan perabot hanya mengubah tampilan. Semuanya tidak memengaruhi hasil kerja, EXP, energi, jeda, harga, tingkat rumah atau pencocokan lawan (USULAN, CR-005).
@@ 31
-## Aturan tepi
+GAME-063 Saat pekan GAME-381 dimulai, sistem membandingkan uang pemain sedunia dengan `AMBANG_BIAYA` persen dari `ACUAN_UANG` yang positif dan tetap selama versi ekonomi berlaku. Jika uang lebih rendah, potongan GAME-524 dan GAME-550 nol untuk seluruh pekan itu. Tepat di ambang atau lebih, potong `BIAYA_PASAR` sekali per transaksi selesai. Bandingkan tanpa pembulatan dan hitung ulang setiap pekan, termasuk bila uang turun (USULAN, CR-005).
+
+GAME-064 Hitung semua saldo pemain pada awal pekan menurut GAME-381 sebelum memproses aksi periode baru, termasuk saldo beku, cadangan rumah dan uang yang disisihkan untuk permintaan atau lelang, masing-masing sekali. Abaikan hadiah yang belum terbit. Gunakan keadaan awal saat ekonomi dibuka di tengah pekan. Tampilkan tarif pekan dan ketentuan pergantian sebelum persetujuan. Penyelesaian menentukan pekan potongan, termasuk untuk penawaran dan permintaan lama. Pengulangan transaksi yang selesai mempertahankan potongan asal (USULAN, CR-005).
+
+## Aturan tepi
@@ 83
-| `SALDO_MAKSIMUM` (jika disetujui) | Satuan mata uang terkecil per pemain | Simulasi akumulasi saldo dan transaksi terbesar di Phase 7 |
+| `SALDO_MAKSIMUM` (jika disetujui) | Satuan mata uang terkecil per pemain | Simulasi akumulasi saldo dan transaksi terbesar di Phase 7 |
+| `ACUAN_UANG` | Satuan uang global | Acuan tetap positif per versi ekonomi, uji peluncuran dan pertumbuhan populasi di Phase 7 |
+| `AMBANG_BIAYA` | Persen acuan | Uji batas pembebasan dan perubahan uang per pekan |
```

## docs/02-gdd/03-inventory.md

```diff
@@ 19
-## Aturan tepi
+GAME-096 Alat praktik dan semua pajangan galeri tetap utuh dalam persediaan pemilik dengan asal, kondisi, nomor seri bila ada dan pemakaian kapasitas semula. Setelah pemilik menyetujui pengikatan permanen, unit itu keluar dari stok tersedia dan tidak dapat dipakai, dipindahkan, dijual, diperbaiki, digabung, dihancurkan atau dijadikan pajangan kedua. Ikatan ini berlaku lintas profesi, server dan musim (USULAN, CR-005).
+
+GAME-097 Stok terikat dan bebas selalu terpisah, termasuk saat tumpukan dipecah atau disatukan. Penetapan unit untuk praktik atau galeri memerlukan persetujuan pemilik atas barang, harga bila ada dan akibat akhirnya. Unit yang sudah disisihkan, terkunci dari pemakaian atau tidak tersedia ditolak tanpa perubahan (USULAN, CR-005).
+
+## Aturan tepi
@@ 53
-| Stok pemain | Hasil pekerjaan dan barang yang diterima | Pemakaian bahan, kerusakan total atau penyerahan kepada pihak lain |
+| Stok pemain | Hasil pekerjaan dan barang yang diterima | Konsumsi, kerusakan total atau penyerahan. GAME-096 mengikat barang utuh di luar stok tersedia |
@@ 54
-| Stok global | Produksi Bab 04 | Konsumsi dan kerusakan total. Pemecahan, penggabungan dan transfer tidak mengubah total |
+| Stok global | Produksi, hadiah dan bonus | Konsumsi dan kerusakan total mengurangi stok. Pengikatan mengurangi stok beredar tanpa memusnahkan unit |
```

## docs/02-gdd/04-item.md

```diff
@@ 21
-GAME-155 Hasil graf yang masih dapat dipakai dan spesialti yang belum dipakai dapat diperdagangkan. Hanya bahan dan barang habis pakai beratribut sama yang dapat ditumpuk, sedangkan perlengkapan dan struktur dicatat satu per satu (PO 2026-12-23, OQ-042). Barang hadiah dari sistem juga dapat diperdagangkan, kecuali terikat menurut GAME-151, GAME-703 atau GAME-773 (PO 2026-12-25).
+GAME-155 Hasil graf yang masih dapat dipakai dan tersedia, spesialti yang belum dipakai dan barang tambahan Builder GAME-157 yang belum diaktifkan dapat diperdagangkan. Hanya bahan dan barang habis pakai beratribut sama yang dapat ditumpuk. Perlengkapan, struktur dan barang tambahan Builder dicatat per unit (OQ-042). Hadiah sistem dapat diperdagangkan kecuali yang terikat menurut GAME-151, GAME-236, GAME-703 atau GAME-773. GAME-096 berlaku pada semua jalur penyerahan (USULAN, CR-005).
@@ 59
-## Aturan tepi
+GAME-157 Kit kerja, peningkatan bengkel pribadi, paket perawatan dan perabot adalah empat barang tambahan Builder tanpa mutu atau nomor seri. Kit kerja hanya untuk cerita. Kit berbeda dari perlengkapan Tempa dan barang habis pakai Alchemy. Keempatnya tidak menggantikan masukan graf, struktur, alat, spesialti, bahan langka atau bukti ujian (USULAN, CR-005).
+
+GAME-158 Pemakaian sah menghabiskan satu unit barang tambahan Builder dan mencatat manfaatnya pada akun pemakai. Barang yang belum dipakai tetap milik pemain saat syarat gagal. Aktivasi tidak menerbitkan kembali barang itu dan tidak mengubah jatah perbaikan alat (USULAN, CR-005).
+
+## Aturan tepi
@@ 63
-GAME-127 Hasil produksi lintas profesi dan hasil lanjutan sama-sama memenuhi syarat tahap masukan lanjutan, dengan pemeriksaan pembuat terpisah di Bab 06.
+GAME-127 Hanya hasil graf lintas profesi dan hasil graf lanjutan yang memenuhi syarat tahap masukan lanjutan. Periksa cabang, tingkat, mutu dan pembuat sesuai GAME-208, GAME-228, GAME-290 dan GAME-461. Tahap dagang barang GAME-344 tidak memberi hak ini (USULAN, CR-005).
@@ 101
-| Produk spesialti | Setiap profesi, dengan masukan kedua pemasoknya | Saat dipakai atau saat efek berakhir menurut jenisnya, tanpa pengeluaran ganda |
+| Produk spesialti | Setiap profesi, dengan masukan kedua pemasoknya | Saat dipakai atau saat efek berakhir menurut jenisnya, tanpa pengeluaran ganda |
+| Produk tambahan Builder | Resep GAME-344 | Konsumsi saat jawaban berisiko, pemasangan atau aktivasi menurut GAME-158 |
+| Bahan terikat | GAME-236 | Habis saat produksi lintas profesi menurut GAME-237 |
```

## docs/02-gdd/05-equipment.md

```diff
@@ 33
-## Aturan tepi
+GAME-184 Untuk latihan dan detail pameran, Miner boleh memakai struktur Konstruksi tambang, Blacksmith struktur Konstruksi bengkel, Jewelcraft perlengkapan Tempa presisi, Alchemy perlengkapan Tempa industri dan Builder salah satu dari kedua perlengkapan Tempa. Setiap pilihan memerlukan satu alat graf lanjutan tingkat 3 yang masih dapat dipakai dari pembuat lain menurut GAME-474 (USULAN, CR-005).
+
+GAME-185 Setiap pemakaian sukarela GAME-184 yang memberi bonus mengauskan alat sekali menurut GAME-163 dan GAME-181. Penyimpanan untuk praktik dan galeri tidak dihitung sebagai pemakaian alat. Gunakan profesi aktif ketika aksi pemakaian disahkan. Jika alat tidak sah atau sudah habis, hanya bonus alat yang gugur. Pekerjaan asal tetap sah. Alat yang disimpan menurut GAME-096 tidak mengalami pemakaian ini (USULAN, CR-005).
+
+## Aturan tepi
@@ 70
-| Daya tahan | Pembuatan dan perbaikan | Pemakaian. Perbaikan oleh profesi menghabiskan bahan. Perbaikan mandiri mengeluarkan uang |
+| Daya tahan | Pembuatan dan perbaikan | Pemakaian. Perbaikan oleh profesi menghabiskan bahan. Perbaikan mandiri mengeluarkan uang |
+| Alat kegiatan | Alat tingkat 3 dari graf | Latihan dan detail pameran memakai daya tahan biasa. Penyimpanan permanen GAME-096 mengakhiri peredaran tanpa aus |
```

## docs/02-gdd/06-job.md

```diff
@@ 29
-GAME-231 Setiap profesi memiliki kelebihan dan kekurangan sendiri. Miner cepat laku dengan harga satuan rendah. Blacksmith berharga jual tinggi dan mendapat bayaran perbaikan, tetapi pembelinya jarang kembali. Jewelcraft beruntung besar per barang dengan jeda kerja lebih panjang. Alchemy sering dibeli dengan untung tipis. Builder bernilai per barang tertinggi dengan kebutuhan bahan terbanyak. Selisih pendapatan per energi kelimanya tidak melebihi `TOLERANSI_PENDAPATAN` pada simulasi Phase 7 (PO 2026-12-23, OQ-052. Batas uji: USULAN).
+GAME-231 Setiap profesi memiliki kelebihan dan kekurangan sendiri. Miner cepat laku dengan harga satuan rendah. Blacksmith berharga jual tinggi dan mendapat bayaran perbaikan, tetapi pembelinya jarang kembali. Jewelcraft beruntung besar per barang dengan jeda kerja lebih panjang. Alchemy sering dibeli dengan untung tipis. Struktur Builder ditargetkan bernilai per barang tertinggi dengan kebutuhan bahan terbanyak. Bandingkan pula pendapatan seluruh produk tambahan Builder agar paket murah tidak menyamarkan ketimpangan. Selisih pendapatan per energi kelimanya tidak melebihi `TOLERANSI_PENDAPATAN` pada simulasi Phase 7 (PO 2026-12-23, OQ-052, USULAN, CR-005).
@@ 37
-GAME-224 Command `work` tidak menghasilkan barang, berbeda dari pekerjaan dasar GAME-206 (USULAN).
+GAME-224 Hasil langsung `work` hanya uang dan EXP menurut GAME-223. Bahan terikat hanya mungkin dari pilihan berikutnya menurut GAME-236. Latihan GAME-239 tidak mengubah upah (USULAN, CR-005).
@@ 39
-GAME-232 Pekerjaan graf dan `work` yang berhasil sesekali memunculkan cerita pendek menurut `PELUANG_KEJADIAN`, dengan satu pilihan aman dan satu pilihan berisiko (PO 2026-12-23, PO 2026-12-24). Ujian, boss dan Mahakarya tidak memunculkannya (USULAN).
+GAME-232 Pekerjaan graf biasa dan `work` yang berhasil dapat memunculkan cerita pendek menurut `PELUANG_KEJADIAN`, dengan pilihan aman dan berisiko. Ujian, boss, Mahakarya, barang tambahan Builder, praktik, sketsa, latihan dan pameran tidak memicu cerita tersendiri (USULAN, CR-005).
@@ 41
-GAME-233 Hasil dan EXP pekerjaan sudah diterima sebelum cerita muncul, dan tidak ada pilihan yang menguranginya. Pilihan aman selalu memberi `BONUS_AMAN`. Pilihan berisiko memberi `BONUS_BERISIKO` yang lebih besar atau tidak memberi apa pun, dan ceritanya memuat petunjuk tentang hasilnya (PO 2026-12-24).
+GAME-233 Hasil dan EXP pekerjaan sudah diterima sebelum cerita muncul dan tidak berkurang karena pilihan pemain. Pilihan aman memberi `BONUS_AMAN`. Pilihan berisiko memberi `BONUS_BERISIKO` yang lebih besar saat sukses dan tidak memberi bonus saat gagal. Cerita memberi petunjuk peluang dan menampilkan akibat penggunaan kit sebelum pemain menjawab (USULAN, CR-005).
@@ 43
-GAME-234 Bonus pekerjaan graf berupa bahan mentah, bahan olahan atau barang habis pakai setara hasil dasar tanpa pembuat pemain. Bonus `work` hanya berupa EXP pemain. Kejadian tidak memberi uang dan tidak memakai energi (USULAN, GAME-139, RSK-002).
+GAME-234 Bonus cerita pekerjaan graf berupa bahan mentah, bahan olahan atau barang habis pakai setara hasil dasar tanpa pembuat pemain. Bonus cerita `work` berupa EXP pemain, ditambah bahan hanya pada GAME-236. Cerita tidak memberi uang dan tidak memakai energi (RSK-002, USULAN, CR-005).
@@ 47
-## Aturan tepi
+GAME-236 Peluang berhasil pada pilihan berisiko cerita `work` adalah `PELUANG_TANPA_KIT`. Blacksmith atau Jewelcraft boleh menghabiskan satu kit sebelum undian untuk menaikkannya menjadi `PELUANG_DENGAN_KIT` sesuai petunjuk. Keberhasilan juga memberi `BAHAN_KIT` unit dasar terikat tanpa pembuat, berupa Tambang logam untuk Blacksmith atau Tambang kristal untuk Jewelcraft. Gunakan profesi saat pekerjaan asal. Kegagalan tetap menghabiskan kit. Profesi lain serta pemain tanpa kit tetap mendapat kedua pilihan biasa (USULAN, CR-005).
+
+GAME-237 Hanya pemilik yang boleh menghabiskan bahan GAME-236 untuk resep produksi lintas profesi yang sesuai saat profesi itu aktif. Larangan penyerahan termasuk hadiah, perantara dan jasa. Bahan ini tidak dapat digabung untuk menghapus asal atau dipakai langsung pada pekerjaan lanjutan, ujian, boss, Mahakarya, praktik, galeri atau pameran. Hasil produksi sah tetap mengikuti GAME-122. Pengembalian bahan mempertahankan ikatan (USULAN, CR-005).
+
+GAME-238 Jika kit tidak tersedia atau persediaan tidak dapat menampung kemungkinan hadiah setelah konsumsi, pilihan dengan kit ditolak sebelum undian. Pemain masih dapat menjawab sebelum batas GAME-235 tanpa mengulang pekerjaan (USULAN, CR-005).
+
+GAME-239 Sebelum Legendary, pemain boleh menyertakan latihan dengan alat GAME-184 pada `work` yang berhasil. Latihan memberi tambahan `EXP_SUMBER` latihan sekali kepada profesi aktif saat pekerjaan, tunduk pada GAME-450. Latihan tidak memberi upah, kejadian, hak praktik atau EXP pernikahan kedua (USULAN, CR-005).
+
+GAME-240 Setiap `work` yang berhasil menambah satu hitungan kerja yang belum dipakai untuk praktik pada akun pemain. Hanya praktik yang berhasil mengurangi hitungan itu sesuai GAME-469. Pindah profesi, berganti pekan atau berganti server tidak menggandakan atau menghapus sisanya (USULAN, CR-005).
+
+## Aturan tepi
@@ 81
-GAME-235 Setiap kejadian hanya dapat dijawab sekali oleh pelaksana pekerjaannya. Kejadian yang belum dijawab setelah `MASA_KEJADIAN` dianggap memilih aman (USULAN).
+GAME-235 Hanya pelaksana dapat menjawab sekali sebelum `MASA_KEJADIAN` berakhir. Tepat saat batas itu tercapai, cerita tanpa jawaban sah memakai pilihan aman tanpa kit. Klik ulang atau balapan dengan batas waktu tidak mengulang undian, konsumsi atau bonus (USULAN, CR-005).
@@ 93
-| Hasil kerja | Pekerjaan pada jalur OS-LOOP-002 | Konsumsi dan keausan di Bab 04–05 |
+| Hasil kerja | Pekerjaan pada jalur OS-LOOP-002 | Konsumsi dan keausan di Bab 04–05 |
+| Kit dan bahan | Kit dari Builder, bahan terikat dari keberhasilan cerita | Kit habis saat menjawab dengan kit. Bahan mengikuti GAME-237 |
+| Hitungan kerja | Work berhasil | Terpakai saat praktik berhasil |
@@ 94
-| EXP | Aksi dasar dan pekerjaan lanjutan | Pindah profesi mempertahankan progres |
+| EXP | Pekerjaan, work, latihan dan praktik pada jalur Bab 12 | Pindah profesi mempertahankan progres |
@@ 114
-| `MASA_KEJADIAN` | Jam | Jarak antarsesi Bersambung |
+| `MASA_KEJADIAN` | Jam | Jarak antarsesi Bersambung |
+| `PELUANG_TANPA_KIT` | Persen sukses tanpa kit | Bandingkan pilihan aman dan berisiko pada work |
+| `PELUANG_DENGAN_KIT` | Persen sukses per petunjuk | Uji laba pembeli terhadap harga dan risiko |
+| `BAHAN_KIT` | Unit dasar terikat per sukses | Uji penggantian penjualan Miner |
@@ 133
-Putusan : Miner: bahannya cepat laku, harga satuannya rendah. Blacksmith: harga jual tinggi dan ada pendapatan perbaikan, pembeli jarang kembali. Jewelcraft: untung per barang besar, jeda kerja lebih panjang. Alchemy: pembeli sering kembali, untung per barang tipis. Builder: nilai per barang paling tinggi, bahan yang dibutuhkan paling banyak. Pendapatan per energi kelima profesi diuji setara di Phase 7.
+Putusan : Miner: bahannya cepat laku, harga satuannya rendah. Blacksmith: harga jual tinggi dan ada pendapatan perbaikan, pembeli jarang kembali. Jewelcraft: untung per barang besar, jeda kerja lebih panjang. Alchemy: pembeli sering kembali, untung per barang tipis. Builder: nilai per barang paling tinggi, bahan yang dibutuhkan paling banyak. Pendapatan per energi kelima profesi diuji setara di Phase 7.
+Perubahan CR-005: nilai tinggi dan kebutuhan bahan Builder di atas merujuk pada struktur. Sertakan seluruh produk tambahan saat menguji kesetaraan pendapatan.
```

## docs/02-gdd/07-gathering.md

```diff
@@ 35
-GAME-250 Penambangan menghasilkan bahan tanpa upah langsung. `work` memberi uang dan EXP tanpa bahan (OQ-037, CR-002, pemisahan hasil USULAN menurut GAME-224).
+GAME-250 Penambangan menghasilkan bahan tanpa upah langsung. Pada Miner, `work` dan ceritanya hanya memberi uang dan EXP secara keseluruhan, tanpa bahan atau kit (OQ-037, CR-002, GAME-224, USULAN, CR-005).
```

## docs/02-gdd/09-recipe.md

```diff
@@ 11
-GAME-321 Setiap resep dasar menghasilkan kategori untuk konsumen yang sama dengan cabangnya tanpa masukan barang. Resep lintas profesi dan lanjutan memakai kedua jalur yang ditentukan di bawah (OQ-027).
+GAME-321 Setiap resep dasar menghasilkan kategori untuk konsumen yang sama dengan cabangnya tanpa masukan barang. Resep lintas profesi dan lanjutan memakai kedua jalur cabangnya (OQ-027). Barang tambahan Builder hanya dibuat lewat resep tersendiri GAME-344 (USULAN, CR-005).
@@ 13
-GAME-322 Tambang logam memakai barang habis pakai Peracikan ekstraktan dan struktur Konstruksi tambang untuk menghasilkan bahan mentah bagi Blacksmith.
+GAME-322 Tambang logam memakai barang habis pakai Peracikan ekstraktan dan struktur Konstruksi tambang untuk menghasilkan `JUMLAH_HASIL` unit bahan mentah bagi Blacksmith (USULAN, CR-005).
@@ 15
-GAME-323 Tambang kristal memakai barang habis pakai Peracikan ekstraktan dan struktur Konstruksi tambang untuk menghasilkan bahan mentah bagi Jewelcraft.
+GAME-323 Tambang kristal memakai barang habis pakai Peracikan ekstraktan dan struktur Konstruksi tambang untuk menghasilkan `JUMLAH_HASIL` unit bahan mentah bagi Jewelcraft (USULAN, CR-005).
@@ 17
-GAME-324 Tempa presisi memakai bahan mentah Tambang logam dan struktur Konstruksi bengkel untuk menghasilkan perlengkapan bagi Jewelcraft.
+GAME-324 Tempa presisi memakai `JUMLAH_MASUKAN` unit bahan mentah Tambang logam dan struktur Konstruksi bengkel untuk menghasilkan perlengkapan bagi Jewelcraft (USULAN, CR-005).
@@ 19
-GAME-325 Tempa industri memakai bahan mentah Tambang logam dan struktur Konstruksi bengkel untuk menghasilkan perlengkapan bagi Alchemy.
+GAME-325 Tempa industri memakai `JUMLAH_MASUKAN` unit bahan mentah Tambang logam dan struktur Konstruksi bengkel untuk menghasilkan perlengkapan bagi Alchemy (USULAN, CR-005).
@@ 21
-GAME-326 Pemurnian mineral memakai bahan mentah Tambang kristal dan perlengkapan Tempa presisi untuk menghasilkan bahan olahan bagi Alchemy.
+GAME-326 Pemurnian mineral memakai `JUMLAH_MASUKAN` unit bahan mentah Tambang kristal dan perlengkapan Tempa presisi untuk menghasilkan bahan olahan bagi Alchemy (USULAN, CR-005).
@@ 23
-GAME-327 Pemotongan kristal memakai bahan mentah Tambang kristal dan perlengkapan Tempa presisi untuk menghasilkan bahan olahan bagi Builder.
+GAME-327 Pemotongan kristal memakai `JUMLAH_MASUKAN` unit bahan mentah Tambang kristal dan perlengkapan Tempa presisi untuk menghasilkan bahan olahan bagi Builder (USULAN, CR-005).
@@ 35
-GAME-333 Resep memerlukan `JUMLAH_MASUKAN` per jalur dan menghasilkan `JUMLAH_HASIL` sesuai cabang. Tambahan di luar jumlah itu hanya berasal dari efek Alchemy GAME-402 dan bonus kejadian GAME-232. Barang tahan lama hanya aus sesuai Bab 05 (USULAN, OQ-055).
+GAME-333 Tiap resep memakai `JUMLAH_MASUKAN` per jalur dan memberi `JUMLAH_HASIL` menurut resep dan tahap. GAME-322 dan GAME-323 mengatur hasil Miner, GAME-324 dan GAME-325 kebutuhan logam, GAME-326 dan GAME-327 kebutuhan kristal. GAME-328 sampai GAME-331 tetap memakai kedua jalur asal. Di luar hasil biasa hanya ada efek Alchemy GAME-402, bonus bengkel GAME-346 atau GAME-347 dan hadiah cerita GAME-232 yang dicatat terpisah. Barang tahan lama tetap mengikuti Bab 05 (OQ-055, USULAN, CR-005).
@@ 41
-## Aturan tepi
+GAME-344 Builder yang telah membuka produksi lintas profesi dapat memilih satu jenis barang GAME-157 per resep. Setiap resep memakai bahan Pemotongan kristal dan Peracikan pengikat sesuai GAME-330 dan GAME-331, termasuk bahan dasar yang sah. Hasilnya mencatat Builder pembuat dan tahap lintas profesi khusus perdagangan. Barang ini tidak memenuhi syarat masukan lanjutan GAME-127. Produksi ini terpisah dari pekerjaan graf, tanpa EXP, produksi massal, tambahan hasil atau hitungan target pekerjaan graf (USULAN, CR-005).
+
+GAME-345 Pemain dari setiap profesi dapat memasang peningkatan bengkel pribadi hingga `BATAS_BENGKEL` per akun. Pemasangan tidak mensyaratkan rumah dan tidak menggantikan struktur GAME-183. Di batas maksimal, pemasangan berikutnya gagal tanpa konsumsi. Pergantian profesi atau server mempertahankan peningkatan, penghitung dan perawatan (USULAN, CR-005).
+
+GAME-346 Sejak pemasangan, setiap resep graf biasa yang berhasil menambah penghitung jenis, cabang dan tahap hasil itu sebesar `JUMLAH_HASIL` biasa dikali tingkat peningkatan. Untuk setiap kelipatan `INTERVAL_BENGKEL`, terbitkan satu unit sejenis dan bawa sisa hitungan ke produksi berikutnya. Pisahkan tiap tingkat lanjutan. Abaikan hasil bonus, pembuatan spesialti, ujian, penggabungan dan resep GAME-344 saat menghitung (USULAN, CR-005).
+
+GAME-347 Pada bengkel maksimal, hitung juga unit biasa seperti GAME-346 tanpa pengali untuk jenis, cabang dan tahap yang sama. Mulai `AMBANG_RAWAT`, pemilik boleh menghabiskan satu paket perawatan untuk menyiapkan satu tambahan pada resep berikutnya di kelompok itu. Jika GAME-346 memberi tambahan, perawatan tetap menunggu. Jika tidak, berikan satu unit, hapus kesiapan dan nolkan hitungan perawatan kelompok itu. Tolak aktivasi sebelum ambang atau selama masih siap (USULAN, CR-005).
+
+GAME-348 Unit tambahan bengkel mengikuti jenis, tahap, tingkat dan pembuat hasil biasa. Untuk alat, terapkan mutu dan nomor seri per unit menurut GAME-141, GAME-142 dan GAME-296. Tambahan bukan pekerjaan baru dan tidak memberi EXP, undian kejadian, hitungan target, efek atau kemajuan penghitung lagi. Alchemy tetap dihitung sekali pada hasil biasa (USULAN, CR-005).
+
+GAME-349 Produksi massal menerapkan GAME-346 sampai GAME-348 berurutan per resep seperti produksi tunggal. Periksa ruang untuk seluruh hasil setelah konsumsi. Jika tidak muat atau syarat lain gagal, batalkan seluruh aksi tanpa perubahan termasuk sisa penghitung, perawatan, daya tahan, bahan, energi dan nomor seri (USULAN, CR-005).
+
+## Aturan tepi
@@ 72
-| Spesialti | Resep kedua pemasok tiap profesi | Aktivasi di Bab 11 (USULAN) |
+| Spesialti | Resep kedua pemasok tiap profesi | Aktivasi di Bab 11 (USULAN) |
+| Hasil tambahan | Bengkel pribadi dan perawatan | Pemakaian sama seperti hasil biasa, tanpa penggandaan penghitung |
+| Barang tambahan Builder | Pemotongan kristal dan Peracikan pengikat | Kit, peningkatan, perawatan dan perabot mengikuti GAME-158 |
@@ 83
-| `JUMLAH_HASIL` | Unit per produksi | Permintaan konsumen dan pasokan pengganti di Phase 7 |
+| `JUMLAH_HASIL` | Unit per produksi | Permintaan konsumen dan pasokan pengganti di Phase 7 |
+| `BATAS_BENGKEL` | Tingkat per akun | Uji pendapatan Builder saat semua bengkel maksimal |
+| `INTERVAL_BENGKEL` | Unit tertimbang per tambahan | Uji pasokan per tahap dan tingkat bengkel |
+| `AMBANG_RAWAT` | Unit biasa sebelum perawatan | Uji frekuensi pembelian setelah maksimal |
```

## docs/02-gdd/10-cooldown.md

```diff
@@ 21
-GAME-378 `work` dan pekerjaan yang menghasilkan barang memakai jatah energi yang sama (USULAN).
+GAME-378 `work`, produksi, jasa, praktik dan sketsa pribadi memakai jatah energi yang sama. `ENERGI_AKSI` menentukan biaya masing-masing (USULAN, CR-005).
@@ 23
-GAME-379 Energi dan satu jeda kerja bersama dikenakan pada pekerjaan dasar, produksi lintas profesi, pekerjaan lanjutan, `work` dan perbaikan oleh profesi yang berhasil (PO 2026-12-23, OQ-046). Pembuatan spesialti juga dikenai keduanya (USULAN).
+GAME-379 Energi dan satu jeda kerja bersama berlaku pada pekerjaan dasar, produksi lintas profesi, pekerjaan lanjutan, `work`, perbaikan oleh profesi, peningkatan rumah, produksi spesialti, resep GAME-344, praktik dan sketsa pribadi yang berhasil. Produksi massal mengikuti GAME-465 (OQ-046, USULAN, CR-005).
@@ 25
-GAME-380 Profil, pemilihan profesi, pemasangan penawaran atau permintaan, pembelian dan pertukaran bebas dari energi dan jeda kerja (PO 2026-12-23, OQ-046). Perbaikan mandiri, penggabungan, jawaban kejadian dan klaim hadiah juga bebas (USULAN).
+GAME-380 Profil, pemilihan profesi, pemasangan penawaran atau permintaan, pembelian dan pertukaran bebas energi dan jeda kerja. Demikian pula perbaikan mandiri, penggabungan, jawaban kejadian, klaim hadiah, pemasangan peningkatan bengkel atau perabot, aktivasi perawatan dan pengisian galeri. Latihan dan pameran tidak memotong energi atau memulai jeda tambahan. Pembelian untuk praktik tetap membebankan energi dan jeda hanya pada kegiatan praktik (OQ-046, USULAN, CR-005).
```

## docs/02-gdd/11-buff-debuff.md

```diff
@@ 13
-GAME-402 Alchemy menambah `BONUS_HASIL` pada jumlah bahan mentah, bahan olahan atau barang habis pakai hasil graf. Untuk Tempa dan Konstruksi, spesialti yang sama mengembalikan `BONUS_HASIL` unit bahan yang terpakai. Pengembalian itu tidak melebihi jumlah yang benar-benar terpakai, sehingga bahan yang dihemat `PELUANG_HEMAT` tidak dihitung. Unit yang lebih dulu dipakai kembali lebih dulu dengan pembuat dan tahap semula, mengikuti urutan jalur pada resep Bab 09 lalu urutan pilihan pemain (PO 2026-12-27). Bonus tidak berlaku pada spesialti, dan jumlah barang bernomor seri tidak bertambah (USULAN, GAME-140). Pengembalian bahan tidak berlaku pada ujian dan Mahakarya, karena masukannya harus benar-benar dipakai (PO 2026-12-25, OQ-029, GAME-154).
+GAME-402 Alchemy menambah `BONUS_HASIL` pada jumlah bahan mentah, bahan olahan atau barang habis pakai hasil graf. Untuk Tempa dan Konstruksi, spesialti yang sama mengembalikan `BONUS_HASIL` unit bahan yang terpakai. Pengembalian itu tidak melebihi jumlah yang benar-benar terpakai, sehingga bahan yang dihemat `PELUANG_HEMAT` tidak dihitung. Unit yang lebih dulu dipakai kembali lebih dulu dengan pembuat dan tahap semula, mengikuti urutan jalur pada resep Bab 09 lalu urutan pilihan pemain (PO 2026-12-27). Bonus Alchemy tidak berlaku pada spesialti atau resep GAME-344 dan tidak menambah barang bernomor seri (GAME-140). Pengembalian bahan tidak berlaku pada ujian dan Mahakarya, karena masukannya harus benar-benar dipakai (PO 2026-12-25, OQ-029, GAME-154, USULAN, CR-005).
```

## docs/02-gdd/12-progression.md

```diff
@@ 13
-GAME-442 Quest menjadi jalur progres utama. Aksi dasar, `work`, pekerjaan lanjutan, achievement dan event juga memberi EXP (OQ-025, CR-002).
+GAME-442 Quest menjadi jalur progres utama. Aksi dasar, `work`, latihan, praktik, pekerjaan lanjutan, achievement dan event juga memberi EXP. Sketsa, galeri dan pameran hanya memberi poin koleksi (OQ-025, CR-002, USULAN, CR-005).
@@ 15
-GAME-443 `work` memberi EXP pemain dan profesi aktif (OQ-037, CR-002). Pekerjaan dasar, lintas profesi dan lanjutan memberi EXP profesi aktif pelaksana (GAME-214–215, alokasi dasar dan lintas profesi USULAN).
+GAME-443 `work` memberi EXP pemain dan profesi aktif. Latihan GAME-239 hanya menambah EXP profesi itu. Praktik hanya memberi EXP pemain. Pekerjaan dasar, lintas profesi pada graf dan pekerjaan lanjutan memberi EXP profesi aktif pelaksana (GAME-214, GAME-215, OQ-037, CR-002, USULAN, CR-005).
@@ 19
-GAME-445 Setiap sumber memberi `EXP_SUMBER` pada jalur yang dituju. Level naik saat EXP kumulatif mencapai `AMBANG_EXP` berikutnya, dengan selisih ambang yang meningkat hingga `LEVEL_MAKSIMUM` tiap jalur (USULAN).
+GAME-445 Setiap sumber progres biasa memberi `EXP_SUMBER` pada jalur yang dituju, dibedakan per tahap barang untuk praktik dan terpisah untuk latihan. Bonus cerita mengikuti GAME-233 dan GAME-234. Level naik saat EXP kumulatif mencapai `AMBANG_EXP` berikutnya, dengan selisih ambang yang meningkat hingga `LEVEL_MAKSIMUM` tiap jalur (USULAN, CR-005).
@@ 41
-GAME-464 Pemain dapat membuat barang pada tingkat keahliannya dan semua tingkat di bawahnya. Barang yang tingkatnya di bawah keahlian pemain dapat dibuat massal, sampai `JUMLAH_MASSAL` dalam satu aksi, dan hasilnya dapat dijual di pasar (PO 2026-12-24). Satu barang dalam produksi massal berarti satu kali menjalankan resep dengan keluaran `JUMLAH_HASIL` (PO 2026-12-27).
+GAME-464 Pemain dapat membuat barang pada tingkat keahliannya dan semua tingkat di bawahnya. Barang graf yang tingkatnya di bawah keahlian pemain dapat dibuat massal, sampai `JUMLAH_MASSAL` dalam satu aksi, dan hasilnya dapat dijual di pasar (PO 2026-12-24). Satu barang dalam produksi massal berarti satu kali menjalankan resep dengan keluaran `JUMLAH_HASIL` (PO 2026-12-27, USULAN, CR-005).
@@ 45
-GAME-466 Satu aksi produksi massal dihitung sebagai satu pekerjaan untuk target quest harian, quest mingguan, event dan permintaan Onee-sama, serta untuk satu undian kejadian menurut `PELUANG_KEJADIAN`, berapa pun jumlah barangnya (PO 2026-12-25, GAME-232, GAME-553, GAME-684, GAME-697, GAME-763).
+GAME-466 Satu aksi produksi massal dihitung sebagai satu pekerjaan untuk kesempatan pameran, target quest harian, quest mingguan, event dan permintaan Onee-sama, serta untuk satu undian kejadian menurut `PELUANG_KEJADIAN`, berapa pun jumlah barangnya (PO 2026-12-25, GAME-232, GAME-553, GAME-684, GAME-697, GAME-763, USULAN, CR-005).
@@ 47
-GAME-467 Pada produksi massal, efek spesialti dan barang langka berefek berlaku per barang, sama seperti bila setiap barang dibuat satu per satu. `BONUS_HASIL`, `BONUS_EXP` dan `BONUS_EXP_LANGKA` diberikan untuk tiap barang, `PELUANG_HEMAT` diundi untuk tiap barang, dan barang langka berefek aus untuk tiap barang (PO 2026-12-26, GAME-149, GAME-153, GAME-402, GAME-405). Jika barang langka itu kehabisan daya tahan di tengah aksi, efeknya tidak berlaku bagi barang berikutnya dan aksi tetap selesai (USULAN).
+GAME-467 Pada produksi massal, efek spesialti dan barang langka berefek berlaku per barang, sama seperti bila setiap barang dibuat satu per satu. `BONUS_HASIL`, `BONUS_EXP` dan `BONUS_EXP_LANGKA` diberikan untuk tiap barang, `PELUANG_HEMAT` diundi untuk tiap barang, dan barang langka berefek aus untuk tiap barang (PO 2026-12-26, GAME-149, GAME-153, GAME-402, GAME-405). Jika barang langka itu kehabisan daya tahan di tengah aksi, efeknya tidak berlaku bagi barang berikutnya dan aksi tetap selesai (USULAN). Tambahan bengkel mengikuti GAME-349 (USULAN, CR-005).
@@ 57
-## Aturan tepi
+GAME-468 Setelah quest pemula, pemain dengan profesi aktif boleh memilih praktik di Discord dengan membeli satu unit hasil graf profesi lain melalui penawaran satuan pemain lain. Praktik menerima tahap dasar, lintas profesi dan lanjutan tingkat 1 sampai 3. Kegagalan produksi bukan syarat. Praktik tidak menggantikan resep, ujian, EXP profesi atau target pekerjaan graf (USULAN, CR-005).
+
+GAME-469 Praktik memakai `KERJA_PRAKTIK` hitungan GAME-240 atau `KERJA_SURPLUS` yang positif dan lebih kecil bila stok mencapai `STOK_SURPLUS`. Hitung unit yang memenuhi syarat asal dan tersedia dalam penawaran satuan global untuk jenis, cabang, tahap dan tingkat yang sama tepat sebelum pembelian, termasuk unit terpilih. Kecualikan penawaran sendiri, barang tidak sah dan penawaran kedaluwarsa. Periksa stok saat konfirmasi dan penyelesaian. Jika harga, unit atau biaya hitungan berubah, tolak tanpa transaksi (USULAN, CR-005).
+
+GAME-470 Praktik menghabiskan bahan atau barang habis pakai dan menyimpan perlengkapan atau struktur utuh di ruang belajar pribadi menurut GAME-096. Berikan `EXP_SUMBER` pemain yang meningkat dari dasar hingga tingkat lanjutan tertinggi. Pada level pemain maksimum, tidak ada uang atau hadiah pengganti (USULAN, CR-005).
+
+GAME-471 Pembayaran praktik, potongan pasar, penerimaan unit, pemakaian atau pengikatan, hitungan kerja, energi, jeda dan EXP berlaku bersama sekali. Kekurangan salah satu syarat membatalkan semuanya. Pembelian biasa tetap terpisah dan tidak memberi EXP. Praktik, sketsa, pengisian galeri, pemasangan perabot, peningkatan bengkel dan aktivasi perawatan hanya berjalan di Discord menurut GAME-001. Pembelian biasa dan tampilan profil tetap tersedia di kedua kanal (USULAN, CR-005).
+
+GAME-472 Setelah quest pemula, pemain dengan profesi aktif boleh membuat sketsa pribadi tanpa membeli barang. Setiap sketsa yang berhasil memberi `POIN_SKETSA` dan membuka satu tempat galeri yang tetap dapat diisi kemudian. Membuat atau mengisi sketsa tidak memicu hadiah pekerjaan (USULAN, CR-005).
+
+GAME-473 Pemilik boleh mengisi tempat kosong sekali dengan satu hasil graf profesi lain yang memenuhi GAME-474. Ia boleh memasangnya dari stok tersedia, termasuk setelah pembelian biasa. Setelah konfirmasi, ikat unit utuh menurut GAME-096 dan berikan `POIN_ILUSTRASI` sesuai tahap sekali. Poin sketsa dan ilustrasi melekat pada profil dan tidak dapat ditukar atau dipindahkan (USULAN, CR-005).
+
+GAME-474 Untuk praktik, galeri, latihan serta bahan dan alat pameran, hanya hasil graf buatan pemain lain yang sah. Tolak unit tanpa pembuat pemain atau tahap, buatan pengguna sendiri, hasil gabungan dengan salah satu asal tanpa pembuat atau buatan pengguna, serta alat yang tidak dapat dipakai. Periksa seluruh asal walaupun barang berpindah tangan atau pengguna berganti profesi (USULAN, CR-005).
+
+## Aturan tepi
@@ 85
-| EXP pemain | Quest, `work`, achievement dan event | Tidak dibelanjakan (USULAN) |
+| EXP pemain | Quest, `work`, praktik, cerita, achievement dan event | Tidak dibelanjakan |
@@ 86
-| EXP profesi | Pekerjaan, `work` dan ujian | Pindah profesi menyimpan progres |
+| EXP profesi | Pekerjaan, `work`, latihan, quest dan ujian | Pindah profesi menyimpan progres |
@@ 87
-| Masukan ujian | Produksi mitra | Konsumsi dan keausan pada pekerjaan ujian |
+| Masukan ujian | Produksi mitra | Konsumsi dan keausan pada pekerjaan ujian |
+| Praktik dan galeri | Barang graf buatan pemain lain | Bahan praktik habis. Alat praktik dan pajangan keluar permanen dari peredaran |
+| Poin pribadi | Sketsa dan ilustrasi | Koleksi profil tanpa penukaran |
@@ 106
-| `LEVEL_RESEP` | Level profesi per resep | Bab 09, akses resep ujian |
+| `LEVEL_RESEP` | Level profesi per resep | Bab 09, akses resep ujian |
+| `KERJA_PRAKTIK` | Hitungan work per praktik | Bandingkan laju EXP pemain dengan quest |
+| `KERJA_SURPLUS` | Hitungan work saat stok cukup | Uji stok semu dan frekuensi praktik |
+| `STOK_SURPLUS` | Unit layak sebelum pembelian | Uji ketersediaan bagi pemakai produksi |
+| `POIN_SKETSA` | Poin per sketsa pribadi | Uji minat tanpa pembelian |
+| `POIN_ILUSTRASI` | Poin per pajangan menurut tahap | Uji minat dan penarikan stok |
```

## docs/02-gdd/14-marketplace.md

```diff
@@ 13
-GAME-522 Penawaran menampilkan barang, jumlah, asal produksi dan satu harga bulat positif untuk seluruh paket. Tingkat 1 sampai 3 tampil pada hasil lanjutan, dan mutu tampil pada barang bermutu (PO 2026-12-25). Paket hanya dapat dibeli utuh, dan harganya harus di atas biaya tetap pasar (PO 2026-12-23, OQ-048).
+GAME-522 Penawaran menampilkan barang, jumlah, asal produksi dan satu harga bulat positif untuk seluruh paket. Tingkat 1 sampai 3 tampil pada hasil lanjutan dan mutu tampil pada barang bermutu. Paket hanya dapat dibeli utuh. Harga harus melebihi `BIAYA_PASAR` penuh sekalipun pekan ini bebas potongan (OQ-048, USULAN, CR-005).
@@ 17
-GAME-524 Saat pembelian selesai, pembeli memperoleh jumlah yang disepakati dan penjual menerima pembayaran menurut Bab 02 setelah dipotong `BIAYA_PASAR`. Potongan itu hanya berlaku saat laku (PO 2026-12-23, OQ-048).
+GAME-524 Saat pembelian selesai, pembeli memperoleh jumlah yang disepakati dan penjual menerima harga dikurangi potongan pekan penyelesaian menurut GAME-063 dan GAME-064. Pemasangan, penarikan dan kedaluwarsa tidak dikenai potongan (OQ-048, USULAN, CR-005).
@@ 43
-GAME-550 Pemain pertama yang menyerahkan seluruh isi permintaan atau menyelesaikan jasanya menerima bayaran setelah dipotong `BIAYA_PASAR`. Penyerahan sebagian ditolak (PO 2026-12-24. Pemenuh pertama dan potongan: USULAN).
+GAME-550 Pemain pertama yang memenuhi seluruh permintaan pemain atau menyelesaikan jasanya menerima bayaran dikurangi potongan menurut GAME-063 dan GAME-064. Bayaran yang disisihkan harus melebihi `BIAYA_PASAR` penuh sejak pemasangan. Tolak penyerahan sebagian. Pengembalian GAME-549 tetap utuh (USULAN, CR-005).
@@ 104
-| Biaya pasar | Tidak berlaku | `BIAYA_PASAR` hanya menjadi sink jika dikeluarkan dari ekonomi |
+| Biaya pasar | Tidak berlaku | Hanya potongan aktual GAME-524 dan GAME-550 keluar dari ekonomi |
@@ 119
-| `BIAYA_PASAR` | Satuan mata uang terkecil per penjualan | Simulasi margin pemasok, daya beli awal dan arus uang Phase 7 |
+| `BIAYA_PASAR` | Satuan uang per paket atau permintaan selesai sebelum pembebasan | Uji margin penjual dan jasa saat tarif penuh dan nol menurut GAME-063 |
@@ 139
-Putusan : Untuk penjualan biasa, penjual menetapkan harga bulat positif per paket utuh di atas biaya tetap. Potong biaya dari penjual hanya saat laku dan keluarkan dari ekonomi. Batasi penawaran aktif secara global, sisihkan stok sampai laku, ditarik atau mencapai `MASA_PENAWARAN`, lalu bebaskan stok yang belum terjual. Pisahkan lelang dari penjualan biasa menurut GAME-541–546.
+Putusan : Untuk penjualan biasa, penjual menetapkan harga bulat positif per paket utuh di atas biaya tetap. Potong biaya dari penjual hanya saat laku dan keluarkan dari ekonomi. Batasi penawaran aktif secara global, sisihkan stok sampai laku, ditarik atau mencapai `MASA_PENAWARAN`, lalu bebaskan stok yang belum terjual. Pisahkan lelang dari penjualan biasa menurut GAME-541–546.
+Perubahan CR-005: harga tetap di atas biaya penuh. Potongan aktual mengikuti pekan penyelesaian menurut GAME-063 dan GAME-064.
```

## docs/02-gdd/17-housing.md

```diff
@@ 11
-GAME-641 Pemain dapat memakai rumah dasar tanpa biaya. Setiap peningkatan sampai `TINGKAT_RUMAH_MAKSIMUM` mengubah tampilan rumah dan tingkat yang dipakai untuk mencocokkan lawan (USULAN).
+GAME-641 Pemain dapat memakai dan menghias rumah dasar tanpa biaya peningkatan. Hanya peningkatan rumah sampai `TINGKAT_RUMAH_MAKSIMUM` yang mengubah tingkat untuk pencocokan lawan serta tampilan sesuai tingkat (USULAN, CR-005).
@@ 13
-GAME-642 Builder aktif mengerjakan peningkatan atas permintaan pemilik. Pekerjaan memakai bahan Pemotongan kristal dan Peracikan pengikat milik Builder sebanyak `JUMLAH_MASUKAN` per jalur serta mengeluarkan `BIAYA_RUMAH` dari saldo pemilik ke luar ekonomi (USULAN). Bayaran untuk Builder terpisah dari biaya itu dan mengikuti GAME-548 (PO 2026-12-24).
+GAME-642 Builder aktif mengerjakan peningkatan rumah atas permintaan pemilik. Pekerjaan memakai bahan Pemotongan kristal dan Peracikan pengikat milik Builder sebanyak `JUMLAH_MASUKAN` per jalur serta mengeluarkan `BIAYA_RUMAH` dari saldo pemilik ke luar ekonomi. Bayaran untuk Builder terpisah menurut GAME-548 dan GAME-550. Perabot dan bengkel pribadi tidak termasuk jasa ini (USULAN, CR-005).
@@ 23
-## Aturan tepi
+GAME-659 Pemilik dapat memasang perabot hingga `BATAS_PERABOT` per rumah. Pemasangan yang berhasil menghabiskan unit dagang dan menambahkan pajangan permanen di rumah pada profil. Pemasangan di atas batas gagal tanpa konsumsi. Pencurian, pergantian profesi dan peningkatan rumah tidak memindahkan atau menggandakan pajangan (USULAN, CR-005).
+
+## Aturan tepi
@@ 60
-| Biaya rumah | Saldo pemilik | Keluar dari ekonomi saat peningkatan, berhenti pada tingkat maksimal |
+| Biaya rumah | Saldo pemilik | Keluar dari ekonomi saat peningkatan, berhenti pada tingkat maksimal |
+| Perabot | Resep Builder | Unit dagang habis saat dipasang. Tampilan tetap |
@@ 73
-| `BIAYA_RUMAH` | Satuan mata uang terkecil per tingkat | Daya beli setelah pengeluaran untuk profesi |
+| `BIAYA_RUMAH` | Satuan mata uang terkecil per tingkat | Daya beli setelah pengeluaran untuk profesi |
+| `BATAS_PERABOT` | Unit terpasang per rumah | Uji minat dekorasi dan kejenuhan koleksi |
```

## docs/02-gdd/20-event.md

```diff
@@ 23
-## Aturan tepi
+GAME-775 Selama musim GAME-763, setiap aksi pekerjaan graf biasa yang berhasil memberi `POIN_PAMERAN` untuk sketsa musim dan membuka satu permintaan pameran opsional. Sistem menetapkan sekali satu cabang dari kedua cabang Miner, Jewelcraft atau Alchemy. Produksi massal memberi satu kesempatan per aksi. Ujian, kegiatan koleksi dan barang tambahan Builder tidak membuka kesempatan (USULAN, CR-005).
+
+GAME-776 Sebelum musim berakhir, pemain boleh menyerahkan sekali satu bahan mentah, bahan olahan atau barang habis pakai lanjutan tingkat 3 dari cabang yang diminta menurut GAME-474. Bahan habis dan memberi `POIN_BAHAN`. Hanya bersama penyerahan sah itu pemain boleh memakai alat GAME-184 untuk tambahan `POIN_ALAT`. Penyerahan yang gagal tidak memakai bahan atau alat dan tidak mengundi ulang cabang (USULAN, CR-005).
+
+GAME-777 Poin pameran hanya mencatat koleksi profil musim itu, tanpa memengaruhi target atau hadiah event. Kesempatan yang belum dipakai berakhir tepat saat penutupan menurut GAME-765. Poin lama tidak menambah musim baru dan tidak membuka tempat galeri pribadi (USULAN, CR-005).
+
+## Aturan tepi
@@ 53
-| Bahan langka | Paket event | Habis saat membuat Mahakarya menurut GAME-970 (USULAN, CR-002) |
+| Bahan langka | Paket event | Habis saat membuat Mahakarya menurut GAME-970 (USULAN, CR-002) |
+| Pameran | Pekerjaan graf dan kontribusi pemain | Bahan habis, alat aus. Poin koleksi tidak dapat dibelanjakan |
@@ 64
-| `DURASI_EVENT` | Hari per event | Kesempatan bermain lintas hari kerja dan akhir pekan |
+| `DURASI_EVENT` | Hari per event | Kesempatan bermain lintas hari kerja dan akhir pekan |
+| `POIN_PAMERAN` | Poin per aksi graf | Uji partisipasi tanpa belanja |
+| `POIN_BAHAN` | Poin per penyerahan | Uji permintaan bahan tingkat 3 |
+| `POIN_ALAT` | Poin per detail | Uji manfaat alat sesudah biaya perbaikan |
```

## docs/02-gdd/22-anti-exploit.md

```diff
@@ 55
-## Source dan sink
+GAME-849 Setiap aksi asal hanya memberi hak latihan, praktik atau pameran sesuai pemicunya sekali. Praktik dan sketsa adalah kegiatan berenergi di luar pekerjaan graf. Keduanya tidak mengaktifkan efek pekerjaan atau memakai daya tahan barang langka. Pemeriksaan ketersediaan, biaya dan batas berlaku bersama hasilnya. Dua permintaan atas unit, hitungan kerja, tempat galeri, sisa bengkel atau kesempatan yang sama hanya boleh memakai hak itu sekali, termasuk lintas server. Pembekuan mengikuti GAME-807 (USULAN, CR-005).
+
+## Source dan sink
```

## docs/02-gdd/OS-GDD-001_Game-Design-Document.md

```diff
@@ 5
-| Version | 1.0 |
+| Version | 1.1 |
@@ 6
-| Status | Approved |
+| Status | Amended (disetujui PO lewat CR) |
@@ 9
-| Last Updated | 2026-12-28 |
+| Last Updated | 2026-12-29 |
@@ 10
-| Approved By | Vivaldi (Product Owner), Phase 2 (Gate 1) |
+| Approved By | Vivaldi (Product Owner), CR-005 |
@@ 11
-| Approval Date | 2026-12-28 |
+| Approval Date | 2026-12-29 |
@@ 13
-| Related CR | CR-001, CR-002, CR-003, CR-004 |
+| Related CR | CR-001, CR-002, CR-003, CR-004, CR-005 |
@@ 27
-- Label USULAN menandai rincian yang disusun AI. Pokok rancangannya disetujui PO 2026-12-23, dan rinciannya disetujui bersama GDD 1.0 pada 2026-12-28. Label dipertahankan agar asal rincian tetap terlihat. Setelah 1.0, isi GDD hanya berubah lewat CR.
+- Label USULAN menandai rincian yang disusun AI. Untuk GDD 1.0, pokok rancangannya disetujui PO 2026-12-23, dan rinciannya disetujui bersama GDD 1.0 pada 2026-12-28. Label dipertahankan agar asal rincian tetap terlihat. Setelah 1.0, isi GDD hanya berubah lewat CR.
@@ 34
-| 01 Player | `01-player.md` | GAME-001 s.d. 040 | 1.0 |
+| 01 Player | `01-player.md` | GAME-001 s.d. 040 | 1.1 |
@@ 35
-| 02 Currency | `02-currency.md` | GAME-041 s.d. 080 | 1.0 |
+| 02 Currency | `02-currency.md` | GAME-041 s.d. 080 | 1.1 |
@@ 36
-| 03 Inventory | `03-inventory.md` | GAME-081 s.d. 120 | 1.0 |
+| 03 Inventory | `03-inventory.md` | GAME-081 s.d. 120 | 1.1 |
@@ 37
-| 04 Item | `04-item.md` | GAME-121 s.d. 160 | 1.0 |
+| 04 Item | `04-item.md` | GAME-121 s.d. 160 | 1.1 |
@@ 38
-| 05 Equipment | `05-equipment.md` | GAME-161 s.d. 200 | 1.0 |
+| 05 Equipment | `05-equipment.md` | GAME-161 s.d. 200 | 1.1 |
@@ 39
-| 06 Job | `06-job.md` | GAME-201 s.d. 240 | 1.0 |
+| 06 Job | `06-job.md` | GAME-201 s.d. 240 | 1.1 |
@@ 40
-| 07 Gathering | `07-gathering.md` | GAME-241 s.d. 280 | 1.0 |
+| 07 Gathering | `07-gathering.md` | GAME-241 s.d. 280 | 1.1 |
@@ 42
-| 09 Recipe | `09-recipe.md` | GAME-321 s.d. 360 | 1.0 |
+| 09 Recipe | `09-recipe.md` | GAME-321 s.d. 360 | 1.1 |
@@ 43
-| 10 Cooldown dan energi | `10-cooldown.md` | GAME-361 s.d. 400 | 1.0 |
+| 10 Cooldown dan energi | `10-cooldown.md` | GAME-361 s.d. 400 | 1.1 |
@@ 44
-| 11 Buff/Debuff | `11-buff-debuff.md` | GAME-401 s.d. 440 | 1.0 |
+| 11 Buff/Debuff | `11-buff-debuff.md` | GAME-401 s.d. 440 | 1.1 |
@@ 45
-| 12 Progression | `12-progression.md` | GAME-441 s.d. 480 | 1.0 |
+| 12 Progression | `12-progression.md` | GAME-441 s.d. 480 | 1.1 |
@@ 47
-| 14 Marketplace | `14-marketplace.md` | GAME-521 s.d. 560 | 1.0 |
+| 14 Marketplace | `14-marketplace.md` | GAME-521 s.d. 560 | 1.1 |
@@ 50
-| 17 Housing | `17-housing.md` | GAME-641 s.d. 680 | 1.0 |
+| 17 Housing | `17-housing.md` | GAME-641 s.d. 680 | 1.1 |
@@ 53
-| 20 Event | `20-event.md` | GAME-761 s.d. 800 | 1.0 |
+| 20 Event | `20-event.md` | GAME-761 s.d. 800 | 1.1 |
@@ 55
-| 22 Anti-Exploit Rules | `22-anti-exploit.md` | GAME-841 s.d. 900 | 1.0 |
+| 22 Anti-Exploit Rules | `22-anti-exploit.md` | GAME-841 s.d. 900 | 1.1 |
```

## docs/02-gdd/OS-GDD-002_Rule-Index.md

```diff
@@ 5
-| Version | 1.0 |
+| Version | 1.1 |
@@ 6
-| Status | Approved |
+| Status | Amended (disetujui PO lewat CR) |
@@ 9
-| Last Updated | 2026-12-28 |
+| Last Updated | 2026-12-29 |
@@ 10
-| Approved By | Vivaldi (Product Owner), Phase 2 (Gate 1) |
+| Approved By | Vivaldi (Product Owner), CR-005 |
@@ 11
-| Approval Date | 2026-12-28 |
+| Approval Date | 2026-12-29 |
@@ 13
-| Related CR | CR-001, CR-002, CR-003, CR-004 |
+| Related CR | CR-001, CR-002, CR-003, CR-004, CR-005 |
@@ 20
-Status "USULAN" berarti seluruh atau sebagian aturan itu adalah rincian susunan AI. PO menyetujuinya bersama GDD 1.0 pada 2026-12-28, dan label ini hanya menunjukkan asalnya. "Tanpa label" berarti bab tidak menandainya sebagai usulan. Bab 13 tetap draf Post-MVP dan tidak ikut disetujui sebagai baseline.
+Status "USULAN" berarti seluruh atau sebagian aturan itu adalah rincian susunan AI. Label menunjukkan asal rincian. Persetujuan mengikuti GDD 1.0 dan CR yang tercantum pada versi berlaku. "Tanpa label" berarti bab tidak menandainya sebagai usulan. Bab 13 tetap draf Post-MVP dan tidak ikut disetujui sebagai baseline.
@@ 22
-Jumlah: 512 aturan, 234 di antaranya memuat usulan.
+Jumlah: 543 aturan, 282 di antaranya memuat usulan.
@@ 30
-| GAME-003 | Pemain dapat melihat profil sendiri dan profil pemain lain. | Tanpa label | OQ-013 |
+| GAME-003 | Pemain dapat melihat profil sendiri dan profil pemain lain, termasuk galeri, poin koleksi dan perabot yang dipajang. | USULAN | CR-005, OQ-013 |
@@ 70
-| GAME-059 | Uang keluar dari ekonomi melalui potongan penjualan di pasar, lelang dan jual beli langsung, biaya perbaikan mandiri, biaya pindah profesi, biaya peningkatan rumah, pembelian kosmetik dan pembelian barang umum dari sistem. | Tanpa label | — |
+| GAME-059 | Uang keluar dari ekonomi melalui potongan pasar termasuk permintaan pemain saat berlaku, potongan lelang dan jual beli langsung, biaya perbaikan mandiri, biaya pindah profesi, biaya peningkatan rumah, pembelian kosmetik dan pembelian barang umum dari sistem. | USULAN | CR-005 |
@@ 72
-| GAME-061 | Kosmetik hanya mengubah tampilan profil tanpa memengaruhi hasil kerja, EXP, energi, jeda atau harga. | USULAN | — |
+| GAME-061 | Kosmetik, poin koleksi, pajangan dan perabot hanya mengubah tampilan. | USULAN | CR-005 |
@@ 73
-| GAME-062 | Semua profesi pada tingkat keahlian yang sama menerima `UPAH_PER_ENERGI` yang sama. | Tanpa label | RSK-002 |
+| GAME-062 | Semua profesi pada tingkat keahlian yang sama menerima `UPAH_PER_ENERGI` yang sama. | Tanpa label | RSK-002 |
+| GAME-063 | Saat pekan GAME-381 dimulai, sistem membandingkan uang pemain sedunia dengan `AMBANG_BIAYA` persen dari `ACUAN_UANG` yang positif dan tetap selama versi ekonomi berlaku. | USULAN | CR-005 |
+| GAME-064 | Hitung semua saldo pemain pada awal pekan menurut GAME-381 sebelum memproses aksi periode baru, termasuk saldo beku, cadangan rumah dan uang yang disisihkan untuk permintaan atau lelang, masing-masing sekali. | USULAN | CR-005 |
@@ 93
-| GAME-095 | Memindahkan atau menghabiskan barang hadiah tidak membuka kembali klaim yang telah dipakai. | Tanpa label | — |
+| GAME-095 | Memindahkan atau menghabiskan barang hadiah tidak membuka kembali klaim yang telah dipakai. | Tanpa label | — |
+| GAME-096 | Alat praktik dan semua pajangan galeri tetap utuh dalam persediaan pemilik dengan asal, kondisi, nomor seri bila ada dan pemakaian kapasitas semula. | USULAN | CR-005 |
+| GAME-097 | Stok terikat dan bebas selalu terpisah, termasuk saat tumpukan dipecah atau disatukan. | USULAN | CR-005 |
@@ 105
-| GAME-127 | Hasil produksi lintas profesi dan hasil lanjutan sama-sama memenuhi syarat tahap masukan lanjutan, dengan pemeriksaan pembuat terpisah di Bab 06. | Tanpa label | — |
+| GAME-127 | Hanya hasil graf lintas profesi dan hasil graf lanjutan yang memenuhi syarat tahap masukan lanjutan. | USULAN | CR-005 |
@@ 133
-| GAME-155 | Hasil graf yang masih dapat dipakai dan spesialti yang belum dipakai dapat diperdagangkan. | Tanpa label | OQ-042 |
+| GAME-155 | Hasil graf yang masih dapat dipakai dan tersedia, spesialti yang belum dipakai dan barang tambahan Builder GAME-157 yang belum diaktifkan dapat diperdagangkan. | USULAN | CR-005, OQ-042 |
@@ 134
-| GAME-156 | Barang langka berefek tidak dapat digabung. | Tanpa label | — |
+| GAME-156 | Barang langka berefek tidak dapat digabung. | Tanpa label | — |
+| GAME-157 | Kit kerja, peningkatan bengkel pribadi, paket perawatan dan perabot adalah empat barang tambahan Builder tanpa mutu atau nomor seri. | USULAN | CR-005 |
+| GAME-158 | Pemakaian sah menghabiskan satu unit barang tambahan Builder dan mencatat manfaatnya pada akun pemakai. | USULAN | CR-005 |
@@ 162
-| GAME-183 | Setiap Miner memiliki tambang permanen dan setiap Blacksmith memiliki bengkel permanen. | Tanpa label | — |
+| GAME-183 | Setiap Miner memiliki tambang permanen dan setiap Blacksmith memiliki bengkel permanen. | Tanpa label | — |
+| GAME-184 | Untuk latihan dan detail pameran, Miner boleh memakai struktur Konstruksi tambang, Blacksmith struktur Konstruksi bengkel, Jewelcraft perlengkapan Tempa presisi, Alchemy perlengkapan Tempa industri dan Builder salah satu dari kedua perlengkapan Tempa. | USULAN | CR-005 |
+| GAME-185 | Setiap pemakaian sukarela GAME-184 yang memberi bonus mengauskan alat sekali menurut GAME-163 dan GAME-181. | USULAN | CR-005 |
@@ 191
-| GAME-224 | Command `work` tidak menghasilkan barang, berbeda dari pekerjaan dasar GAME-206. | USULAN | — |
+| GAME-224 | Hasil langsung `work` hanya uang dan EXP menurut GAME-223. | USULAN | CR-005 |
@@ 198
-| GAME-231 | Setiap profesi memiliki kelebihan dan kekurangan sendiri. | USULAN | OQ-052 |
+| GAME-231 | Setiap profesi memiliki kelebihan dan kekurangan sendiri. | USULAN | CR-005, OQ-052 |
@@ 199
-| GAME-232 | Pekerjaan graf dan `work` yang berhasil sesekali memunculkan cerita pendek menurut `PELUANG_KEJADIAN`, dengan satu pilihan aman dan satu pilihan berisiko. | USULAN | — |
+| GAME-232 | Pekerjaan graf biasa dan `work` yang berhasil dapat memunculkan cerita pendek menurut `PELUANG_KEJADIAN`, dengan pilihan aman dan berisiko. | USULAN | CR-005 |
@@ 200
-| GAME-233 | Hasil dan EXP pekerjaan sudah diterima sebelum cerita muncul, dan tidak ada pilihan yang menguranginya. | Tanpa label | — |
+| GAME-233 | Hasil dan EXP pekerjaan sudah diterima sebelum cerita muncul dan tidak berkurang karena pilihan pemain. | USULAN | CR-005 |
@@ 201
-| GAME-234 | Bonus pekerjaan graf berupa bahan mentah, bahan olahan atau barang habis pakai setara hasil dasar tanpa pembuat pemain. | USULAN | RSK-002 |
+| GAME-234 | Bonus cerita pekerjaan graf berupa bahan mentah, bahan olahan atau barang habis pakai setara hasil dasar tanpa pembuat pemain. | USULAN | CR-005, RSK-002 |
@@ 202
-| GAME-235 | Setiap kejadian hanya dapat dijawab sekali oleh pelaksana pekerjaannya. | USULAN | — |
+| GAME-235 | Hanya pelaksana dapat menjawab sekali sebelum `MASA_KEJADIAN` berakhir. | USULAN | CR-005 |
+| GAME-236 | Peluang berhasil pada pilihan berisiko cerita `work` adalah `PELUANG_TANPA_KIT`. | USULAN | CR-005 |
+| GAME-237 | Hanya pemilik yang boleh menghabiskan bahan GAME-236 untuk resep produksi lintas profesi yang sesuai saat profesi itu aktif. | USULAN | CR-005 |
+| GAME-238 | Jika kit tidak tersedia atau persediaan tidak dapat menampung kemungkinan hadiah setelah konsumsi, pilihan dengan kit ditolak sebelum undian. | USULAN | CR-005 |
+| GAME-239 | Sebelum Legendary, pemain boleh menyertakan latihan dengan alat GAME-184 pada `work` yang berhasil. | USULAN | CR-005 |
+| GAME-240 | Setiap `work` yang berhasil menambah satu hitungan kerja yang belum dipakai untuk praktik pada akun pemain. | USULAN | CR-005 |
@@ 217
-| GAME-250 | Penambangan menghasilkan bahan tanpa upah langsung. | USULAN | CR-002, OQ-037 |
+| GAME-250 | Penambangan menghasilkan bahan tanpa upah langsung. | USULAN | CR-002, CR-005, OQ-037 |
@@ 248
-| GAME-321 | Setiap resep dasar menghasilkan kategori untuk konsumen yang sama dengan cabangnya tanpa masukan barang. | Tanpa label | OQ-027 |
+| GAME-321 | Setiap resep dasar menghasilkan kategori untuk konsumen yang sama dengan cabangnya tanpa masukan barang. | USULAN | CR-005, OQ-027 |
@@ 249
-| GAME-322 | Tambang logam memakai barang habis pakai Peracikan ekstraktan dan struktur Konstruksi tambang untuk menghasilkan bahan mentah bagi Blacksmith. | Tanpa label | — |
+| GAME-322 | Tambang logam memakai barang habis pakai Peracikan ekstraktan dan struktur Konstruksi tambang untuk menghasilkan `JUMLAH_HASIL` unit bahan mentah bagi Blacksmith. | USULAN | CR-005 |
@@ 250
-| GAME-323 | Tambang kristal memakai barang habis pakai Peracikan ekstraktan dan struktur Konstruksi tambang untuk menghasilkan bahan mentah bagi Jewelcraft. | Tanpa label | — |
+| GAME-323 | Tambang kristal memakai barang habis pakai Peracikan ekstraktan dan struktur Konstruksi tambang untuk menghasilkan `JUMLAH_HASIL` unit bahan mentah bagi Jewelcraft. | USULAN | CR-005 |
@@ 251
-| GAME-324 | Tempa presisi memakai bahan mentah Tambang logam dan struktur Konstruksi bengkel untuk menghasilkan perlengkapan bagi Jewelcraft. | Tanpa label | — |
+| GAME-324 | Tempa presisi memakai `JUMLAH_MASUKAN` unit bahan mentah Tambang logam dan struktur Konstruksi bengkel untuk menghasilkan perlengkapan bagi Jewelcraft. | USULAN | CR-005 |
@@ 252
-| GAME-325 | Tempa industri memakai bahan mentah Tambang logam dan struktur Konstruksi bengkel untuk menghasilkan perlengkapan bagi Alchemy. | Tanpa label | — |
+| GAME-325 | Tempa industri memakai `JUMLAH_MASUKAN` unit bahan mentah Tambang logam dan struktur Konstruksi bengkel untuk menghasilkan perlengkapan bagi Alchemy. | USULAN | CR-005 |
@@ 253
-| GAME-326 | Pemurnian mineral memakai bahan mentah Tambang kristal dan perlengkapan Tempa presisi untuk menghasilkan bahan olahan bagi Alchemy. | Tanpa label | — |
+| GAME-326 | Pemurnian mineral memakai `JUMLAH_MASUKAN` unit bahan mentah Tambang kristal dan perlengkapan Tempa presisi untuk menghasilkan bahan olahan bagi Alchemy. | USULAN | CR-005 |
@@ 254
-| GAME-327 | Pemotongan kristal memakai bahan mentah Tambang kristal dan perlengkapan Tempa presisi untuk menghasilkan bahan olahan bagi Builder. | Tanpa label | — |
+| GAME-327 | Pemotongan kristal memakai `JUMLAH_MASUKAN` unit bahan mentah Tambang kristal dan perlengkapan Tempa presisi untuk menghasilkan bahan olahan bagi Builder. | USULAN | CR-005 |
@@ 260
-| GAME-333 | Resep memerlukan `JUMLAH_MASUKAN` per jalur dan menghasilkan `JUMLAH_HASIL` sesuai cabang. | USULAN | OQ-055 |
+| GAME-333 | Tiap resep memakai `JUMLAH_MASUKAN` per jalur dan memberi `JUMLAH_HASIL` menurut resep dan tahap. | USULAN | CR-005, OQ-055 |
@@ 270
-| GAME-343 | Dua resep yang bersaing atas masukan terakhir tidak dapat sama-sama menghabiskannya. | Tanpa label | — |
+| GAME-343 | Dua resep yang bersaing atas masukan terakhir tidak dapat sama-sama menghabiskannya. | Tanpa label | — |
+| GAME-344 | Builder yang telah membuka produksi lintas profesi dapat memilih satu jenis barang GAME-157 per resep. | USULAN | CR-005 |
+| GAME-345 | Pemain dari setiap profesi dapat memasang peningkatan bengkel pribadi hingga `BATAS_BENGKEL` per akun. | USULAN | CR-005 |
+| GAME-346 | Sejak pemasangan, setiap resep graf biasa yang berhasil menambah penghitung jenis, cabang dan tahap hasil itu sebesar `JUMLAH_HASIL` biasa dikali tingkat peningkatan. | USULAN | CR-005 |
+| GAME-347 | Pada bengkel maksimal, hitung juga unit biasa seperti GAME-346 tanpa pengali untuk jenis, cabang dan tahap yang sama. | USULAN | CR-005 |
+| GAME-348 | Unit tambahan bengkel mengikuti jenis, tahap, tingkat dan pembuat hasil biasa. | USULAN | CR-005 |
+| GAME-349 | Produksi massal menerapkan GAME-346 sampai GAME-348 berurutan per resep seperti produksi tunggal. | USULAN | CR-005 |
@@ 293
-| GAME-378 | `work` dan pekerjaan yang menghasilkan barang memakai jatah energi yang sama. | USULAN | — |
+| GAME-378 | `work`, produksi, jasa, praktik dan sketsa pribadi memakai jatah energi yang sama. | USULAN | CR-005 |
@@ 294
-| GAME-379 | Energi dan satu jeda kerja bersama dikenakan pada pekerjaan dasar, produksi lintas profesi, pekerjaan lanjutan, `work` dan perbaikan oleh profesi yang berhasil. | USULAN | OQ-046 |
+| GAME-379 | Energi dan satu jeda kerja bersama berlaku pada pekerjaan dasar, produksi lintas profesi, pekerjaan lanjutan, `work`, perbaikan oleh profesi, peningkatan rumah, produksi spesialti, resep GAME-344, praktik dan sketsa pribadi yang berhasil. | USULAN | CR-005, OQ-046 |
@@ 295
-| GAME-380 | Profil, pemilihan profesi, pemasangan penawaran atau permintaan, pembelian dan pertukaran bebas dari energi dan jeda kerja. | USULAN | OQ-046 |
+| GAME-380 | Profil, pemilihan profesi, pemasangan penawaran atau permintaan, pembelian dan pertukaran bebas energi dan jeda kerja. | USULAN | CR-005, OQ-046 |
@@ 303
-| GAME-402 | Alchemy menambah `BONUS_HASIL` pada jumlah bahan mentah, bahan olahan atau barang habis pakai hasil graf. | USULAN | OQ-029 |
+| GAME-402 | Alchemy menambah `BONUS_HASIL` pada jumlah bahan mentah, bahan olahan atau barang habis pakai hasil graf. | USULAN | CR-005, OQ-029 |
@@ 324
-| GAME-442 | Quest menjadi jalur progres utama. | Tanpa label | CR-002, OQ-025 |
+| GAME-442 | Quest menjadi jalur progres utama. | USULAN | CR-002, CR-005, OQ-025 |
@@ 325
-| GAME-443 | `work` memberi EXP pemain dan profesi aktif. | USULAN | CR-002, OQ-037 |
+| GAME-443 | `work` memberi EXP pemain dan profesi aktif. | USULAN | CR-002, CR-005, OQ-037 |
@@ 327
-| GAME-445 | Setiap sumber memberi `EXP_SUMBER` pada jalur yang dituju. | USULAN | — |
+| GAME-445 | Setiap sumber progres biasa memberi `EXP_SUMBER` pada jalur yang dituju, dibedakan per tahap barang untuk praktik dan terpisah untuk latihan. | USULAN | CR-005 |
@@ 346
-| GAME-464 | Pemain dapat membuat barang pada tingkat keahliannya dan semua tingkat di bawahnya. | Tanpa label | — |
+| GAME-464 | Pemain dapat membuat barang pada tingkat keahliannya dan semua tingkat di bawahnya. | USULAN | CR-005 |
@@ 348
-| GAME-466 | Satu aksi produksi massal dihitung sebagai satu pekerjaan untuk target quest harian, quest mingguan, event dan permintaan Onee-sama, serta untuk satu undian kejadian menurut `PELUANG_KEJADIAN`, berapa pun jumlah barangnya. | Tanpa label | — |
+| GAME-466 | Satu aksi produksi massal dihitung sebagai satu pekerjaan untuk kesempatan pameran, target quest harian, quest mingguan, event dan permintaan Onee-sama, serta untuk satu undian kejadian menurut `PELUANG_KEJADIAN`, berapa pun jumlah barangnya. | USULAN | CR-005 |
@@ 349
-| GAME-467 | Pada produksi massal, efek spesialti dan barang langka berefek berlaku per barang, sama seperti bila setiap barang dibuat satu per satu. | USULAN | — |
+| GAME-467 | Pada produksi massal, efek spesialti dan barang langka berefek berlaku per barang, sama seperti bila setiap barang dibuat satu per satu. | USULAN | CR-005 |
+| GAME-468 | Setelah quest pemula, pemain dengan profesi aktif boleh memilih praktik di Discord dengan membeli satu unit hasil graf profesi lain melalui penawaran satuan pemain lain. | USULAN | CR-005 |
+| GAME-469 | Praktik memakai `KERJA_PRAKTIK` hitungan GAME-240 atau `KERJA_SURPLUS` yang positif dan lebih kecil bila stok mencapai `STOK_SURPLUS`. | USULAN | CR-005 |
+| GAME-470 | Praktik menghabiskan bahan atau barang habis pakai dan menyimpan perlengkapan atau struktur utuh di ruang belajar pribadi menurut GAME-096. | USULAN | CR-005 |
+| GAME-471 | Pembayaran praktik, potongan pasar, penerimaan unit, pemakaian atau pengikatan, hitungan kerja, energi, jeda dan EXP berlaku bersama sekali. | USULAN | CR-005 |
+| GAME-472 | Setelah quest pemula, pemain dengan profesi aktif boleh membuat sketsa pribadi tanpa membeli barang. | USULAN | CR-005 |
+| GAME-473 | Pemilik boleh mengisi tempat kosong sekali dengan satu hasil graf profesi lain yang memenuhi GAME-474. | USULAN | CR-005 |
+| GAME-474 | Untuk praktik, galeri, latihan serta bahan dan alat pameran, hanya hasil graf buatan pemain lain yang sah. | USULAN | CR-005 |
@@ 371
-| GAME-522 | Penawaran menampilkan barang, jumlah, asal produksi dan satu harga bulat positif untuk seluruh paket. | Tanpa label | OQ-048 |
+| GAME-522 | Penawaran menampilkan barang, jumlah, asal produksi dan satu harga bulat positif untuk seluruh paket. | USULAN | CR-005, OQ-048 |
@@ 373
-| GAME-524 | Saat pembelian selesai, pembeli memperoleh jumlah yang disepakati dan penjual menerima pembayaran menurut Bab 02 setelah dipotong `BIAYA_PASAR`. | Tanpa label | OQ-048 |
+| GAME-524 | Saat pembelian selesai, pembeli memperoleh jumlah yang disepakati dan penjual menerima harga dikurangi potongan pekan penyelesaian menurut GAME-063 dan GAME-064. | USULAN | CR-005, OQ-048 |
@@ 399
-| GAME-550 | Pemain pertama yang menyerahkan seluruh isi permintaan atau menyelesaikan jasanya menerima bayaran setelah dipotong `BIAYA_PASAR`. | USULAN | — |
+| GAME-550 | Pemain pertama yang memenuhi seluruh permintaan pemain atau menyelesaikan jasanya menerima bayaran dikurangi potongan menurut GAME-063 dan GAME-064. | USULAN | CR-005 |
@@ 461
-| GAME-641 | Pemain dapat memakai rumah dasar tanpa biaya. | USULAN | — |
+| GAME-641 | Pemain dapat memakai dan menghias rumah dasar tanpa biaya peningkatan. | USULAN | CR-005 |
@@ 462
-| GAME-642 | Builder aktif mengerjakan peningkatan atas permintaan pemilik. | USULAN | — |
+| GAME-642 | Builder aktif mengerjakan peningkatan rumah atas permintaan pemilik. | USULAN | CR-005 |
@@ 478
-| GAME-658 | Pencurian memakai batas percobaan dan jeda korban tersendiri tanpa memotong energi kerja. | USULAN | OQ-046 |
+| GAME-658 | Pencurian memakai batas percobaan dan jeda korban tersendiri tanpa memotong energi kerja. | USULAN | OQ-046 |
+| GAME-659 | Pemilik dapat memasang perabot hingga `BATAS_PERABOT` per rumah. | USULAN | CR-005 |
@@ 544
-| GAME-774 | Penyelesaian event juga dapat memberi satu barang langka berefek khas musim itu menurut `PELUANG_LANGKA`. | USULAN | OQ-043 |
+| GAME-774 | Penyelesaian event juga dapat memberi satu barang langka berefek khas musim itu menurut `PELUANG_LANGKA`. | USULAN | OQ-043 |
+| GAME-775 | Selama musim GAME-763, setiap aksi pekerjaan graf biasa yang berhasil memberi `POIN_PAMERAN` untuk sketsa musim dan membuka satu permintaan pameran opsional. | USULAN | CR-005 |
+| GAME-776 | Sebelum musim berakhir, pemain boleh menyerahkan sekali satu bahan mentah, bahan olahan atau barang habis pakai lanjutan tingkat 3 dari cabang yang diminta menurut GAME-474. | USULAN | CR-005 |
+| GAME-777 | Poin pameran hanya mencatat koleksi profil musim itu, tanpa memengaruhi target atau hadiah event. | USULAN | CR-005 |
@@ 586
-| GAME-848 | Jika staf membuktikan bahwa pemain sengaja memutar nilai melalui pencurian untuk menghindari batas perdagangan, perhitungan selisih mencakup kedua arah transfer serta bagian yang sudah dikembalikan. | USULAN | — |
+| GAME-848 | Jika staf membuktikan bahwa pemain sengaja memutar nilai melalui pencurian untuk menghindari batas perdagangan, perhitungan selisih mencakup kedua arah transfer serta bagian yang sudah dikembalikan. | USULAN | — |
+| GAME-849 | Setiap aksi asal hanya memberi hak latihan, praktik atau pameran sesuai pemicunya sekali. | USULAN | CR-005 |
```

## docs/02-gdd/OS-GDD-003_Source-Sink-Inventory.md

```diff
@@ 5
-| Version | 1.0 |
+| Version | 1.1 |
@@ 6
-| Status | Approved |
+| Status | Amended (disetujui PO lewat CR) |
@@ 9
-| Last Updated | 2026-12-28 |
+| Last Updated | 2026-12-29 |
@@ 10
-| Approved By | Vivaldi (Product Owner), Phase 2 (Gate 1) |
+| Approved By | Vivaldi (Product Owner), CR-005 |
@@ 11
-| Approval Date | 2026-12-28 |
+| Approval Date | 2026-12-29 |
@@ 13
-| Related CR | CR-001, CR-002, CR-004 |
+| Related CR | CR-001, CR-002, CR-004, CR-005 |
@@ 28
-| Biaya pasar | Sink, berulang | GAME-059, `BIAYA_PASAR` | Diputuskan. Rincian diputuskan (OQ-048) |
+| Biaya pasar dan permintaan pemain | Sink hanya pada pekan berbayar, sekali saat selesai | GAME-059, GAME-063, GAME-064, GAME-524, GAME-550 | Tarif penuh atau nol berlaku global (CR-005) |
@@ 36
-| Harga jual beli dan bayaran permintaan | Perpindahan antarpemain | GAME-042, GAME-524, GAME-550 | Tidak mengubah jumlah uang beredar |
+| Harga jual beli dan bayaran permintaan | Perpindahan antarpemain | GAME-042, GAME-524, GAME-550 | Harga berpindah antarpemain. Hanya potongan aktual keluar |
@@ 51
-| Struktur | Builder, alat sederhana hari pertama, hadiah permintaan Onee-sama | Miner, Blacksmith, boss, Mahakarya | Rusak total atau digabung | GAME-163, GAME-168, GAME-285, GAME-554, GAME-702 |
+| Struktur | Builder, alat sederhana hari pertama, hadiah permintaan Onee-sama | Miner, Blacksmith, boss, Mahakarya | Rusak total atau digabung | GAME-163, GAME-168, GAME-285, GAME-554, GAME-702 |
+| Tambahan hasil graf | Peningkatan dan perawatan bengkel pribadi | Mengikuti hasil biasa | Sama dengan unit asal, tanpa pengulangan bonus | GAME-346 sampai GAME-349 |
+| Kit kerja | Resep tambahan Builder | Pilihan berisiko Blacksmith atau Jewelcraft | Habis sebelum undian, termasuk saat gagal | GAME-157, GAME-236, GAME-344 |
+| Bahan dasar terikat | Sukses dengan kit | Produksi lintas profesi pemilik | Habis sesuai resep, pengembalian tetap terikat | GAME-237, GAME-402 |
+| Peningkatan dan paket perawatan | Resep tambahan Builder | Bengkel pribadi | Unit habis saat dipasang atau diaktifkan, manfaat perawatan terpakai sekali | GAME-158, GAME-345 sampai GAME-347 |
+| Perabot | Resep tambahan Builder | Dekorasi rumah | Unit dagang habis saat dipasang, tampilan tetap | GAME-659 |
+| Hasil graf untuk praktik dan galeri | Stok pemain lain | Praktik atau ilustrasi | Bahan praktik habis. Alat praktik dan semua ilustrasi terikat utuh di luar peredaran | GAME-096, GAME-468 sampai GAME-474 |
+| Hasil graf untuk latihan dan pameran | Alat serta bahan tingkat 3 | EXP latihan atau poin koleksi | Bahan pameran habis, alat aus normal | GAME-184, GAME-185, GAME-239, GAME-776 |
@@ 57
-Temuan, kejadian saat bekerja dan hadiah tujuh hari menambah barang setara hasil dasar tanpa pembuat pemain (GAME-234, GAME-701–703, GAME-907). Potret Onee-sama hanya pajangan dan tidak memiliki sink (GAME-919).
+Temuan, kejadian graf atau keberhasilan dengan kit dan hadiah tujuh hari menambah barang setara hasil dasar tanpa pembuat pemain (GAME-234, GAME-236, GAME-701–703, GAME-907). Potret Onee-sama hanya pajangan dan tidak memiliki sink (GAME-919).
@@ 63
-EXP, gelar dan tampilan tidak dapat dipindahkan dan tidak memiliki sink. Energi terpakai saat bekerja dan diganti pada periode berikutnya (Bab 10).
+EXP, gelar dan tampilan tidak dapat dipindahkan dan tidak memiliki sink. Energi terpakai saat bekerja dan diganti pada periode berikutnya (Bab 10).
+
+Poin koleksi dari sketsa, ilustrasi dan pameran tidak dapat dipindahtangankan atau ditukar. Latihan memberi EXP profesi dan praktik memberi EXP pemain. Hitungan dari `work` habis saat praktik. Hak perawatan berakhir ketika unit bonusnya terbit (CR-005).
@@ 69
-- Barang yang dibuat pemain dan hanya disimpan tidak pernah mencapai sink (RSK-019).
+- Barang yang dibuat pemain dan hanya disimpan tidak pernah mencapai sink (RSK-019).
+- Praktik dan galeri menarik barang yang semula dapat dipakai. Uji pasokan untuk produksi serta pertumbuhan uang saat biaya dibebaskan (CR-005).
```

## docs/01-product/OS-LOOP-001_Core-Loop-Document.md

```diff
@@ 5
-| Version | 1.3 |
+| Version | 1.4 |
@@ 9
-| Last Updated | 2026-12-24 |
+| Last Updated | 2026-12-29 |
@@ 10
-| Approved By | Vivaldi (Product Owner), Phase 1 (Gate 1 bagian pertama) |
+| Approved By | Vivaldi (Product Owner), CR-005 |
@@ 11
-| Approval Date | 2026-12-22 |
+| Approval Date | 2026-12-29 |
@@ 13
-| Related CR | CR-001, CR-002, CR-003, CR-004 |
+| Related CR | CR-001, CR-002, CR-003, CR-004, CR-005 |
@@ 39
-| Hasil terjual di marketplace | Penjual menerima mata uang dari pembeli | Membeli masukan yang tidak dapat dibuat sendiri. Memasang penawaran belum menghasilkan uang. Uang pertama berasal dari hadiah quest (OQ-037). |
+| Hasil terjual di marketplace | Penjual menerima harga setelah potongan pekan penyelesaian, yang dapat bernilai nol (CR-005) | Membeli masukan dari mitra. Memasang penawaran belum menghasilkan uang. Uang pertama berasal dari hadiah quest (OQ-037). |
@@ 40
-| Pemain memenuhi permintaan barang atau jasa | Bayaran yang sudah disisihkan peminta. Permintaan atas nama Onee-sama dibayar dari anggaran mingguan (CR-004) | Memeriksa kebutuhan pemain lain dan menunggu permintaan kejutan berikutnya. |
+| Pemain memenuhi permintaan barang atau jasa | Bayaran pemain yang sudah disisihkan, dikurangi potongan pekan penyelesaian (CR-005). Permintaan atas nama Onee-sama dibayar dari anggaran mingguan (CR-004) | Memeriksa kebutuhan pemain lain dan menunggu permintaan kejutan berikutnya. |
@@ 42
-| Command `work` selesai | EXP pemain, EXP profesi aktif dan uang, dengan memakai energi harian dan mingguan (CR-002) | Tersedia saat pasokan mitra belum ada. EXP ini tidak membuka tahap lanjut (OQ-029). |
+| Command `work` selesai | EXP pemain, EXP profesi aktif dan uang, dengan memakai jatah mingguan serta jatah harian pada hari kerja (CR-002, CR-005) | Tersedia saat pasokan mitra belum ada. EXP ini tidak membuka tahap lanjut (OQ-029). |
@@ 43
-| Pekerjaan memunculkan kejadian singkat | Bonus kecil dari pilihan aman atau berisiko, tanpa mengurangi hasil kerja (CR-004) | Membaca petunjuk dan menebak dengan alasan. |
+| Pekerjaan memunculkan kejadian singkat | Bonus kecil dari pilihan aman atau berisiko, tanpa mengurangi hasil kerja (CR-004) | Membaca petunjuk dan menebak dengan alasan. |
+| Pemain memakai kit pada cerita berisiko saat `work` | Blacksmith atau Jewelcraft berpeluang memperoleh bahan dasar terikat tanpa mengubah upah | Menimbang biaya kit terhadap kebutuhan logam atau kristal. |
+| Pemain berlatih saat `work` atau mengikuti pameran sesudah pekerjaan graf | Alat tingkat 3 membantu latihan profesi sebelum Legendary atau menambah detail saat bahan pameran diserahkan | Menilai manfaat pemakaian alat dan biaya perbaikan. |
+| Pemain memakai hitungan `work` dan membeli satu hasil profesi lain untuk praktik | EXP pemain. Bahan habis atau alat disimpan permanen | Memanfaatkan waktu tunggu tanpa menggantikan ujian. |
+| Pemain membuat sketsa pribadi | Poin dan tempat galeri yang dapat diisi kemudian dengan barang terikat | Mengoleksi ilustrasi ketika pasokan tersedia. |
@@ 50
-Menurut OS-LOOP-002, Blacksmith dan Jewelcraft menghabiskan bahan mentah. Alchemy dan Builder menghabiskan bahan olahan. Builder dan Miner mengonsumsi barang habis pakai (*consumable*). Pemakaian berulang mengauskan perlengkapan (*equipment*) dan struktur sampai keduanya keluar permanen dari peredaran (OQ-028). Jual beli hanya memindahkan kepemilikan. Sink barang tidak membuktikan bahwa mata uang keluar dari ekonomi (RSK-002). Ukuran keberhasilan produk mengikuti Charter dan OQ-022.
+Menurut OS-LOOP-002, Blacksmith dan Jewelcraft menghabiskan bahan mentah. Alchemy dan Builder menghabiskan bahan olahan. Builder dan Miner mengonsumsi barang habis pakai (*consumable*). Pemakaian berulang mengauskan perlengkapan (*equipment*) dan struktur sampai keduanya keluar permanen dari peredaran (OQ-028). Harga berpindah antarpemain. Potongan aktual keluar dari ekonomi. Praktik dan galeri dapat menarik barang utuh secara permanen. Sink barang tidak membuktikan bahwa mata uang keluar dari ekonomi (RSK-002). Ukuran keberhasilan produk mengikuti Charter dan OQ-022.
@@ 64
-| Mid game | Menyelaraskan kebutuhan spesialisasi mitra dengan ketersediaan hasil kerja lintas profesi. | Marketplace, leveling, energi harian dan mingguan |
+| Mid game | Menyelaraskan kebutuhan spesialisasi mitra dengan ketersediaan hasil kerja lintas profesi. | Marketplace, leveling, energi harian dan mingguan |
+| Kegiatan pilihan setelah quest pemula | Memilih antara produksi, praktik dan sketsa, lalu menilai biaya peningkatan bengkel pribadi. | Energi bersama, pasar, ruang belajar dan galeri (CR-005) |
@@ 78
-Marriage mempertemukan pasangan; manfaatnya bagi kerja sama belum ditentukan. Housing memberi konteks bagi pencurian, bukan syarat bekerja sama. Menurut arahan PO, pencurian bersifat sukarela (*opt-in*), pemain baru terlindungi, dan rentang target mempertimbangkan level **serta** tingkat peningkatan rumah. Imbalan harus sepadan dengan risiko. Perlindungan korban setelah kejadian masih OQ-004.
+Marriage mempertemukan pasangan; manfaatnya bagi kerja sama belum ditentukan. Housing memberi konteks bagi pencurian, bukan syarat bekerja sama. Menurut arahan PO, pencurian bersifat sukarela (*opt-in*), pemain baru terlindungi, dan rentang target mempertimbangkan level **serta** tingkat peningkatan rumah. Imbalan harus sepadan dengan risiko. Perlindungan korban setelah kejadian masih OQ-004.
+
+Perabot memperindah rumah dasar tanpa menaikkan tingkat atau mewajibkan pencurian. Poin koleksi tidak mengubah pencocokan. EXP pemain dari praktik tetap memengaruhi level pemain (CR-005).
@@ 126
-| 1.3 | 2026-12-24 | Papan permintaan, kejadian saat bekerja, hadiah tujuh hari, kegunaan mutu dan isi temuan (CR-004). Empat Game Pillars dan Session Model tidak berubah. |
+| 1.4 | 2026-12-29 | Praktik, latihan, koleksi, barang Builder dan potongan mingguan (CR-005). Empat pilar dan Session Model tetap. |
+| 1.3 | 2026-12-24 | Papan permintaan, kejadian saat bekerja, hadiah tujuh hari, kegunaan mutu dan isi temuan (CR-004). Empat Game Pillars dan Session Model tidak berubah. |
```

## docs/01-product/OS-LOOP-002_Job-Ecosystem-Map.md

```diff
@@ 5
-| Version | 1.3 |
+| Version | 1.4 |
@@ 9
-| Last Updated | 2026-12-24 |
+| Last Updated | 2026-12-29 |
@@ 10
-| Approved By | Vivaldi (Product Owner), Phase 1 (Gate 1 bagian pertama) |
+| Approved By | Vivaldi (Product Owner), CR-005 |
@@ 11
-| Approval Date | 2026-12-22 |
+| Approval Date | 2026-12-29 |
@@ 13
-| Related CR | CR-001, CR-003, CR-004 |
+| Related CR | CR-001, CR-003, CR-004, CR-005 |
@@ 38
-**Disetujui PO (OQ-027).** Setiap sub-profesi menggunakan seluruh masukan pada barisnya untuk produksi lintas profesi. Hasil untuk konsumen berbeda memiliki kegunaan berbeda meski kategorinya sama. Kolom terakhir menunjukkan kapan hasil produsen keluar dari peredaran (*sink*).
+**Disetujui PO (OQ-027).** Setiap sub-profesi menggunakan seluruh masukan pada barisnya untuk produksi lintas profesi. Hasil untuk konsumen berbeda memiliki kegunaan berbeda meski kategorinya sama. Kolom terakhir menunjukkan pemakaian pada graf utama. Kegiatan tambahan berikut juga dapat menarik barang dari peredaran.
@@ 51
-| Builder | Konstruksi bengkel | Bahan olahan Jewelcraft dan barang habis pakai Alchemy | Struktur | Blacksmith | Aus saat penempaan lalu dikeluarkan permanen |
+| Builder | Konstruksi bengkel | Bahan olahan Jewelcraft dan barang habis pakai Alchemy | Struktur | Blacksmith | Aus saat penempaan lalu dikeluarkan permanen |
+
+### Pemakaian tambahan di luar graf wajib (CR-005)
+
+Builder memakai Pemotongan kristal dan Peracikan pengikat untuk kit kerja, peningkatan bengkel pribadi, paket perawatan dan perabot. Blacksmith dan Jewelcraft dapat memakai kit untuk peluang bahan dasar terikat saat `work`. Semua profesi dapat meningkatkan bengkel pribadi untuk tambahan hasil dan memasang perabot rumah. Peningkatan ini tidak menggantikan tungku atau penyangga. Perawatan berlaku setelah peningkatan maksimal.
+
+Praktik menghabiskan bahan profesi lain atau menyimpan alat utuh secara permanen. Galeri mengikat hasil profesi lain sebagai ilustrasi. Latihan dan pameran memakai alat tingkat 3 pada jalur konsumen di tabel, dengan pilihan Tempa presisi atau industri bagi Builder. Pameran juga dapat menghabiskan bahan tingkat 3. Kegiatan tersebut tidak mengubah syarat ujian, resep graf atau umur alat per pemakaian.
@@ 65
-Hilangkan satu profesi beserta seluruh spesialisasinya. Anggap stoknya sudah habis, termasuk barang tahan lama dan hasil lanjutan yang bergantung padanya. Tidak ada pasokan pengganti. Baca kolom pemasok dan konsumen sebagai bukti hubungan langsung saat graf utuh. Kolom konsumen juga menunjukkan siapa yang langsung kehilangan masukan wajib saat profesi pada baris itu dihapus.
+Hilangkan satu profesi beserta seluruh spesialisasinya. Anggap stoknya sudah habis, termasuk barang tahan lama dan hasil lanjutan yang bergantung padanya. Uji ini mengisolasi graf wajib tanpa pasokan pengganti. Dalam permainan, uji juga saat Toko atau kit masih memasok hasil dasar. Keduanya tidak mengganti hasil pemasok untuk pekerjaan lanjutan. Baca kolom pemasok dan konsumen sebagai bukti hubungan langsung saat graf utuh. Kolom konsumen juga menunjukkan siapa yang langsung kehilangan masukan wajib saat profesi pada baris itu dihapus.
@@ 75
-Setiap profesi memiliki dua pemasok dan dua konsumen berbeda. Misalnya, tanpa Builder, Miner dan Blacksmith hanya bisa menghasilkan pasokan dasar. Jewelcraft kehilangan masukan lanjutan dari keduanya dan Alchemy kehilangan perlengkapan lanjutan Blacksmith. Mereka masih bisa mengolah hasil dasar, tetapi pekerjaan lanjutan seluruh profesi yang tersisa terhenti. Pola ini sama pada setiap baris. Pekerjaan dasar tetap tersedia bagi semua profesi yang tersisa.
+Pada graf wajib, setiap profesi memiliki dua pemasok dan dua konsumen berbeda. Misalnya, tanpa Builder, Miner dan Blacksmith hanya bisa menghasilkan pasokan dasar. Jewelcraft kehilangan masukan lanjutan dari keduanya dan Alchemy kehilangan perlengkapan lanjutan Blacksmith. Mereka masih bisa mengolah hasil dasar, tetapi pekerjaan lanjutan seluruh profesi yang tersisa terhenti. Pola ini sama pada setiap baris. Pekerjaan dasar tetap tersedia bagi semua profesi yang tersisa.
@@ 81
-**Keputusan PO 2026-12-21 (OQ-028): keausan yang bisa diperbaiki.** Perlengkapan dan struktur aus saat dipakai dan dapat diperbaiki oleh profesi pembuatnya (Blacksmith untuk perlengkapan, Builder untuk struktur). Pemilik barang, apa pun profesinya, juga dapat memperbaikinya sendiri hingga batas tertentu. Setelah batas itu habis, ia memerlukan pemain dengan profesi pembuat yang aktif (CR-001). Setelah beberapa kali perbaikan oleh profesi, barang rusak total dan keluar permanen. Kecepatan aus, jumlah perbaikan, dan biayanya ditentukan di Phase 7; rincian perbaikan di OQ-035. Setelah rusak total, barang tidak dapat dijual atau digunakan kembali. Untuk melanjutkan pekerjaan, konsumen membutuhkan pengganti dari spesialisasi yang sesuai. Misalnya, penggantian struktur tambang memerlukan Konstruksi tambang, yang kembali memakai hasil Pemotongan kristal dan Peracikan pengikat. Pola ini berlaku juga untuk hasil dasar dan tetap berjalan tanpa kenaikan level, pemain baru atau housing. Barang yang hanya disimpan belum mencapai sink. Bila pemain berhenti bekerja, permintaan juga bisa berhenti (RSK-019).
+**Keputusan PO 2026-12-21 (OQ-028): keausan yang bisa diperbaiki.** Perlengkapan dan struktur aus saat dipakai dan dapat diperbaiki oleh profesi pembuatnya (Blacksmith untuk perlengkapan, Builder untuk struktur). Pemilik barang, apa pun profesinya, juga dapat memperbaikinya sendiri hingga batas tertentu. Setelah batas itu habis, ia memerlukan pemain dengan profesi pembuat yang aktif (CR-001). Setelah beberapa kali perbaikan oleh profesi, barang rusak total dan keluar permanen. Kecepatan aus, jumlah perbaikan, dan biayanya ditentukan di Phase 7; rincian perbaikan di OQ-035. Setelah rusak total, barang tidak dapat dijual atau digunakan kembali. Untuk melanjutkan pekerjaan, konsumen membutuhkan pengganti dari spesialisasi yang sesuai. Misalnya, penggantian struktur tambang memerlukan Konstruksi tambang, yang kembali memakai hasil Pemotongan kristal dan Peracikan pengikat. Pola ini berlaku juga untuk hasil dasar dan tetap berjalan tanpa kenaikan level, pemain baru atau housing. Barang dalam stok bebas belum mencapai sink. Alat praktik dan barang galeri keluar dari peredaran melalui pengikatan permanen (CR-005). Bila pemain berhenti bekerja, permintaan juga bisa berhenti (RSK-019).
@@ 99
-| Semua profesi maksimal dan tidak ada pemain baru | Permintaan barang tahan lama bisa berhenti bila penggantian hanya mengikuti kenaikan level. | Ulangi pekerjaan sampai barang aus dan telusuri penggantinya hingga ke pemasok bahan (OQ-028, RSK-019). |
+| Semua profesi maksimal dan tidak ada pemain baru | Permintaan barang tahan lama bisa berhenti bila penggantian hanya mengikuti kenaikan level. | Ulangi pekerjaan sampai barang aus dan telusuri penggantinya hingga ke pemasok bahan (OQ-028, RSK-019). |
+| Pembeli beralih ke praktik, bengkel atau galeri | Volume masukan biasa dapat turun meski persentase laku tinggi. | Bandingkan volume dan kas per profesi, stok alat, kesediaan praktik dan pertumbuhan uang saat bengkel maksimal (CR-005). |
@@ 147
-| 1.3 | 2026-12-24 | Mutu minimal alat untuk pekerjaan lanjutan dan syarat barang gabungan (CR-004). Graf tidak berubah. |
+| 1.4 | 2026-12-29 | Produk tambahan Builder, pemakaian koleksi dan batas uji hapus profesi (CR-005). Graf wajib tetap. |
+| 1.3 | 2026-12-24 | Mutu minimal alat untuk pekerjaan lanjutan dan syarat barang gabungan (CR-004). Graf tidak berubah. |
```
