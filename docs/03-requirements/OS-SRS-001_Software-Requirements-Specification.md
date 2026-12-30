| Field | Nilai |
|---|---|
| Document ID | OS-SRS-001 |
| Title | Software Requirements Specification |
| Version | 0.5 |
| Status | Working Draft |
| Owner | Vivaldi |
| Created | 2026-12-29 |
| Last Updated | 2026-12-30 |
| Approved By | — |
| Approval Date | — |
| Related ADR | — |
| Related CR | CR-005, CR-006, CR-007 |
| Supersedes | — |

# Software Requirements Specification

## 1. Pendahuluan dan pemeriksaan masuk

Draf ini menetapkan struktur dan contoh pertama penurunan aturan menjadi perilaku yang dapat diuji. PO belum menilai G2.

| Phase 3 §C | Hasil 29 Desember 2026 | Bukti lokal |
|---|---|---|
| G1 dan baseline | Terpenuhi bersyarat | [Gate Log](../00-project/OS-GATE-001_Gate-Log.md) mencatat GO WITH CONDITIONS pada 28 Desember untuk GDD 1.0. [Playbook](../00-project/OS-PLAYBOOK-001_v2.3.md) §12 mengizinkan pekerjaan independen. OQ-003 milik PO belum jatuh tempo karena desain rinci dan implementasi gambling belum dimulai. |
| Indeks lengkap | Terpenuhi | [Rule Index](../02-gdd/OS-GDD-002_Rule-Index.md) dan 25 bab [GDD](../02-gdd/OS-GDD-001_Game-Design-Document.md) masing-masing memuat 543 ID unik dengan himpunan identik. |
| Source & Sink Inventory | Terpenuhi | [OS-GDD-003](../02-gdd/OS-GDD-003_Source-Sink-Inventory.md) 1.1 mencakup uang, barang dan nilai lain termasuk hitungan kerja. |
| Constraint teknis | Terpenuhi | [Charter](../00-project/OS-CHT-001_Project-Charter.md), Initial Constraints, dirangkum di §8. |

## 2. Ruang lingkup dan acuan

Gunakan teks bab GDD 1.3 setelah [CR-005](../15-change-requests/CR-005-ekonomi-s0.md), [CR-006](../15-change-requests/CR-006-bonus-kit-exp-builder.md) dan [CR-007](../15-change-requests/CR-007-bonus-cerita-saat-pembekuan.md). [Core Loop](../01-product/OS-LOOP-001_Core-Loop-Document.md) dan [Job Ecosystem Map](../01-product/OS-LOOP-002_Job-Ecosystem-Map.md) 1.4 menjelaskan tujuan dan hubungan antarprofesi. [Register OQ](../00-project/OS-OQ-001_Open-Questions-Register.md) memisahkan situs pemain (OQ-013/021) dari fungsi admin (OQ-005/007).

Bab 13 tetap draf Post-MVP tanpa ketergantungan MVP. Tunggu OQ-003 dan CR sebelum menurunkan rinciannya. Pembagian rilis situs dan lingkup boss menunggu OQ-021 dan OQ-051 sebelum G3. OQ-022 jatuh tempo sebelum G5. Parameter ekonomi tetap simbolis hingga Phase 7.

## 3. Definisi

- FR menyatakan perilaku sistem. NFR menyatakan mutu dengan ambang terukur. SEC menyatakan kontrol keamanan beserta uji keberhasilan dan penolakan.
- Hitungan kerja berasal dari work yang berhasil. Praktik menggunakan hitungan untuk memperoleh EXP pemain. Latihan memberi EXP profesi (GAME-239, GAME-240, GAME-469, GAME-470).
- Setiap blok memuat ID unik, deskripsi, sumber, prioritas usulan Must/Should/Could dan kriteria GIVEN–WHEN–THEN. PO memvalidasi maksudnya. Klasifikasi rilis mengikuti Phase 4.

## 4. Functional requirements per modul

| Kelompok kerja | Bab atau keputusan | FR dalam draf |
|---|---|---|
| Akun, saldo, inventory, item dan alat | 01–05 | FR-001, FR-004, FR-007–008 |
| Profesi, pengumpulan, produksi, resep, energi, efek dan progres | 06–12 | FR-002–004, FR-007–008 |
| Pasar, perdagangan, pernikahan dan rumah | 14–17 | FR-003–004 (praktik) |
| Quest, achievement dan event | 18–20 | Belum |
| Moderasi dan anti-exploit | 21–22 | FR-002, FR-004–007 lintas modul |
| Temuan, boss dan Mahakarya | 23–25 | Belum |
| Web admin | OQ-005/007 | FR-005–006 |

### FR-001 · Profil lintas server

Sistem harus menampilkan data akun yang sama di setiap server tempat akun Discord itu bermain.

