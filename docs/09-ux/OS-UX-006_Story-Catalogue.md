| Field | Nilai |
|---|---|
| Document ID | OS-UX-006 |
| Title | Story Catalogue |
| Version | 0.1 |
| Status | Draft |
| Owner | Vivaldi (Product Owner) |
| Created | 2026-12-31 |
| Last Updated | 2026-12-31 |
| Approved By | Belum ada |
| Related ADR | Belum ada |
| Related CR | Tidak ada |
| Supersedes | Contoh isi cerita di OS-UX-003 bagian 5, setelah dokumen ini disetujui |

# Katalog cerita rilis pertama

Dokumen ini berisi 45 cerita untuk rilis pertama dan arti setiap kalimat peluang. Dasarnya jawaban Product Owner pada 2026-12-31 19:58: "Saya lebih suka dijabarkan dengan kalimat, meski terlihat tidak jujur, ini akan lebih berasa petualangannya tanpa berpaku dengan angka angka" (OQ-135).

Aturan permainan tetap di GAME-232 sampai GAME-238, FR-007 dan FR-046. Dokumen ini tidak menambah hadiah, aturan atau angka ekonomi. Bila keduanya berbeda, GDD dan SRS yang berlaku.

## 1. Pembagian

| Kelompok | Urutan 1 | Urutan 2 | Jumlah |
|---|---:|---:|---:|
| `work`, lima profesi | 3 per profesi | 2 per profesi | 25 |
| Pekerjaan graf, sepuluh cabang | 1 per cabang | 1 per cabang | 20 |
| Total | 25 | 20 | 45 |

Setiap profesi mendapat sembilan cerita: lima dari `work` dan dua dari tiap cabangnya. Tidak ada cerita yang dipakai dua profesi. Product Owner menyetujui 45 cerita untuk awal pada 2026-12-31 20:04 (OQ-136). Kedua urutan masuk rilis pertama. Urutan 1 ditinjau dan diterjemahkan lebih dulu.

## 2. Kalimat peluang

Pemain tidak melihat persentase. Sistem memilih kalimat dari peluang yang sebenarnya, jadi penulis cerita tidak dapat memberi petunjuk yang keliru.

| Tingkat | Peluang berhasil sebenarnya (USULAN) | Kata baku `{peluang}` | Ucapan Onee-sama |
|---|---|---|---|
| 1 | di bawah 15% | jarang sekali berhasil | Jarang sekali ada yang berhasil. Aku tidak akan melarangmu. |
| 2 | 15% sampai di bawah 40% | lebih sering gagal | Yang mencobanya lebih sering gagal. Pikirkan dulu. |
| 3 | 40% sampai 60% | sama seringnya berhasil dan gagal | Berhasil dan gagal sama seringnya. Aku pun tidak berani menebak. |
| 4 | di atas 60% sampai di bawah 85% | lebih sering berhasil | Lebih sering berhasil daripada gagal. Tetap hati-hati. |
| 5 | 85% sampai di bawah 100% | hampir selalu berhasil | Hampir selalu berhasil. Hampir, ingat itu. |

- Ucapan Onee-sama tampil di bawah pilihan. Kata baku tetap ada di kalimat pilihannya, sehingga artinya tidak hilang bila ucapannya dihapus.
- Batas tingkat hanya mengatur tampilan. Nilai `PELUANG_TANPA_KIT` dan `PELUANG_DENGAN_KIT` tetap ditetapkan di Phase 7.
- Kata yang sama selalu berarti rentang yang sama, di semua cerita dan di kedua kanal. Teks cerita sendiri tidak menyebut besarnya peluang.
- Peluang 0% dan 100% tidak memiliki kalimat, karena pilihannya tidak lagi berisiko. Phase 7 perlu menjaga nilainya di antara keduanya.
- Tabel arti kata ini tidak ditampilkan dalam pesan cerita. Letaknya di `/help` atau situs dapat diputuskan kemudian.

Kit menaikkan peluang (GAME-236), sehingga kalimat dengan kit tidak pernah lebih buruk daripada kalimat tanpa kit. Bila kenaikannya masih di tingkat yang sama, pemain diberi tahu dengan kalimat berikut.

| Keadaan | Kalimat |
|---|---|
| Kit menaikkan tingkat | Dengan kit, pilihan ini {peluang_kit}. |
| Tingkatnya tetap sama | Dengan kit, peluangmu sedikit lebih baik, tetapi pilihan ini masih {peluang_kit}. |

