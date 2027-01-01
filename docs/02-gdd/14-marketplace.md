# Bab 14 · Marketplace

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Pasar global mempertemukan pemasok dengan pembeli lintas server. Pemain dapat menawarkan hasil kerja dan kembali setelah mitra membelinya.

## Aturan inti

GAME-521 Pemain dapat menemukan penawaran dari server lain dalam ekonomi yang sama (OQ-001).

GAME-522 Penawaran menampilkan barang, jumlah, asal produksi dan satu harga bulat positif untuk seluruh paket. Tingkat 1 sampai 3 tampil pada hasil lanjutan dan mutu tampil pada barang bermutu. Paket hanya dapat dibeli utuh. Harga harus melebihi potongannya menurut GAME-063 (OQ-048, USULAN, CR-005, CR-021). Barang yang berasal dari Toko diberi label Toko (PO 2027-01-01 09:33, CR-023).

GAME-523 Barang yang ditawarkan disisihkan dari stok penjual sampai laku, ditarik atau berakhir, lalu yang belum laku kembali tersedia. Penjual belum menerima uang sebelum barang laku (PO 2026-12-23, OQ-048).

GAME-524 Saat pembelian selesai, pembeli memperoleh jumlah yang disepakati dan penjual menerima harga dikurangi potongan menurut GAME-063 dan GAME-064. Pemasangan, penarikan dan kedaluwarsa tidak dikenai potongan (OQ-048, USULAN, CR-005, CR-021). Penjual tidak dapat membeli penawarannya sendiri (PO 2026-12-30, OQ-088, CR-009).

GAME-537 Toko menjual barang umum yang dipasok sistem, terpisah dari pasar. Pembayarannya keluar dari ekonomi (PO 2026-12-22 23:06). Pasar hanya memuat barang yang ditawarkan pemain (PO 2026-12-24, PO 2026-12-25).

GAME-538 Barang umum dari sistem setara hasil dasar dan tidak memiliki pembuat pemain, sehingga gagal memenuhi masukan pekerjaan lanjutan, ujian, boss dan Mahakarya (USULAN, OQ-029, OQ-069).

GAME-539 Sistem menjual barang umum pada `HARGA_SISTEM` yang lebih tinggi daripada harga wajar barang pemain, paling banyak `JATAH_BELI_SISTEM` unit per pemain per hari (USULAN, OQ-069). Harga wajar ialah harga dasar biaya produksi barang yang sama menurut Economy Design Document, dan `HARGA_SISTEM` dua kali harga itu (PO 2027-01-01, OQ-097, CR-024).

GAME-540 Sistem tidak membeli barang dari pemain, kecuali lewat permintaan Onee-sama GAME-552 (USULAN, OQ-069).

GAME-541 Lelang menerima barang langka berefek yang tidak soulbound, dan barang itu tidak dapat dipasang sebagai penawaran biasa (PO 2026-12-22 23:07, GAME-150).

GAME-542 Penjual menetapkan harga awal, dan lelang terbuka bagi pemain semua server selama `DURASI_LELANG`. Penawar tertinggi saat waktu habis memperoleh barang (USULAN, OQ-048). Tawaran pertama boleh sama dengan harga awal. Tawaran berikutnya harus lebih tinggi. Pada nilai yang sama, tawaran yang lebih dulu diterima berlaku (PO 2026-12-30, OQ-089, CR-009).

GAME-543 Uang penawar tertinggi disisihkan sampai lelang selesai dan langsung bebas kembali saat penawarannya terlampaui (USULAN, OQ-048). Bila penjual atau pemenang sedang dibekukan saat lelang berakhir, barang dan uang tetap disisihkan dan lelang diselesaikan sekali setelah pembekuan berakhir. Bila akun itu akhirnya diblokir permanen, barang dan uang kembali ke pemilik masing-masing (PO 2026-12-30, OQ-090, CR-009).

GAME-544 Penawaran yang masuk dalam `PERPANJANGAN_LELANG` terakhir memperpanjang lelang selama waktu yang sama (USULAN, OQ-048). Rentang itu mencakup titik awalnya, dan perpanjangan dihitung dari tenggat lama (PO 2026-12-30, OQ-089, CR-009).

GAME-545 Potongan lelang dibayar penjual dari harga akhir dan keluar dari ekonomi (PO 2026-12-22 23:06 untuk potongan penjualan. Pihak pembayar: USULAN).

GAME-547 Pemain dapat memasang permintaan barang yang terlihat dari semua server dengan menyebut jenis, tahap, jumlah dan bayaran (PO 2026-12-24. Isi permintaan: USULAN). Permintaan hasil lanjutan juga menyebut tingkat 1 sampai 3, dan permintaan barang bermutu menyebut mutu minimal. Barang yang tidak memenuhinya ditolak (PO 2026-12-25).

