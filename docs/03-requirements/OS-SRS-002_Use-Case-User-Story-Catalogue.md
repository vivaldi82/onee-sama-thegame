| Field | Nilai |
|---|---|
| Document ID | OS-SRS-002 |
| Title | Use Case & User Story Catalogue |
| Version | 1.8 |
| Status | Amended (disetujui PO lewat CR) |
| Owner | Vivaldi |
| Created | 2026-12-31 |
| Last Updated | 2027-01-01 |
| Approved By | Vivaldi (Product Owner), CR-016, CR-017, CR-020, CR-021, CR-022, CR-023 dan CR-024 |
| Approval Date | 2027-01-01 |
| Related ADR | — |
| Related CR | CR-005, CR-006, CR-007, CR-008, CR-009, CR-010, CR-012, CR-013, CR-016, CR-017, CR-020, CR-021, CR-022, CR-023, CR-024 |
| Supersedes | — |

# Katalog use case dan user story

[OS-SRS-001](OS-SRS-001_Software-Requirements-Specification.md) memuat kriteria uji. [OS-RTM-001](OS-RTM-001_Requirement-Traceability-Matrix.md) menghubungkan alur dengan sumber dan kontrol. Setiap percobaan mengikuti audit §6, termasuk pembacaan, penolakan dan pengulangan.

Menurut SEC-009 (OQ-116 dan OQ-121), setiap akun memiliki 5 kesempatan dalam 10 detik bergulir untuk command Discord lintas server dan aksi pemain yang mengubah data di situs. Membuka halaman, memilih jawaban cerita dan menekan tombol lanjutan command seperti konfirmasi beli tidak memakai jatah. Jika pemain mengeklik dua kali tombol yang sama, sistem memproses pilihannya sekali.

Setiap penolakan command masuk audit dan statistik FR-149. Command yang ditolak karena aturan permainan tetap memakai satu kesempatan. Hanya penolakan karena batas permintaan yang tidak memakai kesempatan. Sistem menyebut sisa waktu tunggu tanpa mengurangi energi, uang atau barang.

Panel admin memiliki jatah sendiri untuk 5 aksi yang mengubah data per akun dalam 10 detik bergulir. Staf tetap dapat bermain saat jatah panel habis dan tetap dapat bertindak di panel saat jatah pemain habis, selama jatah untuk tindakan tersebut tersedia. Membaca halaman panel tidak memakai jatah.

## Alur pemain

Acuan alur pemain adalah [GDD 1.13](../02-gdd/OS-GDD-001_Game-Design-Document.md). Status USULAN tetap mengikuti aturan asal. [CR-009](../15-change-requests/CR-009-keputusan-srs-kedua.md) dan [CR-010](../15-change-requests/CR-010-alat-gabungan-dan-blokir-penawar.md) berlaku pada alur terkait. Pada rilis pertama, UC-003 sampai UC-008, UC-011 dan UC-014 belum tersedia ([OS-MVP-001](../01-product/OS-MVP-001_MVP-Scope-Baseline.md)). Pemeriksaan pembuat memakai asal tercatat tanpa menyimpulkan independensi akun (GAME-830).

### UC-001 · Menempa perlengkapan lanjutan

Sebagai Blacksmith, saya ingin membuat perlengkapan presisi agar Jewelcraft dapat memakainya.

| Unsur | Rincian |
|---|---|
| Aktor | Blacksmith dan pemasok Miner serta Builder. |
| Prasyarat | Resep lanjutan tingkat 1 terbuka. Energi cukup, jeda berakhir dan tidak ada efek penghematan. |
| Alur utama | Di Discord, pemain memilih Tempa presisi, memilih logam dan tungku bengkel tahap lintas profesi buatan mitra, lalu menjalankan resep. Sistem memeriksa tiap unit dan menentukan mutu hasil. |
| Alternatif | Untuk memasok Alchemy, pemain menjalankan Tempa industri dengan jalur pemasok yang sama. |
| Kegagalan | Satu unit buatan sendiri atau struktur di bawah mutu minimum menggagalkan seluruh resep tanpa biaya atau nomor seri. |
| Hasil | Bahan terpakai dan struktur aus sesuai aturan produksi. Perlengkapan memiliki pembuat, tingkat, mutu dan seri. Energi, jeda dan EXP mengikuti satu pekerjaan. |
| FR terkait | FR-027, FR-028, FR-030, FR-036, FR-043, FR-049, FR-051, FR-052, FR-060 |

### UC-002 · Membeli paket di pasar

Sebagai pembeli, saya ingin memeriksa asal dan harga seluruh paket sebelum membayar.

