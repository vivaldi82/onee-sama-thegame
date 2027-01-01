# Rancangan awal empat mekanik setelah rilis pertama

Bahan mentah, bukan aturan permainan. Ditulis Claude pada 2026-12-31 atas permintaan Product Owner (21:10 UTC+9):

> "Ok mekanik press your luck ini jadikan acuan mekanik untuk di implementasikan juga, lalu pick one of three, race your ghost, dan so close kita adapt juga mekaniknya, yang sudah ada di rancangan kita biarkan saja itu sudah bagus, yang kurang cocok juga biarkan saja"

Rujukannya seri kartu "Game Mechanics That Make Games Fun" (@gognaa), kartu 2, 5, 13 dan 16. Mekanik lain dari seri itu tidak diubah.

Waktu pengerjaan adalah tafsir Claude: dirancang sekarang, dibuat setelah rilis pertama, karena lingkup rilis pertama sudah dibekukan di [OS-MVP-001](OS-MVP-001_MVP-Scope-Baseline.md). GDD berubah hanya lewat CR yang disahkan PO. Semua angka di bawah adalah contoh untuk diuji di Phase 7.

## Ringkasan

| Mekanik | Tempatnya di game | Usulan waktu | Dampak ekonomi |
|---|---|---|---|
| Press Your Luck | Lanjutan pilihan berisiko pada cerita | Pembaruan pertama, mulai dari cerita `work` | Rata-rata bonus tidak naik bila syarat di 1.2 dipenuhi |
| Pick One of Three | Quest harian | Pembaruan berikutnya | Total EXP harian tetap. Permintaan barang antarpemain mungkin naik |
| Race Your Ghost | Kemajuan pekan ini di `/profile` dan beranda situs | Bersama Pick One of Three | Tidak ada, karena tidak memberi hadiah |
| So Close | Layar kalah boss | Bersama boss | Tidak ada, peluang menang tetap |

## 1. Press Your Luck: masuk lebih jauh

### 1.1 Alur

1. Cerita muncul dan pilihan pertamanya sama seperti sekarang (GAME-232 sampai GAME-238).
2. Bila pilihan berisiko berhasil, pemain memegang bonusnya dan mendapat dua tombol: **Pulang** atau **Masuk lebih jauh**.
3. **Pulang** mencairkan bonus yang dipegang. Tombol ini selalu ada.
4. **Masuk lebih jauh** diundi. Berhasil berarti bonusnya membesar. Gagal berarti seluruh bonus cerita hilang.
5. Paling banyak ada tiga langkah: pilihan pertama dan dua lanjutan. Setelah langkah ketiga bonus cair sendiri.

Contoh, melanjutkan cerita **Dua lorong** milik Miner:

> Mata air itu memantulkan lampumu ke segala arah. Kamu hendak berbalik, lalu melihat jejak kaki basah di batu. Jejak itu masih baru, dan hanya mengarah ke dalam.
>
> **Pulang**: bonus yang kamu pegang langsung menjadi milikmu.
>
> **Masuk lebih jauh**: bonusnya membesar, dan pilihan ini lebih sering berhasil. Kalau gagal, bonus cerita ini hilang. Upah kerjamu tetap aman.

### 1.2 Hadiah yang tidak menaikkan inflasi

Syaratnya satu: **peluang berhasil × pembesaran bonus tidak boleh lebih dari 1** pada setiap langkah lanjutan. Dengan syarat ini, rata-rata bonus pemain yang selalu lanjut tidak melebihi pemain yang selalu pulang. Pemain memilih antara hasil pasti dan hasil besar yang jarang.

| Langkah | Bonus dipegang | Peluang langkah ini | Kalimat peluang (OS-UX-006) |
|---|---:|---:|---|
| 1, pilihan berisiko biasa | 3 | `PELUANG_TANPA_KIT` atau `PELUANG_DENGAN_KIT` | Mengikuti nilainya |
| 2 | 4 | 3/4 | lebih sering berhasil |
| 3 | 6 | 2/3 | lebih sering berhasil |

Pada contoh ini, nilai harapan setelah langkah pertama tetap 3, baik pemain pulang, lanjut sekali maupun lanjut dua kali. Dari semua pemain yang lolos langkah pertama dan selalu lanjut, separuhnya mencapai puncak. Bonus dibulatkan ke bawah supaya syaratnya tidak terlewati. Bonus awal perlu sedikitnya 3 satuan, karena bonus 1 satuan tetap 1 setelah dibulatkan dan lanjut hanya menambah risiko.

Hasil uji Codex dan tinjauan Claude ([TASK-062](../ai/tasks/TASK-062-simulasi-press-your-luck.md), cabang `claude/task-062-press-your-luck`):