## 3. Susunan pesan

Teks ini menggantikan kunci bernama sama di OS-UX-003 bagian 5 setelah TASK-058 selesai. Kunci lain di sana tetap berlaku.

| Kunci | Teks |
|---|---|
| `cerita.pilihan` | {pilihan_aman}: bonus kecil yang pasti kamu dapat. {pilihan_berisiko}: bonusnya lebih besar, tetapi pilihan ini {peluang}. Kalau gagal, tidak ada bonus. |
| `cerita.kit` | {kalimat_kit} Kalau berhasil, kamu juga mendapat {bahan}. Satu kit habis, berhasil atau tidak. |
| `cerita.aman` | {hasil_aman} Kamu menerima {bonus}. |
| `cerita.sukses` | {hasil_berhasil} Kamu menerima {bonus}. |
| `cerita.sukses_kit` | {hasil_berhasil} Kamu menerima {bonus}. Kitmu juga berguna: {bahan} masuk ke tasmu dan terikat padamu. |
| `cerita.gagal` | {hasil_gagal} Tidak ada bonus kali ini. Hasil kerjamu tetap utuh. |
| `cerita.habis_waktu` | Waktu memilih sudah habis, jadi kamu mengambil jalan aman. {hasil_aman} Kamu menerima {bonus}. |

Tombolnya memuat tulisan pada kolom Aman dan Berisiko, ditambah **Pakai kit** untuk cerita `work`. Pada saat memilih, jumlah bonus tidak ditulis. Jumlahnya tampil setelah hasil keluar. Ini tafsir Claude atas permintaan supaya cerita tidak berpaku pada angka.

Contoh lengkap, dengan peluang tingkat 2 yang hanya dipakai sebagai contoh:

> Upahmu sudah diterima. Sekarang ada satu keputusan.
>
> Lorong di depanmu bercabang dua. Yang kiri terang dan pernah kamu lewati, yang kanan gelap dengan kilau samar di ujungnya.
>
> **Lewat lorong kiri**: bonus kecil yang pasti kamu dapat.
>
> **Masuk lorong kanan**: bonusnya lebih besar, tetapi pilihan ini lebih sering gagal. Kalau gagal, tidak ada bonus.
>
> *Yang mencobanya lebih sering gagal. Pikirkan dulu.*

## 4. Aturan penulisan cerita

1. Hasil kerja dan upah sudah diterima. Cerita tidak boleh membuatnya tampak rusak, hilang atau ditahan.
2. Cerita `work` hanya menjanjikan pengalaman, karena bonusnya EXP pemain. Bahan hanya disebut oleh kalimat kit.
3. Cerita graf menyebut barang sesuai tabel di bagian 5.2, tanpa jumlah. Jumlahnya diisi sistem.
4. Cerita tidak menyebut uang, energi, tenggat atau fitur yang belum ada pada rilis pertama.
5. Hasil gagal terasa ringan. Pemain tidak terluka parah dan tidak kehilangan barang permainan.
6. Cerita tetap masuk akal bila dijawab beberapa jam kemudian dan dibaca orang lain di channel.
7. Hasil aman tidak mengejek pemain yang memilih aman.

## 5. Urutan 1: 25 cerita

### 5.1 Cerita `work`

#### Miner

| Kunci | Cerita | Aman | Berisiko | Hasil aman | Hasil berhasil | Hasil gagal |
|---|---|---|---|---|---|---|
| `cerita.work.miner.1` | **Dua lorong.** Lorong di depanmu bercabang dua. Yang kiri terang dan pernah kamu lewati, yang kanan gelap dengan kilau samar di ujungnya. | Lewat lorong kiri | Masuk lorong kanan | Lorong kiri sepi seperti biasa. Kamu pulang sambil menghafal letak tiap tiang penyangganya. | Kilau itu ternyata dinding yang basah oleh mata air. Kini kamu tahu jalan yang belum ada di peta. | Kilaunya cuma genangan yang memantulkan lampumu sendiri. Kamu berbalik dengan sepatu basah. |
| `cerita.work.miner.2` | **Ketukan di balik dinding.** Dari balik dinding terdengar ketukan pelan. Sebentar kemudian ketukan itu berulang dengan irama yang sama. | Beri tanda di dinding | Balas ketukannya | Kamu memberi tanda kapur di dinding. Penambang lain bisa ikut memeriksanya nanti. | Ketukanmu dijawab. Ada penambang tua di lorong sebelah, dan ia mengajarimu membaca bunyi batu. | Kamu menunggu lama sekali. Rupanya hanya air yang menetes ke ember. |
| `cerita.work.miner.3` | **Kereta tanpa rem.** Rem kereta tambang ini sudah aus. Keretanya kosong, dan relnya lurus menurun sampai mulut tambang. | Dorong sambil berjalan | Naik dan meluncur | Keretanya sampai dengan selamat, begitu juga kamu. Sepanjang jalan kamu belajar mengganjal roda. | Kamu berhenti tepat di ujung rel dengan rambut berantakan. Sekarang kamu tahu kapan harus memiringkan badan. | Keretanya berhenti di tengah jalan dan tidak mau bergerak lagi. Sisanya kamu tempuh dengan berjalan kaki. |