GAME-548 Pemain juga dapat memasang permintaan jasa untuk perbaikan oleh profesi dan peningkatan rumah. Pekerja memakai energi dan bahannya sendiri, lalu menerima bayaran dari pemilik (PO 2026-12-24. Pembagian biaya: USULAN).

GAME-549 Bayaran disisihkan dari saldo peminta saat permintaan dipasang. Bila permintaan ditarik atau berakhir sebelum dipenuhi, seluruh bayaran kembali (USULAN).

GAME-550 Pemain pertama yang memenuhi seluruh permintaan pemain atau menyelesaikan jasanya menerima bayaran dikurangi potongan menurut GAME-063 dan GAME-064. Bayaran yang disisihkan harus melebihi potongannya sejak pemasangan. Tolak penyerahan sebagian. Pengembalian GAME-549 tetap utuh (USULAN, CR-005, CR-021).

GAME-551 Penjual diberi tahu saat barangnya laku, dan peminta diberi tahu saat permintaannya dipenuhi. Setiap pemain dapat mematikan pemberitahuan untuk dirinya sendiri (USULAN).

GAME-552 Pemilik bot dapat memasang permintaan atas nama Onee-sama dan menentukan sendiri isi serta hadiahnya (PO 2026-12-24). Pengelola event dapat melakukannya dalam batas GAME-820. Pengelola event hanya dapat memasang hadiah uang. Hadiah lain hanya dipasang pemilik bot (PO 2026-12-30, OQ-092, CR-009).

GAME-553 Permintaan Onee-sama meminta penyerahan barang buatan pemain atau penyelesaian sejumlah pekerjaan graf. Barang yang dibeli dari sistem ditolak (USULAN). Alat yang sudah terpakai ditolak. Satu pekerjaan hanya dihitung untuk satu permintaan. Bila beberapa permintaan cocok, pekerjaan dihitung untuk permintaan yang berakhir paling dulu, kecuali pemain memilih permintaan lain sebelum bekerja (USULAN, CR-023). Pilihan itu berlaku sampai pemain menggantinya, atau sampai permintaan itu terpenuhi atau ditutup (PO 2027-01-01, OQ-171, CR-025).

GAME-554 Hadiah permintaan Onee-sama dapat berupa uang, barang setara hasil dasar, alat bermutu tinggi, atau gelar dan kosmetik khusus yang tidak dijual di tempat lain. Hadiah itu tidak memberi EXP profesi, kelulusan, bahan langka atau barang langka berefek (arah PO 2026-12-24. Rincian: USULAN). Hadiah uang per pemenuh tidak boleh di bawah harga pasar barang yang wajib ia serahkan. Batas itu adalah nilai tengah harga satuan dari `JUMLAH_ACUAN` penjualan terakhir barang yang sama di pasar, dikali jumlah unit yang wajib ia serahkan. Harga satuan satu penjualan adalah harga paketnya dibagi jumlah unitnya, dan satu paket dihitung sebagai satu penjualan. Bila `JUMLAH_ACUAN` genap, nilai tengahnya adalah rata-rata dua harga di tengah. Hasil akhirnya dibulatkan ke atas satu kali, dan harga satuan tidak dibulatkan lebih dulu (pembulatan: PO 2026-12-28. Nilai tengah: USULAN, CR-023). Barang dianggap sama bila jenis, tahap, tingkat 1 sampai 3 dan mutunya sama, sejauh barang itu memilikinya. Selama penjualannya belum sebanyak itu, batasnya adalah jumlah unit tersebut dikali `HARGA_SISTEM`, atau dikali `HARGA_ACUAN` untuk barang yang tidak dijual di Toko (PO 2026-12-25. Arti barang yang sama: PO 2026-12-26). Bila permintaan menyebut mutu minimal, dipakai harga mutu minimal itu. Batas ini dihitung saat permintaan dipasang dan tidak diperiksa lagi sesudahnya (PO 2026-12-27). Penjualan yang dihitung adalah pembelian penawaran pasar, termasuk untuk praktik, dengan harga sebelum potongan. Permintaan pemain, lelang dan jual beli langsung tidak dihitung (PO 2026-12-30, OQ-091, CR-009). Saat memasang permintaan, pembuatnya melihat jumlah penjual dan pembeli yang berbeda pada penjualan itu (USULAN, CR-023).