| Unsur | Rincian |
|---|---|
| Aktor | Penjual dan pembeli berbeda. |
| Prasyarat | Stok bebas, tempat penawaran tersedia dan harga melebihi potongannya. |
| Alur utama | Penjual memasang paket. Sistem menyisihkan stok. Pembeli memeriksa isi, harga dan potongan, lalu membeli seluruh paket sebelum tenggat. |
| Alternatif | Penjual menarik paket yang belum laku atau membiarkannya kedaluwarsa. Stok kembali tanpa potongan. |
| Kegagalan | Pembelian sendiri (OQ-088), perubahan isi atau saldo bebas yang kurang menggagalkan pembelian tanpa pelunasan. |
| Hasil | Pembeli memperoleh paket utuh. Penjual menerima harga setelah potongan dan pemberitahuan bila diaktifkan. |
| FR terkait | FR-009, FR-018, FR-019, FR-020, FR-077, FR-078, FR-084 |

### UC-003 · Menawar barang langka

Sebagai penawar, saya ingin mengetahui kapan dana saya kembali tersedia bila pemain lain menawar lebih tinggi.

| Unsur | Rincian |
|---|---|
| Aktor | Penjual dan penawar lintas server. |
| Prasyarat | Barang langka berefek bebas ikatan. Penawar memiliki dana bebas yang cukup. |
| Alur utama | Penjual menetapkan harga awal. Tawaran pertama boleh menyamainya. Tawaran lebih tinggi membebaskan dana sebelumnya dan menyisihkan dana baru. Pada tenggat akhir, penawar tertinggi menang. |
| Alternatif | Tawaran sah sejak awal jendela akhir memperpanjang tenggat dari batas lama (OQ-089). Tanpa tawaran, barang kembali. Saat penjual atau pemenang dibekukan pada tenggat, barang dan dana menunggu penyelesaian sesuai SEC-008 (OQ-090). |
| Blokir penawar | Bila penawar tertinggi diblokir permanen sebelum tenggat dan penjual tetap aktif, tawaran gugur dan dana bebas. Lelang berlanjut dari harga awal dengan tenggat yang sama. Tawaran berikutnya mengikuti syarat tawaran pertama (FR-117, OQ-119). |
| Kegagalan | Penjual tidak boleh menawar sendiri. Untuk nilai sama, tawaran yang diterima kemudian tidak mengganti pemenang atau menahan dana kedua. |
| Hasil | Pemenang menerima barang sekali. Penjual menerima harga akhir setelah potongan lelang. Blokir permanen pada kasus tertunda mengembalikan barang dan dana kepada pemilik masing-masing. |
| FR terkait | FR-019, FR-021, FR-032, FR-080, FR-081, FR-117 |

### UC-004 · Menyepakati jual beli langsung

Sebagai penjual, saya ingin menyepakati barang dan bayaran dengan pembeli tertentu sebelum barang berpindah.

| Unsur | Rincian |
|---|---|
| Aktor | Penjual dan pembeli. |
| Prasyarat | Barang boleh diperdagangkan dan jatah transfer penjual cukup. |
| Alur utama | Penjual mengajukan barang dan harga. Saat usulan dibuat, sistem memeriksa agar hasil bersih penjual positif dan menutup biaya produksi acuan ditambah 5% dari biaya itu (FR-088, OQ-100). Kedua pihak memeriksa mitra, jenis, kondisi, jumlah dan bayaran lalu menyetujui isi yang sama. |
| Alternatif | Perubahan harga acuan tidak memicu pemeriksaan ulang. Bila isi usulan berubah, persetujuan lama gugur. Kedua pihak dapat menyetujui usulan baru. |
| Barang gabungan | Untuk perlengkapan atau struktur gabungan, gunakan biaya resep satu barang pada tahap dan tingkat warisan, tanpa memperhitungkan jumlah masukan atau mutu. Kalikan biaya dengan proporsi daya tahan yang tersisa. Tanpa tahap, biaya acuannya nol dan harga tetap harus melebihi biaya transfer (FR-088, OQ-118). |
| Kegagalan | Harga di bawah batas ditolak dengan keterangan harga minimum. Mitra yang menolak memilih dari daftar pendek, termasuk “tanpa alasan”, tanpa isian bebas (OQ-113). Penolakan atau kekurangan stok saat penyelesaian tidak memindahkan nilai. |
| Hasil | Barang berpindah dengan asal semula. Pembeli membayar harga penuh, penjual menanggung biaya transfer dan jatah keluar berkurang sekali. |
| FR terkait | FR-018, FR-019, FR-021, FR-088, FR-089 |

### UC-005 · Menerima lamaran pada sesi berikutnya

Sebagai penerima lamaran, saya ingin menjawab setelah kembali bermain tanpa harus menunggu pengirim hadir.

