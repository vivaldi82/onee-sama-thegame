# TASK-059: Memeriksa rumus dan data dashboard Owner

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Done

## Fase dan batas
Fase aktif: Phase 5. Rancangan dashboard adalah eksplorasi Phase 10. Jangan menetapkan angka ekonomi, tabel basis data atau nama permission. Jangan menulis kode produk.

## Tujuan
Pastikan setiap angka pada dashboard Owner dapat dihitung dari data yang direncanakan, rumusnya sesuai SRS dan GDD, dan artinya tidak menyesatkan PO. Claude merancangnya, sehingga pemeriksaan dilakukan model lain (RULEBOOK §8).

## Dokumen input (baca, jangan diringkas ulang)
Jalankan setelah TASK-057 dan TASK-058. Bekerja dari cabang `claude/phase10-dashboard-owner`, lalu kirim hasil ke cabang `claude/task-059-periksa-dashboard`.
- `docs/09-ux/OS-UX-005_Owner-Dashboard.md`, seluruhnya
- `drafts/dashboard-owner/ringkasan.dc.html`: angka contoh dan kalimatnya. Klik kartu, tombol Lihat dan tab Ekonomi untuk melihat semua kalimat, karena penjelasannya tertutup sampai diklik. Berkas ini bukan kode produk
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md`: FR-020, FR-021, FR-059, FR-085, FR-143, FR-149 dan SEC-005
- `docs/02-gdd/OS-GDD-003_Source-Sink-Inventory.md`, Bab 02 dan aturan yang dirujuk
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md`: OQ-019, OQ-022, OQ-040, OQ-082, OQ-109, OQ-117, OQ-122 dan OQ-123
- Dari cabang `claude/phase5-arsitektur`, baca lewat `git show`: `docs/04-architecture/OS-ARC-001_Architecture-Document.md` §12 dan `docs/15-change-requests/CR-016-aplikasi-owner-terpisah.md`

Catatan pelaksanaan: folder ini salinan cabang tanpa metadata Git. OS-ARC-001 dan CR-016 dari cabang Phase 5 sudah diletakkan di path aslinya. Jangan menjalankan Git. Jangan mengubah HANDOFF meski perintah umum memintanya.

## Batasan
- Jangan mengubah OS-UX-005, sketsa, HANDOFF atau register. Tulis usulan di Hasil.
- Jangan menambah angka baru. Hal yang tidak ada di dokumen ditulis sebagai OPEN QUESTION.
- Jangan melakukan push ke `main`.

## Output yang diharapkan
Bagian Hasil pada berkas ini, berisi:
1. Tabel untuk setiap angka di OS-UX-005 §2 dan §3: rumus benar atau salah, data yang diperlukan, tersedia atau tidak di rancangan OS-ARC-001 §12, dan perbaikan.
2. Skrip Node.js tanpa dependensi di `drafts/dashboard-owner/periksa.mjs` dengan ledger tiruan kecil. Skrip menghitung semua angka, membuktikan persamaan uang di §2, serta menguji pindah profesi, akun beku, uang tersisih, koreksi, pembanding nol, profesi tanpa pemain dan batas pukul 00.00 WIB.
3. Perbandingan dua cara periode: berhenti pada jam yang sama, dan 7 hari penuh terhadap hari yang belum selesai. Laporkan selisihnya pada data tetap.
4. Perbandingan dua rumus barang laku saat stok lama ikut terjual, beserta rumus yang disarankan.
5. Kalimat arti, dampak atau saran pada sketsa yang salah atau menuduh penyebab. Cocokkan juga jumlah pada angka contoh.
6. Teks entri HANDOFF.

## Kriteria selesai
- [x] Setiap baris §2 dan §3 diperiksa dan jumlahnya disebut
- [x] Skrip dijalankan dan keluarannya dicatat
- [x] Setiap temuan menunjuk baris dokumen dan sumber pembanding
- [x] Data yang belum tersedia disebut agar rancangan Phase 5 atau 6 dapat disesuaikan

---