#### Blacksmith

| Kunci | Cerita | Aman | Berisiko | Hasil aman | Hasil berhasil | Hasil gagal |
|---|---|---|---|---|---|---|
| `cerita.work.blacksmith.1` | **Bara yang terlalu panas.** Pesanan sudah diserahkan, tetapi baranya masih menyala terang. Di sudut bengkel ada sepotong besi latihan. | Tutup tungkunya | Tempa besi latihan | Baranya meredup perlahan. Kamu mencatat berapa lama tungku ini menyimpan panas. | Besinya menurut pada tiap pukulan. Kamu akhirnya hafal warna bara yang tepat. | Besi latihannya melengkung seperti pisang. Untung tidak ada yang memesannya. |
| `cerita.work.blacksmith.2` | **Palu tanpa pemilik.** Di gudang tergantung palu tua yang sudah lama tidak ada pemiliknya. Gagangnya retak, tetapi bobotnya terasa pas di tanganmu. | Lap dan gantung lagi | Ayunkan ke landasan | Di balik karatnya ada cap pandai besi lama. Kamu mempelajari bentuk gagangnya sebelum menggantungnya. | Bunyinya jernih dan pantulannya ringan. Palu ini mengajarimu berhenti memukul terlalu keras. | Kepala palunya lepas dan menggelinding ke kolong meja. Kamu merangkak cukup lama untuk mengambilnya. |
| `cerita.work.blacksmith.3` | **Lonceng sumbang.** Lonceng kecil di atas pintu bengkelmu berbunyi sumbang. Kamu masih punya waktu sebelum bengkel tutup. | Bersihkan loncengnya | Ketuk sampai jernih | Debunya tebal sekali. Bunyinya masih sumbang, tetapi kini kamu tahu di mana penyoknya. | Kamu mengetuk di tempat yang tepat, dan bunyinya kembali jernih. Telingamu makin peka pada suara logam. | Sekarang bunyinya seperti panci jatuh. Tamu berikutnya pasti menoleh. |

#### Jewelcraft

| Kunci | Cerita | Aman | Berisiko | Hasil aman | Hasil berhasil | Hasil gagal |
|---|---|---|---|---|---|---|
| `cerita.work.jewelcraft.1` | **Retak halus.** Di antara batu latihanmu ada satu yang retak halus. Retaknya hampir lurus, seperti garis yang minta diikuti. | Poles permukaannya | Potong ikuti retakan | Permukaannya mengilap dan retaknya tetap di sana. Kamu menghafal bentuknya untuk lain kali. | Batunya terbelah rata dan memantulkan cahaya dari kedua sisi. Matamu mulai mengenali arah serat. | Batunya pecah menjadi remah kecil. Memang untuk itulah batu latihan dibuat. |
| `cerita.work.jewelcraft.2` | **Mengejar cahaya sore.** Cahaya sore jatuh di mejamu dan memunculkan warna baru pada batu contohmu. Cahayanya mulai bergeser pergi. | Catat warnanya | Kejar cahayanya ke atap | Kamu mencatat jam dan warnanya. Lain sore kamu bisa membandingkannya. | Di atap, warnanya terus berganti sampai matahari tenggelam. Kamu merasa baru pertama kali melihat batu itu. | Awan datang tepat saat kamu sampai di atas. Kamu turun lagi dengan napas tersengal. |
| `cerita.work.jewelcraft.3` | **Kotak yang lupa dibuka.** Pemilik kotak perhiasan antik lupa cara membukanya. Ia menyodorkan kotak itu dan mempersilakanmu mencoba. | Pelajari ukirannya | Putar menurut firasat | Ukirannya menyimpan pola daun yang berulang. Kamu menyalinnya ke buku. | Terdengar bunyi klik. Isinya hanya surat lama, tetapi susunan kuncinya indah sekali. | Kuncinya tetap diam. Pemiliknya menepuk bahumu dan bilang kakeknya dulu juga selalu gagal. |