- Sumber: GAME-002
- Prioritas usulan: Must
- GIVEN dua akun X dan Y dengan profil, progres, saldo dan persediaan berbeda bermain di server A dan B WHEN masing-masing membuka data sendiri di kedua server THEN keempat kelompok data di A dan B cocok dengan keadaan awal akun masing-masing.
- GIVEN keadaan tersebut tanpa aksi lain WHEN X menyelesaikan aksi sah di A yang mengubah datanya lalu membaca data di B THEN profil, progres, saldo dan persediaan X di kedua server sama dengan hasil yang diharapkan setelah aksi, termasuk bagian yang tidak berubah. Data Y tetap semula. Ulangi dari B ke A dan pilih aksi yang bersama-sama menguji perubahan pada keempat kelompok. Tukar peran X dan Y dan ulangi kedua arah. Gunakan aksi yang tidak melibatkan akun pembanding dan periksa bahwa keempat kelompok datanya tetap sama di kedua server.

### FR-002 · Hitungan kerja

Sistem harus menambah satu hitungan per `work` yang berhasil dan mengurangi sisa hanya untuk praktik yang berhasil.

- Sumber: GAME-051, GAME-064, GAME-240, GAME-372, GAME-469, GAME-471, GAME-849
- Prioritas usulan: Must
- GIVEN saldo hitungan n WHEN satu `work` berhasil dan permintaan yang sama dikirim ulang THEN saldo menjadi n + 1 dan tetap n + 1 setelah pengulangan.
- GIVEN saldo n WHEN `work` ditolak atau praktik gagal (uji terpisah) THEN saldo tetap n.
- GIVEN saldo n tanpa pekerjaan atau praktik baru WHEN pemain berganti profesi, melewati awal pekan atau berpindah server (uji terpisah) THEN saldo tetap n setelah setiap perpindahan.
- GIVEN praktik sah dengan biaya k dan n ≥ k WHEN praktik selesai lalu permintaan yang sama dikirim ulang THEN saldo menjadi n − k dan tidak berkurang lagi. Uji n = k dan n > k untuk `KERJA_PRAKTIK` maupun `KERJA_SURPLUS`.
- GIVEN syarat lain terpenuhi dan n < k WHEN pemain meminta praktik berbiaya k THEN praktik ditolak tanpa efek dan saldo tetap n.
- GIVEN praktik sudah selesai dan seluruh efek pada tabel FR-004 telah dicatat WHEN permintaan identik dikirim ulang pada pekan yang sama atau sesudah pergantian pekan dengan tarif berbeda (uji kedua arah perubahan tarif) THEN pembayaran dan potongan asal tetap, unit tidak berpindah, terpakai atau terikat lagi, serta tidak ada pengurangan hitungan, pemakaian energi, pengulangan jeda atau EXP tambahan. Bandingkan dengan keadaan tepat sebelum pengiriman ulang agar pembaruan jatah berkala tidak dihitung sebagai efek transaksi.

### FR-003 · Perubahan penawaran praktik

Sistem harus membatalkan praktik bila harga, unit atau biaya hitungan saat penyelesaian berbeda dari yang dikonfirmasi.

- Sumber: GAME-063, GAME-064, GAME-469, GAME-471, GAME-524, GAME-529
- Prioritas usulan: Must

Pada konfirmasi dan tepat sebelum pembelian, hitung stok global penawaran satuan yang sah untuk jenis, cabang, tahap dan tingkat yang sama. Sertakan unit terpilih. Abaikan penawaran sendiri, kedaluwarsa dan unit yang tidak memenuhi syarat asal. “Tanpa efek” pada FR-002–004 berarti praktik tidak mengubah saldo, potongan, kepemilikan, stok, ikatan, hitungan, energi, jeda atau EXP. Perubahan independen dari aksi lain tetap berlaku.

- GIVEN penawaran satuan yang sah dan semua syarat lain terpenuhi WHEN harga, unit dan biaya hitungan tetap sama hingga penyelesaian THEN praktik berhasil sekali. Uji stok sah di bawah ambang bila mungkin, tepat pada `STOK_SURPLUS` dan di atasnya. Biaya masing-masing adalah `KERJA_PRAKTIK` di bawah ambang dan `KERJA_SURPLUS` sejak ambang tercapai.
- GIVEN praktik terkonfirmasi WHEN harga berbeda, unit diganti walau harganya sama, atau stok melintasi ambang sehingga biaya berubah pada penyelesaian (uji satu perubahan per kasus, kedua arah untuk biaya) THEN sistem menolak praktik tanpa efek meskipun pemain mampu membayar biaya baru.
- GIVEN unit terpilih dan harganya tetap sah WHEN penawaran lain mengubah stok sementara lalu stok kembali sebelum penyelesaian dan biaya akhirnya sama dengan saat konfirmasi THEN praktik berhasil sekali jika semua syarat lain tetap terpenuhi. Ulangi dengan jumlah stok akhir berbeda tetapi biaya sama.
- GIVEN stok sah tepat di ambang dan memuat unit terpilih serta satu unit lain yang dapat ditarik WHEN unit lain ditarik hingga biaya sementara naik lalu stok sah dipulihkan sebelum penyelesaian THEN praktik berhasil sekali dengan biaya surplus semula. Jaga harga, unit terpilih dan seluruh syarat lain tetap sah.
- GIVEN keadaan awal yang sama dan hitungan cukup untuk kedua biaya WHEN unit lain ditarik tanpa pemulihan stok sah THEN praktik ditolak tanpa efek. Ulangi dengan hanya penawaran pembeli sendiri, penawaran kedaluwarsa atau unit berasal tidak sah sebagai pengganti (uji terpisah). Ketiganya tidak memulihkan ambang. Dua kasus penarikan ini berlaku bila ambang memungkinkan penarikan tanpa menghilangkan unit terpilih.
- GIVEN harga, unit dan biaya hitungan tetap serta penawaran masih berlaku WHEN pemain mengonfirmasi praktik pada pekan bebas dan menyelesaikannya pada pekan berbayar THEN praktik berhasil sekali sesuai tabel FR-004 dengan f = `BIAYA_PASAR`. Ulangi dari pekan berbayar ke pekan bebas dengan f = 0. Sebelum konfirmasi, periksa bahwa sistem menampilkan tarif saat itu dan menjelaskan bahwa pekan penyelesaian menentukan potongan.