## Hasil (diisi pelaksana)
Codex memeriksa **15 baris** OS-UX-005 versi 0.6, yakni 6 di §2, 6 turunan dan 3 usulan di §3. Keenam indikator dasar dapat dihitung jika pendapatan dibatasi sesuai FR-143. Dua hal perlu dibenahi sebelum menetapkan perbandingan. Rancangan belum menjamin riwayat unit produksi dan saldo akun aktif pada jam pembanding. Angka contoh saat ini cocok dengan rincian arus, tetapi persentase perubahan belum dapat direproduksi dari grafik saja.

Berkas yang berubah hanya brief ini dan [periksa.mjs](../../../drafts/dashboard-owner/periksa.mjs). Claude membuat sketsa dan draf. Codex menguji rumus dan memeriksa teks. CR-016 baris 9–19 dan 39–41 masih Proposed dan hanya memindahkan fungsi Owner. Tambahan UX 70–93 menunggu CR Major tersendiri. Tidak ada keputusan batas, perubahan register atau kode produk.

### Pemeriksaan rumus dan ketersediaan data

Nomor setelah singkatan menunjuk baris pada salinan ini. UX = [OS-UX-005](../../09-ux/OS-UX-005_Owner-Dashboard.md), H = [sketsa](../../../drafts/dashboard-owner/ringkasan.dc.html), ARC = [OS-ARC-001](../../04-architecture/OS-ARC-001_Architecture-Document.md), S = [OS-SRS-001](../../03-requirements/OS-SRS-001_Software-Requirements-Specification.md), I = [OS-GDD-003](../../02-gdd/OS-GDD-003_Source-Sink-Inventory.md), G = [pengecualian GDD](../../02-gdd/OS-GDD-001_Game-Design-Document.md), O = [OS-OQ-001](../../00-project/OS-OQ-001_Open-Questions-Register.md), V = [OS-MVP-001](../../01-product/OS-MVP-001_MVP-Scope-Baseline.md). “Ada” berarti direncanakan di ARC §12. Belum ada basis data produk untuk diuji.

| UX §2 | Putusan dan pembanding | Data di ARC §12 | Perbaikan yang disarankan |
|---|---|---|---|
| 53 Uang beredar | Benar bila setiap satuan masuk sekali. FR-020 S 387–396, FR-143 S 2144, GAME-064 Bab 02:33, V 305 | Ada, saldo kini dan penutupan harian, ARC 287–288. Irisan beku dan sisihan belum dijelaskan. | Jumlahkan saldo milik semua akun. Pisahkan bagian yang disisihkan dari bagian bebas dan beku yang tersisa. Abaikan hadiah belum terbit. Ambil M awal sebelum aksi pertama. Rumah dan lelang belum berlaku. |
| 54 Masuk per hari | Benar untuk empat sumber, I 26–29, GAME-056/058 Bab 02:19,65, FR-021 S 409 | Ada, waktu dan jenis ledger, ARC 286–287,294. | Hitung upah sukses, langkah pemula, bagian uang hadiah tujuh hari dan hadiah uang permintaan Onee-sama saat cair. Anggaran saat dipasang belum menambah M (GAME-555/557 Bab 14:53,67). |
| 55 Keluar per hari | Benar untuk rilis pertama, I 20,30–38, G 72–80, V 88–89, FR-021 S 406–412 | Ada, jenis dan jumlah, ARC 294. Rincian potongan mengikuti ARC 168–177. | Hitung hanya potongan aktual pasar dan permintaan pemain saat selesai, pindah berbayar, kosmetik dan barang umum Toko. Pisahkan dua jenis belanja Toko. Tarif bisa nol. Pengembalian sisihan dan pokok transfer tidak keluar. |
| 56 Aktif per profesi | Benar, FR-143 S 2138,2145–2153, OQ-117/122 O 142,147 | Ada, akun, profesi saat bekerja, hari dan penanda bekerja, ARC 289–290,295. Hari ini juga perlu riwayat kerja. | Hitung akun unik lintas hari dan server per profesi. Untuk kartu global ambil gabungan akun. Jangan hitung percobaan ditolak. Sasaran OQ-019 per server (O 44, V 396) tidak menilai kartu global. |
| 57 Pendapatan rata-rata | Salah jika semua kredit ikut. FR-143 S 2138,2145,2151–2153, O 142,147 hanya menerima dua asal. | Ada, ARC 295,298,309. Perlu asal kredit, akun, profesi saat menerima dan pasangan akun-profesi yang bekerja dalam jendela. | Jumlahkan uang yang benar-benar diterima dari pemain lain setelah potongan serta hadiah uang permintaan Onee-sama. Bagi dengan akun aktif profesi itu, termasuk yang menerima nol. Jangan kurangi belanja atau masukkan upah, hadiah pemula, tujuh hari dan koreksi. Tanpa akun aktif, tampilkan “belum ada data”. |
| 58 Harga rata-rata | Benar, FR-143 S 2155–2158, OQ-123 O 148. | Ada untuk rata-rata, ARC 290,296,309. Jumlah pembelian per kelompok belum ada di ringkasan harga. | Bagi total harga paket sebelum potongan dengan total unit dari seluruh pembelian penawaran termasuk praktik. Pisahkan jenis, tahap, tingkat dan mutu yang berlaku. Abaikan permintaan, penawaran terbuka, Toko, lelang dan jual langsung. Tanpa unit, rata-rata tidak tersedia. |

