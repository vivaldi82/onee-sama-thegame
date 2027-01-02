| Field | Nilai |
|---|---|
| Document ID | OS-GDD-002 |
| Title | Onee-sama Rule Index |
| Version | 1.15 |
| Status | Amended (disetujui PO lewat CR) |
| Owner | Vivaldi |
| Created | 2026-12-22 |
| Last Updated | 2027-01-02 |
| Approved By | Vivaldi (Product Owner), CR-018, CR-021, CR-022, CR-023, CR-024, CR-025 dan CR-019 |
| Approval Date | 2027-01-02 |
| Related ADR | — |
| Related CR | CR-001, CR-002, CR-003, CR-004, CR-005, CR-006, CR-007, CR-008, CR-009, CR-010, CR-011, CR-018, CR-019, CR-021, CR-022, CR-023, CR-024, CR-025 |
| Supersedes | OS-GDD-002 1.1 |

# Rule Index

Daftar seluruh aturan `GAME-###` di [OS-GDD-001](OS-GDD-001_Game-Design-Document.md). Teks yang berlaku ada di bab. Kolom ringkasan hanya memuat kalimat pertama dan perlu dibuat ulang setelah bab berubah.

Status "USULAN" berarti seluruh atau sebagian aturan itu adalah rincian susunan AI. Label menunjukkan asal rincian. Persetujuan mengikuti GDD 1.0 dan CR yang tercantum pada versi berlaku. "Tanpa label" berarti bab tidak menandainya sebagai usulan. Bab 13 tetap draf Post-MVP dan tidak ikut disetujui sebagai baseline.

Jumlah: 561 aturan, 299 di antaranya memuat usulan.

[CR-006](../15-change-requests/CR-006-bonus-kit-exp-builder.md) mengubah kalimat setelah ringkasan. Lihat [GAME-153](04-item.md) untuk pengecualian EXP resep tambahan Builder dan [GAME-236](06-job.md) untuk syarat konsumsi kit. [CR-007](../15-change-requests/CR-007-bonus-cerita-saat-pembekuan.md) menambah penahanan bonus pada [GAME-235](06-job.md). [CR-008](../15-change-requests/CR-008-keputusan-srs-30-desember.md) menambah kalimat setelah ringkasan pada GAME-059, GAME-178, GAME-233, GAME-234, GAME-458 dan GAME-686. [CR-009](../15-change-requests/CR-009-keputusan-srs-kedua.md) menambah GAME-580 dan kalimat setelah ringkasan pada 26 aturan yang mencantumkannya sebagai rujukan. [CR-010](../15-change-requests/CR-010-alat-gabungan-dan-blokir-penawar.md) menambah satu baris pada tabel biaya GAME-580 dan kalimat setelah ringkasan pada GAME-821. [CR-011](../15-change-requests/CR-011-perlengkapan-kerja-lima-profesi.md) mengubah kalimat setelah ringkasan pada GAME-236, GAME-237 dan GAME-250. [CR-018](../15-change-requests/CR-018-peluang-dan-urutan-cerita.md) menambah kalimat setelah ringkasan pada GAME-232. [CR-021](../15-change-requests/CR-021-titipan-harian-dan-upah-menyesuaikan.md) mengganti GAME-063 dan GAME-064, menambah GAME-706 sampai GAME-715, serta mengubah kalimat setelah ringkasan pada GAME-444, GAME-445, GAME-522 dan GAME-550. [CR-022](../15-change-requests/CR-022-deteksi-dan-sanksi-akun-ganda.md) mengubah GAME-801, menambah kalimat setelah ringkasan pada GAME-805, GAME-814, GAME-819 dan GAME-822, serta menambah GAME-825 sampai GAME-831. [CR-023](../15-change-requests/CR-023-penutupan-celah-uang.md) mengubah kalimat setelah ringkasan pada GAME-155, GAME-466, GAME-522, GAME-553, GAME-554 dan GAME-715. [CR-024](../15-change-requests/CR-024-ukuran-quest-toko-dan-koleksi.md) menambah kalimat setelah ringkasan pada GAME-442, GAME-539, GAME-709 dan GAME-712. [CR-025](../15-change-requests/CR-025-pilihan-permintaan-dan-koleksi-penuh.md) menambah kalimat setelah ringkasan pada GAME-553 dan GAME-709. [CR-019](../15-change-requests/CR-019-hadiah-tujuh-hari-di-dua-kanal.md) menambah kalimat setelah ringkasan pada GAME-700.

## Bab 01 · Player

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-001 | Pemain menjalankan aksi permainan tanpa harus hadir bersamaan dengan mitranya. | Tanpa label | OQ-021 |
| GAME-002 | Akun Discord yang sama mengakses profil, progres, saldo dan persediaan yang sama dari setiap server tempat ia bermain. | Tanpa label | OQ-001 |
| GAME-003 | Pemain dapat melihat profil sendiri dan profil pemain lain, termasuk galeri, poin koleksi dan perabot yang dipajang. | USULAN | CR-005, OQ-013 |
| GAME-004 | Bahasa awal pemain adalah bahasa Indonesia. | Tanpa label | OQ-020 |
| GAME-005 | Sebelum memilih profesi, pemain dapat melihat pilihan profesi dan konsumen hasil dasarnya. | Tanpa label | — |
| GAME-006 | Pemain dengan saldo kosong tetap dapat memilih profesi. | Tanpa label | — |
| GAME-007 | Pemain baru tidak dapat menjadi sasaran pencurian. | Tanpa label | — |
| GAME-008 | Permintaan bekerja tanpa profesi aktif gagal tanpa mengurangi persediaan atau energi. | Tanpa label | — |
| GAME-009 | Bab 06 menentukan profesi aktif yang tampil pada profil dan progres yang dapat digunakan. | Tanpa label | — |
| GAME-010 | Membuka profil tidak dihitung sebagai aksi bermakna dalam Session Model Bab 10. | Tanpa label | — |
| GAME-011 | Pemain yang tidak mengikuti pencurian atau kompetisi tetap dapat mencapai endgame dan tidak dapat menjadi sasaran kegiatan tersebut. | Tanpa label | OQ-026 |
| GAME-012 | Klik ganda saat memulai permainan menghasilkan satu profil dengan hak awal yang sama. | Tanpa label | — |
| GAME-013 | Jika pilihan profesi pertama tiba bersamaan dari beberapa server, hanya pilihan yang berhasil berlaku untuk bonus Bab 06. | Tanpa label | — |
| GAME-014 | Masuk kembali atau berganti server tidak memperbarui hak pemain baru maupun hadiah periode berjalan yang sudah diambil. | Tanpa label | — |
| GAME-015 | DEPRECATED. | Tanpa label | — |
| GAME-016 | Pemain memiliki EXP pemain yang tercatat terpisah dari EXP setiap profesi. | Tanpa label | — |
| GAME-017 | Pemain dapat mencatat tanggal dan bulan ulang tahunnya tanpa tahun lahir. | USULAN | OQ-009a, OQ-049 |
| GAME-018 | Tanggal ulang tahun baru berlaku untuk hadiah setelah `MASA_TUNGGU_ULTAH` dan hanya dapat diganti lagi setelah setahun sejak perubahan terakhir, sehingga pemain tidak dapat membuat ulang tahun kapan saja. | USULAN | CR-008, CR-009, OQ-049, OQ-078, OQ-099 |
| GAME-019 | Keluar dari server terakhir tidak menghapus progres, dan penawaran serta permintaan yang terbuka tetap mengikuti syarat semula. | Tanpa label | OQ-009a, OQ-038 |

## Bab 02 · Currency

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-041 | Semua saldo, harga, biaya dan pembayaran dinyatakan dalam bilangan bulat pada satuan mata uang terkecil. | Tanpa label | — |
| GAME-042 | Dalam jual beli yang selesai, pembeli membayar harga yang disepakati dan penjual menerima harga itu setelah memperhitungkan biaya yang berlaku pada masing-masing pihak. | Tanpa label | — |
| GAME-043 | Memasang penawaran tidak menghasilkan pendapatan bagi penjual. | Tanpa label | — |
| GAME-044 | Jika saldo tersedia tepat sebesar seluruh kewajiban pembeli, pembayaran dapat menghabiskan saldo hingga nol. | Tanpa label | — |
| GAME-045 | Saldo nol tidak dapat membiayai pembayaran positif. | Tanpa label | — |
| GAME-046 | Jika `SALDO_MAKSIMUM` berlaku, penerimaan tepat hingga batas diperbolehkan dan penerimaan yang melampauinya ditolak seluruhnya. | Tanpa label | — |
| GAME-047 | Sistem menolak jumlah pembayaran negatif atau pecahan tanpa membulatkan masukan pemain. | Tanpa label | — |
| GAME-048 | Jika saldo tersedia tidak mencukupi, kedua pihak mempertahankan uang dan barang semula. | Tanpa label | — |
| GAME-049 | Bab 14 dan 15 menyelesaikan pembayaran bersama penyerahan barang. | Tanpa label | — |
| GAME-050 | Habisnya bahan atau rusaknya perlengkapan di Bab 04–05 tidak dengan sendirinya mengurangi saldo. | Tanpa label | — |
| GAME-051 | Klik ganda pada pembayaran yang sama hanya menghasilkan satu debit dan satu pelunasan. | Tanpa label | — |
| GAME-052 | Jika pembelian serentak memakai saldo yang sama, total pembayaran yang berhasil tidak melampaui saldo tersedia. | Tanpa label | — |
| GAME-053 | Peredaran uang kembali ke akun asal melalui akun lain tidak menghasilkan tambahan uang atau hak hadiah baru. | Tanpa label | OQ-030 |
| GAME-054 | Pengulangan klaim imbalan uang yang sama, termasuk lintas server dalam periode yang sama, tidak menambah saldo lagi. | Tanpa label | — |
| GAME-055 | Quest pemula menjadi sumber uang pertama bagi pemain baru. | Tanpa label | OQ-037 |
| GAME-056 | Command `work` yang berhasil menambah uang baru ke saldo pelaksana sebesar `UPAH_PER_ENERGI` dikali energi yang terpakai. | USULAN | OQ-037 |
| GAME-057 | `UPAH_PER_ENERGI` naik pada setiap tingkat keahlian profesi aktif pelaksana menurut GAME-448. | Tanpa label | — |
| GAME-058 | Hadiah uang quest pemula cair per langkah yang selesai, bukan sekaligus saat profil dibuat. | USULAN | — |
| GAME-059 | Uang keluar dari ekonomi melalui potongan pasar termasuk permintaan pemain, potongan lelang dan jual beli langsung, biaya perbaikan mandiri, biaya pindah profesi, biaya peningkatan rumah, pembelian kosmetik dan pembelian barang umum dari sistem. | USULAN | CR-005, CR-008, CR-021, OQ-079 |
| GAME-060 | Pemain dapat membeli kosmetik untuk menghias profil dengan uang permainan di Toko, dan seluruh pembayarannya keluar dari ekonomi. | Tanpa label | OQ-021 |
| GAME-061 | Kosmetik, poin koleksi, pajangan dan perabot hanya mengubah tampilan. | USULAN | CR-005 |
| GAME-062 | Semua profesi pada tingkat keahlian yang sama menerima `UPAH_PER_ENERGI` yang sama. | Tanpa label | RSK-002 |
| GAME-063 | `BIAYA_PASAR` berupa persentase tetap dari harga setiap transaksi selesai, dibulatkan ke atas. | Tanpa label | CR-021, OQ-160 |
| GAME-064 | Persentase potongan ditampilkan sebelum persetujuan. | USULAN | CR-005, CR-021 |

## Bab 03 · Inventory

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-081 | Pemain hanya dapat memakai atau menyerahkan unit miliknya yang masih tersedia. | Tanpa label | — |
| GAME-082 | Persediaan membedakan tumpukan menurut jenis, jalur produksi, tahap hasil dan pembuat asli sesuai Bab 04. | Tanpa label | — |
| GAME-083 | Saat tumpukan dipecah, setiap bagian mempertahankan asal dan jumlah seluruh bagian sama dengan jumlah semula. | Tanpa label | — |
| GAME-084 | Penggabungan tumpukan yang cocok mempertahankan jumlah unit serta pembuatnya. | Tanpa label | — |
| GAME-085 | Persediaan kosong tidak menghalangi pekerjaan dasar Bab 06. | Tanpa label | — |
| GAME-086 | Jika `KAPASITAS_STOK` berlaku, penerimaan yang tepat memenuhi kapasitas setelah memperhitungkan barang keluar dapat diselesaikan. | Tanpa label | — |
| GAME-087 | Jika semua tempat terisi, penambahan ke tumpukan yang cocok tetap dapat dilakukan selama muat dalam `BATAS_TUMPUKAN` yang berlaku. | Tanpa label | — |
| GAME-088 | Permintaan dengan jumlah unit bukan bilangan bulat positif atau melebihi stok tersedia gagal tanpa mengubah stok. | Tanpa label | — |
| GAME-089 | Jika hasil pertukaran melampaui kapasitas yang berlaku, seluruh pertukaran gagal tanpa menghilangkan kelebihan barang. | Tanpa label | — |
| GAME-090 | Bab 06 menilai pembuat setiap unit yang dipakai untuk pekerjaan lanjutan, termasuk ketika pemain memiliki stok sejenis dari beberapa pembuat. | Tanpa label | — |
| GAME-091 | Barang yang telah diserahkan melalui Bab 14 atau 15 tidak lagi tersedia bagi pemilik lama. | Tanpa label | — |
| GAME-092 | Klik ganda pada pemecahan tumpukan yang sama hanya memindahkan jumlah yang diminta sekali. | Tanpa label | — |
| GAME-093 | Jika pemakaian dan penjualan memperebutkan unit terakhir, hanya aksi yang berhasil lebih dahulu memperoleh unit itu. | Tanpa label | RSK-003 |
| GAME-094 | Pemindahan melalui akun perantara tidak menyatukan tumpukan yang berbeda pembuat. | Tanpa label | OQ-030 |
| GAME-095 | Memindahkan atau menghabiskan barang hadiah tidak membuka kembali klaim yang telah dipakai. | Tanpa label | — |
| GAME-096 | Alat praktik dan semua pajangan galeri tetap utuh dalam persediaan pemilik dengan asal, kondisi, nomor seri bila ada dan pemakaian kapasitas semula. | USULAN | CR-005 |
| GAME-097 | Stok terikat dan bebas selalu terpisah, termasuk saat tumpukan dipecah atau disatukan. | USULAN | CR-005 |