GAME-555 Barang yang diserahkan untuk permintaan Onee-sama keluar dari peredaran. Uang hadiahnya adalah uang baru, dan jumlah hadiah uang yang dipasang pemilik bot per minggu tidak boleh melampaui `ANGGARAN_ONEE_SAMA`. Jatah pengelola event mengikuti GAME-820 (PO 2026-12-24, RSK-002). Jumlah hadiah barang dicatat per jenis dan per minggu sebagai masukan simulasi Phase 7 (PO 2026-12-25).

## Aturan tepi

GAME-525 Tanpa penawaran pemain, pasar kosong dan tidak menghasilkan uang bagi penjual (OQ-037). Barang umum GAME-537 tetap tersedia di Toko (PO 2026-12-25).

GAME-526 Penawaran aktif seorang pemain di semua server paling banyak `BATAS_PENAWARAN`. Penawaran yang tepat mencapai batas diterima dan tambahannya ditolak (PO 2026-12-23, OQ-048).

GAME-527 Penawaran tidak dapat dibeli sejak `MASA_PENAWARAN` berakhir (PO 2026-12-23, OQ-048).

GAME-546 Penjual tidak dapat menawar lelangnya sendiri atau menariknya setelah ada penawaran. Lelang tanpa penawar mengembalikan barang kepada penjual (USULAN, OQ-048).

GAME-556 Permintaan pemain dibatasi `BATAS_PERMINTAAN` per pemain dan berakhir setelah `MASA_PERMINTAAN` (USULAN).

GAME-557 Permintaan Onee-sama dapat dipenuhi oleh sebanyak `KUOTA_PEMENUH` pemain, masing-masing sekali. Seluruh hadiah uangnya dihitung saat pemasangan ke dalam anggaran atau batas yang berlaku (USULAN). Pembuatnya menetapkan waktu berakhir saat memasang. Permintaan berakhir pada waktu itu, saat kuota penuh, atau saat dibatalkan, mana yang lebih dulu (PO 2026-12-25).

## Kondisi kegagalan

GAME-528 Pembelian gagal tanpa pembayaran jika barang sudah terjual, tidak memenuhi syarat perdagangan, atau tidak lagi tersedia dalam jumlah yang disepakati.

GAME-529 Jika harga atau barang berubah sejak pembeli menyetujuinya, transaksi dengan syarat lama gagal tanpa memindahkan nilai.

GAME-530 Saldo yang kurang untuk total pembayaran atau persediaan yang tidak muat menggagalkan pembelian bagi kedua pihak.

GAME-558 Selama permintaan perbaikan terbuka, barang tetap milik peminta tetapi tidak dapat dipakai atau dijual. Jasa gagal tanpa biaya bila profesi aktif, bahan atau energi pekerja tidak memenuhi syarat (USULAN).

## Interaksi dengan sistem lain

GAME-531 Pembelian mempertahankan pembuat, tahap hasil dan kondisi barang menurut Bab 04–05.

GAME-532 Transaksi bab ini dapat diselesaikan di situs pemain atau lewat slash command Discord, dengan harga, batas dan pemeriksaan yang sama. Melihat halaman saja tidak menyelesaikan transaksi (PO 2026-12-24, PO 2026-12-25, OQ-021). Jasa GAME-548 dikerjakan di Discord, sedangkan permintaannya dapat dipasang, dilihat dan ditarik di kedua tempat (PO 2026-12-27).

## Anti-exploit

GAME-533 Klik ganda pada pembelian yang sama tidak menggandakan pembayaran atau barang.

GAME-534 Jika pembelian, penarikan penawaran dan pertukaran Bab 15 memperebutkan unit terakhir, hanya satu pihak yang dapat memperoleh atau mempertahankan unit itu.

GAME-535 Perdagangan melingkar melalui akun perantara tidak mengubah pembuat atau membuktikan pemakaian lanjutan (OQ-030, RSK-015).

GAME-536 Memasang ulang atau menjual kembali barang tidak menerbitkan ulang hadiah produksi.

GAME-559 Peminta tidak dapat memenuhi permintaannya sendiri. Akun pemilik bot dan staf tidak dapat memenuhi permintaan Onee-sama. Jika beberapa pemain memenuhi permintaan yang sama bersamaan, hanya sebanyak kuota yang berhasil (USULAN).

GAME-560 Pemasangan dan pembatalan permintaan Onee-sama mengikuti GAME-803. Isi dan hadiahnya tidak dapat diubah setelah dipasang, dan pembatalan tidak menarik hadiah yang sudah diterima (USULAN).

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Barang dan uang | Penerimaan dari pihak lawan | Penyerahan ke pihak lawan, tanpa perubahan total dari transfer itu sendiri |
| Biaya pasar | Tidak berlaku | Hanya potongan aktual GAME-524 dan GAME-550 keluar dari ekonomi |
| Hadiah permintaan Onee-sama | Uang baru, barang atau kosmetik dari sistem | Barang yang diserahkan keluar dari peredaran |