#### Alchemy

| Kunci | Cerita | Aman | Berisiko | Hasil aman | Hasil berhasil | Hasil gagal |
|---|---|---|---|---|---|---|
| `cerita.work.alchemy.1` | **Warna yang terlalu cepat.** Ramuan percobaanmu berubah warna lebih cepat dari catatan. Baunya manis, dan itu tidak ada di buku. | Kecilkan apinya | Tambah satu tetes lagi | Warnanya kembali seperti di buku. Kamu mencatat kapan ia mulai berubah. | Warnanya berhenti di ungu tua yang tenang. Kamu menulis halaman baru di bukumu. | Ramuannya berbuih sampai ke meja. Kamu mengepel sambil mencoret satu kemungkinan. |
| `cerita.work.alchemy.2` | **Botol tanpa label.** Di rak paling atas ada botol tanpa label. Isinya bergerak sendiri saat kamu mendekat. | Tempel label peringatan | Buka tutupnya sedikit | Kamu menulis labelnya dengan huruf besar. Botol itu tampak tersinggung, tetapi diam. | Uapnya membentuk lingkaran, lalu kembali ke dalam botol. Selama ini kamu hanya pernah membaca tentangnya. | Seluruh ruangan berbau bawang sampai malam. Kini kamu tahu label apa yang cocok. |
| `cerita.work.alchemy.3` | **Jamur biru.** Jamur kecil tumbuh di sela lantai ruang racik. Setiap kali kamu melangkah, nyalanya berpindah ke jamur berikutnya. | Gambar di buku catatan | Ikuti nyalanya | Gambarmu kurang mirip, tetapi urutan nyalanya tercatat lengkap. | Nyalanya berakhir di kebun kecil di belakang gedung yang sudah lama dilupakan orang. Kamu menghafal letaknya. | Nyalanya mengelilingi meja, dan kamu ikut berputar sampai pusing. |

#### Builder

| Kunci | Cerita | Aman | Berisiko | Hasil aman | Hasil berhasil | Hasil gagal |
|---|---|---|---|---|---|---|
| `cerita.work.builder.1` | **Papan terakhir.** Kerangka latihan di halamanmu kurang satu papan, dan papan itu tidak pas. Matahari hampir tenggelam. | Ukur ulang dari awal | Pasang sebelum gelap | Selisihnya ternyata hanya selebar kuku. Kamu menandainya dengan pensil. | Papannya masuk dengan satu dorongan. Kamu menurunkan palu tepat saat lampu jalan menyala. | Papannya melenting dan jatuh ke semak. Kamu mencarinya dengan bantuan lentera. |
| `cerita.work.builder.2` | **Jembatan berderit.** Jembatan kayu di jalan pulang berderit di bagian tengah. Jalan memutarnya jauh. | Ambil jalan memutar | Seberangi pelan-pelan | Dari jalan memutar, tiang penyangganya terlihat jelas. Kamu jadi tahu bagian mana yang menahan beban. | Kamu sampai di seberang dan hafal papan mana yang lemah. Kamu menandainya dengan cat. | Papan di tengah patah, dan sebelah sepatumu ikut hanyut. |
| `cerita.work.builder.3` | **Garis di dinding.** Di dinding bengkel lama ada garis samar yang berbentuk pintu. Udara dingin keluar dari celahnya. | Ukur dan catat | Dorong bagian tengahnya | Ukurannya sama dengan pintu zaman dulu. Kamu menambahkannya ke denah. | Dindingnya berputar dan memperlihatkan tangga sempit. Perancang bangunan ini pandai menyimpan rahasia. | Yang bergerak hanya debu di rambutmu. Garis itu ternyata bekas lemari. |

### 5.2 Cerita pekerjaan graf

Bonusnya setara hasil dasar dan mengikuti FR-046.

| Cabang | Barang yang disebut cerita |
|---|---|
| Tambang logam | logam |
| Tambang kristal | kristal |
| Tempa presisi | logam |
| Tempa industri | logam |
| Pemurnian mineral | mineral murni |
| Pemotongan kristal | kristal potong |
| Peracikan pengikat | pengikat |
| Peracikan ekstraktan | ekstraktan |
| Konstruksi tambang | kristal potong |
| Konstruksi bengkel | kristal potong |