## Bab 04 · Item

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-121 | Setiap barang hasil kerja mempertahankan identitas pembuat asli dan kategori. | Tanpa label | — |
| GAME-122 | Barang hasil pekerjaan baru mencatat pelaksana sebagai pembuat hasil tersebut, terpisah dari pembuat masukannya. | Tanpa label | — |
| GAME-123 | Pergantian pemilik, penjualan kembali dan perbaikan mempertahankan pembuat asli dan tahap hasil. | Tanpa label | — |
| GAME-124 | Hasil untuk konsumen berbeda pada graf tidak saling menggantikan meskipun kategorinya sama. | Tanpa label | — |
| GAME-125 | Setiap profesi menghasilkan produk spesialti yang dapat dibeli dan dipakai pemain dari profesi mana pun. | Tanpa label | OQ-036 |
| GAME-126 | Hasil dasar dapat memasok produksi lintas profesi tetapi tidak dapat memasok pekerjaan lanjutan. | Tanpa label | — |
| GAME-127 | Hanya hasil graf lintas profesi dan hasil graf lanjutan yang memenuhi syarat tahap masukan lanjutan. | USULAN | CR-005 |
| GAME-128 | Unit yang berbeda pembuat, tahap, kegunaan, kondisi atau riwayat perbaikannya tidak dapat menjadi satu tumpukan yang menghapus perbedaan itu. | Tanpa label | — |
| GAME-129 | Barang tanpa bukti pembuat atau tahap yang memenuhi syarat tidak dapat meloloskan pekerjaan lanjutan. | Tanpa label | — |
| GAME-130 | Barang yang sudah habis atau rusak total tidak dapat dipakai atau dijual. | Tanpa label | — |
| GAME-131 | Bab 03 mempertahankan atribut setiap unit ketika stok dibagi. | Tanpa label | — |
| GAME-132 | Pemakaian produk spesialti tidak menggantikan masukan wajib pada graf Bab 06. | Tanpa label | — |
| GAME-133 | Klik ganda untuk pemakaian yang sama tidak menggandakan efek atau konsumsi barang. | Tanpa label | — |
| GAME-134 | Jika akun berbeda mencoba memakai dan menjual unit yang sama secara bersamaan, unit itu hanya dapat digunakan untuk satu hasil. | Tanpa label | — |
| GAME-135 | Menjual kembali barang ke pembuatnya melalui perantara tidak mengubahnya menjadi hasil pemain lain. | Tanpa label | OQ-030, RSK-020 |
| GAME-136 | Memecah tumpukan barang hadiah tidak menciptakan klaim hadiah baru atau bukti produksi lintas profesi. | Tanpa label | — |
| GAME-137 | Pembuatan produk spesialti memakai masukan dari kedua pemasok profesi pembuatnya pada graf OS-LOOP-002. | Tanpa label | OQ-036 |
| GAME-138 | Item langka tertentu hanya dapat diperoleh dari hadiah quest atau aksi khusus dan tidak dapat dibuat lewat pekerjaan profesi. | Tanpa label | OQ-043 |
| GAME-139 | Item langka dari hadiah atau aksi khusus tidak memiliki pembuat pemain sehingga tidak memenuhi masukan pekerjaan lanjutan. | Tanpa label | OQ-029 |
| GAME-140 | Setiap profesi memiliki produk spesialti dengan jenis efek sementara yang berbeda dari empat profesi lain. | Tanpa label | OQ-036, OQ-058, OQ-059 |
| GAME-141 | Setiap perlengkapan, struktur dan Mahakarya memperoleh satu tingkat mutu saat dibuat menurut `PELUANG_MUTU`. | Tanpa label | OQ-053 |
| GAME-142 | Setiap barang bermutu buatan pemain memiliki nomor seri yang unik dalam jenisnya, berurutan menurut waktu pembuatan, dan tidak pernah dipakai ulang meskipun barangnya rusak total. | Tanpa label | OQ-053 |
| GAME-143 | Nomor seri 1 setiap jenis barang tetap tercatat bersama nama pembuatnya setelah barang itu rusak total. | Tanpa label | OQ-053 |
| GAME-144 | Barang bermutu tinggi dapat diperoleh dari pekerjaan profesi, quest, event, boss dan permintaan Onee-sama, tidak hanya dari satu sumber. | Tanpa label | OQ-053 |
| GAME-145 | Quest, event dan boss masing-masing memiliki barang langka yang tidak tersedia dari sumber lain. | USULAN | — |
| GAME-146 | Penggabungan mengeluarkan `JUMLAH_GABUNG` barang sejenis dengan mutu sama dari peredaran dan menghasilkan satu barang bermutu satu tingkat lebih tinggi, dengan penggabung sebagai pembuat dan nomor seri baru menurut GAME-142. | USULAN | OQ-053 |
| GAME-147 | Barang langka terbagi menjadi bahan langka yang habis untuk Mahakarya dan barang langka berefek, yaitu barang tahan lama bermutu tinggi dari quest, event atau boss dengan efek yang tidak dimiliki barang buatan pemain. | USULAN | OQ-043 |
| GAME-148 | Pemain memasang paling banyak satu barang langka berefek. | USULAN | OQ-043 |
| GAME-149 | Barang langka berefek aus pada setiap pekerjaan selama terpasang dan diperbaiki menurut Bab 05, oleh Blacksmith untuk perlengkapan atau Builder untuk struktur. | USULAN | OQ-043 |
| GAME-150 | Barang langka berefek dapat dijual berulang kali, tetapi hanya melalui lelang Bab 14. | Tanpa label | OQ-043 |
| GAME-151 | Barang langka yang hanya diperoleh dari situasi tertentu, misalnya event, bersifat soulbound: terikat pada penerimanya dan tidak dapat dijual, dilelang atau dipindahkan. | Tanpa label | OQ-043 |
| GAME-152 | Barang langka berefek dari event bersifat soulbound, sedangkan yang berasal dari quest dan boss dapat dilelang. | USULAN | OQ-043 |
| GAME-153 | Selama terpasang, barang langka dari quest memberi `PELUANG_HEMAT` agar bahan tidak terpakai, barang dari boss menaikkan peluang mutu tinggi sebesar `BONUS_MUTU`, dan barang dari event menambah EXP profesi sebesar `BONUS_EXP_LANGKA`. | USULAN | CR-006, OQ-043 |
| GAME-154 | Efek bahan tidak terpakai tidak berlaku pada ujian, boss dan Mahakarya, karena masukannya harus benar-benar dipakai. | Tanpa label | OQ-029 |
| GAME-155 | Hasil graf yang masih dapat dipakai dan tersedia, spesialti yang belum dipakai dan barang tambahan Builder GAME-157 yang belum diaktifkan dapat diperdagangkan. | USULAN | CR-005, CR-023, OQ-042 |
| GAME-156 | Barang langka berefek tidak dapat digabung. | Tanpa label | — |
| GAME-157 | Kit kerja, peningkatan bengkel pribadi, paket perawatan dan perabot adalah empat barang tambahan Builder tanpa mutu atau nomor seri. | USULAN | CR-005 |
| GAME-158 | Pemakaian sah menghabiskan satu unit barang tambahan Builder dan mencatat manfaatnya pada akun pemakai. | USULAN | CR-005 |

## Bab 05 · Equipment

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-161 | Jewelcraft menggunakan perlengkapan Tempa presisi dan Alchemy menggunakan perlengkapan Tempa industri. | Tanpa label | — |
| GAME-162 | Miner menggunakan struktur Konstruksi tambang tanpa memerlukan housing dan Blacksmith menggunakan struktur Konstruksi bengkel. | Tanpa label | — |
| GAME-163 | Setiap pemakaian untuk pekerjaan yang selesai mengurangi daya tahan sebesar `AUS_PER_PAKAI` hingga paling rendah nol, termasuk pada hasil dasar. | Tanpa label | — |
| GAME-164 | Perbaikan oleh profesi dilakukan pemain mana pun dengan profesi aktif Blacksmith untuk perlengkapan atau Builder untuk struktur, tanpa harus pembuat aslinya. | Tanpa label | OQ-028, OQ-035 |
| GAME-165 | Perbaikan oleh profesi yang berhasil mengurangi sisa kesempatan perbaikan tanpa mengubah pembuat asli. | Tanpa label | — |
| GAME-166 | Menyimpan barang tanpa memakainya tidak menambah keausan. | Tanpa label | — |
| GAME-167 | Daya tahan setelah perbaikan tidak melampaui `DAYA_TAHAN_MAKSIMUM` dan jumlah perbaikan oleh profesi tidak melampaui `BATAS_PERBAIKAN`. | Tanpa label | — |
| GAME-168 | Kerusakan total mengeluarkan barang secara permanen, termasuk saat pemilik sudah mencapai level maksimal. | Tanpa label | — |
| GAME-169 | Barang dengan daya tahan habis tidak dapat dipakai untuk pekerjaan berikutnya tanpa perbaikan. | Tanpa label | — |
| GAME-170 | Barang rusak total tidak dapat diperbaiki, dijual atau digunakan kembali. | Tanpa label | — |
| GAME-171 | Bab 06 memerlukan pengganti dari jalur yang sama setelah kerusakan total. | Tanpa label | — |
| GAME-172 | Klik ganda pada perbaikan yang sama hanya memakai satu kesempatan perbaikan. | Tanpa label | — |
| GAME-173 | Jika dua pekerjaan bersamaan membutuhkan pemakaian terakhir, hanya satu yang dapat memakai barang tersebut. | Tanpa label | — |
| GAME-174 | Perpindahan antar-akun tidak memulihkan daya tahan atau jatah perbaikan. | Tanpa label | OQ-030 |
| GAME-175 | Memperbaiki barang tidak menerbitkan salinan baru atau mengulang hadiah pembuatan. | Tanpa label | — |
| GAME-176 | Perbaikan oleh profesi menghabiskan bahan dari profesi lain. | Tanpa label | OQ-035 |
| GAME-177 | Pemilik dengan profesi aktif apa pun dapat memperbaiki barangnya sendiri paling banyak `BATAS_PERBAIKAN_MANDIRI` kali sebelum barang itu memerlukan perbaikan oleh profesi. | Tanpa label | CR-001, OQ-035 |
| GAME-178 | Perbaikan mandiri mengeluarkan `BIAYA_PERBAIKAN_MANDIRI` dari saldo pemilik ke luar ekonomi dan memulihkan daya tahan lebih sedikit daripada perbaikan oleh profesi. | USULAN | CR-008, OQ-080 |
| GAME-179 | Perbaikan oleh profesi mengembalikan jatah perbaikan mandiri barang itu ke `BATAS_PERBAIKAN_MANDIRI`. | USULAN | — |
| GAME-180 | Perbaikan mandiri setelah jatahnya habis ditolak tanpa mengurangi uang, bahan atau daya tahan. | Tanpa label | — |
| GAME-181 | Perlengkapan dan struktur bermutu lebih tinggi lebih awet: setiap tingkat mutu memiliki `AUS_PER_PAKAI` yang lebih rendah daripada tingkat di bawahnya. | Tanpa label | — |
| GAME-182 | Barang rusak total ketika daya tahannya habis sedangkan jatah perbaikan mandiri dan `BATAS_PERBAIKAN` sudah habis. | USULAN | OQ-044 |
| GAME-183 | Setiap Miner memiliki tambang permanen dan setiap Blacksmith memiliki bengkel permanen. | Tanpa label | — |
| GAME-184 | Untuk latihan dan detail pameran, Miner boleh memakai struktur Konstruksi tambang, Blacksmith struktur Konstruksi bengkel, Jewelcraft perlengkapan Tempa presisi, Alchemy perlengkapan Tempa industri dan Builder salah satu dari kedua perlengkapan Tempa. | USULAN | CR-005 |
| GAME-185 | Setiap pemakaian sukarela GAME-184 yang memberi bonus mengauskan alat sekali menurut GAME-163 dan GAME-181. | USULAN | CR-005 |