## Balancing assumption

Uji apakah pemasok masih dapat menjual hasil bernilai rendah setelah biaya dan apakah batas penawaran menyisakan ruang untuk kedua cabang. Bandingkan penjualan wajar dengan jual beli melingkar dan pemecahan transaksi (RSK-002, RSK-015).

Uji apakah hadiah Onee-sama pada minggu awal membantu pemain baru tanpa membuat harga pasar mengikuti hadiahnya. Bandingkan pekan dengan dan tanpa permintaan Onee-sama (RSK-002).

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `BATAS_PENAWARAN` | Penawaran aktif per pemain | Ragam stok dan penawaran bersamaan antarserver |
| `MASA_PENAWARAN` | Jam per penawaran | Jarak antarsesi penjual dan pembeli dalam Bersambung |
| `BIAYA_PASAR` | Persen dari harga paket atau permintaan selesai, menurut GAME-063 | Uji margin penjual dan jasa, Phase 7 |
| `HARGA_SISTEM` | Satuan mata uang terkecil per unit | Di atas harga jual pemain untuk barang setara, simulasi Phase 7 |
| `JATAH_BELI_SISTEM` | Unit per pemain per hari | Kebutuhan saat pasokan pemain kosong tanpa menggantikan pemasok |
| `DURASI_LELANG` | Jam per lelang | Kesempatan pemain Bersambung melihat dan menawar |
| `PERPANJANGAN_LELANG` | Menit | Waktu bagi penawar lain untuk membalas penawaran terakhir |
| `BATAS_PERMINTAAN` | Permintaan aktif per pemain | Ragam kebutuhan bahan dalam satu sesi |
| `MASA_PERMINTAAN` | Jam per permintaan | Jarak antarsesi peminta dan pemasok |
| `ANGGARAN_ONEE_SAMA` | Satuan mata uang terkecil per minggu | Porsi dari uang baru mingguan `work` dan quest yang terasa menarik tanpa menaikkan harga pasar, simulasi Phase 7 |
| `JUMLAH_ACUAN` | Penjualan terakhir per barang yang sama menurut GAME-554 | Cukup banyak agar satu penjualan tidak menggeser harga, simulasi Phase 7 |
| `HARGA_ACUAN` | Satuan mata uang terkecil per unit | Perkiraan harga wajar perlengkapan, struktur dan hasil di atas dasar, simulasi Phase 7 |
| `KUOTA_PEMENUH` | Pemain per permintaan Onee-sama | Ditentukan pemilik bot setiap memasang |

## OPEN QUESTION

OPEN QUESTION: Nilai parameter belum ditetapkan. Kelayakan barang mengikuti OQ-042. Dampak keluar server mengikuti OQ-038. OQ-022 belum menetapkan cara menghitung transaksi.

```text
DIPUTUSKAN PO 2026-12-23: OQ-048 Bagaimana harga, biaya, batas dan masa berlaku penawaran ditentukan, termasuk hubungan dengan lelang?
Context : OS-LOOP-001 menetapkan pembayaran oleh pembeli tanpa memilih mekanisme harga.
Blocking: Selesai.
Putusan : Untuk penjualan biasa, penjual menetapkan harga bulat positif per paket utuh di atas biaya tetap. Potong biaya dari penjual hanya saat laku dan keluarkan dari ekonomi. Batasi penawaran aktif secara global, sisihkan stok sampai laku, ditarik atau mencapai `MASA_PENAWARAN`, lalu bebaskan stok yang belum terjual. Pisahkan lelang dari penjualan biasa menurut GAME-541–546.
Perubahan CR-021: potongan berupa persentase tetap setiap pekan menurut GAME-063. Harga tetap di atas potongannya.
Impact  : Biaya dapat menutup pasar awal. Stok yang tertahan terlalu lama menghambat produksi.
```

```text
DIPUTUSKAN PO 2026-12-23: OQ-069 Barang umum apa yang dijual sistem, dan bagaimana agar tidak menggantikan pemasok pemain?
Context : PO 2026-12-22 23:06 ingin uang juga dapat dipakai membeli barang umum yang dipasok bot.
Blocking: Selesai.
Putusan : Jual bahan mentah, bahan olahan dan barang habis pakai setara hasil dasar, lebih mahal daripada barang pemain, dengan jatah harian sesuai GAME-538–540. Perlengkapan dan struktur tetap hanya dari pemain.
Impact  : Barang sistem yang murah atau tanpa batas membuat profesi pemasok tidak dibutuhkan (RSK-018).
```