| Kunci | Cerita | Aman | Berisiko | Hasil aman | Hasil berhasil | Hasil gagal |
|---|---|---|---|---|---|---|
| `cerita.graf.tambang_logam.1` | **Dinding kosong.** Urat logamnya sudah habis, tetapi dinding di belakangnya terdengar kosong. | Kumpulkan sisa di lantai | Ketuk dindingnya | Di antara kerikil masih ada butiran logam. Kamu mengayaknya sebelum pulang. | Dindingnya runtuh sedikit dan memperlihatkan urat baru. Kamu mengambil logam sebanyak yang bisa kamu genggam. | Di baliknya hanya ada sarang kelelawar. Mereka lebih terkejut daripada kamu. |
| `cerita.graf.tambang_kristal.1` | **Cahaya di dasar kolam.** Kristal kecil tumbuh di tepi kolam bawah tanah. Di dasarnya ada yang bersinar lebih terang. | Petik yang di tepi | Ulurkan tangan ke dasar | Kristal di tepi lepas dengan mudah. Ukurannya kecil, kilaunya bagus. | Airnya dingin sekali, tetapi tanganmu keluar menggenggam kristal. | Yang bersinar ternyata ikan. Ia berenang pergi dengan tersinggung. |
| `cerita.graf.tempa_presisi.1` | **Serutan halus.** Alatmu sudah jadi. Di lantai berserakan serutan logam yang sangat halus. | Sapu dan kumpulkan | Lebur semuanya sekaligus | Sapuanmu mengumpulkan logam yang masih bisa dipakai. Lantainya sekalian bersih. | Serutannya menyatu menjadi gumpalan logam yang bersih. | Serutannya habis menjadi asap sebelum sempat menyatu. |
| `cerita.graf.tempa_industri.1` | **Dasar tungku.** Alatmu sudah jadi, tetapi tungku besar masih menyala. Di dasarnya ada gumpalan yang belum meleleh. | Tunggu apinya padam | Tarik dengan penjepit | Setelah dingin, pinggir gumpalannya mudah dipecah. Kamu menyimpan bagian logamnya. | Gumpalannya keluar utuh dan merah menyala. Isinya logam yang bagus. | Penjepitmu terlalu pendek. Gumpalan itu tenggelam lagi sambil berdesis. |
| `cerita.graf.pemurnian_mineral.1` | **Lapisan di saringan.** Mineralmu sudah murni. Di saringan masih tertinggal lapisan tipis yang berkilau. | Kerok pelan | Bilas dengan air panas | Hasil kerokannya sedikit, tetapi bersih. | Lapisannya luruh dan mengendap bersih di mangkuk. | Airnya terlalu panas. Lapisan itu larut dan mengalir ke selokan. |
| `cerita.graf.pemotongan_kristal.1` | **Pecahan aneh.** Potonganmu sudah rapi dan tersimpan. Di meja tersisa pecahan yang bentuknya aneh. | Pilih yang masih utuh | Belah pecahan terbesar | Di antara sisa itu ada potongan yang ternyata cukup bagus untuk disimpan. | Pecahan itu terbelah rata, dan kedua sisinya layak pakai. | Pecahan itu menjadi debu berkilau. Cantik, tetapi tidak bisa dipakai. |
| `cerita.graf.peracikan_pengikat.1` | **Endapan kuali.** Pengikatmu sudah masuk wadah. Di dasar kuali masih ada endapan kental. | Saring perlahan | Panaskan sekali lagi | Saringanmu menahan gumpalannya. Yang lolos masih lengket dan bisa dipakai. | Endapannya mencair dan bisa dituang. Kualimu bersih sampai ke dasar. | Endapannya mengeras seperti batu. Kamu mencungkilnya sampai sore. |
| `cerita.graf.peracikan_ekstraktan.1` | **Daun sisa rebusan.** Ekstraktanmu sudah masuk botol. Daun sisa rebusannya masih mengeluarkan aroma tajam. | Peras daunnya | Rebus sekali lagi | Perasannya encer, tetapi masih manjur. | Rebusan kedua lebih pekat daripada dugaanmu. Kamu menuangnya ke botol baru. | Airnya habis lebih dulu. Ruang racikmu berbau daun gosong. |
| `cerita.graf.konstruksi_tambang.1` | **Kristal di celah.** Penyangganya sudah berdiri. Sisa kristal pemasangan tercecer, dan sebagian jatuh ke celah batu. | Pungut yang tercecer | Rogoh celahnya | Di dekat kakimu masih ada potongan kristal yang bagus. | Lenganmu masuk sampai bahu, lalu keluar menggenggam kristal yang tadi jatuh. | Celahnya lebih dalam dari lenganmu. Kristal itu kini milik tambang. |
| `cerita.graf.konstruksi_bengkel.1` | **Kaca di atap lama.** Bengkelnya sudah berdiri. Kristal dari jendela atap yang lama berjatuhan ke halaman. | Pungut yang di tanah | Panjat dan ambil sisanya | Di antara debu masih ada kristal yang mulus. | Kamu turun dengan saku penuh kristal dan lutut berdebu. | Merpati sudah lebih dulu tinggal di sana, dan ia tidak mau berbagi. |