## Bab 06 · Job

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-201 | Pemain memilih satu profesi aktif dari Miner, Blacksmith, Jewelcraft, Alchemy dan Builder. | Tanpa label | OQ-002 |
| GAME-202 | Kedua sub-profesi pada profesi aktif dapat dipakai tanpa jeda pindah sub-profesi. | Tanpa label | OQ-031 |
| GAME-203 | Pindah profesi menonaktifkan profesi lama dan menyimpan progresnya hingga pemain mengaktifkannya kembali. | Tanpa label | — |
| GAME-204 | Setelah mengaktifkan profesi, pemain dapat pindah lagi ketika `JEDA_PINDAH` telah berlalu. | Tanpa label | — |
| GAME-205 | Sistem menentukan profesi sepi secara otomatis. | Tanpa label | OQ-016 |
| GAME-206 | Pekerjaan dasar dapat memulai atau memulihkan pasokan tanpa masukan barang, dengan kategori dan konsumen yang sama seperti pada graf OQ-027. | Tanpa label | OQ-027 |
| GAME-207 | Produksi lintas profesi memakai seluruh masukan pada baris sub-profesinya di [OS-LOOP-002], termasuk bila pasokan berasal dari pekerjaan dasar. | Tanpa label | — |
| GAME-208 | Pekerjaan lanjutan mensyaratkan setiap unit masukan wajib berasal dari produksi lintas profesi atau pekerjaan lanjutan pemasok yang sesuai dan dibuat oleh pemain selain pelaksana. | Tanpa label | OQ-029 |
| GAME-209 | Pemain yang telah memaksimalkan semua profesi tetap hanya dapat bekerja dalam profesi aktif. | Tanpa label | — |
| GAME-210 | Jika satu jalur pemasok kosong, pekerjaan dasar tetap tersedia meski pekerjaan yang memerlukan pasokan itu terhenti. | Tanpa label | — |
| GAME-211 | Untuk Tempa presisi lanjutan, bahan Tambang logam buatan mitra tidak dapat menutupi penggunaan struktur Konstruksi bengkel buatan pelaksana sendiri. | Tanpa label | — |
| GAME-212 | Permintaan pindah sebelum jeda berakhir gagal tanpa mengganti profesi atau memperpanjang jeda. | Tanpa label | — |
| GAME-213 | Pekerjaan yang kekurangan masukan wajib atau memakai cabang yang salah gagal sebelum menghabiskan bahan. | Tanpa label | — |
| GAME-214 | Aksi dasar memberi EXP, tetapi Bab 12 tidak dapat membuka tahap lanjut hanya dari EXP dasar atau hadiah. | Tanpa label | OQ-025 |
| GAME-215 | Pekerjaan lanjutan yang selesai memberi EXP tahap lanjut pada profesi aktif pelaksana tanpa mensyaratkan pihak lain memakai hasilnya. | Tanpa label | — |
| GAME-216 | Pembelian barang jadi di Bab 14 atau 15 tidak menggantikan pemakaian semua masukan dalam pekerjaan lanjutan untuk mencapai endgame. | Tanpa label | — |
| GAME-217 | Klik ganda saat memilih profesi pertama menghasilkan paling banyak satu hak bonus penyeimbang. | Tanpa label | — |
| GAME-218 | Pindah ke profesi sepi, kembali ke profesi pertama atau mengganti server tidak memberi hak susulan, termasuk jika pilihan pertama tidak memperoleh bonus. | Tanpa label | — |
| GAME-219 | Jika beberapa permintaan pindah bersamaan, hanya satu perubahan dapat berhasil sebelum jeda berikutnya. | Tanpa label | — |
| GAME-220 | Pekerjaan yang bersamaan dengan perpindahan hanya dapat memberi hasil dan EXP untuk profesi yang aktif ketika pekerjaan itu dilakukan. | Tanpa label | — |
| GAME-221 | Stok sendiri tetap gagal memenuhi OQ-029 setelah pindah profesi atau dijual kembali melalui akun perantara. | Tanpa label | OQ-029, OQ-030 |
| GAME-222 | Mengulangi klaim bonus untuk pilihan awal yang sama tidak menambah imbalan, sekalipun status sepi berubah. | Tanpa label | — |
| GAME-223 | Command `work` memerlukan profesi aktif dan memberi EXP pemain, EXP profesi aktif dan uang. | Tanpa label | OQ-037 |
| GAME-224 | Hasil langsung `work` hanya uang dan EXP menurut GAME-223. | USULAN | CR-005 |
| GAME-225 | EXP dari `work` tidak dapat membuka tahap lanjut tanpa pemakaian masukan buatan pemain lain. | Tanpa label | OQ-029 |
| GAME-226 | Pindah profesi mengeluarkan `BIAYA_PINDAH` dari saldo pemain ke luar ekonomi. | Tanpa label | — |
| GAME-227 | Jika saldo kurang dari `BIAYA_PINDAH`, pindah profesi gagal tanpa potongan dan pemain tetap memakai profesi semula. | USULAN | — |
| GAME-228 | Pekerjaan lanjutan yang memakai perlengkapan atau struktur mensyaratkan alat bermutu sekurang-kurangnya `MUTU_ALAT_LANJUTAN`. | Tanpa label | CR-004 |
| GAME-229 | Sebuah profesi dinilai sepi bila, sebelum pilihan itu dihitung, jumlah pemain berbeda yang profesi aktifnya profesi tersebut dan bekerja di dalamnya selama `JENDELA_AKTIF` di semua server berada di bawah `AMBANG_SEPI`. | Tanpa label | OQ-045 |
| GAME-230 | Bonus penyeimbang berupa tambahan EXP profesi sebesar `BONUS_AWAL` pada pekerjaan dasar pertama, tanpa tambahan barang atau uang. | Tanpa label | OQ-045 |
| GAME-231 | Setiap profesi memiliki kelebihan dan kekurangan sendiri. | USULAN | CR-005, CR-024, OQ-052, OQ-082 |
| GAME-232 | Pekerjaan graf biasa dan `work` yang berhasil dapat memunculkan cerita pendek menurut `PELUANG_KEJADIAN`, dengan pilihan aman dan berisiko. | USULAN | CR-005, CR-018, OQ-140 |
| GAME-233 | Hasil dan EXP pekerjaan sudah diterima sebelum cerita muncul dan tidak berkurang karena pilihan pemain. | USULAN | CR-005, CR-008, OQ-083 |
| GAME-234 | Bonus cerita pekerjaan graf berupa bahan mentah, bahan olahan atau barang habis pakai setara hasil dasar tanpa pembuat pemain. | USULAN | CR-005, CR-008, OQ-083, RSK-002 |
| GAME-235 | Hanya pelaksana dapat menjawab sekali sebelum `MASA_KEJADIAN` berakhir. | USULAN | CR-005, CR-007, OQ-076 |
| GAME-236 | Peluang berhasil pada pilihan berisiko cerita `work` adalah `PELUANG_TANPA_KIT`. | USULAN | CR-005, CR-006, CR-011 |
| GAME-237 | Hanya pemilik yang boleh menghabiskan bahan GAME-236 untuk resep produksi lintas profesi yang sesuai saat profesi itu aktif. | USULAN | CR-005, CR-011 |
| GAME-238 | Jika kit tidak tersedia atau persediaan tidak dapat menampung kemungkinan hadiah setelah konsumsi, pilihan dengan kit ditolak sebelum undian. | USULAN | CR-005 |
| GAME-239 | Sebelum Legendary, pemain boleh menyertakan latihan dengan alat GAME-184 pada `work` yang berhasil. | USULAN | CR-005 |
| GAME-240 | Setiap `work` yang berhasil menambah satu hitungan kerja yang belum dipakai untuk praktik pada akun pemain. | USULAN | CR-005 |

## Bab 07 · Gathering

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-241 | Miner aktif dapat memulai atau memulihkan pasokan melalui pekerjaan dasar tanpa barang, perlengkapan atau struktur. | Tanpa label | OQ-027 |
| GAME-242 | Tambang logam memasok Blacksmith dan Tambang kristal memasok Jewelcraft. | Tanpa label | OQ-027 |
| GAME-243 | Pada kedua cabang, penambangan lintas profesi mengonsumsi hasil Peracikan ekstraktan dan mengauskan struktur Konstruksi tambang. | Tanpa label | — |
| GAME-244 | Untuk penambangan lanjutan, setiap unit dari kedua jalur harus berasal dari produksi lintas profesi atau lanjutan pemain lain. | Tanpa label | OQ-029 |
| GAME-245 | Miner dapat memakai struktur tambang tanpa memiliki rumah. | Tanpa label | OQ-027 |
| GAME-246 | Pemakaian terakhir struktur tetap menghasilkan bahan. | Tanpa label | OQ-028 |
| GAME-247 | Jika Miner memilih hasil Peracikan pengikat atau Konstruksi bengkel, penambangan lintas profesi dan lanjutan gagal tanpa konsumsi atau keausan. | Tanpa label | — |
| GAME-248 | Jika hasil tidak muat setelah konsumsi, sistem menolak aksi sebelum memotong energi atau mengubah stok. | USULAN | OQ-041 |
| GAME-249 | Bab 09 menentukan jumlah dan tahap hasil. | Tanpa label | — |
| GAME-250 | Penambangan menghasilkan bahan tanpa upah langsung. | USULAN | CR-002, CR-005, CR-011, OQ-037 |
| GAME-251 | Beralih cabang atau menjalankan `work` tetap memakai sisa energi dan jeda kerja yang sama. | USULAN | CR-002, OQ-046 |
| GAME-252 | Jika dua penambangan memerlukan ekstraktan terakhir, hanya penambangan yang memperolehnya dapat mengauskan struktur dan memberi hasil. | Tanpa label | — |
| GAME-253 | Pengulangan permintaan yang sama dari server lain tidak menambah bahan atau EXP lagi. | Tanpa label | — |
| GAME-254 | Struktur buatan Miner sewaktu menjadi Builder tetap gagal untuk penambangan lanjutan setelah diperbaiki pemain lain. | Tanpa label | OQ-029 |

## Bab 08 · Crafting

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-281 | Setiap cabang keempat profesi dapat menghasilkan pasokan dasar tanpa masukan barang untuk memulai atau memulihkan produksi. | Tanpa label | OQ-027 |
| GAME-282 | Produksi lintas profesi dan lanjutan memakai resep Bab 09. | Tanpa label | OQ-027, OQ-028 |
| GAME-283 | Setiap perlengkapan, struktur dan Mahakarya baru memperoleh mutu menurut `PELUANG_MUTU` kecuali hasil penggabungan yang mengikuti GAME-146. | Tanpa label | CR-002, OQ-053 |
| GAME-284 | Setiap hasil bermutu yang berhak atas nomor seri menurut GAME-142 mendapat nomor berikutnya dalam jenisnya. | Tanpa label | CR-002, OQ-053 |
| GAME-285 | Penggabungan menghabiskan `JUMLAH_GABUNG` unit sejenis dan semutu untuk menghasilkan satu unit setingkat lebih tinggi tanpa undian ulang. | Tanpa label | CR-002, OQ-053 |
| GAME-286 | Jika mutu sudah mencapai tingkat tertinggi dari `TINGKAT_MUTU`, sistem menolak penggabungan tanpa menghabiskan barang. | USULAN | CR-002 |
| GAME-287 | Produksi yang memenuhi seluruh syarat selalu berhasil. | Tanpa label | CR-002, OQ-055 |
| GAME-288 | Resep yang tidak terpenuhi gagal tanpa konsumsi, keausan, EXP, hasil atau nomor seri. | USULAN | OQ-046 |
| GAME-289 | Penggabungan gagal bila jumlah kurang, jenis atau mutu berbeda, atau satu unit sudah rusak total. | Tanpa label | CR-002 |
| GAME-290 | Penggabung tercatat sebagai pembuat hasil penggabungan, dan nomor serinya mengikuti GAME-142. | USULAN | CR-004, OQ-056 |
| GAME-291 | Penggabungan Mahakarya mengikuti syarat tambahan Bab 25. | USULAN | CR-002 |
| GAME-292 | Perbaikan mempertahankan nomor seri dan mutu tanpa undian baru. | USULAN | CR-002, OQ-035 |
| GAME-293 | Dua pembuatan serentak yang berhasil untuk jenis yang sama dan berhak atas nomor seri mendapat nomor berbeda. | Tanpa label | CR-002 |
| GAME-294 | Barang yang telah terpakai untuk penggabungan tidak dapat dijual atau digabung lagi meskipun permintaan datang bersamaan. | Tanpa label | CR-002 |
| GAME-295 | Penggabungan perlengkapan atau struktur hanya menerima barang dari cabang yang sama dan mewarisi daya tahan serta setiap sisa jatah perbaikan terendah di antara masukan. | USULAN | CR-001, CR-002 |
| GAME-296 | Pekerjaan dasar dan lintas profesi menghasilkan mutu paling tinggi `MUTU_ALAT_LANJUTAN`. | Tanpa label | — |

