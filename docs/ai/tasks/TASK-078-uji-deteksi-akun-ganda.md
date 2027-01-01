# TASK-078: Uji deteksi akun ganda

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: xhigh (Playbook Phase 7 §I, deteksi sumber tersembunyi)
- Skill: karpathy-guidelines, antislop, antislop-copywriting untuk laporan
- Status: Done

## Fase dan batas
Fase aktif: Phase 7 dalam jendela desain bersama. "Phase 7: Menulis angka ekonomi di kode atau konfigurasi, menjanjikan besaran reward" dilarang sebelum selesai. Ini uji rancangan, bukan kode produk.

## Tujuan
PO mendahulukan deteksi daripada pencegahan (2027-01-01 14:26): sistem membaca pemusatan transaksi antarpemain, misalnya empat akun dummy yang memasok satu akun, lalu Owner menindak pemainnya. Cari aturan deteksi sederhana yang menangkap dummy dan jarang menuduh pemain jujur. Hasilnya menjadi dasar CR.

Pada 14:29 PO menambahkan: "buat sistemnya agar lebih bisa mengenali pola mana yang abusif farming akun ganda, mana yang keluarga atau teman dekat yang hanya bermain bersama, untuk itulah kenapa saya mau seluruh aksi dan transaksi player dicatat". Karena itu pemusatan transaksi hanya menjadi penyaring pertama. Langkah kedua membaca seluruh aksi untuk membedakan keduanya.

## Dokumen input (baca, jangan diringkas ulang)
- `drafts/simulasi-ekonomi/deteksi-awal/README.md` dan `uji.mjs`
- `drafts/simulasi-ekonomi/toko-onee-sama/model.mjs`, `beku.json`
- `docs/15-change-requests/CR-021-titipan-harian-dan-upah-menyesuaikan.md`
- `docs/02-gdd/21-moderation.md` GAME-801 sampai GAME-824, `22-anti-exploit.md`
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md` FR-115
- `drafts/uji-data/skema.sql`: tabel `activity`, `trade`, `offer`, `ledger`, `item_move`, `player_identity`, `player_right` dan `daily_quest`
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md` OQ-030

Catatan pelaksanaan (Claude, 2027-01-01):
- Folder ini salinan tanpa metadata Git. Jangan menjalankan Git dan jangan mengubah HANDOFF meski perintah umum memintanya. Tulis teks entri HANDOFF di Hasil. Claude yang membuat cabang hasil.
- Syarat di brief ini beku. Simpan `beku.json` berisi aturan dan benih sebelum uji akhir, lalu jangan mengubahnya setelah melihat hasil. Bila gagal, laporkan gagal.
- Sediakan `periksa.mjs` yang mengulang uji dan gagal bila hasilnya berbeda.
- Docker Desktop sudah menyala. Untuk SQL, pakai kontainer PostgreSQL 16 baru bernama `onee-078-pg` dengan image yang sudah ada, tanpa volume tetap dan hanya pada 127.0.0.1. Hapus kontainer itu setelah selesai. Jangan menyentuh kontainer, volume atau image lain, dan jangan menjalankan `wsl --shutdown`.
- Jangan memasang dependensi. Jalankan SQL lewat `psql` di dalam kontainer. Setiap perintah selesai dalam beberapa menit.

## Batasan
- Periksa dahulu hitungan awal Claude. Hitungan itu ditulis setelah hasilnya terlihat dan dummy-nya polos.
- Buat salinan model. Jangan mengubah folder asal. Dummy tetap mengikuti aturan permainan, termasuk energi, potongan 5% dan stok.
- Pelaku yang diuji, masing-masing dengan 1, 2, 4 dan 8 akun dummy per akun utama:
  1. polos: satu pembelian mahal per pekan;
  2. harga wajar: hanya membeli barang akun utama dengan harga yang dipasang;
  3. menyamar: 30%, 50% dan 70% belanjanya ke pemain lain;
  4. berantai: dummy membayar dummy lain sebelum uang sampai ke akun utama;
  5. bergantian: tiap dummy hanya memasok satu pekan per bulan;
  6. barang murah: dummy menjual barang bernilai kepada akun utama di bawah harga wajar.