**Dua batas yang berbeda tujuan.** UX 57 mengaitkan pendapatan per akun dengan `TOLERANSI_PENDAPATAN` per energi (GAME-231 Bab 06:29, G 73, OQ-082 O 107). Lepaskan kaitan tersebut. UX 102 memakai `JUMLAH_ACUAN` dari FR-085 (S 1352–1356, GAME-554 Bab 14:51). Acuan itu membatasi hadiah saat pemasangan berdasarkan penjualan terakhir. FR-143 meminta seluruh pembelian dalam periode. Tampilkan rata-rata yang tersedia. Jika kelak ada syarat sampel untuk menilai perubahan, hitung transaksi pada kedua periode, terpisah dari jumlah unit. Jangan memakai harga pengganti FR-085 di panel.

**Pemeriksaan uang dan statistik di luar tabel.** UX 60–64 benar bila koreksi berupa jumlah bertanda dari entri kompensasi uang yang disetujui (I 40, S 2179–2181, GAME-811 Bab 21:55). Bandingkan perubahan saldo yang dibaca terpisah dengan arus pada titik waktu yang sama. Jangan menghitung M akhir dari arus yang sedang diuji. Bila selisih ada, dahulukan “Catatan uang tidak cocok”, termasuk sebelum batas tersedia. ARC 310 hanya menyebut pemeriksaan ringkasan terhadap ledger. UX 66 tepat memisahkan FR-149 dan SEC-005 (S 2217–2224,2422–2430, OQ-109 O 134). Hitungan per akun dan per perintah sepanjang waktu mencakup baca dan penolakan lintas server. Itu tidak membuktikan pemain bekerja.

