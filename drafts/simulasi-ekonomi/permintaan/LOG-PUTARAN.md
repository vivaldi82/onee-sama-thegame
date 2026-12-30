# Permintaan dan produksi L3

Eksplorasi Phase 2. [Parameternya](parameter.json) melengkapi C dengan aturan pemakaian di bawah. Ambang dan rumus penalti tetap mengikuti TASK-021 dan TASK-022. Penalaan memakai lima benih lama. Sepuluh benih validasi disisihkan sebelum pencarian.

## 1. Jalur barang dalam GDD

L3 berarti hasil pekerjaan lanjutan tingkat tiga. Master dan Legendary dapat membuatnya. Spesialti adalah barang terpisah. GDD tidak mewajibkan konsumsi L3 berulang.

| Jalur dan aturan GAME-### | C dan perubahan model |
|---|---|
| 121–135, 155, 206–208, 228, 243–244, 282, 321–333, 340, 459–465 | C sudah menerima L3 untuk L1. Tambahkan pilihan L3 pada lintas. L2 dan L3 tetap memerlukan L1 dan L2 tepat. Pembeli mencari tahap murah lebih dahulu. Produksi satu resep per aksi. |
| 161–183, 285–290, 295–296, 335, 380 | C mengauskan dan memperbaiki alat. Tambahkan pilihan bahan lanjutan untuk jasa serta penggabungan alat baru sejenis dan semutu pada tahap sama. Gabungan memakai kondisi dan jatah minimum, lebih awet. |
| 125, 132, 137, 140, 155, 334, 341, 379, 401–416, 467 | Tambahkan produksi spesialti dengan kedua pemasok, jual beli antarprofesi dan aktivasi tunggal. Alchemy menambah hasil atau mengembalikan bahan, Blacksmith memperlambat aus, Builder mengurangi biaya mandiri. Catat manfaat jeda Miner dan EXP Jewelcraft tanpa menambah energi atau kelulusan. |
| 548, 641–642, 650–653 | Tambahkan jasa rumah terbatas. Builder membeli potong dan pengikat, memakai energi, pemilik membayar jasa dan biaya rumah. |
| 444, 448–450, 684–697, 705 | C menghitung quest mingguan. Tambahkan pekerjaan harian dan ujian. L3 dapat memasok L1 pada gerbang 25 dan 50. Gerbang 75 memakai L1 untuk L2. Gerbang 100 memerlukan pekerjaan L3 dan pasokan lanjutan kelima profesi buatan pemain lain. |
| 761–774, 820, 540, 552–557 | Tambahkan musim dengan hadiah bahan langka. Quest dan musim menghitung aksi graf, tanpa penyerahan otomatis. C membayar pekerjaan. Uji terpisah untuk penyerahan L3 ke Onee-sama dengan harga minimum, kuota dan anggaran. |
| 932–953, 967–980 | C sudah memakai lima pasokan untuk boss solo dan Mahakarya. Bahan habis, alat aus. Lintas juga sah. Mahakarya tetap terikat. |
| 522–524, 547–551, 556, 559, 561–565, 569, 576–579 | Penawaran, pesanan, jual beli langsung dan hadiah ulang tahun memindahkan stok tanpa menghabiskannya. Model memakai penawaran serta pesanan saja. Tidak ada penjualan kembali atau pembelian otomatis oleh sistem. |
| 148, 153–154, 234, 416, 538, 603, 727, 915, 940 | Bonus lain dan barang umum tidak menggantikan pasokan L3. Menikah atau mencatat prestasi tidak menyerap stok. Spesialti tidak menggandakan temuan atau hadiah boss. |

## 2. Penyebab yang diuji

C membatasi stok tiap cabang dan tahap hingga dua resep per akun profesi, tanpa syarat penjualan. Pada 50 pemain, sepuluh akun per profesi memberi ruang untuk 2 × 10 × 2 × (2 + 1 + 2 + 2 + 1) = 320 unit L3 sekaligus. Penjualan membuka ruang lagi. Periksa stok sisa, barang yang benar-benar habis, alat yang aus dan pesanan terpenuhi secara terpisah.