- Pemain jujur yang wajib ada: pasangan atau keluarga yang saling membeli, termasuk yang bergantian memakai satu perangkat dan kakak yang terus membantu adiknya, kelompok teman berisi lima orang yang 50% dan 80% belanjanya kepada satu pembuat, penjual tunggal untuk satu jenis barang, serta server kecil berisi 10 pemain.
- Langkah 1, penyaring: bagian belanja ke satu penjual, arus bersih, jumlah pemasok dan bagian pendapatan penjual dari pemasok itu.
- Langkah 2, pembeda. Nilai tiap petunjuk sendiri dan bersama, lalu buang yang tidak menambah apa pun. Semua data di bawah sudah ada di skema:

  | Petunjuk | Dugaan pada akun pemasok | Dugaan pada keluarga atau teman | Data |
  |---|---|---|---|
  | Kehidupan sendiri | Hampir hanya `work`. Sedikit produksi, titipan, koleksi atau hiasan | Mengejar kemajuan dan belanja untuk dirinya | `activity`, `ledger`, `daily_quest`, `player_right` |
  | Arah bantuan | Nilai hanya menuju satu akun | Bantuan berbalik, atau barangnya dipakai pembeli | `trade`, `item_move` |
  | Harga | Jauh dari penjualan sejenis, selalu menguntungkan akun yang sama | Sekitar harga biasa | `trade` |
  | Jeda pembelian | Penawaran dibeli beberapa detik setelah dipasang, berulang kali | Jedanya beragam | `offer.opened_at`, `trade.at` |
  | Waktu bermain | Aksi bergantian, satu akun mulai sesaat setelah yang lain berhenti | Sesi sering tumpang tindih dan masing-masing punya kebiasaan | `activity.received_at` |
  | Kesamaan antarpemasok | Urutan aksi dan jam hampir sama | Berbeda antarorang | `activity.command`, `received_at` |
  | Umur akun | Beberapa akun mulai bermain berdekatan dan langsung memasok | Beragam, tetapi teman juga dapat mendaftar bersama | `player.created_at` |

  Umur akun tidak boleh menentukan sendiri. Anggap teman mendaftar pada hari yang sama. Keluarga juga dapat bergantian memakai satu perangkat, jadi waktu bergantian pun tidak boleh menentukan sendiri.
- Model lama tidak memiliki jam bermain atau jeda pembelian. Tambahkan keduanya sebagai asumsi tertulis dengan rentang, termasuk pelaku yang meniru teman: bermain serentak, membeli koleksi murah dan menunda pembelian. Hasilnya hanya membuktikan pemisahan pada asumsi itu. Sebutkan batas ini di laporan.
- Keluarkan tiga golongan: kuat dugaan akun ganda, perlu dilihat Owner, dan tampak bermain bersama. Setiap golongan disertai alasan yang dapat dibaca Owner.
- Petunjuk lain hanya dicatat sebagai usulan beserta data yang dibutuhkan. Jangan mengusulkan pengumpulan alamat IP atau data pribadi lain tanpa menandainya sebagai keputusan PO.
- Pilih aturan pada benih latihan, bekukan, lalu uji sekali pada sedikitnya 20 benih baru dengan 50 dan 100 pemain. Syarat yang dibekukan sebelum uji:
  - sedikitnya 90% akun utama dengan dua dummy atau lebih masuk golongan kuat dugaan atau perlu dilihat dalam 28 hari, untuk pelaku 1 dan 2;
  - pemain jujur yang masuk golongan kuat dugaan paling banyak 1% per 28 hari, dihitung terpisah untuk pemain umum, keluarga dan kelompok teman. Laporkan juga berapa yang masuk golongan perlu dilihat.
  Laporkan pelaku lain apa adanya. Bila syarat tidak tercapai, tulis demikian dan tunjukkan pilihan tukar antara tertangkap dan salah tanda.