| UX §3 | Putusan dan pembanding | Data di ARC §12 | Perbaikan yang disarankan |
|---|---|---|---|
| 76 Perubahan mingguan | Benar jika pembanding tersedia dan tidak nol, UX 49,83,101, FR-059 S 976–980. | Sebagian, ARC 286–290. Ada riwayat untuk bagian hari lama, tetapi nilai historis per akun belum dijamin. | Bandingkan jendela yang bergeser tujuh hari sampai jam yang sama. Untuk nol tulis “belum ada pembanding”. Bila riwayat kurang, ikuti UX 42. Nyatakan satuan perubahan jumlah orang di H 149. |
| 77 Pertumbuhan M | Benar jika M awal positif, UX 53,60–64 dan S 2144. | Ada untuk kini lewat ARC 288. M pada jam pembanding perlu penutupan sebelumnya dan arus parsial termasuk koreksi, ARC 290,294. | Tampilkan perubahan nominal bila M awal nol. Bedakan pertumbuhan sejak awal jendela dari perbandingan dua saldo pada jam sama. Batas H 128 menilai pertumbuhan. |
| 78 Keluar dibanding masuk | Benar jika masuk positif, S 2144, I 26–40. | Ada, ARC 294,309. | Bagi total keluar dengan total masuk. Jangan merata-ratakan rasio harian. Jika masuk nol tampilkan kedua nominal dan “rasio tidak tersedia”. |
| 79 Rincian | Benar dengan pemisahan golongan I 26–40, G 72–80. | Ada, ARC 294 dan klasifikasi 168–177. | Kelompokkan menurut jenis. Beri label tersendiri untuk transfer bersih dan koreksi. Cegah debit dan kredit dihitung dua kali. Nyatakan bila biaya pasar mencakup permintaan. |
| 80 Penanda | Benar untuk urutan waktu, tanpa bukti sebab, UX 33. | Ada, audit berwaktu dan jenis perubahan, ARC 265,312. | Tandai kejadian yang berlaku, pisahkan pemasangan quest dari pencairan. SEC-005 S 2422–2429 juga mencatat percobaan yang gagal. |
| 81 Batas dan teks | Belum dapat dinilai secara numerik, UX 33–43,95,101–106, I 43. | Sebagian, ARC 313 menunggu Phase 7. Nilai batas, kecukupan sampel dan teks katalog belum tersedia. | Saat batas belum ada cukup laporkan arah. Tunda penilaian bila data kurang. Jangan memberi skor jarak dibagi lebar pada batas sepihak atau lebar nol tanpa aturan. |
| 91 Barang laku | Rumus utama benar jika menghitung unit unik produksi periode itu. Alternatif salah untuk persentase produksi yang laku. GAME-082–084 Bab 03:13–17, GAME-121–123/155 Bab 04:11–21, I 66–68. | Sebagian, ARC 306 mengusulkan hari produksi dan jumlah per profesi. Belum ada jaminan asal unit setelah pecah, gabung, berpindah dan dijual ulang. | Pertahankan jumlah per waktu produksi, profesi pembuat dan riwayat penyerahan pertama. Abaikan barang sistem. Untuk jam pembanding perlu waktu produksi dan transaksi. Tanpa produksi, tampilkan “belum ada data”. |
| 92 Uang kelompok teratas | Benar untuk konsentrasi saldo akun aktif, OQ-040 O 65 dan UX 104. | Sebagian, ARC 289,307. Satu angka saat tengah malam tidak memberikan saldo dan keanggotaan pada jam yang sama pekan lalu. | Bentuk ulang himpunan aktif setiap periode. Urutkan saldo lengkap, ambil pembulatan ke atas dari 10% jumlah akun. Bagi total kelompok dengan saldo seluruh akun aktif. Bila kosong atau total nol, jangan tampilkan persentase. |
| 93 Perputaran | Belum diputuskan. OQ-022 O 47 dan V 398 masih terbuka pada salinan ini, UX 87,93 menundanya. | Sebagian, ARC 300 mengasumsikan nilai selama tujuh hari. ARC 168–177 membagi nilai bersih dan biaya. Ringkasan ARC 294 belum menjamin hitungan unik lintas jenis maupun pemisahan resource. | Labeli rumus ARC sebagai skenario. Pertahankan nomor transaksi, kanal, jenis barang, pihak, nilai bersih dan potongan untuk membedakan jumlah dari nilai. Jangan menyimpulkan sasaran produk tercapai. |

### Hasil uji yang dapat diulang

Jalankan `node drafts/dashboard-owner/periksa.mjs` dari root. Node.js v24.18.0 mengembalikan kode 0. Pemeriksaan sintaks lulus. Hasil pada TZ=UTC dan TZ=Asia/Jayapura identik. Modul bawaan Node membaca dua deret angka di H 110–111 tanpa menjalankan HTML. Transaksi uji terpisah dari sketsa. Pada percobaan awal saldo pembeli tiruan tidak cukup. Setelah memperbaiki saldo awal data uji, pemeriksaan saldo nonnegatif tetap aktif dan lulus.