## 3. Penalaan

Semua perbandingan memakai 5 benih lama pada 10/50/100 pemain. Kolom L3 hanya untuk pasar 50 pemain dan berisi jumlah laku/produksi. Kolom lain menjumlahkan ketiga ukuran kecuali penalti, yaitu rata-rata ukuran pelanggaran TASK-022. Lebih rendah lebih baik. Pesan berarti terpenuhi/dipasang. Turun dan work menghitung pengganti saat target L3 gagal. Boss berarti terlaksana/diminati.

| Kebiasaan | Aturan | L3 | Pesan | Turun | work | Boss | Penalti |
|---|---|---:|---:|---:|---:|---:|---:|
| lama | asal | 50/1658 | 0/0 | 5498 | 0 | 842/843 | 0,2178 |
| sendiri | asal | 59/427 | 0/0 | 6446 | 1437 | 856/856 | 0,2519 |
| pesan | asal | 4/18 | 29/1056 | 7120 | 1694 | 844/844 | 0,2771 |
| terakhir | asal | 34/148 | 0/0 | 6781 | 1686 | 870/870 | 0,2636 |
| campur | asal | 47/160 | 34/1114 | 6732 | 1656 | 822/822 | 0,2498 |

Lama memakai batas stok C dengan pemakaian yang sudah dilengkapi. Sendiri membatasi satu resep per penjual dan cabang. Pesan hanya menanggapi pesanan selain ujian. Terakhir memulai satu resep lalu membatasi stok sesuai unit terjual selama tujuh hari. Campur mengutamakan pesanan, lalu membatasi stok menurut penjualan, stok pribadi dan riwayat penjual. Tanpa riwayat pasar, satu resep boleh dicoba. Angka penjualan aktual tetap terpisah dari minat.

Pembeli yang gagal memperoleh pasokan dapat memesan satu unit L3 bila tidak ada alternatif yang ditemukan, dengan dana cukup di atas cadangan. Pesanan berumur satu hari, harga acuan biaya dikali 1,25 dibulatkan ke atas. Dana terkunci sampai penjual lain memenuhi seluruh unit dengan harga penawaran tidak melebihi pesanan atau sampai pengembalian. Pembeli bisa menyimpan hasilnya. Penjual mencoba tahap lebih rendah. Jika semua gagal, peluang beralih ke work 30,0% dalam empat variasi. Niat awal tetap tercatat. Frekuensi pesanan dan hari aktif adalah asumsi, bukan pengukuran pemain.

Kebiasaan lama mengungguli campur pada skor awal walau menumpuk barang. D dan E tetap menggunakan campur sesuai rencana uji pesanan. Pilihan ini membatasi arti terbaik. Skor tidak menghukum jumlah absolut stok L3. Dari campur, pilih satu perubahan angka tiap putaran sambil mempertahankan minat. Berhenti jika tidak ada perbaikan. Skor terbaik tiap putaran termasuk langkah terakhir yang ditolak untuk D adalah 0,2448 → 0,2307 → 0,2352. Untuk E hasilnya 0,1899 → 0,1854 → 0,1829 → 0,1854.

### USULAN ATURAN

Baris pertama D. Empat baris berikutnya mewajibkan L3 satu per satu untuk boss (GAME-933), Mahakarya (GAME-968), spesialti (GAME-334) dan rumah (GAME-642). Baris terakhir E setelah penalaan ulang. Tidak ada perubahan GDD.

| Kebiasaan | Aturan | L3 | Pesan | Turun | work | Boss | Penalti |
|---|---|---:|---:|---:|---:|---:|---:|
| campur | asal | 49/164 | 37/1127 | 8676 | 284 | 860/861 | 0,2307 |
| campur | boss | 911/1138 | 315/1856 | 6657 | 288 | 688/815 | 0,1924 |
| campur | karya | 414/579 | 83/1435 | 7696 | 290 | 830/830 | 0,2174 |
| campur | spesial | 589/796 | 753/4428 | 7517 | 258 | 856/856 | 0,2017 |
| campur | rumah | 299/455 | 28/997 | 8440 | 283 | 839/839 | 0,2289 |
| campur | boss | 776/994 | 283/1897 | 6738 | 293 | 660/801 | 0,1829 |

