# TASK-053: Simulasi ulang kegunaan kemah Builder

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Done

## Fase dan batas
Fase aktif: Phase 4. Boss menyusul setelah versi pertama, jadi tugas ini hanya eksplorasi. Angka hanya parameter eksperimen. GDD, SRS, RTM, Loop, register, CR dan dokumen lingkup MVP tidak diubah.

## Tujuan
TASK-051 menunjukkan bahwa kemah tidak laku begitu semua jawaban boss minggu itu tersebar. PO (2026-12-31 15:33 UTC+9): "terkait kemah mungkin perlu didesain ulang kegunaan utamanya agar tetap laku terjual". Cari kegunaan kemah yang tetap dibeli tanpa menjadikannya wajib atau merugikan profesi lain.

## Arah yang disetujui PO
PO menyetujui arah di bawah (15:36): "Ok saya sepakat, coba simulasikan agar kemah ini tidak terasa terlalu OP bonusnya dan tidak melukai penjualan profesi lain". Angkanya belum ada.

Manfaat kemah tidak bergantung pada jawaban:
- menang: ada peluang mendapat hasil tambahan;
- kalah: sebagian bekal yang seharusnya habis terselamatkan.

Kemah tidak wajib, tidak menaikkan peluang menang, dan habis setelah pertarungan. Uji kedua manfaat terpisah lalu bersama. Bila keduanya gagal, usulkan paling banyak satu kegunaan lain dengan alasan.

## Dokumen input
- `drafts/simulasi-ekonomi/boss/` dan TASK-051 Hasil serta Tinjauan Claude. Pakai rumus B1 tanpa kemah pemaaf sebagai dasar.
- `docs/02-gdd/24-boss.md` untuk hadiah, batas mingguan dan bekal
- Bab 04 dan 05 untuk barang langka, ikatan dan keausan
- `docs/15-change-requests/CR-011-perlengkapan-kerja-lima-profesi.md` untuk larangan bahan terikat dipakai membuat barang tambahan Builder

## Pertanyaan yang dijawab
1. Berapa kemah laku saat 0, 1 dan 3 jawaban sudah tersebar, untuk ketiga tingkat persiapan? Pemain membeli hanya bila manfaatnya melebihi harga.
2. Apakah kemah terasa wajib? Bandingkan biaya sampai menang dan hasil per laga dengan dan tanpa kemah. Sebutkan batas selisih yang dipakai dan alasannya.
3. Berapa tambahan bahan langka yang beredar? Bandingkan hasil tambahan berupa bahan langka dengan bahan biasa terikat. Hormati batas hadiah GDD.
4. Berapa penjualan Miner, Blacksmith, Jewelcraft dan Alchemy yang hilang karena bekal terselamatkan? Hitung per profesi dan bandingkan dengan tambahan penjualan bahan kemah.
5. Apakah bekal yang terselamatkan membuat pemain lebih suka kalah, atau datang dengan bekal murah? Pilihan itu tidak boleh menguntungkan.
6. Bagaimana kemah dalam party: satu kemah untuk semua, atau satu per pemain? Hitung penjualan dan manfaat per orang.
7. Apakah Builder untung pada peminat sedikit, sedang dan banyak, termasuk sisa stok?

## Sasaran
- Bonus tidak terlalu kuat, dan pemain tanpa kemah tetap dapat maju dengan wajar.
- Penjualan keempat profesi lain tidak terluka. Tetapkan batas penurunan sebelum penalaan, beserta alasannya.
- Kemah tetap laku saat ketiga jawaban sudah tersebar.
- Coba beberapa ukuran bonus dan ulangi penalaan sampai ketiganya terpenuhi, lalu sarankan satu ukuran. Bila tidak ada yang memenuhi, tulis syarat yang gagal dan ukuran yang paling mendekati.

## Aturan uji
- Peluang dihitung tepat bila mungkin, lalu dicocokkan dengan simulasi acak pada benih tercatat.
- Pisahkan benih penalaan dan validasi. Bekukan paling banyak dua rancangan. Satu validasi.
- Jelaskan jumlah peserta sebagai asumsi, bukan perkiraan penjualan.