## Bab 09 · Recipe

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-321 | Setiap resep dasar menghasilkan kategori untuk konsumen yang sama dengan cabangnya tanpa masukan barang. | USULAN | CR-005, OQ-027 |
| GAME-322 | Tambang logam memakai barang habis pakai Peracikan ekstraktan dan struktur Konstruksi tambang untuk menghasilkan `JUMLAH_HASIL` unit bahan mentah bagi Blacksmith. | USULAN | CR-005 |
| GAME-323 | Tambang kristal memakai barang habis pakai Peracikan ekstraktan dan struktur Konstruksi tambang untuk menghasilkan `JUMLAH_HASIL` unit bahan mentah bagi Jewelcraft. | USULAN | CR-005 |
| GAME-324 | Tempa presisi memakai `JUMLAH_MASUKAN` unit bahan mentah Tambang logam dan struktur Konstruksi bengkel untuk menghasilkan perlengkapan bagi Jewelcraft. | USULAN | CR-005 |
| GAME-325 | Tempa industri memakai `JUMLAH_MASUKAN` unit bahan mentah Tambang logam dan struktur Konstruksi bengkel untuk menghasilkan perlengkapan bagi Alchemy. | USULAN | CR-005 |
| GAME-326 | Pemurnian mineral memakai `JUMLAH_MASUKAN` unit bahan mentah Tambang kristal dan perlengkapan Tempa presisi untuk menghasilkan bahan olahan bagi Alchemy. | USULAN | CR-005 |
| GAME-327 | Pemotongan kristal memakai `JUMLAH_MASUKAN` unit bahan mentah Tambang kristal dan perlengkapan Tempa presisi untuk menghasilkan bahan olahan bagi Builder. | USULAN | CR-005 |
| GAME-328 | Peracikan pengikat memakai perlengkapan Tempa industri dan bahan olahan Pemurnian mineral untuk menghasilkan barang habis pakai bagi Builder. | Tanpa label | — |
| GAME-329 | Peracikan ekstraktan memakai perlengkapan Tempa industri dan bahan olahan Pemurnian mineral untuk menghasilkan barang habis pakai bagi Miner. | Tanpa label | — |
| GAME-330 | Konstruksi tambang memakai bahan olahan Pemotongan kristal dan barang habis pakai Peracikan pengikat untuk menghasilkan struktur bagi Miner. | Tanpa label | — |
| GAME-331 | Konstruksi bengkel memakai bahan olahan Pemotongan kristal dan barang habis pakai Peracikan pengikat untuk menghasilkan struktur bagi Blacksmith. | Tanpa label | — |
| GAME-332 | Tahap hasil mengikuti pekerjaan yang diselesaikan. | Tanpa label | — |
| GAME-333 | Tiap resep memakai `JUMLAH_MASUKAN` per jalur dan memberi `JUMLAH_HASIL` menurut resep dan tahap. | USULAN | CR-005, OQ-055 |
| GAME-334 | Setiap profesi membuat spesialti dengan kedua pemasoknya. | USULAN | OQ-036 |
| GAME-335 | Perbaikan oleh profesi menghabiskan bahan profesi lain. | USULAN | OQ-035 |
| GAME-336 | Level profesi tepat pada `LEVEL_RESEP` memenuhi syarat level. | USULAN | — |
| GAME-337 | Perbaikan mandiri mengikuti batas Bab 05 tanpa memakai resep perbaikan profesi. | USULAN | CR-001 |
| GAME-338 | Kekurangan pada satu jalur menggagalkan resep meskipun jalur lain berlebih. | Tanpa label | — |
| GAME-339 | Level di bawah syarat atau tahap yang belum terbuka menggagalkan resep biasa tanpa perubahan stok. | USULAN | — |
| GAME-340 | Hasil dasar dapat memasok resep lintas profesi. | Tanpa label | OQ-027, OQ-029 |
| GAME-341 | Spesialti, perbaikan dan penggabungan tidak menghasilkan bukti kerja ujian Bab 18. | USULAN | — |
| GAME-342 | Pemeriksaan pembuat mencakup setiap bagian tumpukan. | Tanpa label | OQ-029 |
| GAME-343 | Dua resep yang bersaing atas masukan terakhir tidak dapat sama-sama menghabiskannya. | Tanpa label | — |
| GAME-344 | Builder yang telah membuka produksi lintas profesi dapat memilih satu jenis barang GAME-157 per resep. | USULAN | CR-005 |
| GAME-345 | Pemain dari setiap profesi dapat memasang peningkatan bengkel pribadi hingga `BATAS_BENGKEL` per akun. | USULAN | CR-005 |
| GAME-346 | Sejak pemasangan, setiap resep graf biasa yang berhasil menambah penghitung jenis, cabang dan tahap hasil itu sebesar `JUMLAH_HASIL` biasa dikali tingkat peningkatan. | USULAN | CR-005 |
| GAME-347 | Pada bengkel maksimal, hitung juga unit biasa seperti GAME-346 tanpa pengali untuk jenis, cabang dan tahap yang sama. | USULAN | CR-005 |
| GAME-348 | Unit tambahan bengkel mengikuti jenis, tahap, tingkat dan pembuat hasil biasa. | USULAN | CR-005 |
| GAME-349 | Produksi massal menerapkan GAME-346 sampai GAME-348 berurutan per resep seperti produksi tunggal. | USULAN | CR-005 |

## Bab 10 · Cooldown dan energi

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-361 | Aksi yang memiliki jeda dapat diulang ketika waktu sejak aksi pemicu mencapai `JEDA_AKSI` untuk aksi tersebut. | Tanpa label | — |
| GAME-362 | Pada Senin hingga Jumat, aksi berenergi memerlukan sisa harian dan mingguan masing-masing sekurang-kurangnya sebesar `ENERGI_AKSI`. | Tanpa label | — |
| GAME-363 | Aksi berenergi yang berhasil pada hari kerja mengurangi kedua sisa jatah sebesar biaya aksi yang sama. | Tanpa label | — |
| GAME-364 | Pada Sabtu dan Minggu, aksi berenergi hanya memerlukan dan mengurangi sisa mingguan sebesar biaya aksi. | Tanpa label | — |
| GAME-365 | Jika sisa jatah yang berlaku tepat sama dengan biaya, aksi dapat menghabiskannya hingga nol. | Tanpa label | — |
| GAME-366 | Pergantian hari dalam minggu yang sama tidak mengisi ulang jatah mingguan. | Tanpa label | — |
| GAME-367 | Memasuki akhir pekan tidak mengakhiri jeda aksi yang masih berjalan. | Tanpa label | — |
| GAME-368 | Jika jeda belum berakhir atau salah satu jatah wajib kurang, aksi ditolak tanpa hasil, potongan energi atau perpanjangan jeda. | Tanpa label | — |
| GAME-369 | Sisa mingguan yang habis menghalangi aksi berenergi meskipun pemain masih memiliki jatah harian. | Tanpa label | — |
| GAME-370 | Jeda pindah profesi di Bab 06 tetap berlaku saat jatah energi berganti. | Tanpa label | — |
| GAME-371 | Jumlah sesi dan aksi dalam OS-LOOP-001 §Session Model tidak menjadi syarat untuk menolak aksi di Bab 06, 14 atau 15. | Tanpa label | — |
| GAME-372 | Klik ganda pada aksi yang sama memberi satu hasil dengan satu pembebanan sesuai hari pelaksanaannya. | Tanpa label | — |
| GAME-373 | Jika dua aksi bersamaan membutuhkan sisa energi yang hanya cukup untuk salah satunya, hanya satu yang berhasil. | Tanpa label | — |
| GAME-374 | Berganti server atau profesi tidak memulihkan energi yang sudah digunakan dan tidak menghapus jeda yang masih berlaku. | Tanpa label | — |
| GAME-375 | Pergantian periode yang sama tidak dapat mengisi jatah atau membuka klaim hadiah periode itu berulang kali. | Tanpa label | — |
| GAME-376 | Transfer barang antar-akun tidak memindahkan jatah energi pembuat kepada penerima. | Tanpa label | OQ-030 |
| GAME-377 | Command `work` memakai energi harian dan mingguan menurut GAME-362 sampai GAME-364. | Tanpa label | — |
| GAME-378 | `work`, produksi, jasa, praktik dan sketsa pribadi memakai jatah energi yang sama. | USULAN | CR-005 |
| GAME-379 | Energi dan satu jeda kerja bersama berlaku pada pekerjaan dasar, produksi lintas profesi, pekerjaan lanjutan, `work`, perbaikan oleh profesi, peningkatan rumah, produksi spesialti, resep GAME-344, praktik dan sketsa pribadi yang berhasil. | USULAN | CR-005, OQ-046 |
| GAME-380 | Profil, pemilihan profesi, pemasangan penawaran atau permintaan, pembelian dan pertukaran bebas energi dan jeda kerja. | USULAN | CR-005, OQ-046 |
| GAME-381 | Hari berganti pukul 00.00 WIB untuk semua pemain dan minggu dimulai pada Senin. | Tanpa label | OQ-047 |

## Bab 11 · Buff/Debuff

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-401 | Setiap profesi menyediakan jenis efek sementara yang berbeda. | USULAN | OQ-036 |
| GAME-402 | Alchemy menambah `BONUS_HASIL` pada jumlah bahan mentah, bahan olahan atau barang habis pakai hasil graf. | USULAN | CR-005, OQ-029 |
| GAME-403 | Miner mengurangi `JEDA_AKSI` sebesar `POTONGAN_JEDA` hanya antara dua pekerjaan penghasil barang, dengan jeda efektif tetap positif. | USULAN | OQ-046 |
| GAME-404 | Blacksmith mengurangi `AUS_PER_PAKAI` sebesar `PENGURANGAN_AUS` dengan keausan efektif tetap positif pada setiap pemakaian. | USULAN | — |
| GAME-405 | Jewelcraft menambah `BONUS_EXP` pada EXP profesi dari pekerjaan penghasil barang yang memberi EXP, tanpa mengubah syarat ujian. | USULAN | — |
| GAME-406 | Builder mengurangi `BIAYA_PERBAIKAN_MANDIRI` sebesar `POTONGAN_PERBAIKAN` bagi pemilik dari profesi apa pun, dengan biaya akhir tetap positif. | Tanpa label | CR-001, OQ-059 |
| GAME-407 | Pada saat durasi berakhir, efek sudah tidak berlaku. | USULAN | — |
| GAME-408 | Jeda singkat hanya berlaku bila efek Miner yang sama aktif saat pekerjaan pemicu dan permintaan berikutnya. | USULAN | — |
| GAME-409 | Selama spesialti masih aktif, sistem menolak spesialti berikutnya tanpa konsumsi, penggantian atau perpanjangan, termasuk untuk jenis berbeda. | Tanpa label | — |
| GAME-410 | Jika syarat energi atau masukan gagal, efek tidak memberi hasil dan durasinya tetap berjalan. | USULAN | — |
| GAME-411 | Jika aksi pemicu atau aksi berikutnya adalah `work` atau perbaikan, gunakan jeda kerja penuh Bab 10. | USULAN | CR-002, OQ-046 |
| GAME-412 | Jika kelak ada debuff pada atribut yang sama, selama bertumpang tindih hanya debuff yang berlaku. | USULAN | — |
| GAME-413 | Efek tidak mengubah uang, energi, peluang mutu, hadiah, jatah temuan atau jumlah klaim. | USULAN | OQ-012, OQ-016, RSK-022 |
| GAME-414 | Jika aktivasi bersamaan, hanya produk yang berhasil aktif yang habis. | USULAN | — |
| GAME-415 | Unit tambahan Alchemy mempertahankan cabang, tahap dan pembuat hasil yang sama serta tidak dihitung sebagai aksi tambahan untuk quest. | USULAN | — |
| GAME-416 | Efek barang langka yang terpasang boleh berjalan bersama satu spesialti aktif. | USULAN | OQ-043 |