- Langkah lanjutan aman untuk cerita `work` dan pekerjaan graf selama syarat di atas dipenuhi. Tangga yang melanggar (3, 6, 12) menaikkan EXP cerita 57% dan barang cerita 28%, walau sebagian besar pasar tetap lulus uji. Syaratnya perlu diperiksa langsung, bukan lewat kelulusan pasar.
- Tangga 3, 4, 6 dengan peluang 3/4 dan 2/3 lulus di 75 sampai 78 dari 80 pasar per kelompok saat semua pemain selalu lanjut. Penjualan kit, Miner dan Builder berubah paling banyak 0,56%. Uji tambahan ini dijalankan saat tinjauan dan skripnya tidak disimpan.
- Rancangan awal memakai 2, 3, 5 dengan peluang 2/3 dan 3/5. Tangga itu juga lulus, tetapi angka di atas menggantikannya karena separuh pemain yang selalu lanjut dapat mencapai puncak.
- Angka kelulusan pasar perlu diulang. Uji ini memakai rancangan uang TASK-074, yang ditolak PO pada 2027-01-01. Syarat peluang × pembesaran tidak bergantung padanya.

### 1.3 Batas

- Taruhannya hanya bonus cerita. Upah, hasil kerja, uang, barang milik pemain dan energi tidak pernah dipertaruhkan. Karena itu mekanik ini tidak memakai aturan gambling Bab 13.
- Bahan dari kit cair begitu langkah pertama berhasil dan tidak ikut dipertaruhkan. Kit hanya berlaku pada langkah pertama. Pembeli kit tidak kehilangan manfaat yang sudah ia bayar.
- Bonus yang sedang dipegang ditampilkan jumlahnya. Peluang langkah berikutnya tetap berupa kalimat (OQ-135).
- Tidak menjawab sampai tenggat berarti **Pulang**. Tiap langkah memiliki `MASA_KEJADIAN` sendiri. Akun yang dibekukan mengikuti GAME-235: bonus yang dipegang ditahan, lalu cair sekali.
- Satu tombol hanya berlaku untuk langkahnya. Klik ganda, kiriman ulang atau tombol lama tidak mengundi lagi.
- Untuk cerita pekerjaan graf, **Masuk lebih jauh** ditolak sebelum undian bila bonus terbesarnya tidak muat di tas. Ruang itu dicadangkan selama undian, termasuk saat dua cerita terbuka bersamaan.

### 1.4 Cara memulai

Mulai dari cerita `work`, karena bonusnya hanya EXP pemain. Barang dan uang yang beredar tidak bertambah selama pemain mencobanya. Bila disukai, lanjutkan ke cerita pekerjaan graf, yang bonusnya barang.

Teks yang diperlukan: tiap cerita mendapat dua adegan lanjutan, dua hasil gagal dan satu hasil puncak, yaitu lima teks pendek. Untuk 25 cerita `work` jumlahnya 125 teks. Mulai dengan dua cerita per profesi, yaitu 50 teks. Cerita lain tetap selesai dalam satu langkah, sehingga pemain tidak tahu cerita mana yang berlanjut.

## 2. Pick One of Three: pilih quest hari ini

Quest harian sekarang hanya satu jenis, yaitu menyelesaikan `TARGET_HARIAN` pekerjaan graf (GAME-684). Rancangan ini menambah pilihan cara mencapainya.

| Quest | Yang dilakukan | Bisa sendirian |
|---|---|---|
| Kerja tekun | Selesaikan `TARGET_HARIAN` pekerjaan graf, sama seperti sekarang | Ya |
| Dua keahlian | Selesaikan pekerjaan pada kedua cabang profesimu | Ya |
| Bahan mitra | Selesaikan pekerjaan yang memakai bahan atau alat buatan pemain lain | Perlu barang mitra |
| Untuk orang lain | Barang buatanmu dibeli pemain lain, atau kamu memenuhi permintaan di papan | Perlu pemain lain |

- Setiap hari pemain melihat tiga dari empat quest ini. Karena hanya dua yang memerlukan pemain lain, selalu ada sedikitnya satu yang bisa diselesaikan sendirian.
- Pilihan terkunci sampai hari berganti. Pekerjaan yang sudah selesai hari itu ikut dihitung bila cocok.
- Pemain yang tidak memilih otomatis menjalani **Kerja tekun**. Dengan begitu tidak ada pemain yang lebih rugi daripada aturan sekarang.
- Total hadiahnya setara, tetapi pembagiannya berbeda: sebagian lebih banyak EXP profesi, sebagian lebih banyak EXP pemain. Bila satu quest dipilih hampir semua orang, pembagiannya perlu diubah.
- Quest hanya memberi EXP, satu kali sehari, dan cair menurut GAME-705. Jual beli bolak-balik antarakun sendiri tetap perlu dicegah pada **Untuk orang lain** (RSK-015).

Contoh pesan:

> Tiga pekerjaan menunggumu hari ini. Pilih satu, dan selesaikan dengan baik.
>
> **Kerja tekun** · **Dua keahlian** · **Bahan mitra**

## 3. Race Your Ghost: melawan pekan terbaikmu

Pemain membandingkan EXP pemain yang ia peroleh pekan ini dengan pekan terbaiknya sendiri, sampai hari yang sama.

> Sampai Rabu ini kamu mengumpulkan 390 EXP. Pada pekan terbaikmu, sampai Rabu malam jumlahnya 420.
>
> *Sedikit lagi. Dirimu yang kemarin tidak menunggu.*