## Batasan
- Jangan menjalankan Git, menambah dependensi, mengubah `drafts/simulasi-ekonomi/boss/` atau folder simulasi lain, atau menyentuh `drafts/onee-sama/`, `.worktrees/` dan brief TASK-007 s.d. TASK-020.
- Jangan membagi tugas ini lagi. Hal yang belum ditentukan ditulis sebagai OPEN QUESTION di Hasil, tanpa ID.

## Output yang diharapkan
Di `drafts/simulasi-ekonomi/kemah/`: skrip, parameter, hasil ringkas, satu perintah pemeriksaan, dan `HASIL.md` paling banyak 1,5 halaman untuk PO dengan paling banyak dua keputusan.

## Kriteria selesai
- [x] Ketujuh pertanyaan dijawab dengan angka atau alasan mengapa belum dapat dijawab.
- [x] Hasil dapat diulang dan angka laporan dicocokkan lewat skrip.
- [x] HANDOFF diperbarui.

---

## Hasil

Codex, 2026-12-31. Claude menyusun brief. Codex menjalankan simulasi dan pemeriksaan mandiri. Tinjauan Claude masih menunggu. [Laporan PO](../../../drafts/simulasi-ekonomi/kemah/HASIL.md) · [Parameter](../../../drafts/simulasi-ekonomi/kemah/parameter.json) · [Penalaan dan pembekuan](../../../drafts/simulasi-ekonomi/kemah/beku.json) · [Validasi](../../../drafts/simulasi-ekonomi/kemah/hasil-uji.json).

**Pemeriksaan dari root**, Node.js v24.18.0, tanpa menulis arsip.

```powershell
node drafts/simulasi-ekonomi/kemah/periksa.mjs
```

Lulus. Skrip mengulang hasil pada benih yang sama, memeriksa sidik berkas, menghitung ulang biaya, stok dan laba, serta mencocokkan 43 angka laporan. Pada pemeriksaan pertama, JSON menyimpan −0 sebagai 0 saat party tidak membeli. Pemeriksa kini menyamakan keduanya pada dua kolom itu. Rancangan dan arsip tetap.

### Batas sebelum penalaan

- Batasi tambahan harapan bahan langka pada 5% per kemenangan agar tanpa kemah pemain tetap mendapat sedikitnya 20 dari setiap 21 unit rata-rata pengguna tetap. Batasi manfaat bersih harapan per laga pada 5% biaya bekal agar selisihnya paling banyak setara satu bekal tiap 20 laga. Batas kenaikan biaya 15% menampung satu kemah harga 2 pada bekal sekitar 13,3. Manfaat dan biaya diukur terpisah karena bahan terikat tidak bisa membayar bekal. Ini batas eksperimen, belum mengukur perasaan wajib.
- Setiap profesi harus mempertahankan jumlah penjualan bersih di tiap pasar. Kehilangan kotor rata-rata per pemasok maksimal 3% dari bekal pembeli kemah, bahkan bila bahan kemah menutupnya. Ini membatasi penggantian hingga sekitar satu dari 33 unit dan tidak menyamarkan kehilangan dengan volume pemain lain. Uji menggunakan nilai harapan, sehingga jumlah nyata per pasar bisa berbeda.
- Pada minat sedang, kemah harus laku dan laba gabungan Builder positif pada setiap tingkat bocoran. Saat semua tahu, kedua profil teratas harus mau membeli sejak awal agar permintaan tidak bertumpu pada satu profil. Pilih peluang tambahan hasil terkecil lalu peluang penyelamatan terkecil yang lolos.

### Metode dan penalaan

Pakai B1 tanpa koreksi jawaban. Tiga akurasi untuk babak yang belum bocor adalah ⅓, 80% dan 100%. Semua anggota menjawab, suara seri diundi. Mutu, bonus kalah 5 poin hingga batas peluang 95%, harga lintas, umur alat dan resep proksi mengikuti TASK-051. Anggap tiap peserta Advance sudah memiliki bekal sah dari pemain lain, ruang hadiah cukup, jeda selesai dan satu jatah energi boss tersedia tiap pekan selama lima pekan. Satu laga menghabiskan jatah itu walaupun kalah. GAME-937 membatasi energi, Bab 24 tidak menetapkan batas hadiah boss per pekan. Batas quest mingguan GAME-697 tidak dipindahkan ke boss. Hitungan sampai menang meneruskan seri ke pekan berikutnya pada kondisi tetap.