| Bukti di periksa.mjs | Keluaran dan pemeriksaan |
|---|---|
| 18–103,130–168, UX 53–55,60–64 | 25–31 Desember sampai 16.40 WIB. M awal 2.477, akhir 2.657 = bebas 2.285 + beku di luar sisihan 301 + tersisih 71. Akun beku memiliki 372 termasuk 71 itu. **2.657 − 2.477 = 280 − 110 + (12 − 2) = 180**. Tanpa koreksi, uji mendeteksi ketidakcocokan. Pertumbuhan 7,27%, keluar/masuk 39,29%. |
| 89–103,130–168, I 26–40 | Masuk dari upah 180, pemula 38, tujuh hari 12 dan Onee-sama 50. Keluar melalui pasar 8, permintaan 2, pindah 24, kosmetik 38 dan Toko 38. Pasangan masuk/keluar harian berurutan 50/2, 90/2, 0/14, 50/0, 0/16, 0/38, 90/38. Koreksi bersih +10 pada tanggal 30. Persamaan cocok tiap hari. Lima pelunasan antarpemain memindahkan 240 bersih. Skenario ARC 300 menghasilkan 240 ÷ (240 + 280 + 110) = 38,10%. |
| 130–185, S 2145–2153 | Tiga akun unik, empat pasangan aktif. Akun a bekerja di dua server sebagai Miner lalu Builder. Rata-rata Miner 142 dan Builder 50. Akun e bekerja sebagai Blacksmith, lalu menerima uang sebagai Builder tanpa bekerja di sana. Penerimaan itu dikecualikan. Blacksmith dan Jewelcraft masing-masing nol. Alchemy tanpa pekerja meski ada penerimaan. Setelah jendela digeser, Jewelcraft keluar. |
| 104–119,156–185, S 2157–2158 | Logam (64 + 38) ÷ (2 + 1) = 34 termasuk pembelian praktik. Tempa 64 dan ekstraktan 38 terpisah. Uji mengubah setiap ciri satu per satu dan menolak jalur lain. Kelompok teratas memegang 1.070 dari 1.957 atau 54,68%. Uji juga mencakup pembulatan ke atas, saldo nol, pembanding nol dan arus kosong. |
| 52–64,130–185, ARC 312–313 | Audit uji memuat pemasangan quest, maintenance, fitur dan pengaturan pada 27–30 Desember. Tidak ada penilaian sehat. Rasio yang dihitung pada sampel kecil hanya untuk menguji aritmetika. |

**Periode.** Skrip 130–191 memakai waktu penerimaan WIB untuk kejadian yang berhasil (FR-059 S 979,2146,2511 dan GAME-381 Bab 10:27). Aksi yang diterima sesaat sebelum 25 Desember dan selesai sesudahnya tetap di periode lama. Pekerjaan dan pembelian tepat 00.00 masuk. Batas akhir mencakup 31 Desember 16.40 tepat. Aksi sesudahnya dikecualikan. Kolom terakhir mengurangi perubahan pembanding penuh dari perubahan jam sama sebelum pembulatan.

| Data tetap | 25–31 s.d. 16.40 | 18–24 s.d. 16.40 dan perubahan | 18–24 penuh dan perubahan | Selisih (poin persentase) |
|---|---:|---:|---:|---:|
| Masuk | 280 | 180 (+55,56%) | 270 (+3,70%) | +51,85 |
| Keluar | 110 | 38 (+189,47%) | 78 (+41,03%) | +148,45 |
| Akun aktif | 3 | 1 (+200%) | 2 (+50%) | +150 |
| Bagian saldo teratas | 54,68% | 100% (−45,32%) | 54,83% (−0,27%) | −45,05 |

Gunakan jam sama untuk perbandingan berjalan. Klaim “selalu tampak turun” di UX 83 gugur pada kedua contoh arus. Pembanding penuh dapat mengecilkan kenaikan atau membalik arahnya. UX 101 perlu membedakan umur riwayat minimal dari panjang bagian hari terakhir. Untuk Phase 5–6, ARC 287–290,307,310 perlu menjamin satu waktu hitung bagi saldo, ledger, audit dan riwayat. Hitung ulang hari terkait bila aksi lama baru selesai. Rekonstruksi saldo tiap akun pada jam pembanding dari riwayat bertanda waktu dan saldo awal yang sesuai. Nilai penutupan harian saja tidak cukup.

**Barang laku.** Pada skrip 120–129,166–185, Miner membuat dua unit. Satu unit baru memenuhi permintaan, tiga unit lama dibeli. Bagian produksi baru yang laku = 1/2 = **50%**. Volume yang berpindah dibagi produksi = 4/2 = **200%**. Gunakan 50% untuk UX 91 dan hitung setiap unit baru sekali, termasuk bila dijual ulang. Blacksmith dan Builder masing-masing 1/1, Jewelcraft 0/1. Alchemy menjual stok lama tanpa produksi sehingga kedua pembagian tidak terdefinisi. Unit yang dibuat menjelang akhir periode punya lebih sedikit waktu untuk laku. Rasio ini saja tidak mengukur persediaan tersisa (I 49–60,80).