| Unsur | Rincian |
|---|---|
| Aktor | Dua pemain berbeda. |
| Prasyarat | Keduanya belum berpasangan. |
| Alur utama | Pengirim melamar melalui Discord. Penerima kembali pada sesi lain, memeriksa calon pasangan dan menyetujui permintaan yang masih berlaku. |
| Alternatif | Penerima dapat menolak dengan memilih alasan dari daftar termasuk “tanpa alasan” (OQ-113). Pengirim juga dapat menarik lamaran sebelum persetujuan. Keduanya tetap tanpa pasangan. |
| Kegagalan | Jika salah satu sudah menikah melalui permintaan lain, persetujuan yang terlambat gagal. |
| Hasil | Kedua profil menunjukkan hubungan, tanggal dan tier yang sama. Tidak ada biaya atau hak atas persediaan pasangan. |
| FR terkait | FR-009, FR-091, FR-092 |

### UC-006 · Menuntaskan ujian dua cabang

Sebagai peserta ujian level 50, saya ingin menyelesaikan dua cabang pada sesi berbeda agar dapat menunggu pasokan yang kurang.

| Unsur | Rincian |
|---|---|
| Aktor | Pemain dengan profesi aktif dan Onee-sama. |
| Prasyarat | Ujian level 50 terbuka. Peserta memiliki lisensi Intermediate. |
| Alur utama | Peserta menyelesaikan pekerjaan ujian lanjutan tingkat 1 pada satu cabang di Discord. Setelah progres tersimpan, ia kembali dan menuntaskan cabang kedua memakai pasokan mitra. |
| Alternatif | Urutan cabang boleh dibalik. Pergantian hari atau pekan mempertahankan pekerjaan yang sudah sah. |
| Kegagalan | Masukan buatan peserta yang kembali lewat perantara menggagalkan pekerjaan sebelum pemakaian. Mengulang cabang pertama tidak meluluskan ujian. |
| Hasil | Peserta mendapat Advance dan EXP ujian sekali. EXP tertahan berlaku sampai gerbang berikutnya. Resep tingkat 2 tetap mensyaratkan level yang sesuai. |
| FR terkait | FR-027, FR-050, FR-052, FR-070, FR-071, FR-102 |

### UC-007 · Menghadapi boss bersama

Sebagai pembuat party, saya ingin anggota menyiapkan pasokan masing-masing sebelum saya memulai pertarungan.

| Unsur | Rincian |
|---|---|
| Aktor | Pembuat party dan anggota. |
| Prasyarat | Setiap peserta memiliki profesi aktif dan setidaknya satu profesi bertingkat Advance atau lebih tinggi. Energi dan pasokan mitra dari lima profesi mencukupi. |
| Alur utama | Anggota menyetujui ajakan dan memilih pasokan sendiri. Setelah semua siap, pembuat memulai di Discord sebelum tenggat. Sistem memeriksa ulang peserta dan menentukan satu hasil bersama dengan merata-ratakan pengaruh mutu dan tambahan peluang masing-masing anggota, lalu membatasi peluang akhir pada nilai maksimum (OQ-106). |
| Alternatif | Pemain dapat bertarung sendiri. Bila party kalah, biaya tetap berlaku dan tidak ada hadiah. Peluang berikutnya mengikuti riwayat kekalahan tiap peserta. |
| Kegagalan | Pemain yang menolak ajakan memilih alasan dari daftar termasuk “tanpa alasan” (OQ-113). Party yang belum mulai pada tenggat bubar meski lengkap. Jika satu anggota kehilangan kelayakan sebelum mulai, semua batal tanpa biaya (OQ-105). |
| Hasil | Setiap peserta menanggung biaya pertarungan. Jika menang, semua mendapat bahan langka sama banyak. Satu undian tambahan yang berhasil memberi satu barang berefek per anggota (OQ-107). |
| FR terkait | FR-070, FR-130, FR-131, FR-132, FR-133, FR-134, FR-135, FR-136 |

### UC-008 · Membuat Mahakarya

Sebagai pembuat Legendary, saya ingin menampilkan karya bersama nama para pemasoknya di profil.

| Unsur | Rincian |
|---|---|
| Aktor | Pembuat, pemasok dan Onee-sama. |
| Prasyarat | Profesi aktif sudah Legendary. Bahan langka dan hasil mitra dari kelima profesi tersedia. |
| Alur utama | Pembuat memilih cabang di Discord, melengkapi kedua jalur wajib dan pasokan profesi lain, lalu membuat karya. Sistem memeriksa asal tiap unit, memakai bahan dan mengauskan alat masukan. |
| Alternatif | Pembuat dapat memperoleh bahan langka melalui quest tanpa bertarung. Satu mitra boleh memasok beberapa profesi. |
| Kegagalan | Satu profesi hilang atau satu asal tidak terbukti menggagalkan pembuatan tanpa konsumsi, seri atau pengakuan. |
| Hasil | Onee-sama mengakui karya berseri yang terikat pada pembuat. Profil memuat mutu dan pemasok. Pembuatan tidak memakai energi atau jeda. Barang langka terpasang tidak memberi efek atau aus (OQ-108). |
| FR terkait | FR-070, FR-137, FR-138, FR-139, FR-140, FR-141 |