- Hitung keuntungan akun utama per pekan pada tiap pelaku. Dummy yang lolos tetapi hampir tidak menguntungkan tidak perlu dikejar. Sebutkan batasnya.
- Uraikan selisih saldo 416 dan 269 RC dari TASK-077: bagian dari dummy dan bagian dari kebiasaan bermain.
- Tanda hanya memberi tahu Owner. Jangan merancang ban otomatis. Jangan mengusulkan upah yang turun atau potongan yang naik (PO menolaknya pada 10:35).
- Tulis pernyataan SQL untuk aturan terpilih pada skema di atas dan ukur waktunya dengan data tiruan yang wajar, tanpa menjalankannya pada data lain.
- Jangan mengubah GDD, SRS, OS-ECO, skema atau register.
- Berhenti dan catat keadaan bila kuota Codex mendekati 95%.

## Output yang diharapkan
- `drafts/simulasi-ekonomi/deteksi-akun/HASIL.md`, paling banyak dua halaman: aturan terpilih dalam bahasa biasa, tabel tertangkap dan salah tanda per pelaku, keuntungan pelaku yang lolos, serta bukti yang perlu dilihat Owner untuk tiap kasus.
- `uji.mjs`, `beku.json`, `hasil.json` dan `deteksi.sql` di folder yang sama.

## Kriteria selesai
- [x] Keenam pelaku dan keempat kelompok jujur diuji pada benih baru setelah aturan dibekukan
- [x] Keluarga dan kelompok teman dilaporkan terpisah dari pemain umum
- [x] Manfaat tiap petunjuk pada langkah 2 dilaporkan
- [x] Angka tertangkap dan salah tanda dilaporkan dengan jumlah pembandingnya
- [x] Hasil sama saat diulang
- [x] Data tambahan yang dibutuhkan disebut, atau dinyatakan tidak ada
- [x] Teks entri HANDOFF ditulis di Hasil brief ini. HANDOFF diperbarui Claude

---

## Hasil (diisi pelaksana)

**Kedua syarat terpenuhi dalam [uji sintetis](../../../drafts/simulasi-ekonomi/deteksi-akun/HASIL.md).** Pada 20 benih baru, pola polos dan harga wajar masing-masing mencapai 120/120 dugaan kuat untuk ≥2 dummy. Dari 104.360 pengamatan jujur, tidak ada dugaan kuat dan 51 perlu dilihat Owner. Peniru teman lolos 80/160. OQ-030 tetap terbuka sebelum Gate 6. Tidak ada OPEN QUESTION baru atau keputusan sanksi.

Codex mengubah brief ini dan membuat [folder uji](../../../drafts/simulasi-ekonomi/deteksi-akun/) berisi `HASIL.md`, `model.mjs` (salinan TASK-077), `pasar.mjs`, `nilai.mjs`, `uji.mjs`, `beku.json`, `hasil.json`, `periksa.mjs` dan `deteksi.sql`. Claude menulis brief serta hitungan awal. Tinjauan, cabang hasil dan pembaruan HANDOFF menunggu Claude sesuai catatan pelaksanaan di atas.

### Bukti dan cara mengulang