Sebelum babak pertama pemain mengunci bekal dan memilih kemah. Dengan peluang menang P, manfaat harapan = P × peluang tambahan × nilai bahan + (1 − P) × peluang penyelamatan × harga rata-rata dua bekal. Hanya beli jika manfaat melebihi harga dan kas sesudahnya minimal 70. Pasar memakai harga rata-rata tertimbang bersama dan biaya resep lokal. Nilai pribadi 60 untuk satu bahan langka memakai skenario nilai kemenangan TASK-051 dengan asumsi satu bahan dasar hadiah per kemenangan. Nilai bahan biasa terikat 3 adalah proksi penghematan satu pembelian. Tidak ada uang hadiah. Nilai sisa bekal mengandaikan pemakaian ulang penuh.

Penalaan memakai 8 pasar (17 dan 43), benih 530091 untuk uji acak dan 530092 untuk belanja. Uji manfaat tunggal lalu gabungan pada peluang menang tambahan barang 0/2/4/5/8% dan peluang menyelamatkan bekal 0/10/20/40/100%. Dari 44 kombinasi unik, hanya **4% bahan langka dan 20% penyelamatan** lolos. Saat semua tahu, manfaat menang 4% saja menjual 214 kemah, penyelamatan 20% saja nol, gabungan 376. Manfaat menang saja melewatkan profil baik di awal. Peluang hadiah 5% saja melewati batas manfaat bersih saat rentetan kalah panjang.

Codex membekukan satu rancangan lewat `uji.mjs latih`, lalu menjalankan satu validasi lewat `uji.mjs validasi` pada 40 pasar dari sepuluh benih lain. Benih validasi 9530091 dan 9530092. Tidak ada penalaan ulang. Di setiap tahap, 198 perbandingan lulus. Uji mengundi suara, kemenangan, bonus serta bekal secara langsung, 20.000 lalu 100.000 sampel per kasus. Bandingkan dengan enumerasi suara dan peluang bersyarat, toleransi enam galat baku ditambah 1/N. Untuk biaya, gunakan batas momen kedua geometrik dari peluang awal. Hitung biaya sampai menang secara mundur termasuk ekor geometrik pada batas, lalu periksa melalui penjumlahan peluang bertahan 100 laga. Angka penjualan berasal dari skenario acak berbenih tetap.

### Jawaban validasi

1. **Penjualan solo.** Dari 3.000 akun sintetis, andaikan 600 ikut, 200 per profil. Penjualan menurut urutan minimal, baik, sangat baik pada 0, 1, 3 bocoran adalah (0, 211, 989), (0, 198, 989), (13, 803, 810). Saat semua tahu, 2.014 permintaan terjangkau menghasilkan 1.626 penjualan karena batas produksi per pasar. Pemain minimal membeli setelah beberapa kekalahan. Harga 3 atau nilai bahan 45 menghapus permintaan. Nilai 75 melampaui batas manfaat dan penggantian bekal. Ini bukan prakiraan penjualan.
2. **Pilihan tanpa kemah.** Lihat tabel di bawah. Biaya mencakup bagian alat yang aus, konsumsi setelah penyelamatan dan harga kemah. Kolom pilihan menganggap stok dan kas cukup serta pembelian hanya jika menguntungkan. Kolom hasil membandingkan laga pertama tanpa dan dengan pemakaian, termasuk jika pemain menolak membeli. Lama seri sama. Pada semua keadaan yang membeli, termasuk party per orang, manfaat bersih maksimal 2,43% biaya dan kenaikan biaya maksimal 14,66%.

