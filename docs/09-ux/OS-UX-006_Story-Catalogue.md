| Field | Nilai |
|---|---|
| Document ID | OS-UX-006 |
| Title | Story Catalogue |
| Version | 0.5 |
| Status | Draft |
| Owner | Vivaldi (Product Owner) |
| Created | 2026-12-31 |
| Last Updated | 2026-12-31 |
| Approved By | Belum ada |
| Related ADR | Belum ada |
| Related CR | [CR-018](../15-change-requests/CR-018-peluang-dan-urutan-cerita.md) |
| Supersedes | Contoh isi cerita di OS-UX-003 bagian 5, setelah dokumen ini disetujui |

# Katalog cerita rilis pertama

Dokumen ini berisi 45 cerita untuk rilis pertama dan arti setiap kalimat peluang. Dasarnya jawaban Product Owner pada 2026-12-31 19:58: "Saya lebih suka dijabarkan dengan kalimat, meski terlihat tidak jujur, ini akan lebih berasa petualangannya tanpa berpaku dengan angka angka" (OQ-135).

Versi 0.2 menulis ulang semua cerita atas masukan Product Owner pada 2026-12-31 20:23: "Kalimat ceritanya masih terlalu kaku dan kurang POV". Rujukan gayanya narasi Dungeon Master di permainan Dungeons & Dragons.