## Bab 12 · Progression

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-441 | EXP pemain dan EXP tiap profesi terpisah. | Tanpa label | OQ-002 |
| GAME-442 | Quest menjadi jalur progres utama. | USULAN | CR-002, CR-005, CR-024, OQ-025, OQ-087 |
| GAME-443 | `work` memberi EXP pemain dan profesi aktif. | USULAN | CR-002, CR-005, OQ-037 |
| GAME-444 | Quest harian dan mingguan memberi EXP pemain dan EXP profesi aktif, agar quest tetap menjadi jalur kemajuan utama. | USULAN | CR-003, CR-021, OQ-025, OQ-037 |
| GAME-445 | Setiap sumber progres biasa memberi `EXP_SUMBER` pada jalur yang dituju, dibedakan per tahap barang untuk praktik dan terpisah untuk latihan. | USULAN | CR-005, CR-021 |
| GAME-446 | Saat level profesi mencapai `LEVEL_RESEP`, resep tersedia bila tahapnya juga terbuka. | USULAN | — |
| GAME-447 | Setelah memilih profesi, pemain memulai early game dengan pekerjaan dasar. | USULAN | — |
| GAME-448 | Setiap profesi memiliki tingkat keahlian Beginner, Intermediate, Advance, Master lalu Legendary. | USULAN | CR-003, OQ-060 |
| GAME-449 | Naik ke tingkat keahlian berikutnya memerlukan kelulusan ujian lisensi dari Onee-sama. | Tanpa label | CR-003, OQ-029 |
| GAME-450 | Pemain yang belum lulus ujian tetap berada di level gerbang profesi itu dan tetap menerima EXP profesi sebagai EXP tertahan. | Tanpa label | CR-003, OQ-060 |
| GAME-451 | Tingkat keahlian, lisensi dan EXP tertahan tersimpan terpisah untuk setiap profesi. | USULAN | CR-003, OQ-002 |
| GAME-452 | Kekurangan satu jalur pemasok menggagalkan ujian meskipun EXP dari semua sumber melampaui ambang. | Tanpa label | OQ-029 |
| GAME-453 | Kelulusan satu gerbang tidak membuka gerbang berikutnya, berapa pun EXP yang tertahan. | USULAN | CR-003 |
| GAME-454 | Pemain dapat mencapai endgame tanpa pencurian, kompetisi, marriage atau gambling. | Tanpa label | OQ-026 |
| GAME-455 | Tingkat Legendary membuka endgame profesi itu dan kesempatan membuat Mahakaryanya, tanpa memberikan karya secara otomatis. | Tanpa label | CR-002, CR-003, OQ-050 |
| GAME-456 | Klaim ulang hadiah yang sama tidak menambah EXP. Pergantian server tidak membuka jalur progres baru. | Tanpa label | — |
| GAME-457 | Pemain yang menjual kembali hasil sendiri melalui mitra tidak dapat memakainya untuk lulus. | Tanpa label | OQ-029 |
| GAME-458 | Setelah pemain lulus, EXP tertahan langsung menaikkan level ke level yang sesuai. | Tanpa label | CR-003, CR-008, OQ-060, OQ-086 |
| GAME-459 | Tingkat keahlian menentukan bahan tingkat lanjut yang dapat dibuat pemain dalam profesi itu. | Tanpa label | CR-003, OQ-060 |
| GAME-460 | Pekerjaan di atas tingkat keahlian pemain gagal tanpa konsumsi, kecuali pekerjaan yang sedang diujikan. | USULAN | CR-003 |
| GAME-461 | Pekerjaan lanjutan tingkat 2 dan 3 memakai masukan tingkat tepat di bawahnya buatan pemain lain, melalui sepuluh jalur yang sama di Bab 09. | Tanpa label | CR-003 |
| GAME-462 | `AMBANG_EXP` profesi disusun agar waktu kumulatif menuju level tumbuh menurut kuadrat level. | Tanpa label | CR-003 |
| GAME-463 | Pekerjaan dengan tingkat lebih tinggi memberi EXP lebih besar per energi, sehingga ambang yang membesar tidak menuntut energi harian tambahan. | USULAN | CR-003 |
| GAME-464 | Pemain dapat membuat barang pada tingkat keahliannya dan semua tingkat di bawahnya. | USULAN | CR-005 |
| GAME-465 | Produksi massal hanya menghemat waktu. | USULAN | RSK-002 |
| GAME-466 | Satu aksi produksi massal dihitung sebagai satu pekerjaan untuk kesempatan pameran, target quest harian, quest mingguan, event dan permintaan Onee-sama, serta untuk satu undian kejadian menurut `PELUANG_KEJADIAN`, berapa pun jumlah barangnya. | USULAN | CR-005, CR-023 |
| GAME-467 | Pada produksi massal, efek spesialti dan barang langka berefek berlaku per barang, sama seperti bila setiap barang dibuat satu per satu. | USULAN | CR-005 |
| GAME-468 | Setelah quest pemula, pemain dengan profesi aktif boleh memilih praktik di Discord dengan membeli satu unit hasil graf profesi lain melalui penawaran satuan pemain lain. | USULAN | CR-005 |
| GAME-469 | Praktik memakai `KERJA_PRAKTIK` hitungan GAME-240 atau `KERJA_SURPLUS` yang positif dan lebih kecil bila stok mencapai `STOK_SURPLUS`. | USULAN | CR-005 |
| GAME-470 | Praktik menghabiskan bahan atau barang habis pakai dan menyimpan perlengkapan atau struktur utuh di ruang belajar pribadi menurut GAME-096. | USULAN | CR-005 |
| GAME-471 | Pembayaran praktik, potongan pasar, penerimaan unit, pemakaian atau pengikatan, hitungan kerja, energi, jeda dan EXP berlaku bersama sekali. | USULAN | CR-005 |
| GAME-472 | Setelah quest pemula, pemain dengan profesi aktif boleh membuat sketsa pribadi tanpa membeli barang. | USULAN | CR-005 |
| GAME-473 | Pemilik boleh mengisi tempat kosong sekali dengan satu hasil graf profesi lain yang memenuhi GAME-474. | USULAN | CR-005 |
| GAME-474 | Untuk praktik, galeri, latihan serta bahan dan alat pameran, hanya hasil graf buatan pemain lain yang sah. | USULAN | CR-005 |

## Bab 13 · Gambling (draf Post-MVP)

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-481 | Gambling tidak tersedia dalam MVP. | Tanpa label | OQ-006 |
| GAME-482 | Keikutsertaan dan hasil gambling tidak memberi EXP, kelulusan, bahan, gelar atau hak atas pengakuan Mahakarya. | Tanpa label | CR-002, OQ-050 |
| GAME-483 | Dalam model uji OQ-003, satu undian menghasilkan menang atau kalah menurut `PELUANG_MENANG`. | USULAN | OQ-003 |
| GAME-484 | Taruhan tepat pada `BATAS_TARUHAN` masih memenuhi batas per putaran apabila seluruh taruhan muat dalam sisa `BATAS_TARUHAN_HARIAN` pemain. | USULAN | — |
| GAME-485 | Ketika total taruhan mencapai batas harian, pemain berhenti sampai hari berikutnya menurut Bab 10, termasuk bila putaran terakhir menang. | USULAN | — |
| GAME-486 | Taruhan yang tidak positif, melampaui batas atau tidak dapat dibayar sesuai GAME-041 dan GAME-048 gagal tanpa pengundian, potongan atau pemakaian jatah. | USULAN | — |
| GAME-487 | Hasil undian pada model uji tidak dapat dipakai untuk membeli pasokan, membayar biaya profesi atau membuka quest, resep dan ujian. | USULAN | — |
| GAME-488 | DEPRECATED. | Tanpa label | — |
| GAME-489 | Pengulangan putaran yang sudah selesai mempertahankan hasil semula tanpa undian atau pembayaran kedua. | USULAN | — |
| GAME-490 | Taruhan serentak lintas server berbagi saldo dan batas harian. | USULAN | — |

## Bab 14 · Marketplace

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-521 | Pemain dapat menemukan penawaran dari server lain dalam ekonomi yang sama. | Tanpa label | OQ-001 |
| GAME-522 | Penawaran menampilkan barang, jumlah, asal produksi dan satu harga bulat positif untuk seluruh paket. | USULAN | CR-005, CR-021, CR-023, OQ-048 |
| GAME-523 | Barang yang ditawarkan disisihkan dari stok penjual sampai laku, ditarik atau berakhir, lalu yang belum laku kembali tersedia. | Tanpa label | OQ-048 |
| GAME-524 | Saat pembelian selesai, pembeli memperoleh jumlah yang disepakati dan penjual menerima harga dikurangi potongan menurut GAME-063 dan GAME-064. | USULAN | CR-005, CR-009, CR-021, OQ-048, OQ-088 |
| GAME-525 | Tanpa penawaran pemain, pasar kosong dan tidak menghasilkan uang bagi penjual. | Tanpa label | OQ-037 |
| GAME-526 | Penawaran aktif seorang pemain di semua server paling banyak `BATAS_PENAWARAN`. | Tanpa label | OQ-048 |
| GAME-527 | Penawaran tidak dapat dibeli sejak `MASA_PENAWARAN` berakhir. | Tanpa label | OQ-048 |
| GAME-528 | Pembelian gagal tanpa pembayaran jika barang sudah terjual, tidak memenuhi syarat perdagangan, atau tidak lagi tersedia dalam jumlah yang disepakati. | Tanpa label | — |
| GAME-529 | Jika harga atau barang berubah sejak pembeli menyetujuinya, transaksi dengan syarat lama gagal tanpa memindahkan nilai. | Tanpa label | — |
| GAME-530 | Saldo yang kurang untuk total pembayaran atau persediaan yang tidak muat menggagalkan pembelian bagi kedua pihak. | Tanpa label | — |
| GAME-531 | Pembelian mempertahankan pembuat, tahap hasil dan kondisi barang menurut Bab 04–05. | Tanpa label | — |
| GAME-532 | Transaksi bab ini dapat diselesaikan di situs pemain atau lewat slash command Discord, dengan harga, batas dan pemeriksaan yang sama. | Tanpa label | OQ-021 |
| GAME-533 | Klik ganda pada pembelian yang sama tidak menggandakan pembayaran atau barang. | Tanpa label | — |
| GAME-534 | Jika pembelian, penarikan penawaran dan pertukaran Bab 15 memperebutkan unit terakhir, hanya satu pihak yang dapat memperoleh atau mempertahankan unit itu. | Tanpa label | — |
| GAME-535 | Perdagangan melingkar melalui akun perantara tidak mengubah pembuat atau membuktikan pemakaian lanjutan. | Tanpa label | OQ-030, RSK-015 |
| GAME-536 | Memasang ulang atau menjual kembali barang tidak menerbitkan ulang hadiah produksi. | Tanpa label | — |
| GAME-537 | Toko menjual barang umum yang dipasok sistem, terpisah dari pasar. | Tanpa label | — |
| GAME-538 | Barang umum dari sistem setara hasil dasar dan tidak memiliki pembuat pemain, sehingga gagal memenuhi masukan pekerjaan lanjutan, ujian, boss dan Mahakarya. | USULAN | OQ-029, OQ-069 |
| GAME-539 | Sistem menjual barang umum pada `HARGA_SISTEM` yang lebih tinggi daripada harga wajar barang pemain, paling banyak `JATAH_BELI_SISTEM` unit per pemain per hari. | USULAN | CR-024, OQ-069, OQ-097 |
| GAME-540 | Sistem tidak membeli barang dari pemain, kecuali lewat permintaan Onee-sama GAME-552. | USULAN | OQ-069 |
| GAME-541 | Lelang menerima barang langka berefek yang tidak soulbound, dan barang itu tidak dapat dipasang sebagai penawaran biasa. | Tanpa label | — |
| GAME-542 | Penjual menetapkan harga awal, dan lelang terbuka bagi pemain semua server selama `DURASI_LELANG`. | USULAN | CR-009, OQ-048, OQ-089 |
| GAME-543 | Uang penawar tertinggi disisihkan sampai lelang selesai dan langsung bebas kembali saat penawarannya terlampaui. | USULAN | CR-009, OQ-048, OQ-090 |
| GAME-544 | Penawaran yang masuk dalam `PERPANJANGAN_LELANG` terakhir memperpanjang lelang selama waktu yang sama. | USULAN | CR-009, OQ-048, OQ-089 |
| GAME-545 | Potongan lelang dibayar penjual dari harga akhir dan keluar dari ekonomi. | USULAN | — |
| GAME-546 | Penjual tidak dapat menawar lelangnya sendiri atau menariknya setelah ada penawaran. | USULAN | OQ-048 |
| GAME-547 | Pemain dapat memasang permintaan barang yang terlihat dari semua server dengan menyebut jenis, tahap, jumlah dan bayaran. | USULAN | — |
| GAME-548 | Pemain juga dapat memasang permintaan jasa untuk perbaikan oleh profesi dan peningkatan rumah. | USULAN | — |
| GAME-549 | Bayaran disisihkan dari saldo peminta saat permintaan dipasang. | USULAN | — |
| GAME-550 | Pemain pertama yang memenuhi seluruh permintaan pemain atau menyelesaikan jasanya menerima bayaran dikurangi potongan menurut GAME-063 dan GAME-064. | USULAN | CR-005, CR-021 |
| GAME-551 | Penjual diberi tahu saat barangnya laku, dan peminta diberi tahu saat permintaannya dipenuhi. | USULAN | — |
| GAME-552 | Pemilik bot dapat memasang permintaan atas nama Onee-sama dan menentukan sendiri isi serta hadiahnya. | Tanpa label | CR-009, OQ-092 |
| GAME-553 | Permintaan Onee-sama meminta penyerahan barang buatan pemain atau penyelesaian sejumlah pekerjaan graf. | USULAN | CR-023, CR-025, OQ-171 |
| GAME-554 | Hadiah permintaan Onee-sama dapat berupa uang, barang setara hasil dasar, alat bermutu tinggi, atau gelar dan kosmetik khusus yang tidak dijual di tempat lain. | USULAN | CR-009, CR-023, OQ-091, OQ-120 |
| GAME-555 | Barang yang diserahkan untuk permintaan Onee-sama keluar dari peredaran. | Tanpa label | RSK-002 |
| GAME-556 | Permintaan pemain dibatasi `BATAS_PERMINTAAN` per pemain dan berakhir setelah `MASA_PERMINTAAN`. | USULAN | — |
| GAME-557 | Permintaan Onee-sama dapat dipenuhi oleh sebanyak `KUOTA_PEMENUH` pemain, masing-masing sekali. | USULAN | — |
| GAME-558 | Selama permintaan perbaikan terbuka, barang tetap milik peminta tetapi tidak dapat dipakai atau dijual. | USULAN | — |
| GAME-559 | Peminta tidak dapat memenuhi permintaannya sendiri. | USULAN | — |
| GAME-560 | Pemasangan dan pembatalan permintaan Onee-sama mengikuti GAME-803. | USULAN | — |

