# TASK-079: Memeriksa tampilan titipan dan Toko terhadap CR-021

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Done

## Fase dan batas
Fase aktif: Phase 6 sampai 9 dalam jendela desain bersama. Draf dan sketsa Phase 10 ini eksplorasi dan tidak menjadi dasar kode. Kerjakan setelah TASK-078.

## Tujuan
Temukan isi, teks atau alur yang bertentangan dengan CR-021 dan kebutuhan yang diubahnya. Claude menulis kedua sketsa dan dokumennya, sehingga pemeriksaannya dilakukan model lain (RULEBOOK §8).

## Dokumen input
Kerjakan dari cabang `claude/phase10-situs-pemain`.
- `drafts/situs-pemain/situs-pemain.html`: buka di browser pada ukuran Laptop dan Ponsel. Keadaan yang penting: Biasa, Barang titipan tidak dijual, aksi ditolak, perawatan, akun dibatasi dan akun baru
- `drafts/dashboard-owner/ringkasan.dc.html`: hanya rincian Uang keluar
- `docs/09-ux/OS-UX-001_Discord-UX-Specification.md` §6, §8.3, §8.5 dan §8.6
- `docs/09-ux/OS-UX-002_Command-Catalogue.md`: `/quest`, `/shop`, `/market`, `/request`, `/practice` dan `/profile`
- `docs/09-ux/OS-UX-003_Message-and-Error-Copy-Catalogue.md`: kunci `titipan.*`, `toko.*`, `pasar.*`, `minta.*` dan `praktik.*`
- `docs/09-ux/OS-UX-004_Web-UX-and-Wireframes.md` §3 dan §4, `docs/09-ux/OS-UX-005_Owner-Dashboard.md` §2
- `docs/15-change-requests/CR-021-titipan-harian-dan-upah-menyesuaikan.md`
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md`: FR-018, FR-020 sampai FR-022, FR-068, FR-077 sampai FR-079, FR-082, FR-083, FR-159 dan FR-160
- `docs/03-requirements/OS-SRS-002_Use-Case-User-Story-Catalogue.md`: UC-026 dan UC-027
- `docs/02-gdd/02-currency.md` dan `18-quest.md`: GAME-063, GAME-064, GAME-706 sampai GAME-715

Catatan pelaksanaan (Claude, 2027-01-01):
- Folder ini salinan tanpa metadata Git. Jangan menjalankan Git dan jangan mengubah HANDOFF meski perintah umum memintanya. Tulis teks entri HANDOFF di Hasil. Claude yang membuat cabang hasil.
- Bila perlu membuka halaman, pakai Chrome yang sudah terpasang dengan `--user-data-dir` sementara yang baru dan `--headless=new`, layani dari 127.0.0.1. Jangan memakai profil, login atau tab milik PO dan jangan membuka claude.ai. Alat dari `drafts/uji-gerakan/` boleh ditiru bila ada.
- Hentikan hanya program yang dijalankan tugas ini. Jangan memasang dependensi.

## Batasan
- Jangan mengubah sketsa atau dokumen. Jangan mengubah HANDOFF. Tulis teks entri HANDOFF di Hasil.
- Semua angka, nama benda koleksi dan nama barang adalah contoh. Nilai aturannya, bukan besarannya.
- Hal yang tidak ada di dokumen ditulis sebagai OPEN QUESTION. OQ-167 dan OQ-168 sudah tercatat.
- Jangan membahas gambar Onee-sama. Jangan melakukan push ke `main`.
- Hentikan hanya program yang kamu jalankan sendiri.

## Output yang diharapkan
Bagian Hasil pada berkas ini:
1. Tabel temuan: tingkat, langkah untuk mengulanginya, FR atau GAME pembanding, masalah dan saran.
2. Tabel jejak setiap kriteria FR-159 dan FR-160: tertampung, belum tertampung, atau tidak perlu terlihat di layar.
3. Hasil mencoba dengan papan ketik: mengisi titipan dari awal sampai selesai, mengganti profesi titipan, membeli bekal, membeli beberapa tingkat koleksi, membeli hiasan, serta menjual barang pada harga 1, 2, 20, 21 dan 100.
4. Daftar teks di dokumen UX yang masih menyebut tarif mingguan, pekan tanpa potongan atau biaya penuh.

## Kriteria selesai
- [x] Semua alur dicoba pada kedua ukuran
- [x] Setiap kriteria FR-159 dan FR-160 memiliki baris jejak
- [x] Teks entri HANDOFF tersedia di Hasil

---

## Hasil (diisi pelaksana)

Codex menemukan 10 masalah pada sketsa dan draf UX. Dua yang paling berisiko ialah membeli barang yang salah dari tautan titipan (T1) dan menaikkan benda tanpa pemeriksaan tingkat tertinggi (T2). Pada kedua ukuran, tombol dapat dijangkau dengan papan ketik dan kelima harga uji mengikuti FR-020.

- Berkas berubah: brief ini. Teks entri HANDOFF tersedia di bawah dan belum dimasukkan. Kedua sketsa dan dokumen acuan tetap utuh.
- OPEN QUESTION: tidak ada yang baru. OQ-167 mencakup giliran saat absen atau pindah profesi. OQ-168 mencakup hadiah bila seluruh set penuh. Batas setiap benda tetap berlaku saat masih ada benda lain yang bisa naik.
- Asumsi: salinan tanpa metadata Git ini mewakili `claude/phase10-situs-pemain`. Status TASK-078 sudah Done di salinan pelaksananya. Keadaan “Belum ada isinya” mewakili akun baru. Semua harga, jatah, tingkat dan nama dalam uji adalah contoh.
- Hal yang belum selesai / risiko: peramban hanya menjalankan sketsa lokal. Pesan Discord diperiksa dari katalog. Ponsel fisik, pergantian waktu, pemulihan layanan, saldo global, penyimpanan EXP dan persaingan antarkanal belum diuji. Claude belum meninjau hasil ini.

### Temuan

Nomor baris tanpa nama berkas mengacu ke `drafts/situs-pemain/situs-pemain.html`. Tingkat menunjukkan dampaknya bila rancangan dipakai.

| ID dan tingkat | Langkah untuk mengulangi | Pembanding | Masalah | Saran |
|---|---|---|---|---|
| T1 Tinggi | Biasa → Lihat titipan → Cari Kristal di pasar → beli hasil pertama → kembali ke Pilih barang (241, 312, 588). | FR-159, GAME-707, UC-026, OS-UX-004 §4.2 | Pencarian sebagian nama menempatkan Kristal potong ×12 di atas Kristal ×15. Saldo turun dari 2.480 ke 2.144 RC. Tas berisi Kristal potong, tetapi hanya Logam yang dapat diserahkan untuk Miner. | Dari titipan, saring menurut ID jenis dan tahap yang sah. Bedakan pencarian bebas. Pertahankan pemeriksaan kelayakan saat menyerahkan. |
| T2 Tinggi | Beli delapan tingkat Kotak musik, lalu pilih lagi lewat titipan. Bandingkan 297, 370–374, 581 dan 589 dengan `toko.koleksi_penuh`. | FR-160 kriteria 5, GAME-712, UC-027 | Tingkat 2 menjadi 10 lalu 11. Angka 11 sendiri belum tentu salah. Kedua alur selalu menambah tingkat tanpa pernah memeriksa `TINGKAT_KOLEKSI`. Hanya katalog yang memuat penolakan. | Tampilkan batas per benda. Tolak jumlah yang melewatinya tanpa biaya, tawarkan benda lain pada titipan dan periksa lagi saat konfirmasi. Pisahkan kasus OQ-168. |
| T3 Sedang | Setelah paket Kristal habis, beli Logam Dasar. Bandingkan kedua pilihan Logam dengan langkah Pilih hadiah (293, 297). Baca `titipan.konfirmasi` (OS-UX-003:249). | FR-159, GAME-709, OS-UX-001 §6 | Langkah terakhir hanya menyebut “2 Logam”. Pemain tidak dapat membedakan dua tahap sebelum kehilangan barang. Di situs dan pesan konfirmasi Discord, rincian EXP kedua jalur dan keterangan tanpa uang hilang. | Ulangi tahap, asal dan seri jika ada, penerima EXP, keterangan tanpa RC serta tingkat akhir benda terpilih sebelum Serahkan. |
| T4 Sedang | Buka titipan Miner dan baca waktu berakhir (288). Bandingkan dengan waktu titipan baru setelah penyerahan (307). | FR-159 kriteria 10, GAME-710 | Dialog mula-mula menyebut “Hari ini, 00.00 WIB”, waktu yang sudah lewat. | Tulis tanggal batas berikutnya atau “Besok pukul 00.00 WIB”. |
| T5 Sedang | Bandingkan satu Logam, dua jenis berbeda dan tahap yang salah dengan `titipan.barang_tidak_sah` serta daftar `{sebab}` (OS-UX-003:251,274). | FR-159 kriteria 3–6, GAME-707 | Daftar tertutup tidak menyediakan alasan untuk jumlah kurang, jenis campuran, tahap campuran atau tahap salah saat stok cukup. Filter awal tidak menjelaskan penolakan bila ketersediaan berubah. | Sediakan alasan khusus dan sebutkan jumlah serta tahap yang masih diterima. Jangan menawarkan tahap lain karena saldo kurang. |
| T6 Sedang | Baca `toko.koleksi_jatah` (OS-UX-003:217) setelah menyerahkan titipan lalu menghabiskan jatah beli. | FR-159 kriteria 9, FR-160 kriteria 4, GAME-710 | Pesan selalu menjanjikan satu tingkat lagi lewat titipan dan menawarkan Lihat titipan, bahkan bila sudah diserahkan atau belum terbuka. | Tampilkan ajakan hanya saat titipan tersedia dan belum diisi. Jika tidak, cukup sebut waktu jatah baru. |
| T7 Sedang | Pasar → Milikku → Pasang permintaan → isi 21 RC (539, 549). Bandingkan OS-UX-003:164,185,266–267. | FR-020, FR-082/083, OS-UX-001 §6, OS-UX-004 §4.3 | Peminta melihat 5% dan penanggung, tetapi tidak melihat potongan 2 atau penerimaan 19. Di Discord, `pasar.konfirmasi_beli`, `minta.konfirmasi` dan kedua konfirmasi praktik juga melewatkan nominal dan hasil bersih. Persentase dan penanggung memenuhi syarat minimum FR-020. | Lengkapi pratinjau sesuai spesifikasi UX dengan potongan yang dibulatkan per paket dan penerimaan bersih. Pertahankan total yang dibayar. |
| T8 Sedang | Buka rincian Uang keluar di sketsa Owner (158). Cocokkan keenam komponen dengan OS-UX-005 §2 baris 59. | FR-020/021, GAME-063 | Rincian hanya menyebut “Potongan pasar”. Tidak jelas apakah potongan permintaan pemain ikut dihitung. Jumlah komponen cocok, jadi belum ada bukti uang hilang. | Ubah label menjadi “Potongan pasar dan permintaan pemain” bila digabung, atau pisahkan keduanya. Bedakan barang umum dari tiga pembelian Toko lainnya. |
| T9 Rendah | Baca sumber Uang beredar dan penjelasan potongan pada OS-UX-005:57,74. Bandingkan dua paket 10 dengan satu paket 20 pada contoh 5%. | GAME-063/064, FR-020 | GAME-064 kini mengatur tampilan persentase dan pengulangan transaksi. Rujukan untuk jumlah saldo sudah usang. Nilai penjualan 20 yang sama dapat menghasilkan potongan 2 atau 1 akibat pembulatan per transaksi. | Rujuk definisi M dan sumber saldo. Saat menelusuri perubahan Uang keluar, bandingkan nilai serta jumlah dan pembagian transaksi. |
| T10 Rendah | Baca tombol `toko.hiasan_terbeli` dan `toko.sudah_dimiliki`, lalu cari tindakannya dalam `/profile` dan `/shop` (OS-UX-002:121–130,162–172). | FR-022, FR-160 kriteria 8, GAME-715 | Katalog pesan menawarkan pemasangan. Katalog command belum menjelaskan tujuan tombol atau cara memakai kembali hiasan yang sudah keluar dari Toko. Situs memiliki pilihan di Atur profil. | Dokumentasikan tujuan tombol dan jalur ke daftar milik pemain, termasuk setelah pilihan berganti. |

### Jejak kriteria penerimaan

Nomor mengikuti urutan GIVEN di OS-SRS-001. “Tertampung” menilai rancangan layar dan pesan. Kolom bukti membedakan hasil uji sketsa dari perilaku yang masih harus diuji pada sistem.

| FR dan urutan | Kriteria | Status | Bukti dan batas pemeriksaan |
|---|---|---|---|
| FR-159.1 | Quest pemula dan satu permintaan | Tertampung | Akun baru tanpa kartu. Akun biasa menampilkan satu kartu dengan profesi, tahap dan jumlah di rincian. OS-UX-002 `/quest`. |
| FR-159.2 | Dua putaran empat profesi selain profesi aktif | Tidak perlu terlihat di layar | Layar cukup menampilkan permintaan hari itu. Uji urutan delapan hari memerlukan pergantian hari. |
| FR-159.3 | Satu alat atau struktur, dua bahan sejenis dan setahap | Tertampung | Uji satu Penyangga dan dua Logam. Baris 280–285 mengelompokkan bahan per jenis dan tahap tanpa membatasi pembuat. Dua pembuat dan satu unit kurang belum diuji di peramban. T5 menyangkut pesan penolakan. |
| FR-159.4 | Semua jenis yang sah, profesi lain ditolak | Tertampung | Pilihan mengikuti daftar profesi (241, 284). Kristal potong tidak bisa diserahkan. Jalur belinya bermasalah (T1). |
| FR-159.5 | Tahap lain saat pasokan kurang, terlepas dari saldo | Tertampung | Setelah paket habis, Logam Dasar diterima. Pemeriksaan 282–284 menghitung pasokan per jenis tanpa saldo. OS-UX-001 §8.5. |
| FR-159.6 | Toko, terikat, buatan sendiri, alat terpakai | Tertampung | Filter 284 dan 500, `titipan.barang_tidak_sah`. Logam terikat tidak ikut, Tungku dengan sisa 6 dari 10 juga tidak muncul. Belum ada empat percobaan kirim paksa. |
| FR-159.7 | Pergantian gratis hanya bila profesi tidak ditawarkan | Tertampung | Alchemy dapat diganti. Miner dengan penawaran tidak mempunyai tombol ganti. `titipan.ganti_ditolak` menangani stok yang kembali. |
| FR-159.8 | Barang keluar, dua jalur EXP, satu tingkat pilihan, tanpa uang | Belum tertampung | Hasil menyebut kedua penerima dan tingkat. Konfirmasi terakhir belum lengkap (T3). Pemulihan dan pencatatan serentak memerlukan uji layanan. |
| FR-159.9 | Penyerahan bersamaan atau ulang hanya berlaku sekali | Tertampung | Aksi ditolak mempertahankan 14 Logam, memberi tahu transaksi lain menang dan menutup kartu. Ini simulasi penolakan. |
| FR-159.10 | Ganti hari WIB, tanpa tumpukan atau hukuman, sisa paket | Belum tertampung | Kartu boleh dilewati, `titipan.hari_berganti` tersedia dan 18 unit tersisa. Tenggat di dialog keliru (T4). Penggunaan esok hari belum diuji. |
| FR-160.1 | Satu bekal per hari, biaya, EXP profesi aktif, reset WIB | Tertampung | Rincian dan hasil menyebut Blacksmith, tombol hilang sesudah beli. `toko.bekal_habis` dan `toko.bekal_disimpan` mencakup jatah dan level 50. |
| FR-160.2 | Dua pembelian bekal serentak, satu debit | Tidak perlu terlihat di layar | Hasil dan jatah habis sudah terlihat. Bukti satu debit lintas kanal memerlukan transaksi nyata. |
| FR-160.3 | Pilihan langsung, satu tingkat per pembelian, biaya | Tertampung | Cangkir teh dibuka dan dinaikkan lagi. Pratinjau menghitung jumlah tingkat dan harga. Tidak ada undian. |
| FR-160.4 | Jatah beli terpisah dari hadiah titipan | Tertampung | Dua urutan diuji. Jatah habis menutup pembelian, hadiah tetap bisa diterima bila titipan tersedia. T6 menyangkut janji pada pesan Discord. |
| FR-160.5 | Benda penuh tidak dapat dibeli atau ditagih | Belum tertampung | `toko.koleksi_penuh` tersedia, tetapi sketsa tidak memiliki kondisi penuh per benda (T2). |
| FR-160.6 | Set bulanan WIB dan tingkat lama tetap di profil | Tertampung | Toko menampilkan Desember dan tanggal ganti 1 Januari. Payung kertas 4 dan Jam saku 1 tetap di profil di luar enam pilihan. Pergantian waktu belum dijalankan. |
| FR-160.7 | Terikat, tanpa jual, serah, bahan atau manfaat kerja | Tertampung | Rincian menyebut ikatan dan tampilan saja. Koleksi terpisah dari stok jual dan titipan. Kesamaan hasil kerja, EXP, energi, jeda dan harga perlu uji sistem. |
| FR-160.8 | Hiasan berbagai harga, sekali bayar, tetap dapat dipakai | Tertampung | Pratinjau, beli, pasang dan buka lagi tanpa tombol beli. Atur profil membaca koleksi hiasan milik pemain. Pergantian pilihan belum disimulasikan. Lihat T10 untuk Discord. |

### Uji papan ketik

Chrome 159 headless, profil sementara baru, server di `127.0.0.1`. Node mengirim penekanan tombol lewat `Input.dispatchKeyEvent` dengan pola dari `drafts/uji-gerakan/chrome.mjs`. Uji memakai Tab, Enter, Escape, panah, Home, End, Ctrl+A dan angka. Mode gerak minimal aktif. Lebar aplikasi terukur 1.440 dan 390 piksel, termasuk saat memakai tombol Laptop dan Ponsel. Percobaan pertama di sandbox berhenti saat `Runtime.enable`. Pengulangan lokal berhasil. Chrome uji dan server sudah ditutup.

| Alur | Laptop 1.440 × 900 | Ponsel 390 × 844 |
|---|---|---|
| Biasa, Logam → Kotak musik | 14 menjadi 12 Logam. Kotak 2 menjadi 3. Pesan 100 EXP untuk pemain dan Blacksmith. Jatah beli tetap 8. | Sama |
| Kristal ×15 habis → kembali → beli Logam Dasar ×20 → pilih tumpukan Dasar → Lentera | Saldo tetap 2.480 saat gagal, lalu 2.300 setelah beli. Tersisa 18 Dasar dan 14 Lintas profesi. Lentera 1 menjadi 2. | Sama |
| Barang titipan tidak dijual → Alchemy → Builder → beli Penyangga seri 48 → serahkan → Bola kaca | Pilihan Miner dan Builder. Setelah ganti dan beli 410, saldo 2.070. Satu struktur Lanjutan 1 diterima. Bola kaca tingkat 1. | Sama |
| Aksi ditolak | Titipan kalah dari perangkat lain, 14 Logam tetap di Tas. Pada keadaan ini pembelian bekal, koleksi dan hiasan tetap sukses sehingga tidak menguji penolakan Toko. | Sama |
| Perawatan dan Akun dibatasi, diuji terpisah | Alasan terlihat pada titipan, bekal, koleksi dan hiasan. Tidak ada tombol transaksi di sana atau tombol jual di Milikku. | Sama |
| Akun baru | Tidak ada titipan. Bekal menunggu pilihan profesi. Saldo nol, hiasan tidak bisa dibeli. | Sama |
| Beli bekal | 2.480 menjadi 2.405. Pesan 50 EXP Blacksmith. Status sudah dipakai menggantikan tombol. | Sama |
| Beli Cangkir teh 3, coba 6 saat tersisa 5, lalu beli 5 | Tingkat 3 lalu 8. Percobaan 6 ditolak. Saldo 2.330 lalu 2.205. Jatah habis juga berlaku pada Lentera. | Sama |
| Habiskan jatah sebelum titipan | Kotak musik 2 menjadi 10 lewat Toko, lalu 11 lewat titipan. Jatah beli tetap nol. | Sama |
| Hiasan | Bingkai mutiara ditolak karena saldo kurang. Bingkai dedaunan dibeli 400, saldo 1.805. Pasang lalu buka lagi, tersedia Lepas dari profil tanpa pembelian kedua. | Sama |
| Pasang permintaan | Bayaran 1 ditolak. Bayaran 21 disisihkan, nominal potongan tidak terlihat (T7). | Sama |

Penjualan dimulai dari Pasar → Milikku → Jual barang. Setiap uji memakai dua Logam dalam satu paket dan keadaan awal baru. Sesudah memasang penawaran, pilih Aksi ditolak lalu Tarik untuk memicu hasil “Penawaran ini baru saja laku”. Uji ini membandingkan pratinjau dengan pesan pelunasan simulasi. Untuk harga 21, satu Logam juga menghasilkan 19 bersih.

| Harga paket (RC) | Potongan hitung, 5% dibulatkan ke atas | Laptop, hasil bersih | Ponsel, hasil bersih |
|---:|---:|---|---|
| 1 | 1 | Ditolak, minimum 2 | Ditolak, minimum 2 |
| 2 | 1 | 1 | 1 |
| 20 | 1 | 19 | 19 |
| 21 | 2 | 19 | 19 |
| 100 | 5 | 95 | 95 |

Pada sketsa Owner, Tab dan Enter membuka rincian Uang keluar. Keenam angka berjumlah 2.700 + 2.580 + 2.200 + 1.900 + 1.500 + 1.400 = 12.280 RC. Bekal, koleksi dan hiasan terpisah. Titipan tidak dihitung sebagai pengeluaran uang. Lihat T8.

### Teks tarif lama

Pencarian di OS-UX-001 sampai OS-UX-005 tidak menemukan tarif yang ditentukan ulang tiap pekan, pekan bebas potongan atau istilah “biaya penuh”. Berikut kemunculan yang tetap sesuai aturan.

- OS-UX-001:128, OS-UX-003:227, OS-UX-004:188 dan OS-UX-005:74 menyatakan persentase sama setiap pekan. OS-UX-003:164,166,185,190,266–267 memakai `{tarif}` dengan arti itu.
- OS-UX-001:115, OS-UX-002:156 dan OS-UX-003:197 mengecualikan hadiah permintaan Onee-sama sesuai FR-020/021. Pengecualian ini tidak bergantung pada pekan.

### Teks entri HANDOFF

```text
### 2027-01-01 15:49 — Codex — TASK-079, pemeriksaan tampilan CR-021
- Instruksi: brief TASK-079 dari Claude
- Dikerjakan oleh Codex: memeriksa sketsa dan draf UX karya Claude terhadap CR-021, menguji enam keadaan situs dengan papan ketik pada lebar 1.440 dan 390 piksel, serta memeriksa rincian Uang keluar di sketsa Owner. Kelima harga uji sesuai FR-020. Hasil memuat 18 baris jejak dan 10 temuan, terutama salah beli Kristal potong dan batas tingkat koleksi yang belum diperiksa.
- Berkas berubah: `docs/ai/tasks/TASK-079-periksa-tampilan-cr-021.md` dan `docs/ai/HANDOFF.md`. Sketsa dan dokumen UX tetap utuh.
- Keputusan / OQ baru: tidak ada. OQ-167 dan OQ-168 tetap terbuka.
- Berikutnya: Claude meninjau temuan TASK-079. Pengujian perangkat fisik dan transaksi lintas kanal belum dilakukan.
```

## Tinjauan Claude (2027-01-01)

Diterima. Sketsa dan dokumen UX tidak berubah. T1 sampai T4, T6 dan T8 dicocokkan dengan kode sketsa atau katalog pesan dan semuanya benar. Uji papan ketik tidak diulang. T5, T7, T9 dan T10 diterima menurut rujukan Codex tanpa pemeriksaan tersendiri.

- **T1:** `titcari` mengisi pencarian dengan nama barang, lalu penyaring memakai `includes`. Kata "Kristal" ikut menemukan "Kristal potong". Simpan kunci jenis barang saat datang dari titipan, jangan teksnya.
- **T2:** `belikol` dan `titserah` menaikkan tingkat tanpa batas. Nilai `TINGKAT_KOLEKSI` belum ditetapkan, sehingga sketsa memerlukan angka contoh dan satu keadaan "sudah penuh".
- **T4:** waktu yang benar ialah "Besok pukul 00.00 WIB" atau tanggalnya.
- **T7:** persyaratan minimum FR-020 terpenuhi. Ini perbaikan kejelasan, bukan pelanggaran.

Urutan perbaikan yang disarankan: T1, T2, T3, T4, lalu pesan T5 dan T6. T7 sampai T10 dapat digabung dalam satu penyuntingan. Perbaikan dikerjakan thread tampilan.