### Angka dan kalimat sketsa

H 6 merujuk `support.js` yang tidak disertakan. Di Chromium lokal tanpa jaringan, Codex menghubungkan templat ke `Component.renderVals()` dan `setState` dalam memori, tanpa mengubah berkas. Dalam keempat keadaan H 40, klik mencakup 16 kartu, 9 tombol Lihat yang muncul, 25 bagian Cara menghitung dan 16 pembukaan tab Ekonomi (H 54–58,74,87–97,103–164). Pemeriksaan ini mencakup isi dan perpindahan keadaan. Perilaku asli pustaka yang hilang belum teruji.

| Baris sketsa | Hasil hitung dan usulan |
|---|---|
| H 110–123,128–130,162 dibanding UX 49–64,76–83 dan skrip 193–215 | 25–31 Desember menghasilkan 21.160 masuk dan 12.280 keluar. Rincian masing-masing cocok. Koreksi 0 memberi +8.880, dari 119.520 ke 128.400 (+7,43%). Rasio 58,03%. Untuk 18–24 penuh didapat 19.050 dan 14.830, rasio 77,85%. Perubahan terhadap hari penuh +11,08% dan −17,19%. Selisih masuk hanya 2.110 bila memakai pembanding penuh. |
| H 128–130,159 dibanding UX 76–83 dan ARC 290 | Selisih 3.020 menyiratkan masuk sebelumnya 18.140 (+16,648…%, tampil +16,6%). Penurunan 13,0% mengizinkan keluar 14.107–14.123 pada satuan bulat. Maka 24 Desember sampai 16.40 harus menyumbang 1.750 masuk dan 1.357–1.373 keluar. Hanya total sehari penuh 2.660 dan 2.080 yang tersedia. Klaim +16,6%, −13,0%, 78% dan pertumbuhan lalu 3,5% mungkin konsisten, belum terbukti. Sediakan potongan hari dan koreksi periode lalu. Bedakan “sejak 25 Desember” pada M dari “dibanding pekan lalu” pada arus. |
| H 131,149,151–153,162 dibanding S 2145–2158 dan UX 91–92 | 12 + 9 + 8 + 10 + 3 = 42, sesuai 40 akun bila dua bekerja di dua profesi. Perubahan menyiratkan 10,9,9,9,5 sebelumnya, juga 42 pasangan. Jumlah akun unik sebelumnya belum terbukti. Bila rata-rata persis, penerimaan tersirat 19.200. Harga 46 ke 64 naik 39,13%, unit 71 ke 38 turun 46,48%. Empat kelompok memberi bruto tersirat 10.052 bila harga persis. Perlu riwayat untuk memeriksa rata-rata dan perubahan lain, jumlah pembelian per mutu serta kelayakan sampel. Angka 46% perlu saldo empat dari 40 akun aktif dan totalnya. Persentase laku 82/71/76/79/38 perlu pembilang dan penyebut tiap profesi. |
| H 48,54–55,69,73,77,83,134–147,153,162 dibanding UX 40–43,101–106 | Tiga hari menghasilkan 4.600 − 480 = 4.120 bila saldo awal dan koreksi nol, rasio 10,43%. Rincian dan enam akun cocok. Teks “Belum ada yang perlu kamu periksa” menyembunyikan dua kasus di menu. Tampilkan kasus, beri tanggal sebenarnya, sembunyikan penilaian dan garis sasaran saat data kurang. Bedakan grafik tiga hari di Ekonomi dari syarat satu pekan. Ganti “Tunggu satu pekan penuh sebelum mengubah apa pun” dengan “Perbandingan mingguan menunggu dua periode yang cukup.” |
| H 128–133,153,158–162 dibanding UX 29,40–42,95,103 | Uang keluar dan harga melewati contoh batas. Rasio 58% juga di bawah contoh 70–100%. Jika semua batas ekonomi ikut, ada tiga pelanggaran, bukan dua. Builder 38% di bawah sasaran simulasi 60% belum boleh dihitung. Dua kasus = satu keluhan dan satu banding, terpisah. Tentukan cakupan atau penggabungan peringatan. Tanpa batas, harga +39% harus mendahului keluar −13%, dan masuk +16,6% juga lebih besar secara mutlak. H 160 memakai urutan tetap. |
| H 61–65,73,77,110–123,159 dibanding UX 31,43,49 dan ARC 287,290,311 | Ringkasan menampilkan 13 hari penuh, tab Uang 14 tanggal termasuk hari berjalan di bawah judul 7 hari. Tandai periode utama dan pembanding. H 113,77 menempatkan garis x=351 sebelum batang 27 Desember yang dimulai di x=354,6. Kaitkan penanda dengan waktu audit. Saat gagal, jam berubah ke 15.58 tetapi deret dan pembanding tetap sama. Gunakan waktu dan data dari hasil terakhir yang sama, termasuk di panel. |

