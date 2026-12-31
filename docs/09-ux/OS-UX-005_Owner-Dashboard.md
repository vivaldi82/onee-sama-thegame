| Field | Nilai |
|---|---|
| Document ID | OS-UX-005 |
| Title | Onee-sama Owner Dashboard |
| Version | 0.6 |
| Status | Working Draft |
| Owner | Vivaldi |
| Created | 2026-12-31 |
| Last Updated | 2026-12-31 |
| Approved By | — |
| Related ADR | ADR-016 (usulan) |
| Related CR | CR-016 (usulan) |
| Supersedes | — |

# Dashboard Owner

Rancangan layar Ringkasan pada aplikasi Owner. Dokumen ini eksplorasi Phase 10 dan belum boleh menjadi dasar kode. Batas angka menunggu Phase 7, sumber data menunggu Phase 6 dan hak akses menunggu Phase 9. CR-016 dan rancangan data ada di cabang `claude/phase5-arsitektur`.

Arahan PO (17:34): "Ok saya setuju menu di kiri, saya mau dashboard ini modern dan data driven sehingga saya tau signifikansi setiap angka dan impactnya terhadap ekonomi atau hal hal yang ada di game,".

Tanggapan PO atas sketsa pertama (17:59): "Terkait sketsa dashboard, banyak informasi, tapi malah jadi pusing". Versi 0.3 memindahkan penjelasan ke panel yang terbuka saat diklik dan tabel ke halaman Ekonomi.