### UC-009 · Membeli alat untuk praktik

Sebagai pemain, saya ingin mengetahui akibat pengikatan alat sebelum memakainya untuk praktik.

| Unsur | Rincian |
|---|---|
| Aktor | Pembeli dan penjual. |
| Prasyarat | Quest pemula selesai dan profesi aktif. Hitungan kerja, energi dan dana cukup. Ada penawaran satuan alat layak dari profesi lain buatan mitra. |
| Alur utama | Di Discord, pembeli memilih praktik, memeriksa harga dan biaya hitungan, lalu menyetujui unit dan ikatan permanen. Sistem memeriksa kembali syarat sebelum melunasi pembelian. |
| Alternatif | Pembeli dapat memilih pembelian biasa. Alat tetap bebas dan tidak memberi EXP praktik. |
| Kegagalan | Jika harga, unit atau biaya hitungan berubah, praktik batal tanpa pelunasan, ikatan atau biaya kegiatan. |
| Hasil | Penjual menerima hasil bersih. Alat tetap utuh di ruang belajar. Hitungan, energi, jeda dan EXP pemain mengikuti satu praktik tanpa EXP profesi. |
| FR terkait | FR-003, FR-004, FR-026, FR-075 |

### UC-026 · Mengisi titipan Onee-sama

Sebagai pemain, saya ingin mengisi titipan hari ini agar memperoleh EXP dan menaikkan benda koleksi pilihan saya.

| Unsur | Rincian |
|---|---|
| Aktor | Pemain dan pembuat barang yang berbeda. |
| Prasyarat | Quest pemula selesai dan titipan hari ini belum diisi. |
| Alur utama | Pemain membaca profesi, tahap dan jumlah yang diminta, membeli barangnya di pasar bila belum punya, memilih benda koleksi, lalu menyerahkan barang. |
| Alternatif | Bila profesi yang diminta tidak memiliki penawaran, pemain berganti profesi tanpa biaya. Bila tahapnya tidak tersedia, pemain menyerahkan tahap lain. Titipan boleh dilewati. |
| Kegagalan | Barang Toko, terikat, buatan sendiri atau alat terpakai ditolak dan tetap dimiliki. |
| Hasil | Barang keluar dari peredaran. EXP dan satu tingkat koleksi diterima sekali, tanpa uang. |
| FR terkait | FR-018, FR-068, FR-078, FR-159 |

### UC-027 · Berbelanja di Toko Onee-sama

Sebagai pemain, saya ingin memilih sendiri apa yang saya beli agar uang saya menjadi EXP atau tampilan profil.

| Unsur | Rincian |
|---|---|
| Aktor | Pemain. |
| Prasyarat | Saldo bebas cukup dan jatah hari itu masih ada. |
| Alur utama | Pemain memilih bekal belajar, benda koleksi bulan ini atau hiasan profil, memeriksa harga dan sisa jatah, lalu membeli. |
| Alternatif | Benda yang sudah dimiliki naik satu tingkat. |
| Kegagalan | Jatah habis, tingkat sudah penuh, hiasan sudah dimiliki atau saldo kurang menggagalkan pembelian tanpa biaya. |
| Hasil | Uang keluar dari ekonomi sekali. Bekal memberi EXP profesi aktif. Koleksi dan hiasan terikat pada akun dan hanya mengubah tampilan. |
| FR terkait | FR-021, FR-022, FR-068, FR-160 |

## Fungsi web admin

Sumber seluruh alur berikut ialah [OQ-005 dan Catatan Keputusan OQ-007](../00-project/OS-OQ-001_Open-Questions-Register.md). OQ-109 sampai OQ-112 memperinci fungsi terkait. Setiap aktor memerlukan sesi sah dan izin untuk tindakan yang diminta (SEC-002 dan SEC-003). Semua alur dijalankan di aplikasi Owner setelah login Discord dan PIN (SEC-010, SEC-011, CR-016). Pada rilis pertama aktornya hanya Owner. Alur untuk staf lain berlaku saat panel staf di situs dibuat. Pemilik juga mengikuti UC-021 untuk perubahan nilai atau hak akses. Rincian izin mengikuti Phase 9.

### UC-010 · Memeriksa kesehatan ekonomi

Sebagai peninjau ekonomi, saya ingin membandingkan peredaran uang dengan kegiatan pasar dan profesi.