| Arti, dampak atau saran | Usulan yang dapat didukung data |
|---|---|
| H 65,128–130 “menumpuk”, “keluar lagi” dan ajakan memeriksa quest terbuka. UX 33,60–64, I 38–40, GAME-063 Bab 02:31, ARC 312 | “Uang keluar setara 58% uang masuk. Setelah koreksi, jumlah saldo naik 8.880. Jika pasokan tetap, harga dapat naik.” Periksa hadiah yang benar-benar cair, jumlah penjualan dan tarif pekan penyelesaian. Perubahan hadiah 1.800 ke 3.600 dan biaya 4.300 ke 2.700 perlu rincian pembanding. |
| H 131,81 “bertahan” dan dugaan perpindahan. S 2151–2153, O 147 | “Jumlah akun aktif tetap 40. Akun aktif Builder turun dari 5 ke 3. Periksa riwayat perpindahan dan pekerjaan.” Jumlah sama tidak menunjukkan identitas yang sama. Perbedaan rata-rata tidak menjelaskan alasan pemain berpindah. |
| H 132,82 “Alchemy membayar lebih mahal”, “Biaya membuat ramuan naik”. S 2157–2158 dan GAME-326,328–329 Bab 09:21–27 | “Harga rata-rata Pemurnian mineral naik dari 46 ke 64. Pada waktu yang sama, jumlah unit yang dibeli turun dari 71 ke 38. Biaya pengikat dan ekstraktan dapat naik bagi pembeli bahan ini.” Periksa penawaran sejenis. Data agregat tidak menunjukkan siapa yang membeli atau membuktikan kelangkaan. |
| H 79,162 “makin sedikit pemain yang memegang uang”. UX 92 dan ARC 307 | “Empat dari 40 akun aktif memegang 46% saldo akun aktif.” Kenaikan bagian saldo tidak menentukan jumlah pemilik saldo positif. Saat data kurang, hilangkan penjelasan berbasis angka. |
| H 83,153 “berarti hasil kerja profesi itu menumpuk”. UX 91,95 dan I 49–60,80 | “Sebagian produksi periode ini belum dibeli atau diserahkan. Periksa pemakaian sendiri dan stok tersisa.” Beri label periode dan jumlah unit. Pisahkan sasaran simulasi Builder dari profesi lain. |
| H 133 “Pemain belum mendapat jawaban” dan “sudah diteruskan”. S 2333–2337, G 79, GAME-818/822 Bab 21:25,45 | “Satu keluhan dan satu banding masih menunggu keputusan Owner.” Status belum diputus tidak membuktikan belum ada tanggapan. Hitung pula kasus yang masuk langsung. |

### Asumsi, risiko dan OPEN QUESTION

Data uji mewakili aksi berhasil yang sudah selesai saat dibaca. Waktu efektif mengikuti periode penerimaan, potongan mengikuti penyelesaian (S 395,979,2511). Batas akhir uji inklusif hingga milidetik yang disebut. Angka uji dan hasil hitung tidak menetapkan parameter. Untuk UX 149–153, FR-143 dan ARC 295 sudah cukup untuk mengecualikan upah dari rata-rata saat ini. Memasukkannya memerlukan perubahan requirement. OQ-022 dan OQ-082 tetap mengikuti register salinan ini.