### FR-004 · Permintaan praktik serentak

Sistem harus menerapkan seluruh efek praktik bersama dan hanya sekali untuk unit atau hak yang sama.

- Sumber: GAME-063, GAME-064, GAME-096, GAME-240, GAME-379, GAME-469, GAME-470, GAME-471, GAME-523, GAME-524, GAME-528, GAME-534, GAME-807, GAME-849
- Prioritas usulan: Must

Gunakan permintaan Discord yang masing-masing sah bila dijalankan sendiri. Pemain belum mencapai level maksimum. Catat keadaan awal kedua pihak. Gunakan harga p, potongan pekan penyelesaian f, biaya hitungan k dan biaya energi praktik e. Jaga biaya hitungan tetap sama saat menguji persaingan.

| Pengamatan | Hasil satu praktik berhasil |
|---|---|
| Uang dan penawaran | Saldo pembeli turun p, saldo penjual naik p − f, potongan f terjadi sekali dan penawaran terjual satu kali. Uji pekan bebas dan berbayar. |
| Barang | Satu unit berpindah dari penjual. Bahan atau barang habis pakai dikonsumsi. Perlengkapan atau struktur tetap utuh di ruang belajar, terikat permanen dengan asal, kondisi dan seri semula bila ada, serta tidak tersedia untuk dipakai lagi. Uji kedua jalur. |
| Pembeli | Hitungan berkurang k, tiap jatah energi yang berlaku berkurang e, satu jeda kerja dimulai dan EXP pemain bertambah sekali sesuai tahap. EXP profesi tetap. |

- GIVEN dua pembeli berbeda mengonfirmasi unit yang sama WHEN keduanya menyelesaikan praktik serentak dari server berbeda THEN tepat satu pembeli berhasil sesuai tabel. Permintaan pembeli lainnya gagal tanpa efek.
- GIVEN satu akun memiliki tepat k hitungan dan dua penawaran berbeda dari penjual berbeda, masing-masing berbiaya k, dengan saldo dan energi cukup untuk keduanya WHEN akun itu mengajukan kedua praktik serentak lintas server THEN tepat satu berhasil sesuai tabel, sisa hitungan nol dan penawaran lainnya tetap tersedia. Penjual lainnya tidak menerima pembayaran. Uji pula urutan ketika keduanya telah memeriksa sisa awal yang sama sebelum salah satu memakai hak. Jika pemeriksaan berlangsung bergiliran, verifikasi permintaan kedua melihat sisa nol. Dalam kedua urutan, hak hanya boleh terpakai sekali.
- GIVEN satu praktik terkonfirmasi WHEN pembekuan akun pembeli atau penjual berlaku lebih dahulu (uji terpisah) THEN praktik gagal tanpa efek bagi kedua pihak. Status pembekuan tetap berlaku.
- GIVEN setelah persaingan dua unit, jeda sudah berakhir, hitungan nol dan penawaran tersisa tetap sah dengan biaya k serta syarat lain terpenuhi WHEN akun mengajukan praktik baru atas unit tersisa tanpa work baru THEN praktik ditolak tanpa efek meski jeda berakhir.
- GIVEN akun yang sama telah memulihkan tepat k hitungan melalui work sah, jeda berakhir dan penawaran tersisa masih sah dengan biaya k WHEN akun membuat permintaan baru untuk unit tersebut THEN praktik berhasil sekali sesuai tabel dan hitungan kembali nol. Gunakan keadaan tepat setelah pemulihan dan sebelum praktik sebagai pembanding.
- GIVEN dua praktik pada dua unit berbeda dengan tepat k hitungan seperti di atas WHEN keduanya bersaing dengan lama jeda nol khusus untuk uji ini THEN tepat satu berhasil sesuai tabel, sisa hitungan nol dan permintaan lain gagal tanpa efek. Ulangi urutan pemeriksaan hitungan di atas agar jeda tidak menutupi pemakaian ganda.
- GIVEN praktik terkonfirmasi dan pembelian biasa oleh akun lain atas unit yang sama WHEN keduanya bersaing lintas server THEN hanya satu penjualan selesai. Jika praktik menang, terapkan tabel dan gagalkan pembelian biasa tanpa pembayaran atau barang. Jika pembelian biasa menang, pembeli membayar p dan menerima unit bebas, penjual menerima p − f, potongan terjadi sekali dan praktik gagal tanpa efek. Pembelian biasa tidak memberi EXP. Uji kedua urutan.
- GIVEN praktik terkonfirmasi WHEN penjual menarik penawaran serentak dengan penyelesaian praktik THEN jika penarikan menang, unit kembali tersedia bagi penjual tanpa pembayaran atau potongan dan praktik gagal tanpa efek. Jika praktik menang, terapkan tabel sekali dan penarikan tidak mengembalikan unit. Uji kedua urutan.
- GIVEN harga dan biaya hitungan tetap serta tarif berubah setelah konfirmasi menurut FR-003 WHEN dua pembeli bersaing atas unit yang sama pada pekan baru THEN hanya pemenang membayar p sesuai tabel dan pihak yang kalah tidak menanggung efek apa pun. Uji jumlah uang sedunia pada awal pekan baru tepat di ambang setelah pekan bebas (f = `BIAYA_PASAR`) dan di bawah ambang setelah pekan berbayar (f = 0).