| Unsur | Rincian |
|---|---|
| Aktor | Staf berwenang. |
| Prasyarat | Peninjau sudah masuk ke aplikasi Owner dengan izin dashboard. |
| Alur utama | Staf membuka dashboard, membaca jumlah uang beredar, lalu membandingkan uang masuk dan keluar per hari dengan harga rata-rata barang di pasar. |
| Alternatif | Staf memeriksa tiap profesi selama 7 hari permainan terakhir. Akun aktif menjalankan sedikitnya satu pekerjaan. Pendapatan rata-rata ialah jumlah uang yang diterima dari pemain lain dan Onee-sama selama periode itu dibagi jumlah pemain aktif di profesi yang sama (OQ-109, OQ-117). Pekerjaan dan uang masuk ke profesi yang aktif saat kejadian, dan profesi tanpa pemain aktif menampilkan “belum ada data” (OQ-122). Harga rata-rata barang dihitung dari pembelian penawaran pasar dalam periode yang sama (OQ-123, FR-143). Pembacaan lain pada dashboard: perputaran uang antarpemain, barang buatan yang laku per profesi dan uang di 10% pemain teratas, beserta arti dan perubahannya (CR-020). |
| Kegagalan | Jika izin dicabut, permintaan berikutnya tidak mengungkap data panel. |
| Hasil | Staf memperoleh indikator tanpa perubahan saldo atau stok pemain. |
| FR terkait | FR-143 |

### UC-011 · Mengubah jeda event

Sebagai pemilik bot, saya ingin mengatur jeda antarpermintaan pengelola event tanpa mengubah jeda yang sedang berjalan.

| Unsur | Rincian |
|---|---|
| Aktor | Pemilik bot. |
| Prasyarat | Pemilik telah memeriksa pengaturan dan jeda yang berlaku. |
| Alur utama | Pemilik memilih `JEDA_EVENT`, memasukkan nilai baru dan menuntaskan UC-021. Ia memeriksa kembali nilai yang tersimpan. |
| Alternatif | Pemilik dapat meninjau semua pengaturan tanpa perubahan. Angka ekonomi lain tetap melalui CR (OQ-110). |
| Kegagalan | Perubahan langsung oleh pengelola event atau perubahan langsung angka lain ditolak. |
| Hasil | Bila permintaan masih aktif, nilai baru menentukan jeda setelah permintaan itu berakhir. Bila jeda bersama sudah berjalan, jeda itu tetap memakai nilai lama dan nilai baru berlaku setelah event berikutnya (OQ-103). |
| FR terkait | FR-144, FR-121, FR-086, FR-006 |

### UC-012 · Mengoreksi saldo

Sebagai pemilik bot, saya ingin memulihkan selisih uang yang terbukti sambil mempertahankan riwayat awal.

| Unsur | Rincian |
|---|---|
| Aktor | Pemilik bot dan pelaksana berwenang. |
| Prasyarat | Akun sasaran dan selisih sudah diperiksa melalui UC-019. |
| Alur utama | Pemilik menyetujui koreksi. Pelaksana memeriksa akun dan jumlah, menuntaskan UC-021, lalu mencocokkan saldo baru dengan entri kompensasi. |
| Alternatif | Untuk kelebihan terbukti, pelaksana menarik selisih dari saldo tersedia. |
| Kegagalan | Jika dana kurang atau persetujuan tidak sesuai, tidak ada koreksi sebagian. Staf meninjau perpindahan berikutnya. |
| Hasil | Hanya saldo sasaran berubah sebesar selisih yang disetujui. Entri lama tetap utuh. |
| FR terkait | FR-145, FR-005, FR-006, FR-120 |

### UC-013 · Memulihkan persediaan

Sebagai pelaksana koreksi, saya ingin mengembalikan barang hilang dengan identitas dan kondisi yang terbukti.

| Unsur | Rincian |
|---|---|
| Aktor | Pemilik bot dan pelaksana berwenang. |
| Prasyarat | Bukti menunjukkan unit dan jumlah yang hilang atau berlebih pada akun sasaran. |
| Alur utama | Pemilik menyetujui koreksi atas kehilangan. Pelaksana mencocokkan unit, menyelesaikan UC-021 dan memeriksa stok serta entri kompensasi. |
| Alternatif | Untuk kelebihan terbukti, pelaksana mengikuti persetujuan pemilik dan UC-021 yang sama sebelum menarik unit. Jika stok kurang, tidak ada penarikan sebagian (FR-006). |
| Kegagalan | Penggantian sasaran atau unit tanpa persetujuan baru gagal walaupun barang sejenis. |
| Hasil | Asal, tahap, seri bila ada dan kondisi dipertahankan. Pemulihan tidak memberi bukti kerja atau hak klaim baru. |
| FR terkait | FR-146, FR-006, FR-120, FR-123 |