```text
OPEN QUESTION: Bagaimana membandingkan hari berjalan setelah riwayat dianggap cukup?
Context : UX 42,83,101 dan ARC 287–290,307. Data penutupan tidak mewakili jam pembanding.
Blocking: Ya, untuk perubahan mingguan pada hari berjalan.
Options : Dua jendela sampai jam sama setelah syarat riwayat terpenuhi, atau dua periode tertutup dengan label tanggal berbeda.
Impact  : Durasi berbeda membiaskan arus dan dapat mengubah kelompok akun aktif.

OPEN QUESTION: Bagaimana melacak bagian produksi yang sudah laku ketika tumpukan bercampur?
Context : UX 91, ARC 306, GAME-082–084 dan GAME-553. Permintaan juga dapat berupa pekerjaan tanpa penyerahan unit.
Blocking: Ya, untuk persentase barang laku.
Options : Pertahankan asal dan penyerahan pertama tiap bagian, atau laporkan rasio volume dengan nama berbeda. Hitung hanya penyerahan unit yang teridentifikasi.
Impact  : Stok lama dan penjualan ulang dapat membuat angka melampaui 100%.

OPEN QUESTION: Indikator mana yang dihitung dan diurutkan sebagai masalah terpisah?
Context : UX 29,40–42,95,102–104 dan H 128–132,158–162. Batas satu sisi tidak memiliki lebar yang ditentukan.
Blocking: Ya, untuk penilaian otomatis. Tidak untuk nilai mentah.
Options : Hitung semua pelanggaran yang cukup data atau kelompokkan rasio bersama arus terkait. Tetapkan cara mengurutkan batas satu sisi dan perubahan tanpa batas.
Impact  : Jumlah masalah dan prioritas pemeriksaan bisa berbeda untuk data yang sama.
```

Batas pemeriksaan sesuai brief baris 17–28. Salinan ini tidak memuat TASK-057 dan masih menandai TASK-058 Open (baris 8,48 serta HANDOFF 13). Urutan penyelesaian keduanya di cabang asal tidak dapat diverifikasi. Pemeriksaan menggunakan masukan lokal yang sudah disediakan, tanpa menganggap kedua tugas selesai. Tidak ada operasi Git, pengiriman cabang, perubahan HANDOFF atau pemberian ID OQ.

### Teks entri HANDOFF untuk Claude

```md
### 2026-12-31 21:32 — Codex — Pemeriksaan dashboard Owner
- Instruksi: brief TASK-059 dari Claude
- Dikerjakan oleh Codex: memeriksa 15 baris OS-UX-005 §2–3 dan isi empat keadaan sketsa. Uji ledger lulus. Pada data tiruan, 50% produksi baru laku meski volume penjualan mencapai 200% produksi.
- Berkas berubah: docs/ai/tasks/TASK-059-periksa-dashboard-owner.md dan drafts/dashboard-owner/periksa.mjs.
- Keputusan / OQ baru: tidak ada keputusan. Usulan pertanyaan tentang periode, riwayat unit dan urutan peringatan ada di Hasil. OQ-022 dan OQ-082 mengikuti register cabang asal.
- Berikutnya: Claude meninjau Hasil, mencocokkan status TASK-057/058 serta register lintas cabang, lalu menyesuaikan draf UX dan kebutuhan data sebelum CR Major.
```

## Tinjauan Claude (2026-12-31)

Diterima. `periksa.mjs` dijalankan ulang dan lulus. OS-UX-005, sketsa dan HANDOFF tidak berubah.

- Temuan pendapatan rata-rata dicocokkan dengan FR-143. Rumusnya hanya memuat uang dari pemain lain dan Onee-sama, jadi upah `work` tidak ikut. Pertanyaan di OS-UX-005 §"OPEN QUESTION" tentang upah sudah terjawab oleh FR-143, dan memasukkan upah memerlukan CR.
- Perbandingan sampai jam yang sama dan rumus "bagian produksi baru yang laku" disarankan untuk dipakai.
- Dua kebutuhan data perlu masuk rancangan Phase 5 atau 6: saldo per akun pada jam pembanding, dan asal unit setelah tumpukan dipecah atau digabung.
- Penilaian kalimat sketsa tidak diperiksa satu per satu.