- EXP pemain dipilih karena semua kegiatan utama memberinya, di profesi mana pun. Tidak ada profesi yang lebih mudah memecahkan rekor.
- Lawannya pekan terbaik dari **empat pekan bermain terakhir**. Rekor sepanjang masa tetap disimpan dan bisa dilihat. Tanpa batas ini, rekor saat liburan bisa mustahil dikejar pada pekan kerja biasa.
- Pekan tanpa bermain tidak dihitung. Pemain baru mulai membandingkan setelah satu pekan penuh.
- Tampil di `/profile` milik sendiri dan beranda situs, hanya untuk pemain itu. Tidak ada DM atau teguran saat tertinggal.
- Saat rekor terlewati, satu kalimat Onee-sama muncul pada hasil aksi itu, paling banyak sekali sepekan.
- Tidak ada uang, barang atau EXP sebagai hadiah. Akun ganda dan jual beli semu tidak mendapat keuntungan.
- Data yang disimpan kecil: tujuh angka per pekan untuk empat pekan, ditambah satu rekor.

## 4. So Close: hampir menang

Menunggu boss. Aturan sekarang mengundi menang atau kalah dari peluang akhir (GAME-945). Layar kalah harus menunjukkan jarak yang benar-benar terjadi. Kartu rujukannya juga memperingatkan supaya kekalahan tipis tidak dipalsukan.

Caranya: undian yang sama dibaca sebagai ketahanan boss.

1. Saat pertarungan dimulai, sistem mengundi ketahanan boss antara 0 dan 100 dengan presisi penuh, lalu menyimpannya.
2. Mutu bekal, jawaban tiga babak dan bonus kalah beruntun membentuk kekuatan pemain, yaitu angka peluang menang yang sudah dirancang.
3. Pemain menang bila kekuatannya sama dengan atau melebihi ketahanan boss. Kekuatan 70 menang dengan peluang 70%, dan kekuatan 54,5 dengan peluang 54,5%. Ketahanan tidak boleh dibulatkan, karena peluang 54,5% akan turun menjadi 54% (temuan TASK-062). Hasil simulasi 40/70/90 tetap berlaku.
4. Saat kalah, panjang bar adalah kekuatan dibagi ketahanan.

> Boss masih berdiri, tetapi hampir tumbang.
>
> `█████████░` Terbaikmu sebelumnya melawan boss ini: `████████░░`
>
> Satu jawaban tepat lagi sudah cukup untuk menang kali ini. Petunjuk babak kedua belum kamu pakai.
>
> **Siapkan bekal lagi**

- Hanya tampilan bar yang dibulatkan, selalu ke bawah, sehingga tidak pernah tampak penuh saat kalah.
- Kalimat "satu jawaban tepat lagi" hanya muncul bila selisihnya memang tidak melebihi nilai satu jawaban. Bila tidak, pesan menyebut hal yang paling membantu, misalnya mutu perlengkapan.
- Ketahanan baru diperlihatkan setelah pertarungan selesai.
- **Siapkan bekal lagi** membuka persiapan. Tombol itu tidak langsung memakai energi atau bekal.
- Dalam party, satu bar berlaku untuk semua anggota. Pesan tidak menunjuk anggota yang salah menjawab.
- Rekor bar disimpan per boss dan per pemain.

Perhitungan untuk contoh di atas:

| Peluang menang | Bar terpendek saat kalah | Rata-rata bar saat kalah | Kalah dengan selisih paling banyak 10 |
|---:|---:|---:|---:|
| 40% | 40% | 61% | 17% |
| 70% | 70% | 83% | 33% |
| 90% | 90% | 94% | 100% |

Persiapan yang lebih baik selalu menghasilkan bar yang lebih panjang terhadap ketahanan yang sama. Ini sejalan dengan arahan PO bahwa persiapan harus jelas membantu.

Mekanik ini tidak dipakai pada cerita. Cerita hanya satu undian tanpa persiapan yang bertahap, sehingga kalimat "hampir berhasil" di sana akan dibuat-buat.

## Yang perlu diselesaikan sebelum menjadi CR

- OPEN QUESTION: Apakah Press Your Luck kelak juga berlaku pada cerita pekerjaan graf?
  Context: bonusnya barang, sehingga menyentuh pasar. Blocking: tidak. Options: hanya `work`, atau keduanya. Impact: bila keliru, bahan dari cerita menekan penjualan pemain. TASK-062 menilai keduanya aman. Saran Claude tetap mulai dari `work`.
- OPEN QUESTION: Bagaimana mencegah akun sendiri menyelesaikan quest **Untuk orang lain**?
  Context: RSK-015. Blocking: ya, sebelum quest itu dibuat. Options: batasi hitungan dari pasangan yang sama, atau hitung hanya barang yang benar-benar dipakai. Impact: EXP harian mudah diperoleh tanpa bermain bersama.

Pembagian kerja: Claude menulis rancangan ini. Codex menguji dampak ekonominya lewat [TASK-062](../ai/tasks/TASK-062-simulasi-press-your-luck.md), selesai 2027-01-01.