### UC-014 · Mengelola peran staf

Sebagai pemilik bot, saya ingin memberikan dan mencabut kewenangan seorang staf sesuai tugasnya.

| Unsur | Rincian |
|---|---|
| Aktor | Pemilik bot dan akun staf sasaran. |
| Prasyarat | Pemilik telah menentukan akun dan peran. |
| Alur utama | Pemilik memilih akun, memberikan peran melalui UC-021 dan memeriksa tindakan yang tersedia bagi penerima. |
| Alternatif | Pemilik mencabut peran melalui pengaman yang sama. Permintaan berikutnya memakai izin terbaru meski sesi belum berakhir. |
| Kegagalan | Staf tanpa izin tidak dapat menambah hak sendiri atau hak orang lain. |
| Hasil | Hanya kewenangan akun dan peran yang dipilih berubah. Tindakan pemilik masuk log. |
| FR terkait | FR-147, FR-006, FR-119, FR-148 |

### UC-015 · Menelusuri tindakan staf dan pemilik

Sebagai peninjau, saya ingin membedakan percobaan koreksi dari perubahan yang benar-benar terjadi.

| Unsur | Rincian |
|---|---|
| Aktor | Peninjau log berwenang. |
| Prasyarat | Ada aktivitas staf atau pemilik yang hendak diperiksa. |
| Alur utama | Peninjau membuka log, mencocokkan pelaku dan sasaran setiap tahap, lalu membandingkan hasil dengan koreksi yang terlaksana. |
| Alternatif | Bila konfirmasi terkirim dua kali, peninjau dapat membedakan kedua percobaan dari satu perubahan. |
| Kegagalan | Permintaan setelah izin dicabut tidak mengirim catatan. Upaya mengubah log tidak mengubah riwayat. |
| Hasil | Peninjau mengetahui tindakan dan hasilnya. Akses audit di luar fungsi ini tetap menunggu OQ-011. |
| FR terkait | FR-148, FR-119, FR-006 |

### UC-016 · Memeriksa statistik pemain

Sebagai peninjau, saya ingin melihat berapa kali seorang pemain memakai tiap perintah sejak mulai bermain.

| Unsur | Rincian |
|---|---|
| Aktor | Staf berwenang. |
| Prasyarat | Akun yang akan diperiksa sudah diketahui. |
| Alur utama | Staf memilih pemain, membuka statistik dan memeriksa hitungan tiap perintah lintas server, termasuk pembacaan dan perintah yang ditolak (OQ-109). |
| Alternatif | Staf beralih ke pemain lain untuk memeriksa hitungan akun itu secara terpisah. |
| Kegagalan | Izin membaca profil saja tidak cukup bila staf tidak memiliki izin statistik. Sistem tidak mengirim hitungan. |
| Hasil | Hitungan sepanjang waktu mengikuti akun pilihan dan tidak dimulai ulang saat hari atau pekan berganti. |
| FR terkait | FR-149 |

### UC-017 · Mengaktifkan dan mengakhiri maintenance

Sebagai pengelola layanan, saya ingin menghentikan aksi baru sementara pekerjaan yang sudah berjalan diselesaikan.

| Unsur | Rincian |
|---|---|
| Aktor | Staf berwenang dan pemain yang terdampak. |
| Prasyarat | Staf telah memeriksa status awal. Untuk mengaktifkan maintenance, status harus nonaktif. Untuk mengakhirinya, status harus aktif. |
| Alur utama | Staf mengaktifkan maintenance melalui UC-021 dan memeriksa status. Aksi berjalan selesai, pemain mendapat pemberitahuan saat aksi baru ditolak dan staf tetap dapat memakai panel. Keluhan dan banding tetap diterima, lalu diputus setelah maintenance berakhir (CR-017). |
| Alternatif | Dari keadaan aktif, staf menonaktifkan maintenance dengan pengaman yang sama dan memeriksa status kembali. |
| Kegagalan | Tanpa kewenangan atau konfirmasi lengkap, status tidak berubah. |
| Hasil | Tenggat lelang, party, temuan dan permintaan bertambah sebesar durasi maintenance (OQ-111). Sisa waktu cerita, penawaran pasar, spesialti aktif dan musim ikut berhenti lalu berlanjut (OQ-125). Waktu yang sama juga berhenti saat layanan terputus lebih dari `BATAS_SINYAL` (OQ-127). Pengulangan keputusan tidak membalikkan status. |
| FR terkait | FR-150, FR-006 |

### UC-018 · Mencari dan memeriksa profil

Sebagai staf, saya ingin membedakan pemain bernama sama agar kasus ditangani pada akun yang tepat.