## 6. Urutan 2: 20 cerita tambahan

### 6.1 Cerita `work`

#### Miner

| Kunci | Cerita | Aman | Berisiko | Hasil aman | Hasil berhasil | Hasil gagal |
|---|---|---|---|---|---|---|
| `cerita.work.miner.4` | **Minyak lampu.** Lampumu berkedip saat kamu masih jauh di dalam. Minyaknya cukup untuk pulang, atau untuk melihat satu belokan lagi. | Pulang selagi terang | Lihat satu belokan lagi | Kamu keluar saat lampumu tinggal setitik. Sekarang kamu bisa menakar minyak tanpa melihat garisnya. | Di balik belokan ada ruangan luas dengan langit-langit berkilau, terlalu tinggi untuk dijangkau. Kamu menggambarnya sebelum lampu padam. | Di balik belokan hanya ada dinding. Kamu pulang sambil meraba-raba dalam gelap. |
| `cerita.work.miner.5` | **Peta sobek.** Di celah batu terselip peta tua yang sobek separuh. Garisnya menuju lorong yang tidak kamu kenal. | Salin petanya dulu | Ikuti garisnya | Kamu menyalinnya dengan rapi, termasuk coretan di pinggirnya. Ada nama lorong yang baru kali ini kamu dengar. | Garisnya berakhir di pos istirahat lama, lengkap dengan catatan para penambang dahulu. Kamu membacanya sampai lupa waktu. | Garisnya membawamu memutar ke tempat semula. Pembuat peta ini suka bercanda. |

#### Blacksmith

| Kunci | Cerita | Aman | Berisiko | Hasil aman | Hasil berhasil | Hasil gagal |
|---|---|---|---|---|---|---|
| `cerita.work.blacksmith.4` | **Lomba membuat paku.** Pandai besi tua di seberang jalan mengajakmu berlomba membuat paku. Ia sudah menggulung lengan bajunya. | Tonton caranya bekerja | Terima tantangannya | Ia memukul lebih sedikit daripada kamu, dan pakunya tetap lurus. Kamu menghitung pukulannya sampai selesai. | Pakumu selesai lebih dulu. Ia tertawa, menjabat tanganmu, lalu membocorkan satu kebiasaannya. | Ia sudah minum teh saat pakumu baru setengah jadi. Ia menuangkan secangkir untukmu juga. |
| `cerita.work.blacksmith.5` | **Bak yang keruh.** Air di bak pendingin tiba-tiba keruh dan baunya aneh. Ada yang mencampurkan sesuatu ke dalamnya. | Ganti airnya | Celupkan besi latihan | Baknya bersih lagi. Di dasarnya tertinggal tanah liat, dan kamu jadi penasaran gunanya. | Besinya mendingin tanpa retak. Rupanya itu campuran tanah liat, cara lama yang jarang diceritakan. | Besinya berdesis, lalu seluruh bengkel berbau kaus kaki basah. Kamu membuka semua jendela. |

#### Jewelcraft

| Kunci | Cerita | Aman | Berisiko | Hasil aman | Hasil berhasil | Hasil gagal |
|---|---|---|---|---|---|---|
| `cerita.work.jewelcraft.4` | **Dua batu kembar.** Seorang pedagang memperlihatkan dua batu yang sama persis. Katanya, salah satunya hanya kaca. | Periksa dengan kaca pembesar | Tunjuk yang asli sekarang | Di salah satunya terlihat gelembung kecil. Pedagang itu mengangguk dan menyimpan keduanya. | Tebakanmu benar, dan pedagang itu berhenti tersenyum. Matamu lebih tajam daripada dugaannya. | Yang kamu tunjuk ternyata kaca. Ia tertawa, lalu memperlihatkan gelembung kecil di dalamnya. |
| `cerita.work.jewelcraft.5` | **Kucing di kain poles.** Seekor kucing duduk di atas kain polesmu. Matanya tidak lepas dari kalung pajangan. | Tunggu sampai ia pergi | Tarik kainnya cepat-cepat | Ia baru pergi setelah tidur siang. Sambil menunggu, kamu berlatih memoles dengan tangan kiri. | Kainnya lepas dan kucing itu tidak bergerak sedikit pun. Tanganmu ternyata secepat itu. | Kucingnya ikut tertarik, lalu menatapmu sampai kamu minta maaf. |