Penyerahan satu logam L3 per pemenuh ke Onee-sama mengeluarkan 33 unit. Batas hadiah 120, maksimal 5 orang. Acuan minimum dari 3 transaksi sejenis terakhir atau 12 sebelum cukup data. Hadiah tidak dihitung sebagai penjualan pasar. Anggaran lolos 10/15 kali. Skor 0,2812. Ini uji pemakaian GAME-552–557 yang sudah ada.

| Umur penuh alat | Penalti D | Penalti E | L3 D | L3 E |
|---:|---:|---:|---:|---:|
| 6 | 0,2754 | 0,2544 | 90/215 | 894/1121 |
| 8 | 0,2307 | 0,1829 | 49/164 | 776/994 |
| 10 | 0,2698 | 0,2095 | 21/121 | 925/1142 |
| 14 | 0,3126 | 0,2848 | 18/125 | 932/1162 |

Uji kepekaan tidak menentukan pemenang. Contohnya, ketika riwayat penjualan E dipersingkat menjadi satu hari, skor 0,1706. Tidak ada kasus sehat. Parameter minat, kehadiran, biaya rumah, bonus dan energi Mahakarya diuji terpisah di penalaan.json. Kegagalan awal saat jasa mengambil bahan dalam keranjang kegiatan akhir diperbaiki dengan membatasi bahan jasa saat itu ke tahap dasar.

Penalaan menghasilkan 0/5985 kasus sehat. Hanya [D dan E](beku.json) dibekukan sebelum validasi. Untuk uang dan event saja, setiap nilai berikut lolos ketika faktor lain tetap. Tidak ada rentang aman bersama.

| Model | Tangga upah | Potongan | Batas per permintaan |
|---|---|---|---|
| D | 1/2/3/5/6, 1/2/3/4/5, 1/2/3/4/6, 1/2/4/5/6, 1/3/4/5/6 | 1, 2 | 0, 30 |
| E | 1/2/4/5/6, 1/2/3/4/5, 1/2/3/4/6, 1/2/3/5/6, 1/3/4/5/6 | 1, 2 | 0, 30, 60 |

## 4. Validasi terpisah

0/900 kasus sehat, termasuk kontrol C dan pengulangan kondisi. Benih baru ada di parameter.json. Tidak dipakai untuk penalaan. Setiap baris pasar seimbang memuat 10 percobaan. Urutan keberhasilan untuk semua tabel berikut ialah uang, event, pasar, barang, setara dan insentif.

| Pemain | Model | Lolos per syarat | L3 laku/produksi | L3 unggul/kelompok | Boss |
|---:|---|---|---:|---:|---:|
| 10 | C | 10/10/10/0/1/0 | 31/663 | 0/50 | 77/77 |
| 10 | D | 10/10/10/0/2/0 | 36/195 | 0/50 | 77/78 |
| 10 | E | 9/10/10/0/2/0 | 48/223 | 0/50 | 0/84 |
| 50 | C | 10/10/10/0/7/0 | 113/3328 | 0/100 | 553/553 |
| 50 | D | 10/10/10/0/2/0 | 134/376 | 5/100 | 568/568 |
| 50 | E | 10/10/10/0/3/0 | 2067/2516 | 56/100 | 496/580 |
| 100 | C | 10/10/10/0/6/0 | 184/6599 | 0/100 | 1060/1060 |
| 100 | D | 10/10/10/0/1/0 | 225/554 | 7/100 | 1094/1095 |
| 100 | E | 10/10/10/0/4/0 | 4163/4948 | 70/100 | 990/1122 |

Pada E, 50 pemain, rata-rata per percobaan untuk tiga kolom pertama. Kas per energi mencakup jasa dan belanja akhir, tanpa upah dan hadiah. Dua kolom terakhir menjumlahkan seluruh percobaan. Tambahan berarti kekurangan penjualan bila hanya L3 yang dapat menutupnya.