### FR-005 · Riwayat ledger

Web admin harus menyediakan riwayat ledger per pemain dalam mode hanya baca.

- Sumber: GAME-802, GAME-811, GAME-816, GAME-817, OQ-005/OQ-007
- Prioritas usulan: Must
- GIVEN staf berwenang dan dua pemain dengan beberapa entri berbeda yang diketahui WHEN staf meninjau seluruh riwayat masing-masing secara bergantian THEN hasil setiap pemain sama persis dengan kumpulan entri pemain itu, tanpa entri hilang, ganda atau milik pemain lain.
- GIVEN staf memiliki hak baca WHEN staf mencoba mengubah atau menghapus entri melalui setiap jalur layanan riwayat yang tersedia, termasuk tanpa menggunakan tombol antarmuka (uji terpisah) THEN layanan tidak menerima perubahan atau penghapusan dan seluruh entri kedua pemain tetap identik setelah dibaca ulang. Bila tidak ada operasi tulis pada layanan, verifikasi ketiadaannya di sisi layanan. Tampilan saja tidak cukup sebagai bukti.
- GIVEN staf telah membuka riwayat dan pemilik kemudian mencabut kewenangan bacanya WHEN staf meminta ulang riwayat dalam sesi yang sama THEN layanan menolak permintaan baru tanpa mengirim entri. Verifikasi bersama SEC otorisasi.
- GIVEN riwayat awal tersimpan WHEN satu koreksi saldo sah diselesaikan melalui fungsi koreksi dan staf memuat ulang riwayat THEN muncul satu entri kompensasi bagi pemain terkait, semua entri lama tetap utuh dan riwayat pemain lain tidak berubah.
- GIVEN pengelola event tanpa peran lain atau pemain biasa (uji terpisah) WHEN akun meminta riwayat pemain THEN sistem menolak akses tanpa mengungkap entri. Tautkan kasus ini ke SEC otorisasi saat tersedia.

### FR-006 · Pengaman perubahan administratif

Web admin harus mensyaratkan alasan dan konfirmasi dua langkah untuk setiap aksi yang mengubah nilai atau hak akses.

- Sumber: GAME-802, GAME-803, GAME-809, GAME-810, GAME-811, GAME-813, GAME-816, GAME-818, OQ-005/OQ-007
- Prioritas usulan: Must

Jalankan kasus berikut untuk perubahan nilai dan perubahan hak akses secara terpisah. Gunakan aksi dengan hasil yang diketahui. Untuk koreksi saldo atau persediaan, penuhi pula syarat persetujuan pemilik bot kecuali pada uji penolakannya.