#### Alchemy

| Kunci | Cerita | Aman | Berisiko | Hasil aman | Hasil berhasil | Hasil gagal |
|---|---|---|---|---|---|---|
| `cerita.work.alchemy.4` | **Baris yang hilang.** Halaman resepmu sobek di baris terakhir. Yang masih terbaca hanya kata aduk. | Cari salinannya | Tebak arah adukannya | Salinannya terselip di halaman lain. Kamu sekalian merapikan catatan yang tercecer. | Kamu mengaduk ke kiri, dan cairannya menjadi bening. Tanganmu ternyata masih ingat. | Cairannya mengental seperti bubur sampai sendoknya berdiri sendiri. |
| `cerita.work.alchemy.5` | **Kuali yang bersenandung.** Kuali tua di pojok bersenandung pelan. Nadanya naik setiap kali apinya membesar. | Dengarkan dari jauh | Besarkan apinya | Kamu mencatat nadanya satu per satu. Kuali ini bisa menggantikan termometermu yang rusak. | Nadanya naik, lalu berhenti di satu titik. Itulah panas yang selama ini kamu cari. | Kualinya menjerit sampai tetangga mengetuk pintu. Kamu mematikan api dan minta maaf. |

#### Builder

| Kunci | Cerita | Aman | Berisiko | Hasil aman | Hasil berhasil | Hasil gagal |
|---|---|---|---|---|---|---|
| `cerita.work.builder.4` | **Baling-baling macet.** Baling-baling di puncak menara air macet. Angin sedang kencang, dan tangganya panjang. | Periksa dari bawah | Panjat sampai puncak | Dari bawah kamu melihat menaranya sedikit condong ke timur. Itu masuk catatanmu. | Kamu memutarnya dengan tangan, dan baling-baling itu hidup lagi. Dari atas, seluruh kota terlihat seperti denah. | Di tengah tangga topimu terbang, dan kamu turun untuk mengejarnya. |
| `cerita.work.builder.5` | **Rumah pohon.** Anak-anak di ujung jalan minta dibuatkan rumah pohon. Dahan yang mereka pilih kelihatan kuat. | Gambar rancangannya dulu | Panjat dan uji dahannya | Anak-anak ikut menggambar dan menambahkan perosotan. Rancanganmu jadi lebih bagus. | Dahannya tidak bergoyang, dan anak-anak bersorak dari bawah. Kini kamu tahu cara membagi beban pada kayu hidup. | Dahannya melengkung pelan dan menurunkanmu kembali ke tanah. Anak-anak minta kamu mengulanginya. |

### 6.2 Cerita pekerjaan graf