| Profesi | Hasil laku | Target tercapai | Kas per energi | Tambahan | L3 belum laku |
|---|---:|---:|---:|---:|---:|
| Miner | 75,3% | 66,1% | -1,50 | 27 | 118 |
| Blacksmith | 59,1% | 58,1% | -0,85 | 55 | 44 |
| Jewelcraft | 74,4% | 64,7% | -1,18 | 23 | 124 |
| Alchemy | 74,2% | 64,3% | -1,21 | 19 | 116 |
| Builder | 50,6% | 53,9% | -1,90 | 364 | 47 |

### Kebutuhan per pemain per minggu

Hitung pada hasil aktual, tanpa mengubah pembeli atau menyimulasikan transaksi paksa. Tiap kelompok Master atau Legendary harus menerima lebih dari biaya ditambah energi kali upah. Untuk menghitung kebutuhan minimum, jumlahkan harga bersih stok L3 termahal dahulu sampai melewati batas. Kelompok tanpa produksi tetap gagal. Pada tiap profesi ambil yang lebih besar antara jumlah tambahan itu dan kekurangan menuju 60,0% hasil terjual. Tambahkan penjualan aktual. Bila stok kurang, hasil menunjukkan besarnya kekurangan pada produksi semula. Memproduksi lebih banyak juga akan menaikkan penyebut.

Untuk kesetaraan, bagi kelebihan selisih tiap pasangan profesi dengan penurunan maksimum per transaksi. Batas penurunan itu ialah harga stok tertinggi dibagi energi profesi dengan kas per energi lebih tinggi, ditambah harga bersih dibagi energi profesi dengan kas per energi lebih rendah dalam pasangan. Bulatkan ke atas dan ambil kebutuhan terbesar di antara pasangan. Satu transaksi dapat membantu beberapa pasangan. Gunakan maksimum antara batas ini ditambah penjualan semula dan kebutuhan barang serta insentif. Ini batas optimistis dengan energi tetap, tanpa jaminan pembeli, cabang, distribusi harga atau kecukupan target produksi.

| Pemain | Model | Terjual | Untuk upah L3 saja* | Bahan | Alat | Gabungan | Bahan habis | Alat dipakai | Alat rusak total |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 10 | D | 0,072 | gagal (2) | 0,288 | 0,474 | 0,762 | 0,050 | 0,056 | 0,000 |
| 10 | E | 0,096 | 0,430 | 0,330 | 0,502 | 0,832 | 0,066 | 0,054 | 0,000 |
| 50 | D | 0,054 | gagal (12) | 0,091 | 0,226 | 0,318 | 0,028 | 0,043 | 0,000 |
| 50 | E | 0,827 | 0,859 | 0,640 | 0,382 | 1,022 | 0,609 | 0,439 | 0,001 |
| 100 | D | 0,045 | gagal (10) | 0,057 | 0,251 | 0,309 | 0,021 | 0,036 | 0,000 |
| 100 | E | 0,833 | 0,847 | 0,622 | 0,381 | 1,003 | 0,607 | 0,444 | 0,000 |

*Gagal menunjukkan jumlah kelompok yang tetap gagal setelah semua stoknya laku. Bahan dan alat adalah kebutuhan bersyarat. Empat angka terakhir membedakan kebutuhan gabungan, konsumsi bersih bahan, pemakaian alat dan kerusakan permanen. Pembelian awal alat belum berarti kerusakan. Dalam pasar stabil tanpa penggabungan atau penumpukan, kebutuhan penggunaan sama dengan penggantian dikali umur. Di E pada 50 pemain, 0 penggabungan L3 dan 2 alat L3 rusak total selama 2500 pekan-pemain. Efek Blacksmith dapat memperpanjang umur.

Stok L3 tersisa tidak cukup di 30/30 pasar D dan 30/30 pasar E. Target produksi tetap kurang di 28 pasar D dan 12 pasar E. Pembelian tambahan tidak memperbaiki niat yang gagal atau insentif tahap bawah. Tidak ada laju L3 yang terbukti cukup untuk meloloskan ketiga syarat. Hasil ini hanya berlaku pada susunan yang diuji.