- GIVEN staf berwenang dan prasyarat aksi lain lengkap WHEN alasan kosong dengan nol, satu atau dua langkah konfirmasi, atau alasan terisi dengan nol atau satu langkah THEN tidak ada perubahan nilai atau hak akses maupun entri kompensasi. Uji kelima kombinasi.
- GIVEN alasan terisi dan dua langkah lengkap WHEN pelaku tidak berwenang, atau staf berwenang meminta koreksi tanpa persetujuan pemilik bot (uji terpisah) THEN sistem menolak aksi tanpa mengubah nilai, hak akses atau ledger pemain.
- GIVEN pelaku berwenang, alasan terisi dan semua prasyarat lain terpenuhi WHEN pelaku menjalankan langkah pertama lalu langkah kedua THEN keadaan tetap semula setelah langkah pertama dan perubahan yang disetujui berlaku tepat sekali setelah langkah kedua. Riwayat aktivitas mencatat pelaku dan tindakan yang benar, termasuk bila pelakunya pemilik bot. Uji pula bahwa nilai atau hak di luar permintaan tetap sama.
- GIVEN koreksi yang sudah selesai WHEN konfirmasi yang sama diulang THEN tidak ada koreksi kedua. Selisih yang disetujui tercermin sekali pada saldo atau persediaan dengan satu entri kompensasi dan seluruh entri lama tetap utuh.
- GIVEN moderator mengajukan kasus penggantian yang layak kepada pemilik bot WHEN pemilik belum menyetujui atau moderator mencoba menerapkan penggantian sendiri THEN saldo, persediaan dan ledger pemain tetap. Setelah persetujuan pemilik, uji penyelesaian sah menurut kontrol positif di atas. Bedakan pengajuan dari pelaksanaan dalam pemeriksaan log.
- GIVEN dua permintaan koreksi penuh berbeda atas satu selisih terbukti yang sama, masing-masing sah jika dijalankan sendiri dan telah disetujui pemilik WHEN keduanya diproses serentak THEN saldo atau persediaan dipulihkan tepat sebesar selisih itu sekali, dengan satu entri kompensasi dan entri lama utuh. Log keberhasilan hanya mencerminkan satu koreksi aktual beserta pelakunya. Uji saldo dan barang secara terpisah.
- GIVEN syarat kewenangan, alasan, konfirmasi dan persetujuan terpenuhi WHEN selisih tidak terbukti, atau pengurangan melebihi saldo atau stok tersedia (uji ketiganya terpisah) THEN tidak ada koreksi sebagian atau penuh, perubahan saldo atau stok, entri kompensasi maupun catatan keberhasilan koreksi. Tindakan yang ditolak tidak boleh dilaporkan sebagai koreksi berhasil.
- GIVEN dua koreksi sebagian yang disetujui atas satu kehilangan terbukti, masing-masing sah sendiri tetapi jumlahnya melebihi kehilangan WHEN keduanya diproses serentak atau berurutan dalam kedua urutan THEN pemulihan kumulatif tidak pernah melebihi kehilangan. Cocokkan perubahan aktual dengan total nilai pada entri kompensasi dan pastikan entri lama utuh. Uji saldo dan barang dengan dua bagian sama besar lalu dua bagian berbeda. Sebagai kontrol, jalankan masing-masing sendiri dari keadaan awal dan periksa pemulihan sebesar bagian yang disetujui.
- GIVEN moderator berwenang telah mengonfirmasi langkah pertama pembekuan akun WHEN pemilik mencabut akses moderator sebelum langkah kedua dan moderator melanjutkan dalam sesi yang sama THEN sistem menolak pembekuan, akses tetap dicabut dan nilai serta hak sasaran tetap.
- GIVEN pemilik menyetujui koreksi tertentu dan kedua langkah konfirmasi terpenuhi WHEN permintaan pelaksanaan mengubah jumlah atau akun sasaran tanpa persetujuan baru (uji terpisah untuk saldo dan barang) THEN sistem menolak koreksi tanpa perubahan pada kedua akun, entri kompensasi atau catatan keberhasilan. Gunakan jumlah yang masih dalam batas bukti dan sasaran lain yang juga memiliki selisih terbukti agar penolakan menguji cakupan persetujuan.

### FR-007 · Hadiah cerita `work`

Sistem hanya boleh memberi bahan terikat jika pilihan berisiko pada cerita `work` berhasil setelah satu kit habis. Profesi saat `work` menentukan hak memakai kit dan jenis bahan.

- Sumber: GAME-086, GAME-155, GAME-158, GAME-223, GAME-224, GAME-232, GAME-233, GAME-234, GAME-235, GAME-236, GAME-237, GAME-238, GAME-240, GAME-380, GAME-402, GAME-806, GAME-807, GAME-849
- Prioritas usulan: Must

Uji tabel pada akun tanpa pembatasan dengan satu cerita `work` yang belum dijawab. Kasus tenggat saat akun dibatasi mengikuti GAME-235 setelah [CR-007](../15-change-requests/CR-007-bonus-cerita-saat-pembekuan.md). Ukur perubahan sejak sesaat sebelum jawaban atau tenggat. Gunakan waktu acuan sistem dan kendalikan hasil undian untuk menguji setiap cabang. Semua bonus EXP pada tabel masuk ke jalur pemain. Pertahankan upah dan EXP asal, satu hitungan kerja sesuai FR-002, sisa energi dan waktu berakhir jeda kerja. Pisahkan biaya pindah profesi dari akibat jawaban.

| Penyelesaian cerita | Kit habis | Bonus EXP pemain | Bahan |
|---|---:|---|---|
| Aman atau mencapai tenggat tanpa jawaban sah | 0 | `BONUS_AMAN` | Tidak ada |
| Berisiko tanpa kit, sukses | 0 | `BONUS_BERISIKO` | Tidak ada |
| Berisiko tanpa kit, gagal | 0 | 0 | Tidak ada |
| Berisiko dengan kit, sukses | 1 | `BONUS_BERISIKO` | `BAHAN_KIT` unit dasar terikat tanpa pembuat pemain |
| Berisiko dengan kit, gagal | 1 | 0 | Tidak ada |