1. Codex menjalankan hitungan awal Claude dalam memori agar tidak menulis ke folder asal. Untuk 50 dan 100 pemain, hasilnya berturut-turut 100/100 dan 276/276 dengan ≥2 dummy, 0/80 dan 0/23 dengan satu dummy, salah tanda 0/4.515 dan 1/9.020. Hitungan lama hanya memasukkan pembeli, menggolongkan penerima menurut transfer yang berhasil serta memakai beberapa jendela per pasar. Uji baru menghitung seluruh sasaran yang ditentukan sebelum simulasi.
2. Dari folder uji, `node uji.mjs --latih` memakai enam benih. Gabungan tujuh petunjuk memberi tanda kuat pada 24/120 teman. Aturan terpilih memberi 0/120 dan tetap menemukan 72/72 sasaran wajib. Menambah arah bantuan tidak memperbaiki hasil latihan. Codex membekukan [aturan dan benih](../../../drafts/simulasi-ekonomi/deteksi-akun/beku.json) sebelum menjalankan `node uji.mjs --simpan` sekali. SHA-256 berkas beku sebelum dan sesudah uji sama, `D75B71547FECF1F64841DD3B712BA99864DFCC84740ECCAC938F92945DD8D6DB`.
3. `node periksa.mjs` (Node 24.18.0) menguji batas dan mengulang simulasi. Seluruh [hasil](../../../drafts/simulasi-ekonomi/deteksi-akun/hasil.json) identik, termasuk sidik hasil per benih. Neraca uang dan barang, pemilik stok, energi, potongan 5%, proporsi belanja teman dan penjual tunggal lolos pemeriksaan. Lihat `kasus` per ukuran, `detail` per jumlah dummy, `fitur` untuk petunjuk tunggal dan gabungan serta `contoh` untuk bukti per hubungan. Kode golongan 0, 1 dan 2 berarti bermain bersama, tinjauan dan dugaan kuat.
4. PostgreSQL 16.14 memakai image lokal `postgres:16-alpine`, jaringan `none`, alamat dengar 127.0.0.1 dan data di tmpfs. Dalam kontainer kosong khusus uji, `node periksa.mjs --sql | docker exec -i onee-078-pg psql -X -q -v ON_ERROR_STOP=1 -U postgres -d postgres` memakai DDL asli, data tiruan latihan dan tiga pengukuran `CREATE TEMP TABLE AS` setelah `ANALYZE`. Golongan dan jumlah pemasok setiap akun sama dengan JavaScript. Setelah rollback tersisa nol tabel publik. Codex menghentikan kontainer dengan `--rm` dan memeriksa bahwa namanya sudah hilang.

| Akun | Aksi | Transaksi | Waktu tiga eksekusi (ms) |
|---:|---:|---:|---|
| 100 | 18.212 | 3.950 | 28,979 / 23,273 / 32,130 |
| 1.000 | 190.469 | 43.956 | 279,655 / 271,751 / 266,139 |

### Asumsi dan risiko

- Setiap pasar baru berumur 28 hari, tanpa penggantian pemain atau pindah profesi. Minat praktik 25%. Pasar serangan memuat satu sasaran. Pasar sosial terpisah memuat dua kelompok teman, tiga keluarga dan satu penjual tunggal. Pasar 10 pemain memakai perilaku umum. Benih yang sama dipakai lintas pola. Penyebut menghitung pengamatan akun, sehingga hasil tidak mengukur tingkat kesalahan pada populasi nyata.
- Pemasok menggunakan energi untuk produksi awal dan pesanan, lalu `work`. Akun utama menyediakan barang dasar dari energi sendiri dan mendapat giliran menjual kepada pembeli terarah lebih dahulu. Stok, saldo atau batas penawaran dapat menggagalkan transaksi. Contohnya 2.290 dari 2.400 pekan dummy polos menghasilkan transaksi. Barang murah dijual seharga 20% harga dasar dan ditawarkan kembali. Satu dummy tidak dapat membentuk rantai sendiri. Pada 2, 4 dan 8 dummy terdapat 1.401 pembayaran ke perantara.
- Jam sintetis WIB hanya dipakai untuk membaca pola. Sesi biasa mulai pukul 06.00–20.00 dengan variasi ±30 menit, aksi berjarak 90 detik. Keluarga bergantian mulai berselisih delapan menit, seperti dummy biasa. Teman mendaftar pada hari yang sama dan mulai sekitar pukul 18.00 ±10 menit. Peniru mulai dalam ±1 menit dari akun utama. Jeda pembelian biasa 5–7.200 detik, sosial 3–600 detik, terarah 2–12 detik pada peluang 85% dan selebihnya seperti biasa. Peniru menunggu 300–3.600 detik. Jam tersebut tidak memodelkan persaingan pembeli sepanjang hari.
- Sebagai pembanding, bantuan searah berarti arus balik ≤10% dan tanpa pemakaian langsung yang teramati. Giliran berjarak 1–480 detik dan kesamaan urutan aksi energi dengan awal sesi berselisih ≤1 jam masing-masing memerlukan ≥7 hari. Umur berdekatan berarti pendaftaran berselisih ≤24 jam dan pasokan pada tujuh hari pertama. Gabungan tujuh petunjuk menguji ≥2 petunjuk per pemasok, termasuk minimal satu dari kehidupan sendiri, arah, harga atau jeda. Dugaan kuat pada pembanding itu memerlukan ≥2 pemasok dengan masing-masing ≥4 petunjuk. Umur dan jam tunggal hanya diukur sebagai pembanding.
- Tidak perlu data pribadi tambahan. SQL memerlukan riwayat 28 hari yang masih dapat dibaca, penawaran tertutup dan pemetaan kode aksi sukses. Kode 1–5 pada SQL khusus uji. Pemetaan titipan dan belanja CR-021 serta ketersediaan riwayat setelah pemadatan perlu dipastikan pada Phase 6. Waktu SQL tidak termasuk pembongkaran arsip. Tidak ada pengujian data pemain nyata.