| Bocoran | Persiapan | Biaya tanpa → pilihan | Bahan langka per laga pertama tanpa → pakai |
|---:|---|---:|---:|
| 0 | Minimal | 29,53 → 29,54 | 0,400 → 0,416 |
| 0 | Baik | 20,26 → 20,97 | 0,700 → 0,728 |
| 0 | Sangat baik | 18,09 → 20,21 | 0,900 → 0,936 |
| 1 | Minimal | 26,22 → 26,23 | 0,467 → 0,485 |
| 1 | Baik | 19,76 → 20,40 | 0,720 → 0,749 |
| 1 | Sangat baik | 18,09 → 20,21 | 0,900 → 0,936 |
| 3 | Minimal | 21,28 → 21,38 | 0,600 → 0,624 |
| 3 | Baik | 18,81 → 21,14 | 0,760 → 0,7904 |
| 3 | Sangat baik | 18,09 → 20,21 | 0,900 → 0,936 |

3. **Hadiah.** Tambahan harapan untuk pembeli pada minat sedang mencapai 42,12, 41,88 dan 54,36 bahan langka untuk 0, 1 dan 3 bocoran. Nol unit dapat diperdagangkan (GAME-773). Pembanding satu bahan biasa terikat pada peluang sama menghasilkan nol pembelian dan nol tambahan. Andaikan bahan itu hanya untuk produksi lintas pemilik, dilarang masuk bekal boss dan semua resep tambahan Builder sesuai batas CR-011. GAME-935 tidak memberi hasil profesi. Kedua variasi memerlukan CR. Tidak ada undian kedua barang berefek GAME-944, upah atau EXP.
4. **Penjualan langsung.** Urutan kolom `lost` dan `added` di arsip adalah Miner, Jewelcraft, Alchemy, Blacksmith. Miner dan Blacksmith masing-masing kehilangan 0 dan mendapat 0. Perlengkapan serta struktur tetap aus sekalipun kalah (GAME-163/181/934/936). Jewelcraft dan Alchemy masing-masing kehilangan 14,70 / 13,99 / 26,71 unit lintas dan menjual 118 / 118 / 137 unit dasar tambahan. Saat semua tahu, kenaikan bersih masing-masing 110,29 unit. Penggantian kotor maksimum 2,60% per pemasok pada keadaan pembelian yang diuji. Tidak ada penurunan bersih yang diharapkan pada 360 pasangan pasar dan skenario. Penjual bahan dasar bisa berbeda dari penjual bekal. Jika Builder memakai stok lama, tambahan penjualan bahan bisa nol. Omzet, pergeseran produksi, penggantian kit dan reaksi harga belum terjamin.
5. **Sengaja kalah dan bekal murah.** Saat pasti kalah, penyelamatan hanya bernilai 0,88 untuk harga 2. Saat menang, bonus bernilai 2,40. Saat semua tahu, biaya ekonomi sampai menang setelah mengurangi nilai bonus tambahan sebesar 18,74 jika langsung bersiap baik, minimal 20,38 bila mulai dengan bekal murah dan 30,93 bila memaksakan kalah dahulu. Uji 1–13 laga murah lalu beralih. Uji terpisah `adaptive` mengizinkan ganti mutu setiap laga dengan akurasi membaca yang sama. Sengaja kalah tidak pernah optimal. Bekal termurah baru optimal setelah 7/7/6 kekalahan pada 0/1/3 bocoran, sama dengan tanpa kemah. Larangan mutlak agar bekal murah tidak pernah lebih hemat **belum terpenuhi** akibat batas B1. Kemah tidak mempercepat titik itu. Nilai hadiah lintas pekan dianggap tetap.
6. **Party.** Simulasi menganggap party seragam, persediaan cukup, satu penyumbang sukarela yang menilai manfaat sendiri atau seluruh anggota setuju membawa masing-masing satu. Tanpa kesepakatan, laga berjalan biasa. Satu undian tambahan bersama memberi bagian sama (GAME-950). Pada laga awal profil baik saat semua tahu, party 2/3/4/5 menjual 1/1/1/1 kemah bersama dengan manfaat bersih rata-rata 1,05/1,40/1,58/1,70 per orang, melebihi batas 5%. Jika tiap orang membawa satu, penjualan 2/3/4/5 dan manfaat bersih 0,05/0,06/0,08/0,10. Tanpa bocoran, pasangan baik tidak membeli. Perbandingan ini mengisolasi pengaruh kemah. Besaran hadiah dasar party menurut GAME-947/948 dan tekanan sosial belum diuji dengan pemain.
7. **Builder.** Minat 5/20/50% dibulatkan per pasar, menghasilkan 160/600/1.500 peserta. Satu Pemotongan kristal dan satu pengikat dasar menghasilkan 12 kemah. Produksi per pasar terbatas pada satu resep per Builder dan 5% volume bahan yang lebih sedikit, dibulatkan ke bawah. Laba mengurangi potongan 1 per kemah terjual, biaya kedua bahan dan nilai energi 2 per resep, termasuk seluruh biaya sisa stok tanpa nilai jual akhir. Kolom `lots` memuat penjualan, jumlah resep, biaya per resep, laba dan kehilangan harapan per pemasok. Pada minat rendah bahkan saat laba total positif, 13 pasar merugi jika semua tahu.