Sketsa interaktif: [Sketsa dashboard Owner](https://claude.ai/artifact/SncLAKVSLmVb6cxRMfBoxa). Sumbernya ada di [`drafts/dashboard-owner/`](../../drafts/dashboard-owner/ringkasan.dc.html). Semua angka dan batas pada sketsa adalah contoh.

## 1. Aturan layar

1. Layar Ringkasan muat tanpa menggulir pada jendela aplikasi 1360 × 700 piksel. Layar ini hanya memuat empat bagian, dari atas ke bawah:
   - satu kalimat keadaan ekonomi beserta waktu perhitungan;
   - paling banyak tiga hal yang perlu diperiksa, masing-masing satu kalimat dan tombol Lihat;
   - empat kartu: uang beredar, uang masuk, uang keluar dan pemain aktif. Isinya angka, perubahan, gambar data kecil dan keadaan;
   - satu grafik uang masuk dan keluar per hari penuh.
2. Kartu atau tombol Lihat membuka panel di kanan. Panel memuat batas sehat, arti, dampak, hal yang bisa diperiksa, rincian dan cara menghitung. Rumus tetap tertutup sampai dibuka. Rincian selanjutnya ada di halaman Ekonomi, dengan tab Uang, Profesi, Harga pasar dan Barang laku. Uang di 10% pemain teratas dan perbandingan uang keluar dengan uang masuk ada di tab Uang.
3. Kalimat dampak memakai "dapat". Hal yang berubah bersamaan ditulis "pada waktu yang sama", tanpa menyebutnya sebagai penyebab. Kata "karena" tidak dipakai untuk menjelaskan perubahan angka.
4. Keadaan ditulis dengan kata: Perlu diperiksa, Dalam batas, Batas belum ada, atau Belum cukup data. Warna keadaan selalu disertai kata.
5. Semua kalimat berasal dari Message Catalogue dan dipilih menurut aturan tetap. Layar tidak mengarang penjelasan baru.
6. Dashboard hanya membaca. Tidak ada tombol yang mengubah ekonomi.

| Keadaan | Yang tampil |
|---|---|
| Batas sudah ada | Garis batas sehat di panel. Jumlah masalah pada kalimat teratas hanya menghitung angka ekonomi di luar batas, sedangkan kasus pemain tidak dihitung. Masalah diurutkan menurut jarak dari batas dibagi lebar batas |
| Batas belum ada | Naik atau turun tanpa penilaian. Perubahan diurutkan menurut persentase terbesar |
| Data masih sedikit | Nilai dan tulisan Belum cukup data, tanpa perubahan dan tanpa peringatan ekonomi. Kasus pemain tetap tampil bila ada. Grafik muncul setelah satu pekan penuh |
| Gagal memuat | Angka terakhir beserta waktunya |

Rancangan data menghitung ulang angka hari ini paling cepat setiap 60 detik (OS-ARC-001 §12). Waktu perhitungan selalu tampil.

## 2. Angka yang sudah tercakup FR-143

Periode adalah 7 hari permainan terakhir termasuk hari ini, dimulai pukul 00.00 WIB hari pertama. M adalah jumlah semua saldo.

| Angka | Rumus | Sumber | Batas sehat |
|---|---|---|---|
| Uang beredar | M = jumlah saldo bebas, saldo beku dan uang yang disisihkan, masing-masing sekali | Saldo dan sisihan, GAME-064 | Tidak dinilai sendiri. Lihat pertumbuhan pada §3 |
| Uang masuk per hari | Jumlah upah `work`, quest pemula, hadiah tujuh hari dan hadiah permintaan Onee-sama | Ledger, OS-GDD-003 | Menunggu Phase 7 |
| Uang keluar per hari | Jumlah biaya pasar dan permintaan, pindah profesi, kosmetik serta barang Toko | Ledger, OS-GDD-003 | Menunggu Phase 7 |
| Pemain aktif per profesi | Banyaknya akun berbeda yang bekerja sedikitnya sekali saat profesi itu aktif | Riwayat pekerjaan, OQ-117 dan OQ-122 | Menunggu Phase 7. OQ-019 hanya menetapkan 2 pemain per profesi per server |
| Pendapatan rata-rata | Uang yang diterima pemain aktif saat profesi itu aktif dibagi jumlah pemain aktifnya. Pengeluaran tidak dikurangkan | Ledger, OQ-117 dan OQ-122 | `TOLERANSI_PENDAPATAN` dan OQ-082, Phase 7 |
| Harga rata-rata | Jumlah harga sebelum potongan dibagi jumlah unit, menurut jenis, tahap, tingkat dan mutu | Pembelian penawaran pasar, OQ-123 | Menunggu Phase 7 |

Koreksi Owner bukan sumber atau pengeluaran permainan. Koreksi tampil terpisah agar perubahan uang tetap cocok:

`M akhir − M awal = uang masuk − uang keluar + koreksi`

Bila kedua sisi berbeda, layar menampilkan "Catatan uang tidak cocok" di urutan pertama. Masalah ini tidak menunggu batas Phase 7.

FR-149 menghitung pemakaian perintah untuk setiap pemain. Angka itu tetap di halaman Pemain. Jumlah pemakaian seluruh pemain belum diminta dan tidak ditambahkan.

## 3. Tambahan yang memerlukan CR

FR-143 menampilkan nilai, tetapi tidak meminta perubahan, batas, arti atau tambahan di bawah. OS-SRS-001 sudah Approved, sehingga seluruh bagian ini memerlukan satu CR Major setelah CR-016.

### Turunan dari data yang sama

| Tambahan | Rumus | Batas sehat |
|---|---|---|
| Perubahan mingguan | (periode ini − periode sebelumnya) ÷ periode sebelumnya. Bila pembanding nol, tulis "belum ada pembanding" | Tidak ada |
| Pertumbuhan uang | (M sekarang − M awal periode) ÷ M awal periode | Menunggu Phase 7, RSK-002 |
| Uang keluar dibanding uang masuk | Uang keluar ÷ uang masuk selama periode | Menunggu Phase 7 |
| Rincian sumber dan tujuan uang | Jumlah menurut setiap baris uang di OS-GDD-003 yang aktif pada rilis pertama | Tidak ada |
| Penanda di grafik | Waktu quest Onee-sama, maintenance, tombol fitur atau pengaturan berubah menurut audit | Tidak ada |
| Batas, arti, dampak dan saran | Teks tetap untuk setiap angka dan arah perubahan | Dari Economy Design Document |

Periode sebelumnya digeser tepat 7 hari dan berhenti pada jam yang sama. Pada pukul 16.40, hari kedelapan ke belakang juga hanya dihitung sampai 16.40. Tanpa penyesuaian ini, hari yang belum selesai membuat uang masuk selalu tampak turun.

### Angka baru

PO memilih "Tambahkan keduanya" pada 2026-12-31 17:59 untuk barang buatan yang laku dan uang di 10% pemain teratas. Keduanya masuk CR Major di atas dan baru berlaku setelah CR itu disetujui. Perputaran antarpemain tidak termasuk.

| Angka | Rumus usulan | Mengapa berguna | Yang belum pasti |
|---|---|---|---|
| Barang buatan yang laku, per profesi | Unit buatan periode ini yang sudah dibeli atau diserahkan untuk permintaan ÷ unit yang dibuat periode ini | Memperlihatkan profesi yang hasilnya menumpuk (RSK-019). Uang dan jumlah pemain tidak menunjukkannya | Tumpukan perlu diketahui waktu pembuatannya. Pilihan lain: unit terjual ÷ unit dibuat pada periode sama, yang dapat melebihi 100% |
| Uang di 10% pemain teratas | Saldo 10% akun aktif terkaya ÷ saldo semua akun aktif, dengan jumlah akun dibulatkan ke atas | OQ-040 meminta konsentrasi uang diukur | Pada kurang dari 30 akun, kelompok ini hanya 1 sampai 3 orang |
| Perputaran antarpemain | Menunggu OQ-022 | Mengukur sasaran 10% di OS-CHT-001 | Pembilang, pembagi dan jendela. Belum digambar |

Garis 60% pada sketsa memakai sasaran penjualan Builder dari simulasi. PO belum menetapkannya sebagai batas permainan.

## 4. Kapan data cukup

| Angka | Usulan syarat |
|---|---|
| Perubahan mingguan | Dua periode penuh, 14 hari sejak ekonomi dibuka |
| Harga rata-rata | Sedikitnya `JUMLAH_ACUAN` penjualan pada masing-masing periode |
| Pendapatan dan barang laku per profesi | Jumlah pemain aktif minimum, menunggu Phase 7 |
| Uang di 10% pemain teratas | Jumlah akun aktif minimum, menunggu Phase 7 |

Profesi tanpa pemain aktif menampilkan "belum ada data", sedangkan pemain aktif tanpa penerimaan menghasilkan nol (FR-143).

## 5. Tampilan

- Menu berada di kiri dengan sembilan halaman OS-UX-004, masing-masing dengan ikon.
- Arahan PO (18:20): "ok ini lebih nyaman dibaca, paling perlu dipercantik lagi UI nya agar terlihat modern". Susunan dan isi layar tetap. Hanya gayanya yang berubah.
- PO menilai gaya ini "cukup baik" (19:01). Gaya pada sketsa `drafts/dashboard-owner/ringkasan.dc.html` menjadi acuan untuk halaman lain di aplikasi Owner. Batas sehat, rumus dan dua angka tambahan tetap mengikuti §2 sampai §4.
- Warna dasar mengikuti OQ-134. Setiap kartu punya warna tetap dengan gradasi gelap dan tulisan terang: merah anggur `#8E3444` untuk uang beredar, merah mawar `#B0465C` untuk uang masuk, cokelat pasir `#7D6450` untuk uang keluar dan abu keunguan `#55434A` untuk pemain aktif. Garis grafik memakai `#F59AAA` untuk uang masuk dan `#D5C0A8` untuk uang keluar.
- Warna di luar tiga warna OQ-134 ikut diterima PO sebagai bagian dari gaya ini. Warna kartu tidak menunjukkan baik atau buruk. Kartu yang perlu diperiksa mendapat garis tepi kuning `#F2BE63`.
- Hiasan mawar kertas berlapis di kanan atas merujuk pada nama Rosa Coins. Gambarnya SVG di dalam halaman, tanpa berkas gambar, dan diabaikan pembaca layar.
- Grafik kecil menempel di dasar kartu. Grafik utama memakai garis halus dan menampilkan angka hari itu saat ditunjuk.
- Gerakan mengikuti §5.1.
- Keadaan memakai label gelap dengan tanda dan kata: hijau untuk Dalam batas, kuning untuk Perlu diperiksa.
- Huruf memakai Segoe UI, Sitka dan Georgia yang sudah ada di Windows, sehingga tidak menambah ukuran aplikasi (NFR-012 usulan).
- Tidak ada animasi pembuka seperti pada video contoh. Dari video itu diambil menu kiri, kartu berwarna, ikon dan grafik di layar pertama. Claude hanya melihat gambar diamnya.

### 5.1 Gerakan

Arahan PO (19:01): "Tetap perhatikan Animasinya agar saya tetap nyaman menggunakannya sebagaimana kamu mengurus web calc-it-out". Tempo dan kurva utama diambil dari kode web Calc It Out. Nilai panel dan grafik disesuaikan untuk aplikasi ini.

| Saat | Gerakan | Lama |
|---|---|---|
| Aplikasi dibuka | Empat kartu dan grafik naik 9 px berurutan, tanpa memudar | 0,41 detik, jeda 45, 80 dan 115 milidetik |
| Aplikasi dibuka | Garis grafik muncul dari kiri ke kanan | 0,62 detik |
| Pindah halaman atau tab | Isi muncul dan naik 10 px | 0,36 detik |
| Tab Barang laku dibuka | Batang memanjang dari kiri | 0,45 detik |
| Panel dibuka | Panel bergeser 32 px dari kanan, latar meredup | 0,29 dan 0,22 detik |
| Panel ditutup | Panel dan latar memudar | 0,15 detik |
| Kursor di atas kartu atau tombol Lihat | Naik 2 px | 0,24 detik |
| Tombol ditekan | Mengecil ke 96,5%, kartu ke 98,5% | 0,24 detik |
| Kursor di atas grafik | Keterangan hari muncul | 0,18 detik |

- Satu kurva untuk gerakan masuk, tekan dan geser: `cubic-bezier(.18,.78,.22,1)`.
- Angka langsung terbaca saat aplikasi dibuka. Angka tidak dihitung naik dari nol.
- Pembukaan hanya terjadi sekali. Membuka dan menutup panel tidak mengulang gerakan kartu atau grafik.
- Tidak ada gerakan yang berulang terus.
- Semua gerakan mati bila Windows diatur mengurangi animasi.

## 6. Open Questions

Belum diberi ID agar tidak bertabrakan dengan register di cabang lain.

```
OPEN QUESTION: Apakah upah `work` termasuk pendapatan rata-rata profesi?
Context : FR-143 menyebut uang dari pemain lain dan Onee-sama. Upah adalah uang baru dari sistem dan tidak disebut.
Blocking: Tidak, tetapi perlu sebelum rumus dikunci
Options : Tidak termasuk, sesuai bunyi FR-143; termasuk; tampil terpisah
Impact  : Angka dapat menilai profesi miskin padahal upahnya cukup, atau menutupi barang yang tidak laku.
```