### Selisih saldo TASK-077

Pada 80 pasar berpasangan selama 180 hari, Codex menahan perilaku dummy dan mematikan pembelian mahal pada kontrol. Kedua kelompok pembanding memakai profil reguler yang masuk paling lambat hari 60 dan masih aktif. Rata-rata per pasar cocok dengan arsip TASK-077.

| Saldo akhir (RC) | Utama | Reguler | Selisih |
|---|---:|---:|---:|
| Dengan pembelian dummy | 415,93 | 268,87 | +147,07 |
| Tanpa pembelian dummy | 253,48 | 271,42 | −17,94 |
| Pengaruh pembelian dummy | +162,45 | −2,56 | +165,01 |

Selisih dihitung sebelum pembulatan. Akun utama menerima rata-rata 4.529,55 RC bersih dari dummy sejak masuk. Belanja dan perubahan pasar ikut menentukan saldo tersisa. Selisih dasar −17,94 RC mencakup kebiasaan bermain, profesi, waktu masuk dan hasil acak. Uji ini tidak mengisolasi kebiasaan saja. Untuk uji 28 hari, `saldoPekan` mengukur uang tersisa dan `rcPekan` memasukkan kembali belanja pilihan. Pada peniru yang lolos, kedua ukuran itu sebesar 8,52 dan 102,89 RC per pekan (`saldoLolos`, `rcLolos`).

### Teks entri HANDOFF untuk Claude

```md
### 2027-01-01 15:37 — Codex — TASK-078, uji deteksi akun ganda
- Instruksi: brief TASK-078 dari Claude
- Dikerjakan oleh Codex: memeriksa hitungan awal Claude, membekukan aturan dan menguji 20 benih baru. Polos dan harga wajar dengan ≥2 dummy mencapai 240/240 dugaan kuat. Dari 104.360 pengamatan jujur, nol dugaan kuat dan 51 tinjauan. Peniru teman lolos 80/160. Hasil ulang identik. SQL cocok dengan JavaScript pada 100 dan 1.000 akun tiruan.
- Berkas berubah: [laporan dan uji](../../drafts/simulasi-ekonomi/deteksi-akun/HASIL.md), [TASK-078](tasks/TASK-078-uji-deteksi-akun-ganda.md).
- Keputusan / OQ baru: tidak ada. OQ-030 tetap terbuka. Hanya Owner yang menindak setelah memeriksa bukti.
- Berikutnya: Claude meninjau TASK-078 sebelum menyusun CR. TASK-071 tetap ditahan sampai tinjauan selesai.
```

## Tinjauan Claude (2027-01-01)

Uji diterima, **aturan "kuat dugaan" perlu diubah sebelum masuk CR**. `periksa.mjs` dijalankan ulang dan identik. Syarat beku terpenuhi. Waktu SQL dan kecocokannya dengan JavaScript tidak diulang.

Angka nol salah tuduh terlihat lebih baik daripada kenyataannya:

1. **Keluarga tidak mungkin masuk dugaan kuat dalam uji ini.** Dugaan kuat memerlukan dua pemasok, sedangkan setiap keluarga yang diuji hanya dua orang. Nol dari 240 adalah akibat susunan uji, bukan bukti bahwa aturan mengenali keluarga. Keluarga berisi tiga orang atau lebih belum diuji.
2. **Penyebutnya menghitung pembeli, padahal hanya penerima yang dapat ditandai.** Setiap kelompok teman memiliki satu penjual tujuan. Dari 400 pengamatan teman hanya 80 adalah penjual itu. Tujuh belas tinjauan pada kelompok teman, bila semuanya jatuh pada penjual tujuan, berarti sekitar seperlima penjual kelompok.
3. **Teman yang bermain santai dan membeli cepat dituduh kuat.** Claude mengubah kedua asumsi itu pada 20 benih lain: anggota hanya memakai `work`, belanja pribadinya paling banyak empat hari, dan 85% pembelian terjadi 2 sampai 12 detik setelah barang dipasang, misalnya karena mengobrol lewat suara. Harganya tetap wajar. Hasilnya 80 dari 80 penjual kelompok masuk dugaan kuat. Dengan salah satu perubahan saja hasilnya 2 dan 0 dari 400 pengamatan teman.

**Saran perubahan:** dugaan kuat memerlukan dua pemasok yang hampir hanya bekerja **dan** harganya menyimpang. Jeda cepat tetap ditampilkan sebagai bukti, tetapi tidak menaikkan golongan. Metode ini sudah ada di uji Codex dengan nama `dua`.

| Kelompok | Aturan terpilih, kuat + tinjau | Saran, kuat + tinjau |
|---|---:|---:|
| Polos, ≥2 dummy (120) | 120 + 0 | 120 + 0 |
| Harga wajar, ≥2 dummy (120) | 120 + 0 | 0 + 120 |
| Pelaku lain (1.200) | 585 + 510 | 585 + 510 |
| Umum, keluarga, teman | 0 + 10, 0 + 24, 0 + 17 | sama |
| Penjual kelompok teman santai dan cepat (80) | **80 + 0** | 0 + 80 |

Jumlah pelaku yang terlihat Owner sama, dan syarat beku tetap terpenuhi karena menghitung dugaan kuat maupun tinjauan. Ruginya hanya satu: pelaku harga wajar tampil sebagai "perlu dilihat", bukan "kuat dugaan". Keuntungannya sekitar 118 RC per pekan, jauh di bawah pelaku polos (894 RC). Saran ini dibuat setelah hasil terlihat, jadi perlu uji sekali lagi dengan benih baru, keluarga berisi 3 sampai 5 orang dan teman santai.

Hal lain untuk Owner:
- Satu dummy dan rantai dummy selalu berhenti di "perlu dilihat". Penerima akhir rantai hanya memiliki satu pemasok langsung.
- Peniru teman lolos 50% karena cukup membeli koleksi pada lebih dari empat hari. Aturan ini mudah dihindari bila ambangnya diketahui, sehingga ambang sebaiknya tidak ditampilkan kepada pemain.
- Selisih 416 dan 269 RC dari TASK-077 hampir seluruhnya berasal dari dummy, bukan kebiasaan bermain.

### Tinjauan kedua (Claude, 2027-01-01)

Claude mengulang `periksa.mjs` di mesin lain dan hasilnya identik. Saran `dua` diterima dengan satu tambahan: bantuan yang berbalik lebih dari 10% tidak masuk dugaan kuat. Pada hitungan kasar dengan 10 benih lain, keluarga yang saling membeli dengan harga 3 kali lipat dan hampir hanya bekerja dituduh kuat 60/60 oleh `dua`. Dengan tambahan itu hasilnya 0/60, sedangkan jumlah pelaku yang masuk dugaan kuat tidak berubah pada kesembilan pola. Keluarga yang hanya bekerja dan terus memberi uang searah kepada satu orang tetap tidak dapat dibedakan dari akun dummy. [TASK-080](TASK-080-uji-ulang-deteksi-keluarga.md) mengujinya dengan benih baru.