| Kunci | Cerita | Aman | Berisiko | Hasil aman | Hasil berhasil | Hasil gagal |
|---|---|---|---|---|---|---|
| `cerita.graf.tambang_logam.2` | **Batu di atas jalan keluar.** Bongkahan berkarat menggantung di atas jalan keluar. Warnanya seperti logam yang bagus. | Ambil serpihan di bawahnya | Congkel bongkahannya | Serpihannya kecil, tetapi berat. Kamu mengantonginya. | Bongkahannya jatuh tepat di depan sepatumu, penuh logam. | Bongkahannya jatuh, lalu menggelinding ke lubang yang tidak kelihatan dasarnya. |
| `cerita.graf.tambang_kristal.2` | **Gua yang menjawab.** Gua ini mengulang setiap suara, dan kristal di dindingnya ikut bergetar. | Ambil yang sudah longgar | Nyanyikan nada tinggi | Kristal yang longgar jatuh ke telapakmu tanpa perlu dicongkel. | Nadamu sumbang, tetapi kristalnya lepas dari dinding. Aku tidak akan bertanya lagu apa yang kamu nyanyikan. | Gemanya mengulang suaramu berkali-kali. Kristalnya tidak terkesan. |
| `cerita.graf.tempa_presisi.2` | **Cetakan lama.** Cetakan lama di rak masih menyimpan sisa logam yang mengeras di sudutnya. | Kikir perlahan | Pukul dari belakang | Kikirmu melepas logam itu sedikit demi sedikit. Hasilnya kamu simpan. | Sisa logamnya lepas utuh dengan bunyi nyaring. | Cetakannya hanya berdengung, dan tanganmu ikut bergetar. |
| `cerita.graf.tempa_industri.2` | **Gerobak tua.** Gerobak besi teronggok di belakang bengkel. Pemilik lamanya sudah merelakannya untukmu. | Lepas bagian yang longgar | Bongkar porosnya | Paku dan pelatnya masih berguna. Kamu memilah logamnya dari karat. | Porosnya lepas dengan satu hentakan, dan logamnya masih padat. | Porosnya tidak bergeser sama sekali. Hari ini gerobak itu yang menang. |
| `cerita.graf.pemurnian_mineral.2` | **Toples yang bernapas.** Di rak ada dua toples endapan tanpa catatan. Yang satu jernih, yang lain beriak seperti bernapas. | Saring yang jernih | Saring yang beriak | Endapan jernih itu meninggalkan mineral di kertas saringmu. | Riaknya berhenti, dan di dasarnya tertinggal mineral yang bersih sekali. | Isinya merayap keluar dari saringan dan hilang di sela lantai. |
| `cerita.graf.pemotongan_kristal.2` | **Kain yang berat.** Kain kerjamu terasa berat. Serpihan kristal tersangkut di lipatannya. | Petik yang terlihat | Kibaskan kuat-kuat | Serpihannya terkumpul pelan-pelan. Lehermu pegal, mejamu rapi. | Serpihannya jatuh berderet di meja, nyaris tanpa cacat. | Serpihannya terbang ke luar jendela. Burung di halaman tampak senang. |
| `cerita.graf.peracikan_pengikat.2` | **Pipa menetes.** Pipa tua di atas mejamu menetes. Isinya sisa pengikat dari racikan lama. | Tampung tetesannya | Buka sambungan pipanya | Tetesannya pelan, tetapi masih lengket dan bisa kamu simpan. | Pengikatnya mengalir deras ke wadahmu, lalu berhenti sendiri. | Yang keluar hanya angin dan suara siulan. |
| `cerita.graf.peracikan_ekstraktan.2` | **Dua sisa percobaan.** Dua botol sisa percobaan berdiri berdampingan. Cairannya saling mendekat ke dinding kaca. | Saring masing-masing | Campurkan keduanya | Setelah endapannya disaring, sisanya masih bisa dipakai. | Keduanya menyatu tanpa suara menjadi ekstraktan yang siap pakai. | Campurannya meletup kecil dan mengecat alismu hijau. |
| `cerita.graf.konstruksi_tambang.2` | **Penanda lama.** Penanda lama di mulut tambang sudah tidak dipakai. Kristalnya masih menempel di rangka kayu. | Lepas yang longgar | Cungkil sekaligus | Kristal yang longgar lepas tanpa perlawanan. Sisanya kamu biarkan. | Kristalnya lepas dalam satu tarikan, tanpa gores. | Rangkanya patah, dan kristalnya ikut retak. |
| `cerita.graf.konstruksi_bengkel.2` | **Peti yang dipaku.** Peti berisi kristal bekas hiasan ditinggalkan untukmu. Tutupnya dipaku rapat, hanya ada celah di sisinya. | Ambil lewat celah | Hantam tutupnya | Jarimu hanya sampai lapisan atas, dan kristal di sana masih bagus. | Tutupnya terbuka, dan kristal di dalamnya utuh berlapis jerami. | Tutupnya terbuka, tetapi isinya hancur oleh pukulanmu sendiri. |

## 7. Yang belum diputuskan

```
OPEN QUESTION (OQ-140): Bagaimana sistem memilih cerita supaya tidak berulang terlalu cepat?
Context : GAME-232 menetapkan kapan cerita muncul, bukan cerita mana yang dipilih.
Blocking: Tidak
Options : (a) acak penuh; (b) acak tanpa mengulang cerita terakhir pemain pada asal yang sama
Impact  : Acak penuh dapat menampilkan cerita yang sama dua kali berturut-turut. Pilihan (b) perlu mencatat cerita terakhir.
```

Batas tingkat di bagian 2 dan kalimatnya masih usulan. Teks Inggris ditulis setelah nada bahasa Indonesia disetujui (OQ-020).