- GIVEN saldo hitungan n sebelum `work` WHEN pekerjaan berhasil dan cerita muncul THEN sebelum jawaban pemain telah menerima upah, EXP pemain dan EXP profesi asal, saldo hitungan n + 1 serta tidak ada bahan cerita. Tampilkan pilihan aman dan berisiko, petunjuk peluang serta akibat memakai kit, termasuk kit habis saat gagal.
- GIVEN setiap profesi asal dengan dan tanpa kit WHEN pelaksana menjawab aman atau berisiko tanpa kit sebelum tenggat THEN hasil sesuai tabel. Untuk risiko gunakan `PELUANG_TANPA_KIT` dan uji kedua hasil undian. Pemain yang memiliki kit tetap dapat memilih tanpa memakainya.
- GIVEN Blacksmith atau Jewelcraft saat `work`, kit tersedia dan hadiah muat WHEN pelaksana memilih risiko dengan kit tepat sebelum tenggat THEN habiskan satu kit sebelum satu undian dengan `PELUANG_DENGAN_KIT` sesuai petunjuk. Uji sukses dan gagal menurut tabel. Saat sukses berikan Tambang logam untuk Blacksmith atau Tambang kristal untuk Jewelcraft. Ulangi setelah beralih dari Blacksmith ke Jewelcraft, sebaliknya, dan setelah pindah ke profesi lain.
- GIVEN profesi asal selain Blacksmith dan Jewelcraft dengan satu kit tersedia WHEN pemain mencoba menjawab dengan kit, termasuk setelah beralih ke salah satu profesi yang berhak THEN tolak tanpa undian, konsumsi atau bonus. Pemain tetap dapat memilih aman atau berisiko tanpa kit sebelum tenggat.
- GIVEN pelaksana berhak memakai kit WHEN ia meminta opsi dengan kit saat stok kit habis atau, bila kapasitas berlaku, hadiah tidak muat setelah konsumsi THEN tolak sebelum undian, tanpa konsumsi atau bonus. Uji kedua sebab terpisah. Jawaban biasa yang sah sebelum tenggat tetap berhasil tanpa mengulang `work`. Bila ada batas, ulangi dengan hadiah yang tepat muat setelah konsumsi dan undian sukses. Kit harus habis dan seluruh hadiah diterima.
- GIVEN cerita masih terbuka WHEN akun lain menjawab THEN tidak ada undian, konsumsi atau bonus pada kedua akun dan pelaksana tetap dapat menjawab. Uji terpisah dengan pelaksana yang berhak, satu kit dan ruang yang cukup. Jika sampai tepat `MASA_KEJADIAN` berakhir belum ada jawaban sah, selesaikan aman sekali meski jawaban dengan kit datang tepat pada batas atau sesudahnya.
- GIVEN dua jawaban atas cerita yang sama dari server berbeda WHEN keduanya bersaing dengan tenggat lalu dikirim ulang THEN hanya jawaban sah pertama sebelum tenggat yang berlaku, atau aman jika tidak ada. Sediakan dua kit dan ruang yang cukup agar kekurangan stok tidak menutupi pengulangan. Uji dua permintaan dengan kit, lalu satu dengan kit melawan satu tanpa kit. Periksa satu hasil sesuai tabel, paling banyak satu undian dan tidak ada konsumsi atau bonus kedua.
- GIVEN waktu jeda dan tenggat memungkinkan dua cerita aktif bagi satu pemilik yang hanya memiliki satu kit WHEN kedua permintaan dengan kit bersaing sebelum tenggat THEN hanya satu memakai kit dan menjalankan undian, termasuk saat hasilnya gagal. Cerita lain tetap bisa dijawab tanpa kit sebelum tenggat.
- GIVEN bahan dari keberhasilan dengan kit WHEN pemilik memakai bahan pada resep lintas profesi yang sesuai saat profesi itu aktif THEN bahan dapat dipakai sesuai resep. Uji terpisah penyerahan ke pemain lain, pemakaian saat profesi tidak aktif dan pemakaian langsung untuk ujian. Ketiganya ditolak dan ikatan tetap.
- GIVEN Blacksmith memakai Tambang logam terikat sebagai masukan pertama Tempa dengan spesialti Alchemy aktif dan `BONUS_HASIL` positif WHEN Tempa berhasil tanpa penghematan bahan THEN Alchemy mengembalikan unit yang terpakai sesuai urutan hingga batas jumlah terpakai atau `BONUS_HASIL`, mana yang lebih kecil. Logam yang kembali tetap terikat pada pemilik, bertahap dasar dan tanpa pembuat pemain. Penawaran atas unit itu ditolak, tetapi pemilik dapat memakainya kembali untuk Tempa yang sah.
- GIVEN bahan kit terikat WHEN pemilik mencoba menghadiahkannya, menyerahkannya melalui perantara atau jasa, menawarkannya di pasar atau menggabungkannya untuk menghapus asal THEN setiap percobaan ditolak tanpa perpindahan, penawaran atau perubahan jumlah, asal dan ikatan. Uji tiap jalur terpisah.
- GIVEN unit terikat tersebut WHEN pemain memilihnya langsung untuk pekerjaan lanjutan, ujian, boss, Mahakarya, praktik, galeri atau pameran (uji terpisah) THEN sistem menolak unit itu tanpa pemakaian, kredit kegiatan atau perubahan ikatan.
- GIVEN pemilik menyimpan bahan bebas yang sah diperdagangkan dan bahan kit terikat dari jenis yang sama WHEN keduanya masuk persediaan dalam kedua urutan THEN keduanya tidak menjadi satu tumpukan. Penawaran atas seluruh jumlah ditolak. Penawaran hanya atas unit bebas berhasil dan menyisakan semua unit terikat dengan asal semula. Ulangi dengan memilih unit terikat saja dan periksa penolakannya.
- GIVEN akun pelaksana dibekukan sebelum menjawab cerita yang masih terbuka WHEN ia menjawab sebelum tenggat THEN jawaban gagal tanpa konsumsi kit, undian, bonus EXP atau bahan. Uji pilihan aman, risiko tanpa kit dan risiko dengan kit yang semula sah. Pastikan upah, EXP dan hitungan dari pekerjaan yang sudah selesai tetap utuh. Jika pembekuan dicabut sebelum tenggat, jawaban sah masih dapat diterima sekali sesuai tabel.
- GIVEN cerita `work` atau pekerjaan graf belum dijawab secara sah dan akun masih dibekukan atau ditangguhkan WHEN tenggat tercapai THEN cerita selesai sekali dengan pilihan aman tanpa kit atau undian. Sistem menahan `BONUS_AMAN` tanpa menerbitkan EXP atau barang. Uji masing-masing pembatasan dan keduanya sekaligus. Uji kedua urutan berakhirnya pembatasan. Tepat saat masa penangguhan habis, pembekuan lain yang masih berlaku tetap menahan bonus. Jika pembekuan dicabut lebih dahulu, bonus tetap tertahan sampai penangguhan berakhir. Setelah semuanya berakhir, berikan bonus sesuai pekerjaan asal tepat sekali meski penyelesaian diproses ulang.
- GIVEN pelaksana memiliki kit dan saldo hitungan n WHEN `work` berhasil tetapi hasil undian `PELUANG_KEJADIAN` tidak memunculkan cerita THEN upah dan kedua EXP pekerjaan tetap diterima sekali serta hitungan menjadi n + 1. Tidak ada pilihan cerita, konsumsi kit, undian risiko, bahan atau bonus cerita, termasuk setelah rentang `MASA_KEJADIAN` berlalu.