## Bab 15 · Trading

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-561 | Pemain dapat berjual beli langsung. | Tanpa label | OQ-049 |
| GAME-562 | Persetujuan berlaku untuk mitra, jenis barang, kondisi, jumlah dan pembayaran yang sama dengan yang disetujui. | Tanpa label | — |
| GAME-563 | Pertukaran selesai ketika masing-masing pihak menerima seluruh bagian yang disepakati. | Tanpa label | — |
| GAME-564 | Usulan tanpa barang atau tanpa pembayaran ditolak, kecuali hadiah ulang tahun GAME-576. | USULAN | — |
| GAME-565 | Jual beli langsung selalu menukar barang dengan uang dalam jumlah bulat positif. | Tanpa label | OQ-049 |
| GAME-566 | Penyerahan tepat pada sisa `BATAS_TRANSFER` diperbolehkan, dan penyerahan yang melebihi sisanya gagal seluruhnya. | Tanpa label | CR-009, OQ-093 |
| GAME-567 | Penolakan atau perubahan isi setelah persetujuan membatalkan persetujuan lama tanpa memindahkan nilai. | Tanpa label | — |
| GAME-568 | Jika salah satu pihak kekurangan barang, saldo atau ruang yang diperlukan, keduanya mempertahankan kepemilikan semula. | Tanpa label | — |
| GAME-569 | Syarat perdagangan barang Bab 04 berlaku juga pada jalur langsung. | Tanpa label | — |
| GAME-570 | Pertukaran yang selesai mempertahankan pembuat asli pada persediaan Bab 03 dan tidak dihitung sebagai pekerjaan lanjutan Bab 06. | Tanpa label | — |
| GAME-571 | Klik ganda pada persetujuan yang sama tidak mengulang pertukaran. | Tanpa label | — |
| GAME-572 | Jika penjualan pasar dan pertukaran langsung memerlukan stok atau saldo yang sama, jumlah yang diserahkan tidak boleh melebihi yang tersedia. | Tanpa label | — |
| GAME-573 | Pengembalian melalui rangkaian akun tidak mengubah asal barang maupun membuka kembali batas transfer yang telah terpakai dalam periode yang sama. | Tanpa label | OQ-030 |
| GAME-574 | Menerima kembali barang yang sama tidak memberi hadiah produksi atau memperbarui hak bonus pemain baru. | Tanpa label | — |
| GAME-575 | Barang langka berefek tidak dapat diserahkan lewat pertukaran langsung. | Tanpa label | — |
| GAME-576 | Pemberian tanpa pembayaran hanya diperbolehkan kepada pemain yang sedang berulang tahun menurut GAME-017. | Tanpa label | OQ-049 |
| GAME-577 | Pemain yang berulang tahun menerima paling banyak dua barang hadiah pada hari itu, dihitung dari semua pemberi. | USULAN | CR-009, OQ-049, OQ-093 |
| GAME-578 | Barang soulbound tidak dapat dihadiahkan. | USULAN | — |
| GAME-579 | Barang hadiah mempertahankan pembuat asli dan tetap mengikuti syarat pasokan OQ-029. | USULAN | OQ-029 |
| GAME-580 | Harga jual beli langsung setelah dikurangi `BIAYA_TRANSFER` harus lebih dari nol dan paling sedikit sebesar biaya produksi acuan ditambah `UNTUNG_MINIMAL`. | Tanpa label | CR-009, CR-010, OQ-100, OQ-118 |

## Bab 16 · Marriage

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-601 | Dua pemain berbeda yang belum memiliki pasangan dapat menikah setelah keduanya menyetujui pasangan yang sama melalui slash command, termasuk pada sesi berbeda. | USULAN | — |
| GAME-602 | Pasangan dapat membuka profil satu sama lain dari hubungan yang tampil di profil mereka dan melihat profesi aktif mitranya. | USULAN | — |
| GAME-603 | Menikah tidak memerlukan barang atau biaya dan tidak memberi uang, diskon, energi, tambahan EXP pemain atau profesi, maupun akses ke persediaan pasangan. | Tanpa label | OQ-063 |
| GAME-604 | Sampai penerima menyetujui permintaan, pengirim boleh menariknya dan kedua pemain tetap dapat bermain tanpa status pasangan. | USULAN | — |
| GAME-605 | Salah satu pasangan dapat mengakhiri hubungan tanpa menunggu kehadiran atau persetujuan pasangannya. | USULAN | OQ-064 |
| GAME-606 | Perceraian mempertahankan barang, rumah, saldo, progres pribadi dan pertukaran yang sudah selesai. | USULAN | — |
| GAME-607 | Persetujuan atas permintaan yang sudah ditolak, ditarik atau gugur karena salah satu pihak menikah gagal tanpa mengubah hubungan saat ini. | USULAN | — |
| GAME-608 | Permintaan kepada akun sendiri atau pemain yang masih memiliki pasangan gagal di semua server. | USULAN | — |
| GAME-609 | Pemain tanpa pasangan tetap dapat mencapai endgame dan tidak dapat dijadikan sasaran pencurian atas dasar hubungan pemain lain. | Tanpa label | OQ-026 |
| GAME-610 | Pasangan tetap memerlukan persetujuan transaksi Bab 15 dan memenuhi syarat pembuat Bab 06. | USULAN | — |
| GAME-611 | Jika beberapa persetujuan memperebutkan pemain yang sama, hanya hubungan pertama yang sah terbentuk. | USULAN | — |
| GAME-612 | Mengulangi perceraian atas hubungan lama tidak mengakhiri hubungan baru, termasuk bila kedua pemain menikah lagi satu sama lain. | USULAN | — |
| GAME-613 | Setiap pernikahan memiliki EXP dan tier sendiri, terpisah dari EXP pemain dan profesi. | Tanpa label | OQ-063 |
| GAME-614 | `work` yang dijalankan salah satu pasangan menambah EXP pernikahan, tanpa mengurangi hasil `work` untuk dirinya, sampai `JATAH_EXP_NIKAH` per orang per hari. | USULAN | OQ-063 |
| GAME-615 | Tier pernikahan naik ketika EXP pernikahan mencapai `AMBANG_TIER` dan usia pernikahan mencapai `USIA_TIER`, sehingga tier tinggi menandakan pasangan yang awet. | USULAN | CR-009, OQ-063, OQ-094 |
| GAME-616 | Kedua profil menampilkan tier dan tanggal menikah. | USULAN | OQ-026 |
| GAME-617 | Perceraian mengakhiri EXP dan tier pernikahan itu. | Tanpa label | OQ-064 |

## Bab 17 · Housing

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-641 | Pemain dapat memakai dan menghias rumah dasar tanpa biaya peningkatan. | USULAN | CR-005 |
| GAME-642 | Builder aktif mengerjakan peningkatan rumah atas permintaan pemilik. | USULAN | CR-005 |
| GAME-643 | Pencurian awalnya nonaktif. | USULAN | OQ-026 |
| GAME-644 | Selisih mutlak level pemain tidak boleh melebihi `RENTANG_LEVEL` dan selisih mutlak tingkat rumah tidak boleh melebihi `RENTANG_RUMAH`. | Tanpa label | — |
| GAME-645 | Saat ikut, setiap peserta menyisihkan `CADANGAN_RUMAH` dari saldonya. | USULAN | — |
| GAME-646 | Bila pencurian berhasil menurut `PELUANG_CURI`, korban mempertahankan `KOMPENSASI_RUMAH` dari cadangannya dan penyerang menerima sisanya. | USULAN | OQ-026 |
| GAME-647 | Selisih tepat di kedua batas diperbolehkan. | USULAN | — |
| GAME-648 | Setelah setiap percobaan sah, semua penyerang harus menunggu selama `JEDA_KORBAN` sebelum dapat menyasar pemain itu lagi. | USULAN | OQ-004, OQ-026 |
| GAME-649 | Pemain dapat keluar kapan saja dan membebaskan cadangannya. | USULAN | — |
| GAME-650 | Jika tingkat rumah berubah sejak persetujuan, bahan atau biaya kurang, atau tingkat sudah maksimal, peningkatan gagal tanpa pemakaian bahan, uang atau energi. | USULAN | — |
| GAME-651 | Serangan terhadap diri sendiri atau peserta yang tidak lagi memenuhi syarat gagal tanpa undian, transfer atau pemakaian jatah. | USULAN | OQ-039, OQ-040 |
| GAME-652 | Rumah tidak menggantikan struktur tambang atau bengkel. | Tanpa label | OQ-027 |
| GAME-653 | Peningkatan memakai energi dan jeda kerja Builder menurut Bab 10 tanpa menerbitkan struktur atau kelulusan. | USULAN | OQ-046 |
| GAME-654 | Dari serangan serentak terhadap sasaran yang sama, hanya percobaan sah pertama dapat mengubah cadangan dan memulai jeda. | USULAN | — |
| GAME-655 | Keluar, masuk kembali, meningkatkan rumah atau berganti server tidak menghapus jatah yang terpakai atau perlindungan korban. | USULAN | — |
| GAME-656 | Cadangan yang disisihkan tidak dapat dibelanjakan. | USULAN | — |
| GAME-657 | Persetujuan pemilik hanya berlaku untuk satu peningkatan ke tingkat yang dituju. | USULAN | — |
| GAME-658 | Pencurian memakai batas percobaan dan jeda korban tersendiri tanpa memotong energi kerja. | USULAN | OQ-046 |
| GAME-659 | Pemilik dapat memasang perabot hingga `BATAS_PERABOT` per rumah. | USULAN | CR-005 |