Versi 0.5 memperbaiki temuan [TASK-060](../ai/tasks/TASK-060-periksa-cerita.md#hasil-diisi-pelaksana). Gaya ceritanya tetap, dan hanya sembilan cerita yang berubah.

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
| 1 | di atas 0% dan di bawah 15% | jarang sekali berhasil | Jarang sekali ada yang berhasil. Aku tidak akan melarangmu. |
| 2 | 15% sampai di bawah 40% | lebih sering gagal | Yang mencobanya lebih sering gagal. Pikirkan dulu. |
| 3 | 40% sampai 60% | hampir seimbang antara berhasil dan gagal | Peluangmu hampir seimbang. Aku pun tidak berani menebak. |
| 4 | di atas 60% sampai di bawah 85% | lebih sering berhasil | Lebih sering berhasil daripada gagal. Tetap hati-hati. |
| 5 | 85% sampai di bawah 100% | hampir selalu berhasil | Hampir selalu berhasil. Hampir, ingat itu. |

- Ucapan Onee-sama tampil di bawah pilihan. Kata baku tetap ada di kalimat pilihannya, sehingga artinya tidak hilang bila ucapannya dihapus.
- Batas tingkat hanya mengatur tampilan. Nilai `PELUANG_TANPA_KIT` dan `PELUANG_DENGAN_KIT` tetap ditetapkan di Phase 7.
- Kata yang sama selalu berarti rentang yang sama, di semua cerita dan di kedua kanal. Teks cerita sendiri tidak menyebut besarnya peluang.
- Peluang 0% dan 100% tidak memiliki kalimat, karena pilihannya tidak lagi berisiko. Phase 7 perlu menjaga nilainya di antara keduanya.
- Tabel arti kata ini tidak ditampilkan dalam pesan cerita. Letaknya di `/help` atau situs dapat diputuskan kemudian.

Kit menaikkan peluang (GAME-236), sehingga tingkat dengan kit tidak pernah lebih rendah daripada tingkat tanpa kit. Kalimatnya tidak menyebut besar kenaikan, karena dua peluang di tingkat yang sama pun dapat berselisih jauh.

| Tingkat dengan kit | Dibanding tanpa kit | Kalimat |
|---|---|---|
| 1 atau 2 | Naik atau tetap | Dengan kit, peluangmu naik, tetapi pilihan ini masih {peluang_kit}. |
| 3, 4 atau 5 | Naik | Dengan kit, peluangmu naik dan pilihan ini menjadi {peluang_kit}. |
| 3, 4 atau 5 | Tetap | Dengan kit, peluangmu naik. Pilihan ini tetap {peluang_kit}. |

## 3. Susunan pesan

Teks ini sama dengan OS-UX-003 0.4 bagian 5 pada cabang `claude/phase10-perbaikan-ux`. Bila keduanya berbeda, OS-UX-003 yang berlaku.

Isi cerita dan akhirnya tampil di channel. Pilihan, petunjuk peluang dan semua kalimat tentang kit hanya terlihat oleh pemain, supaya orang lain tidak mengetahui isi tasnya (OQ-129, temuan T10 di TASK-058).

| Kunci | Teks |
|---|---|
| `cerita.pilihan` | {pilihan_aman}: kamu pasti mendapat sedikit {jenis_bonus}. {pilihan_berisiko}: kamu bisa mendapat lebih banyak {jenis_bonus}, tetapi pilihan ini {peluang}. Kalau gagal, tidak ada bonus. |
| `cerita.kit` | {kalimat_kit} Kalau berhasil, kamu juga mendapat {bahan} yang terikat padamu dan tidak bisa dijual. Satu kit habis, berhasil atau tidak. |
| `cerita.kit_builder` | Pilih bahan yang kamu terima kalau berhasil. Bahan itu terikat padamu dan tidak bisa dijual. Kitmu baru terpakai setelah kamu memilih. |
| `cerita.kit_belum_pilih` | Pilih bahannya dahulu. Kitmu belum terpakai. |
| `cerita.kit_habis` | Kitmu sudah tidak ada. Pilihan yang lain masih berlaku. |
| `cerita.aman` | {hasil_aman} Kamu menerima {bonus}. |
| `cerita.sukses` | {hasil_berhasil} Kamu menerima {bonus}. |
| `cerita.sukses_kit` | Kitmu berguna: {bahan} masuk ke tasmu dan terikat padamu. Satu kit terpakai. |
| `cerita.gagal` | {hasil_gagal} Tidak ada bonus kali ini. Hasil kerjamu tetap utuh. |
| `cerita.gagal_kit` | Satu kit terpakai dalam percobaan ini. |
| `cerita.habis_waktu` | Waktu memilih sudah habis, jadi kamu mengambil jalan aman. {hasil_aman} Kamu menerima {bonus}. |
| `cerita.ditahan` | Waktu memilih sudah habis, jadi jalan aman yang berlaku. Bonusmu, {bonus}, masih ditahan. Kamu menerimanya setelah semua pembatasan akunmu berakhir. |
| `cerita.ditahan_cair` | Pembatasan akunmu sudah berakhir. {hasil_aman} Kamu menerima {bonus}. |

Pesan di channel hanya memiliki tombol **Jawab cerita**. Tombol pada pilihan pribadi memuat tulisan pada kolom Aman dan Berisiko, ditambah tombol **{pilihan_berisiko}, pakai kit** untuk cerita `work` bila pemain memilikinya. Pada saat memilih, pemain melihat jenis bonusnya, tetapi bukan jumlahnya. Jumlahnya tampil setelah hasil keluar. Ini tafsir Claude atas permintaan supaya cerita tidak berpaku pada angka (OQ-148).

`{jenis_bonus}` berisi EXP pemain untuk cerita `work`, atau barang pada tabel di bagian 5.2 untuk cerita graf. `{bahan}` mengikuti profesi saat bekerja (GAME-236):

| Profesi | `{bahan}` |
|---|---|
| Miner | ekstraktan |
| Blacksmith | logam |
| Jewelcraft | kristal |
| Alchemy | mineral murni |
| Builder | kristal potong atau pengikat pilihanmu |

Builder menekan tombol kit, lalu memilih **Kristal potong** atau **Pengikat**. Kit baru terpakai dan undian baru berjalan setelah pilihan itu.

Bonus yang masih ditahan tidak pernah ditulis sebagai sudah diterima. `cerita.ditahan` dan `cerita.ditahan_cair` hanya terlihat pemain, supaya orang lain tidak mengetahui pembatasan akunnya. Akhir cerita baru diceritakan saat bonusnya diberikan, karena teksnya dapat menyebut barang yang masuk ke tas.

Contoh lengkap, dengan peluang tingkat 2 yang hanya dipakai sebagai contoh:

Di channel:

> Kamu menyusuri tambang sampai lorongnya bercabang dua. Di kiri, kamu mengenali tiang-tiang yang pernah kamu lewati. Dari kanan, angin dingin menyentuh wajahmu, padahal seharusnya itu jalan buntu. Kamu mengangkat lampu ke arah sana, dan jauh di dalam gelap, sesuatu balas berkilau.
>
> Upahmu sudah diterima, jadi pilihlah dengan tenang.
>
> [Jawab cerita]

Hanya terlihat pemain, setelah tombol itu ditekan:

> **Lewat lorong kiri**: kamu pasti mendapat sedikit EXP pemain.
>
> **Masuk lorong kanan**: kamu bisa mendapat lebih banyak EXP pemain, tetapi pilihan ini lebih sering gagal. Kalau gagal, tidak ada bonus.
>
> *Yang mencobanya lebih sering gagal. Pikirkan dulu.*

## 4. Aturan penulisan cerita

Gaya:

- Cerita memakai sudut pandang kamu. Pemain melihat, menyentuh atau mendengar sesuatu, mendekat, lalu menemukan hal yang janggal.
- Cerita berhenti tepat sebelum pilihan. Hal yang janggal itu belum dijelaskan.
- Tiap cerita memuat satu rincian yang dapat dirasakan, seperti suhu, bunyi, bau atau berat.
- Hasil melanjutkan gerakan pemain dan menjawab rasa penasarannya. Kegagalan boleh lucu.
- Panjang cerita paling banyak 450 karakter, dan tiap hasil paling banyak 300 karakter, supaya tetap nyaman dibaca di ponsel.

Isi:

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

**Dua lorong** (`cerita.work.miner.1`)

> Kamu menyusuri tambang sampai lorongnya bercabang dua. Di kiri, kamu mengenali tiang-tiang yang pernah kamu lewati. Dari kanan, angin dingin menyentuh wajahmu, padahal seharusnya itu jalan buntu. Kamu mengangkat lampu ke arah sana, dan jauh di dalam gelap, sesuatu balas berkilau.

- Aman, **Lewat lorong kiri**: Kamu memilih jalan yang kamu kenal. Tanganmu menyentuh tiap tiang yang kamu lewati, dan sesampainya di luar kamu sudah hafal letak semuanya.
- Berisiko, **Masuk lorong kanan**
  - Berhasil: Kamu melangkah masuk, dan kilau itu makin terang. Di ujung lorong, mata air mengalir di dinding batu dan memantulkan lampumu ke segala arah. Tidak ada peta yang mencatat tempat ini, kecuali yang kini ada di kepalamu.
  - Gagal: Kamu melangkah masuk dengan napas tertahan, lalu kakimu terbenam di air. Kilau tadi cuma genangan yang memantulkan lampumu sendiri. Kamu berbalik dengan sepatu basah.

**Ketukan di balik dinding** (`cerita.work.miner.2`)

> Kamu berhenti untuk minum, dan dalam sunyi itu terdengar ketukan. Kamu menempelkan telinga ke dinding batu yang dingin. Ketukan itu datang lagi, pelan, dengan irama yang sama persis. Kamu menahan napas. Di seberang sana, sesuatu seperti sedang menunggu jawaban.

- Aman, **Beri tanda di dinding**: Kamu menggambar tanda kapur besar di tempat ketukan itu terdengar. Saat kamu berjalan menjauh, iramanya masih terngiang, dan kamu mencatatnya untuk diperiksa bersama penambang lain.
- Berisiko, **Balas ketukannya**
  - Berhasil: Kamu mengetuk dengan irama yang sama. Hening sebentar, lalu terdengar tawa dari balik batu. Seorang penambang tua muncul dari lorong sebelah dan mengajarimu mengenali rongga dari bunyi dinding.
  - Gagal: Kamu mengetuk, menunggu, lalu mengetuk lagi. Akhirnya kamu mengintip lewat celah dan melihat air menetes ke dalam ember tua. Kamu baru saja mengobrol dengan ember.

**Kereta tanpa rem** (`cerita.work.miner.3`)

> Kereta tambang kosong berdiri di puncak turunan. Kamu menarik tuas remnya, dan tuas itu bergoyang lemas di tanganmu. Di depanmu relnya menurun lurus menembus gelap, lalu di ujungnya tampak titik cahaya kecil: mulut tambang. Rodanya berderit, seolah sudah tidak sabar.

- Aman, **Dorong sambil berjalan**: Kamu menahan kereta itu dengan bahu dan mengganjal rodanya setiap beberapa langkah. Saat cahaya luar mengenai wajahmu, kamu sudah tahu persis cara menjinakkan kereta tanpa rem.
- Berisiko, **Naik dan meluncur**
  - Berhasil: Kamu melompat naik, dan angin langsung menampar wajahmu. Dinding tambang melesat di kiri dan kanan. Kamu memiringkan badan di saat yang tepat, lalu kereta itu berhenti pelan di ujung rel, tepat di bawah sinar matahari.
  - Gagal: Kamu melompat naik dan bersiap untuk perjalanan terliar dalam hidupmu. Kereta itu maju beberapa langkah, batuk, lalu berhenti. Sisanya kamu tempuh dengan berjalan kaki.

#### Blacksmith

**Bara putih** (`cerita.work.blacksmith.1`)

> Pesanan terakhir sudah kamu serahkan, dan kamu kembali untuk memadamkan tungku. Panasnya menyambutmu sebelum kamu sempat mendekat. Kamu mengintip ke dalam dan melihat bara putih kekuningan, warna yang selama ini hanya kamu dengar dari cerita pandai besi tua. Di dekat kakimu ada sepotong besi latihan, dan warna bara itu mulai memudar.

- Aman, **Padamkan tungkunya**: Kamu menutup tungku dan menonton warnanya berubah, dari putih ke jingga, lalu merah tua. Kamu menghitung lamanya tiap warna dan menuliskannya di dinding dengan arang.
- Berisiko, **Tempa besi latihan sekarang**
  - Berhasil: Kamu menjepit besi itu dan memukulnya. Bunyinya jernih, dan besinya mengalir mengikuti palumu seperti tanah liat. Saat bara meredup, warna tadi sudah melekat di ingatanmu.
  - Gagal: Kamu menjepit besi itu dan memukulnya sekuat tenaga. Besinya melengkung, lalu melengkung lagi, sampai bentuknya mirip pisang. Kamu menggantungnya di dinding sebagai peringatan.

**Palu tanpa pemilik** (`cerita.work.blacksmith.2`)

> Di sudut gudang, di balik karung arang, tanganmu menemukan gagang kayu yang dingin. Kamu menariknya keluar dan melihat palu tua berlapis debu. Ada retakan di gagangnya. Namun begitu kamu mengangkatnya, bobotnya jatuh pas di telapakmu, seakan palu itu sudah lama mengenal tanganmu.

- Aman, **Bersihkan lalu gantung**: Kamu mengusap karatnya sedikit demi sedikit, dan muncullah cap seorang pandai besi yang sudah lama tiada. Kamu mempelajari lengkung gagangnya, lalu menggantungnya di tempat yang terhormat.
- Berisiko, **Ayunkan ke landasan**
  - Berhasil: Kamu mengayunkannya sekali. Dentangnya memenuhi bengkel, dan palu itu memantul ringan kembali ke atas. Selama ini kamu memukul terlalu keras, dan palu tua ini baru saja memberitahumu.
  - Gagal: Kamu mengayunkannya dengan gagah. Kepala palunya lepas, terbang melewati bahumu, dan menggelinding ke kolong meja. Kamu merangkak cukup lama untuk mengambilnya.

**Lonceng sumbang** (`cerita.work.blacksmith.3`)

> Pintu bengkelmu terbuka tertiup angin, dan lonceng di atasnya berbunyi. Kamu mengernyit. Nadanya sumbang, seperti orang bernyanyi sambil pilek. Kamu naik ke bangku dan mendekatkan mata. Di sisi dalam lonceng, ada penyok kecil yang bentuknya pas dengan ujung palumu.

- Aman, **Bersihkan loncengnya**: Kamu menyeka debu bertahun-tahun dari dalamnya. Bunyinya masih sumbang, tetapi jarimu kini tahu letak penyok itu dan seberapa tipis logam di sekitarnya.
- Berisiko, **Ketuk penyoknya**
  - Berhasil: Kamu menahan napas dan mengetuk pelan. Penyok itu kembali rata, lalu loncengnya bernyanyi jernih sampai ke ujung jalan. Telingamu ikut belajar membedakan logam yang sehat dan yang sakit.
  - Gagal: Kamu mengetuk pelan, lalu menggoyangkan loncengnya dengan bangga. Bunyinya sekarang seperti panci jatuh dari tangga. Seekor anjing di luar melolong ikut bernyanyi.

#### Jewelcraft

**Retak halus** (`cerita.work.jewelcraft.1`)

> Kamu sedang merapikan batu latihan ketika ujung jarimu menyentuh sesuatu yang kasar. Kamu mengangkat batu itu ke dekat lampu dan melihat retakan halus, panjang dan lurus. Matamu mengikutinya pelan-pelan dari tepi sampai ke tengah. Di ujung retakan, jauh di dalam batu, ada cahaya kecil yang ikut bergerak setiap kali kamu memiringkannya.

- Aman, **Poles saja permukaannya**: Kamu memoles batu itu sampai licin. Retakannya tetap di sana, begitu juga cahaya kecil di ujungnya. Kamu menghafal bentuknya, dan sejak itu matamu selalu mencari garis yang sama di batu lain.
- Berisiko, **Belah mengikuti retakan**
  - Berhasil: Kamu menempelkan pahat di ujung retakan dan mengetuknya sekali. Batu itu terbuka seperti buku, dan cahaya lampu pecah menjadi warna-warni di kedua sisinya. Sekarang kamu tahu cara membaca arah serat batu.
  - Gagal: Kamu mengetuk sekali, dan bunyinya terdengar salah. Batu itu runtuh menjadi remah di telapakmu. Cahaya tadi ternyata cuma pantulan lampumu sendiri.

**Mengejar cahaya sore** (`cerita.work.jewelcraft.2`)

> Seberkas cahaya sore menyelinap lewat jendela dan jatuh tepat di batu contohmu. Kamu berhenti bekerja. Batu yang biasanya kelabu itu kini menyala ungu, lalu biru di bagian tepinya. Kamu mengulurkan tangan, tetapi cahayanya sudah bergeser ke ujung meja. Di luar, tangga ke atap berderit tertiup angin.

- Aman, **Catat warnanya**: Kamu menulis cepat-cepat sebelum warnanya hilang: jamnya, arah cahayanya, dan urutan warnanya. Catatan itu membuatmu tidak sabar menunggu sore berikutnya.
- Berisiko, **Bawa batunya ke atap**
  - Berhasil: Kamu berlari menaiki tangga dengan batu di genggaman. Di atap, warnanya berganti dari ungu ke emas, lalu ke merah yang belum pernah kamu lihat. Kamu berdiri di sana sampai matahari tenggelam.
  - Gagal: Kamu berlari menaiki tangga dan mengangkat batu itu tinggi-tinggi. Tepat saat itu awan lewat di depan matahari. Kamu berdiri di atap, terengah-engah, memegang batu kelabu.

**Kotak yang lupa dibuka** (`cerita.work.jewelcraft.3`)

> Seorang kakek meletakkan kotak perhiasan tua di mejamu. Ia sudah lupa cara membukanya, katanya, dan mempersilakanmu mencoba. Kamu mendekatkan wajah. Tidak ada lubang kunci, hanya ukiran daun yang melingkar. Saat jarimu menyentuh salah satu daun, daun itu bergeser sedikit, dan di dalam kotak ada yang berbunyi klik.

- Aman, **Pelajari ukirannya**: Kamu menyalin seluruh ukiran itu ke buku. Pola daunnya berulang seperti lagu. Kakek itu memandangi gambarmu lama sekali, lalu tersenyum seperti teringat seseorang.
- Berisiko, **Putar daun berikutnya**
  - Berhasil: Kamu memutar daun demi daun mengikuti firasatmu. Klik, klik, lalu tutupnya terangkat sendiri. Di dalamnya ada surat lama yang langsung didekap kakek itu, dan kamu sempat melihat susunan kuncinya yang indah.
  - Gagal: Kamu memutar daun berikutnya, dan semua daun kembali ke tempat semula dengan bunyi yang terdengar puas. Kakek itu menepuk bahumu. Ayahnya dulu juga selalu gagal di bagian itu.

#### Alchemy

**Warna yang tidak ada di buku** (`cerita.work.alchemy.1`)

> Kamu mengaduk ramuan percobaan sambil melirik buku. Seharusnya warnanya hijau. Kamu menunduk, dan yang kamu lihat adalah biru yang perlahan menjadi ungu. Uapnya naik ke wajahmu, manis seperti buah yang tidak kamu kenal. Pipet di tanganmu masih berisi setetes, dan permukaan ramuan itu mulai berputar sendiri.

- Aman, **Kecilkan apinya**: Kamu memutar api sampai kecil. Pusaran itu melambat, dan warnanya kembali hijau seperti di buku. Kamu mencatat saat tepat ketika biru pertama kali muncul.
- Berisiko, **Teteskan sisanya**
  - Berhasil: Setetes itu jatuh, dan pusarannya langsung berhenti. Ungu tua yang tenang memenuhi wadah, sejernih langit malam. Kamu membuka halaman kosong di bukumu dan mulai menulis.
  - Gagal: Setetes itu jatuh. Hening sesaat, lalu busa ungu naik, meluap, dan merayap di meja seperti sedang mencari pintu keluar. Kamu mengambil pel.

**Botol tanpa label** (`cerita.work.alchemy.2`)

> Kamu naik ke tangga kecil untuk membersihkan rak paling atas. Di balik deretan toples kosong, kamu menemukan botol berdebu tanpa label. Kamu mengusap kacanya, dan cairan di dalamnya berputar mengikuti ibu jarimu. Saat kamu berhenti, cairan itu ikut berhenti. Lalu tutup botolnya bergetar pelan, seperti ada yang mengetuk dari dalam.

- Aman, **Tempel label peringatan**: Kamu menulis JANGAN DIBUKA dengan huruf besar dan menempelkannya. Botol itu berhenti bergetar. Dari caranya diam, kamu merasa ia agak tersinggung.
- Berisiko, **Buka tutupnya sedikit**
  - Berhasil: Kamu memutar tutupnya sedikit. Uap perak keluar, membentuk lingkaran di atas kepalamu, lalu kembali ke dalam botol dengan patuh. Kamu pernah membaca tentang ramuan ini, tetapi tidak pernah percaya.
  - Gagal: Kamu memutar tutupnya sedikit, dan bau bawang meledak ke seluruh ruangan. Matamu berair sampai malam. Setidaknya kini kamu tahu harus menulis apa di labelnya.

**Jamur biru** (`cerita.work.alchemy.3`)

> Lampu ruang racik padam, dan kamu melihat cahaya biru di sela lantai. Kamu berlutut. Jamur sekecil kuku tumbuh di sana dan menyala setiap kali kamu bernapas. Kamu melangkah mundur, lalu jamur lain menyala di dekat pintu. Kemudian satu lagi, lebih jauh, seperti jejak kaki yang mengajakmu keluar.

- Aman, **Gambar di buku catatan**: Kamu duduk di lantai dan menggambar dalam gelap, hanya diterangi jamur itu. Gambarmu miring, tetapi urutan nyalanya tercatat lengkap.
- Berisiko, **Ikuti cahayanya**
  - Berhasil: Kamu mengikuti cahaya demi cahaya sampai ke belakang gedung. Di sana, di balik tembok yang runtuh, ada kebun tua penuh tanaman yang kamu kira sudah punah. Kamu menghafal setiap daunnya.
  - Gagal: Kamu mengikuti cahaya itu ke pintu, ke lemari, memutari meja, lalu ke pintu lagi. Setelah putaran kesekian kamu duduk karena pusing. Semua jamur menyala bersamaan, seperti sedang tertawa.

#### Builder

**Papan terakhir** (`cerita.work.builder.1`)

> Matahari sudah menyentuh atap rumah ketika kamu mengangkat papan terakhir untuk kerangka latihanmu. Kamu menempelkannya ke celah, dan papan itu tersangkut. Kamu memicingkan mata. Hanya kurang selebar kuku. Bayangan mulai merambat naik ke kakimu, dan palumu tergeletak dalam jangkauan.

- Aman, **Ukur ulang dari awal**: Kamu menurunkan papan itu dan mengukur lagi dengan sabar. Kesalahannya ada di garis pertama yang kamu buat. Kamu menandainya dengan pensil dan tersenyum sendiri.
- Berisiko, **Pasang sebelum gelap**
  - Berhasil: Kamu mencari sudut yang tepat, lalu mendorong dengan bahu. Papan itu masuk dengan bunyi yang memuaskan. Kamu menurunkan palu tepat saat lampu jalan pertama menyala.
  - Gagal: Kamu mendorong dengan bahu, dan papan itu melenting seperti ikan. Ia melayang melewati pagar dan menghilang di semak. Kamu mencarinya dengan lentera sampai bulan muncul.

**Jembatan berderit** (`cerita.work.builder.2`)

> Kamu menginjak papan pertama jembatan itu, dan seluruh jembatan menjawab dengan derit panjang. Kamu berhenti di tempat. Jauh di bawah kakimu, air mengalir deras di antara batu. Papan di bagian tengah melengkung lebih rendah daripada yang lain. Di seberang sana, kamu sudah bisa melihat jalan pulang.

- Aman, **Ambil jalan memutar**: Kamu turun lewat jalan setapak dan melihat jembatan itu dari bawah. Dari sini kelihatan jelas tiang mana yang memikul semua beban. Kamu menggambarnya di telapak tangan.
- Berisiko, **Seberangi pelan-pelan**
  - Berhasil: Kamu melangkah satu demi satu dan mendengarkan setiap papan. Yang ini kuat. Yang ini lemah. Di seberang, kamu berbalik dan tahu persis cara memperbaiki jembatan itu.
  - Gagal: Kamu melangkah satu demi satu sampai ke tengah. Kraak. Kakimu menembus papan, dan kamu merangkak kembali dengan jantung berdebar. Sebelah sepatumu berlayar ke hilir.

**Garis di dinding** (`cerita.work.builder.3`)

> Kamu memeriksa dinding bengkel lama sambil mengetuknya dengan buku jari. Bunyinya padat, sampai di satu titik terdengar kosong. Kamu meniup debunya dan melihat garis tipis yang naik, berbelok, lalu turun lagi ke lantai, persis bentuk pintu. Kamu menempelkan telapak tangan di tengahnya, dan udara dingin merayap keluar dari celahnya.

- Aman, **Ukur dan gambar di denah**: Kamu mengukur garis itu dari ujung ke ujung. Ukurannya sama dengan pintu-pintu zaman dulu. Kamu menggambarnya di denah dan menulis tanda tanya besar di sebelahnya.
- Berisiko, **Dorong bagian tengahnya**
  - Berhasil: Kamu mendorong, dan dinding itu berputar tanpa suara. Tangga sempit turun ke dalam gelap, setiap anak tangganya dipahat rapi. Kamu duduk di anak tangga teratas dan mengagumi orang yang merancangnya.
  - Gagal: Kamu mendorong sekuat tenaga, dan debu dari langit-langit turun ke rambutmu. Kamu melihat lebih dekat. Garis itu bekas lemari yang pernah berdiri di sana.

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

**Dinding kosong** (`cerita.graf.tambang_logam.1`)

> Logam terakhir sudah masuk ke tasmu, dan kamu bersandar ke dinding untuk mengatur napas. Bunyinya aneh. Kamu berbalik dan mengetuknya sekali lagi. Kosong. Kamu mendekatkan lampu, dan dari celah setipis rambut, debu halus tertiup keluar ke arahmu. Ada ruang di balik dinding ini.

- Aman, **Kumpulkan sisa di lantai**: Kamu berlutut dan mengayak kerikil dengan jari. Di antara debu, butiran logam berkedip kena cahaya lampu. Kamu memasukkannya ke tas dan meninggalkan dinding itu dengan rahasianya.
- Berisiko, **Pukul dindingnya**
  - Berhasil: Kamu mengayunkan beliung, dan dinding itu runtuh seperti tirai. Di baliknya, urat logam berkilau dari lantai sampai ke atas kepalamu. Kamu menadah logam yang rontok dari dinding.
  - Gagal: Kamu mengayunkan beliung, dan dinding itu runtuh. Puluhan pasang mata kecil menatapmu dari dalam gelap. Kelelawar. Mereka lebih terkejut daripada kamu, tetapi tidak banyak.

**Cahaya di dasar kolam** (`cerita.graf.tambang_kristal.1`)

> Dengan kristal sudah aman di tasmu, kamu berjongkok di tepi kolam bawah tanah untuk mencuci tangan. Kristal-kristal kecil tumbuh di sepanjang tepinya. Lalu kamu melihatnya: cahaya biru pucat di dasar air, lebih terang daripada semuanya. Kamu menggeser lampu ke belakang, dan cahaya itu tetap menyala.

- Aman, **Petik yang di tepi**: Kamu memetik kristal di tepi kolam. Kristal itu lepas dengan bunyi seperti denting gelas. Di dasar air, cahaya biru itu masih menyala saat kamu pergi.
- Berisiko, **Ulurkan tangan ke dasar**
  - Berhasil: Dinginnya menggigit sampai ke siku, tetapi jarimu menemukan sesuatu yang keras dan licin. Kamu menarik tanganmu keluar, dan kristal di genggamanmu menerangi seluruh gua.
  - Gagal: Dinginnya menggigit sampai ke siku. Jarimu hampir menyentuhnya ketika cahaya itu berkedip, mengibaskan ekor, dan berenang pergi. Seekor ikan. Kelihatannya ia tersinggung.

**Serutan halus** (`cerita.graf.tempa_presisi.1`)

> Alatmu sudah jadi dan tersimpan. Saat kamu berbalik, lantai bengkel berkilau seperti tertutup embun beku. Kamu berjongkok dan menyentuhnya. Serutan logam, sehalus bedak, menempel di ujung jarimu. Tungku di belakangmu masih hangat, dan wadah lebur kosong berdiri di sampingnya.

- Aman, **Sapu dan kumpulkan**: Kamu menyapu pelan supaya tidak ada yang terbang. Di ujung sapumu terkumpul gundukan logam yang masih bagus, dan lantaimu belum pernah sebersih ini.
- Berisiko, **Lebur semuanya sekaligus**
  - Berhasil: Kamu menuangkan serutan itu ke wadah dan menahan napas. Serbuknya memerah, lalu merapat, lalu menyatu. Kamu mengangkat gumpalan logam bersih yang masih berpendar.
  - Gagal: Kamu menuangkan serutan itu ke wadah, dan api langsung menjilatnya. Percikan emas melompat ke udara, indah sekali. Saat asapnya hilang, wadah itu kosong.

**Dasar tungku** (`cerita.graf.tempa_industri.1`)

> Alatmu sudah selesai, tetapi tungku besar itu belum mau tidur. Kamu berjongkok dan mengintip lewat lubang apinya. Panas mengeringkan matamu. Di dasar, di antara arang yang menyala, ada gumpalan gelap yang tidak ikut meleleh. Lalu arangnya bergeser, dan gumpalan itu berkilau.

- Aman, **Tunggu apinya padam**: Kamu menunggu sampai arang terakhir menjadi kelabu. Pinggiran gumpalan itu pecah dengan mudah, dan kamu memilah bagian logamnya dari abu.
- Berisiko, **Tarik dengan penjepit**
  - Berhasil: Kamu memasukkan penjepit, meraba, lalu menarik. Gumpalan merah menyala keluar bersama hujan percikan. Kamu membiarkannya dingin di lantai dan melihat logam bagus sampai ke intinya.
  - Gagal: Kamu memasukkan penjepit dan berhasil mencubit ujungnya. Kamu menarik, dan penjepitmu terlepas. Gumpalan itu tenggelam lagi ke dalam arang dengan desis panjang.

**Lapisan di saringan** (`cerita.graf.pemurnian_mineral.1`)

> Mineral murnimu sudah tersimpan, dan kamu mengangkat saringan untuk mencucinya. Cahaya lampu menembus kainnya, lalu kamu berhenti. Ada lapisan tipis yang berkilau di sana, seperti bunga es di jendela. Kamu meniupnya pelan, dan lapisan itu berdenting. Ketel di sebelahmu mulai bersiul.

- Aman, **Kerok pelan**: Kamu mengeroknya dengan sisi pisau, sedikit demi sedikit. Yang jatuh ke mangkuk tidak banyak, tetapi putih bersih.
- Berisiko, **Siram dengan air panas**
  - Berhasil: Kamu menuangkan air panas, dan lapisan itu luruh dalam satu lembar utuh. Di dasar mangkuk, mineralnya mengendap seperti salju yang baru turun.
  - Gagal: Kamu menuangkan air panas. Lapisan itu berkilau sekali lagi, seperti berpamitan, lalu larut dan mengalir ke selokan.

**Pecahan aneh** (`cerita.graf.pemotongan_kristal.1`)

> Potongan kristalmu sudah tersimpan rapi. Kamu membersihkan meja dengan sisi tangan, dan ada pecahan yang menolak bergeser. Kamu membungkuk. Bentuknya aneh, seperti tetes air yang membeku saat jatuh. Kamu memutarnya di bawah lampu, dan garis lurus yang samar muncul tepat di tengahnya.

- Aman, **Pilih sisa yang masih utuh**: Kamu memilah sisa potongan satu per satu di bawah lampu. Di antara debu, ada kristal yang ternyata layak disimpan.
- Berisiko, **Belah di garis itu**
  - Berhasil: Kamu meletakkan mata pisau di atas garis itu dan menekan. Pecahan itu terbuka tanpa suara, dan kedua sisinya serata permukaan danau.
  - Gagal: Kamu meletakkan mata pisau di atas garis itu dan menekan. Pecahan itu berubah menjadi debu berkilau yang melayang di cahaya lampu. Cantik sekali, dan tidak bisa dipakai.

**Endapan kuali** (`cerita.graf.peracikan_pengikat.1`)

> Pengikatmu sudah masuk wadah. Kamu memiringkan kuali untuk mencucinya, dan sesuatu di dasarnya bergerak pelan, malas, seperti madu di pagi yang dingin. Kamu mencelupkan sendok dan menariknya. Benang lengket memanjang sampai setinggi dagumu sebelum akhirnya putus. Ini masih kuat.

- Aman, **Saring perlahan**: Kamu menuangkannya lewat saringan dan menunggu dengan sabar. Yang menetes di bawahnya bening, lengket, dan masih bisa dipakai.
- Berisiko, **Panaskan sekali lagi**
  - Berhasil: Kamu menyalakan api kecil. Endapan itu menghela gelembung, melunak, lalu mengalir seperti sutra. Kamu menuangkan semuanya sampai dasar kuali mengilap.
  - Gagal: Kamu menyalakan api kecil. Endapan itu menggembung, mendesis, lalu mengeras seperti batu. Kamu mencungkilnya sampai sore dengan sendok yang kini ikut menempel.

**Daun sisa rebusan** (`cerita.graf.peracikan_ekstraktan.1`)

> Ekstraktanmu sudah masuk botol, dan kamu hendak membuang daun sisanya. Aromanya menahanmu, tajam dan segar, seperti hutan setelah petir. Kamu menekan sehelai daun di antara jari. Cairan hijau tua merembes keluar dan membuat ujung jarimu kesemutan. Panci rebusan masih hangat.

- Aman, **Peras daunnya**: Kamu membungkus daun itu dengan kain dan memerasnya kuat-kuat. Ekstraktan menetes dari kain, dan ujung jarimu masih kesemutan. Artinya masih manjur.
- Berisiko, **Rebus sekali lagi**
  - Berhasil: Kamu mengembalikan daun itu ke panci dan menunggu. Airnya menggelap, lalu mengental, dan hutan memenuhi ruangan. Ekstraktan yang kamu tuang dari panci lebih banyak daripada dugaanmu.
  - Gagal: Kamu mengembalikan daun itu ke panci dan menoleh sebentar. Hanya sebentar. Saat kamu kembali, airnya habis, dan ruang racikmu berbau hutan yang kebakaran.

**Kristal di celah** (`cerita.graf.konstruksi_tambang.1`)

> Penyangga tambangmu berdiri kokoh. Kamu mundur selangkah untuk mengaguminya, dan terdengar bunyi gemerincing di bawah sepatumu. Sisa kristal potong tercecer di lantai. Kamu berjongkok tepat saat salah satunya menggelinding, berputar di tepi celah batu, lalu jatuh. Dari dalam sana, ia masih berkilau.

- Aman, **Pungut yang tercecer**: Kamu memunguti kristal yang masih tergeletak di sekitar kakimu dan meniup debunya. Dari celah, kilau yang tadi mengedip selamat tinggal.
- Berisiko, **Rogoh celahnya**
  - Berhasil: Kamu berbaring dan memasukkan lengan sampai ke bahu. Jarimu menyentuh batu, debu, lalu tumpukan yang licin dan bersudut. Rupanya sudah banyak kristal potong yang jatuh ke sini sebelum milikmu.
  - Gagal: Kamu berbaring dan memasukkan lengan sampai ke bahu. Ujung jarimu menyentuhnya, dan kristal itu bergeser lebih dalam. Kini hanya tambang yang memilikinya.

**Kaca di atap lama** (`cerita.graf.konstruksi_bengkel.1`)

> Bengkel barumu sudah berdiri. Kamu duduk di halaman, dan sesuatu jatuh ke rumput di dekatmu. Kamu memungutnya. Kristal potong, masih hangat oleh matahari. Kamu mendongak ke atap lama yang akan dibongkar dan melihat jendela kecil di puncaknya. Bingkainya miring, dan kristalnya berkilau satu per satu.

- Aman, **Pungut yang di rumput**: Kamu menyisir rumput dengan jari sampai terdengar denting halus. Kristal yang kamu temukan masih mulus di bawah debunya.
- Berisiko, **Panjat ke jendela itu**
  - Berhasil: Kamu memanjat genting yang hangat sampai ke puncak. Kristal di bingkai itu lepas saat kamu menyentuhnya. Kamu turun dengan saku bergemerincing dan lutut berdebu.
  - Gagal: Kamu memanjat sampai ke puncak dan mengulurkan tangan. Seekor merpati menjulurkan kepala dari balik bingkai. Di belakangnya ada merpati lain. Kamu turun dengan sopan, lebih cepat daripada saat naik.

## 6. Urutan 2: 20 cerita tambahan

### 6.1 Cerita `work`

#### Miner

**Minyak lampu** (`cerita.work.miner.4`)

> Cahaya di sekelilingmu mengecil. Kamu mengguncang lampu dan mendengar sisa minyak beriak di dasarnya, cukup untuk berjalan pulang. Tepat di depanmu, lorong berbelok tajam. Dari balik belokan itu terdengar gema tetes air yang panjang, seperti bunyi di dalam ruangan yang sangat besar.

- Aman, **Pulang selagi terang**: Kamu berbalik dan berjalan cepat bersama lingkaran cahaya yang makin kecil. Lampumu padam tepat di mulut tambang. Mulai hari ini kamu bisa menakar minyak hanya dari bunyinya.
- Berisiko, **Lihat ke balik belokan**
  - Berhasil: Kamu berbelok, dan dinding di sekelilingmu menghilang. Kamu berdiri di gua luas dengan langit-langit berkelip seperti langit malam, terlalu tinggi untuk dijangkau. Kamu mengingat semuanya sebelum lampumu padam.
  - Gagal: Kamu berbelok dan hampir mencium dinding batu. Gema tadi datang dari retakan sebesar jari. Lalu lampumu padam, dan kamu pulang sambil meraba-raba.

**Peta sobek** (`cerita.work.miner.5`)

> Jarimu menyentuh kertas di celah batu. Kamu menariknya hati-hati, dan selembar peta tua terbuka di tanganmu, sobek tepat di tengah. Kamu memutarnya sampai garisnya cocok dengan lorong tempatmu berdiri. Ada jalur lain yang digambar tebal, dan pintu masuknya persis di belakangmu.

- Aman, **Salin petanya dulu**: Kamu duduk dan menyalinnya garis demi garis. Di pinggir kertas kamu menemukan nama-nama lorong yang belum pernah kamu dengar, ditulis dengan tangan yang gemetar.
- Berisiko, **Ikuti garis tebalnya**
  - Berhasil: Kamu berjalan mengikuti garis itu sampai tanganmu menemukan pintu kayu. Di baliknya ada pos istirahat lama, lengkap dengan catatan para penambang dahulu. Kamu membaca sampai lupa waktu.
  - Gagal: Kamu mengikuti garis itu ke kiri, ke kanan, lalu ke kiri lagi. Di ujungnya kamu melihat jejak sepatu yang masih baru. Itu jejakmu sendiri. Kamu kembali ke tempat semula.

#### Blacksmith

**Lomba membuat paku** (`cerita.work.blacksmith.4`)

> Bayangan besar jatuh di atas landasanmu. Kamu mendongak dan melihat pandai besi tua dari seberang jalan, lengan bajunya sudah digulung. Ia meletakkan segenggam besi di antara kalian. Tanpa bicara, ia mengangkat palunya, lalu melirik palumu sambil tersenyum miring.

- Aman, **Tonton caranya bekerja**: Kamu melipat tangan dan memperhatikan. Ia memukul lebih sedikit daripada kamu, tetapi setiap paku keluar lurus sempurna. Kamu menghitung pukulannya sampai besi itu habis.
- Berisiko, **Terima tantangannya**
  - Berhasil: Kalian memukul bersahutan sampai percikan api memenuhi udara. Pakumu yang terakhir jatuh lebih dulu. Ia tertawa keras, menjabat tanganmu, lalu membisikkan rahasia pergelangan tangannya.
  - Gagal: Kamu memukul secepat mungkin. Saat kamu mendongak, ia sudah duduk sambil meniup teh panas, dan pakumu baru setengah jadi. Ia menuangkan secangkir untukmu juga.

**Bak yang keruh** (`cerita.work.blacksmith.5`)

> Kamu membungkuk di atas bak pendingin dan berhenti. Airnya, yang tadi pagi jernih, kini sewarna lumpur. Kamu mencelupkan ujung jari dan merasakan sesuatu yang licin. Baunya mengingatkanmu pada sungai setelah hujan. Seseorang mencampurkan ini dengan sengaja, dan besi latihanmu masih merah di penjepit.

- Aman, **Ganti airnya**: Kamu menguras bak itu sampai ke dasar dan menemukan gumpalan tanah liat. Kamu memutarnya di antara jari, mulai menebak-nebak kenapa ada orang yang menaruhnya di sana.
- Berisiko, **Celupkan besi latihan**
  - Berhasil: Kamu mencelupkannya. Alih-alih mendesis marah, air itu bergumam pelan, dan besimu keluar tanpa retak. Tanah liat, cara lama yang jarang diceritakan. Kini kamu tahu.
  - Gagal: Kamu mencelupkannya, dan asap hijau langsung menyembur ke wajahmu. Seluruh bengkel berbau kaus kaki basah. Kamu berlari membuka semua jendela sambil menahan napas.

#### Jewelcraft

**Dua batu kembar** (`cerita.work.jewelcraft.4`)

> Seorang pedagang membuka kain hitam di hadapanmu. Di atasnya terbaring dua batu merah yang sama persis. Salah satunya hanya kaca, bisiknya. Kamu membungkuk, dan kedua batu itu berkilau bersamaan. Namun saat pedagang itu menggeser lampu, kamu merasa salah satunya terlambat sekejap.

- Aman, **Periksa dengan kaca pembesar**: Kamu memeriksa keduanya tanpa terburu-buru. Di dalam batu kiri melayang gelembung kecil yang sangat bulat. Pedagang itu mengangguk pelan dan menutup kainnya.
- Berisiko, **Tunjuk yang asli sekarang**
  - Berhasil: Kamu menunjuk tanpa ragu. Senyum pedagang itu lenyap, lalu ia tertawa kagum. Matamu menangkap sesuatu yang biasanya baru terlihat lewat kaca pembesar.
  - Gagal: Kamu menunjuk tanpa ragu. Pedagang itu mengambil batu pilihanmu, lalu memantulkannya di lantai seperti kelereng. Kaca. Ia memperlihatkan gelembung kecil di dalamnya sambil terkekeh.

**Kucing di kain poles** (`cerita.work.jewelcraft.5`)

> Kamu meraba meja mencari kain poles, dan yang kamu sentuh malah bulu yang hangat. Seekor kucing sudah duduk di atasnya. Matanya terpaku pada kalung pajangan yang berayun pelan. Ekornya bergerak ke kiri, lalu ke kanan. Ujung kain polesmu terjulur di bawah perutnya, tepat di depan tanganmu.

- Aman, **Tunggu sampai ia pergi**: Kucing itu menguap, berputar, lalu tidur. Kamu memoles dengan ujung lengan baju dan tangan kirimu. Ketika ia akhirnya pergi, tangan kirimu sudah hampir seterampil tangan kananmu.
- Berisiko, **Tarik kainnya cepat-cepat**
  - Berhasil: Kamu menarik napas dan menyentakkan kain itu. Kainnya sudah di tanganmu, dan kucing itu masih duduk seperti patung. Ia menatapmu lama, lalu mengedip pelan. Kamu merasa baru saja diakui.
  - Gagal: Kamu menyentakkan kain itu, dan kucingnya ikut meluncur sampai ke dadamu. Kalian saling menatap dari jarak yang terlalu dekat. Kamu yang minta maaf lebih dulu.

#### Alchemy

**Baris yang hilang** (`cerita.work.alchemy.4`)

> Kamu membalik halaman terakhir resep latihan, dan jarimu menyentuh tepi yang bergerigi. Baris penutupnya sobek. Yang tersisa hanya satu kata: aduk. Di depanmu, cairan di kuali kecil sudah mulai mengeras di bagian tepi. Tanganmu memegang sendok, dan tanpa sadar pergelanganmu mulai bergerak ke kiri.

- Aman, **Cari salinan resepnya**: Kamu membongkar tumpukan catatan dan menemukan salinannya terselip di halaman lain. Aduk ke kiri, tulisnya. Kamu merapikan semuanya supaya tidak perlu mencari lagi.
- Berisiko, **Percayai tanganmu**
  - Berhasil: Kamu memejamkan mata dan membiarkan tanganmu bekerja. Cairan itu melunak, lalu menjadi sebening air. Kepalamu lupa baris itu, tetapi tanganmu masih mengingatnya.
  - Gagal: Kamu memejamkan mata dan membiarkan tanganmu bekerja. Saat kamu membukanya, sendok itu berdiri tegak sendiri di tengah bubur kelabu. Kamu melepaskannya pelan-pelan, dan sendok itu tetap berdiri.

**Kuali yang bersenandung** (`cerita.work.alchemy.5`)

> Awalnya kamu mengira ada orang di luar jendela. Kamu menajamkan telinga dan sadar bahwa senandung itu datang dari kuali tua di pojok. Kamu mendekat, lalu telapakmu merasakan getarannya. Api di bawahnya membesar sedikit, dan nadanya naik. Lagu itu seperti berhenti tepat sebelum bagian terbaiknya.

- Aman, **Dengarkan dari jauh**: Kamu duduk dan mencatat nadanya satu per satu. Ternyata setiap nada punya panasnya sendiri. Kuali ini lebih jujur daripada termometermu yang rusak.
- Berisiko, **Besarkan apinya**
  - Berhasil: Kamu membesarkan api, dan nadanya memanjat makin tinggi, lalu tiba-tiba hening. Permukaan airnya diam seperti kaca. Itulah panas yang selama ini kamu cari.
  - Gagal: Kamu membesarkan api, dan kuali itu menjerit seperti penyanyi yang jarinya terjepit. Tetangga menggedor pintu. Kamu memadamkan api dan minta maaf, sekali kepada tetangga, sekali kepada kuali.

#### Builder

**Baling-baling macet** (`cerita.work.builder.4`)

> Kamu mendongak ke puncak menara air. Baling-balingnya diam, padahal angin sekencang ini hampir menerbangkan topimu. Kamu memegang tangga besinya dan merasakan getaran halus dari atas, seperti sesuatu yang ingin bergerak tetapi tertahan. Anak tangganya terus naik sampai menghilang di silau matahari.

- Aman, **Periksa dari bawah**: Kamu mengelilingi menara itu sambil memicingkan mata. Dari sisi barat kelihatan bahwa puncaknya condong sedikit. Kamu mencatatnya, dan sekarang getaran tadi masuk akal.
- Berisiko, **Panjat sampai puncak**
  - Berhasil: Kamu memanjat sampai tanganmu menyentuh baling-baling yang dingin. Kamu memutarnya sekali, dan angin mengambil alih. Di bawahmu seluruh kota terbentang seperti denah yang hidup.
  - Gagal: Kamu memanjat sampai setengah jalan ketika angin akhirnya mendapatkan topimu. Kamu melihatnya terbang melewati atap-atap rumah. Kamu turun dan mengejarnya.

**Rumah pohon** (`cerita.work.builder.5`)

> Tangan kecil menarik ujung bajumu. Kamu menunduk dan melihat serombongan anak menunjuk ke atas pohon besar di ujung jalan. Mereka mau rumah di sana, di dahan yang itu. Kamu mendekat dan menepuk batangnya. Kokoh. Lalu matamu naik ke dahan pilihan mereka, yang bergoyang pelan meski tidak ada angin.

- Aman, **Gambar rancangannya dulu**: Kamu duduk di tanah dan mulai menggambar, dikelilingi kepala-kepala kecil. Mereka menambahkan perosotan, lalu menara, lalu naga. Rancanganmu belum pernah semeriah ini.
- Berisiko, **Panjat dan uji dahannya**
  - Berhasil: Kamu memanjat dan melompat pelan di atas dahan itu. Dahannya bergeming, dan seekor tupai kabur dari ujungnya. Rupanya itu yang bergoyang. Anak-anak bersorak, dan kamu mulai membayangkan letak lantainya.
  - Gagal: Kamu memanjat dan duduk di atas dahan itu. Dahannya melengkung pelan, makin rendah, sampai kakimu menyentuh tanah lagi. Anak-anak bertepuk tangan dan minta giliran.

### 6.2 Cerita pekerjaan graf

**Batu di atas jalan keluar** (`cerita.graf.tambang_logam.2`)

> Kamu hampir sampai di luar ketika setitik karat jatuh ke bahumu. Kamu mendongak. Di atas jalan keluar menggantung bongkahan sebesar tong, terjepit di antara batu lain. Kamu mengangkat lampu, dan di balik karatnya terlihat garis-garis logam yang tebal. Bongkahan itu bergeser sedikit.

- Aman, **Pungut serpihan di bawahnya**: Kamu memunguti serpihan yang sudah jatuh, lalu cepat-cepat menyingkir. Serpihannya kecil, tetapi beratnya terasa menyenangkan di saku.
- Berisiko, **Congkel dari samping**
  - Berhasil: Kamu mencongkel dan melompat mundur. Bongkahan itu menghantam tanah tepat di depan sepatumu dan terbelah. Bagian dalamnya penuh logam yang masih mengilap.
  - Gagal: Kamu mencongkel dan melompat mundur. Bongkahan itu jatuh, menggelinding melewatimu, lalu menghilang ke dalam lubang. Kamu menunggu bunyi jatuhnya. Tidak pernah terdengar.

**Gua yang menjawab** (`cerita.graf.tambang_kristal.2`)

> Kamu bersin, dan gua itu bersin balik. Kamu tertawa kecil, lalu tawa itu kembali kepadamu dari segala arah. Saat gemanya memudar, terdengar denting halus. Kamu mengarahkan lampu ke dinding dan melihat kristal-kristalnya bergetar, beberapa di antaranya hampir lepas dari batu.

- Aman, **Ambil yang sudah longgar**: Kamu mendekat dengan langkah pelan dan menadahkan tangan. Kristal yang longgar jatuh sendiri ke telapakmu, masih bergetar sedikit.
- Berisiko, **Nyanyikan nada tinggi**
  - Berhasil: Kamu menarik napas dan bernyanyi. Nadamu sumbang, tetapi gua itu menyukainya. Kristal berjatuhan di sekelilingmu seperti hujan kecil. Aku tidak akan bertanya lagu apa itu.
  - Gagal: Kamu menarik napas dan bernyanyi sepenuh hati. Gua itu mengulang suaramu, lengkap dengan bagian yang sumbang. Tidak ada kristal yang terkesan.

**Cetakan lama** (`cerita.graf.tempa_presisi.2`)

> Kamu mengembalikan perkakas ke rak, dan sebuah cetakan tua bergeser ke tepi. Kamu menangkapnya tepat waktu. Terasa lebih berat daripada seharusnya. Kamu membaliknya ke arah cahaya dan melihat logam yang sudah mengeras jauh di sudut dalamnya, menunggu entah sejak kapan.

- Aman, **Kikir perlahan**: Kamu mengikir sambil bersenandung. Logam itu luruh sedikit demi sedikit ke telapakmu, dan cetakan tua itu kembali ringan.
- Berisiko, **Hantam dari belakang**
  - Berhasil: Kamu membalik cetakan itu dan menghantamnya sekali. Bunyinya nyaring, lalu logam di dalamnya meluncur keluar dalam keadaan utuh, tepat ke tanganmu.
  - Gagal: Kamu menghantamnya sekali. Cetakan itu berdengung panjang, dan dengungnya menjalar ke tanganmu, bahumu, sampai gigimu. Logam di dalamnya tidak bergerak.

**Gerobak tua** (`cerita.graf.tempa_industri.2`)

> Kamu keluar ke halaman belakang untuk mencari angin. Di antara rumput tinggi, gerobak besi tua bersandar miring. Pemilik lamanya sudah merelakannya untukmu. Kamu menendang rodanya pelan, dan karat berjatuhan seperti daun kering. Di bawahnya, porosnya tampak masih hitam dan padat.

- Aman, **Lepas bagian yang longgar**: Kamu mencabut paku dan pelat yang sudah goyah. Karatnya kamu gosok, dan logam di bawahnya ternyata masih berguna.
- Berisiko, **Bongkar porosnya**
  - Berhasil: Kamu memasang kaki, menggenggam poros itu, lalu menyentaknya. Karatnya menjerit, dan poros itu lepas ke pelukanmu. Di balik karatnya, kamu menemukan logam yang masih bagus sampai ke tengah.
  - Gagal: Kamu memasang kaki dan menyentaknya. Tidak bergerak. Kamu mencoba lagi sampai kakimu tergelincir dan kamu duduk di rumput. Gerobak itu berderit, seperti sedang tertawa.

**Toples yang bernapas** (`cerita.graf.pemurnian_mineral.2`)

> Kamu membuka lemari untuk menyimpan alat, dan sudut matamu menangkap gerakan. Ada dua toples endapan tanpa catatan di rak bawah. Yang kiri diam dan jernih. Yang kanan naik, turun, lalu naik lagi, seperti dada orang yang sedang tidur. Kamu mendekatkan saringan, dan napasnya berhenti.

- Aman, **Saring yang jernih**: Kamu menuangkan toples kiri dengan hati-hati. Airnya lewat, dan mineral murni tertinggal di kertas saring. Di rak, toples yang satu lagi mulai bernapas kembali.
- Berisiko, **Saring yang bernapas**
  - Berhasil: Kamu menuangkannya perlahan. Isinya menghela napas panjang, lalu diam. Mineral murni menumpuk di saringan, hampir setinggi tepinya.
  - Gagal: Kamu menuangkannya perlahan. Isinya merayap melewati tepi saringan, turun dari meja, dan menyelinap ke sela lantai. Kamu memutuskan untuk tidak menceritakan ini.

**Kain yang berat** (`cerita.graf.pemotongan_kristal.2`)

> Kamu melepas kain kerja dan hendak melipatnya, tetapi kain itu terasa lebih berat daripada biasanya. Kamu mengangkatnya ke jendela. Di sepanjang lipatan, serpihan kristal potong berkelip seperti kunang-kunang yang tersangkut jaring. Angin dari luar menggoyangkannya, dan terdengar denting halus.

- Aman, **Petik yang terlihat**: Kamu duduk di dekat jendela dan memetiknya dengan pinset. Lehermu pegal, tetapi serpihan yang bagus kini berbaris di mejamu.
- Berisiko, **Kibaskan kuat-kuat**
  - Berhasil: Kamu mengibaskan kain itu sekali. Serpihannya terbang, berputar di udara, lalu jatuh berderet di meja seolah sudah tahu tempatnya. Hampir tidak ada yang cacat.
  - Gagal: Kamu mengibaskan kain itu sekali. Serpihannya terbang indah melewati meja, melewati jendela, dan turun ke halaman. Burung-burung langsung datang memeriksa.

**Pipa menetes** (`cerita.graf.peracikan_pengikat.2`)

> Tik. Sesuatu jatuh di punggung tanganmu saat kamu merapikan meja. Kamu mencoba mengusapnya, dan jarimu menempel. Kamu mendongak ke pipa tua di langit-langit. Di sambungannya menggantung tetes berikutnya, tebal dan keemasan. Itu pengikat dari racikan lama, dan pipanya terdengar penuh.

- Aman, **Tampung tetesannya**: Kamu menaruh wadah di bawahnya dan mendengarkan iramanya. Tetes demi tetes, wadah itu terisi pengikat yang masih lengket.
- Berisiko, **Buka sambungan pipanya**
  - Berhasil: Kamu memutar sambungannya, dan pengikat keemasan mengalir deras ke wadahmu. Tepat sebelum meluap, alirannya berhenti sendiri. Kamu baru sadar sejak tadi menahan napas.
  - Gagal: Kamu memutar sambungannya dan menutup mata. Yang keluar hanya angin tua dan siulan panjang. Tetes tadi rupanya yang terakhir.

**Dua sisa percobaan** (`cerita.graf.peracikan_ekstraktan.2`)

> Kamu meletakkan dua botol sisa percobaan berdampingan dan menoleh untuk mengambil kain. Terdengar bunyi gelas bersentuhan. Kamu berbalik. Kedua botol itu kini menempel, dan cairan di dalamnya memanjat dinding kaca, saling mendekat. Kamu memisahkannya, dan keduanya bergeser lagi.

- Aman, **Saring masing-masing**: Kamu menyaring keduanya di ujung meja yang berjauhan. Endapannya tertinggal, dan ekstraktan yang lolos masih bisa dipakai.
- Berisiko, **Campurkan keduanya**
  - Berhasil: Kamu menuangkan keduanya ke wadah yang sama. Mereka berpelukan dalam pusaran hijau, lalu tenang. Ekstraktan yang siap pakai berkilau di hadapanmu.
  - Gagal: Kamu menuangkan keduanya ke wadah yang sama. Mereka saling mengenal sebentar, bertengkar, lalu meletup. Kamu berkedip. Di cermin, alismu kini hijau.

**Penanda lama** (`cerita.graf.konstruksi_tambang.2`)

> Pekerjaanmu selesai, dan kamu berjalan ke mulut tambang. Cahaya sore mengenai penanda lama yang sudah tidak dipakai, lalu berkas warna-warni jatuh di dadamu. Kamu mendekat. Kristal potong di rangka kayunya masih utuh. Saat kamu menyentuhnya, kristal itu bergoyang seperti gigi yang hampir tanggal.

- Aman, **Lepas yang longgar**: Kamu menggoyangkan kristal yang longgar, dan kristal itu lepas tanpa melawan. Sisanya kamu biarkan menangkap cahaya sore.
- Berisiko, **Cungkil semuanya sekaligus**
  - Berhasil: Kamu menyelipkan pahat di belakang rangka dan menekannya. Terdengar bunyi panjang, lalu semua kristalnya jatuh ke kainmu tanpa segores pun.
  - Gagal: Kamu menyelipkan pahat di belakang rangka dan menekannya. Kayu tua itu patah lebih dulu, dan kristalnya ikut retak. Warna-warni di dadamu padam.

**Peti yang dipaku** (`cerita.graf.konstruksi_bengkel.2`)

> Kamu mengunci pintu bengkel yang baru selesai, lalu melihat peti kayu di dekat tangga. Namamu tertulis di tutupnya. Kamu mengangkat salah satu ujungnya dan mendengar gemerincing kristal potong di dalam. Tutupnya dipaku rapat dari segala sisi, tetapi di sampingnya ada celah, dan dari sana keluar kilau tipis.

- Aman, **Ambil lewat celah**: Kamu menyelipkan jari ke celah dan menarik kristal dari lapisan teratas. Jerami menggelitik tanganmu, dan sisanya tetap tersimpan di luar jangkauan.
- Berisiko, **Hantam tutupnya**
  - Berhasil: Kamu mengangkat palu dan menghantam sudutnya. Tutup itu melompat terbuka, dan kristal yang berbaring di atas jerami memantulkan matahari ke seluruh dinding.
  - Gagal: Kamu mengangkat palu dan menghantam tutupnya. Peti itu terbuka, begitu juga semua yang ada di dalamnya. Kamu memandangi serbuk berkilau di atas jerami.

## 7. Kemunculan dan urutan cerita

Product Owner memutuskan keduanya pada 2026-12-31 20:51 (OQ-140). Aturannya ada di GAME-232 dan diuji FR-045 sejak [CR-018](../15-change-requests/CR-018-peluang-dan-urutan-cerita.md) disetujui.

- Peluang cerita muncul 10% untuk setiap aksi yang memenuhi syarat GAME-232.
- Setiap pemain memiliki urutan acak sendiri untuk tiap kelompok: lima cerita `work` per profesi dan dua cerita per cabang. Contoh urutan `work` seorang Miner adalah 4, 2, 5, 1, 3.
- Pemain menjalani urutan itu sampai habis, lalu urutannya diacak lagi. Cerita pertama pada urutan baru tidak sama dengan cerita terakhir, selama kelompok itu berisi lebih dari satu cerita.
- Kelompok cabang hanya berisi dua cerita, sehingga keduanya bergantian. Cerita cabang tambahan dapat ditulis kemudian tanpa mengubah aturan.

## 8. Yang belum diputuskan

Batas tingkat di bagian 2 dan kalimatnya masih usulan. Tiga pertanyaan berikut memakai usul Claude sampai Product Owner mengubahnya. Barisnya ada di OS-OQ-001 pada cabang `claude/phase10-perbaikan-ux`.

| ID | Pertanyaan | Bawaan |
|---|---|---|
| OQ-148 | Apakah jumlah bonus terlihat sebelum memilih? | Tidak. Jenisnya terlihat, jumlahnya tampil setelah hasil keluar. |
| OQ-149 | Bagaimana nasib cerita yang sedang terbuka bila ditarik dari katalog? | Naskah dan bonusnya tetap berlaku sampai cerita itu selesai. Penarikan hanya mencegah kemunculan baru. |
| OQ-150 | Apa akibatnya bila cerita dimatikan terpisah (OQ-126)? | Pekerjaan tetap dibayar tanpa undian cerita, dan urutan tidak maju. Cerita yang terbuka berhenti waktunya, lalu dapat dijawab lagi setelah fitur menyala (FR-153). |

Teks Inggris ditulis setelah nada bahasa Indonesia disetujui (OQ-020).