### FR-008 · EXP dan keausan pada resep tambahan Builder

Sistem harus menyelesaikan produksi tambahan Builder tanpa memberi EXP, termasuk saat barang event atau spesialti Jewelcraft aktif. Barang langka terpasang tetap aus pada produksi yang berhasil.

- Sumber: GAME-149, GAME-153, GAME-157, GAME-163, GAME-232, GAME-288, GAME-344, GAME-372, GAME-379, GAME-402, GAME-405, GAME-416, GAME-443, GAME-450
- Prioritas usulan: Must

Uji setiap resep secara terpisah untuk kit kerja, peningkatan bengkel pribadi, paket perawatan dan perabot. Silangkan kondisi barang event terpasang atau dilepas dengan spesialti Jewelcraft aktif atau tidak. Gunakan barang dengan daya tahan positif dan tanpa efek lain. Untuk pengujian bonus gunakan nilai positif yang dapat dibedakan dari nol. Bandingkan tiap hasil dengan keadaan awal yang sama.

- GIVEN Builder telah membuka produksi lintas profesi dan seluruh syarat satu resep terpenuhi WHEN produksi berhasil THEN bahan resep terpakai, hasil sesuai resep mencatat Builder pembuat dan tahap lintas profesi khusus perdagangan, energi berkurang sesuai biaya dan satu jeda kerja bersama dimulai. Tidak ada tambahan hasil, hitungan target graf atau cerita. EXP pemain, EXP profesi dan EXP tertahan tetap. Ulangi di level gerbang sebelum lulus ujian dengan EXP tertahan yang sudah terisi.
- GIVEN barang langka dari event, quest atau boss terpasang (uji tiap asal secara terpisah untuk setiap resep) WHEN resep berhasil THEN daya tahan berkurang sekali sebesar `AUS_PER_PAKAI` hingga paling rendah nol, termasuk bila jumlah hasil resep melebihi satu unit. Uji pula saat sisa daya tahan tepat habis. Bila barang dilepas, daya tahannya tetap. Untuk barang quest, kendalikan undian agar bahan tidak dihemat. Periksa juga bahwa hasil tetap tanpa mutu dan nomor seri saat barang boss terpasang.
- GIVEN semua syarat lain terpenuhi WHEN bahan Pemotongan kristal atau Peracikan pengikat kurang (uji terpisah) THEN resep gagal tanpa konsumsi, hasil, nomor seri, keausan, perubahan ketiga saldo EXP, pemotongan energi atau jeda baru.
- GIVEN pekerjaan graf tunggal yang memberi EXP profesi di bawah gerbang tanpa efek lain WHEN pekerjaan yang sama berhasil dengan dan tanpa barang event aktif THEN selisih EXP profesi tepat `BONUS_EXP_LANGKA`. Barang terpasang aus sekali. Ulangi dengan spesialti Jewelcraft dan barang event aktif bersama lalu bandingkan dengan pekerjaan tanpa keduanya. Selisih harus sama dengan nilai terbesar antara `BONUS_EXP` dan `BONUS_EXP_LANGKA`. Uji kedua urutan besar bonus dan nilai yang sama.
- GIVEN spesialti Alchemy aktif dengan `BONUS_HASIL` positif dan tanpa efek penghematan WHEN masing-masing dari empat resep berhasil THEN jumlah hasil dan konsumsi bersih kedua bahan sama dengan resep tanpa Alchemy. Tidak ada tambahan hasil atau pengembalian bahan.
- GIVEN bahan, energi dan daya tahan cukup untuk beberapa produksi WHEN Builder meminta lebih dari satu pelaksanaan resep dalam satu aksi THEN sistem menolak seluruh permintaan tanpa konsumsi bahan, energi, jeda, keausan, hasil atau EXP. Bedakan jumlah pelaksanaan dari jumlah unit hasil satu resep.
- GIVEN satu produksi berhasil WHEN permintaan yang sama dikirim ulang dengan bahan dan energi masih cukup serta jeda sudah berakhir THEN hasil, konsumsi kedua bahan, biaya energi dan keausan hanya terjadi sekali. Tidak ada jeda baru atau EXP. Uji juga klik ganda serentak atas aksi yang sama.
- GIVEN dua permintaan berbeda yang masing-masing sah dengan bahan cukup untuk tepat satu resep dan energi cukup untuk keduanya WHEN keduanya diproses serentak THEN tepat satu berhasil sesuai blok pertama dan satu gagal tanpa efek. Periksa stok akhir, jumlah hasil, energi, jeda, daya tahan dan ketiga saldo EXP terhadap satu produksi. Ulangi dengan jeda uji nol agar kekurangan bahan menjadi satu-satunya pembatas.