## Bab 18 · Quest

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-681 | Quest pemula menjadi sumber uang pertama dan quest menjadi jalur progres utama. | Tanpa label | OQ-025, OQ-037 |
| GAME-682 | Pemilihan profesi pertama dan penyelesaian pekerjaan dasar pertama menjadi langkah berurutan tanpa pembelian. | USULAN | — |
| GAME-683 | Total pembayaran seluruh langkah sama dengan hadiah quest pemula. | USULAN | — |
| GAME-684 | Quest harian meminta penyelesaian `TARGET_HARIAN` pekerjaan graf yang sudah terbuka. | USULAN | — |
| GAME-685 | Onee-sama membuka ujian lisensi saat level profesi aktif mencapai gerbang 25, 50, 75 atau 100. | USULAN | CR-003, OQ-060 |
| GAME-686 | Setiap unit wajib dalam ujian berasal dari produksi lintas profesi atau lanjutan pemain lain sesuai cabang. | Tanpa label | CR-003, CR-008, OQ-029, OQ-085 |
| GAME-687 | Kelulusan memberi lisensi tingkat keahlian berikutnya pada profesi yang diuji. | USULAN | CR-003 |
| GAME-688 | Saat hari atau minggu berganti menurut Bab 10, hitungan periode itu yang belum selesai tidak dibawa atau dibayar. | Tanpa label | OQ-047 |
| GAME-689 | Jika pemasok sepi, pemain tetap dapat menyelesaikan target harian melalui pekerjaan dasar tanpa memperoleh kelulusan ujian. | Tanpa label | — |
| GAME-690 | Masukan dasar, hadiah tanpa pembuat, hasil gabungan tanpa tahap, atau satu unit yang salah satu pembuat asalnya adalah peserta menggagalkan ujian sebelum pemakaian. | USULAN | — |
| GAME-691 | Jika hadiah tidak muat pada batas yang berlaku, langkah dan pembayarannya tidak diselesaikan sebagian. | USULAN | OQ-040, OQ-041 |
| GAME-692 | Pembayaran langkah pertama menyertai pilihan profesi pertama sebelum `work` tersedia. | USULAN | CR-002 |
| GAME-693 | Quest dapat memberi barang bermutu tinggi. | USULAN | CR-002, OQ-053 |
| GAME-694 | Pekerjaan ujian mengikuti energi dan jeda pekerjaan biasa. | USULAN | OQ-046 |
| GAME-695 | Pindah profesi atau server tidak mengulang langkah pemula. | Tanpa label | — |
| GAME-696 | Sistem menghitung satu pekerjaan sekali per target meskipun hasilnya bertambah karena spesialti. | USULAN | — |
| GAME-697 | Quest mingguan meminta penyelesaian `TARGET_MINGGUAN` pekerjaan lintas profesi atau lanjutan yang memakai masukan buatan pemain lain. | USULAN | CR-009, OQ-050, OQ-095 |
| GAME-698 | Quest mingguan juga dapat memberi satu barang langka berefek khas quest menurut `PELUANG_LANGKA`. | USULAN | OQ-043 |
| GAME-699 | Pemain baru memperoleh hadiah pada tujuh hari yang berbeda, sekali per akun. | Tanpa label | — |
| GAME-700 | Hadiah satu hari dapat diklaim setelah pemain menyelesaikan satu pekerjaan graf atau `work` pada hari itu, paling banyak satu hadiah per hari menurut GAME-381. | Tanpa label | CR-009, CR-019, OQ-096, OQ-138 |
| GAME-701 | Isi hadiah mengikuti `HADIAH_TUJUH_HARI` dan terdiri atas uang serta barang setara hasil dasar. | USULAN | — |
| GAME-702 | Hadiah hari pertama memuat satu alat sederhana sesuai profesi aktif: penyangga untuk Miner, tungku untuk Blacksmith, dan perlengkapan untuk Jewelcraft serta Alchemy. | Tanpa label | CR-009, OQ-096 |
| GAME-703 | Alat sederhana setara hasil dasar bermutu terendah dan terikat pada penerimanya. | USULAN | — |
| GAME-704 | Pindah profesi, berganti server atau memulai ulang tidak mengulang hadiah tujuh hari dan tidak memberi alat sederhana kedua. | USULAN | RSK-015 |
| GAME-705 | Hadiah quest harian dan mingguan, termasuk GAME-698, cair saat pemain mengklaimnya di situs atau di Discord, dan hanya klaim sah pertama yang berlaku. | Tanpa label | — |
| GAME-706 | Setelah quest pemula selesai, Onee-sama menitipkan satu permintaan per hari. | USULAN | CR-021 |
| GAME-707 | Pemain boleh menyerahkan jenis apa pun dari profesi dan tahap yang diminta. | USULAN | CR-021 |
| GAME-708 | Bila pasar tidak memiliki penawaran dari profesi yang diminta, pemain dapat berganti ke profesi lain pada giliran itu tanpa biaya. | USULAN | CR-021 |
| GAME-709 | Saat diserahkan, barang keluar dari peredaran dan pemain menerima `EXP_TITIPAN` untuk pemain dan profesi aktif serta satu tingkat benda koleksi pilihannya dari set yang sedang berjalan. | USULAN | CR-021, CR-024, CR-025, OQ-168, OQ-170, OQ-172 |
| GAME-710 | Titipan berganti pukul 00.00 WIB. | USULAN | CR-021 |
| GAME-711 | Pemain dapat membeli satu bekal belajar per hari seharga `HARGA_BEKAL`. | USULAN | CR-021 |
| GAME-712 | Set koleksi berganti setiap bulan. | USULAN | CR-021, CR-024 |
| GAME-713 | Pemain memilih sendiri benda yang dibeli seharga `HARGA_KOLEKSI`, paling banyak `JATAH_KOLEKSI` per hari. | USULAN | CR-021 |
| GAME-714 | Benda koleksi terikat pada akun, tampil di profil dan hanya mengubah tampilan menurut GAME-061. | USULAN | CR-021 |
| GAME-715 | Toko menjual hiasan profil dalam beberapa tingkat harga, dari murah sampai sangat mahal, dengan pilihan yang berganti. | USULAN | CR-021, CR-023 |

## Bab 19 · Achievement

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-721 | Penyelesaian achievement memberi EXP. Pemain menerima `EXP_SUMBER` pada jalur pemain sekali per achievement untuk seluruh akun. | USULAN | OQ-025 |
| GAME-722 | Koleksi mencatat pencapaian ketika pemain sendiri memenuhi syaratnya. | USULAN | CR-002, OQ-050 |
| GAME-723 | Pemain dapat menampilkan gelar yang sudah diperolehnya atau melepasnya tanpa menghapus pencapaian. | USULAN | — |
| GAME-724 | Pemain pada level maksimal tetap dapat menambah koleksi dan gelar tanpa menerima uang pengganti EXP. | USULAN | — |
| GAME-725 | Pergantian musim tidak mengulang hak EXP atas achievement yang sama meskipun tampilan atau gelarnya berubah. | USULAN | OQ-053 |
| GAME-726 | Permintaan memasang gelar yang belum diperoleh gagal tanpa mengubah gelar sebelumnya. | USULAN | — |
| GAME-727 | Pembelian barang atau pencantuman nama sebagai pemasok tidak memberikan achievement pembuat Mahakarya. | USULAN | CR-002 |
| GAME-728 | Profil Bab 01 menampilkan gelar pilihan. | USULAN | — |
| GAME-729 | EXP achievement tidak menggantikan kelulusan ujian atau pemakaian pasokan pemain lain dalam Mahakarya. | Tanpa label | CR-002, OQ-029 |
| GAME-730 | Pemain yang tidak mengikuti kompetisi tetap dapat memperoleh gelar dari ujian Onee-sama. | USULAN | OQ-026 |
| GAME-731 | Penyelesaian serentak dari beberapa server hanya menambah satu entri dan satu imbalan untuk achievement yang sama. | USULAN | — |
| GAME-732 | Pindah profesi, mengulang pembuatan atau mengganti gelar tidak membuka kembali klaim EXP. | USULAN | — |

## Bab 20 · Event

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-761 | Setiap musim membawa tampilan dan gelar baru. | Tanpa label | OQ-053 |
| GAME-762 | Penyelesaian event memberi EXP dan menjadi salah satu sumber barang langka bermutu tinggi. | Tanpa label | CR-002, OQ-025, OQ-053 |
| GAME-763 | Pemain menyelesaikan event dengan menuntaskan `TARGET_EVENT` pekerjaan graf selama `DURASI_EVENT` sejak pembukaan. | USULAN | OQ-050 |
| GAME-764 | Saat target tercapai, pemain memperoleh tampilan dan gelar musim itu, `EXP_SUMBER` pada jalur pemain serta `HASIL_LANGKA` unit bahan langka tambahan untuk Mahakarya. | USULAN | CR-002 |
| GAME-765 | Pekerjaan diterima sejak saat pembukaan hingga sebelum saat penutupan. | USULAN | OQ-047 |
| GAME-766 | Hak yang sudah diperoleh tetap berlaku setelah penutupan. | USULAN | — |
| GAME-767 | Pekerjaan gagal atau dibatalkan tidak menambah hitungan. | USULAN | — |
| GAME-768 | Bila hadiah tidak muat, hak atas seluruh paket tetap menunggu sampai tersedia ruang. | USULAN | OQ-041 |
| GAME-769 | Pekerjaan yang sama dapat memenuhi target harian dan musiman dengan biaya kerja biasa. | USULAN | — |
| GAME-770 | Gelar mengikuti GAME-723 dan GAME-728. | USULAN | CR-002, OQ-026 |
| GAME-771 | Satu pekerjaan menambah hitungan sekali meski jumlah hasil meningkat. | USULAN | — |
| GAME-772 | Penyelesaian serentak di batas target atau pengulangan penerimaan paket tertunda memberi paling banyak satu paket per pemain untuk event yang sama. | USULAN | — |
| GAME-773 | Bahan langka dari quest, event dan boss merupakan kategori tambahan, terpisah dari bahan mentah dan olahan graf. | USULAN | OQ-043 |
| GAME-774 | Penyelesaian event juga dapat memberi satu barang langka berefek khas musim itu menurut `PELUANG_LANGKA`. | USULAN | OQ-043 |
| GAME-775 | Selama musim GAME-763, setiap aksi pekerjaan graf biasa yang berhasil memberi `POIN_PAMERAN` untuk sketsa musim dan membuka satu permintaan pameran opsional. | USULAN | CR-005 |
| GAME-776 | Sebelum musim berakhir, pemain boleh menyerahkan sekali satu bahan mentah, bahan olahan atau barang habis pakai lanjutan tingkat 3 dari cabang yang diminta menurut GAME-474. | USULAN | CR-005 |
| GAME-777 | Poin pameran hanya mencatat koleksi profil musim itu, tanpa memengaruhi target atau hadiah event. | USULAN | CR-005 |

## Bab 21 · Moderation

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-801 | Sengaja menggandakan hadiah, memakai akun ganda untuk mengambil hak berulang, memasok akun lain menurut GAME-825, merekayasa transfer untuk menghindari batas, atau memalsukan keramaian demi temuan merupakan pelanggaran. | USULAN | CR-002, CR-022, OQ-030 |
| GAME-802 | Staf yang berwenang dapat meninjau profil, statistik dan riwayat ledger pemain, serta membekukan atau menangguhkan akun untuk sementara. | Tanpa label | OQ-007 |
| GAME-803 | Setiap tindakan staf yang mengubah nilai atau hak akses memerlukan alasan dan konfirmasi dua langkah. | Tanpa label | OQ-007 |
| GAME-804 | Jika terdapat bukti nilai bermasalah yang masih dapat dipindahkan, staf dapat membekukan perubahan nilai akun selama pemeriksaan. | USULAN | OQ-067 |
| GAME-805 | Setelah pelanggaran terbukti, dampak yang terukur dikoreksi menurut GAME-802. | Tanpa label | CR-009, CR-022, OQ-067, OQ-102 |
| GAME-806 | Pembekuan tetap mengizinkan pemain melihat profil. | USULAN | — |
| GAME-807 | Jika transaksi selesai sebelum pembekuan, staf menilai hasil akhirnya. | USULAN | — |
| GAME-808 | Koreksi yang disetujui pemilik bot tetap dapat memulihkan nilai selama pembekuan tanpa memberi pemain hak bertransaksi. | USULAN | — |
| GAME-809 | Tindakan tanpa kewenangan, alasan atau konfirmasi yang diwajibkan gagal tanpa mengubah nilai atau hak akses. | Tanpa label | OQ-007 |
| GAME-810 | Jika selisih tidak dapat dibuktikan atau pengurangannya melebihi stok atau saldo yang tersedia, staf tidak menerapkan koreksi sebagian dan meninjau kembali perpindahan berikutnya. | USULAN | — |
| GAME-811 | Koreksi saldo dan persediaan menambah entri kompensasi. | Tanpa label | OQ-007 |
| GAME-812 | Perubahan persediaan mempertahankan asal, tahap, seri dan kondisi yang dapat dibuktikan. | USULAN | CR-002 |
| GAME-813 | Konfirmasi berulang atau dua koreksi serentak untuk selisih yang sama tidak boleh memulihkan lebih dari selisih yang terbukti. | USULAN | — |
| GAME-814 | Perdagangan timbal balik, koneksi voice yang lama atau klik ganda saja tidak membuktikan kesengajaan. | USULAN | CR-002, CR-022, OQ-030 |
| GAME-815 | Pindah server tidak mengakhiri pembekuan atau penangguhan. | USULAN | — |
| GAME-816 | Peran yang tersedia adalah pemilik bot, pengelola event dan moderator. | Tanpa label | — |
| GAME-817 | Staf tidak dapat menambah uang atau barang langsung ke akun siapa pun, termasuk akunnya sendiri. | Tanpa label | — |
| GAME-818 | Pemain menyampaikan keluhan dengan menceritakannya lewat perintah bot. | Tanpa label | CR-009, OQ-101 |
| GAME-819 | Hanya pemilik bot yang dapat memblokir akun secara permanen, sebagai hukuman terberat untuk pelanggaran paling parah. | USULAN | CR-022 |
| GAME-820 | Hadiah permintaan Onee-sama yang dibuat pengelola event memakai jatah tersendiri, terpisah dari `ANGGARAN_ONEE_SAMA`. | Tanpa label | CR-009, OQ-070, OQ-103 |
| GAME-821 | Saat akun diblokir permanen, penawaran dan permintaannya yang masih terbuka ditarik dari pasar. | USULAN | CR-010, OQ-119 |
| GAME-822 | Pemain yang ditangguhkan dapat mengajukan banding lewat perintah bot, yang tetap dapat dipakai selama akunnya dibekukan. | USULAN | CR-009, CR-022, OQ-101 |
| GAME-823 | `JEDA_EVENT` dapat diubah langsung oleh pemilik bot tanpa CR, sebagai pengecualian dari batasan angka ekonomi OQ-007. | USULAN | OQ-007 |
| GAME-824 | Pelanggaran keempat dan seterusnya naik ke pemilik bot untuk dipertimbangkan pemblokiran permanen. | Tanpa label | CR-009, OQ-102 |
| GAME-825 | Memakai akun lain yang dikendalikan orang yang sama untuk memasok uang atau barang kepada satu akun adalah pelanggaran, termasuk lewat perantara dan berapa pun jumlah akunnya. | USULAN | CR-022 |
| GAME-826 | Setelah hari berganti, sistem memeriksa transaksi dan aksi selama `JENDELA_DUGAAN`. | USULAN | CR-022 |
| GAME-827 | Akun penerima masuk golongan "perlu dilihat" bila ada pemasok yang hampir hanya bekerja atau yang harganya jauh dari penjualan sejenis. | USULAN | CR-022 |
| GAME-828 | Golongan dugaan hanya memberi tahu Owner. | USULAN | CR-022 |
| GAME-829 | Setelah Owner menyatakan pelanggaran GAME-825 terbukti, akun pemasok diblokir permanen. | USULAN | CR-022 |
| GAME-830 | Transaksi antarakun dianggap kerja sama antara pemain yang berbeda sampai Owner menyatakan pelanggaran GAME-825 terbukti. | USULAN | CR-022, OQ-030 |
| GAME-831 | Ambang dan cara pemeriksaan tidak ditampilkan kepada pemain. | USULAN | CR-022 |