Dalam uji E pada 50 pemain, kebutuhan minimum untuk memperkecil selisih kas saja mencapai 41 transaksi tambahan bila pembeli dan penjual ideal. Batas untuk pendapatan L3 mencapai 2148 penjualan termasuk yang sudah laku. Total kebutuhan gabungan mencapai 2555 penjualan dibanding 2516 unit produksi. Ambang ini tidak dapat dipenuhi dari stok yang ada. D saja juga gagal. Syarat L3 pada boss tidak mengatasi hambatan alat.

### Skenario buruk

| Skenario | Jumlah per model | D | E | Perubahan uang rata-rata D / E |
|---|---:|---|---|---|
| Semua baru | 30 | 30/30/30/0/4/0 | 30/30/30/0/4/0 | 14,8% / 15,6% |
| Semua Legendary | 30 | 10/30/30/0/0/0 | 18/30/30/0/0/0 | 21,3% / 20,6% |
| Dua tingkat | 30 | 30/30/30/0/7/0 | 29/30/30/0/14/0 | 9,6% / 10,4% |
| Akun ganda | 30 | 30/30/30/0/2/0 | 30/30/30/0/3/0 | 11,2% / 11,1% |
| Hanya work | 30 | 0/30/0/0/30/0 | 0/30/0/0/30/0 | 85,0% / 87,5% |
| Event harian | 30 | 30/30/30/0/5/0 | 20/0/30/0/6/0 | 8,8% / 30,3% |
| Jarang work | 30 | 30/30/30/0/16/0 | 30/30/30/0/19/0 | 0,9% / -0,9% |
| Timpang | 10 | 0/10/10/0/0/0 | 0/10/10/0/0/0 | 36,2% / 40,0% |
| Tanpa Builder | 10 | 0/10/0/0/0/0 | 0/10/0/0/0/0 | 48,5% / 51,8% |
| Event harian, batas 30 | 30 | 20/10/30/0/5/0 | 20/10/30/0/7/0 | 19,9% / 19,1% |

D tanpa anggaran tidak membayar event harian. Uji terakhir mengaktifkannya untuk kedua model. Hanya work dapat terlihat setara ketika semua kas produksi nol. Tanpa Builder tidak ada struktur untuk memulai rantai lintas. Jumlah kasus mencakup kontrol dan kondisi berulang, bukan sampel independen.

## 5. Asumsi