| Peserta | Laku pada 0 / 1 / 3 bocoran | Sisa stok | Laba gabungan |
|---:|---:|---:|---:|
| 160 | 325 / 321 / 531 | 179 / 171 / 177 | −23,41 / −19,29 / +42,82 |
| 600 | 1.200 / 1.187 / 1.626 | 216 / 229 / 18 | +223,47 / +210,47 / +493,57 |
| 1.500 | 1.644 / 1.644 / 1.644 | 0 / 0 / 0 | +511,57 / +511,57 / +511,57 |

### Hal yang belum ditentukan

OPEN QUESTION: Apakah kemah boleh mengubah konsumsi dan jumlah bahan langka, termasuk di party, dan apakah perlu batas hadiah tambahan per pekan?
Context : GAME-154 tidak mengizinkan efek hemat barang quest pada boss. Kemah perlu aturan tersendiri dalam GAME-157/344, 934–935 dan 950. GAME-937 hanya merujuk jatah energi.
Blocking: Tidak untuk versi pertama. Perlu sebelum CR boss dan kemah.
Options : Pertahankan aturan sekarang atau uji perubahan terbatas di laporan PO dengan pemeriksaan kapasitas sebelum laga.
Impact  : Hadiah tidak setara, konsumsi ganda atau sumber bahan berlebih bila aturan tidak jelas.

OPEN QUESTION: Berapa nilai pribadi hadiah, biaya resep dan permintaan nyata pada pasar Advance?
Context : Selisih manfaat profil baik saat semua tahu hanya 0,034 pada laga pertama. Pemain dapat memilih bekal termurah setelah kalah beruntun.
Blocking: Tidak untuk Phase 4. Perlu sebelum penetapan angka.
Options : Uji pesanan riil, perpindahan permintaan per pemasok, pilihan mutu setelah kalah dan nilai hadiah antarpekan.
Impact  : Penjualan bisa hilang, stok merugi atau pemain merasa perlu membeli kemah.

## Tinjauan Claude (2026-12-31)

Diterima sebagai eksplorasi.

- `periksa.mjs` dijalankan ulang dan lulus. Manfaat dua profil dihitung tangan: 2,25 pada peluang menang 90% dan 2,04 pada 76%, dengan harga 2. Cocok dengan laporan.
- Kedua syarat PO terpenuhi pada rancangan 4% dan 20%, menurut batas yang ditetapkan sebelum penalaan. Rasa "wajib" tetap perlu dinilai pemain.
- Hasilnya rapuh. Dari 44 kombinasi hanya satu yang lolos, dan untung pembeli hanya sekitar 0,03 sampai 0,25 per kemah. Permintaan hilang pada harga 3 atau bila bahan langka dinilai 45. Karena itu 4% dan 20% menjadi titik awal pengujian berikutnya, bukan angka usulan untuk CR.
- Bekal murah menjadi lebih hemat setelah 6 sampai 7 kekalahan berasal dari bonus kalah beruntun B1, bukan dari kemah. Catat sebagai bahan rancangan boss.