| Unsur | Rincian |
|---|---|
| Aktor | Staf berwenang. |
| Prasyarat | Staf mengetahui nama atau ID Discord pemain. |
| Alur utama | Staf mencari nama, membedakan akun pada daftar kecocokan, lalu membuka profil yang dipilih. |
| Alternatif | Jika sudah mengetahui ID Discord, staf mencari langsung berdasarkan ID tersebut. |
| Kegagalan | Tanpa kecocokan, tidak ada profil yang dikembalikan. Tanpa izin, data admin tidak ditampilkan. |
| Hasil | Staf melihat saldo, barang, progres, sanksi dan riwayat sesuai kewenangannya untuk akun itu saja (OQ-112). |
| FR terkait | FR-151, FR-119 |

### UC-019 · Membaca ledger pemain

Sebagai pemeriksa, saya ingin mencocokkan transaksi dan kompensasi tanpa mengubah riwayat pemain.

| Unsur | Rincian |
|---|---|
| Aktor | Pembaca ledger berwenang. |
| Prasyarat | Akun pemain sudah ditentukan. |
| Alur utama | Pemeriksa membuka riwayat akun, menelusuri entri terkait dan mencocokkan perubahan dengan transaksi asal. |
| Alternatif | Setelah koreksi sah, pemeriksa membaca ulang riwayat dan membandingkan entri kompensasi dengan selisih awal. |
| Kegagalan | Upaya menyunting atau menghapus entri gagal. Pencabutan akses menghentikan pembacaan berikutnya. |
| Hasil | Riwayat hanya memuat entri pemain terpilih. Pembacaan tidak mengubah entri. |
| FR terkait | FR-005, FR-145 |

### UC-020 · Membatasi akun sementara

Sebagai moderator, saya ingin menahan perpindahan nilai yang bermasalah selama pemeriksaan.

| Unsur | Rincian |
|---|---|
| Aktor | Moderator atau pemilik bot. |
| Prasyarat | Ada bukti nilai bermasalah masih dapat berpindah dan akun sasaran sudah diperiksa. |
| Alur utama | Pelaksana memilih akun, menetapkan pembekuan melalui UC-021 dan memeriksa status. Jika dugaan tidak terbukti, ia mencabut pembekuan melalui UC-021. |
| Alternatif | Untuk pelanggaran terbukti, pelaksana menjatuhkan penangguhan sesuai urutan sanksi. Setiap hari sanksi berlangsung 24 jam sejak keputusan. Mulai pelanggaran keempat akun tetap dibekukan sambil menunggu keputusan pemilik. Jika pemilik tidak memblokirnya, penangguhan berlangsung 30 hari (OQ-102). |
| Kegagalan | Bila pelaksana kehilangan izin sebelum konfirmasi akhir, pembatasan yang diajukan tidak berlaku. |
| Hasil | Pembatasan mengikuti akun lintas server. Profil tetap dapat dibaca. Akhir satu pembatasan tidak membatalkan pembatasan lain. |
| FR terkait | FR-152, FR-006, FR-115, FR-116 |

### UC-021 · Mengesahkan perubahan nilai atau hak akses

Sebagai pelaksana, saya ingin memeriksa sasaran dan alasan sebelum perubahan berlaku.

| Unsur | Rincian |
|---|---|
| Aktor | Staf berwenang atau pemilik bot. |
| Prasyarat | Tindakan dan sasaran jelas. Untuk koreksi, pemilik sudah menyetujui selisih yang terbukti. |
| Alur utama | Pelaksana memberi alasan dan menjalankan konfirmasi pertama. Keadaan masih tetap. Pelaksana memeriksa kembali tindakan lalu menyelesaikan konfirmasi kedua. Untuk koreksi uang atau barang dan blokir permanen, konfirmasi kedua memakai PIN (SEC-011). |
| Alternatif | Jika berhenti setelah langkah pertama, pelaksana belum mengubah nilai atau hak. |
| Kegagalan | Alasan kosong, perubahan sasaran, sesi berakhir atau pelaku berbeda menggagalkan penyelesaian. |
| Hasil | Hanya perubahan yang diperiksa berlaku sekali. Log membedakan pelaku dan hasil setiap tahap, termasuk saat pemilik bertindak. |
| FR terkait | FR-006, FR-148 |

### UC-022 · Mematikan satu fitur

Sebagai Owner, saya ingin menghentikan satu fitur yang bermasalah tanpa menghentikan seluruh permainan.