- [Parameter](parameter.json) menambah [C](../struktur/beku.json) dan mewarisi [TASK-022](../lanjutan/parameter.json). Angka perilaku belum berasal dari pemain. Pasar tertutup, stok awal kosong, lima minggu. Keahlian awal berulang dari Beginner hingga Legendary. Pada 10 pemain hanya Beginner dan Legendary. Pemain baru dan akun tambahan mengikuti perlakuan TASK-022.
- Semua harga satuan bulat. Dasar harga berasal dari biaya bahan, jatah biaya alat untuk umur penuh, energi, upah dan potongan. Premi bergantung pada pencarian dan kelangkaan. Jasa bisa lebih mahal ketika bahan dasar habis. Penghitungan biaya alat menggunakan siklus nominal yang sama meski ada penghematan, alat gabungan atau sisa umur di akhir. Kas mencatat pembayaran sebenarnya. Setiap keranjang produksi mencari kedua masukan pada satu tahap dari rendah ke tinggi. Pilihan ini membatasi banyaknya kombinasi.
- D dan E menyimpan sampai tiga resep per akun, cabang dan tahap di bawah L3. Miner, Jewelcraft dan Alchemy menghasilkan dua unit per energi. Blacksmith dan Builder menghasilkan satu alat per dua energi. Alat baru bertahan tiga penggunaan, lalu satu setelah perbaikan mandiri, tiga setelah jasa dan satu setelah perbaikan mandiri berikutnya. Hanya alat L3 baru, layak dan sejenis yang dicoba untuk penggabungan berpasangan. Pemakai bukan pemasoknya. Mutu awal sama. Penggabungan menurunkan laju aus seperempat. Simulasi tidak mengundi mutu atau menilai seri.
- Setiap pekan, peluang merencanakan spesialti 25%, peningkatan rumah 10% dan penggabungan 5%. Satu efek spesialti dipilih acak, aktif selama dua langkah termasuk saat dibeli. Bonus Alchemy satu unit, pengurangan aus Blacksmith separuh, diskon Builder satu satuan dengan biaya minimum satu. Jeda Miner dan EXP Jewelcraft hanya dicatat sebagai kesempatan manfaat. Waktu per langkah sudah cukup panjang dan simulasi tidak menghitung EXP sampai ke level. Tidak ada pemakaian bertumpuk, barang langka berefek atau produksi massal. Rumah dibatasi dua peningkatan dengan biaya 15 tiap kali di luar jasa.
- Satu dari lima pemain lama yang belum Legendary diperkirakan sudah di gerbang ujian saat mulai, berdasarkan peluang, bukan kuota. Satu ujian per akun selama pengamatan. Pekerjaan dicatat sesuai tingkat saat dibuat walau laku setelah naik tingkat. Untuk gerbang 100, model memisahkan pekerjaan L3 dan pemeriksaan lima pasokan. Bahan tambahan habis dan alat aus satu kali saat seluruh pasokan siap, tanpa biaya energi kedua. Satu musim sepanjang pengamatan memberi satu bahan langka setelah 12 pekerjaan. Target harian dua pekerjaan. Minat boss solo dan Mahakarya mengikuti TASK-022. Party tidak mengubah pasokan per orang menurut GAME-933, dampak hadiah dan koordinasi party tidak diuji.
- Kolom goods dalam arsip berurutan menunjukkan jumlah dibuat, keluar, stok akhir, terjual, dan stok awal. Hasil penggabungan dihitung untuk neraca tetapi dikeluarkan dari jumlah produksi L3 untuk dijual. Penyerahan ke Onee-sama mengurangi stok tanpa menambah penjualan pemain. Kode pakai pada detail menghitung penggunaan alat bersama unit bahan yang habis, sehingga kurangi aus sebelum menghitung konsumsi bahan. Pembelian melalui pesanan bisa berakhir sebagai stok. Neraca harian memasukkan dana terkunci. Perubahan uang memakai empat minggu setelah pekan pembuka.

### Pertanyaan untuk PO

```text
OPEN QUESTION: Bagaimana pemeriksaan lima pasokan tambahan ujian level 100 memakai barang pemain?
Context : GAME-686/690/694 menetapkan asal, pekerjaan dan energi. Besaran konsumsi tambahan dan saat pemeriksaannya memengaruhi permintaan L3.
Blocking: Tidak untuk eksplorasi. Pastikan sebelum simulasi Phase 7.
Options : Periksa bukti dan pasokan bersamaan, atau simpan bukti pekerjaan lalu gunakan pasokan saat lengkap. Tegaskan jumlah per profesi dan keausan alat.
Impact  : Pengulangan pekerjaan atau penyerahan tambahan dapat melebihkan permintaan dan beban energi.
```

Pertanyaan terdahulu tetap terbuka. Gunakan penerimaan aktual selama jendela tetap untuk GAME-062, uji biaya energi dan jeda Mahakarya GAME-970/379, pastikan penyebut transaksi OQ-022 dan cara mengenali akun terkait OQ-030. Register tidak berubah.

### Mengulang dari root worktree

```text
node drafts/simulasi-ekonomi/permintaan/simulasi.mjs
node drafts/simulasi-ekonomi/permintaan/periksa.mjs
```

Opsi `--penalaan` pada perintah pertama berhenti setelah membekukan kandidat. Opsi `--validasi` memeriksa pilihan itu terhadap penalaan sebelum menguji benih terpisah. Pemeriksa biasa hanya membaca. Opsi `--tulis` pada pemeriksa menyusun kembali HASIL-PAGI dan bagian 3–4 log dari arsip.