## 5. Non-functional requirements

PO menetapkan ambang sebelum G2. Untuk setiap NFR catat skenario, beban, jendela ukur, ambang dan cara verifikasi. Belum ada NFR bernomor.

| Aspek | Ukuran yang diusulkan untuk ditinjau |
|---|---|
| Performa | Latensi p95 per jenis aksi, pisahkan respons awal dan hasil akhir |
| Ketersediaan | Persentase waktu layanan tersedia selama jam operasi yang disepakati |
| Keandalan | Jumlah efek ganda atau hilang setelah gangguan dan pengulangan |
| Skalabilitas | Jumlah permintaan serentak yang masih memenuhi target latensi |
| Maintainability | Proporsi FR yang memiliki uji otomatis terlacak |
| Observability | Waktu dari kegagalan hingga terdeteksi |

## 6. Security requirements dan audit

Turunkan SEC dari Bab 22 bersama bab terkait. Untuk web admin gunakan OQ-005/007. Periksa autentikasi dan sesi, otorisasi granular, audit, integritas transaksi dan pembatasan laju. Uji pertama untuk GAME-849 ada di FR-004. Periksa juga urutan pembekuan dan transaksi menurut GAME-807.

Untuk setiap peristiwa audit, petakan sumber, pelaku, sasaran, waktu, hasil, perubahan nilai atau hak, dan masa simpan. Ini rancangan kolom tinjauan. Mutasi nilai wajib tercatat bersama transaksinya (RULEBOOK §5). PO menentukan cakupan tambahan dan retensi. OQ-011 tetap terbuka. Kill switch per fitur, status teknis bot dan penanganan permintaan data pemain menunggu CR.

## 7. Aturan bisnis lintas fitur

- Saldo dan pembayaran menggunakan satuan terkecil bulat. Bila saldo tersedia kurang, kedua pihak mempertahankan uang serta barang (GAME-041, GAME-048).
- Praktik menghabiskan bahan atau mengikat alat utuh secara permanen. Pembelian biasa tidak memberi EXP praktik (GAME-096, GAME-470–471).
- Hak yang sama hanya dapat dipakai sekali meski permintaan datang dari server berbeda (GAME-849). Koreksi saldo admin memakai entri kompensasi sesuai OQ-007.

## 8. System Constraints Register

| Batas | Acuan dan tindak lanjut |
|---|---|
| Discord | Slash command, perkiraan sekitar lima server pada tahun pertama (Charter). Playbook Phase 3 §E menyebut tiga detik untuk respons awal. Verifikasi batas command, embed dan komponen sebelum G2. |
| Operasi | Rp0 per bulan saat lokal di laptop PO. Saat beralih, target satu EC2 ARM tanpa basis data terkelola. Anggaran AWS menunggu OQ-024. |
| Kapasitas pengembangan | Satu pengembang dibantu AI, sekitar 16–18 jam pada minggu normal dan 6–8 jam pada minggu tersibuk (Charter, OQ-014). |
| Waktu permainan | Acuan waktu basis data untuk jeda dan kedaluwarsa (RULEBOOK §5). |

## 9. Lampiran traceability dan tinjauan

[OS-RTM-001](OS-RTM-001_Requirement-Traceability-Matrix.md) mencatat setiap sumber. Lengkapi pemetaan dan kriteria bersamaan dengan penulisan FR. OS-SRS-002 akan memuat aktor, prasyarat, alur utama, alternatif, kegagalan, hasil dan FR terkait untuk alur bertahap serta setiap fungsi admin.

Sebelum G2, periksa duplikasi, konflik, sumber tanpa FR, uji otomatis, kelengkapan SEC dan ambang NFR sesuai Phase 3 §K–P. Tinjau ulang cakupan setelah keputusan PO. Draf ini belum memenuhi Exit Criteria.