| Unsur | Rincian |
|---|---|
| Aktor | Owner. |
| Prasyarat | Fitur aktif dan memiliki tombol (OQ-126). |
| Alur utama | Owner memilih fitur, membaca daftar fitur yang terdampak dan menuntaskan UC-021. Aksi baru pada fitur itu ditolak dengan pemberitahuan. |
| Alternatif | Setelah masalah selesai, Owner menyalakan fitur lewat UC-021. Tenggat berlanjut dari sisa waktunya. |
| Kegagalan | Bila konfirmasi tidak dituntaskan, status fitur tetap. |
| Hasil | Aksi yang sudah berjalan selesai. Uang dan barang yang tersisih tetap aman. Pemilik tanpa pembatasan akun dapat menarik penawaran atau permintaannya di luar maintenance. |
| FR terkait | FR-153, FR-006, FR-148 |

### UC-023 · Menyetujui server

Sebagai Owner, saya ingin menentukan server mana yang boleh memakai bot selama masa uji.

| Unsur | Rincian |
|---|---|
| Aktor | Owner dan pemilik server. |
| Prasyarat | Server dikenal dan belum disetujui. |
| Alur utama | Owner menyetujui server lewat UC-021. Pemilik server mengundang bot, lalu bot memeriksa kedua syarat dan tetap di server. |
| Alternatif | Owner mencabut persetujuan lewat UC-021. Bot memberi pesan bila dapat, lalu keluar. |
| Kegagalan | Bila server belum disetujui atau pengundang bukan pemiliknya, bot memberi pesan lalu keluar tanpa membuat data permainan. |
| Hasil | Hanya server yang disetujui memakai bot. Data pemain tidak terhapus oleh pencabutan. |
| FR terkait | FR-154, FR-006, FR-148 |

### UC-024 · Memasang quest Onee-sama

Sebagai Owner, saya ingin memasang permintaan atas nama Onee-sama dari panel.

| Unsur | Rincian |
|---|---|
| Aktor | Owner dan pemain pemenuh. |
| Prasyarat | Anggaran pekan cukup dan hadiah termasuk jenis yang diizinkan. |
| Alur utama | Owner mengisi permintaan, hadiah, kuota dan tenggat, lalu menuntaskan UC-021. Permintaan tampil di situs dan Discord. |
| Alternatif | Owner membatalkan permintaan lewat UC-021. Hadiah yang sudah diterima tetap. |
| Kegagalan | Anggaran yang kurang atau hadiah terlarang menggagalkan pemasangan tanpa memakai anggaran. |
| Hasil | Pemenuhan mengikuti kuota dan tenggat. Isi tidak dapat diubah setelah dipasang. |
| FR terkait | FR-155, FR-006, FR-085, FR-086, FR-087 |

### UC-025 · Memutus keluhan dan sanksi

Sebagai Owner, saya ingin meninjau keluhan, pelanggaran dan banding di satu halaman agar setiap kasus mendapat keputusan yang tercatat.

| Unsur | Rincian |
|---|---|
| Aktor | Owner dan pemain yang mengirim keluhan atau banding. |
| Prasyarat | Kasus sudah masuk, atau pelanggaran sudah terbukti. |
| Alur utama | Owner membuka kasus, memeriksa riwayat pemain, memilih keputusan dan menuntaskan UC-021. |
| Alternatif | Untuk kehilangan yang terbukti, Owner melanjutkan ke UC-012 atau UC-013. Banding yang dikabulkan mengakhiri sanksi. |
| Kegagalan | Bila bukti atau konfirmasi kurang, status akun dan kasus tetap. Selama maintenance, kasus dapat dibaca tetapi belum dapat diputus. |
| Hasil | Kasus memiliki satu keputusan beserta alasannya, dan sanksi mengikuti urutan pelanggaran. |
| FR terkait | FR-158, FR-006, FR-116, FR-117, FR-118, FR-145, FR-146, FR-148 |

### UC-028 · Memeriksa dugaan akun ganda

Sebagai Owner, saya ingin melihat akun yang diduga dipasok akun ganda beserta buktinya agar saya dapat membedakannya dari keluarga atau teman yang bermain bersama.

| Unsur | Rincian |
|---|---|
| Aktor | Owner. |
| Prasyarat | Pemeriksaan harian sudah selesai. |
| Alur utama | Owner membuka daftar, memilih kasus, membaca alasan dan transaksi tiap pemasok, memilih akun yang terbukti melanggar, lalu menuntaskan UC-021. |
| Alternatif | Owner menutup kasus dengan alasan, atau membekukan perubahan nilai selama pemeriksaan lewat UC-020. Nilai yang terbukti berpindah dikoreksi lewat UC-012 atau UC-013. |
| Kegagalan | Bila bukti atau konfirmasi kurang, status semua akun tetap. Golongan dugaan saja tidak membuka pilihan blokir permanen. |
| Hasil | Akun pemasok yang dipilih diblokir permanen dan akun utama dikenai sanksi menurut urutannya, atau kasus tertutup beserta alasannya. |
| FR terkait | FR-161, FR-006, FR-115, FR-116, FR-117, FR-118, FR-158 |