## Bab 22 · Anti-Exploit Rules

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-841 | Jika pekerjaan berkontribusi pada quest harian dan event, pengulangan permintaan setelah pergantian hari atau musim tetap merujuk pekerjaan asal. | USULAN | — |
| GAME-842 | Jika bonus awal baru cair pada pekerjaan dasar pertama, hanya pekerjaan dalam profesi yang dipilih pertama kali dapat mencairkannya. | USULAN | OQ-045, RSK-017 |
| GAME-843 | Jika pembelian, peningkatan rumah dan penyisihan cadangan bersamaan, gabungan pembayaran dan dana yang disisihkan tidak boleh melampaui saldo bebas sebelum aksi. | USULAN | — |
| GAME-844 | Jika pembayaran, hadiah atau koreksi masuk saat pemain memiliki cadangan rumah, pemeriksaan batas saldo menghitung cadangan sebagai bagian saldo pemilik. | USULAN | — |
| GAME-845 | Jika staf membekukan akun sebelum penyerahan paket event yang tertunda, hak tetap menunggu tanpa penerbitan barang atau EXP. Setelah pembekuan dicabut, hanya paket yang belum diserahkan dapat diterima. | USULAN | — |
| GAME-846 | Bila barang hadiah terikat menurut OQ-043, penggabungan yang akan mengubahnya menjadi barang bebas atau hasil buatan pemain gagal sebelum menghabiskan masukan. | USULAN | CR-002, OQ-043 |
| GAME-847 | Jika koreksi GAME-802 mengenai hadiah yang sudah diterima, pengurangan saldo atau barang tidak membuka kembali klaim maupun jatah asal. | USULAN | CR-002 |
| GAME-848 | Jika staf membuktikan bahwa pemain sengaja memutar nilai melalui pencurian untuk menghindari batas perdagangan, perhitungan selisih mencakup kedua arah transfer serta bagian yang sudah dikembalikan. | USULAN | — |
| GAME-849 | Setiap aksi asal hanya memberi hak latihan, praktik atau pameran sesuai pemicunya sekali. | USULAN | CR-005 |

## Bab 23 · Temuan server

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-901 | Aktivitas obrolan dan voice dapat memicu temuan. | Tanpa label | CR-002, OQ-054 |
| GAME-902 | Sistem hanya menghitung pesan dan orang yang hadir menurut waktu serta status keikutsertaan. | Tanpa label | CR-002 |
| GAME-903 | Obrolan dan voice memakai jatah yang sama. | USULAN | OQ-054 |
| GAME-904 | Dalam setiap `JENDELA_RAMAI`, sistem menghitung akun pengirim pesan yang berbeda dan jumlah menit voice yang memenuhi syarat. | USULAN | — |
| GAME-905 | Satu menit voice dihitung jika sedikitnya dua orang hadir bersama dalam kanal yang sama sepanjang menit itu dan keduanya tidak deafen maupun mute, baik oleh diri sendiri maupun oleh server. | USULAN | OQ-054 |
| GAME-906 | Untuk tiap jalur, bandingkan hitungan jendela yang baru selesai dengan rata-rata jalur itu pada `RIWAYAT_RAMAI` jendela sebelumnya di server yang sama. | USULAN | — |
| GAME-907 | Jika salah satu jalur memenuhi syarat, jatah server masih ada dan tidak ada temuan terbuka, sistem membuka satu temuan bagi anggota server tersebut. | USULAN | CR-002, CR-004, CR-009, OQ-104 |
| GAME-908 | Selama riwayat belum lengkap, server mengumpulkan hitungan tanpa memunculkan temuan. | USULAN | — |
| GAME-909 | Jika kedua jalur memenuhi syarat bersamaan atau masih ada temuan terbuka, paling banyak satu temuan terbuka di server. | USULAN | — |
| GAME-910 | Tepat saat masa pengambilan berakhir, temuan tanpa pemenang gugur tanpa menerbitkan barang atau mengembalikan jatah server. | USULAN | — |
| GAME-911 | Pengambilan yang menghabiskan sisa jatah terakhir pemain diperbolehkan. | USULAN | OQ-047 |
| GAME-912 | Pengambil yang sudah keluar dari server asal, kehabisan jatah atau kekurangan ruang tidak mendapat barang dan tidak menutup kesempatan peserta lain. | USULAN | — |
| GAME-913 | Setelah jatah server habis, jendela berikutnya tetap masuk riwayat tetapi tidak dapat memunculkan temuan sampai hari berganti, termasuk pada akhir pekan. | USULAN | — |
| GAME-914 | Temuan tidak memberi uang, EXP atau bukti pemasok. | USULAN | CR-002 |
| GAME-915 | Klaim temuan tidak mengubah energi atau jeda kerja. | USULAN | OQ-046 |
| GAME-916 | Pengiriman berulang oleh akun yang sama dalam satu jendela tidak menambah jumlah pengirim. | USULAN | — |
| GAME-917 | Saat anggota berebut temuan yang sama, hanya pemenang memakai jatah dan mendapat barang. | USULAN | — |
| GAME-918 | Membuat server, pindah kanal atau masuk kembali tidak memperbarui jatah pemain. | USULAN | — |
| GAME-919 | Pengambilan yang berhasil juga dapat memberi satu potret Onee-sama menurut `PELUANG_POTRET` yang sangat kecil. | USULAN | — |

## Bab 24 · Boss

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-931 | Pemain dapat memperoleh barang langka bermutu tinggi dari boss selain dari quest dan event. | Tanpa label | CR-002, OQ-051, OQ-053 |
| GAME-932 | Pemain dengan profesi aktif dapat menghadapi boss sendiri atau dalam party melalui slash command. | USULAN | OQ-051 |
| GAME-933 | Untuk setiap pertarungan, tiap peserta memilih `JUMLAH_MASUKAN` unit per profesi berupa bahan mentah Miner, perlengkapan Blacksmith, bahan olahan Jewelcraft, barang habis pakai Alchemy dan struktur Builder. | USULAN | — |
| GAME-934 | Pertarungan yang dimulai, menang maupun kalah, menghabiskan bahan mentah, bahan olahan dan barang habis pakai, mengauskan perlengkapan serta struktur menurut Bab 05, dan memakai `ENERGI_AKSI` dari jatah kerja Bab 10 setiap peserta. | USULAN | — |
| GAME-935 | Kemenangan memberi `HASIL_LANGKA` unit bahan langka menurut GAME-773 untuk Mahakarya. | USULAN | CR-002 |
| GAME-936 | Pemakaian terakhir perlengkapan atau struktur yang masih layak tetap sah untuk pertarungan itu. | USULAN | — |
| GAME-937 | Sisa energi tepat sebesar biaya sudah cukup pada setiap jatah yang berlaku. | USULAN | — |
| GAME-938 | Kekurangan satu kategori, masukan yang sudah dijual, unit buatan sendiri atau hadiah tanpa tahap produksi menggagalkan pertarungan sebelum pemakaian pasokan atau energi. | USULAN | — |
| GAME-939 | Jika hadiah tidak muat setelah memperhitungkan konsumsi, energi kurang atau jeda belum selesai, pemain tidak bertarung. | USULAN | OQ-041, OQ-046 |
| GAME-940 | Pertarungan memakai jeda kerja bersama. | USULAN | — |
| GAME-941 | Kemenangan tidak dihitung sebagai pekerjaan graf untuk target harian, event atau ujian. | USULAN | CR-002, OQ-029 |
| GAME-942 | Pengulangan perintah yang sama tidak memberi kemenangan kedua. | USULAN | — |
| GAME-943 | Menjual kembali stok sendiri melalui perantara, memperbaiki barang atau mengganti profesi tidak mengubah kelayakan pembuat asal. | USULAN | — |
| GAME-944 | Kemenangan juga dapat memberi satu barang langka berefek khas boss menurut `PELUANG_LANGKA`, terpisah dari bahan langka yang selalu diterima. | USULAN | CR-009, OQ-043, OQ-107 |
| GAME-945 | Pemain dapat kalah melawan boss, baik sendiri maupun dalam party. | USULAN | CR-009, OQ-051, OQ-106 |
| GAME-946 | Setiap kekalahan berturut-turut menaikkan peluang menang pertarungan pemain itu berikutnya sebesar `TAMBAHAN_PELUANG`, dan tambahan itu kembali nol setelah menang. | Tanpa label | CR-009, OQ-106 |
| GAME-947 | Tingkat kesulitan dan jumlah hadiah boss menyesuaikan jumlah anggota party. | Tanpa label | OQ-051 |
| GAME-948 | Rata-rata hadiah per peserta untuk energi dan pasokan yang sama lebih tinggi dalam party daripada saat bertarung sendiri. | USULAN | — |
| GAME-949 | Party terdiri dari dua sampai `UKURAN_PARTY` pemain, termasuk dari server berbeda. | USULAN | CR-009, OQ-105 |
| GAME-950 | Party menang atau kalah bersama. | USULAN | CR-009, OQ-107 |
| GAME-951 | Jika party belum lengkap saat `MASA_PARTY` berakhir atau satu anggota tidak lagi memenuhi syarat ketika pertarungan dimulai, pertarungan batal tanpa konsumsi, keausan atau energi bagi semua anggota. | USULAN | CR-009, OQ-105 |
| GAME-952 | Satu akun hanya dapat mengikuti satu party pada satu waktu. | USULAN | OQ-030 |
| GAME-953 | Boss terbuka bagi pemain yang memiliki sedikitnya satu profesi bertingkat Advance, dan setiap anggota party harus memenuhi syarat itu. | Tanpa label | CR-003 |

## Bab 25 · Mahakarya

| ID | Ringkasan | Status | Rujukan |
|---|---|---|---|
| GAME-966 | Onee-sama memberi pengakuan atas Mahakarya yang selesai dibuat. | Tanpa label | CR-002, OQ-050 |
| GAME-967 | Setiap profesi mempunyai satu jenis Mahakarya. | Tanpa label | CR-003 |
| GAME-968 | Pembuat memakai `BAHAN_LANGKA` unit bahan langka tambahan dan `JUMLAH_MASUKAN` unit hasil kerja per jalur dari kelima profesi. | Tanpa label | OQ-029 |
| GAME-969 | Untuk dua pemasok wajib, pembuat memilih satu cabang aktif dan memakai kedua jalur Bab 09 persis seperti pekerjaan lanjutan. | USULAN | — |
| GAME-970 | Pembuatan menghabiskan bahan langka, bahan mentah, bahan olahan dan barang habis pakai serta mengauskan perlengkapan dan struktur sesuai Bab 05. | USULAN | CR-009, OQ-108 |
| GAME-971 | Mahakarya mendapat mutu dan nomor seri unik per jenis menurut GAME-141–143. | Tanpa label | CR-002, OQ-053 |
| GAME-972 | Profil menampilkan jenis, mutu, nomor seri, nama pembuat dan nama pembuat setiap pasokan profesi menurut jalurnya. | USULAN | — |
| GAME-973 | Seorang mitra boleh memasok beberapa profesi dari riwayat kerjanya. | USULAN | — |
| GAME-974 | Pemain dapat membuat ulang jenis yang sama dengan memenuhi kembali seluruh syarat. | USULAN | — |
| GAME-975 | Penggabungan hanya menerima Mahakarya milik pembuat yang sama, sejenis dan semutu. | USULAN | CR-002 |
| GAME-976 | Ketiadaan satu profesi, asal yang tidak terbukti atau kurangnya bahan langka menggagalkan pembuatan tanpa pemakaian, nomor seri atau pengakuan. | USULAN | — |
| GAME-977 | Sistem menolak penjualan dan pertukaran Mahakarya di Bab 14 dan 15. | USULAN | — |
| GAME-978 | Bahan langka dapat berasal dari quest tanpa kewajiban kompetisi. | USULAN | OQ-026, OQ-043, OQ-051, OQ-053, OQ-054 |
| GAME-979 | Seri yang telah digabung keluar dari koleksi barang aktif. | USULAN | — |
| GAME-980 | Pemeriksaan memakai pembuat asli setiap unit, termasuk setelah perdagangan melingkar, perbaikan dan pindah profesi. | USULAN | OQ-029, OQ-056 |
| GAME-981 | Jika dua pembuatan memerlukan bahan langka terakhir, hanya satu yang berhasil. | USULAN | — |
