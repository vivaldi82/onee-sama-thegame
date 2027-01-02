| Field | Nilai |
|---|---|
| Document ID | OS-SRS-001 |
| Title | Software Requirements Specification |
| Version | 1.13 |
| Status | Amended (disetujui PO lewat CR) |
| Owner | Vivaldi |
| Created | 2026-12-29 |
| Last Updated | 2027-01-02 |
| Approved By | Vivaldi (Product Owner), CR-014, CR-016, CR-017, CR-018, CR-020, CR-021, CR-022, CR-023, CR-024, CR-025 dan CR-019 |
| Approval Date | 2027-01-02 |
| Related ADR | — |
| Related CR | CR-005, CR-006, CR-007, CR-008, CR-009, CR-010, CR-011, CR-012, CR-013, CR-014, CR-016, CR-017, CR-018, CR-019, CR-020, CR-021, CR-022, CR-023, CR-024, CR-025 |
| Supersedes | — |

# Software Requirements Specification

## 1. Pendahuluan dan pemeriksaan masuk

Versi ini memuat kriteria untuk Bab 01–12, Bab 14–25 dan tujuh belas fungsi aplikasi Owner. PO menilai G2 pada 2026-12-31 ([Gate Log](../00-project/OS-GATE-001_Gate-Log.md)).

| Phase 3 §C | Hasil 29 Desember 2026 | Bukti lokal |
|---|---|---|
| G1 dan baseline | Terpenuhi bersyarat | [Gate Log](../00-project/OS-GATE-001_Gate-Log.md) mencatat GO WITH CONDITIONS pada 28 Desember untuk GDD 1.0. [Playbook](../00-project/OS-PLAYBOOK-001_v2.3.md) §12 mengizinkan pekerjaan independen. OQ-003 milik PO belum jatuh tempo karena desain rinci dan implementasi gambling belum dimulai. |
| Indeks lengkap | Terpenuhi | [Rule Index](../02-gdd/OS-GDD-002_Rule-Index.md) dan 25 bab [GDD](../02-gdd/OS-GDD-001_Game-Design-Document.md) saat itu memuat 543 ID unik yang sama. Pada versi 1.6 keduanya memuat 544 ID, termasuk GAME-580. |
| Source & Sink Inventory | Terpenuhi | [OS-GDD-003](../02-gdd/OS-GDD-003_Source-Sink-Inventory.md) 1.1 mencakup uang, barang dan nilai lain termasuk hitungan kerja. |
| Constraint teknis | Terpenuhi | [Charter](../00-project/OS-CHT-001_Project-Charter.md), Initial Constraints, dirangkum di §8. |

## 2. Ruang lingkup dan acuan

SRS mengikuti GDD 1.16 setelah [CR-005](../15-change-requests/CR-005-ekonomi-s0.md), [CR-006](../15-change-requests/CR-006-bonus-kit-exp-builder.md), [CR-007](../15-change-requests/CR-007-bonus-cerita-saat-pembekuan.md), [CR-008](../15-change-requests/CR-008-keputusan-srs-30-desember.md), [CR-009](../15-change-requests/CR-009-keputusan-srs-kedua.md), [CR-010](../15-change-requests/CR-010-alat-gabungan-dan-blokir-penawar.md), [CR-011](../15-change-requests/CR-011-perlengkapan-kerja-lima-profesi.md) dan [CR-012](../15-change-requests/CR-012-penyesuaian-rilis-pertama.md). [CR-013](../15-change-requests/CR-013-halaman-keluhan-dan-sanksi.md) menambah FR-158. [CR-014](../15-change-requests/CR-014-batas-ringan-bot-dan-situs.md) menambah NFR-009 sampai NFR-011, [CR-016](../15-change-requests/CR-016-aplikasi-owner-terpisah.md) memindahkan fungsi admin ke aplikasi Owner dan menambah SEC-010, SEC-011 serta NFR-012, dan [CR-017](../15-change-requests/CR-017-layanan-terputus-dan-bantuan-saat-maintenance.md) mengubah FR-150. [CR-018](../15-change-requests/CR-018-peluang-dan-urutan-cerita.md) menambah enam kriteria pada FR-045. [CR-021](../15-change-requests/CR-021-titipan-harian-dan-upah-menyesuaikan.md) mengubah FR-020 dan menambah FR-159 serta FR-160. [CR-022](../15-change-requests/CR-022-deteksi-dan-sanksi-akun-ganda.md) menambah FR-161 dan menyesuaikan FR-115 sampai FR-118 serta FR-158. Kalimat yang menunggu OQ-030 pada FR lain kini mengikuti GAME-830: akun berbeda dianggap pemain berbeda sampai Owner menyatakan pelanggaran terbukti. [CR-023](../15-change-requests/CR-023-penutupan-celah-uang.md) menyesuaikan FR-074, FR-077, FR-085, FR-087, FR-088 dan FR-160. [Core Loop](../01-product/OS-LOOP-001_Core-Loop-Document.md) dan [Job Ecosystem Map](../01-product/OS-LOOP-002_Job-Ecosystem-Map.md) 1.5 menjelaskan tujuan dan hubungan antarprofesi. [Register OQ](../00-project/OS-OQ-001_Open-Questions-Register.md) memisahkan situs pemain (OQ-013/021) dari fungsi admin (OQ-005/007). [CR-024](../15-change-requests/CR-024-ukuran-quest-toko-dan-koleksi.md) memberi ukuran pada FR-072 dan FR-079 serta pilihan set lama pada FR-159. [CR-025](../15-change-requests/CR-025-pilihan-permintaan-dan-koleksi-penuh.md) menambah kriteria pada FR-074 dan FR-159. [CR-019](../15-change-requests/CR-019-hadiah-tujuh-hari-di-dua-kanal.md) menambah kriteria kanal pada FR-106.

Bab 13 tetap draf Post-MVP tanpa ketergantungan MVP. Tunggu OQ-003 dan CR sebelum menurunkan rinciannya. Baris Rilis pada tiap kebutuhan adalah penanda dari Gate 3. Untuk rilis pertama, blok yang berlaku mengikuti [OS-MVP-001](../01-product/OS-MVP-001_MVP-Scope-Baseline.md) §2 dan [Pengecualian rilis pertama](../02-gdd/OS-GDD-001_Game-Design-Document.md#pengecualian-rilis-pertama) (OQ-021, OQ-034, OQ-051, OQ-054). FR-036 pada rilis pertama menguji alat yang keluar permanen saat daya tahannya habis, tanpa jatah perbaikan. OQ-022 diukur di FR-143. PO menetapkan `UNTUNG_MINIMAL` sebesar 5% untuk jual beli langsung (OQ-100). Pengujian parameter ekonomi tetap di Phase 7.

## 3. Definisi

- FR menyatakan perilaku sistem. NFR menyatakan mutu dengan ambang terukur. SEC menyatakan kontrol keamanan beserta uji keberhasilan dan penolakan.
- Aplikasi Owner adalah aplikasi Windows terpisah dari situs, dengan layanan admin sendiri. Kata "panel" dan "fungsi admin" di dokumen ini merujuk ke aplikasi itu. Kriteria yang menyebut staf selain Owner berlaku saat panel staf di situs dibuat setelah rilis pertama. Pada rilis pertama Owner adalah satu-satunya pelaksana (CR-016).
- Hitungan kerja berasal dari work yang berhasil. Praktik menggunakan hitungan untuk memperoleh EXP pemain. Latihan memberi EXP profesi (GAME-239, GAME-240, GAME-469, GAME-470).
- Setiap blok memuat ID unik, deskripsi, sumber, prioritas usulan Must/Should/Could dan kriteria GIVEN–WHEN–THEN. PO memvalidasi maksudnya. Klasifikasi rilis mengikuti Phase 4.

## 4. Functional requirements per modul

Tabel ini mengelompokkan FR menurut bab pada baris Sumber. Satu FR dapat menguji sebagian aturan dari beberapa bab. Pada FR-009–142, tanda USULAN mengikuti label GDD, termasuk bila hanya sebagian aturan yang berupa usulan. Prioritas tidak menetapkan rilis. Uji setiap variasi dari keadaan awal yang sama dengan syarat lain terpenuhi. Saat menguji pengulangan, bandingkan dengan keadaan setelah penyelesaian pertama dan pisahkan perubahan dari aksi lain. Untuk FR-005 dan FR-006, OQ-005/OQ-007 menetapkan fungsi panel. Rujukan GAME pada kedua FR itu menautkan aturan moderasi yang juga diuji.

Untuk FR-040–076, penolakan tanpa efek mempertahankan nilai, hak, progres, persediaan, keausan, penghitung permainan dan tenggat yang ada. Waktu tetap berjalan dan §6 tetap berlaku. Gunakan hasil undian terkendali untuk membandingkan kasus. Uji semua cabang tanpa menetapkan rilis (OQ-034). Periksa pembuat tercatat tanpa menyimpulkan independensi akun (OQ-030). FR-044 dan FR-072 memuat kriteria validasi parameter Phase 7, seperti butir terakhir FR-017. FR-044 memakai ukuran pendapatan per energi dari OQ-082.

Untuk FR-077–114, gunakan arti penolakan tanpa efek dan kendali undian di atas. Periksa sisa dana yang disisihkan, status persetujuan dan kuota setelah tiap percobaan. Uji persaingan dalam setiap urutan yang mungkin dan pengiriman ulang sesudah layanan dimulai kembali menurut NFR-004. Gunakan batas waktu §8 dan periode FR-059. Uji transaksi Bab 14 di kedua kanal dengan syarat dan hasil yang sama, kecuali pelaksanaan jasa dan praktik yang hanya tersedia di Discord (FR-009, FR-075). Pembagian rilis situs, cabang dan boss mengikuti OQ-021, OQ-034 dan OQ-051. Gunakan asal tercatat untuk pemeriksaan pembuat (OQ-030).

Untuk FR-115–161, uji tiap penolakan tanpa efek dan setiap persaingan menurut ketentuan di atas. Gunakan pengaman FR-006 untuk seluruh tindakan staf yang mengubah nilai atau hak akses, termasuk tindakan pemilik. Keputusan staf dalam skenario uji menjadi kondisi masukan. Sistem tidak menyimpulkan kesengajaan dari pola aktivitas saja (GAME-828). Lingkup rilis temuan dan boss mengikuti OQ-054 dan OQ-051. Uji boss solo dan party. FR-136 membandingkan parameter Phase 7.

Untuk seluruh FR, cocokkan catatan dengan §6 dan OQ-075, termasuk aktivitas situs sejak login. Uji pengajuan dan penyelesaian perdagangan sebagai kegiatan terpisah dengan satu nomor transaksi antarpemain. Untuk jual beli dan ajakan, catat alasan sistem bila sistem menolak. Pemain yang menolak memilih dari daftar pendek yang memuat “tanpa alasan”, tanpa isian bebas (OQ-113, SEC-005). Cocokkan saldo dan persediaan terkini dengan riwayat yang hanya bertambah.

Bedakan jatah permainan dari batas permintaan SEC-009. Command yang ditolak karena aturan permainan tetap memakai satu kesempatan meski tidak mengubah keadaan permainan. Hanya penolakan karena batas permintaan yang tidak memakai kesempatan. Kedua penolakan tetap masuk audit SEC-005 dan statistik command FR-149. Uji ukuran log menurut NFR-008.

| Kelompok kerja | Bab atau keputusan | FR dalam draf |
|---|---|---|
| Akun, saldo, inventory, item dan alat | 01–05 | FR-001–004, FR-007–039, FR-056, FR-080 |
| Profesi, pengumpulan, produksi, resep, energi, efek dan progres | 06–12 | FR-002–004, FR-007–015, FR-017, FR-020–021, FR-024–031, FR-033–076, FR-088, FR-093, FR-106 |
| Pasar, perdagangan, pernikahan dan rumah | 14–17 | FR-003–004, FR-009, FR-014–015, FR-018–021, FR-023, FR-025, FR-028, FR-030, FR-032, FR-034–035, FR-038, FR-045, FR-069, FR-074, FR-077–101, FR-115, FR-117 |
| Quest, achievement dan event | 18–20 | FR-009, FR-012–013, FR-016, FR-030, FR-032, FR-039, FR-052, FR-060, FR-065, FR-068, FR-070–071, FR-074, FR-076, FR-102–114, FR-159–160 |
| Moderasi dan anti-exploit | 21–22 | FR-002, FR-004–007, FR-019, FR-026, FR-033, FR-039, FR-041, FR-054–055, FR-074, FR-076, FR-078, FR-086, FR-098, FR-103, FR-110, FR-112–124, FR-161 |
| Temuan, boss dan Mahakarya | 23–25 | FR-030–033, FR-050, FR-060, FR-064, FR-066, FR-070, FR-125–142 |
| Aplikasi Owner | OQ-005/007, OQ-075, OQ-103, OQ-109–112, OQ-117, OQ-122, OQ-123, CR-012, CR-013, CR-016 dan CR-022 | FR-005–006, FR-143–155, FR-158, FR-161 |
| Situs pemain | OQ-013/021 dan CR-012 | FR-009–010, FR-156–157 |

### FR-001 · Profil lintas server

Sistem harus menampilkan data akun yang sama di setiap server tempat akun Discord itu bermain.

- Sumber: GAME-002
- Prioritas usulan: Must
- Rilis: MVP
- GIVEN dua akun X dan Y dengan profil, progres, saldo dan persediaan berbeda bermain di server A dan B WHEN masing-masing membuka data sendiri di kedua server THEN keempat kelompok data di A dan B cocok dengan keadaan awal akun masing-masing.
- GIVEN keadaan tersebut tanpa aksi lain WHEN X menyelesaikan aksi sah di A yang mengubah datanya lalu membaca data di B THEN profil, progres, saldo dan persediaan X di kedua server sama dengan hasil yang diharapkan setelah aksi, termasuk bagian yang tidak berubah. Data Y tetap semula. Ulangi dari B ke A dan pilih aksi yang bersama-sama menguji perubahan pada keempat kelompok. Tukar peran X dan Y dan ulangi kedua arah. Gunakan aksi yang tidak melibatkan akun pembanding dan periksa bahwa keempat kelompok datanya tetap sama di kedua server.

### FR-002 · Hitungan kerja

Sistem harus menambah satu hitungan per `work` yang berhasil dan mengurangi sisa hanya untuk praktik yang berhasil.

- Sumber: GAME-051, GAME-064, GAME-240, GAME-372, GAME-469, GAME-471, GAME-849
- Prioritas usulan: Must
- Rilis: MVP
- GIVEN saldo hitungan n WHEN satu `work` berhasil dan permintaan yang sama dikirim ulang THEN saldo menjadi n + 1 dan tetap n + 1 setelah pengulangan.
- GIVEN saldo n WHEN `work` ditolak atau praktik gagal (uji terpisah) THEN saldo tetap n.
- GIVEN saldo n tanpa pekerjaan atau praktik baru WHEN pemain berganti profesi, melewati awal pekan atau berpindah server (uji terpisah) THEN saldo tetap n setelah setiap perpindahan.
- GIVEN praktik sah dengan biaya k dan n ≥ k WHEN praktik selesai lalu permintaan yang sama dikirim ulang THEN saldo menjadi n − k dan tidak berkurang lagi. Uji n = k dan n > k untuk `KERJA_PRAKTIK` maupun `KERJA_SURPLUS`.
- GIVEN syarat lain terpenuhi dan n < k WHEN pemain meminta praktik berbiaya k THEN praktik ditolak tanpa efek dan saldo tetap n.
- GIVEN praktik sudah selesai dan seluruh efek pada tabel FR-004 telah dicatat WHEN permintaan identik dikirim ulang pada pekan yang sama atau sesudah pergantian pekan THEN pembayaran dan potongan asal tetap, unit tidak berpindah, terpakai atau terikat lagi, serta tidak ada pengurangan hitungan, pemakaian energi, pengulangan jeda atau EXP tambahan. Bandingkan dengan keadaan tepat sebelum pengiriman ulang agar pembaruan jatah berkala tidak dihitung sebagai efek transaksi.

### FR-003 · Perubahan penawaran praktik

Sistem harus membatalkan praktik bila harga, unit atau biaya hitungan saat penyelesaian berbeda dari yang dikonfirmasi.

- Sumber: GAME-063, GAME-064, GAME-469, GAME-471, GAME-524, GAME-529
- Prioritas usulan: Must
- Rilis: MVP

Pada konfirmasi dan tepat sebelum pembelian, hitung stok global penawaran satuan yang sah untuk jenis, cabang, tahap dan tingkat yang sama. Sertakan unit terpilih. Abaikan penawaran sendiri, kedaluwarsa dan unit yang tidak memenuhi syarat asal. “Tanpa efek” pada FR-002–004 berarti praktik tidak mengubah saldo, potongan, kepemilikan, stok, ikatan, hitungan, energi, jeda atau EXP. Perubahan independen dari aksi lain tetap berlaku.

- GIVEN penawaran satuan yang sah dan semua syarat lain terpenuhi WHEN harga, unit dan biaya hitungan tetap sama hingga penyelesaian THEN praktik berhasil sekali. Uji stok sah di bawah ambang bila mungkin, tepat pada `STOK_SURPLUS` dan di atasnya. Biaya masing-masing adalah `KERJA_PRAKTIK` di bawah ambang dan `KERJA_SURPLUS` sejak ambang tercapai.
- GIVEN praktik terkonfirmasi WHEN harga berbeda, unit diganti walau harganya sama, atau stok melintasi ambang sehingga biaya berubah pada penyelesaian (uji satu perubahan per kasus, kedua arah untuk biaya) THEN sistem menolak praktik tanpa efek meskipun pemain mampu membayar biaya baru.
- GIVEN unit terpilih dan harganya tetap sah WHEN penawaran lain mengubah stok sementara lalu stok kembali sebelum penyelesaian dan biaya akhirnya sama dengan saat konfirmasi THEN praktik berhasil sekali jika semua syarat lain tetap terpenuhi. Ulangi dengan jumlah stok akhir berbeda tetapi biaya sama.
- GIVEN stok sah tepat di ambang dan memuat unit terpilih serta satu unit lain yang dapat ditarik WHEN unit lain ditarik hingga biaya sementara naik lalu stok sah dipulihkan sebelum penyelesaian THEN praktik berhasil sekali dengan biaya surplus semula. Jaga harga, unit terpilih dan seluruh syarat lain tetap sah.
- GIVEN keadaan awal yang sama dan hitungan cukup untuk kedua biaya WHEN unit lain ditarik tanpa pemulihan stok sah THEN praktik ditolak tanpa efek. Ulangi dengan hanya penawaran pembeli sendiri, penawaran kedaluwarsa atau unit berasal tidak sah sebagai pengganti (uji terpisah). Ketiganya tidak memulihkan ambang. Dua kasus penarikan ini berlaku bila ambang memungkinkan penarikan tanpa menghilangkan unit terpilih.
- GIVEN harga, unit dan biaya hitungan tetap serta penawaran masih berlaku WHEN pemain mengonfirmasi praktik sebelum awal pekan dan menyelesaikannya sesudahnya THEN praktik berhasil sekali sesuai tabel FR-004 dengan potongan yang sama. Sebelum konfirmasi, periksa bahwa sistem menampilkan persentasenya.

### FR-004 · Permintaan praktik serentak

Sistem harus menerapkan seluruh efek praktik bersama dan hanya sekali untuk unit atau hak yang sama.

- Sumber: GAME-063, GAME-064, GAME-096, GAME-240, GAME-379, GAME-469, GAME-470, GAME-471, GAME-523, GAME-524, GAME-528, GAME-534, GAME-807, GAME-849
- Prioritas usulan: Must
- Rilis: MVP

Gunakan permintaan Discord yang masing-masing sah bila dijalankan sendiri. Pemain belum mencapai level maksimum. Catat keadaan awal kedua pihak. Gunakan harga p, potongan f menurut FR-020, biaya hitungan k dan biaya energi praktik e. Jaga biaya hitungan tetap sama saat menguji persaingan.

| Pengamatan | Hasil satu praktik berhasil |
|---|---|
| Uang dan penawaran | Saldo pembeli turun p, saldo penjual naik p − f, potongan f terjadi sekali dan penawaran terjual satu kali. |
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
- GIVEN harga dan biaya hitungan tetap serta pekan berganti setelah konfirmasi menurut FR-003 WHEN dua pembeli bersaing atas unit yang sama pada pekan baru THEN hanya pemenang membayar p sesuai tabel dan pihak yang kalah tidak menanggung efek apa pun.

### FR-005 · Riwayat ledger

Aplikasi Owner harus menyediakan riwayat ledger per pemain dalam mode hanya baca.

- Sumber: GAME-802, GAME-811, GAME-816, GAME-817, OQ-005/OQ-007
- Prioritas usulan: Must
- Rilis: MVP sebagian
- GIVEN staf berwenang dan dua pemain dengan beberapa entri berbeda yang diketahui WHEN staf meninjau seluruh riwayat masing-masing secara bergantian THEN hasil setiap pemain sama persis dengan kumpulan entri pemain itu, tanpa entri hilang, ganda atau milik pemain lain.
- GIVEN staf memiliki hak baca WHEN staf mencoba mengubah atau menghapus entri melalui setiap jalur layanan riwayat yang tersedia, termasuk tanpa menggunakan tombol antarmuka (uji terpisah) THEN layanan tidak menerima perubahan atau penghapusan dan seluruh entri kedua pemain tetap identik setelah dibaca ulang. Bila tidak ada operasi tulis pada layanan, verifikasi ketiadaannya di sisi layanan. Tampilan saja tidak cukup sebagai bukti.
- GIVEN staf telah membuka riwayat dan pemilik kemudian mencabut kewenangan bacanya WHEN staf meminta ulang riwayat dalam sesi yang sama THEN layanan menolak permintaan baru tanpa mengirim entri. Verifikasi bersama SEC-003.
- GIVEN riwayat awal tersimpan WHEN satu koreksi saldo sah diselesaikan melalui fungsi koreksi dan staf memuat ulang riwayat THEN muncul satu entri kompensasi bagi pemain terkait, semua entri lama tetap utuh dan riwayat pemain lain tidak berubah.
- GIVEN pengelola event tanpa peran lain atau pemain biasa (uji terpisah) WHEN akun meminta riwayat pemain THEN sistem menolak akses tanpa mengungkap entri. Uji bersama SEC-003.

### FR-006 · Pengaman perubahan administratif

Aplikasi Owner harus mensyaratkan alasan dan konfirmasi dua langkah untuk setiap aksi yang mengubah nilai atau hak akses.

- Sumber: GAME-802, GAME-803, GAME-809, GAME-810, GAME-811, GAME-813, GAME-816, GAME-818, OQ-005/OQ-007
- Prioritas usulan: Must
- Rilis: MVP sebagian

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

Sistem hanya boleh memberi bahan terikat jika pilihan berisiko pada cerita `work` berhasil setelah satu kit habis. Setiap profesi boleh memakai kit. Profesi saat `work` menentukan jenis bahan.

- Sumber: GAME-086, GAME-155, GAME-158, GAME-223, GAME-224, GAME-232, GAME-233, GAME-234, GAME-235, GAME-236, GAME-237, GAME-238, GAME-240, GAME-380, GAME-402, GAME-806, GAME-807, GAME-849
- Prioritas usulan: Must
- Rilis: MVP sebagian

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
- GIVEN masing-masing dari kelima profesi saat `work`, kit tersedia dan hadiah muat WHEN pelaksana memilih risiko dengan kit tepat sebelum tenggat THEN habiskan satu kit sebelum satu undian dengan `PELUANG_DENGAN_KIT` sesuai petunjuk. Uji sukses dan gagal menurut tabel. Saat sukses berikan Peracikan ekstraktan untuk Miner, Tambang logam untuk Blacksmith, Tambang kristal untuk Jewelcraft dan Pemurnian mineral untuk Alchemy. Builder menerima Pemotongan kristal atau Peracikan pengikat sesuai pilihannya sebelum undian. Uji kedua pilihan. Permintaan Builder tanpa pilihan bahan ditolak tanpa konsumsi atau undian. Ulangi setelah pelaksana pindah profesi sebelum menjawab. Jenis bahan tetap mengikuti profesi saat `work`.
- GIVEN Builder memiliki Pemotongan kristal dan Peracikan pengikat terikat dari kit yang cukup untuk satu resep GAME-344 WHEN ia membuat tiap barang tambahan tanpa bahan bebas, atau dengan hanya salah satu bahan yang bebas THEN produksi ditolak tanpa konsumsi, energi, jeda atau hasil dan ikatan tetap. Bahan bebas untuk resep yang sama berhasil. Bahan terikat itu tetap dapat dipakai untuk Konstruksi lintas profesi.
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
- Rilis: MVP sebagian

Uji setiap resep secara terpisah untuk kit kerja, peningkatan bengkel pribadi, paket perawatan dan perabot. Silangkan kondisi barang event terpasang atau dilepas dengan spesialti Jewelcraft aktif atau tidak. Gunakan barang dengan daya tahan positif dan tanpa efek lain. Untuk pengujian bonus gunakan nilai positif yang dapat dibedakan dari nol. Bandingkan tiap hasil dengan keadaan awal yang sama.

- GIVEN Builder telah membuka produksi lintas profesi dan seluruh syarat satu resep terpenuhi WHEN produksi berhasil THEN bahan resep terpakai, hasil sesuai resep mencatat Builder pembuat dan tahap lintas profesi khusus perdagangan, energi berkurang sesuai biaya dan satu jeda kerja bersama dimulai. Tidak ada tambahan hasil, hitungan target graf atau cerita. EXP pemain, EXP profesi dan EXP tertahan tetap. Ulangi di level gerbang sebelum lulus ujian dengan EXP tertahan yang sudah terisi.
- GIVEN barang langka dari event, quest atau boss terpasang (uji tiap asal secara terpisah untuk setiap resep) WHEN resep berhasil THEN daya tahan berkurang sekali sebesar `AUS_PER_PAKAI` hingga paling rendah nol, termasuk bila jumlah hasil resep melebihi satu unit. Uji pula saat sisa daya tahan tepat habis. Bila barang dilepas, daya tahannya tetap. Untuk barang quest, kendalikan undian agar bahan tidak dihemat. Periksa juga bahwa hasil tetap tanpa mutu dan nomor seri saat barang boss terpasang.
- GIVEN semua syarat lain terpenuhi WHEN bahan Pemotongan kristal atau Peracikan pengikat kurang (uji terpisah) THEN resep gagal tanpa konsumsi, hasil, nomor seri, keausan, perubahan ketiga saldo EXP, pemotongan energi atau jeda baru.
- GIVEN pekerjaan graf tunggal yang memberi EXP profesi di bawah gerbang tanpa efek lain WHEN pekerjaan yang sama berhasil dengan dan tanpa barang event aktif THEN selisih EXP profesi tepat `BONUS_EXP_LANGKA`. Barang terpasang aus sekali. Ulangi dengan spesialti Jewelcraft dan barang event aktif bersama lalu bandingkan dengan pekerjaan tanpa keduanya. Selisih harus sama dengan nilai terbesar antara `BONUS_EXP` dan `BONUS_EXP_LANGKA`. Uji kedua urutan besar bonus dan nilai yang sama.
- GIVEN spesialti Alchemy aktif dengan `BONUS_HASIL` positif dan tanpa efek penghematan WHEN masing-masing dari empat resep berhasil THEN jumlah hasil dan konsumsi bersih kedua bahan sama dengan resep tanpa Alchemy. Tidak ada tambahan hasil atau pengembalian bahan.
- GIVEN bahan, energi dan daya tahan cukup untuk beberapa produksi WHEN Builder meminta lebih dari satu pelaksanaan resep dalam satu aksi THEN sistem menolak seluruh permintaan tanpa konsumsi bahan, energi, jeda, keausan, hasil atau EXP. Bedakan jumlah pelaksanaan dari jumlah unit hasil satu resep.
- GIVEN satu produksi berhasil WHEN permintaan yang sama dikirim ulang dengan bahan dan energi masih cukup serta jeda sudah berakhir THEN hasil, konsumsi kedua bahan, biaya energi dan keausan hanya terjadi sekali. Tidak ada jeda baru atau EXP. Uji juga klik ganda serentak atas aksi yang sama.
- GIVEN dua permintaan berbeda yang masing-masing sah dengan bahan cukup untuk tepat satu resep dan energi cukup untuk keduanya WHEN keduanya diproses serentak THEN tepat satu berhasil sesuai blok pertama dan satu gagal tanpa efek. Periksa stok akhir, jumlah hasil, energi, jeda, daya tahan dan ketiga saldo EXP terhadap satu produksi. Ulangi dengan jeda uji nol agar kekurangan bahan menjadi satu-satunya pembatas.

### FR-009 · Akses pemain melalui situs dan Discord

Sistem harus menerima tindakan yang diizinkan di kedua kanal meski mitra sedang tidak hadir. OQ-021 masih mengatur pembagian rilis situs.

- Sumber: GAME-001, GAME-471, GAME-532, GAME-700, GAME-705
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-471
- GIVEN penawaran atau permintaan barang sah dan pemasangnya sudah keluar dari sesi WHEN mitra membeli atau memenuhi permintaan melalui kanal lain THEN transaksi selesai sekali sesuai syarat semula. Tukar kanal, lalu uji pembelian dengan saldo kurang di masing-masing kanal. Keduanya harus menolak tanpa perpindahan uang atau barang.
- GIVEN akun yang sama di kedua kanal WHEN pemain memecah stok, mengubah pilihan bahasa atau memasang lalu menarik permintaan jasa (uji terpisah) THEN hasil setiap tindakan terbaca di kanal lain. Membuka halaman saja tidak mengubah nilai.
- GIVEN quest harian atau mingguan dengan hadiah siap diambil WHEN pemain melihat quest di kedua kanal lalu mengklaim bersamaan THEN kedua tampilan awal menunjukkan hak yang sama dan hanya satu klaim menerbitkan hadiah. Ulangi dengan masing-masing kanal sebagai pemenang.
- GIVEN aksi yang hanya tersedia di Discord WHEN pemain mencoba menjalankannya melalui situs THEN aksi tidak berjalan dan keadaan permainan tetap. Uji pekerjaan, pelaksanaan jasa, kejadian, temuan, boss, pernikahan, praktik, sketsa, pengisian galeri, pemasangan perabot atau peningkatan bengkel dan aktivasi perawatan.
- GIVEN prasyarat tiap aksi pada blok sebelumnya terpenuhi WHEN pemain mengajukan aksi melalui Discord THEN sistem menerima permintaan. Untuk jasa, periksa bahwa hanya penyelesaian di Discord yang memicu pembayaran FR-020.

### FR-010 · Profil publik dan ruang belajar

Sistem harus membatasi tampilan ruang belajar kepada pemilik dan memakai pilihan bahasa masing-masing pembaca. FR-001 menguji kesamaan data lintas server.

- Sumber: GAME-003, GAME-004, GAME-010, GAME-380
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-003, GAME-380
- GIVEN dua akun baru WHEN keduanya membuka profil lalu salah satu memilih bahasa Inggris THEN keduanya mula-mula membaca dalam bahasa Indonesia. Hanya pemilih yang selanjutnya membaca dalam bahasa Inggris.
- GIVEN profil dengan galeri, poin koleksi, perabot dan alat praktik yang dapat dibedakan WHEN pemilik dan pemain lain melihat profil itu di setiap kanal THEN keduanya melihat galeri, poin dan perabot yang sama. Hanya pemilik menerima isi ruang belajar, termasuk saat pihak lain meminta rinciannya secara langsung.
- GIVEN sisa energi dan batas waktu jeda diketahui WHEN pemain membuka profil sendiri dan profil orang lain berulang kali THEN jumlah aksi bermakna tidak bertambah. Energi, akhir jeda, saldo dan barang tetap.

### FR-011 · Pendaftaran dan pilihan profesi pertama

Sistem harus mengaitkan satu profil dan paling banyak satu hak bonus awal dengan pilihan pertama yang berhasil. Pisahkan pembayaran quest menurut FR-016 dari biaya pemilihan dan bonus.

- Sumber: GAME-005, GAME-006, GAME-008, GAME-012, GAME-013, GAME-201, GAME-205, GAME-217, GAME-223, GAME-226, GAME-229, GAME-230
- Prioritas usulan: Must
- Rilis: MVP
- GIVEN akun Discord baru WHEN dua permintaan mulai tiba serentak lalu dikirim ulang THEN hanya satu profil terbentuk dengan hak yang sama seperti satu pendaftaran tunggal.
- GIVEN akun belum memilih profesi WHEN pemain meninjau pilihan THEN kelima profesi beserta konsumen kedua cabang dasar masing-masing sesuai GAME-322–331 terlihat sebelum pilihan tercatat.
- GIVEN tanpa profesi aktif tetapi energi cukup WHEN pemain meminta `work` atau pekerjaan dasar THEN sistem menolak tanpa perubahan stok, energi, jeda, uang, EXP atau hitungan kerja.
- GIVEN saldo nol WHEN pemain memilih salah satu dari lima profesi untuk pertama kali THEN profesi pilihan aktif tanpa biaya. Uji tiap pilihan dari profil baru.
- GIVEN dua pilihan pertama lintas server, satu profesi di bawah `AMBANG_SEPI` dan satu tepat di ambang menurut jumlah pemain aktif berbeda sedunia yang bekerja dalam `JENDELA_AKTIF` sebelum pilihan WHEN keduanya tiba bersamaan THEN hanya satu menjadi aktif. Hak bonus ada tepat bila profesi sepi menang. Uji kedua urutan dan klik ganda pilihan sepi.
- GIVEN pilihan yang menang pada kasus sebelumnya WHEN pemain menyelesaikan pekerjaan dasar pertama pada profesi itu dan mengirim ulang THEN selisih terhadap pekerjaan tanpa hak hanya `BONUS_AWAL` pada EXP profesi bila berhak. Tidak ada barang atau uang bonus.

### FR-012 · Profesi aktif dan pemisahan progres

Sistem harus membatasi pemakaian progres pada profesi aktif sambil menyimpan progres lainnya.

- Sumber: GAME-009, GAME-016, GAME-203, GAME-209, GAME-441, GAME-443, GAME-444, GAME-451, GAME-721
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-443, GAME-444, GAME-451, GAME-721
- GIVEN EXP pemain dan tiap profesi berbeda WHEN pemain menyelesaikan pekerjaan dasar tanpa bonus, cerita atau penyelesaian quest THEN hanya EXP profesi aktif bertambah.
- GIVEN profesi aktif dan pemain di bawah level maksimum WHEN pemain menerima hadiah achievement yang belum pernah diperoleh THEN hanya EXP pemain bertambah sebesar `EXP_SUMBER`. Pengiriman ulang tidak menambah EXP.
- GIVEN dua profesi dengan level, lisensi dan EXP tertahan berbeda WHEN pemain berpindah secara sah lalu kembali setelah jeda THEN profil selalu menampilkan profesi aktif saat itu. Setiap pengaktifan memulihkan level, lisensi, EXP dan EXP tertahan profesi tersebut tanpa memindahkan progres.
- GIVEN semua profesi maksimal WHEN pemain meminta pekerjaan profesi nonaktif lalu mengulangi sesudah beralih secara sah THEN percobaan pertama gagal tanpa biaya atau hasil dan percobaan kedua berhasil dengan syarat lain terpenuhi.

### FR-013 · Hak setelah keluar dan masuk kembali

Sistem harus mempertahankan progres, kewajiban pasar dan riwayat klaim setelah pemain keluar dari server terakhir. Keluar permanen menunggu OQ-009a.

- Sumber: GAME-014, GAME-019, GAME-218, GAME-456, GAME-695, GAME-704
- Prioritas usulan: Must
- Rilis: MVP
- Memuat USULAN: GAME-704
- GIVEN langkah pemula, hadiah hari pertama dan hadiah periode berjalan sudah cair WHEN pemain masuk kembali, berganti server atau berpindah ke profesi sepi lalu mengulang klaim pada periode yang sama THEN tidak ada uang, barang, alat sederhana, EXP atau hak bonus awal baru. Uji pilihan awal dengan dan tanpa bonus.
- GIVEN progres diketahui serta penawaran dan permintaan aktif WHEN pemain keluar dari server terakhir kemudian kembali sebelum kedaluwarsa tanpa transaksi lain THEN progres, syarat, waktu akhir serta barang dan uang yang disisihkan tetap sama.
- GIVEN pemasang telah keluar dari server terakhir WHEN mitra menyelesaikan transaksi sebelum batas atau membiarkan batas tercapai THEN hasil penyerahan atau pengembalian sama dengan kasus pemasang tetap di server. Masuk kembali tidak mengulang hasil. Uji penawaran dan permintaan terpisah.

### FR-014 · Perlindungan pemain dan akses endgame

Sistem harus melindungi pemain baru dan nonpeserta tanpa menutup kemajuan profesi.

- Sumber: GAME-007, GAME-011, GAME-447, GAME-454, GAME-455, GAME-643
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-447, GAME-643
- GIVEN pemain baru dengan pencurian awalnya nonaktif WHEN pemain menyelesaikan quest pemula tetapi belum berhasil berproduksi lintas profesi THEN ia tetap tidak dapat menjadi sasaran pencurian meski bersedia ikut. Tidak ada kerugian atau pemakaian jatah serangan.
- GIVEN dua pemain yang memenuhi syarat lain dan memilih ikut WHEN calon sasaran berhasil pertama kali berproduksi lintas profesi lalu menghadapi percobaan pencurian THEN perlindungan awal tidak lagi menghalangi percobaan. Jika salah satu tidak ikut, percobaan ditolak tanpa transfer.
- GIVEN pemain tidak mengikuti kompetisi WHEN sistem menentukan sasaran kompetisi THEN pemain itu tidak termasuk sasaran dan tidak menanggung akibat kompetisi.
- GIVEN pemain tanpa pencurian, kompetisi, pernikahan atau gambling WHEN ia memenuhi seluruh syarat profesi lalu lulus ujian terakhir THEN profesi mencapai Legendary dan membuka pembuatan Mahakarya tanpa memberi karya otomatis.

### FR-015 · Tanggal ulang tahun dan kelayakan hadiah

Sistem harus menerima tanggal dan bulan secara sukarela tanpa tahun lahir. Kebijakan data mengikuti OQ-009a.

- Sumber: GAME-017, GAME-018, GAME-381, GAME-576
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-017, GAME-018
- GIVEN akun tanpa tanggal ulang tahun WHEN pemain mulai bermain lalu mencoba menerima barang gratis THEN pemain dapat bermain, tetapi hadiah ulang tahun ditolak tanpa perpindahan barang.
- GIVEN tanggal dan bulan tercatat tanpa tahun WHEN pemberi menyerahkan satu barang yang sah pada ulang tahun penerima setelah `MASA_TUNGGU_ULTAH` terlewati THEN penerima memperoleh unit sekali meski persetujuan dikirim ulang.
- GIVEN tanggal tercatat WHEN pemberian terjadi pada ulang tahun sebelum masa tunggu selesai atau di luar ulang tahun setelah masa tunggu THEN hadiah gagal tanpa perpindahan atau pemakaian jatah.
- GIVEN tanggal yang pernah diganti WHEN pemain mencoba lagi sebelum genap setahun sejak perubahan terakhir THEN tanggal dan awal masa tunggu tetap, termasuk bila tahun kalender sudah berganti.
- GIVEN tepat setahun sejak perubahan terakhir WHEN dua perubahan sah bersaing THEN hanya satu tanggal baru tercatat dan menjadi dasar masa tunggu hadiah berikutnya. Uji pula sesudah batas.
- GIVEN perubahan tanggal sah WHEN pemberi mencoba memberi barang pada tanggal baru sebelum masa tunggu sejak perubahan berakhir THEN hadiah ditolak meski masa tunggu sejak pencatatan awal sudah lewat.
- GIVEN tanggal dicatat menjelang pukul 00.00 WIB WHEN hari permainan berganti THEN satu hari masa tunggu terhitung. Uji pemberian pada ulang tahun saat masa tunggu tersisa satu hari dan tepat saat `MASA_TUNGGU_ULTAH` terpenuhi. Hanya yang kedua memenuhi masa tunggu.
- GIVEN ulang tahun 29 Februari sudah berlaku WHEN tahun berjalan tidak memiliki tanggal itu THEN hadiah sah pada 28 Februari dan gagal pada 1 Maret. Pada tahun kabisat, uji penolakan pada 28 Februari dan penerimaan pada 29 Februari.
- GIVEN perubahan terakhir pada 29 Februari WHEN pemain mengubah tanggal lagi pada 27 atau 28 Februari tahun berikutnya THEN hanya percobaan pada 28 Februari memenuhi syarat genap setahun.

### FR-016 · Pencairan uang pemula dan klaim berulang

Sistem harus mencairkan hadiah pemula otomatis per langkah dan membatasi setiap imbalan uang pada satu pembayaran.

- Sumber: GAME-054, GAME-055, GAME-058, GAME-681, GAME-682, GAME-683, GAME-692, GAME-695, GAME-700, GAME-701
- Prioritas usulan: Must
- Rilis: MVP
- Memuat USULAN: GAME-058, GAME-682, GAME-683, GAME-692, GAME-701
- GIVEN pemain baru tanpa transaksi lain WHEN profil terbentuk THEN saldo belum bertambah dan `work` belum tersedia.
- GIVEN pemain memilih profesi pertama menurut FR-011 WHEN pilihan berhasil THEN penerimaan pertama tepat `BAGIAN_LANGKAH` untuk langkah itu dari `HADIAH_QUEST`, sebelum `work` dapat dijalankan. Tidak ada pembayaran langkah kedua.
- GIVEN langkah pertama lunas tanpa pembelian WHEN pekerjaan dasar pertama gagal lalu berhasil THEN kegagalan tidak membayar. Keberhasilan mencairkan bagian terakhir, sehingga jumlah kedua pembayaran tepat `HADIAH_QUEST` dan produksi lintas profesi terbuka.
- GIVEN satu langkah pemula selesai WHEN penyelesaian yang sama tiba serentak lalu diulang dari server lain THEN saldo hanya bertambah satu bagian. Uji kedua langkah secara terpisah.
- GIVEN pemain menyelesaikan `work` hari ini dan belum mengambil hadiah tujuh hari untuk hari itu WHEN klaim bersaing lintas server lalu diulang dalam hari yang sama THEN hanya satu pembayaran sebesar komponen uang `HADIAH_TUJUH_HARI` masuk ke saldo dan hanya satu hak terpakai.

### FR-017 · Upah menurut energi dan lisensi

Sistem harus menghitung upah `work` dari energi aktual dan tingkat profesi aktif. FR-002 dan FR-007 menguji hitungan dan cerita. Pisahkan bonus server, yang ditunda setelah rilis pertama (OQ-012).

- Sumber: GAME-056, GAME-057, GAME-062, GAME-223, GAME-224, GAME-239, GAME-368, GAME-377, GAME-448
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-056, GAME-224, GAME-239, GAME-448
- GIVEN tanpa hadiah lain WHEN `work` memakai e energi dan permintaan yang sama tiba dua kali THEN saldo pelaksana dan uang sedunia naik sekali sebesar e × `UPAH_PER_ENERGI`. Pada hari kerja, pengurangan e pada dua jatah tetap menghasilkan satu upah.
- GIVEN tingkat keahlian dan biaya energi sama tanpa cerita WHEN tiap profesi menjalankan `work` THEN upah sama untuk kelima profesi. Menyertakan latihan sah sebelum Legendary tidak mengubah upah.
- GIVEN profesi di level gerbang WHEN pemain menjalankan `work` sebelum dan sesudah lulus ujian THEN tarif lama berlaku sampai lulus. Tarif berikutnya lebih tinggi. Uji tiap peralihan dari Beginner hingga Legendary. Saat pemain beralih ke profesi berlisensi lebih rendah, upah mengikuti tingkat profesi yang baru aktif.
- GIVEN energi wajib kurang atau jeda aktif WHEN pemain meminta `work` THEN tidak ada upah, pemotongan energi atau perpanjangan jeda.
- GIVEN hasil simulasi Phase 7 untuk energi setara sudah tersedia WHEN peninjau membandingkan upah dengan pendapatan bersih produksi pada setiap tingkat THEN upah harus lebih kecil. Untuk Legendary gunakan produksi lanjutan tingkat 3 karena GAME-977 melarang penjualan Mahakarya. Ini kriteria validasi parameter, belum hasil simulasi.
- GIVEN tingkat keahlian dan energi sama WHEN `work` dijalankan pada pekan berbeda dengan jumlah uang sedunia yang jauh berbeda THEN upahnya sama (CR-021).

### FR-018 · Pelunasan dan penyerahan barang

Sistem harus menyelesaikan pembayaran bersama seluruh penyerahan. FR-020 menentukan potongan pasar dan FR-021 memeriksa total biaya langsung.

- Sumber: GAME-041, GAME-042, GAME-043, GAME-044, GAME-045, GAME-047, GAME-048, GAME-049, GAME-051, GAME-523, GAME-524, GAME-530, GAME-533, GAME-563, GAME-565, GAME-568, GAME-571, GAME-580
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-524

Gunakan satuan terkecil. Pada FR-018–022, penolakan tanpa efek berarti saldo, biaya, barang dan hak kedua pihak tetap seperti sesaat sebelum percobaan, di luar perubahan sah yang terpisah.

- GIVEN harga paket sah p WHEN penjual memasang penawaran THEN unit disisihkan tanpa pendapatan atau potongan. Penarikan atau kedaluwarsa sebelum laku mengembalikan stok tanpa biaya.
- GIVEN saldo bebas tepat p WHEN pembeli membeli paket utuh THEN saldo bebas menjadi nol, pembeli menerima seluruh paket dan penjual memperoleh p dikurangi potongan pekan itu. Semua saldo, harga, pembayaran dan biaya tetap bulat.
- GIVEN harga langsung lolos FR-088 saat pengajuan, barang dan persetujuan sah serta saldo bebas pembeli tepat sebesar harga langsung WHEN pertukaran selesai THEN seluruh barang berpindah dan saldo bebas pembeli menjadi nol. Periksa penerimaan penjual menurut FR-021.
- GIVEN jumlah pembayaran negatif atau pecahan WHEN pemain mengajukan harga pasar atau pembayaran langsung THEN sistem menolak tanpa efek, termasuk pecahan yang menjadi sah bila dibulatkan. Uji pula harga nol di luar hadiah ulang tahun.
- GIVEN kewajiban positif WHEN pembeli mencoba membayar dengan saldo tersedia nol atau kurang satu satuan THEN sistem menolak tanpa efek. Uji pembelian pasar dan jual beli langsung, termasuk bila saldo total cukup tetapi sebagian disisihkan.
- GIVEN kapasitas berlaku dan penerima kekurangan satu tempat WHEN kedua pihak hendak menyelesaikan transaksi THEN pasar maupun pertukaran langsung menolak tanpa efek. Uji batas tepat menurut FR-025.
- GIVEN satu pembelian atau persetujuan langsung yang sah WHEN pemain mengirim permintaan identik serentak lalu mengulang sesudah lunas THEN satu debit, satu pelunasan, satu penyerahan dan satu potongan tercatat meski saldo masih cukup.

### FR-019 · Saldo yang diperebutkan dan batas penerimaan

Sistem harus membatasi pengeluaran pada dana bebas dan mencegah penciptaan nilai lewat perputaran uang. Penilaian independensi akun menunggu OQ-030.

- Sumber: GAME-046, GAME-052, GAME-053, GAME-572, GAME-844
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-844
- GIVEN dua pembelian berbeda yang masing-masing terjangkau tetapi totalnya melebihi saldo bebas WHEN keduanya diproses serentak THEN tepat satu lunas menurut FR-018. Yang lain gagal tanpa efek. Uji dua pembelian pasar, lalu pasar melawan jual beli langsung, dalam kedua urutan.
- GIVEN saldo bebas tepat cukup untuk keduanya WHEN dua pembelian pasar atas paket berbeda berjalan serentak THEN keduanya lunas sekali dan sisa bebas nol.
- GIVEN uang kembali ke akun asal melalui satu atau beberapa perantara tanpa sumber uang lain WHEN seluruh jual beli selesai THEN jumlah saldo akhir sama dengan jumlah awal dikurangi biaya aktual. Tidak ada hak hadiah baru dari perputaran itu.
- GIVEN ekonomi awal tanpa plafon menurut OQ-040 WHEN pembayaran sah masuk THEN seluruh penerimaan masuk tanpa penolakan karena plafon permainan.
- GIVEN `SALDO_MAKSIMUM` diberlakukan dan penerima memiliki cadangan rumah WHEN penerimaan bersih membuat saldo termasuk cadangan tepat mencapai batas atau melampauinya satu satuan THEN kasus pertama diterima penuh dan kedua ditolak tanpa efek. Membebaskan cadangan tidak menambah saldo total.

### FR-020 · Potongan tetap dan penyelesaian transaksi

Sistem harus memotong persentase yang sama dari setiap penjualan di pasar dan setiap permintaan pemain yang selesai. FR-002–004 menguji praktik.

- Sumber: GAME-059, GAME-063, GAME-064, GAME-381, GAME-522, GAME-524, GAME-543, GAME-549, GAME-550
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-059, GAME-064, GAME-522, GAME-524, GAME-543, GAME-549, GAME-550

Tetapkan r sebagai persentase `BIAYA_PASAR` dan p sebagai harga seluruh paket. Potongan f adalah p × r ÷ 100, dibulatkan ke atas ke bilangan bulat.

- GIVEN harga p yang menghasilkan f bulat, harga yang menghasilkan pecahan, paket berisi satu unit dan paket berisi beberapa unit dengan p sama (uji terpisah) WHEN penjualan selesai THEN pembeli membayar p, penjual menerima p − f dan total uang turun f sekali. Jumlah unit tidak mengubah f.
- GIVEN p dan isi paket sama WHEN transaksi selesai pada dua pekan berbeda, dengan jumlah uang sedunia dan jumlah pemain yang jauh berbeda THEN f sama.
- GIVEN p sama dengan atau di bawah potongannya WHEN pemain memasang paket atau permintaan THEN sistem menolak tanpa efek. Harga bulat terkecil yang masih menyisakan uang setelah potongan diterima jika syarat lain terpenuhi.
- GIVEN penawaran atau permintaan pemain masih terbuka WHEN pemain memeriksa syarat THEN persentase potongan dan pihak yang menanggungnya tampil sebelum persetujuan.
- GIVEN penawaran atau permintaan dari pekan lama WHEN penjualan, pemenuhan barang atau jasa selesai pada pekan baru lalu permintaan yang sama dikirim ulang THEN penerima memperoleh p − f sekali, dan pengulangan mempertahankan pembayaran serta potongan asal.
- GIVEN bayaran permintaan sudah disisihkan WHEN peminta menarik permintaan atau masa berlaku habis sebelum pemenuhan THEN seluruh dana bebas kembali sekali tanpa potongan, termasuk setelah pekan berganti.
- GIVEN lelang, jual beli langsung, pembelian di Toko dan hadiah permintaan Onee-sama (uji terpisah) WHEN masing-masing selesai THEN potongan `BIAYA_PASAR` tidak diterapkan.

### FR-021 · Uang yang keluar dari ekonomi

Sistem harus memisahkan pembayaran kepada pemain dari uang yang keluar. Bandingkan total saldo sebelum dan sesudah satu aksi tanpa sumber lain.

- Sumber: GAME-050, GAME-059, GAME-060, GAME-178, GAME-226, GAME-537, GAME-545, GAME-555, GAME-580, GAME-642
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-059, GAME-178, GAME-545, GAME-642
- GIVEN pembeli mampu membayar WHEN ia membeli kosmetik profil atau barang umum di Toko lalu mengirim ulang THEN pembeli menerima pembelian sekali dan total uang turun tepat sebesar `HARGA_KOSMETIK` atau `HARGA_SISTEM`. Ulangi dengan saldo kurang untuk memastikan penolakan tanpa efek.
- GIVEN lelang dengan pemenang WHEN lelang selesai THEN pemenang membayar harga akhir dan penjual menerima sisanya setelah potongan. Total uang turun tepat sebesar potongan itu.
- GIVEN harga jual langsung p tepat pada batas sah FR-088 saat usulan dibuat WHEN pertukaran selesai THEN penjual menerima p dikurangi `BIAYA_TRANSFER` dan total uang turun sebesar biaya itu sekali. Potongan pasar tidak ikut dipotong (OQ-079).
- GIVEN permintaan Onee-sama berhadiah uang WHEN pemain memenuhinya sekali THEN saldo penerima dan total uang naik sebesar hadiah penuh tanpa potongan pasar.
- GIVEN perpindahan profesi berbayar atau perbaikan mandiri tanpa diskon WHEN aksi berhasil THEN total uang turun masing-masing sebesar `BIAYA_PINDAH` atau `BIAYA_PERBAIKAN_MANDIRI`. Pengiriman ulang tidak menambah pengeluaran.
- GIVEN jasa peningkatan rumah dengan bayaran p dan potongan f WHEN Builder menyelesaikan jasa THEN pemilik menanggung p beserta `BIAYA_RUMAH`, Builder menerima p − f dan total uang turun hanya sebesar biaya rumah ditambah f.
- GIVEN pekerjaan tanpa upah atau biaya uang WHEN bahan terakhir habis atau alat rusak total THEN saldo tidak berkurang karena kejadian itu. Uji terpisah dari perbaikan dan pembelian pengganti.

### FR-022 · Batas pengaruh tampilan profil

Sistem harus membatasi manfaat kosmetik, poin koleksi, pajangan dan perabot pada tampilan.

- Sumber: GAME-060, GAME-061
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-061
- GIVEN kosmetik yang dibeli di Toko WHEN pemilik menghias profil THEN kosmetik tampak pada profil tanpa pembayaran pembelian kedua.
- GIVEN dua keadaan setara yang hanya berbeda pada satu unsur tampilan atau poin koleksi WHEN pemain menyelesaikan pekerjaan yang sama dengan hasil undian sama THEN barang hasil, EXP, energi dan jeda sama. Uji tiap unsur terpisah.
- GIVEN pasangan keadaan yang sama WHEN pemain memeriksa harga, tingkat rumah dan kelayakan lawan di batas pencocokan THEN harga, tingkat dan himpunan lawan yang memenuhi syarat identik.

### FR-023 · Kepemilikan dan perebutan unit

Sistem harus membatasi pemakaian dan penyerahan pada jumlah yang masih tersedia bagi pemilik.

- Sumber: GAME-081, GAME-088, GAME-091, GAME-093, GAME-134, GAME-523, GAME-558
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-558
- GIVEN stok bebas n unit dan stok lain disisihkan WHEN pemilik meminta nol, jumlah negatif, pecahan atau n + 1 unit THEN tiap permintaan gagal tanpa perubahan stok, pembayaran atau hasil. Penyerahan tepat n unit sah bila syarat lain terpenuhi.
- GIVEN barang milik pemain lain atau milik sendiri yang sudah disisihkan untuk penawaran atau terkunci dalam permintaan perbaikan WHEN pemain mencoba memakai atau menyerahkannya lagi THEN tidak ada konsumsi, pemindahan atau pembayaran. Uji tiap status.
- GIVEN penjualan pasar atau langsung selesai WHEN pemilik lama mencoba memakai unit dan pembeli memeriksa stok THEN unit hanya tersedia pada pembeli. Uji pula pemilik lama mencoba menjual saat pembeli memakai unit itu. Hanya pemakaian sah yang menghasilkan efek.
- GIVEN satu unit bebas terakhir dengan penjualan langsung dan konsumsi yang masing-masing sah WHEN kedua aksi bersaing THEN jika konsumsi menang, hanya efek pemakaian terjadi tanpa pembayaran. Jika penjualan menang, pembeli menerima satu unit dan pemakaian gagal tanpa efek. Uji kedua urutan.

### FR-024 · Pemecahan, penyatuan dan asal tumpukan

Sistem harus menjaga jumlah, atribut dan riwayat klaim saat stok berubah bentuk. Periksa pembuat tercatat tanpa menyimpulkan independensi akun (OQ-030).

- Sumber: GAME-082, GAME-083, GAME-084, GAME-092, GAME-094, GAME-095, GAME-097, GAME-128, GAME-131, GAME-136, GAME-155, GAME-291
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-097, GAME-155, GAME-291
- GIVEN tumpukan bahan atau barang habis pakai berisi n unit WHEN pemain memisahkan k unit dengan 0 < k < n lewat klik ganda lalu mengulang THEN hanya dua bagian berjumlah k dan n − k terbentuk. Masing-masing mempertahankan semua atribut asal. Pilih n yang cukup untuk dua pemisahan.
- GIVEN kedua bagian yang cocok WHEN pemilik menyatukannya kembali dan mengirim ulang THEN satu tumpukan berjumlah n dengan pembuat yang sama tetap ada tanpa unit baru atau perubahan mutu.
- GIVEN stok berbeda jenis WHEN pemain mencoba menyatukannya THEN setiap jenis tetap terpisah dengan jumlah semula.
- GIVEN unit sejenis WHEN pemain mencoba menyatukan unit berbeda jalur, tahap, tingkat, pembuat, kegunaan atau ikatan THEN perbedaan tetap dapat ditelusuri dan unit tidak menyatu. Uji satu perbedaan yang berlaku per kasus, termasuk setelah penyerahan melalui perantara.
- GIVEN perlengkapan, struktur atau barang tambahan Builder sejenis WHEN pemain menaruh beberapa unit bersama THEN tiap unit tetap terpisah, termasuk bila kondisi dan riwayat perbaikan sama. Ulangi dengan kondisi dan riwayat berbeda bila berlaku.
- GIVEN stok bebas dan stok terikat sejenis WHEN pemain memecah bagian bebas lalu mencoba menyatukannya dengan yang terikat THEN hanya jumlah bebas awal yang bisa diserahkan. Ikatan tiap unit lain tetap. FR-007 menguji bahan kit saat penerimaan.
- GIVEN tumpukan hadiah sistem yang boleh dipisah WHEN penerima memecahnya THEN tidak ada hak klaim baru atau bukti produksi lintas profesi pada kedua bagian.
- GIVEN hadiah yang sah dipindahkan atau dihabiskan WHEN penerima menyerahkan atau mengonsumsi hadiah lalu mengulang klaim THEN hadiah tidak terbit lagi. Uji tiap jalur terpisah.

### FR-025 · Persediaan kosong dan ruang penerimaan

Sistem harus mengizinkan pekerjaan dasar dengan stok kosong. OQ-041 memulai permainan tanpa batas. Kasus yang menyebut batas hanya berlaku bila batas itu diberlakukan.

- Sumber: GAME-085, GAME-086, GAME-087, GAME-089, GAME-206, GAME-241, GAME-248, GAME-281, GAME-349, GAME-530, GAME-568
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-248, GAME-349
- GIVEN persediaan kosong dan energi cukup WHEN tiap profesi menjalankan pekerjaan dasar pada tiap cabang THEN hasil masuk tanpa masukan barang, termasuk Miner tanpa struktur dan profesi pengguna perlengkapan tanpa alat.
- GIVEN kedua batas tidak berlaku WHEN pemasok baru menyerahkan barang dengan pembuat berbeda atau menambah tumpukan yang cocok THEN jumlah tempat atau isi tumpukan sebelumnya tidak menghalangi penerimaan.
- GIVEN `KAPASITAS_STOK` berlaku WHEN pekerjaan menghabiskan bahan dan seluruh hasil tepat memenuhi ruang setelah konsumsi THEN pekerjaan selesai dengan semua hasil. Uji pula penerimaan langsung yang tepat mengisi tempat terakhir.
- GIVEN semua tempat penuh dan `BATAS_TUMPUKAN` berlaku WHEN penerimaan menambah tumpukan cocok tepat sampai batas THEN seluruh tambahan masuk tanpa tempat baru. Jika kelebihan satu unit tidak muat di mana pun, seluruh pertukaran gagal sesuai FR-018.
- GIVEN batas berlaku dengan satu tempat terakhir dan dua penerimaan yang masing-masing memerlukan tempat baru WHEN dua pembelian bersaing THEN hanya satu lunas dengan barang lengkap. Pembelian lain gagal tanpa biaya atau kehilangan barang.
- GIVEN batas berlaku dan hasil Miner tidak muat setelah konsumsi WHEN pemain meminta penambangan THEN sistem menolak sebelum stok, energi atau jeda berubah. Uji juga pekerjaan dasar ketika semua tempat berisi alat praktik atau pajangan permanen. Tidak ada unit terikat yang hilang.
- GIVEN batas berlaku dan tambahan bengkel pada produksi massal tidak muat setelah konsumsi WHEN pemain menjalankan produksi THEN seluruh aksi gagal tanpa perubahan bahan, alat, energi, seri, penghitung atau kesiapan perawatan. Bila seluruh hasil tepat muat, semuanya diterima sekali.

### FR-026 · Konfirmasi dan pengikatan permanen

Sistem harus meminta persetujuan sebelum mengikat unit utuh. FR-003–004 menguji pembayaran praktik. Pada praktik, periksa unit penawaran yang sah, lalu ikat unit yang diterima dalam transaksi yang sama. Pada galeri, mulai dari stok bebas pemilik.

- Sumber: GAME-096, GAME-097, GAME-468, GAME-470, GAME-473, GAME-474, GAME-849
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-096, GAME-097, GAME-468, GAME-470, GAME-473, GAME-474, GAME-849
- GIVEN tempat galeri kosong dan hasil graf profesi lain buatan mitra WHEN pemilik memilih unit tanpa menyetujui akibat permanen THEN unit masih tersedia, tempat tetap kosong dan poin tidak berubah. Uji juga persetujuan oleh akun lain.
- GIVEN tempat galeri kosong dan unit sah dari pembelian biasa WHEN pemilik mengonfirmasi barang dan ikatan THEN unit itu mengisi satu tempat dan menambah `POIN_ILUSTRASI` sesuai tahap sekali. Stok tersedia turun satu tanpa konsumsi unit. Uji bahan serta alat.
- GIVEN praktik dengan alat atau pengisian galeri WHEN pemilik belum menyetujui unit, harga bila ada atau akibat akhir, atau unit berubah sesudah persetujuan THEN penetapan gagal tanpa transaksi, ikatan, konsumsi, biaya kegiatan, EXP atau poin. Uji tiap syarat sendiri.
- GIVEN unit untuk galeri berasal dari profesi pemilik, sudah disisihkan, terkunci, terikat atau tidak dapat dipakai WHEN pemilik mencoba mengonfirmasi THEN galeri dan unit tetap semula.
- GIVEN unit buatan sendiri, tanpa pembuat, tanpa tahap atau hasil gabungan yang memuat satu asal terlarang WHEN pemain memilihnya untuk galeri atau praktik THEN penetapan gagal tanpa pembayaran, konsumsi, ikatan atau hadiah. Untuk praktik gunakan penawaran satuan yang boleh dipasang.
- GIVEN pemain berprofesi aktif sesudah quest pemula dan satu alat graf sah dari profesi lain dalam penawaran satuan WHEN ia mengonfirmasi praktik di Discord tanpa pernah gagal produksi THEN alat masuk ke ruang belajar sesuai FR-004. Jika quest pemula belum selesai, praktik gagal tanpa efek.
- GIVEN alat praktik atau pajangan sudah terikat WHEN pemilik berpindah profesi, berganti server lalu melewati pergantian musim THEN unit tetap utuh di tempatnya dengan asal, kondisi, seri bila ada dan pemakaian kapasitas semula. Stok bebas tidak bertambah.
- GIVEN unit terikat tersebut WHEN pemilik mencoba memakai, memindahkan, menjual, memperbaiki, menggabungkan, menghancurkan atau memajangnya lagi THEN tiap upaya gagal tanpa perubahan unit, uang, hak atau poin.
- GIVEN dua unit sah untuk satu tempat kosong atau satu unit untuk dua tempat kosong WHEN pemilik mengonfirmasi serentak lintas server lalu mengulang THEN tepat satu pasangan unit dan tempat terikat dengan satu pemberian poin. Unit atau tempat yang tidak terpilih tetap tersedia.

### FR-027 · Pemeriksaan pembuat tiap masukan lanjutan

Sistem harus memeriksa setiap unit wajib meski persediaan juga memuat pasokan sah sejenis. OQ-030 masih terbuka untuk hubungan antar-akun.

- Sumber: GAME-090, GAME-127, GAME-135, GAME-208, GAME-211, GAME-221, GAME-290, GAME-342
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-127, GAME-290
- GIVEN pasokan dari beberapa pembuat termasuk pelaksana WHEN pemain memilih hanya unit mitra yang sesuai untuk pekerjaan lanjutan THEN pekerjaan berhasil. Keberadaan unit sendiri yang tidak dipilih tidak menggagalkan pekerjaan.
- GIVEN pilihan yang sama WHEN pemain mengganti satu unit dengan buatan sendiri atau unit tanpa bukti pembuat atau tahap THEN seluruh pekerjaan gagal tanpa konsumsi, keausan, energi, jeda, hasil atau EXP. Uji setiap posisi dalam pilihan.
- GIVEN logam sah dari mitra dan struktur bengkel buatan pelaksana saat dahulu menjadi Builder WHEN ia menjual struktur melalui perantara, membelinya kembali lalu mencoba Tempa presisi lanjutan THEN asal struktur tetap miliknya dan pekerjaan ditolak tanpa efek.
- GIVEN gabungan buatan mitra dengan tahap, tingkat dan mutu yang cukup tetapi satu pembuat asal adalah pelaksana WHEN pelaksana memilihnya untuk produksi lanjutan THEN sistem menolak tanpa efek. Jika semua asal dari mitra dan syarat lain sama, produksi berhasil.

### FR-028 · Asal hasil dan kelayakan resep

Sistem harus membedakan pelaksana dari pemasok serta memeriksa cabang, tahap, tingkat dan mutu setiap masukan. FR-027 menguji identitas pembuat.

- Sumber: GAME-121, GAME-122, GAME-123, GAME-124, GAME-126, GAME-127, GAME-129, GAME-139, GAME-208, GAME-228, GAME-288, GAME-332, GAME-340, GAME-461, GAME-531
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-127, GAME-288
- GIVEN masukan buatan mitra WHEN pemain menuntaskan tiap cabang graf lalu menjual dan menjual kembali hasilnya THEN setiap hasil menyimpan pelaksana sebagai pembuat, kategori, sub-profesi asal, tahap pekerjaan dan tingkat 1–3 bila lanjutan. Pergantian pemilik mempertahankan semuanya.
- GIVEN masukan dasar atau lanjutan yang cocok WHEN pemain membuat hasil lintas profesi THEN hasil tetap bertahap lintas profesi. Uji kedua asal dan pastikan pembuat masukan tidak menjadi pembuat hasil.
- GIVEN semua syarat lain lengkap WHEN pemain mengganti satu masukan dengan hasil sekategori untuk konsumen lain THEN resep gagal tanpa konsumsi, keausan, energi, jeda, EXP, hasil atau seri. Uji tiap pasangan cabang dari GAME-322–331.
- GIVEN pekerjaan lanjutan tingkat 1 dengan pasokan lintas profesi sah WHEN pemain mengganti satu unit dengan hasil dasar, barang tanpa tahap atau hadiah langka tanpa pembuat THEN tiap penggantian menggagalkan resep tanpa efek. Tanpa penggantian, resep berhasil.
- GIVEN pekerjaan lanjutan tingkat 2 atau 3 WHEN setiap masukan berada tepat satu tingkat di bawah hasil THEN resep berhasil. Satu unit lebih rendah atau lebih tinggi menggagalkan seluruh resep tanpa efek.
- GIVEN alat wajib dari cabang dan tahap yang benar WHEN mutu tepat `MUTU_ALAT_LANJUTAN` atau satu tingkat di bawahnya bila tersedia THEN pekerjaan lanjutan menerima yang pertama dan menolak yang kedua tanpa efek. Produksi lintas profesi menerima keduanya.

### FR-029 · Pembuatan, penjualan dan aktivasi spesialti

Sistem harus mengizinkan semua profesi membeli dan memakai setiap spesialti tanpa menggantikan masukan graf.

- Sumber: GAME-125, GAME-132, GAME-133, GAME-137, GAME-140, GAME-155, GAME-334, GAME-401, GAME-402, GAME-403, GAME-404, GAME-405, GAME-406, GAME-407, GAME-408, GAME-409, GAME-414
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-155, GAME-334, GAME-401, GAME-402, GAME-403, GAME-404, GAME-405, GAME-407, GAME-408, GAME-414
- GIVEN tiap profesi dengan kedua jalur pemasok pada resep lintas profesinya WHEN pemain membuat spesialti THEN hanya spesialti profesi itu yang dihasilkan. Hilangkan satu jalur bergantian dan pastikan tidak ada hasil atau konsumsi.
- GIVEN satu spesialti belum dipakai dari masing-masing profesi WHEN pemain dari tiap profesi membelinya dan mengaktifkannya secara terpisah THEN tiap pasangan pembuat dan pemakai sah. Satu unit habis dan satu efek berlaku selama `DURASI_EFEK` sejak aktivasi.
- GIVEN aksi yang sama dengan dan tanpa spesialti, tanpa bonus lain WHEN pemain menjalankan tiap kasus dalam tabel THEN hanya manfaat pada baris terkait yang berlaku. Pilih besaran dasar yang melebihi pengurang. Tepat saat durasi berakhir, manfaat tidak berlaku.

| Produk aktif | Aksi pembanding | Selisih terhadap aksi tanpa produk |
|---|---|---|
| Alchemy | Produksi bahan graf | Tambahan `BONUS_HASIL` unit |
| Miner | Dua produksi selama efek yang sama | Jeda lebih pendek sebesar `POTONGAN_JEDA` |
| Blacksmith | Pemakaian alat dengan daya tahan cukup | Keausan berkurang sebesar `PENGURANGAN_AUS` |
| Jewelcraft | Produksi yang memberi EXP profesi di bawah gerbang | Tambahan `BONUS_EXP` profesi |
| Builder | Perbaikan mandiri | Biaya berkurang sebesar `POTONGAN_PERBAIKAN` |

- GIVEN dua unit produk sejenis WHEN permintaan aktivasi yang berhasil dikirim ulang setelah efek berakhir THEN unit kedua tetap tersedia dan tidak ada efek baru.
- GIVEN masukan wajib kurang WHEN pemain memakai spesialti sebagai pengganti atau meminta produksi saat efek aktif THEN pekerjaan ditolak tanpa hasil atau pemakaian bahan. Efek aktif tidak memperpanjang durasi.
- GIVEN dua produk tersedia WHEN dua aktivasi bersaing lalu pemenang dikirim ulang THEN hanya produk pemenang habis. Aktivasi lain selama efek berlangsung tidak mengganti atau memperpanjang efek. Uji jenis sama dan berbeda.

### FR-030 · Mutu dan urutan nomor seri

Sistem harus membedakan mutu dari hak atas seri. Kendalikan undian menurut sumber. Lingkup rilis boss masih mengikuti OQ-051.

- Sumber: GAME-141, GAME-142, GAME-143, GAME-144, GAME-283, GAME-284, GAME-293, GAME-296, GAME-554, GAME-693, GAME-762, GAME-931, GAME-971
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-554, GAME-693
- GIVEN pembuatan baru di luar penggabungan WHEN pemain menghasilkan perlengkapan, struktur atau Mahakarya THEN setiap unit mendapat satu mutu menurut `PELUANG_MUTU` dan seri berikut dalam jenisnya. Bahan mentah, olahan dan barang habis pakai tidak mendapat mutu atau seri.
- GIVEN dua jenis belum pernah dibuat WHEN pemain membuat beberapa unit bergantian THEN seri masing-masing jenis mulai dari 1 dan naik menurut urutan pembuatan tanpa saling mengambil nomor.
- GIVEN dua pembuatan sejenis yang masing-masing berhak atas seri WHEN keduanya selesai serentak lalu satu permintaan dikirim ulang THEN setiap unit memiliki seri berbeda yang berurutan. Pengulangan tidak menerbitkan hasil atau seri baru.
- GIVEN seri pertama rusak total WHEN pemain lain membuat jenis yang sama THEN nomor lama tidak dipakai lagi dan nama pembuat semula tetap tercatat pada seri 1.
- GIVEN produksi lanjutan, quest, event, kemenangan boss atau permintaan Onee-sama dengan hadiah alat bermutu tinggi WHEN pemain menyelesaikan tiap jalur dengan hasil undian yang memenuhi syarat bila berlaku THEN pemain menerima barang bermutu tinggi dari setiap jalur. Barang tanpa pembuat pemain tidak memperoleh seri.
- GIVEN produksi dasar atau lintas profesi dengan dan tanpa bonus mutu WHEN hasil undian mencapai batas atas yang diizinkan THEN mutu tertinggi yang dapat keluar adalah `MUTU_ALAT_LANJUTAN`. Uji terpisah bahwa produksi lanjutan dapat melampauinya bila ada tingkat lebih tinggi.

### FR-031 · Penggabungan barang bermutu

Sistem harus menaikkan mutu sekali tanpa menghapus asal atau memulihkan kondisi. FR-024 membahas penyatuan tumpukan.

- Sumber: GAME-142, GAME-146, GAME-156, GAME-285, GAME-286, GAME-289, GAME-290, GAME-294, GAME-295, GAME-975
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-146, GAME-286, GAME-290, GAME-295, GAME-975
- GIVEN `JUMLAH_GABUNG` alat sejenis, sejalur dan semutu di bawah mutu tertinggi, seluruhnya buatan pemain WHEN penggabungan berhasil THEN semua masukan keluar dan tepat satu unit bermutu satu tingkat lebih tinggi terbit tanpa undian. Penggabung menjadi pembuat dengan seri baru dan seluruh asal tetap tercatat.
- GIVEN alat dengan kondisi, sisa jatah dan tahap berbeda yang sah digabung WHEN pemain menggabungkannya THEN hasil mewarisi nilai terendah masing-masing untuk daya tahan, kedua jatah dan tahap. Jika semua lanjutan, tingkat terendah berlaku.
- GIVEN satu asal tanpa pembuat pemain yang boleh digabung WHEN pemain menggabungkan unit itu lalu memakai hasilnya dalam penggabungan sah berikutnya THEN kedua hasil tidak bertahap dan tidak bernomor seri. Keterangan asal tanpa pembuat tetap ada.
- GIVEN Mahakarya sejenis dan semutu milik pembuat yang sama WHEN pembuat menggabungkannya THEN seri pengganti memuat semua nama pemasok asal. Masukan dari pembuat berbeda tidak diterima.
- GIVEN jumlah kurang, jenis, cabang atau mutu berbeda, mutu maksimum, unit rusak total atau barang langka berefek WHEN pemain meminta penggabungan dengan satu pelanggaran per kasus THEN tidak ada masukan terpakai, hasil atau seri baru.
- GIVEN dua penggabungan atau penggabungan dan penjualan memerlukan unit yang sama WHEN permintaan bersaing lalu diulang THEN hanya pemenang menggunakan unit. Jika penjualan menang tidak ada hasil gabungan. Jika penggabungan menang tidak ada pembayaran atau penyerahan unit asal.

### FR-032 · Perdagangan dan ikatan hadiah

Sistem harus memeriksa asal dan ikatan sebelum mengizinkan perpindahan. Lingkup rilis boss menunggu OQ-051.

- Sumber: GAME-130, GAME-138, GAME-145, GAME-147, GAME-150, GAME-151, GAME-152, GAME-155, GAME-541, GAME-569, GAME-575, GAME-578, GAME-698, GAME-703, GAME-773, GAME-774, GAME-944
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-145, GAME-147, GAME-152, GAME-155, GAME-578, GAME-698, GAME-703, GAME-773, GAME-774, GAME-944
- GIVEN hasil graf tersedia dan layak pakai, barang tambahan Builder belum aktif atau hadiah sistem bebas yang boleh dijual biasa WHEN pemilik menjual melalui pasar atau langsung THEN pembeli menerima unit dan penjual kehilangan ketersediaannya. Uji setiap kelompok dan jalur secara terpisah.
- GIVEN barang habis pakai telah dikonsumsi WHEN pemilik mencoba memakai atau menjual unit itu THEN tidak ada perubahan stok, hasil atau saldo. FR-036 menguji kerusakan total.
- GIVEN quest mingguan, event atau kemenangan boss dengan undian `PELUANG_LANGKA` berhasil WHEN pemain menerima barang langka berefek THEN tiap sumber memberi jenis bermutu tinggi khasnya sendiri. Jenis itu tidak muncul di dua sumber lainnya atau hasil produksi profesi. Sebelum pemasangan, barang menunjukkan ikatan event atau hak lelang quest dan boss.
- GIVEN barang langka berefek dari quest atau boss WHEN dua pemilik berturut-turut menjualnya lewat lelang THEN setiap penjualan sah memindahkan unit sekali. Penawaran biasa, pertukaran langsung dan hadiah ditolak tanpa perpindahan.
- GIVEN barang langka event, alat sederhana hari pertama atau bahan langka terikat WHEN pemain mencoba menjual, melelang, menghadiahkan atau memindahkannya THEN setiap jalur ditolak tanpa penyerahan. Alat sederhana juga tidak dapat digabung.
- GIVEN bahan langka dari quest, event atau boss WHEN penerima membuat Mahakarya dengan jumlah wajib THEN bahan terpakai sekali sesuai kebutuhan. Sebelum konsumsi tiap unit mencatat sumber hadiah tanpa mutu, seri atau pembuat pemain.

### FR-033 · Pemasangan dan efek barang langka

Sistem harus membatasi manfaat pada satu barang terpasang yang masih layak. FR-008 menguji tambahan EXP event dan pengecualian resep Builder. Pembagian rilis boss mengikuti OQ-051.

- Sumber: GAME-147, GAME-148, GAME-149, GAME-153, GAME-154, GAME-467, GAME-849, GAME-934, GAME-970
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-147, GAME-148, GAME-149, GAME-153, GAME-467, GAME-849, GAME-934, GAME-970
- GIVEN dua barang langka berefek tersedia WHEN pemain mencoba memasang keduanya termasuk serentak THEN paling banyak satu terpasang dan hanya efeknya yang berlaku. Alat graf biasa tanpa barang langka tidak memberi efek khas itu.
- GIVEN barang langka terpasang tetapi alat graf wajib tidak ada WHEN pemain meminta produksi yang memerlukan alat itu THEN produksi gagal tanpa hasil, energi, jeda atau keausan.
- GIVEN barang quest terpasang pada produksi biasa WHEN undian `PELUANG_HEMAT` berhasil atau gagal THEN bahan tetap utuh jika berhasil dan terpakai sesuai resep bila gagal. Tanpa barang terpasang tidak ada penghematan. Uji tanpa efek lain.
- GIVEN barang quest terpasang WHEN pemain menjalankan ujian, pertarungan boss atau pembuatan Mahakarya THEN seluruh bahan wajib terpakai tanpa penghematan. Uji kemenangan dan kekalahan pada boss.
- GIVEN produksi lanjutan yang dapat menghasilkan mutu tinggi WHEN pemain memasang barang boss THEN peluang mutu tinggi naik sebesar `BONUS_MUTU` dibandingkan tanpa barang. Uji hasil undian di kedua sisi batas dengan peluang akhir di bawah maksimum.
- GIVEN barang terpasang dengan sisa daya tahan positif WHEN satu pekerjaan biasa berhasil lalu dikirim ulang THEN barang aus tepat satu pemakaian. Uji juga `work` dan masing-masing asal. Praktik serta sketsa tidak mengauskan atau mengaktifkannya.
- GIVEN produksi massal sah dan barang langka habis daya tahannya sebelum pelaksanaan terakhir WHEN produksi selesai THEN tiap pelaksanaan sampai pemakaian terakhir menerapkan satu keausan dan efek menurut asal. Sisanya tetap selesai tanpa efek barang. Bandingkan undian hemat, mutu atau bonus EXP dengan produksi tunggal berurutan.
- GIVEN barang langka dari quest, boss atau event terpasang secara bergantian WHEN pemain membuat Mahakarya dengan pasokan dan hasil undian yang sama seperti tanpa barang terpasang THEN pemakaian bahan, mutu dan EXP sama dengan pembanding. Daya tahan barang terpasang tetap. Alat masukan tetap aus menurut FR-140.

### FR-034 · Kegunaan barang tambahan Builder

Sistem harus menghabiskan satu unit per manfaat yang sah. FR-007 menguji kit cerita dan FR-008 menguji produksi keempat barang.

- Sumber: GAME-127, GAME-133, GAME-155, GAME-157, GAME-158, GAME-345, GAME-347, GAME-659
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-127, GAME-155, GAME-157, GAME-158, GAME-345, GAME-347, GAME-659
- GIVEN kit, peningkatan bengkel, paket perawatan atau perabot WHEN pemain memilihnya sebagai masukan graf, struktur, alat, spesialti, bahan langka atau bukti ujian THEN setiap substitusi gagal tanpa pemakaian atau kemajuan, termasuk kit untuk menggantikan Tempa atau barang habis pakai Alchemy.
- GIVEN pemain dari tiap profesi di bawah `BATAS_BENGKEL` WHEN ia memasang satu peningkatan tanpa syarat rumah THEN tingkat bengkel pribadi naik satu. Pada batas, pemasangan lain gagal tanpa konsumsi.
- GIVEN bengkel maksimal dengan penghitung kelompok tepat `AMBANG_RAWAT` dan belum siap WHEN pemilik mengaktifkan paket THEN satu kesiapan tercatat untuk kelompok itu. Sebelum ambang atau selama masih siap, aktivasi gagal tanpa konsumsi.
- GIVEN rumah dengan satu tempat perabot tersisa WHEN pemilik memasang perabot THEN satu pajangan permanen muncul di rumah pada profil. Pemasangan di atas `BATAS_PERABOT` gagal tanpa konsumsi.
- GIVEN masing-masing aktivasi sah di atas dengan stok cadangan WHEN permintaan yang sama tiba serentak lalu diulang THEN hanya satu unit habis dan satu manfaat tercatat pada akun pemakai. Unit tidak terbit kembali dan kedua jatah perbaikan alat tetap. Uji pula jatah itu pada konsumsi kit FR-007. Unit cadangan yang belum diaktifkan tetap dapat dijual.

### FR-035 · Alat wajib dan tempat kerja permanen

Sistem harus memeriksa jalur alat pada produksi yang memerlukannya. FR-025 menguji pekerjaan dasar tanpa masukan.

- Sumber: GAME-161, GAME-162, GAME-171, GAME-183, GAME-243, GAME-245, GAME-247, GAME-282, GAME-345, GAME-652
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-345

Uji kedua cabang tiap profesi pada tahap lintas profesi dan lanjutan dengan bahan yang sesuai. Gunakan penyangga Konstruksi tambang untuk Miner, tungku Konstruksi bengkel untuk Blacksmith, Tempa presisi untuk Jewelcraft dan Tempa industri untuk Alchemy.

- GIVEN alat yang sesuai tersedia WHEN pemain menyelesaikan produksi THEN bahan wajib terpakai dan hanya alat yang dipilih aus. Uji Miner tanpa rumah.
- GIVEN alat diganti dengan cabang lain dari kategori yang sama WHEN pemain meminta produksi THEN sistem menolak tanpa konsumsi, keausan atau hasil. Rumah dan peningkatan bengkel pribadi juga tidak menggantikan struktur.
- GIVEN penyangga atau tungku mencapai kerusakan total WHEN pemilik memeriksa tempat kerja lalu mencoba produksi lagi THEN tambang atau bengkel permanen tetap ada. Tanpa struktur pengganti, produksi yang memerlukannya gagal tanpa biaya. Pengganti sejalur yang sah memulihkan produksi.
- GIVEN perlengkapan Tempa rusak total WHEN pemilik mencoba produksi dengan pengganti dari cabang yang salah lalu dari cabang semula THEN hanya pengganti sejalur yang sah memungkinkan produksi berikutnya.

### FR-036 · Keausan, pemakaian terakhir dan kerusakan total

Sistem harus membedakan daya tahan habis yang masih dapat dipulihkan dari kerusakan total. Uji perlengkapan dan struktur tanpa pengubah keausan.

- Sumber: GAME-130, GAME-163, GAME-166, GAME-168, GAME-169, GAME-170, GAME-171, GAME-173, GAME-181, GAME-182, GAME-246, GAME-465
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-182, GAME-465
- GIVEN alat baru dari pekerjaan biasa WHEN pemilik menyimpannya tanpa pemakaian THEN daya tahan tetap `DAYA_TAHAN_MAKSIMUM` dan jatah perbaikan tetap utuh.
- GIVEN alat sejenis dengan daya tahan cukup WHEN pekerjaan yang sama memakai tiap mutu secara terpisah THEN daya tahan berkurang sebesar `AUS_PER_PAKAI` mutu itu. Setiap kenaikan mutu menurunkan keausan. Uji pula alat hasil dasar dalam produksi lintas profesi.
- GIVEN sisa positif tepat sebesar keausan atau kurang darinya WHEN pekerjaan selesai lalu dikirim ulang THEN hasil diterima sekali dan daya tahan menjadi nol. Jika salah satu jatah perbaikan masih ada, unit tetap milik pemain tetapi pekerjaan berikutnya dengan unit itu ditolak tanpa biaya hingga diperbaiki.
- GIVEN dua pekerjaan sah sendiri yang memerlukan satu pemakaian terakhir WHEN keduanya tiba serentak dengan energi dan bahan untuk keduanya THEN hanya satu menghasilkan barang dan memakai masukan. Pekerjaan lain gagal tanpa efek. Ulangi dengan jeda uji nol untuk mengisolasi daya tahan.
- GIVEN produksi massal dengan alat wajib WHEN daya tahan masih positif saat pelaksanaan terakhir mulai THEN semua pelaksanaan menghasilkan barang dengan keausan per pelaksanaan hingga minimum nol. Jika daya tahan sudah nol sebelum pelaksanaan terakhir, seluruh aksi ditolak tanpa konsumsi atau hasil.
- GIVEN daya tahan positif dan kedua jatah telah habis WHEN pemilik memakai alat sampai nol THEN unit keluar permanen dari stok tersedia tepat saat habis. Uji juga pemilik di level maksimum.
- GIVEN unit rusak total WHEN pemain meminta perbaikan mandiri, perbaikan profesi, penjualan atau pemakaian ulang THEN setiap permintaan gagal tanpa biaya, hasil, perpindahan atau pemulihan unit.

### FR-037 · Perbaikan mandiri

Sistem harus membatasi perbaikan mandiri per barang dan siklus. FR-021 menguji uang yang keluar dan FR-029 menguji diskon Builder.

- Sumber: GAME-172, GAME-177, GAME-178, GAME-180, GAME-337, GAME-380
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-178, GAME-337, GAME-380
- GIVEN alat berdaya tahan nol dengan sisa jatah mandiri dan saldo cukup WHEN pemilik dari tiap profesi aktif memperbaikinya sendiri THEN daya tahan positif kembali, satu jatah mandiri terpakai dan saldo turun sebesar biaya berlaku. Bahan resep profesi, jatah profesi, energi dan akhir jeda kerja tetap.
- GIVEN dua alat setara berdaya tahan nol WHEN satu diperbaiki mandiri dan satu oleh profesi THEN daya tahan hasil mandiri positif dan kurang dari `DAYA_TAHAN_MAKSIMUM`. Hanya hasil perbaikan profesi FR-038 yang penuh (OQ-080).
- GIVEN jatah mandiri terakhir telah dipakai dan alat kembali habis dengan jatah profesi tersisa WHEN pemilik mencoba lagi THEN permintaan gagal tanpa perubahan uang, bahan, jatah atau daya tahan. Uji terpisah saldo kurang saat jatah masih ada.
- GIVEN jatah mandiri tersedia WHEN satu permintaan perbaikan tiba serentak lalu diulang THEN satu biaya dan satu kesempatan terpakai tanpa salinan alat atau hadiah pembuatan baru. Uji pula dua permintaan berbeda yang memperebutkan kesempatan terakhir.

### FR-038 · Perbaikan oleh profesi dan perpindahan alat

Sistem harus memeriksa profesi aktif, bahan dan jatah alat. Periksa identitas pembuat tercatat, sementara independensi akun masih menunggu OQ-030.

- Sumber: GAME-123, GAME-149, GAME-164, GAME-165, GAME-167, GAME-172, GAME-174, GAME-175, GAME-176, GAME-179, GAME-292, GAME-335, GAME-379, GAME-548, GAME-558
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-149, GAME-179, GAME-292, GAME-335, GAME-379, GAME-548, GAME-558

Gunakan alat berdaya tahan nol dengan kesempatan profesi tersisa. Uji juga barang langka berefek sesuai kategorinya. Untuk jasa gunakan bayaran dan potongan menurut FR-020.

- GIVEN satu perlengkapan Tempa presisi atau industri WHEN Blacksmith aktif selain pembuat menyelesaikan jasa yang disetujui THEN pekerja memakai bahan Tambang logam dan energinya sendiri serta memulai jeda kerja. Pemilik menerima perbaikan pada unit yang sama.
- GIVEN satu penyangga atau tungku WHEN Builder aktif selain pembuat menyelesaikan jasa THEN pekerja memakai Pemotongan kristal dan Peracikan pengikat serta energinya sendiri dan memulai jeda kerja. Struktur tetap milik peminta.
- GIVEN barang pemain lain WHEN pekerja mencoba memperbaikinya tanpa permintaan jasa, dengan profesi salah, kekurangan salah satu bahan atau energi kurang THEN tiap percobaan gagal tanpa pembayaran, konsumsi, jeda baru atau perubahan alat. Uji setiap sebab tersendiri.
- GIVEN alat memenuhi syarat WHEN perbaikan profesi selesai THEN daya tahan kembali ke `DAYA_TAHAN_MAKSIMUM`, sisa kesempatan profesi turun satu dan jatah mandiri kembali ke `BATAS_PERBAIKAN_MANDIRI`. Pembuat, tahap, mutu dan seri tetap tanpa undian atau hadiah produksi.
- GIVEN pemilik berprofesi aktif sesuai kategori dengan bahan dan energi cukup WHEN ia menjalankan perbaikan profesi atas barang sendiri THEN resep profesi memakai bahan yang sesuai dan satu kesempatan profesi. Tidak ada pembayaran jasa ke pemain lain.
- GIVEN satu jasa dengan bahan dan energi cukup WHEN dua pekerja sah bersaing atau permintaan yang sama dikirim ulang THEN hanya satu perbaikan, satu pembayaran dan satu pemakaian kesempatan terjadi. Hanya pelaksana yang berhasil menanggung biaya kerja.
- GIVEN kesempatan profesi terakhir sudah dipakai dan alat habis kembali dengan jatah mandiri tersisa WHEN pemilik mencoba perbaikan profesi THEN sistem menolak tanpa biaya atau perubahan. Perbaikan mandiri masih dapat dilakukan. Jumlah perbaikan profesi tidak melampaui `BATAS_PERBAIKAN`.
- GIVEN alat yang boleh dijual dengan daya tahan dan kedua jatah berkurang WHEN pemilik menjualnya lalu membelinya kembali melalui perantara THEN setiap perpindahan mempertahankan kondisi, sisa kedua jatah, tahap dan pembuat tanpa salinan.

### FR-039 · Alat sukarela untuk latihan dan pameran

Sistem harus menilai alat berdasarkan profesi aktif saat pemakaian disahkan. Kegagalan syarat alat hanya menggugurkan bonus alat pada aksi asal yang sah.

- Sumber: GAME-096, GAME-163, GAME-181, GAME-184, GAME-185, GAME-239, GAME-450, GAME-474, GAME-776, GAME-849
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-096, GAME-184, GAME-185, GAME-239, GAME-474, GAME-776, GAME-849

Gunakan satu alat graf lanjutan tingkat 3 buatan mitra yang masih dapat dipakai. Ikuti pasangan FR-035 untuk empat profesi pertama. Builder dapat memilih Tempa presisi atau industri. Uji kedua kegiatan untuk tiap pilihan.

- GIVEN profesi belum Legendary WHEN `work` dengan latihan berhasil THEN tambahan `EXP_SUMBER` latihan masuk sekali ke profesi aktif dan alat aus satu pemakaian sesuai mutu. Ulangi dengan mutu setingkat lebih tinggi dan daya tahan cukup untuk memeriksa keausan yang lebih kecil. Di gerbang yang belum lulus, tambahan masuk ke EXP tertahan.
- GIVEN kesempatan pameran aktif dengan bahan tingkat 3 yang sah sesuai permintaan WHEN pemain menyerahkan bahan bersama alat THEN bahan habis sekali dan pemain memperoleh `POIN_BAHAN` serta `POIN_ALAT`. Alat aus satu pemakaian.
- GIVEN aksi asal sah WHEN alat salah cabang, di bawah tingkat 3, habis, terikat, tanpa pembuat atau tahap, buatan sendiri atau gabungan dengan satu asal terlarang THEN tiap kasus memberi hasil seperti tanpa alat, tanpa bonus alat atau keausan. Uji juga pergantian profesi sebelum pengesahan, dari cabang yang cocok ke yang tidak cocok dan sebaliknya. Hanya kecocokan saat pengesahan yang memberi bonus.
- GIVEN bahan pameran salah cabang tetapi alat sah WHEN pemain mencoba menyerahkan keduanya THEN tidak ada konsumsi, keausan atau poin dan permintaan tetap pada cabang semula.
- GIVEN aksi dengan alat yang sah WHEN permintaan sama tiba serentak lalu dikirim ulang THEN satu bonus dan satu keausan terjadi.
- GIVEN dua kesempatan pameran dengan bahan sah masing-masing dan satu alat dengan sisa satu pemakaian WHEN dua penyerahan bersaing THEN keduanya memberi poin bahan dan hanya satu memberi poin alat.
- GIVEN alat tersedia untuk galeri atau pembelian praktik WHEN pemilik mengonfirmasi penyimpanan menurut FR-026 THEN pengikatan tidak memicu keausan, EXP latihan atau poin alat pameran.

### FR-040 · Perpindahan antarprofesi

Sistem harus memeriksa jeda sejak pengaktifan terakhir dan saldo sebelum mengganti profesi. FR-012 menguji pemulihan progres dan FR-021 menguji tujuan biaya.

- Sumber: GAME-204, GAME-212, GAME-219, GAME-220, GAME-226, GAME-227
- Prioritas usulan: Must
- Rilis: MVP
- Memuat USULAN: GAME-227
- GIVEN saldo cukup sejak pemilihan pertama atau perpindahan terakhir WHEN pemain meminta pindah sesaat sebelum `JEDA_PINDAH` berakhir THEN profesi, saldo dan akhir jeda tetap.
- GIVEN saldo tepat `BIAYA_PINDAH` WHEN pemain pindah tepat pada batas waktu THEN profesi tujuan aktif, saldo nol dan jeda berikutnya dihitung dari pengaktifan itu.
- GIVEN jeda sudah lewat dan saldo kurang WHEN pemain mencoba pindah THEN profesi dan saldo tetap. Setelah kekurangan dipenuhi, pemain dapat langsung pindah.
- GIVEN saldo cukup untuk dua perpindahan dan jeda berakhir WHEN dua tujuan berbeda bersaing lintas server THEN satu tujuan aktif dengan satu biaya dan satu jeda baru. Kirim ulang permintaan pemenang setelah jeda berakhir dan periksa bahwa ketiganya tetap.
- GIVEN pekerjaan khusus profesi asal bersaing dengan perpindahan sah WHEN pekerjaan selesai lebih dahulu THEN hasil dan EXP masuk sekali untuk pekerjaan asal dan progresnya tersimpan setelah pindah.
- GIVEN persaingan yang sama WHEN perpindahan berlaku lebih dahulu THEN pekerjaan lama gagal tanpa biaya kerja, hasil atau EXP bagi kedua profesi.

### FR-041 · Penilaian profesi sepi dan pemakaian hak awal

Sistem harus menilai populasi sebelum pilihan pertama. FR-011 menguji persaingan pilihan dan besar tambahan. Gunakan parameter usulan `JENDELA_AKTIF`, `AMBANG_SEPI` dan `BONUS_AWAL`.

- Sumber: GAME-205, GAME-218, GAME-222, GAME-229, GAME-230, GAME-842
- Prioritas usulan: Must
- Rilis: MVP
- Memuat USULAN: GAME-842
- GIVEN pemain aktif berbeda yang bekerja dalam profesi pilihan selama jendela berjumlah satu di bawah ambang WHEN satu di antaranya bekerja berulang kali di dua server lalu pemain baru memilih profesi itu THEN pemain baru mendapat hak. Pekerja yang sudah pindah, hanya bekerja di luar jendela atau hanya bekerja dalam profesi lain tidak menambah jumlah.
- GIVEN populasi yang sama WHEN satu pemain berbeda yang masih aktif bekerja di profesi itu di server lain sebelum pilihan THEN jumlah tepat di ambang menggugurkan hak.
- GIVEN hak sudah ditentukan WHEN populasi melintasi ambang sebelum pekerjaan dasar pertama dalam profesi pilihan THEN tambahan mengikuti hak semula. Uji kedua arah perubahan.
- GIVEN pemain berhak dan berpindah sebelum pekerjaan dasar pertama WHEN ia bekerja di profesi lain THEN bonus belum cair dan hak tetap pada pilihan pertama. Setelah kembali, hanya pekerjaan dasar pertama yang berhasil di profesi asal mencairkan bonus.
- GIVEN pekerjaan dasar pertama dengan hak telah selesai WHEN pemain mengulang klaim sesudah status berubah atau kembali ke profesi pertama dan bekerja lagi THEN tidak ada tambahan awal kedua, termasuk pada EXP tertahan.

### FR-042 · Pergantian cabang saat pasokan terputus

Sistem harus mempertahankan akses ke kedua cabang profesi aktif meski salah satu pemasok berhenti. FR-025 menguji awal tanpa barang dan FR-028 menguji salah cabang.

- Sumber: GAME-202, GAME-206, GAME-207, GAME-210, GAME-213, GAME-338
- Prioritas usulan: Must
- Rilis: MVP
- GIVEN satu jalur kosong dan jalur lain berlebih WHEN pemain meminta produksi lintas profesi di tiap cabang THEN tidak ada pemakaian bahan, keausan, energi, jeda, hasil atau EXP. Hilangkan tiap jalur bergantian.
- GIVEN pasokan masih terputus WHEN pemain melakukan pekerjaan dasar di satu cabang lalu di cabang lain tepat saat jeda kerja usai THEN kedua hasil sesuai cabang masing-masing tanpa biaya atau jeda pindah profesi. Uji kedua urutan.
- GIVEN kedua jalur kembali tersedia hanya dari hasil dasar WHEN pemain mengulangi produksi lintas profesi dengan permintaan baru THEN kedua jalur dipakai sesuai resep dan produksi berhasil.

### FR-043 · EXP pekerjaan dan bukti kemajuan

Sistem harus mengakui pekerjaan pelaksana saat selesai. Uji dengan profesi di bawah gerbang untuk pengukuran EXP dan tepat di gerbang untuk pengujian lisensi.

- Sumber: GAME-214, GAME-215, GAME-216, GAME-225, GAME-443, GAME-452, GAME-457
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-443
- GIVEN hasil belum dibeli atau digunakan siapa pun WHEN pemain menyelesaikan pekerjaan lanjutan lalu mengirim ulang THEN hanya profesi aktif pelaksana menerima EXP pekerjaan itu sekali. Penjualan berikutnya tidak menambah EXP pekerjaan.
- GIVEN EXP telah mencapai gerbang dari pekerjaan dasar, hadiah atau `work` WHEN pemain meminta akses tingkat berikutnya tanpa pekerjaan ujian THEN tingkat lama tetap berlaku meski EXP melampaui ambang. Uji tiap sumber secara terpisah. Untuk hadiah gunakan EXP profesi quest harian atau mingguan.
- GIVEN satu jalur wajib ujian kurang WHEN peserta membeli hasil akhir melalui pasar atau perdagangan langsung lalu mengajukannya sebagai pengganti pekerjaan THEN kelulusan dan akses baru tidak terbit. Barang yang dibeli serta masukan lain tetap utuh.

### FR-044 · Perbandingan pendapatan profesi

Peninjau parameter Phase 7 harus membandingkan pendapatan per energi kelima profesi. Ukurannya ialah selisih pendapatan bersih per energi antara profesi tertinggi dan terendah paling banyak 30% dari pendapatan bersih rata-rata kelima profesi (OQ-082, CR-024). Kriteria ini tidak menyatakan hasil simulasi. Ciri pasar tiap profesi dilaporkan tanpa batas lulus.

- Sumber: GAME-231
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-231
- GIVEN data uji kelima profesi dengan biaya energi terukur WHEN peninjau menyusun perbandingan THEN perhitungan memuat bayaran perbaikan Blacksmith serta seluruh produk tambahan Builder. Nilai per unit dan kebutuhan bahan struktur Builder terlihat terpisah dari produk tambahannya. Untuk menilai ciri tiap profesi, pisahkan waktu sampai laku dan harga unit Miner, harga dan pembelian ulang Blacksmith, laba per barang dan jeda Jewelcraft, serta frekuensi pembelian dan laba per barang Alchemy.
- GIVEN pendapatan bersih per energi kelima profesi dan rata-ratanya tersedia WHEN peninjau menguji batas kesetaraan THEN selisih tepat `TOLERANSI_PENDAPATAN` memenuhi batas dan nilai di atasnya gagal.

### FR-045 · Pemicu cerita dan latihan

Sistem harus membedakan kesempatan cerita dari manfaat latihan. FR-007 menguji hasil cerita `work`, FR-017 menguji upah dan FR-039 menguji alat. Lingkup boss menunggu OQ-051.

- Sumber: GAME-232, GAME-239, GAME-240, GAME-614
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-232, GAME-239, GAME-240, GAME-614
- GIVEN pekerjaan graf biasa atau `work` WHEN aksi berhasil dengan hasil undian `PELUANG_KEJADIAN` yang memicu cerita lalu dikirim ulang THEN satu cerita terbuka. Hasil undian di luar peluang atau aksi yang ditolak tidak membuka cerita.
- GIVEN ujian, boss, Mahakarya, resep tambahan Builder, praktik, sketsa atau pameran WHEN masing-masing selesai THEN tidak ada undian cerita untuk kegiatan itu sendiri.
- GIVEN pemain yang sudah menikah dengan profesi di bawah Legendary dengan sisa jatah EXP pernikahan WHEN ia menyertakan latihan sah pada `work` THEN jumlah undian cerita, tambahan hitungan kerja dan EXP pernikahan sama dengan satu `work` tanpa latihan. Ulangi saat jatah pernikahan habis dan periksa EXP pernikahan tetap.
- GIVEN profesi sudah Legendary dan alat latihan tersedia WHEN pemain meminta latihan bersama `work` THEN tidak ada EXP latihan atau keausan alat sukarela.
- GIVEN kelompok berisi n cerita dan urutan pemain baru dimulai WHEN n cerita dari kelompok itu muncul THEN setiap cerita muncul tepat sekali. Ulangi pada kelompok `work` dan kelompok cabang.
- GIVEN cerita terakhir pada urutan sudah muncul WHEN cerita berikutnya dari kelompok yang sama muncul THEN urutannya diacak lagi dan cerita itu berbeda dari cerita sebelumnya, selama kelompok berisi lebih dari satu cerita. Uji juga kelompok berisi dua cerita. Pada kelompok yang tinggal berisi satu cerita, cerita yang sama boleh muncul lagi (GAME-232).
- GIVEN sebuah aksi memunculkan cerita WHEN aksi itu dikirim ulang THEN cerita yang sama tetap terbuka dan urutan hanya maju satu. Urutan maju saat cerita muncul, termasuk bila cerita kemudian tidak dijawab.
- GIVEN dua pemain memulai kelompok yang sama WHEN sistem mengacak urutannya THEN urutan masing-masing tersimpan terpisah dan kemajuan satu pemain tidak mengubah milik pemain lain.
- GIVEN pemain berada di tengah urutan WHEN ia pindah profesi lalu kembali, atau bot dimulai ulang THEN urutan lama berlanjut dari tempat terakhir.
- GIVEN satu cerita ditarik dan satu cerita baru ditambahkan WHEN urutan yang sedang berjalan dilanjutkan THEN cerita yang ditarik dilewati, sedangkan cerita baru ikut pada pengacakan berikutnya. Bila seluruh cerita dalam kelompok ditarik, aksi selesai tanpa cerita.

### FR-046 · Penyelesaian cerita pekerjaan graf

Sistem harus memisahkan bonus graf dari hasil pekerjaan. Uji tanpa batas kapasitas. FR-007 menguji penahanan bonus kedua jenis cerita menurut CR-007.

- Sumber: GAME-233, GAME-234, GAME-235
- Prioritas usulan: Must
- Rilis: MVP
- Memuat USULAN: GAME-233, GAME-234, GAME-235
- GIVEN pekerjaan graf memicu cerita WHEN pemain melihat kedua pilihan dan petunjuk peluang THEN hasil dan EXP sudah diterima penuh. Menjawab tidak mengurangi keduanya atau memakai energi, kit maupun uang.
- GIVEN cerita terbuka WHEN pelaksana memilih aman sebelum tenggat THEN ia menerima `BONUS_AMAN` berupa bahan mentah, bahan olahan atau barang habis pakai setara hasil dasar tanpa pembuat pemain. Tidak ada uang atau EXP cerita.
- GIVEN cerita serupa WHEN pelaksana memilih risiko dan berhasil THEN jumlah `BONUS_BERISIKO` lebih besar daripada bonus aman dengan batas kategori dan asal yang sama. Jika gagal, tidak ada bonus.
- GIVEN pelaksana memiliki kit WHEN ia memilih risiko pada cerita graf THEN peluang tetap `PELUANG_TANPA_KIT` dan kit tidak dapat digunakan. Uji hasil undian pada kedua sisi batas dengan dan tanpa kit (OQ-083).
- GIVEN bonus aman atau berisiko diperoleh dari hasil graf selain alat WHEN bonus diterima THEN jenis dan cabangnya sama dengan hasil asal pada tingkat dasar. Uji kedua cabang Miner, Jewelcraft dan Alchemy.
- GIVEN hasil asal berupa perlengkapan atau struktur WHEN bonus diterima THEN bahan dasar mengikuti jalur pertama FR-051, yaitu Tambang logam untuk kedua resep Blacksmith dan Pemotongan kristal untuk kedua resep Builder. Uji juga bonus aman yang ditahan menurut FR-007.
- GIVEN cerita masih terbuka WHEN akun lain menjawab THEN tidak ada undian atau bonus dan hak pelaksana tetap utuh.
- GIVEN dua jawaban pelaksana bersaing dengan akhir `MASA_KEJADIAN` WHEN sistem menyelesaikan cerita THEN hanya jawaban sah pertama sebelum batas berlaku, dengan paling banyak satu undian risiko. Tanpa jawaban sah, selesaikan cerita dengan pilihan aman tepat pada batas. Berikan bonus saat itu bila akun bebas dari pembatasan. Selama pembekuan atau penangguhan, tahan bonus sesuai FR-007. Pengulangan tidak menambah hasil.

### FR-047 · Hasil tambang dan pemakaian oleh konsumen

Sistem harus membedakan hasil tambang dari imbalan `work` Miner. Pisahkan quest, bonus dan penjualan dari hasil langsung. FR-025 menguji kapasitas, termasuk kasus bersyarat OQ-081.

- Sumber: GAME-242, GAME-249, GAME-250, GAME-251
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-250, GAME-251
- GIVEN Miner aktif tanpa pembeli WHEN ia menambang pada tiap tahap yang terbuka tanpa bonus atau efek lain THEN ia langsung menerima `JUMLAH_HASIL` bahan mentah menurut cabang dan tahap serta EXP profesi, tanpa upah.
- GIVEN hasil kedua tambang tersedia WHEN Blacksmith memilih bahan untuk Tempa atau Jewelcraft untuk pengolahan THEN hanya logam diterima untuk Blacksmith dan hanya kristal untuk Jewelcraft. Penolakan tidak memakai bahan.
- GIVEN Miner baru menyelesaikan satu cabang WHEN ia beralih cabang atau meminta `work` selama jeda THEN kedua percobaan ditolak tanpa perubahan sisa energi dan akhir jeda. Setelah jeda, gunakan sisa yang sama untuk membayar aksi baru. Uji pula urutan sebaliknya.
- GIVEN Miner memiliki kit WHEN ia menyelesaikan `work` dan cerita menurut FR-007 THEN `work` sendiri hanya memberi uang dan EXP, di samping hitungan FR-002. Persediaan bahan bertambah hanya dari pilihan berisiko dengan kit yang berhasil, berupa ekstraktan terikat. Pilihan lain tidak mengubah persediaan bahan dan kit.

### FR-048 · Pasokan dan perebutan ekstraktan

Sistem harus memeriksa kedua jalur pasokan pada kedua tambang. Gunakan struktur dengan daya tahan cukup. FR-035–036 menguji tempat kerja dan pemakaian terakhir. Identitas lintas akun menunggu OQ-030.

- Sumber: GAME-243, GAME-244, GAME-247, GAME-252, GAME-253, GAME-254
- Prioritas usulan: Must
- Rilis: MVP sebagian
- GIVEN ekstraktan dan penyangga hasil dasar WHEN Miner meminta penambangan lintas profesi THEN ekstraktan habis sesuai resep dan penyangga aus sekali. Ganti hanya ekstraktan dengan pengikat dan periksa penolakan tanpa biaya atau keausan.
- GIVEN masukan untuk penambangan lanjutan tingkat 1 memenuhi FR-027–028 WHEN Miner mengganti satu ekstraktan atau penyangga dengan hasil dasar, buatan sendiri atau cabang yang salah THEN seluruh penambangan lanjutan gagal tanpa pemakaian, hasil atau EXP. Uji pula pengikat dan struktur bengkel buatan mitra.
- GIVEN penyangga buatan Miner saat masih Builder telah diperbaiki mitra WHEN Miner memakainya bersama ekstraktan sah untuk penambangan lanjutan THEN pekerjaan tetap ditolak tanpa konsumsi atau keausan.
- GIVEN stok ekstraktan cukup untuk masing-masing permintaan tetapi kurang untuk keduanya WHEN dua permintaan bersaing lintas server THEN hanya pemenang menghabiskan jatah resep, mengauskan penyangga dan menerima bahan serta EXP. Sediakan energi untuk keduanya dan pisahkan pengaruh jeda seperti pada FR-036.
- GIVEN stok telah diisi kembali dan jeda berakhir WHEN permintaan pemenang dikirim ulang dari server lain THEN energi, jeda, persediaan, daya tahan dan EXP tetap seperti sebelum pengiriman ulang.

### FR-049 · Penyelesaian resep dan mutu terendah

Sistem harus menyelesaikan setiap resep sah tanpa peluang gagal produksi. FR-030 menguji batas mutu dan urutan seri. Gunakan produksi tunggal tanpa bonus, penghematan atau cerita.

- Sumber: GAME-282, GAME-287, GAME-288, GAME-293
- Prioritas usulan: Must
- Rilis: MVP
- Memuat USULAN: GAME-288
- GIVEN resep graf sah Blacksmith atau Builder WHEN undian memberi mutu terendah THEN seluruh hasil tetap terbit dengan seri masing-masing. Bahan, keausan alat wajib bila ada, energi, jeda dan EXP sama dengan produksi bermutu lebih tinggi dari resep yang sama.
- GIVEN resep sah Jewelcraft atau Alchemy WHEN pemain menyelesaikan tiap cabang lintas profesi dan lanjutan THEN seluruh hasil diterima tanpa undian kegagalan. Bahan sesuai jumlah resep habis dan alat wajib aus satu pemakaian.
- GIVEN satu masukan wajib tidak memenuhi syarat WHEN pemain mencoba produksi THEN stok, daya tahan, energi, akhir jeda dan EXP tetap. Tidak ada hasil atau seri. Produksi sah berikutnya mendapat nomor yang sama seperti jika percobaan gagal itu tidak terjadi.
- GIVEN satu permintaan sah untuk tiap profesi pembuat WHEN permintaan tiba serentak lalu diulang setelah jeda THEN biaya, keausan, hasil, mutu dan seri bila berlaku serta EXP sama dengan satu pelaksanaan.

### FR-050 · Riwayat gabungan dan bukti ujian

Sistem harus mempertahankan asal sampai penggabungan berikutnya. FR-031 menguji kenaikan mutu dan pewarisan kondisi. FR-024 menguji penyatuan stok.

- Sumber: GAME-290, GAME-291, GAME-341, GAME-975, GAME-979
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-290, GAME-291, GAME-341, GAME-975, GAME-979
- GIVEN alat gabungan beberapa generasi dengan tahap dan mutu memadai WHEN pemain memakainya untuk pekerjaan lanjutan THEN satu asal buatan pelaksana pada generasi terdahulu menggagalkan pekerjaan tanpa efek. Jika semua pembuat termasuk penggabung adalah mitra dan semua asal sah, pekerjaan berhasil.
- GIVEN peserta memiliki bahan yang cukup untuk penggabungan WHEN ia menggabungkan barang hingga mencapai mutu yang dibutuhkan ujian THEN hasil dapat dinilai sebagai masukan sesuai FR-027–028, tetapi penggabungan tidak menyelesaikan pekerjaan ujian.
- GIVEN Mahakarya yang memenuhi FR-031 WHEN pembuat menggabungkannya lalu mengirim ulang permintaan THEN hanya seri pengganti yang aktif di antara seri terkait. Pengakuan dan catatan seri pertama tetap ada tanpa ujian ulang atau EXP achievement kedua.
- GIVEN Mahakarya berbeda jenis atau mutu WHEN pemilik meminta penggabungan THEN setiap ketidakcocokan mempertahankan semua seri asal tanpa seri baru.

### FR-051 · Pasangan pemasok dan konsumen sepuluh resep

Sistem harus menghasilkan kategori yang sesuai dengan konsumen tiap cabang. Uji setiap baris dengan jumlah masukan dan hasil menurut resep serta tahap. Cakupan rilis cabang menunggu OQ-034.

- Sumber: GAME-321, GAME-322, GAME-323, GAME-324, GAME-325, GAME-326, GAME-327, GAME-328, GAME-329, GAME-330, GAME-331, GAME-332, GAME-333
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-321, GAME-322, GAME-323, GAME-324, GAME-325, GAME-326, GAME-327, GAME-333

| Resep | Jalur pertama | Jalur kedua | Hasil untuk konsumen |
|---|---|---|---|
| Tambang logam | Peracikan ekstraktan | Konstruksi tambang | Bahan mentah untuk Blacksmith |
| Tambang kristal | Peracikan ekstraktan | Konstruksi tambang | Bahan mentah untuk Jewelcraft |
| Tempa presisi | Tambang logam | Konstruksi bengkel | Perlengkapan untuk Jewelcraft |
| Tempa industri | Tambang logam | Konstruksi bengkel | Perlengkapan untuk Alchemy |
| Pemurnian mineral | Tambang kristal | Tempa presisi | Bahan olahan untuk Alchemy |
| Pemotongan kristal | Tambang kristal | Tempa presisi | Bahan olahan untuk Builder |
| Peracikan pengikat | Tempa industri | Pemurnian mineral | Barang habis pakai untuk Builder |
| Peracikan ekstraktan | Tempa industri | Pemurnian mineral | Barang habis pakai untuk Miner |
| Konstruksi tambang | Pemotongan kristal | Peracikan pengikat | Struktur untuk Miner |
| Konstruksi bengkel | Pemotongan kristal | Peracikan pengikat | Struktur untuk Blacksmith |

- GIVEN profesi aktif tanpa tambahan hasil WHEN pemain menjalankan resep dasar FR-025 THEN `JUMLAH_HASIL` unit dasar dari kolom terakhir dapat memasok resep lintas profesi konsumen tersebut.
- GIVEN kedua jalur tepat memenuhi `JUMLAH_MASUKAN` masing-masing tanpa efek lain WHEN produksi lintas profesi atau lanjutan berhasil THEN bahan dan barang habis pakai berkurang sesuai jalurnya, alat wajib aus menurut FR-036 dan `JUMLAH_HASIL` unit biasa terbit menurut tahap yang dikerjakan. Uji tiap tingkat lanjutan menurut FR-028.
- GIVEN tambahan Alchemy, bengkel dan hadiah cerita berlaku pada satu produksi WHEN pelaksana menyelesaikan cerita THEN hasil biasa tetap sebanyak jumlah resep. Cocokkan tiap tambahan atau pengembalian secara terpisah dengan sumbernya tanpa keluaran lain.

### FR-052 · Pembukaan resep dan persaingan atas bahan

Sistem harus memeriksa level profesi dan akses tahap secara terpisah sebelum memakai pasokan. FR-042 menguji jalur kosong.

- Sumber: GAME-336, GAME-338, GAME-339, GAME-343, GAME-446, GAME-685
- Prioritas usulan: Must
- Rilis: MVP
- Memuat USULAN: GAME-336, GAME-339, GAME-446, GAME-685
- GIVEN profesi baru terpilih WHEN pemain meminta resep dasar kedua cabang secara terpisah THEN keduanya tersedia sejak awal.
- GIVEN tahap terbuka dan resep biasa bersyarat level WHEN pemain mencoba satu level di bawah `LEVEL_RESEP` lalu tepat pada syarat THEN percobaan pertama gagal tanpa efek dan percobaan kedua berhasil. Kenaikan level pemain saja tidak membuka resep.
- GIVEN level cukup tetapi tahap biasa terkunci WHEN pemain meminta resep tersebut THEN tidak ada konsumsi, keausan, energi, jeda, EXP, hasil atau seri.
- GIVEN ujian level 25 tersedia dan tingkat 1 belum terbuka WHEN peserta meminta pekerjaan tingkat 1 dengan masukan sah THEN hanya permintaan sebagai pekerjaan yang diujikan dapat berjalan.
- GIVEN satu jalur masih berisi bahan tetapi kurang satu unit dan jalur lain berlebih WHEN pemain meminta resep THEN seluruh resep gagal tanpa efek. Uji bila kebutuhan jalur melebihi satu unit.
- GIVEN dua resep berbeda bersaing atas bahan yang cukup untuk salah satu saja WHEN keduanya diajukan serentak lintas server THEN hanya satu memakai bahan dan memperoleh hasil. Seluruh keadaan akhir sama dengan pelaksanaan tunggal pemenang, termasuk seri dan penghitung. Isolasi jeda seperti FR-036.

### FR-053 · Pemisahan resep khusus dan ujian

Sistem harus memisahkan keluaran dan bukti pekerjaan menurut jenis resep. FR-008 menguji biaya dan EXP, FR-050 menguji bukti penggabungan.

- Sumber: GAME-321, GAME-341, GAME-344
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-321, GAME-341, GAME-344
- GIVEN ujian terbuka WHEN pemain membuat spesialti menurut FR-029 atau memperbaiki alat menurut FR-037–038 THEN jumlah pekerjaan ujian yang masih diperlukan tetap. Uji perbaikan Blacksmith, Builder dan jalur mandiri. Pemulihan mandiri mengikuti FR-037.
- GIVEN Builder belum membuka produksi lintas profesi WHEN ia meminta satu jenis barang tambahan dengan kedua bahan lengkap THEN setiap jenis ditolak tanpa perubahan stok, energi atau jeda.
- GIVEN akses sudah terbuka dan kedua bahan berasal dari produksi dasar WHEN Builder memilih satu dari empat resep tambahan THEN hanya jenis pilihan yang terbit. Konstruksi biasa dengan bahan serupa hanya menghasilkan struktur.
- GIVEN hasil tambahan bertahap dagang WHEN pemain menyertakannya sebagai masukan lanjutan THEN seluruh resep ditolak tanpa perubahan unit atau kemajuan.

### FR-054 · Penghitung bengkel pribadi

Sistem harus memisahkan hitungan menurut jenis, cabang, tahap dan tingkat lanjutan. FR-034 menguji pemasangan. Gunakan sisa awal r, tingkat bengkel b, hasil biasa q dan interval positif I = `INTERVAL_BENGKEL`.

- Sumber: GAME-345, GAME-346, GAME-348, GAME-849
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-345, GAME-346, GAME-348, GAME-849
- GIVEN pekerjaan sebelum pemasangan WHEN pemain memasang peningkatan pertama THEN pekerjaan terdahulu tidak menyumbang hitungan.
- GIVEN bengkel terpasang WHEN resep graf biasa selesai THEN jumlah tambahan sama dengan hasil bagi bulat (r + q × b) dibagi I dan sisa baru sama dengan sisa pembagiannya. Uji tepat di bawah, tepat pada dan di atas kelipatan, termasuk beberapa kelipatan dalam satu resep.
- GIVEN hasil biasa q disertai bonus Alchemy atau hadiah cerita WHEN pemain memeriksa sisa dan unit tambahan THEN hanya q × b yang masuk ke hitungan bengkel. Unit tambahan bengkel sendiri juga tidak menambah hitungan.
- GIVEN beberapa kelompok memiliki sisa berbeda WHEN pemain bekerja pada satu kelompok THEN hanya sisa kelompok itu yang berubah. Uji pergantian cabang, tahap dan tingkat 1 sampai 3.
- GIVEN sisa, tingkat dan perawatan sudah tercatat WHEN pemilik berganti server lalu berpindah profesi dan kembali THEN semua nilai tetap. Produksi berikutnya meneruskan hitungan semula.
- GIVEN bengkel aktif WHEN pemain membuat spesialti, menjalankan ujian, menggabungkan barang atau membuat barang tambahan Builder THEN tidak ada tambahan bengkel atau perubahan hitungan. Uji tiap kegiatan terpisah.
- GIVEN sisa mendekati interval WHEN permintaan yang melampaui interval tiba dua kali serentak dan diulang THEN sisa dan tambahan sama dengan satu resep. Dua pekerjaan berbeda yang sama-sama berhasil memakai sisa berurutan tanpa memakai sisa awal dua kali.

### FR-055 · Kesiapan perawatan per kelompok

Sistem harus menyimpan kesiapan sampai resep kelompok itu tidak memberi tambahan biasa dari bengkel. FR-034 menguji batas aktivasi. Gunakan q, b dan I menurut FR-054. T3 pada TASK-034 tetap menjadi pemeriksaan parameter Phase 7.

- Sumber: GAME-347, GAME-849
- Prioritas usulan: Must
- Rilis: MVP
- Memuat USULAN: GAME-347, GAME-849
- GIVEN bengkel belum maksimal WHEN pemilik mencoba mengaktifkan paket THEN paket tetap tersedia tanpa kesiapan.
- GIVEN bengkel maksimal WHEN produksi biasa memberi q unit ditambah bonus THEN hitungan perawatan kelompok bertambah q tanpa pengali atau unit bonus selama belum ada pemakaian perawatan.
- GIVEN ambang tercapai dan dua paket tersedia WHEN dua aktivasi berbeda bersaing untuk kelompok yang sama THEN hanya satu paket habis dan satu kesiapan tercatat. Kelompok lain tetap.
- GIVEN kelompok siap WHEN pemain mengerjakan kelompok lain atau resep kelompok siap yang mendapat tambahan FR-054 THEN perawatan tetap menunggu tanpa tambahan dari paket. Ulangi beberapa kali dengan tambahan biasa berturut-turut.
- GIVEN kelompok masih siap WHEN resep berikutnya dalam kelompok itu tidak mendapat tambahan FR-054 THEN tepat satu unit tambahan terbit, kesiapan hilang dan hitungan perawatan kelompok menjadi nol. Sisa FR-054 mengikuti hitungan biasa. Pengiriman ulang tidak memberi unit kedua.
- GIVEN calon parameter Phase 7 WHEN peninjau memeriksa tiap kelompok yang dapat diaktifkan THEN catat risiko T3 jika tidak ada resep yang bisa memakai kesiapan. Jika q × b selalu mencapai atau melampaui I pada tingkat maksimal, perawatan terus tertunda, termasuk saat resep diulang secara massal.

### FR-056 · Asal dan dampak unit tambahan

Sistem harus memperlakukan tambahan bengkel dan perawatan sebagai unit dari produksi asal. Bandingkan dengan resep yang sama tanpa tambahan.

- Sumber: GAME-141, GAME-142, GAME-296, GAME-333, GAME-348
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-333, GAME-348
- GIVEN resep graf dengan tambahan dari salah satu sumber WHEN produksi selesai THEN setiap unit tambahan memiliki jenis, cabang, tahap, tingkat bila ada dan pembuat yang sama dengan hasil biasa.
- GIVEN tambahan berupa alat WHEN sistem menentukan mutu dan seri THEN tiap unit mendapat undian mutu sendiri dalam batas FR-030 dan seri berikutnya dari jenis yang sama. Uji juga saat bonus mutu aktif.
- GIVEN satu atau lebih tambahan WHEN pekerjaan memenuhi target dan memberi EXP THEN jumlah pekerjaan, EXP, undian cerita, pemakaian efek serta kenaikan penghitung sama dengan produksi pembanding. Dengan Alchemy aktif, terapkan manfaatnya sekali pada resep biasa.

### FR-057 · Urutan bengkel pada produksi massal

Sistem harus menyelesaikan seluruh urutan resep atau mempertahankan keadaan awal. FR-025 menguji ruang setelah konsumsi bila kapasitas berlaku.

- Sumber: GAME-346, GAME-347, GAME-349, GAME-465, GAME-467
- Prioritas usulan: Must
- Rilis: MVP
- Memuat USULAN: GAME-346, GAME-347, GAME-349, GAME-465, GAME-467
- GIVEN produksi massal sah dengan perawatan siap WHEN tambahan biasa muncul sebelum resep tanpa tambahan biasa THEN urutan jumlah bonus, pemakaian perawatan dan kedua hitungan akhir sama dengan resep tunggal berurutan. Uji juga urutan sebaliknya dan rangkaian yang seluruhnya memberi tambahan biasa.
- GIVEN resep awal akan memakai perawatan atau melintasi interval WHEN bahan, energi atau daya tahan wajib kurang untuk resep terakhir THEN seluruh aksi gagal. Kedua hitungan, kesiapan, stok, daya tahan, energi, jeda, EXP dan seri berikutnya tetap. Uji setiap kekurangan terpisah.
- GIVEN seluruh urutan berhasil WHEN pemain mengirim ulang aksi massal THEN tidak ada tambahan, konsumsi, perubahan sisa atau pengaktifan kembali perawatan.

### FR-058 · Jatah harian dan mingguan

Sistem harus membebankan biaya e = `ENERGI_AKSI` dari jatah pelaksana yang berlaku saat permintaan diterima. Uji `work`, tiap tahap graf, perbaikan oleh profesi, peningkatan rumah, spesialti, resep tambahan Builder, praktik dan sketsa. Untuk produksi massal gunakan total biaya seluruh resep.

- Sumber: GAME-362, GAME-363, GAME-364, GAME-365, GAME-368, GAME-369, GAME-377, GAME-378, GAME-379, GAME-381
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-378, GAME-379
- GIVEN Senin sampai Jumat WIB dengan sisa harian h dan mingguan m masing-masing sedikitnya e WHEN aksi berhasil THEN sisa menjadi h − e dan m − e. Uji h = e, m = e dan keduanya sama dengan e.
- GIVEN hari kerja dengan hanya satu sisa di bawah e WHEN pemain meminta aksi THEN tidak ada hasil, pemakaian, biaya atau perubahan jeda. Uji kekurangan masing-masing jatah, termasuk mingguan nol saat harian penuh.
- GIVEN Sabtu atau Minggu WIB tanpa sisa harian yang dapat digunakan WHEN aksi berhasil dengan m ≥ e THEN hanya jatah mingguan berkurang e. Jika m = e, sisanya nol. Jika m < e, aksi gagal tanpa efek.
- GIVEN beberapa jenis aksi dengan biaya berbeda WHEN pelaksana bergantian bekerja, menyelesaikan jasa, melakukan praktik dan membuat sketsa setelah tiap jeda THEN jatah yang berlaku berkurang sebesar jumlah biaya dari sisa yang sama. Pemesan jasa tidak menanggung energi pekerja.

### FR-059 · Pergantian periode global

Sistem harus mengganti jatah sekali pada batas periode WIB. Uji dengan sisa lama nol dan dengan sisa positif.

- Sumber: GAME-366, GAME-367, GAME-370, GAME-375, GAME-381
- Prioritas usulan: Must
- Rilis: MVP sebagian
- GIVEN dua hari kerja berturut-turut dalam pekan yang sama WHEN waktu mencapai pukul 00.00 WIB THEN sisa harian menjadi `JATAH_HARIAN` dan mingguan tetap. Periksa melalui dua server.
- GIVEN jeda kerja dari Jumat masih aktif WHEN Sabtu dimulai THEN sisa mingguan tetap dan aksi dalam jeda ditolak sampai akhir jeda semula. Pergantian ke Minggu juga tidak mengisi jatah mingguan.
- GIVEN akhir Minggu dengan jeda pindah masih aktif WHEN Senin dimulai THEN kedua sisa menjadi `JATAH_HARIAN` dan `JATAH_MINGGUAN` tanpa akumulasi. Akhir jeda pindah tetap.
- GIVEN aksi diterima sesaat sebelum tengah malam dan selesai setelahnya WHEN biaya diperiksa THEN periode lama menanggung biaya. Permintaan baru yang diterima tepat tengah malam mengikuti periode baru. Uji Jumat ke Sabtu dan Minggu ke Senin secara terpisah.
- GIVEN dua server melewati batas yang sama dan sebagian jatah baru sudah dipakai WHEN pemain mengakses periode itu berulang kali dari keduanya THEN energi yang telah terpakai tidak kembali dan hadiah periode yang sudah dicairkan tidak dapat diklaim lagi. Uji harian serta mingguan.

### FR-060 · Jeda bersama dan waktu pengulangan

Sistem harus memakai satu jeda kerja untuk seluruh pasangan aksi FR-058, termasuk pekerjaan ujian dan pertarungan boss. Gunakan jeda penuh tanpa efek Miner. Lingkup rilis boss menunggu OQ-051.

- Sumber: GAME-361, GAME-368, GAME-374, GAME-379, GAME-694, GAME-934, GAME-940
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-379, GAME-694, GAME-934, GAME-940
- GIVEN aksi pertama selesai dan energi cukup WHEN pemain meminta aksi berikutnya sesaat sebelum `JEDA_AKSI` tercapai THEN aksi kedua gagal tanpa biaya, hasil atau perpanjangan. Uji pasangan sejenis dan berbeda.
- GIVEN keadaan yang sama WHEN permintaan baru diterima tepat pada akhir jeda atau sesudahnya THEN aksi yang sah berhasil dengan biaya sendiri dan memulai jeda baru.
- GIVEN jeda aktif dengan sisa energi diketahui WHEN pemain berganti server atau berpindah profesi secara sah THEN sisa energi dan akhir jeda tidak berubah. Ulangi sesudah layanan dimulai kembali pada periode yang sama dan periksa batas menurut waktu acuan §8.
- GIVEN ujian tersedia WHEN peserta menyelesaikan pekerjaan ujian THEN biaya energi dan jeda sama dengan pekerjaan biasa yang setara tanpa biaya energi kedua untuk pencairan.
- GIVEN peserta memenuhi syarat boss WHEN pertarungan dimulai THEN masing-masing peserta memakai energi kerja dan terikat jeda bersama, baik menang maupun kalah. Uji penolakan pekerjaan selama jeda itu dan penolakan pertarungan selama jeda pekerjaan.

### FR-061 · Aksi bebas energi dan batas sesi

Sistem harus membedakan biaya kegiatan dari biaya pembelian dan tetap menerima aksi sah di luar pola sesi biasa. FR-037 dan FR-007 menguji perbaikan mandiri serta jawaban cerita. Untuk perdagangan langsung, gunakan pembebanan biaya kepada penjual menurut FR-021.

- Sumber: GAME-371, GAME-380
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-380
- GIVEN energi habis dan jeda kerja masih aktif WHEN pemain membuka profil, memilih profesi yang diizinkan, memasang penawaran atau permintaan, membeli biasa atau menyelesaikan pertukaran THEN tiap aksi sah tetap berjalan tanpa mengubah jatah energi atau akhir jeda kerja.
- GIVEN keadaan energi yang sama WHEN pemain menggabungkan barang, mengklaim hadiah, memasang peningkatan bengkel atau perabot, mengaktifkan perawatan atau mengisi galeri THEN tiap aksi sah tetap berjalan tanpa mengubah energi atau jeda kerja.
- GIVEN latihan menyertai `work` atau pemain memakai kesempatan pameran WHEN kegiatan selesai THEN hanya `work` asal yang membebankan biaya dan jedanya untuk latihan. Penyerahan pameran tidak membebankan keduanya.
- GIVEN pembelian untuk praktik WHEN praktik selesai menurut FR-004 THEN hanya biaya energi dan jeda praktik berlaku. Pembelian biasa atas unit setara tidak memicu keduanya.
- GIVEN jumlah sesi atau aksi melebihi pola Session Model dan jatah SEC-009 masih tersedia WHEN pemain mengajukan pekerjaan, transaksi pasar atau jual beli langsung yang memenuhi syarat masing-masing THEN tiap aksi berhasil tanpa penolakan karena pola sesi. Uji pula saat pola sesi belum terlampaui. Command yang gagal karena syarat permainan tetap memakai satu kesempatan SEC-009. Saat jatah itu habis, sistem menolak command sah tanpa memakai kesempatan tambahan.

### FR-062 · Persaingan atas sisa energi

Sistem harus membebankan energi sekali per aksi kepada setiap pelaksana. Hubungan antar-akun menunggu OQ-030.

- Sumber: GAME-372, GAME-373, GAME-376
- Prioritas usulan: Must
- Rilis: MVP
- GIVEN dua aksi berbeda masing-masing sah dengan energi hanya cukup untuk satu WHEN keduanya datang serentak dari server berbeda THEN satu berhasil. Hasil, jatah dan jeda sama dengan satu pelaksanaan pemenang. Uji kekurangan harian dan mingguan terpisah dengan jeda uji nol seperti FR-036.
- GIVEN energi cukup untuk dua aksi WHEN satu permintaan dikirim ganda lalu diulang setelah periode berganti THEN hanya ada satu hasil dan satu pembebanan pada periode penerimaan asal. Tidak ada pemakaian jatah baru atau jeda baru.
- GIVEN pembuat dan penerima memiliki sisa energi berbeda WHEN keduanya menyelesaikan penyerahan barang yang sah THEN sisa masing-masing tetap, termasuk saat penerima tidak memiliki energi.

### FR-063 · Masa berlaku spesialti

Sistem harus mempertahankan akhir durasi sejak aktivasi. FR-029 menguji konsumsi produk, penolakan penggantian dan aktivasi serentak.

- Sumber: GAME-401, GAME-407, GAME-410, GAME-414
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-401, GAME-407, GAME-410, GAME-414
- GIVEN spesialti aktif dengan akhir durasi diketahui WHEN pemilik berpindah server atau profesi THEN manfaat tetap tersedia untuk aksi yang memenuhi syarat hanya sampai akhir durasi semula.
- GIVEN energi atau masukan kurang saat efek aktif WHEN pemain meminta pekerjaan THEN tidak ada manfaat, hasil atau biaya kerja. Waktu yang berlalu tetap mengurangi sisa durasi.
- GIVEN dua produk tersedia WHEN pemain mengaktifkan produk kedua tepat saat `DURASI_EFEK` pertama habis THEN hanya manfaat kedua berlaku sejak saat itu. Produk pertama tidak kembali.

### FR-064 · Jeda pendek antarproduksi

Sistem harus memeriksa pasangan pekerjaan dan kesinambungan efek Miner. Gunakan jeda pendek positif sebesar jeda penuh dikurangi `POTONGAN_JEDA`. Lingkup boss menunggu OQ-051.

- Sumber: GAME-403, GAME-407, GAME-408, GAME-411, GAME-940
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-403, GAME-407, GAME-408, GAME-411, GAME-940
- GIVEN efek Miner yang sama aktif sejak produksi pertama hingga permintaan produksi berikutnya WHEN permintaan baru tiba sesaat sebelum jeda pendek berakhir THEN tolak tanpa biaya atau perubahan waktu. Tepat di batas pendek, produksi sah diterima.
- GIVEN jeda pendek sudah tercapai tetapi jeda penuh belum selesai WHEN efek baru diaktifkan setelah pemicu, habis tepat saat permintaan atau diganti aktivasi Miner baru setelah habis THEN tiap percobaan ditolak sampai jeda penuh dari pemicu semula berakhir.
- GIVEN efek berlanjut pada kedua aksi WHEN salah satu aksi adalah `work`, perbaikan oleh profesi atau pertarungan boss THEN hanya batas penuh yang mengizinkan aksi berikutnya. Uji kedua urutan dengan produksi barang.
- GIVEN efek aktif WHEN pemilik mencoba berpindah profesi THEN batas perpindahan FR-040 tetap sama.

### FR-065 · Tambahan dan pengembalian Alchemy

Sistem harus membedakan tambahan hasil dari pengembalian masukan yang benar-benar habis. FR-007 menguji ikatan bahan kit dan FR-008 menguji pengecualian Builder.

- Sumber: GAME-402, GAME-415, GAME-696
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-402, GAME-415, GAME-696
- GIVEN spesialti Alchemy aktif tanpa tambahan bengkel WHEN Miner, Jewelcraft atau Alchemy menyelesaikan satu resep graf biasa THEN `BONUS_HASIL` unit tambahan mewarisi cabang, tahap, tingkat bila ada dan pembuat hasil biasa. Setiap target quest yang sesuai bertambah satu pekerjaan saja.
- GIVEN Tempa atau Konstruksi dengan bahan dari beberapa pemasok WHEN resep biasa selesai THEN kembalikan paling banyak `BONUS_HASIL` unit, terbatas pada jumlah yang benar-benar habis. Tidak ada alat atau seri tambahan. Uji jumlah terpakai di bawah, tepat pada dan di atas bonus.
- GIVEN dua jalur Konstruksi dan urutan pilihan diketahui WHEN hanya sebagian bahan terpakai dapat kembali THEN dahulukan Pemotongan kristal lalu Peracikan pengikat, masing-masing sesuai urutan pilihan pemain. Cocokkan pembuat dan tahap tiap unit dengan stok asal. Balik urutan pilihan dalam satu jalur dan periksa unit yang kembali.
- GIVEN barang quest dan Alchemy aktif WHEN penghematan berhasil THEN bahan yang tidak terpakai tetap di stok dan tidak ikut dikembalikan. Pengiriman ulang tidak menambah stok.
- GIVEN spesialti Alchemy aktif WHEN pemain membuat spesialti THEN jumlah produk dan bahan bersih sama dengan kasus tanpa efek. Pada ujian dan Mahakarya tidak ada pengembalian masukan.

### FR-066 · Batas manfaat spesialti

Sistem harus membatasi tiap manfaat pada besaran yang dituju. FR-008 menguji dua bonus EXP pada atribut yang sama. Bonus server ditunda setelah rilis pertama (OQ-012). Potongan biaya tidak mengubah batas pemulihan mandiri FR-037.

- Sumber: GAME-404, GAME-405, GAME-406, GAME-413, GAME-416, GAME-915
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-404, GAME-405, GAME-413, GAME-416, GAME-915
- GIVEN spesialti Blacksmith aktif WHEN alat wajib dipakai berulang selama efek THEN setiap pemakaian mengurangi daya tahan dengan keausan positif menurut FR-029 sampai nol. Uji tiap mutu, termasuk yang paling awet.
- GIVEN pemilik dari tiap profesi memakai spesialti Builder WHEN ia memperbaiki sendiri dengan saldo tepat sebesar biaya setelah potongan THEN biaya positif itu habis sekali. Saldo kurang dari biaya akhir menggagalkan perbaikan tanpa perubahan jatah. Uji ulang permintaan berhasil sesuai FR-037.
- GIVEN spesialti Jewelcraft aktif WHEN pemain menghasilkan barang yang memberi EXP profesi di gerbang yang belum lulus THEN tambahan `BONUS_EXP` ikut tertahan dan syarat ujian tetap. `work` tanpa hasil barang tidak menerima tambahan ini.
- GIVEN barang event dan spesialti Blacksmith aktif pada produksi dengan alat wajib WHEN pekerjaan berhasil THEN tambahan EXP event dan pengurangan keausan alat wajib sama dengan manfaat masing-masing saat diuji sendiri.
- GIVEN aksi pembanding dengan hasil undian yang sama WHEN tiap spesialti aktif secara terpisah THEN biaya energi, peluang mutu, imbalan uang, hadiah dan jumlah klaim tetap. Pisahkan pengurangan biaya mandiri Builder dari imbalan uang. Klaim temuan tetap memberi hasil dan sisa jatah yang sama tanpa klaim tambahan.
- GIVEN bonus awal berlaku WHEN pemain menyelesaikan pekerjaan dengan spesialti THEN besaran bonus awal tetap seperti FR-011. Uji pula bonus server tanpa penggandaan setelah OQ-012 diputuskan.

### FR-067 · Tumpang tindih dengan debuff

Sistem harus mendahulukan debuff pada atribut yang sama jika sumber debuff kelak tersedia. Kriteria bersyarat ini tidak menambahkan sumber efek.

- Sumber: GAME-412
- Prioritas usulan: Must
- Rilis: Future
- Memuat USULAN: GAME-412
- GIVEN bonus dan debuff memengaruhi satu atribut WHEN durasinya bertumpang tindih THEN hasil untuk atribut itu sama dengan debuff saja, dalam kedua urutan aktivasi.
- GIVEN debuff berakhir lebih dahulu WHEN aksi berikutnya berlangsung sebelum bonus berakhir THEN bonus kembali hanya untuk sisa durasi semula.
- GIVEN bonus berakhir sebelum atau bersamaan dengan debuff WHEN pemain bertindak setelah keduanya berakhir THEN tidak ada manfaat yang kembali atau tambahan waktu.

### FR-068 · Penerima EXP menurut sumber

Sistem harus mengalokasikan `EXP_SUMBER` per sumber dan jalur. Ukur setiap komponen terpisah dari EXP pekerjaan, bonus cerita FR-007/046 dan achievement FR-012, termasuk saat beberapa hak timbul bersamaan.

- Sumber: GAME-442, GAME-443, GAME-444, GAME-445, GAME-456, GAME-705, GAME-709, GAME-711
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-442, GAME-443, GAME-444, GAME-445, GAME-709, GAME-711
- GIVEN jalur di bawah batas tanpa bonus WHEN pekerjaan graf lintas profesi selesai THEN hanya profesi aktif menerima `EXP_SUMBER` pekerjaan itu. Untuk `work` cocokkan besaran masing-masing jalur dengan sumbernya dan pisahkan tambahan latihan FR-039.
- GIVEN quest pemula selesai dengan pekerjaan dasar pertama WHEN hadiah otomatis cair THEN hanya EXP pemain bertambah dari hadiah quest. EXP profesi berasal dari pekerjaan itu sendiri.
- GIVEN target harian atau mingguan tercapai dalam profesi A WHEN pemain beralih ke B sebelum klaim THEN EXP hadiah masuk ke pemain dan profesi A saat klaim. B tidak menerima bagian profesi. Uji kedua periode termasuk klaim setelah pergantian periode.
- GIVEN ujian selesai WHEN sistem mencairkan hadiah ujian otomatis THEN komponen EXP ujian hanya masuk ke profesi yang diuji. Pisahkan EXP achievement kelulusan.
- GIVEN paket event diterima WHEN pemain memeriksa progres THEN hanya jalur pemain memperoleh EXP event.
- GIVEN satu hak EXP telah diperoleh WHEN penyelesaian atau klaim yang sama bersaing lintas server lalu diulang THEN tiap jalur yang berhak menerima tepat satu bagian. Uji tiap sumber di atas.
- GIVEN titipan diserahkan dan bekal belajar dibeli (uji terpisah) WHEN pemain memeriksa progres THEN titipan menambah `EXP_TITIPAN` pada pemain dan profesi aktif, sedangkan bekal menambah `EXP_BEKAL` hanya pada profesi aktif. Pada level 50 rilis pertama, EXP profesinya tersimpan sebagai kelebihan.

### FR-069 · Level akun dan kemajuan awal

Sistem harus menghitung level per jalur dan membedakan level akun dari akses profesi. FR-014 menguji akhir perlindungan awal dan FR-016 menguji langkah pemula.

- Sumber: GAME-445, GAME-446, GAME-447, GAME-644
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-445, GAME-446, GAME-447
- GIVEN jalur pemain atau profesi di luar gerbang WHEN EXP kumulatif masih di bawah lalu tepat mencapai `AMBANG_EXP` berikutnya THEN level baru berlaku tepat pada ambang.
- GIVEN ambang kumulatif tiap jalur WHEN peninjau membandingkan dua kenaikan berurutan sampai tingkat maksimum THEN kenaikan kedua memerlukan tambahan EXP lebih besar daripada yang pertama.
- GIVEN jalur mencapai `LEVEL_MAKSIMUM` WHEN pemain menerima sumber EXP lain THEN level jalur itu tidak melampaui maksimum. Periksa tiap jalur secara terpisah.
- GIVEN akun baru WHEN pemain melihat quest pemula lalu memilih profesi THEN quest tersedia sejak awal dan pekerjaan dasar terbuka. Sampai quest selesai, percobaan produksi lintas profesi gagal tanpa efek.
- GIVEN quest selesai WHEN percobaan lintas profesi gagal lalu permintaan sah berhasil THEN pemain tetap dalam tahap awal sampai keberhasilan pertama yang membuka mid game.
- GIVEN level pemain berubah tanpa perubahan progres profesi WHEN pemilik membuka profil THEN level pemain baru terlihat dan akses resep serta lisensi tetap.
- GIVEN dua peserta pencurian yang memenuhi syarat lain WHEN selisih mutlak level pemain tepat `RENTANG_LEVEL` atau melampauinya THEN hanya pasangan pertama lolos pemeriksaan level. Uji kedua arah dan pastikan selisih rumah di atas `RENTANG_RUMAH` tetap menggugurkan pasangan pertama.

### FR-070 · Ujian lisensi dan tingkat produksi

Sistem harus menilai ujian Onee-sama pada profesi aktif. Gunakan seluruh jalur FR-051 dan pemasok lain menurut FR-027–028. Independensi akun menunggu OQ-030 dan lingkup boss menunggu OQ-051.

- Sumber: GAME-448, GAME-449, GAME-451, GAME-452, GAME-457, GAME-459, GAME-460, GAME-461, GAME-685, GAME-686, GAME-687, GAME-690, GAME-953, GAME-967
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-448, GAME-451, GAME-460, GAME-685, GAME-687, GAME-690

| Gerbang | Sebelum lulus | Pekerjaan yang harus dibuktikan | Setelah lulus | Akses baru |
|---|---|---|---|---|
| 25 | Beginner | Satu pekerjaan lanjutan tingkat 1 | Intermediate | Lanjutan tingkat 1 |
| 50 | Intermediate | Lanjutan tingkat 1 di kedua cabang | Advance | Lanjutan tingkat 2 dan syarat keahlian boss |
| 75 | Advance | Lanjutan tingkat 2 dari sedikitnya dua pembuat | Master | Lanjutan tingkat 3 |
| 100 | Master | Satu pekerjaan lanjutan tingkat 3 serta hasil lanjutan kelima profesi buatan pemain lain | Legendary | Mahakarya profesi itu |

- GIVEN ujian sebelumnya sudah lulus bila ada WHEN profesi mencapai level pada tiap baris THEN ujian itu tersedia tepat di gerbang. Sebelum level itu, permintaan ujian gagal tanpa pemakaian.
- GIVEN ujian level 50 terbuka WHEN peserta menyelesaikan pekerjaan sah satu cabang lalu mengirim ulang pekerjaan itu serentak lintas server THEN satu cabang tersimpan tanpa kelulusan atau biaya kedua. Setelah berganti sesi dan periode, penyelesaian cabang lainnya meluluskan ujian. Uji kedua urutan (OQ-085).
- GIVEN ujian level 75 terbuka WHEN seluruh masukan hanya berasal dari satu pembuat THEN peserta tidak lulus meski EXP cukup.
- GIVEN ujian level 100 terbuka WHEN peserta menyerahkan bersama pekerjaan tingkat 3 satu unit lanjutan dari setiap profesi buatan mitra THEN kelima hasil diterima pada tingkat 1, 2 atau 3, termasuk campuran. Bahan dan barang habis pakai tambahan habis, perlengkapan dan struktur tambahan aus satu pemakaian. Kirim ulang tanpa pemakaian kedua.
- GIVEN satu hasil profesi kurang atau hanya bertahap lintas profesi WHEN peserta mencoba menyelesaikan ujian level 100 THEN tidak ada pemakaian, keausan atau kelulusan. Uji tiap profesi. Penyerahan hasil tanpa pekerjaan tingkat 3 juga tidak meluluskan ujian.
- GIVEN satu unit wajib berupa hasil dasar, hadiah tanpa pembuat, gabungan tanpa tahap atau hasil peserta yang dibeli kembali lewat mitra WHEN peserta mengajukan pekerjaan ujian THEN tiap kasus gagal sebelum pemakaian tanpa lisensi atau EXP ujian. Uji pula satu asal peserta dalam gabungan.
- GIVEN ujian meminta pekerjaan tingkat 2 atau 3 WHEN satu masukan jalur pekerjaan berasal dari tingkat selain tepat satu tingkat di bawahnya THEN pekerjaan ditolak tanpa efek pada setiap cabang. Bedakan masukan pekerjaan dari hasil lima profesi pada gerbang terakhir.
- GIVEN percobaan sebelumnya gagal WHEN peserta mencoba kembali dengan bukti lengkap menurut barisnya THEN ia memperoleh tingkat dan akses pada baris itu sekali tanpa hukuman atas kegagalan sebelumnya. Uji seluruh profesi, termasuk saat level masih tepat di gerbang setelah lulus. Syarat level resep FR-052 tetap berlaku.
- GIVEN lisensi lebih tinggi hanya pada profesi lain WHEN pemain meminta pekerjaan biasa di atas keahlian profesi aktif atau Mahakarya tanpa Legendary pada profesi itu THEN permintaan ditolak tanpa konsumsi, hasil atau EXP. Pengecualian resep ujian mengikuti FR-052.
- GIVEN satu profesi sudah Advance dan profesi aktif lain masih Beginner WHEN pemain memenuhi syarat boss lainnya THEN syarat keahlian boss terpenuhi. Jika satu anggota party belum memiliki profesi setidaknya Advance, party gagal memenuhi syarat itu.

### FR-071 · Penahanan EXP dan kelulusan serentak

Sistem harus menghentikan kenaikan level di gerbang yang belum lulus tanpa menghapus EXP tambahan. FR-012 menguji penyimpanan terpisah saat berpindah profesi.

- Sumber: GAME-448, GAME-450, GAME-451, GAME-453, GAME-456, GAME-458, GAME-696
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-448, GAME-451, GAME-453, GAME-696
- GIVEN EXP profesi mencapai ambang gerbang dengan kelebihan WHEN profesi belum lulus dan menerima EXP berikutnya THEN level tetap di gerbang dan EXP tertahan bertambah sebesar kelebihan serta seluruh tambahan berikutnya. Uji juga gerbang 100 sebelum kelulusan.
- GIVEN gerbang 25, 50 atau 75 dengan EXP tertahan WHEN peserta lulus THEN saat itu juga level mengikuti total EXP yang diperoleh sampai batas gerbang berikutnya. Jika total di bawah batas berikutnya, tidak ada sisa tertahan. Uji pula tepat di batas.
- GIVEN total cukup untuk melewati beberapa gerbang WHEN satu ujian lulus THEN level berhenti di gerbang berikutnya, hanya kelebihan di atas ambangnya tertahan dan hanya satu lisensi baru berlaku. Bukti yang sudah dipakai tidak meluluskan ujian berikutnya.
- GIVEN dua penyelesaian ujian yang sama di bawah gerbang 100 datang serentak dari server berbeda WHEN keduanya diproses lalu diulang THEN satu kelulusan, satu pemberian EXP ujian dan satu pelepasan EXP tertahan menghasilkan keadaan yang sama dengan satu penyelesaian. Progres profesi lain tetap.
- GIVEN peserta mencapai gerbang 100 dengan kelebihan EXP WHEN kelulusan diproses serentak lalu diulang THEN satu lisensi Legendary berlaku dan seluruh EXP termasuk kelebihan serta satu imbalan ujian tersimpan. Level tetap di `LEVEL_MAKSIMUM` (OQ-086).
- GIVEN profesi sudah Legendary WHEN pemain memperoleh EXP profesi dari `work`, produksi atau quest lalu berganti profesi dan kembali THEN seluruh tambahan sah tetap tersimpan sekali tanpa kenaikan level atau hadiah dari kelebihan EXP. Latihan tetap mengikuti FR-045.

### FR-072 · Kurva waktu dan EXP per energi

Peninjau parameter Phase 7 harus menguji waktu kumulatif dengan ritme bermain biasa dan anggaran energi harian yang sama. Kriteria ini belum membuktikan waktu tempuh pemain.

- Sumber: GAME-442, GAME-462, GAME-463
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-442, GAME-463
- GIVEN waktu awal dan ritme uji disepakati WHEN peninjau membandingkan waktu mencapai level 25, 50, 75 dan 100 THEN sasaran kumulatif berturut-turut adalah 1, 4, 9 dan 16 kali `WAKTU_GERBANG`. Ukur sejak awal yang sama, terpisah dari waktu kelulusan tiap ujian. Untuk level antara gerbang, bandingkan waktu kumulatif sasaran pada level L dengan `WAKTU_GERBANG` × (L / 25)².
- GIVEN pekerjaan sebanding pada cabang yang sama tanpa bonus WHEN peninjau membagi EXP profesi pekerjaan dengan energi yang dipakai THEN rasio pada tingkat lebih tinggi harus lebih besar tanpa menambah jatah energi harian.
- GIVEN simulasi dengan pemain reguler yang masuk pada hari pertama WHEN peninjau menjumlahkan EXP profesi dari semua sumber sampai level 25 THEN quest harian dan titipan bersama memberi sedikitnya 40%. Bonus awal profesi ikut menjadi pembagi. Laporkan pula porsi quest harian saja.

### FR-073 · Hak dan biaya produksi massal

Sistem harus menghitung banyaknya pelaksanaan resep secara terpisah dari jumlah unit hasil. Gunakan urutan keahlian FR-070. FR-036 menguji daya tahan terakhir dan FR-057 menguji pembatalan seluruh urutan.

- Sumber: GAME-464, GAME-465
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-464, GAME-465
- GIVEN tahap terbuka dan level resep cukup WHEN pemain meminta satu pelaksanaan pada tingkat keahliannya atau di bawahnya THEN produksi biasa tersedia pada tiap tingkat yang memenuhi syarat.
- GIVEN resep graf di bawah tingkat keahlian WHEN pemain meminta tepat `JUMLAH_MASSAL` pelaksanaan sesuai selisih tingkat THEN seluruh pelaksanaan berhasil dan hasil yang sah dapat ditawarkan di pasar. Uji dasar dan lintas profesi sebagai akses Beginner serta tiap tingkat lanjutan yang lebih rendah.
- GIVEN resep setingkat, di atas keahlian atau jumlah melampaui batas WHEN pemain meminta produksi massal THEN tiap kasus gagal tanpa pemakaian, jeda, hasil, seri atau EXP. Resep tambahan Builder mengikuti FR-008.
- GIVEN n pelaksanaan sah tanpa efek tambahan WHEN produksi selesai THEN hasil biasa sebanyak n × `JUMLAH_HASIL`. Bahan, energi, keausan dan EXP sama dengan n produksi tunggal. Hanya satu jeda kerja dimulai. Uji resep dengan lebih dari satu unit hasil bila tersedia.
- GIVEN produksi massal alat WHEN undian mutu antarunit berbeda THEN setiap unit menerima mutu dan seri menurut FR-030. Pengiriman ulang setelah jeda tidak mengulang undian, biaya atau penerbitan.

### FR-074 · Efek per resep dan sasaran per aksi massal

Sistem harus membedakan manfaat per pelaksanaan dari kemajuan per aksi. FR-033 menguji habisnya barang langka di tengah urutan dan FR-057 menguji bengkel.

- Sumber: GAME-466, GAME-467, GAME-553, GAME-684, GAME-697, GAME-763, GAME-775, GAME-841
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-466, GAME-467, GAME-553, GAME-684, GAME-697, GAME-763, GAME-775, GAME-841
- GIVEN efek tetap aktif selama produksi WHEN pemain menyelesaikan n pelaksanaan THEN tambahan atau pengembalian Alchemy, tambahan EXP Jewelcraft dan EXP barang event masing-masing sama dengan n resep tunggal. Uji terpisah dan uji kedua bonus EXP bersama menurut FR-008.
- GIVEN barang quest terpasang dengan daya tahan cukup WHEN hasil `PELUANG_HEMAT` bergantian berhasil dan gagal THEN konsumsi bahan mengikuti satu undian per pelaksanaan dan barang aus per pelaksanaan, termasuk saat bahan dihemat.
- GIVEN target harian, mingguan, event dan permintaan pekerjaan Onee-sama masih terbuka WHEN pemain menyelesaikan satu aksi massal lintas profesi memakai masukan mitra selama musim THEN tiap target bertambah satu, satu kesempatan pameran terbuka dan satu undian cerita berlangsung. Uji juga saat ada tambahan hasil.
- GIVEN pekerjaan dasar massal pada tiap cabang selama musim WHEN aksi selesai THEN target harian dan event bertambah satu tanpa kenaikan target mingguan.
- GIVEN aksi massal gagal WHEN pemain memeriksa sasaran THEN tidak ada kenaikan target, kesempatan atau undian baru.
- GIVEN pekerjaan massal sudah menambah hitungan harian dan event WHEN pemain mengirim ulang permintaan setelah pergantian hari atau musim THEN tidak ada hitungan periode baru, kesempatan atau undian kedua, termasuk saat hadiah lama belum diambil.
- GIVEN dua permintaan pekerjaan Onee-sama cocok dengan satu aksi WHEN aksi itu berhasil THEN hanya permintaan yang berakhir paling dulu bertambah satu. Bila pemain memilih permintaan lain sebelum bekerja, hanya pilihan itu yang bertambah. Pengiriman ulang tidak menambah keduanya.
- GIVEN pemain sudah memilih satu permintaan WHEN ia menyelesaikan tiga pekerjaan yang cocok, termasuk setelah pindah kanal THEN ketiganya menambah permintaan itu. Uji lalu ganti pilihan, permintaan terpenuhi dan permintaan ditutup. Setelah permintaan pilihan berakhir, pekerjaan berikutnya kembali mengikuti permintaan yang berakhir paling dulu (USULAN).

### FR-075 · Kelayakan dan imbalan praktik

Sistem harus menilai satu unit penawaran sesuai tahap dan asalnya. Gunakan Discord setelah quest pemula dengan profesi aktif. FR-002–004 menguji biaya dan penyelesaian, FR-026 menguji pengikatan. Independensi akun menunggu OQ-030.

- Sumber: GAME-445, GAME-468, GAME-469, GAME-470, GAME-471, GAME-474
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-445, GAME-468, GAME-469, GAME-470, GAME-471, GAME-474
- GIVEN hasil graf profesi lain buatan mitra WHEN pembeli di bawah maksimum menyelesaikan praktik untuk tiap tahap THEN `EXP_SUMBER` pemain meningkat berurutan dari dasar, lintas profesi, lanjutan 1, 2 hingga 3. Tidak ada kemajuan resep, ujian, EXP profesi atau target graf.
- GIVEN pemain di level maksimum WHEN praktik sah selesai THEN biaya dan nasib unit mengikuti FR-004 tanpa level tambahan, uang atau hadiah pengganti EXP.
- GIVEN unit berasal dari profesi aktif pembeli, penawaran sendiri, penawaran bukan satuan atau alat yang tidak bisa dipakai WHEN pembeli memilih praktik THEN tiap kasus ditolak tanpa efek menurut FR-003. Uji pula ketiadaan profesi aktif.
- GIVEN pembeli telah menyetujui praktik sah WHEN energi atau saldo tidak lagi cukup saat penyelesaian THEN tidak ada efek praktik pada kedua pihak menurut FR-003. Uji tiap kekurangan setelah konfirmasi dan periksa bahwa penawaran tetap tersedia.
- GIVEN stok global sah kurang satu dari `STOK_SURPLUS` bila dapat dicapai WHEN satu unit sah dari server lain masuk sebelum konfirmasi dan tetap tersedia sampai penyelesaian THEN biaya turun menjadi `KERJA_SURPLUS` yang positif dan lebih kecil dari `KERJA_PRAKTIK`. Unit terpilih ikut dihitung.
- GIVEN stok di bawah ambang WHEN tambahan penawaran berbeda jenis, cabang, tahap atau tingkat tersedia THEN biaya biasa tetap berlaku. Uji setiap pembeda yang mungkin secara terpisah dan periksa ulang saat penyelesaian.
- GIVEN dua unit setahap buatan mitra, satu alat Blacksmith dan satu barang profesi lain WHEN pembeli menyelesaikan praktik dengan masing-masing dari keadaan awal yang sama THEN EXP pemain dari alat Blacksmith lebih besar, sedangkan biaya energi dan hitungannya mengikuti aturan yang sama (CR-021).

### FR-076 · Sketsa pribadi dan koleksi profil

Sistem harus membuka satu tempat per sketsa dan membatasi poin pada koleksi pemilik. FR-009 menguji kanal, FR-026 menguji pengikatan dan FR-039 menguji alat sukarela. Independensi akun menunggu OQ-030.

- Sumber: GAME-442, GAME-472, GAME-473, GAME-474, GAME-776, GAME-777, GAME-849
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-442, GAME-472, GAME-473, GAME-474, GAME-776, GAME-777, GAME-849
- GIVEN quest pemula selesai dan profesi aktif dengan persediaan kosong WHEN pemain membuat sketsa di Discord tanpa membeli barang THEN `POIN_SKETSA` masuk ke profil dan satu tempat kosong terbuka. Permintaan serentak yang sama dan pengiriman ulang hanya menghasilkan satu tempat dan satu biaya energi.
- GIVEN quest pemula belum selesai, profesi tidak aktif, energi kurang atau jeda kerja belum berakhir WHEN pemain meminta sketsa THEN tiap kasus gagal tanpa poin, tempat, biaya atau perubahan jeda.
- GIVEN tempat kosong belum diisi hingga berganti musim WHEN pemilik mengonfirmasi satu unit sah dari stok bebas THEN unit mengisi tempat semula dan menambah `POIN_ILUSTRASI` sesuai tahap sekali. Poin sketsa tetap. Uji setiap tahap.
- GIVEN unit buatan sendiri telah berpindah lewat perantara WHEN pemain berganti profesi lalu mencoba memajang kembali unit itu dari stok bebas THEN asal semula tetap menggagalkan pengisian tanpa poin atau ikatan.
- GIVEN poin sketsa dan ilustrasi sudah tercatat WHEN pemilik mencoba menukar atau memindahkan poin THEN kedua profil tetap tanpa perubahan saldo, stok atau poin.
- GIVEN sketsa, pengisian galeri atau penyerahan pameran sah WHEN kegiatan selesai THEN hanya poin koleksi terkait yang bertambah sebagai imbalan. Tidak ada upah, EXP, hadiah kerja atau kemajuan target graf. Poin pameran tidak membuka tempat galeri pribadi.
- GIVEN bahan pameran dari cabang yang diminta dibuat sendiri sebelum pindah profesi dan kembali melalui perantara WHEN ia menyerahkannya THEN tidak ada pemakaian bahan, alat atau kesempatan maupun poin. Uji juga asal tanpa pembuat atau tahap. Dengan bahan sah, alat yang tidak sah hanya menggugurkan bonus alat menurut FR-039.

### FR-077 · Paket dan batas penawaran global

Sistem harus memisahkan pasokan Toko dari paket pemain dan membatasi penawaran aktif per akun. Uji di kedua kanal sesuai FR-009 (OQ-021) dengan syarat harga FR-020.

- Sumber: GAME-155, GAME-521, GAME-522, GAME-523, GAME-525, GAME-526, GAME-532, GAME-537
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-155, GAME-522
- GIVEN pasar tanpa penawaran WHEN pemain dari dua server melihat pasar THEN daftar penjualan pemain kosong dan tidak ada pendapatan penjual. Barang umum tetap tersedia di Toko saja.
- GIVEN paket sah dari server lain WHEN pembeli melihat penawaran THEN ia melihat barang, jumlah, asal produksi, satu harga seluruh paket serta tingkat lanjutan dan mutu jika berlaku. Uji setiap tingkat dan barang tanpa kedua atribut.
- GIVEN stok cukup untuk satu paket dan tersedia ruang bagi dua penawaran WHEN penjual memasang paket yang sama dari dua kanal serentak THEN hanya satu paket terlihat di pasar dan stok hanya disisihkan sekali tanpa pendapatan bagi penjual.
- GIVEN tersisa satu tempat sebelum `BATAS_PENAWARAN` WHEN dua pemasangan berbeda bersaing lintas server THEN hanya satu paket aktif dan hanya stoknya yang disisihkan. Kirim ulang pemasangan yang berhasil tanpa menambah paket.
- GIVEN batas tercapai WHEN satu penawaran berakhir dan penjual memasang paket lain THEN tempat yang bebas dapat dipakai kembali sekali.
- GIVEN penjual menawarkan barang yang dibeli dari Toko WHEN pembeli melihat penawaran THEN label Toko tampil, termasuk setelah tumpukannya dipecah atau berpindah pemilik.

### FR-078 · Persetujuan dan akhir penjualan

Sistem harus menyerahkan paket yang disetujui hanya selama penawaran sah. Gunakan pelunasan FR-018, potongan FR-020 dan pemeriksaan ruang FR-025. Penelusuran melalui perantara tidak memutuskan hubungan akun (OQ-030).

- Sumber: GAME-522, GAME-523, GAME-524, GAME-527, GAME-528, GAME-529, GAME-531, GAME-532, GAME-533, GAME-534, GAME-535, GAME-536, GAME-807
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-522, GAME-524, GAME-807
- GIVEN pembeli telah menyetujui paket WHEN harga atau barang berubah, jumlah tidak lagi cukup, barang telah terjual atau hilang kelayakan dagangnya THEN penyelesaian lama gagal tanpa efek pada setiap kasus. Uji pula upaya membeli sebagian.
- GIVEN penawaran aktif dan saldo penjual cukup WHEN penjual mencoba membeli paketnya sendiri, termasuk dari server lain THEN sistem menolak tanpa pembayaran, potongan atau penjualan untuk acuan FR-085. Stok tetap disisihkan dan pemain lain masih dapat membeli paket itu.
- GIVEN paket masih tersedia WHEN pembelian selesai sesaat sebelum akhir `MASA_PENAWARAN` THEN pembeli menerima seluruh paket sekali menurut FR-018. Pembuat, tahap dan kondisi tiap unit tetap. Ulangi dengan kiriman sama dari kanal lain.
- GIVEN paket belum laku WHEN pembelian tiba tepat pada akhir masa atau sesudahnya THEN stok bebas kembali ke penjual satu kali tanpa pembayaran atau potongan, termasuk setelah layanan dimulai ulang.
- GIVEN unit terakhir sedang ditawarkan WHEN pembelian, penarikan dan jual beli langsung bersaing THEN jika pembelian menang, kedua aksi lain gagal. Jika penarikan menang, hanya unit yang sudah bebas dapat dijual langsung. Tidak ada penyerahan atau pembayaran kedua.
- GIVEN penawaran lama masih aktif WHEN pembekuan salah satu pihak berlaku sebelum pembelian THEN transaksi gagal bagi keduanya tanpa efek. Uji pembekuan sesudah pelunasan secara terpisah, hasil yang sudah selesai tetap tercatat.
- GIVEN unit kembali ke pembuat melalui perantara WHEN pemilik memasang ulang lalu menjualnya kembali THEN pembuat tetap sama, tanpa bukti penggunaan lanjutan atau hadiah produksi baru pada setiap perpindahan.

### FR-079 · Jatah barang umum

Sistem harus membatasi penjualan barang umum dari sistem per pemain per hari. FR-021 menguji pembayaran. Harga wajar ialah harga dasar biaya produksi pada OS-ECO-001 §4.

- Sumber: GAME-525, GAME-537, GAME-538, GAME-539, GAME-540, GAME-553
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-538, GAME-539, GAME-540, GAME-553
- GIVEN stok pemain kosong WHEN pemain membeli bahan mentah, bahan olahan atau barang habis pakai di Toko THEN tiap unit berharga `HARGA_SISTEM`, setara hasil dasar dan tanpa pembuat pemain. Toko tidak menawarkan perlengkapan atau struktur.
- GIVEN sisa `JATAH_BELI_SISTEM` satu unit WHEN dua pembelian satuan bersaing lintas server THEN hanya satu berhasil dan hanya satu harga keluar dari ekonomi. Pembelian berikutnya gagal tanpa efek sampai hari baru menurut FR-059.
- GIVEN barang Toko tersedia WHEN pemain menyodorkannya sebagai masukan lanjutan, ujian, boss, Mahakarya atau permintaan Onee-sama THEN tiap upaya gagal tanpa konsumsi atau imbalan.
- GIVEN pemain menawarkan barang di luar permintaan Onee-sama WHEN ia mencoba menjualnya kepada sistem THEN sistem tidak mengambil barang atau membayar pemain.
- GIVEN harga dasar biaya produksi tiap jenis barang tersedia WHEN peninjau membandingkan harga per unit THEN `HARGA_SISTEM` tepat dua kali harga dasar jenis yang sama. Pecahan dibulatkan ke atas.

### FR-080 · Penawaran lelang dan dana tertahan

Sistem harus membuka lelang lintas server dan menahan dana penawar tertinggi. FR-032 menguji jenis barang.

- Sumber: GAME-048, GAME-541, GAME-542, GAME-543, GAME-544, GAME-546
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-542, GAME-543, GAME-544, GAME-546
- GIVEN barang langka berefek bebas ikatan WHEN penjual membuka lelang dengan harga awal pilihannya THEN pemain server lain dapat menawar berdasarkan harga tersebut selama `DURASI_LELANG`. Tanpa perpanjangan, tenggat awal sama dengan waktu pembukaan ditambah durasi itu.
- GIVEN belum ada penawar WHEN tawaran pertama satu satuan di bawah atau tepat pada harga awal THEN hanya tawaran tepat pada harga awal diterima dan dananya disisihkan. Tawaran pertama di atas harga awal juga diterima.
- GIVEN dua penawar mengajukan nilai sama di atas tawaran tertinggi WHEN sistem menerima keduanya berurutan THEN penawar yang lebih dahulu diterima memimpin. Tawaran kedua dan setiap tawaran lebih rendah ditolak tanpa menahan dana atau memperpanjang tenggat. Balik urutan penerimaan untuk memeriksa pemenang.
- GIVEN lelang aktif WHEN pemilik menawar sendiri atau mencoba menarik lelang setelah ada penawar THEN setiap upaya gagal tanpa perubahan barang, dana, penawar atau tenggat.
- GIVEN dana sebesar tawaran tertinggi sudah disisihkan WHEN tawaran sah yang lebih tinggi masuk jauh sebelum jendela akhir THEN seluruh dana lama langsung bebas, hanya nilai tertinggi baru yang tertahan dan tenggat tetap.
- GIVEN dua penawar berbeda melampaui tawaran lama dengan nilai berbeda WHEN keduanya menawar serentak di luar jendela akhir THEN hanya dana sebesar tawaran terbesar yang tetap tertahan. Pengulangan tawaran yang sama tidak menahan dana kedua kali.
- GIVEN tenggat T dan rentang P sebesar `PERPANJANGAN_LELANG` WHEN tawaran sah tiba tepat pada T − P atau sesudahnya sebelum T THEN tenggat baru T + P, termasuk setelah kiriman yang sama diulang. Uji sesaat sebelum T − P dengan hasil tenggat tetap T. Gunakan tenggat terbaru untuk tawaran berikutnya.
- GIVEN pemain kekurangan saldo bebas untuk menutup tawaran pertama miliknya WHEN ia menawar THEN tidak ada penyisihan, pergantian penawar atau perpanjangan.

### FR-081 · Penutupan lelang

Sistem harus menyelesaikan lelang menurut penawar tertinggi pada tenggat akhir. FR-021 menguji penerimaan bersih dan potongan.

- Sumber: GAME-542, GAME-543, GAME-545, GAME-546
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-542, GAME-543, GAME-545, GAME-546
- GIVEN lelang tanpa penawar WHEN waktu berakhir dan penutupan diulang THEN penjual memperoleh kembali barang sekali tanpa penerimaan atau potongan.
- GIVEN ada satu penawar tertinggi dan kedua pihak bebas dari pembekuan WHEN tenggat akhir tercapai bersamaan dengan pemrosesan ulang penutupan THEN pemenang memperoleh barang sekali dan hanya uang yang disisihkan untuk harga akhir melunasi transaksi menurut FR-021.
- GIVEN tenggat akhir telah ditentukan WHEN tawaran lebih tinggi tiba tepat pada tenggat atau sesudahnya THEN pemenang tetap dan dana penawar baru tidak ditahan.
- GIVEN penjual, pemenang atau keduanya dibekukan pada tenggat akhir WHEN penutupan diproses ulang THEN barang dan uang tetap disisihkan tanpa biaya atau pergantian pemenang. Setelah pembekuan terakhir berakhir, sistem melunasi sekali menurut FR-021. Uji blokir permanen menurut FR-117.

### FR-082 · Pemasangan dan pengembalian bayaran

Sistem harus menyisihkan bayaran permintaan barang atau jasa hingga pemenuhan atau pengembalian. FR-009 menguji kanal pemasangan dan penarikan. FR-020 menguji harga terendah dan pengembalian bayaran.

- Sumber: GAME-547, GAME-548, GAME-549, GAME-550, GAME-556, GAME-558
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-547, GAME-548, GAME-549, GAME-550, GAME-556, GAME-558
- GIVEN peminta menetapkan jenis, tahap, jumlah dan bayaran WHEN ia memasang permintaan barang THEN pemain semua server melihat syarat yang sama, termasuk tingkat lanjutan dan mutu minimal bila berlaku. Seluruh bayaran keluar dari saldo bebas peminta tanpa pendapatan pemasok.
- GIVEN dua bayaran sah menurut FR-020 dan saldo bebas hanya cukup untuk salah satunya WHEN peminta memasang kedua permintaan serentak dengan ruang untuk keduanya THEN hanya satu aktif dan hanya bayarannya disisihkan. Uji saldo kurang satu satuan untuk setiap permintaan secara terpisah, tanpa penyisihan.
- GIVEN satu tempat tersisa hingga `BATAS_PERMINTAAN` WHEN dua permintaan sah bersaing lintas server THEN hanya satu aktif dan hanya bayarannya disisihkan. Pengiriman ulang tidak menambah permintaan.
- GIVEN batas permintaan sudah tercapai WHEN peminta menarik permintaan jasa atau `MASA_PERMINTAAN` tercapai THEN satu tempat kembali tersedia bersama seluruh bayaran. Untuk perbaikan, peminta kembali dapat memakai atau menjual alat yang masih layak.
- GIVEN permintaan perbaikan aktif WHEN peminta memeriksa kepemilikan dan mencoba menjual alat THEN peminta tetap pemilik dan penjualan gagal tanpa efek sesuai FR-023.

### FR-083 · Pemenuhan permintaan pemain

Sistem harus membayar pemenuh pertama yang menyerahkan seluruh barang atau menyelesaikan jasa. Terapkan potongan FR-020 dan syarat pekerja FR-038 untuk perbaikan.

- Sumber: GAME-547, GAME-548, GAME-549, GAME-550, GAME-556, GAME-559
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-547, GAME-548, GAME-549, GAME-550, GAME-556, GAME-559
- GIVEN barang sesuai jenis, tahap, jumlah dan tingkat WHEN pemasok menyerahkan seluruhnya tepat pada mutu minimal atau di atasnya THEN peminta menerima barang dan dana tersisih melunasi bayaran bersih sekali. Uji juga barang tanpa mutu.
- GIVEN permintaan masih aktif WHEN jenis, tahap atau tingkat berbeda, mutu kurang, jumlah hanya sebagian atau peminta sendiri mencoba memenuhi THEN tiap upaya gagal tanpa perubahan persediaan, dana atau permintaan.
- GIVEN dua pemasok memiliki stok yang sesuai WHEN mereka menyerahkan barang serentak lalu mengirim ulang THEN barang hanya berpindah dari pemasok pertama dan hanya ia menerima bayaran bersih. Stok pemasok lain tetap utuh.
- GIVEN penarikan bersaing dengan penyerahan barang atau penyelesaian jasa WHEN penarikan menang THEN seluruh bayaran kembali. Tidak ada penyerahan atau pemakaian energi dan bahan pekerja. Uji pula pemenuhan tepat saat masa habis dengan hasil sama.
- GIVEN pekerja menyelesaikan perbaikan atau peningkatan rumah sebelum penarikan WHEN peminta menarik permintaan THEN dana yang sudah membayar pekerja tidak kembali. Bahan dan energi pekerja hanya terpakai sekali menurut FR-038 atau FR-096.

### FR-084 · Pemberitahuan transaksi

Sistem harus mengikuti pilihan pemberitahuan tiap penerima secara terpisah.

- Sumber: GAME-551
- Prioritas usulan: Must
- Rilis: MVP
- Memuat USULAN: GAME-551
- GIVEN pemberitahuan aktif WHEN barang laku atau permintaan terpenuhi THEN penjual menerima pemberitahuan penjualan dan peminta menerima pemberitahuan pemenuhan sesuai kejadian.
- GIVEN salah satu penerima mematikan pemberitahuannya WHEN transaksi sejenis selesai untuknya dan untuk pemain lain yang masih mengaktifkannya THEN hanya pemain lain menerima pemberitahuan. Hasil transaksi keduanya tetap berlaku.

### FR-085 · Batas bawah hadiah uang Onee-sama

Sistem harus memeriksa hadiah uang per pemenuh pada saat pemasangan. Gunakan penjualan pasar dengan jumlah unit berbeda agar harga paket dapat dibedakan dari harga satuan.

- Sumber: GAME-554
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-554
- GIVEN tersedia sedikitnya `JUMLAH_ACUAN` penjualan sejenis WHEN pemilik memasang permintaan untuk sejumlah unit THEN batasnya sama dengan pembulatan ke atas dari nilai tengah harga satuan penjualan terakhir sebanyak acuan dikali unit wajib per pemenuh. Uji sampel genap dengan dua harga tengah berbeda, paket berisi beberapa unit, dan pecahan yang memberi hasil berbeda bila harga satuan dibulatkan dahulu.
- GIVEN pembelian paket biasa dan pembelian untuk praktik dengan harga sebelum dan sesudah potongan berbeda WHEN peninjau menghitung sampel THEN keduanya masuk dengan harga penuh sebelum potongan. Sisipkan pemenuhan permintaan pemain, lelang dan jual beli langsung yang lebih baru. Ketiganya tidak mengganti penjualan dalam sampel atau mengubah batas.
- GIVEN sampel memuat penjualan lebih lama dan barang yang berbeda jenis, tahap, tingkat atau mutu WHEN pemilik menentukan mutu minimal THEN hanya penjualan terakhir yang cocok persis dengan atribut yang berlaku dan mutu minimal itu masuk hitungan, meski mutu lebih tinggi boleh diserahkan.
- GIVEN penjualan yang cocok kurang satu dari acuan atau belum ada WHEN sistem memeriksa hadiah THEN batas sama dengan unit wajib dikali `HARGA_SISTEM` untuk barang Toko atau `HARGA_ACUAN` untuk barang lainnya.
- GIVEN batas diketahui WHEN pemilik memasang hadiah tepat sebesar batas lalu menguji satu satuan di bawahnya secara terpisah THEN hanya yang pertama diterima. Penolakan tidak memakai anggaran.
- GIVEN permintaan sah sudah aktif WHEN harga acuan naik sebelum penyerahan THEN hadiah semula tetap berlaku tanpa pengujian harga ulang.
- GIVEN 20 penjualan dengan harga satuan 20 WHEN satu penjualan terbaru berharga satuan 200 THEN batas untuk satu unit tetap 20.
- GIVEN penjualan acuan berasal dari beberapa pemain WHEN pembuat permintaan membuka pratinjau THEN jumlah penjual dan pembeli yang berbeda tampil.

### FR-086 · Kewenangan dan anggaran permintaan Onee-sama

Sistem harus memeriksa kewenangan, seluruh kuota hadiah dan batas pembuat saat pemasangan. Gunakan pengaman FR-006 untuk pemasangan dan pembatalan.

- Sumber: GAME-552, GAME-554, GAME-555, GAME-557, GAME-560, GAME-803, GAME-820
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-554, GAME-557, GAME-560
- GIVEN pemilik bot menentukan isi, hadiah, `KUOTA_PEMENUH` dan tenggat WHEN jumlah seluruh hadiah uang tepat menghabiskan sisa `ANGGARAN_ONEE_SAMA` pekan itu THEN permintaan aktif dan seluruh jumlah diperhitungkan sekali sebelum ada pemenuh.
- GIVEN dua pemasangan pemilik masing-masing muat tetapi bersama melampaui anggaran WHEN keduanya bersaing lalu dikirim ulang THEN hanya satu aktif. Uji pula satu pemasangan melampaui sisa satu satuan, tanpa pemakaian anggaran.
- GIVEN jatah pemilik habis WHEN pengelola event yang memenuhi jeda memasang hadiah uang tepat hingga `BATAS_HADIAH_EVENT` THEN permintaan diterima dari jatah terpisah. Kelebihan satu satuan ditolak tanpa efek.
- GIVEN hadiah berupa barang setara hasil dasar, alat bermutu tinggi, gelar atau kosmetik khusus WHEN pengelola event mencoba memasang tiap hadiah THEN sistem menolak tanpa memakai jatah atau memulai jeda. Dengan syarat lain sama, pemilik bot dapat memasangnya.
- GIVEN permintaan pengelola sebelumnya berakhir karena waktu, kuota atau pembatalan WHEN pengelola yang sama atau pengelola lain mencoba lagi sesaat sebelum dan tepat pada akhir `JEDA_EVENT` THEN hanya percobaan sejak jeda terpenuhi dapat membuka permintaan baru.
- GIVEN pengelola masih memiliki permintaan aktif WHEN pengelola yang sama atau pengelola lain mencoba memasang permintaan berikutnya THEN tidak ada permintaan kedua atau pengurangan jatah baru.
- GIVEN jeda bersama telah berakhir WHEN dua pengelola memasang permintaan serentak THEN hanya satu permintaan aktif dan hanya hadiahnya yang diperhitungkan.
- GIVEN pelaku tanpa hak atau staf tanpa alasan atau konfirmasi lengkap WHEN ia memasang atau membatalkan permintaan THEN tindakan gagal tanpa perubahan permintaan atau anggaran. Untuk tindakan sah, periksa pelaku dan tindakan pada riwayat termasuk milik pemilik bot.
- GIVEN permintaan aktif WHEN pembuat mencoba mengganti isi atau hadiah THEN syarat dan hadiah semula tetap.

### FR-087 · Kuota dan akhir permintaan Onee-sama

Sistem harus membatasi pemenuhan per pemain dan menghentikannya pada kejadian penutup pertama. FR-074 menguji hitungan massal dan FR-021 menguji penerbitan uang.

- Sumber: GAME-553, GAME-554, GAME-555, GAME-557, GAME-559, GAME-560
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-553, GAME-554, GAME-557, GAME-559, GAME-560
- GIVEN permintaan barang buatan pemain WHEN pemain menyerahkan seluruh barang sah THEN barang itu keluar dari peredaran dan satu hadiah terbit. Pengiriman ulang atau penyerahan baru oleh pemain sama tidak memakai barang atau kuota lagi.
- GIVEN permintaan sejumlah pekerjaan graf WHEN pemain masih kurang satu pekerjaan lalu menyelesaikan yang terakhir THEN ia baru berhak atas satu hadiah setelah jumlah terpenuhi.
- GIVEN pemilik bot atau staf memenuhi syarat barang WHEN ia mencoba ikut THEN kuota, barang dan hadiah tetap.
- GIVEN satu tempat tersisa WHEN beberapa pemain memenuhi serentak lintas server THEN hanya satu berhasil dan permintaan berakhir. Barang serta hak pemain lain tetap.
- GIVEN kuota belum penuh WHEN tenggat tercapai atau pembatalan sah mendahuluinya THEN pemenuhan berikutnya gagal tanpa efek. Hadiah terdahulu tetap pada penerima meski pembatalan diulang.
- GIVEN permintaan dengan hadiah barang WHEN pemain menerima barang setara hasil dasar atau alat bermutu tinggi THEN catatan mingguan untuk jenis terkait bertambah tepat sebanyak barang terbit, termasuk setelah pengiriman ulang.
- GIVEN permintaan menawarkan gelar atau kosmetik khusus WHEN pemenuhan sah selesai THEN penerima memperoleh hadiah tersebut dan barang khusus itu tidak tersedia untuk dibeli di tempat lain.
- GIVEN pembuat memilih EXP profesi, kelulusan, bahan langka atau barang langka berefek sebagai hadiah WHEN ia mencoba memasang permintaan THEN tiap pilihan gagal menjadi hadiah dan tidak menerbitkan hak tersebut.
- GIVEN alat yang sudah terpakai sekali WHEN pemain menyerahkannya untuk permintaan Onee-sama THEN ditolak tanpa memakai alat, kuota atau hadiah. Alat sejenis yang belum terpakai diterima.

### FR-088 · Persetujuan kedua pihak

Sistem harus membatasi persetujuan pada pertukaran yang diperiksa masing-masing pihak. FR-018 menguji pelunasan, saldo, ruang dan kirim ulang. Biaya penjual mengikuti FR-021.

Saat usulan berbayar dibuat, hitung C sebagai jumlah biaya produksi acuan seluruh unit. Harga terendah adalah bilangan bulat terkecil yang setelah dikurangi `BIAYA_TRANSFER` per pertukaran masih positif dan sekurang-kurangnya C × (1 + `UNTUNG_MINIMAL`). `UNTUNG_MINIMAL` bernilai 5%. Bulatkan harga terendah ke atas satu kali. Gunakan sampel FR-085 tanpa pembulatan antara.

- Sumber: GAME-290, GAME-554, GAME-561, GAME-562, GAME-563, GAME-564, GAME-565, GAME-567, GAME-568, GAME-569, GAME-571, GAME-576, GAME-580, OQ-100, OQ-113, OQ-118
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-290, GAME-554, GAME-564
- GIVEN resep menghasilkan beberapa unit WHEN penjual mengajukan sejumlah unit hasilnya THEN hitung setiap bahan yang habis pada tahap terendah yang sah untuk resep. Biaya per unit sama dengan total harga acuan bahan itu dibagi jumlah hasil resep. Uji pecahan yang mengubah batas bila dibulatkan per bahan atau per unit. Harga beli aktual, energi, keausan alat produksi dan mutu hasil tidak mengubah batas.
- GIVEN perlengkapan atau struktur bekas yang masih layak WHEN sistem menghitung batas THEN biaya per unit sama dengan biaya barang utuh dikali sisa daya tahan dibagi daya tahan penuh. Bandingkan dengan barang utuh dan barang yang tersisa satu pemakaian.
- GIVEN penjualan bahan yang cocok kurang satu dari `JUMLAH_ACUAN` WHEN usulan dibuat THEN sistem memakai `HARGA_SISTEM` untuk bahan Toko atau `HARGA_ACUAN` untuk bahan lainnya. Uji juga tanpa penjualan. Tepat saat sampel cukup, gunakan nilai tengah harga satuan sebelum potongan menurut FR-085.
- GIVEN biaya acuan positif WHEN penjual mengajukan harga tepat pada batas atau satu satuan di bawahnya THEN hanya harga pada batas lolos. Sistem menyebut harga terendah saat menolak, tanpa penyerahan, biaya atau pemakaian jatah transfer. Harga yang hanya menutup biaya produksi dan transfer juga ditolak. Gunakan contoh CR-009 sebagai data uji, dengan biaya acuan 100 dan biaya transfer 5. Harga 110 lolos, sedangkan 109 dan 105 ditolak.
- GIVEN hasil pekerjaan dasar, temuan atau barang lain tanpa bahan WHEN harga sama dengan `BIAYA_TRANSFER` atau lebih tinggi satu satuan THEN biaya produksi acuan nol dan hanya harga kedua lolos. Pada penolakan, sistem menyebut batas sebesar biaya transfer ditambah satu satuan.
- GIVEN harga tepat pada batas saat usulan dibuat WHEN harga acuan naik sebelum persetujuan atau sesudahnya sebelum pelunasan THEN usulan yang sama tetap dapat diselesaikan dengan harga semula tanpa pemeriksaan harga ulang. Usulan baru dengan harga itu ditolak bila di bawah batas baru.
- GIVEN harga sah menurut aturan pasar atau lelang meski di bawah batas jual beli langsung untuk barang berbiaya acuan setara WHEN pemain memakai jalur tersebut THEN sistem tidak menerapkan batas jual beli langsung. Uji pula hadiah ulang tahun yang sah menurut FR-090 tanpa bayaran atau biaya transfer.
- GIVEN mitra menolak usulan WHEN ia memilih alasan dari daftar pendek termasuk “tanpa alasan” THEN pilihan itu tercatat tanpa isian bebas dan tidak ada pertukaran. Untuk penolakan harga oleh sistem, periksa alasan sistem menurut SEC-005.
- GIVEN usulan lama telah ditolak WHEN kedua pemilik menyetujui usulan baru dan persetujuan lama dikirim ulang bersamaan THEN hanya pertukaran baru selesai menurut FR-018. Uji dengan barang dan saldo cukup untuk keduanya.
- GIVEN satu pihak belum setuju atau pihak ketiga mencoba menggantikannya WHEN mitra meminta penyelesaian THEN barang dan uang kedua pihak tetap.
- GIVEN persetujuan sudah ada WHEN salah satu pihak menolak atau mitra, jenis, kondisi, jumlah atau pembayaran berubah THEN persetujuan lama tidak dapat menyelesaikan pertukaran meski dikirim ulang. Uji tiap perubahan sendiri.
- GIVEN usulan tanpa barang, tanpa bayaran di luar hadiah ulang tahun atau berupa barter WHEN kedua pihak ingin bertukar THEN setiap usulan ditolak tanpa efek.
- GIVEN kesepakatan masih berlaku WHEN stok berkurang satu unit atau alat rusak total sebelum penyelesaian THEN tidak ada penyerahan sebagian, pembayaran atau pemakaian batas.
- GIVEN perlengkapan atau struktur gabungan bertahap yang boleh dijual WHEN penjual mengajukan harga THEN gunakan biaya resep satu barang pada tahap dan tingkat warisan GAME-290. Bandingkan dengan barang tunggal pada tahap dan tingkat itu. Jumlah masukan dan mutu hasil tidak mengubah biaya. Untuk barang bekas, kalikan biaya itu dengan proporsi daya tahan tersisa sebelum menghitung batas. Harga tepat pada batas lolos dan satu satuan di bawahnya ditolak.
- GIVEN hasil gabungan yang boleh dijual tidak mewarisi tahap WHEN penjual mengajukan barang itu saja THEN biaya produksi acuannya nol. Sistem menolak harga sebesar `BIAYA_TRANSFER` dan menerima harga satu satuan di atasnya.

### FR-089 · Batas harian dan asal barang

Sistem harus menghitung unit keluar per pengirim per hari tanpa menghapus asal. FR-019 menguji saldo bersama. Hubungan antar akun menunggu OQ-030.

- Sumber: GAME-566, GAME-570, GAME-572, GAME-573, GAME-574
- Prioritas usulan: Must
- Rilis: Post-MVP
- GIVEN pengirim sudah menyerahkan sebagian jatah WHEN penjualan langsung tepat menghabiskan sisa `BATAS_TRANSFER` THEN seluruh unit berpindah sekali. Dari keadaan awal yang sama, kelebihan satu unit menggagalkan seluruh penjualan tanpa efek.
- GIVEN penjualan langsung menyisakan satu unit `BATAS_TRANSFER` dan penerima masih boleh menerima dua unit WHEN pemberi menghadiahkan satu atau dua unit THEN hanya hadiah satu unit berhasil dan menghabiskan jatah pemberi sekali. Uji urutan sebaliknya dengan hadiah lebih dulu, lalu penjualan. Penolakan mempertahankan kedua jatah.
- GIVEN dua penjualan kepada mitra berbeda memerlukan sisa jatah yang sama WHEN pengirim menyelesaikannya serentak lintas server THEN hanya satu berhasil. Pengulangan tidak memakai jatah lagi dan jatah hari berikutnya mengikuti FR-059.
- GIVEN stok bebas hanya cukup untuk satu paket WHEN pemasangan pasar dan penyerahan langsung bersaing THEN hanya stok yang belum tersisih dapat berpindah langsung. Unit yang sudah berpindah tidak dapat terjual lagi oleh pengirim di pasar.
- GIVEN barang kembali melalui rangkaian akun dalam hari yang sama WHEN pengirim semula memeriksa barang dan mencoba melampaui sisa jatahnya THEN asal tetap dan batas yang terpakai tidak pulih. Rangkaian itu tidak memberi bukti kerja lanjutan, hadiah produksi atau hak bonus pemula baru.

### FR-090 · Hadiah dari beberapa pemberi

Sistem harus menghitung hadiah per penerima sepanjang hari ulang tahunnya. Gunakan tanggal yang sudah berlaku menurut FR-015 (OQ-078) dan larangan barang FR-032.

- Sumber: GAME-566, GAME-576, GAME-577, GAME-578, GAME-579, GAME-580
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-577, GAME-578, GAME-579
- GIVEN penerima belum mendapat hadiah WHEN pemberi mengirim satu tumpukan berisi dua unit sah THEN kedua unit berpindah tanpa bayaran atau biaya, menghabiskan jatah penerima dan mengurangi `BATAS_TRANSFER` pemberi dua unit. Uji barang berbiaya produksi positif.
- GIVEN penerima sudah menerima satu unit WHEN dua pemberi lain mengirim masing-masing satu unit sah bersamaan THEN hanya satu unit tambahan berpindah. Hanya pemberi yang berhasil memakai jatah. Kiriman ulang dan pemberian ketiga tidak mengubah stok atau jatah lagi.
- GIVEN jatah masih tersedia WHEN pemberi menawarkan uang, unit terikat, bahan langka atau barang wajib lelang THEN tidak ada perpindahan atau pemakaian jatah pada tiap kasus.
- GIVEN unit hadiah buatan penerima semula kembali melalui pemberi lain WHEN penerima memakainya sebagai masukan wajib buatan mitra THEN asal tetap dan pekerjaan gagal tanpa efek. Uji unit sejenis buatan mitra yang memenuhi FR-027 sebagai pembanding yang diterima.

### FR-091 · Persetujuan pernikahan lintas sesi

Sistem harus membentuk satu hubungan setelah kedua pemain menyetujui pasangan yang sama melalui Discord (FR-009).

- Sumber: GAME-601, GAME-604, GAME-607, GAME-608, GAME-611, OQ-113
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-601, GAME-604, GAME-607, GAME-608, GAME-611
- GIVEN dua pemain berbeda belum berpasangan WHEN pengirim mengajukan permintaan dan penerima belum menjawab THEN keduanya tetap dapat bermain tanpa status pasangan. Persetujuan penerima di sesi berikutnya membentuk hubungan yang sama di kedua profil sekali.
- GIVEN permintaan belum disetujui WHEN penerima menolak atau pengirim menariknya lalu persetujuan lama tiba THEN tidak ada hubungan yang terbentuk.
- GIVEN penerima menolak lamaran WHEN ia memilih “tanpa alasan” dari daftar pendek THEN sistem mencatat pilihan itu tanpa isian bebas. Bandingkan dengan penolakan otomatis atas lamaran yang tidak sah, yang mencatat alasan sistem menurut SEC-005.
- GIVEN pemain memilih dirinya sendiri atau pemain yang sudah menikah WHEN ia mengajukan permintaan dari server mana pun THEN permintaan gagal tanpa efek.
- GIVEN beberapa permintaan melibatkan salah satu dari dua calon pasangan WHEN persetujuan bersaing dan dikirim ulang THEN hanya pasangan sah pertama terbentuk. Semua permintaan lain yang melibatkan salah satunya gugur, termasuk yang mereka kirim sendiri.

### FR-092 · Profil dan hak pasangan

Sistem harus menampilkan hubungan tanpa memberi hak atas akun pasangan. FR-014 menguji akses endgame tanpa pasangan.

- Sumber: GAME-602, GAME-603, GAME-609, GAME-610, GAME-616
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-602, GAME-610, GAME-616
- GIVEN dua pemain tanpa uang atau barang WHEN keduanya menikah THEN kedua profil menunjukkan tanggal menikah dan tier yang sama tanpa biaya, hadiah uang, energi, diskon atau tambahan EXP pribadi maupun profesi.
- GIVEN salah satu pasangan berganti profesi WHEN masing-masing membuka profil mitra melalui hubungan di profil sendiri THEN tujuan tautan tetap benar dan profesi yang terlihat sesuai profesi aktif terbaru.
- GIVEN pasangan belum menyetujui transaksi WHEN pemain mencoba mengambil stok pasangan atau menyelesaikan pertukaran sendiri THEN kedua persediaan dan saldo tetap. Uji juga masukan buatan sendiri yang kembali lewat pasangan, syarat FR-027 tetap berlaku.
- GIVEN pemain belum ikut pencurian WHEN ia menikah dengan peserta THEN ia tetap tidak ikut. Uji terpisah upaya menyasar pemain tanpa pasangan yang tidak ikut atas dasar pernikahan orang lain, tanpa undian atau transfer.

### FR-093 · Kontribusi harian dan tier pernikahan

Sistem harus memisahkan kontribusi kedua pasangan dari progres pribadi. FR-045 menguji latihan. Besar kontribusi per `work` menunggu Phase 7.

- Sumber: GAME-381, GAME-613, GAME-614, GAME-615, GAME-616
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-614, GAME-615, GAME-616
- GIVEN kedua pasangan masih memiliki jatah WHEN masing-masing menyelesaikan `work` serentak lalu mengirim ulang THEN EXP pernikahan memuat satu kontribusi per pekerjaan. Upah serta EXP pribadi dan profesi masing-masing sama dengan pekerjaan setara tanpa pasangan.
- GIVEN salah satu pasangan sudah mencapai `JATAH_EXP_NIKAH` WHEN keduanya bekerja lagi THEN hanya pekerjaan mitra yang masih memiliki jatah menambah EXP pernikahan. Uji kembali pada hari baru, masing-masing dapat berkontribusi lagi.
- GIVEN EXP atau usia pernikahan masih di bawah syarat tier berikutnya WHEN hanya syarat lainnya terpenuhi THEN tier dan hak hiasan tetap. Uji setiap urutan.
- GIVEN usia pernikahan kurang satu hari dari `USIA_TIER` dan EXP cukup WHEN waktu berganti ke pukul 00.00 WIB THEN usia bertambah satu dan tier naik sekali meski pasangan tidak bekerja. Uji juga pernikahan sesaat sebelum pergantian hari, dengan usia bertambah satu pada pergantian itu.
- GIVEN satu syarat sudah terpenuhi WHEN syarat terakhir tepat mencapai `AMBANG_TIER` atau `USIA_TIER` THEN kedua profil menunjukkan tier baru yang sama dengan hiasan terbuka sekali. Hasil kerja dan uang tetap setara dengan keadaan sebelum kenaikan untuk aksi yang sama.

### FR-094 · Perceraian dan pernikahan berikutnya

Sistem harus mengakhiri hanya pernikahan yang dimaksud oleh pemohon.

- Sumber: GAME-605, GAME-606, GAME-612, GAME-617
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-605, GAME-606, GAME-612
- GIVEN pasangan tidak hadir WHEN salah satu pihak mengakhiri hubungan tanpa persetujuan mitra THEN kedua profil langsung kehilangan hubungan, EXP dan tier pernikahan itu. Uji pula kedua pihak mengakhiri serentak, hanya satu hubungan berakhir.
- GIVEN kedua pemain memiliki aset dan riwayat pertukaran selesai WHEN mereka bercerai THEN saldo, barang, rumah, progres pribadi dan hasil pertukaran masing-masing tetap tanpa pungutan atau pembagian.
- GIVEN pemain menikah lagi dengan orang yang sama atau berbeda WHEN permintaan perceraian lama dikirim ulang THEN hubungan baru tetap aktif dengan tier awal dan tanpa warisan EXP pernikahan lama.

### FR-095 · Rumah dasar dan pajangan permanen

Sistem harus memisahkan fungsi rumah dari produksi. FR-034 menguji batas dan konsumsi perabot.

- Sumber: GAME-641, GAME-652, GAME-659
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-641, GAME-659
- GIVEN rumah dasar dan satu perabot sah WHEN pemilik memakai rumah lalu memasang perabot THEN pajangan terlihat pada profil tanpa biaya peningkatan atau perubahan tingkat rumah.
- GIVEN pajangan sudah terpasang WHEN pemilik berganti profesi, meningkatkan rumah atau mengalami pencurian THEN tiap kejadian mempertahankan satu pajangan di rumah yang sama tanpa mengembalikan unit dagang.
- GIVEN rumah sudah ditingkatkan WHEN Miner atau Blacksmith mengganti struktur wajib dengan rumah THEN produksi gagal tanpa efek. Dengan struktur sah, pemain tanpa peningkatan dan tanpa pencurian tetap dapat bekerja hingga endgame menurut FR-014 dan FR-035.

### FR-096 · Persetujuan biaya dan pekerjaan Builder

Sistem harus memeriksa persetujuan pemilik untuk satu tingkat tujuan dan persetujuan Builder atas bahannya. Bayaran jasa mengikuti FR-083, FR-021 menguji biaya terpisah.

- Sumber: GAME-642, GAME-650, GAME-653, GAME-657
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-642, GAME-650, GAME-653, GAME-657
- GIVEN permintaan sah dan kedua pihak setuju WHEN Builder aktif menyelesaikan jasa THEN ia menghabiskan `JUMLAH_MASUKAN` dari masing-masing hasil Pemotongan kristal dan Peracikan pengikat miliknya. Energi dan jeda kerja hanya berlaku bagi Builder menurut FR-058 dan FR-060.
- GIVEN pemilik belum menyetujui biaya tujuan atau Builder belum menyetujui bahan WHEN pekerjaan diajukan THEN setiap kasus gagal tanpa efek. Uji pula pelaksana dengan profesi aktif lain.
- GIVEN bahan salah satu jalur kurang, saldo bebas kurang dari `BIAYA_RUMAH`, energi kurang atau jeda Builder masih aktif WHEN Builder mencoba memenuhi permintaan THEN setiap kasus gagal tanpa pembayaran, pemakaian bahan atau energi maupun perubahan tingkat dan jeda.
- GIVEN tingkat berubah sejak persetujuan atau sudah mencapai `TINGKAT_RUMAH_MAKSIMUM` WHEN pekerja mencoba memakai persetujuan itu THEN jasa gagal tanpa efek.
- GIVEN dua pekerja bersaing untuk tingkat terakhir WHEN keduanya menyelesaikan peningkatan lalu mengulanginya THEN rumah mencapai maksimum satu kali dengan satu biaya rumah dan satu pelunasan jasa. Hanya pemenang memakai bahan dan energi.

### FR-097 · Dampak peningkatan rumah

Sistem harus menerapkan tingkat baru hanya pada tampilan dan pemeriksaan rentang rumah.

- Sumber: GAME-641, GAME-642, GAME-653
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-641, GAME-642, GAME-653
- GIVEN rumah masih di bawah maksimum WHEN peningkatan sah selesai THEN tampilan dan tingkat untuk pencocokan mengikuti tingkat tujuan tanpa struktur baru, kelulusan, perabot, peningkatan bengkel pribadi atau aktivasi pencurian.
- GIVEN dua rumah semula tepat di batas kecocokan WHEN rumah yang lebih tinggi meningkat hingga selisih melewati batas THEN pasangan itu tidak lagi cocok. Pemasangan perabot atau peningkatan bengkel saja dari keadaan awal tidak mengubah kecocokan.

### FR-098 · Keikutsertaan dan saldo bebas

Sistem harus memisahkan cadangan peserta dari saldo yang dapat dibelanjakan. FR-019 menguji saldo total.

- Sumber: GAME-645, GAME-649, GAME-656, GAME-843
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-645, GAME-649, GAME-656, GAME-843
- GIVEN saldo bebas tepat `CADANGAN_RUMAH` WHEN pemain setuju ikut dan mengirim ulang THEN seluruh jumlah disisihkan sekali. Pembelian dengan kewajiban positif gagal tanpa efek. Uji saldo kurang satu satuan sebelum ikut, tanpa keikutsertaan atau penyisihan sebagian.
- GIVEN peserta keluar secara sukarela WHEN ia mengulang penarikan THEN hanya cadangan miliknya yang masih tersisa menjadi bebas sekali tanpa tambahan uang.
- GIVEN pemain baru saja rugi WHEN ia mencoba ikut lagi tanpa persetujuan baru atau tanpa cadangan penuh THEN status tetap nonpeserta. Persetujuan baru dengan dana cukup menyisihkan cadangan penuh sekali.
- GIVEN saldo bebas hanya cukup untuk salah satu dari pembelian, biaya peningkatan yang bayarannya telah disisihkan atau cadangan WHEN ketiganya bersaing THEN hanya satu berhasil dan saldo bebas tidak negatif. Jika jasa gagal, Builder tidak kehilangan energi atau bahan. Uji tiap aksi sebagai pemenang.

### FR-099 · Kelayakan kedua peserta

Sistem harus memeriksa kedua pihak sebelum mengundi. FR-014 menguji perlindungan sasaran dan FR-069 menguji selisih level.

- Sumber: GAME-643, GAME-644, GAME-647, GAME-651
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-643, GAME-647, GAME-651
- GIVEN kedua peserta melewati perlindungan awal WHEN selisih mutlak level dan rumah tepat `RENTANG_LEVEL` dan `RENTANG_RUMAH` THEN percobaan sah. Uji kedua arah dan kelebihan satu pada salah satu batas, tanpa undian, transfer atau pemakaian jatah pada kasus berlebih.
- GIVEN penyerang masih dilindungi sebagai pemain baru, memilih diri sendiri atau salah satu pihak tidak lagi ikut WHEN serangan diajukan THEN tiap kasus ditolak tanpa undian, transfer, jatah terpakai atau jeda baru.
- GIVEN `SALDO_MAKSIMUM` berlaku WHEN potensi penerimaan salah satu pihak melampaui batas termasuk cadangannya THEN serangan gagal sebelum undian tanpa transfer atau pemakaian jatah, meski pihak itu belum tentu menang. Uji masing-masing pihak dan penerimaan tepat pada batas yang diizinkan.

### FR-100 · Pembagian cadangan dan jatah penyerang

Sistem harus memindahkan hanya selisih `CADANGAN_RUMAH` dan `KOMPENSASI_RUMAH` dari pihak yang rugi. Kendalikan hasil undian `PELUANG_CURI`.

- Sumber: GAME-645, GAME-646, GAME-647, GAME-649, GAME-654, GAME-658
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-645, GAME-646, GAME-647, GAME-649, GAME-654, GAME-658
- GIVEN percobaan sah berhasil WHEN hasil diterapkan THEN sasaran otomatis keluar dengan kompensasi bebas dan penyerang menerima selisih. Cadangan pemenang, barang kedua pihak dan jumlah uang gabungan tetap.
- GIVEN percobaan sah gagal menurut undian WHEN hasil diterapkan THEN penyerang otomatis keluar dengan kompensasi bebas dan sasaran menerima selisih. Barang dan saldo di luar pembagian itu tetap.
- GIVEN satu percobaan tersisa hingga `BATAS_CURI_HARIAN` WHEN penyerang menang atau kalah lalu mengirim ulang THEN satu undian dan satu pembagian menghabiskan jatah terakhir. Percobaan baru hari itu gagal tanpa efek meski syarat lain kembali terpenuhi.
- GIVEN energi kerja habis WHEN peserta menyelesaikan percobaan sah THEN energi tetap dan tidak ada tambahan hitungan perdagangan atau pekerjaan graf.

### FR-101 · Perlindungan sasaran dan penarikan serentak

Sistem harus melindungi sasaran selama `JEDA_KORBAN` setelah setiap percobaan sah, termasuk saat penyerang kalah.

- Sumber: GAME-648, GAME-654, GAME-655, GAME-656
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-648, GAME-654, GAME-655, GAME-656
- GIVEN dua penyerang menyasar pemain yang sama serentak WHEN permintaan diproses lintas server THEN hanya percobaan sah pertama memakai jatah, membagi cadangan dan memulai satu jeda. Pengulangan tidak memperpanjangnya.
- GIVEN sasaran menang atau kalah dan telah memenuhi kembali syarat lain WHEN ia mencoba menyerang atau siapa pun menyasarnya sebelum jeda habis THEN setiap serangan gagal tanpa efek, termasuk oleh penyerang semula.
- GIVEN pemain memiliki jatah terpakai dan perlindungan aktif WHEN ia keluar lalu ikut lagi, meningkatkan rumah atau berganti server dalam hari yang sama THEN tiap tindakan mempertahankan jumlah yang terpakai dan akhir perlindungan.
- GIVEN jeda tepat berakhir WHEN serangan diajukan THEN hanya pasangan yang masih ikut dan memenuhi kedua rentang dapat melanjutkan. Uji kembali setelah layanan dimulai ulang.
- GIVEN penarikan peserta dan serangan bersaing WHEN penarikan selesai lebih dahulu THEN cadangan bebas dan serangan batal tanpa undian. Jika serangan selesai dahulu, penarikan hanya membebaskan sisa yang belum dikembalikan menurut FR-100.

### FR-102 · Langkah dan ujian lintas periode

Sistem harus mempertahankan langkah pemula dan kesempatan ujian saat periode berganti. FR-016 menguji uang pertama, FR-052 dan FR-070–071 menguji gerbang serta kelulusan.

- Sumber: GAME-683, GAME-687, GAME-688, GAME-695, GAME-705
- Prioritas usulan: Must
- Rilis: MVP
- Memuat USULAN: GAME-683, GAME-687
- GIVEN langkah pertama lunas tanpa pembelian WHEN hari dan minggu berganti sebelum pekerjaan dasar pertama selesai THEN hanya langkah terakhir tersisa. Saat berhasil, akses lintas profesi dan hadiah otomatis FR-016 serta FR-068 berlaku sekali meski penyelesaian diulang.
- GIVEN ujian terbuka dan percobaan sebelumnya belum memenuhi syarat WHEN peserta kembali setelah beberapa pergantian periode THEN ujian tetap tersedia tanpa hukuman. Bukti lengkap memberi lisensi dan EXP otomatis tanpa klaim terpisah.

### FR-103 · Pekerjaan untuk target berkala

Sistem harus memisahkan hitungan harian dan mingguan dari hak yang sudah diperoleh. FR-065 dan FR-074 menguji hasil tambahan dan produksi massal. FR-072 menguji peran quest dalam progres.

- Sumber: GAME-684, GAME-688, GAME-689, GAME-696, GAME-697, GAME-841
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-684, GAME-696, GAME-697, GAME-841
- GIVEN pasar kosong WHEN pemain hanya menyelesaikan pekerjaan dasar hingga `TARGET_HARIAN` THEN hak harian terbuka sekali tanpa kelulusan atau tambahan hitungan mingguan.
- GIVEN resep graf belum terbuka atau pekerjaan gagal WHEN pemain mencoba mencapai target terakhir hari itu THEN tidak ada tambahan hitungan atau hak. Uji juga `work` tanpa pekerjaan graf.
- GIVEN kedua target kurang satu WHEN pekerjaan lintas profesi atau lanjutan dengan seluruh masukan buatan mitra selesai THEN kedua target tercapai dan masing-masing membuka satu hak. Pengiriman ulang dan pekerjaan tambahan tidak membuka hak kedua pada periode yang sama.
- GIVEN pasokan lain buatan sendiri WHEN pekerjaan lintas profesi selesai dengan satu unit masukan buatan mitra atau satu alat mitra yang dipakai THEN hitungan mingguan bertambah satu pada tiap kasus. Alat mitra yang hanya tersimpan tidak cukup. Untuk pekerjaan lanjutan, satu unit wajib buatan sendiri tetap menggagalkan pekerjaan dan kedua hitungan tidak bertambah (FR-027).
- GIVEN pekerjaan lintas profesi sah hanya memakai masukan sendiri WHEN pekerjaan selesai THEN hanya target harian bertambah, tanpa kemajuan menuju `TARGET_MINGGUAN`.
- GIVEN target belum lengkap WHEN hari berganti di tengah minggu THEN hitungan harian mulai kembali tanpa pembayaran dan hitungan mingguan bertahan. Pada awal Senin kedua hitungan yang belum lengkap mulai kembali tanpa imbalan.
- GIVEN pekerjaan lama sudah dihitung WHEN pemain mengirimnya ulang pada hari atau minggu baru THEN target baru tidak bertambah meski hadiah lama belum diklaim.

### FR-104 · Pencairan hak harian dan mingguan

Sistem harus membayar tiap hak saat klaim pertama. Gunakan kanal FR-009, penerima EXP FR-068 dan jenis barang FR-032. Untuk profesi Legendary, periksa penyimpanan EXP menurut FR-071.

- Sumber: GAME-684, GAME-693, GAME-695, GAME-697, GAME-698, GAME-705
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-684, GAME-693, GAME-697, GAME-698
- GIVEN target belum tercapai WHEN pemain mengklaim THEN tidak ada EXP, barang atau pemakaian hak. Ketika target tercapai, hadiah tetap belum cair sampai klaim.
- GIVEN pekerjaan lintas profesi dengan pasokan campuran menurut FR-103 melengkapi target mingguan WHEN pemain mengklaim hak itu THEN ia memperoleh paket mingguan yang sama seperti ketika seluruh pasokan berasal dari mitra. Gunakan hasil undian yang sama.
- GIVEN hak lama belum diambil dan target periode baru juga tercapai WHEN pemain mengklaim kedua hak dalam urutan berbeda THEN setiap klaim membayar EXP sekali kepada pemain dan profesi yang aktif ketika target terkait tercapai (FR-068). Uji harian dan mingguan terpisah.
- GIVEN hak mingguan tersedia WHEN klaim sah bersaing lalu diulang THEN satu paket memuat `HASIL_LANGKA` unit bahan langka dan satu barang khas quest bila undian `PELUANG_LANGKA` berhasil. Jika undian gagal, bahan dan EXP tetap cair tanpa barang khas atau kesempatan kedua.
- GIVEN bahan langka quest mencukupi WHEN pembuat mencoba mengganti hasil wajib salah satu profesi dengan bahan tersebut pada Mahakarya THEN pembuatan gagal tanpa konsumsi. Dengan pasokan lengkap bahan hanya memenuhi kebutuhan tambahan.

### FR-105 · Ruang untuk hadiah quest

Sistem harus menolak penyelesaian sebagian ketika hadiah tidak muat. Uji hanya jika batas saldo atau kapasitas berlaku menurut OQ-040 dan OQ-041.

- Sumber: GAME-691
- Prioritas usulan: Must
- Rilis: Future
- Memuat USULAN: GAME-691
- GIVEN pembayaran langkah melampaui batas saldo WHEN pemain menyelesaikan langkah THEN langkah tidak selesai dan tidak ada pembayaran sebagian. Setelah saldo dapat menampung seluruhnya, percobaan ulang yang sah membayar sekali.
- GIVEN ruang tidak cukup untuk seluruh paket mingguan WHEN pemain mengklaim THEN EXP dan barang tidak cair sebagian. Setelah ruang cukup, klaim serentak memberi satu paket lengkap tanpa menggandakan hak.

### FR-106 · Urutan hadiah tujuh hari

Sistem harus membatasi rangkaian tujuh hadiah pada satu kali per akun. FR-016 menguji komponen uang serentak setelah `work` dan FR-013 menguji perpindahan server atau profesi. Klaim memakai kanal FR-009.

- Sumber: GAME-381, GAME-699, GAME-700, GAME-701, GAME-704
- Prioritas usulan: Must
- Rilis: MVP
- Memuat USULAN: GAME-701, GAME-704
- GIVEN pemain belum bekerja hari ini WHEN ia mengklaim sebelum bekerja atau setelah percobaan gagal THEN hadiah tidak cair dan urutan tetap.
- GIVEN pemain menyelesaikan satu pekerjaan graf hari ini WHEN ia mengklaim serentak lalu menyelesaikan pekerjaan kedua dan mengklaim lagi THEN hanya satu hadiah sesuai urutan `HADIAH_TUJUH_HARI` terbit. Uji juga hari yang hanya berisi `work` berhasil.
- GIVEN pekerjaan graf atau `work` berhasil menjelang pukul 00.00 WIB tanpa klaim WHEN pemain mengklaim tepat saat hari berganti THEN pekerjaan kemarin tidak membuka hadiah hari ini. Setelah bekerja lagi pada hari baru ia dapat mengklaim hadiah berikutnya sekali. Bandingkan dengan klaim sah sesaat sebelum hari berganti.
- GIVEN beberapa hari berlalu tanpa aktivitas WHEN pemain bekerja lalu mengklaim pada hari aktif berikutnya THEN pemain menerima hadiah berikut dalam urutan tanpa kehilangan atau merangkap hari.
- GIVEN pemain telah mengklaim pada tujuh hari berbeda WHEN ia memulai ulang lalu memenuhi syarat kerja hari lain THEN tidak ada rangkaian kedua, uang, barang atau alat awal baru.
- GIVEN klaim sah pada tiap hari WHEN pemain membandingkan keadaan sebelum dan sesudah klaim THEN hanya uang dan barang setara hasil dasar sesuai hari itu yang bertambah, tanpa EXP, lisensi, bahan langka atau barang langka berefek.
- GIVEN pemain sudah menyelesaikan satu pekerjaan graf atau `work` hari ini WHEN ia mengklaim di situs THEN hadiah yang cair sama dengan hasil klaim di Discord, dan Discord menampilkan hadiah hari itu sudah diambil. Ulangi dengan kanal dibalik.
- GIVEN hadiah hari ini siap diambil WHEN klaim dari situs dan Discord masuk bersamaan THEN hanya satu hadiah terbit dan klaim lain tidak mengubah keadaan. Ulangi dengan masing-masing kanal sebagai pemenang.
- GIVEN pemain belum bekerja hari ini WHEN ia mengklaim di situs THEN hadiah tidak cair dan urutan tetap.

### FR-107 · Isi hadiah pertama menurut profesi

Sistem harus menyesuaikan isi hari pertama dengan profesi aktif saat klaim. FR-032 menguji larangan pemindahan dan penggabungan.

- Sumber: GAME-702, GAME-703, GAME-704
- Prioritas usulan: Must
- Rilis: MVP
- Memuat USULAN: GAME-703, GAME-704
- GIVEN Miner, Blacksmith, Jewelcraft atau Alchemy memenuhi syarat hari pertama WHEN klaim berhasil lalu diulang THEN hanya satu alat sederhana terikat bermutu terendah setara hasil dasar terbit, berupa penyangga untuk Miner, tungku untuk Blacksmith dan perlengkapan untuk dua profesi lain.
- GIVEN Builder memenuhi syarat hari pertama WHEN klaim berhasil dan diulang THEN ia memperoleh bahan satu kali sebagai pengganti alat.
- GIVEN pemain bekerja lalu berpindah profesi secara sah pada hari yang sama WHEN ia mengklaim hadiah pertama THEN hanya profesi aktif saat klaim menentukan isi. Uji pergantian dari Miner ke Builder dan sebaliknya. Pergantian setelah klaim tidak mengganti hadiah.
- GIVEN alat sederhana tersedia WHEN pemilik memilihnya sebagai masukan pekerjaan lanjutan THEN pekerjaan gagal tanpa pemakaian alat atau bahan, biaya energi maupun hasil.

### FR-108 · Pencapaian per ujian dan profesi

Sistem harus membedakan pencapaian ujian menurut profesi dan tingkat serta pengakuan Mahakarya menurut profesi. FR-012 menguji jalur EXP dan FR-050 menguji penggabungan seri.

- Sumber: GAME-721, GAME-722, GAME-725, GAME-727, GAME-729, GAME-731, GAME-732
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-721, GAME-722, GAME-725, GAME-727, GAME-731, GAME-732
- GIVEN pemain lulus ujian pertama suatu tingkat WHEN penyelesaian yang sama tiba serentak dari beberapa server THEN koleksi bertambah satu entri dan pemain memperoleh satu `EXP_SUMBER` achievement. Pisahkan imbalan ujian FR-068.
- GIVEN pemain sudah mendapat pencapaian ujian WHEN ia lulus tingkat berikutnya atau tingkat yang sama untuk profesi lain THEN tiap kelulusan baru memberi entri dan hak EXP tersendiri.
- GIVEN Mahakarya pertama satu profesi mendapat pengakuan WHEN pembuat, pemasok yang namanya tercantum dan pembeli lain yang hanya membeli pasokan memeriksa koleksi THEN hanya pembuat memperoleh pencapaian dan hak EXP tersebut. Karya pertamanya pada profesi lain memberi hak tersendiri.
- GIVEN pencapaian sudah tercatat WHEN pemain mengulang pembuatan dengan seri baru, pindah profesi, mengganti gelar atau mencapai pencapaian sama pada musim dengan tampilan baru THEN tidak ada entri atau EXP kedua untuk pencapaian semula.
- GIVEN pemain memiliki EXP achievement WHEN ia meminta akses tanpa lulus ujian atau mengganti pasokan wajib Mahakarya dengan hasil sendiri THEN setiap upaya gagal tanpa akses atau karya baru dan tanpa konsumsi.

### FR-109 · Gelar pilihan pada profil

Sistem harus menampilkan gelar pilihan pemilik tanpa mengubah pekerjaan atau menghapus pencapaian.

- Sumber: GAME-723, GAME-724, GAME-726, GAME-728, GAME-730
- Prioritas usulan: Must
- Rilis: MVP
- Memuat USULAN: GAME-723, GAME-724, GAME-726, GAME-728, GAME-730
- GIVEN pemain tidak mengikuti kompetisi WHEN ia memenuhi syarat gelar ujian Onee-sama lalu memasangnya THEN profil menampilkan gelar itu. Melepas dan memasangnya kembali mempertahankan pencapaian dan hak gelar.
- GIVEN profil sudah menampilkan gelar WHEN pemilik memilih gelar yang belum diperoleh THEN gelar sebelumnya tetap tampil dan koleksi tidak berubah.
- GIVEN syarat dan hasil undian pekerjaan sama WHEN pemain bekerja dengan dan tanpa gelar THEN hasil, harga, jeda dan EXP pekerjaan identik.
- GIVEN pemain sudah di level maksimal WHEN ia memperoleh pencapaian dan gelar baru lalu penyelesaian diulang THEN keduanya masuk koleksi sekali tanpa uang pengganti EXP.

### FR-110 · Jendela pekerjaan musiman

Sistem harus menghitung pekerjaan menurut waktu penerimaan selama `DURASI_EVENT`. FR-074 menguji produksi massal.

- Sumber: GAME-763, GAME-765, GAME-767, GAME-769, GAME-771, GAME-841
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-763, GAME-765, GAME-767, GAME-769, GAME-771, GAME-841
- GIVEN pekerjaan graf biasa berhasil WHEN aksi diterima tepat saat pembukaan atau sesaat sebelum penutupan THEN hitungan musim bertambah satu. Uji kedua cabang dasar serta pekerjaan lintas profesi dan lanjutan, termasuk hasil tambahan.
- GIVEN pekerjaan diterima sebelum pembukaan atau tepat saat penutupan WHEN pekerjaan selesai THEN hitungan musim itu tetap. Uji pula pekerjaan gagal atau dibatalkan selama musim.
- GIVEN target harian dan musim masing-masing kurang satu WHEN satu pekerjaan memenuhi keduanya THEN kedua hak terbuka dengan satu biaya kerja biasa, tanpa upah tambahan, kelulusan atau pengulangan EXP achievement.
- GIVEN pemain berpindah profesi atau server di tengah musim WHEN ia melanjutkan pekerjaan THEN hitungan lama bertahan dan pekerjaan sah berikutnya menambah satu. Hak yang sudah dipakai tidak terbuka lagi.
- GIVEN target belum lengkap WHEN musim tutup lalu pekerjaan lama dikirim ulang pada musim berikutnya THEN tidak ada hadiah sebagian atau pemindahan hitungan. Target harian baru juga tidak bertambah karena kiriman ulang.

### FR-111 · Paket penyelesaian musim

Sistem harus memberikan satu paket per pemain per event. Gunakan ikatan FR-032, jalur EXP FR-068 dan pemilihan gelar FR-109.

- Sumber: GAME-761, GAME-762, GAME-764, GAME-766, GAME-770, GAME-772, GAME-773, GAME-774
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-764, GAME-766, GAME-770, GAME-772, GAME-773, GAME-774
- GIVEN sisa satu pekerjaan menuju `TARGET_EVENT` dan ruang cukup WHEN penyelesaian sah tiba serentak lalu diulang THEN hanya satu paket berisi tampilan dan gelar musim itu, `EXP_SUMBER` pemain dan `HASIL_LANGKA` bahan tambahan Mahakarya terbit.
- GIVEN pemain mencapai target WHEN undian `PELUANG_LANGKA` berhasil THEN paket juga memuat satu barang langka berefek bermutu tinggi khas musim itu yang terikat. Pada hasil gagal, paket dasar tetap utuh tanpa barang tersebut.
- GIVEN bahan langka event sudah diterima WHEN pemilik mencoba mengganti bahan mentah atau olahan wajib graf dengannya THEN pekerjaan gagal tanpa konsumsi. Uji kebutuhan tambahan Mahakarya menurut FR-032 secara terpisah.
- GIVEN musim berikutnya memakai kembali efek lama WHEN pemain membandingkan dua musim THEN tampilan dan gelar berbeda. Gelar lama tetap dapat dipilih dan dilepas setelah penutupan tanpa mengubah hasil pekerjaan.
- GIVEN pemain di level maksimal WHEN ia mencapai target THEN koleksi dan barang tetap terbit tanpa uang pengganti EXP.
- GIVEN pemain melewatkan seluruh musim WHEN ia memenuhi syarat ujian dan quest mingguan secara terpisah THEN ujian tetap dapat diikuti dan klaim mingguan tetap memberi bahan langka.

### FR-112 · Penyerahan paket tertunda

Sistem harus mempertahankan hak atas paket utuh selama penyerahan tertunda. Uji keterbatasan ruang hanya jika kapasitas berlaku menurut OQ-041.

- Sumber: GAME-766, GAME-768, GAME-772, GAME-845
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-766, GAME-768, GAME-772, GAME-845
- GIVEN target tercapai tetapi seluruh isi tidak muat WHEN pemain mencoba menerima sebagian atau musim berakhir THEN tidak ada bagian paket yang cair dan hak lengkap tetap menunggu tanpa pekerjaan ulang.
- GIVEN ruang sudah cukup tetapi akun dibekukan sebelum penyerahan WHEN pemain mencoba menerima paket THEN hak tetap menunggu tanpa barang, koleksi atau EXP.
- GIVEN ruang cukup dan pembekuan bila ada telah dicabut WHEN penyerahan tertunda diproses serentak lalu diulang setelah penutupan THEN hanya satu paket lengkap musim asal terbit. Pencabutan pembekuan berikutnya tidak mengulang paket yang telah diterima.

### FR-113 · Kesempatan pameran per pekerjaan

Sistem harus memisahkan sketsa musim dan permintaan pameran dari hadiah event serta galeri pribadi. FR-074 menguji jumlah kesempatan massal.

- Sumber: GAME-775, GAME-777, GAME-849
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-775, GAME-777, GAME-849
- GIVEN musim aktif WHEN satu pekerjaan graf biasa berhasil dan dikirim ulang THEN profil musim memperoleh `POIN_PAMERAN` sekali untuk sketsa dan satu kesempatan opsional dengan satu cabang tetap dari Miner, Jewelcraft atau Alchemy. Uji kedua cabang tiap profesi dengan pilihan terkendali.
- GIVEN satu kesempatan belum dipakai WHEN pemain menyelesaikan pekerjaan graf biasa berikutnya THEN sketsa dan kesempatan berikutnya bertambah sendiri tanpa mengganti cabang permintaan pertama.
- GIVEN pemain menyelesaikan ujian, kegiatan koleksi atau resep tambahan Builder WHEN sistem menilai tiap aksi THEN tidak ada poin sketsa musim atau kesempatan baru dari aksi itu.
- GIVEN dua pemain mencapai target dengan pekerjaan setara WHEN hanya seorang mengikuti pameran THEN hitungan pekerjaan dan paket event tetap sama untuk hasil undian yang sama. Selisih poin pameran hanya terlihat pada koleksi musim terkait.

### FR-114 · Penyerahan bahan dan penutupan pameran

Sistem harus menerima satu kontribusi per kesempatan sebelum penutupan. FR-039 menguji alat sukarela dan FR-076 menguji asal bahan (OQ-030).

- Sumber: GAME-776, GAME-777, GAME-849
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-776, GAME-777, GAME-849
- GIVEN permintaan masih aktif WHEN pemain menyerahkan satu unit lanjutan tingkat 3 buatan mitra dari cabang yang diminta tanpa alat THEN satu unit habis dan hanya `POIN_BAHAN` bertambah. Uji bahan mentah, olahan dan barang habis pakai sesuai cabang.
- GIVEN bahan di bawah tingkat 3 atau tidak lagi tersedia WHEN pemain menawarkan bahan bersama alat sah THEN bahan, alat, cabang, kesempatan dan poin tetap. Alat saja tidak memberi poin.
- GIVEN dua penyerahan sah memakai kesempatan sama WHEN keduanya bersaing lintas server lalu diulang THEN hanya satu bahan habis dan satu pemberian poin berlaku. Dengan alat sah pada keduanya, hanya satu pemakaian alat dan satu bonus berlaku.
- GIVEN kesempatan belum digunakan WHEN penyerahan diterima tepat saat penutupan THEN kesempatan berakhir tanpa konsumsi, keausan atau poin tambahan. Uji terpisah sesaat sebelumnya, penyerahan sah masih diterima.
- GIVEN musim baru dimulai WHEN pemain mencoba menggunakan kesempatan lama THEN penyerahan gagal tanpa efek dan poin terdahulu tidak menambah koleksi musim baru atau tempat galeri pribadi.

### FR-115 · Pemeriksaan dugaan dan pembekuan sementara

Sistem harus membedakan pembekuan untuk pemeriksaan dari sanksi atas pelanggaran terbukti. Uji keputusan staf dengan bukti yang ditentukan sebelumnya. Akun berbeda dianggap pemain berbeda sampai pelanggaran terbukti (GAME-830).

- Sumber: GAME-543, GAME-801, GAME-804, GAME-806, GAME-807, GAME-814, GAME-815, GAME-825, GAME-827, GAME-828, GAME-830
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-543, GAME-801, GAME-804, GAME-806, GAME-807, GAME-814, GAME-815, GAME-825, GAME-827, GAME-828, GAME-830
- GIVEN hanya ada perdagangan timbal balik, koneksi voice lama, klik ganda atau golongan dugaan GAME-827 WHEN staf meninjau kejadian itu THEN kejadian saja tidak memicu sanksi otomatis atau menambah jumlah pelanggaran terbukti.
- GIVEN staf membuktikan kesengajaan menggandakan hadiah, mengambil hak berulang lewat akun ganda, memasok akun lain menurut GAME-825, menghindari batas transfer atau memalsukan keramaian demi temuan WHEN staf menilai tiap kasus sebagai pelanggaran THEN kasus dapat ditindak menurut FR-116. Cocokkan hak dan perolehan dengan catatan tindakan, termasuk upaya yang ditolak.
- GIVEN ada bukti nilai bermasalah masih dapat berpindah WHEN staf berwenang membekukan akun lalu pemain berpindah server THEN profil tetap dapat dibaca dan perubahan nilai oleh pemain tetap tertahan tanpa menghapus aset.
- GIVEN pembekuan dan pelunasan jual beli langsung bersaing WHEN pembekuan berlaku dahulu THEN kedua pihak mempertahankan uang dan barang tanpa biaya. Dalam urutan sebaliknya staf meninjau hasil akhir FR-018 tanpa pembatalan otomatis.
- GIVEN penjual atau pemenang dibekukan pada tenggat lelang WHEN staf memeriksa aset THEN barang dan dana tetap disisihkan menurut FR-081 dan SEC-008. Pembekuan tidak membatalkan lelang itu.
- GIVEN dugaan tidak terbukti dan tidak ada pembatasan lain WHEN staf mencabut pembekuan lalu mengulangi pencabutan THEN pemain dapat kembali bertransaksi tanpa menerima ulang hadiah terdahulu.

### FR-116 · Urutan sanksi dan eskalasi

Sistem harus menerapkan masa penangguhan menurut urutan pelanggaran terbukti. Gunakan FR-006 untuk pengesahan tindakan dan FR-115 untuk efek pembekuan.

- Sumber: GAME-802, GAME-805, GAME-806, GAME-815, GAME-819, GAME-824, GAME-829
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-806, GAME-815, GAME-819, GAME-829
- GIVEN pelanggaran biasa terbukti dengan dampak terukur WHEN staf menjalankan koreksi yang disetujui dan menjatuhkan sanksi pertama, kedua atau ketiga THEN hanya selisih terbukti dikoreksi dan `MASA_SUSPEND` masing-masing satu, tujuh atau tiga puluh hari. Kirim ulang keputusan yang sama tanpa menaikkan urutan atau memperpanjang masa.
- GIVEN keputusan penangguhan di tengah hari dan pemain berganti server WHEN ia bertransaksi sesaat sebelum lalu tepat pada akhir `MASA_SUSPEND` dengan setiap hari dihitung 24 jam penuh sejak keputusan THEN transaksi pertama ditolak dan transaksi kedua dapat berlangsung bila tidak ada pembatasan lain. Pergantian hari permainan tidak memperpendek sanksi. Pembekuan terpisah tetap berlaku hingga dicabut.
- GIVEN pelanggaran keempat atau berikutnya terbukti WHEN staf meneruskan kasus THEN pemilik bot menerima kasus untuk mempertimbangkan blokir permanen tanpa pemblokiran otomatis.
- GIVEN kasus keempat atau berikutnya menunggu keputusan pemilik WHEN pemain mencoba memindahkan nilai THEN akun tetap dibekukan. Bila pemilik memutuskan tidak memblokir, penangguhan berlangsung 30 hari penuh sejak keputusan itu. Uji akhir masa seperti di atas.
- GIVEN pelanggaran paling parah telah terbukti sejak kasus pertama WHEN staf meneruskan kasus langsung kepada pemilik THEN kasus dapat dinilai tanpa penangguhan terdahulu dan akun tetap dibekukan selama menunggu keputusan.
- GIVEN moderator menangani pelanggaran terbukti atau pemilik menangani dugaan yang belum terbukti WHEN pelaku mencoba memblokir permanen THEN status akun tetap pada kedua kasus.
- GIVEN satu kasus GAME-825 dengan dua akun pemasok atau lebih terbukti WHEN Owner mengesahkan sanksi dan mengirim ulang keputusannya THEN urutan pelanggaran akun utama naik tepat sekali dan masanya mengikuti urutan itu, berapa pun jumlah pemasoknya. Kasus GAME-825 berikutnya menaikkan urutan sekali lagi.

### FR-117 · Dampak blokir permanen pada pasar

Sistem harus menutup penawaran, permintaan dan lelang milik akun yang diblokir permanen. Untuk lelang yang tertunda pada tenggat, uji blokir penjual dan pemenang secara terpisah.

- Sumber: GAME-542, GAME-543, GAME-819, GAME-821, GAME-829, OQ-119
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-542, GAME-543, GAME-819, GAME-821, GAME-829
- GIVEN pemilik bot mengesahkan blokir atas pelanggaran terberat yang terbukti, atau atas akun pemasok yang terbukti menurut GAME-829, WHEN blokir berlaku THEN akun tetap diblokir setelah masa penangguhan biasa lewat dan penawaran serta permintaan terbukanya tidak dapat dipenuhi lagi.
- GIVEN lelang akun itu masih terbuka dengan penawar tertinggi WHEN blokir berlaku sebelum penutupan dan keputusan diproses ulang THEN lelang batal dan dana penawar kembali bebas tepat sekali tanpa pembelian atau potongan.
- GIVEN lelang tertunda karena pembekuan pada tenggat WHEN pemilik memblokir permanen pihak yang dibekukan THEN barang kembali kepada penjual dan seluruh dana kembali kepada pemenang tanpa potongan. Pengulangan penutupan tidak melunasi lelang atau mengembalikan aset lagi.
- GIVEN penjualan sudah lunas WHEN pemilik memblokir salah satu pihak THEN hasil penjualan dan entri semula tetap utuh.
- GIVEN lelang penjual aktif dengan penawar tertinggi yang telah melampaui tawaran lain WHEN pemilik memblokir permanen penawar tertinggi sebelum tenggat dan mengulang keputusan THEN tawaran itu gugur dan seluruh dananya bebas sekali. Tawaran lama tidak berlaku kembali. Barang tetap dalam lelang dengan harga awal dan tenggat terakhir yang sama. Tanpa tawaran baru, barang kembali sekali menurut FR-081.
- GIVEN lelang itu masih terbuka WHEN pemain lain menawar di luar jendela perpanjangan THEN gunakan syarat tawaran pertama FR-080. Satu satuan di bawah harga awal ditolak. Tepat pada harga awal diterima dan hanya dana baru itu yang disisihkan. Uji juga tawaran sah dalam jendela akhir menurut FR-080.

### FR-118 · Keluhan kehilangan dan banding

Sistem harus meneruskan keluhan dan banding dari perintah bot kepada peninjau yang sesuai. FR-006 menguji persetujuan penggantian.

- Sumber: GAME-805, GAME-818, GAME-822
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-822
- Pengajuan saat maintenance diuji pada FR-150 (CR-017).
- GIVEN pemain menjelaskan kehilangan uang atau barang melalui perintah bot WHEN moderator menilai keluhan layak dan meneruskannya THEN pemilik menerima kasus yang sama untuk diputuskan tanpa penggantian saat pengajuan.
- GIVEN belum ada moderator WHEN pemain mengajukan keluhan atau pemain yang ditangguhkan mengajukan banding THEN masing-masing langsung sampai kepada pemilik bot tanpa penggantian atau pencabutan sanksi otomatis.
- GIVEN pemain ditangguhkan dan masih dibekukan WHEN ia mengajukan banding saat hanya ada satu moderator THEN banding sampai langsung kepada pemilik bot.
- GIVEN terdapat beberapa moderator WHEN moderator yang membekukan akun mencoba meninjau bandingnya THEN ia tidak dapat menjadi peninjau banding itu.
- GIVEN banding masih ditinjau WHEN masa penangguhan berakhir THEN sanksi berakhir sesuai FR-116 tanpa tambahan waktu karena banding.
- GIVEN pelanggaran kedua sedang dikenai sanksi WHEN peninjau mengabulkan banding THEN sanksi itu berakhir dan pelanggaran keluar dari hitungan FR-116. Catatan pelanggaran dan keputusan tetap ada. Pelanggaran biasa berikutnya dikenai sanksi kedua. Uji juga pengabulan setelah masa berakhir dan pastikan pembatasan lain tetap berlaku.
- GIVEN akun diblokir permanen WHEN pemiliknya mengajukan banding lewat perintah bot THEN banding sampai kepada pemilik bot. Banding yang dikabulkan membuka blokir tanpa memasang kembali penawaran yang sudah ditarik. Banding kedua atas keputusan yang sama ditolak.

### FR-119 · Batas kewenangan staf

Sistem harus membatasi tindakan setiap peran. Uji tiap peran sendiri dengan pengaman FR-006 lengkap dan periksa aktivitas menurut §6.

- Sumber: GAME-802, GAME-803, GAME-809, GAME-816, GAME-817
- Prioritas usulan: Must
- Rilis: MVP sebagian
- GIVEN staf berwenang meninjau pemain WHEN ia mencocokkan profil, statistik dan ledger untuk akun yang sama THEN ketiga hasil merujuk akun tersebut. Gunakan FR-005, FR-149 dan FR-151 tanpa memberi semua peran hak baca yang sama.
- GIVEN pemilik bot telah mengangkat moderator WHEN moderator membaca log pemain lalu membatasi akun sementara THEN kedua tindakan dapat ditelusuri ke moderator dan akun yang benar. Pembuatan permintaan Onee-sama oleh moderator ditolak tanpa efek.
- GIVEN pengelola event dapat membuat permintaan menurut FR-086 WHEN ia mencoba membaca log pemain atau membatasi akun THEN sistem menolak keduanya tanpa mengungkap log atau mengubah hak.
- GIVEN staf mencoba menambah uang atau barang langsung tanpa koreksi sah WHEN sasarannya akun sendiri atau akun lain THEN saldo dan persediaan keduanya tetap.
- GIVEN log memuat tindakan sendiri dan tindakan orang lain WHEN staf mencoba mengubah atau menghapus salah satunya THEN setiap entri lama tetap identik dan percobaan tercatat terpisah.

### FR-120 · Pemulihan saat aset berpindah atau akun dibekukan

Sistem harus memulihkan selisih terbukti tanpa mengubah riwayat atau menerbitkan hak baru. FR-006 menguji kekurangan stok, kekurangan saldo dan persaingan koreksi.

- Sumber: GAME-808, GAME-810, GAME-811, GAME-812, GAME-813
- Prioritas usulan: Must
- Rilis: MVP
- Memuat USULAN: GAME-808, GAME-810, GAME-812, GAME-813
- GIVEN akun dibekukan WHEN pemilik menyetujui koreksi sah dan koreksi selesai THEN nilai pulih sesuai bukti tetapi pemain tetap tidak dapat membelanjakan atau memindahkannya.
- GIVEN selisih tidak dapat ditarik penuh setelah perpindahan berikutnya WHEN staf menelusuri transaksi lanjutan setelah penolakan FR-006 THEN riwayat memperlihatkan perpindahan semula hingga penerima berikutnya tanpa penarikan sebagian.
- GIVEN asal, tahap, seri dan kondisi barang hilang dapat dibuktikan WHEN koreksi persediaan sah selesai THEN unit yang pulih cocok dengan bukti tanpa seri baru, bukti kerja, kelulusan atau hak hadiah tambahan.
- GIVEN koreksi sebelumnya terbukti keliru WHEN koreksi lanjutan yang disetujui diproses ulang THEN hanya satu entri kompensasi tambahan menyesuaikan selisih. Entri semula dan parameter ekonomi tetap.

### FR-121 · Perubahan jeda permintaan pengelola event

Sistem harus membatasi pengecualian perubahan langsung pada `JEDA_EVENT`. FR-086 menguji jeda bersama serta pembatasan hadiah pengelola pada uang.

- Sumber: GAME-803, GAME-820, GAME-823
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-823
- GIVEN permintaan pengelola sedang aktif WHEN pemilik mengubah jeda dengan pengaman FR-006 tanpa CR THEN permintaan aktif tetap utuh dan riwayat mencatat tindakan pemilik. Uji pemasangan berikutnya menurut FR-086 dengan jeda baru sejak permintaan aktif berakhir.
- GIVEN jeda bersama sudah berjalan WHEN pemilik memperpendek atau memperpanjang `JEDA_EVENT` THEN semua pengelola tetap menunggu hingga akhir jeda lama. Uji sesaat sebelum dan tepat pada batas lama. Setelah permintaan berikutnya berakhir, hitung jeda bersama dengan nilai baru.
- GIVEN pengelola event atau moderator mencoba mengubah jeda WHEN perubahan diajukan THEN jeda tetap.
- GIVEN tidak ada CR yang disetujui WHEN pemilik mencoba mengubah `ANGGARAN_ONEE_SAMA` atau `BATAS_HADIAH_EVENT` secara langsung THEN kedua nilai tetap.

### FR-122 · Ikatan hadiah dalam penggabungan

Sistem harus mempertahankan ikatan hadiah meski pemain mencoba memakai perantara. FR-031–032 menguji syarat penggabungan dan perpindahan biasa.

- Sumber: GAME-846
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-846
- GIVEN hadiah terikat menjadi salah satu masukan WHEN penggabungan akan menghasilkan unit bebas atau mengakui hasil sebagai buatan pemain THEN seluruh masukan tetap utuh tanpa hasil atau seri baru.
- GIVEN pemilik mencoba menyerahkan hadiah itu untuk digabung oleh perantara WHEN kedua akun meminta penggabungan serentak THEN hadiah tetap pada penerima semula dan kedua akun mempertahankan masukan lainnya.

### FR-123 · Koreksi atas klaim dan transfer melingkar

Sistem harus menghitung selisih bersih tanpa menghidupkan kembali hak asal. Gunakan persetujuan FR-006 dan bukti FR-115. Pola transfer saja tidak membuktikan pelanggaran (OQ-030).

- Sumber: GAME-847, GAME-848
- Prioritas usulan: Must
- Rilis: MVP sebagian
- Memuat USULAN: GAME-847, GAME-848
- GIVEN hadiah telah diterima WHEN koreksi menarik uang atau barang lalu pemain mengulang klaim THEN hak tetap terpakai dan jatah tidak pulih. Uji juga jatah pemain dan server untuk temuan.
- GIVEN ada kekurangan terbukti pada paket yang sudah diterima WHEN dua pemulihan atas kekurangan yang sama bersaing THEN hanya selisih pulih sekali tanpa penerbitan paket atau hak baru.
- GIVEN staf membuktikan penghindaran batas lewat pencurian dan sebagian nilai sudah kembali melalui perantara WHEN koreksi yang disetujui selesai THEN jumlah yang ditarik sama dengan selisih terbukti setelah memperhitungkan perpindahan kedua arah dan pengembalian. Nilai yang sama tidak ditarik lagi dari perantara lain.
- GIVEN seluruh nilai yang dipermasalahkan telah kembali WHEN staf memeriksa selisih untuk koreksi THEN sisa nol dan tidak ada penarikan.

### FR-124 · Pembekuan kegiatan dan hak lintas server

Sistem harus memeriksa pembekuan bersama hak dan biaya kegiatan. FR-004, FR-026, FR-039, FR-054–055, FR-076 dan FR-113–114 menguji perebutan masing-masing sumber daya.

- Sumber: GAME-849
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-849
- GIVEN pemain siap melakukan `work` dengan latihan atau menyerahkan bahan pameran WHEN pembekuan berlaku lebih dahulu dari server lain THEN kegiatan gagal tanpa biaya, keausan, EXP atau poin. Kesempatan pameran tetap utuh. Uji pula sketsa dan pengisian galeri tanpa pembukaan atau pengisian tempat.
- GIVEN pembekuan sudah dicabut dan kesempatan pameran masih berlaku WHEN pemain menyerahkan bahan lalu mengulang aksi pemicu dari server lain THEN hasil dan biaya tetap sama dengan satu penyerahan tanpa kesempatan pengganti.

### FR-125 · Penghitungan keramaian per server

Sistem harus mengukur setiap `JENDELA_RAMAI` tanpa membaca isi pesan, mendengarkan percakapan atau merekam suara. Gunakan jendela berurutan yang tidak tumpang tindih. Lingkup rilis menunggu OQ-054.

- Sumber: GAME-902, GAME-904, GAME-905, GAME-916
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-904, GAME-905, GAME-916
- GIVEN waktu, pengirim dan status kehadiran diketahui WHEN isi pesan dan suara tidak tersedia THEN hitungan tetap dapat ditentukan dari aktivitas dan keikutsertaan saja. Periksa bahwa pengamatan dan log tidak memuat isi obrolan atau suara.
- GIVEN satu orang mengirim banyak pesan di beberapa kanal bersama bot WHEN satu orang lain mengirim pesan dalam jendela yang sama THEN jumlah pengirim berbeda naik dari satu menjadi dua. Pesan bot dan pengulangan tidak menambahnya.
- GIVEN dua orang berada di kanal yang sama sepanjang satu menit tanpa mute atau deafen WHEN menit selesai THEN server memperoleh satu menit voice. Kanal kedua yang memenuhi syarat bersamaan tidak menambah menit kedua.
- GIVEN hanya ada satu pasangan calon peserta WHEN keduanya terpisah kanal, hadir kurang dari semenit penuh, berada di kanal AFK atau salah satunya bot, mute atau deafen THEN menit itu tidak dihitung. Uji pembatasan oleh peserta dan oleh server secara terpisah.
- GIVEN satu menit sudah dihitung WHEN peserta keluar lalu masuk kembali THEN menit lampau tetap dihitung sekali.

### FR-126 · Perbandingan dengan riwayat setempat

Sistem harus menilai obrolan dan voice secara terpisah terhadap `RIWAYAT_RAMAI` jendela sebelumnya di server yang sama. Uji tiap jalur saat jalur lainnya sepi.

- Sumber: GAME-901, GAME-906, GAME-908, GAME-913, GAME-918
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-906, GAME-908, GAME-913, GAME-918
- GIVEN server baru dibuat oleh anggota server ramai WHEN jendela sebelumnya belum cukup THEN hitungan tersimpan tanpa kemunculan meski aktivitas positif.
- GIVEN riwayat lengkap dengan rata-rata positif dan kemunculan diizinkan WHEN rasio aktivitas positif jendela yang baru selesai terhadap rata-rata mencapai atau melampaui `AMBANG_RAMAI` THEN satu temuan muncul. Uji rasio lebih rendah tanpa kemunculan dan ubah riwayat server lain tanpa mengubah hasil.
- GIVEN rata-rata jalur nol dengan riwayat lengkap WHEN jendela berikutnya berakhir THEN aktivitas nol tidak memicu temuan dan aktivitas positif pertama memenuhi syarat.
- GIVEN `JATAH_TEMUAN_SERVER` habis WHEN jendela ramai berakhir sebelum pergantian hari THEN temuan tidak muncul. Hitungan jendela itu tetap memengaruhi rata-rata berikutnya, termasuk pada akhir pekan.

### FR-127 · Kemunculan dan kedaluwarsa temuan

Sistem harus membebankan kemunculan pada hari dan server asal. Gunakan pergantian hari FR-059.

- Sumber: GAME-901, GAME-903, GAME-907, GAME-909, GAME-910, GAME-911
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-903, GAME-907, GAME-909, GAME-910, GAME-911
- GIVEN sisa jatah server satu dan belum ada temuan terbuka WHEN obrolan dan voice memenuhi syarat bersamaan lalu penilaian diulang THEN hanya satu temuan terbuka bagi anggota server itu dan jatah menjadi nol meski belum ada pengambil.
- GIVEN kemunculan karena obrolan telah memakai jatah terakhir dan temuan sudah ditutup WHEN voice memenuhi syarat pada hari yang sama THEN tidak ada temuan kedua. Uji juga urutan sebaliknya.
- GIVEN server masih memiliki jatah dan temuan terbuka WHEN jendela ramai berikutnya lewat lalu temuan pertama ditutup THEN tidak ada kemunculan susulan atau potongan kedua untuk jendela yang terlewat.
- GIVEN temuan belum diambil WHEN klaim pertama tiba tepat pada akhir `MASA_TEMUAN` atau sesudahnya THEN temuan gugur tanpa barang, pemotongan jatah pemain atau pengembalian jatah server.
- GIVEN temuan masih terbuka saat hari berganti WHEN anggota berhasil mengambilnya sesaat sebelum kedaluwarsa pada hari baru THEN temuan asal tidak diterbitkan ulang. Jatah server hari baru tetap utuh dan jatah pemain hari baru berkurang satu.

### FR-128 · Perebutan dan batas pengambilan

Sistem harus menerima klaim sah pertama melalui slash command dengan `JATAH_TEMUAN_PEMAIN` global. Uji peralihan obrolan ke voice dan sebaliknya. Independensi akun menunggu OQ-030.

- Sumber: GAME-903, GAME-907, GAME-911, GAME-912, GAME-917, GAME-918
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-903, GAME-907, GAME-911, GAME-912, GAME-917, GAME-918
- GIVEN dua anggota memenuhi syarat WHEN mereka berebut satu temuan lalu mengulang klaim THEN hanya pemenang menerima barang dan memakai satu jatah. Uji masing-masing sebagai pengambil sah pertama.
- GIVEN sisa jatah pemain satu WHEN ia berebut dua temuan di server berbeda THEN hanya klaim sah pertama berhasil dan sisa menjadi nol. Temuan lain tetap tersedia bagi anggota lain.
- GIVEN pengambil telah keluar dari server asal, kehabisan jatah atau kekurangan ruang bila kapasitas berlaku (OQ-041) WHEN ia mendahului anggota yang memenuhi syarat THEN klaim pertama tidak memberi barang atau memotong jatah. Anggota berikutnya masih dapat menang.
- GIVEN jatah pemain habis WHEN ia pindah kanal, masuk kembali atau membuat server lalu mencoba klaim lagi pada hari yang sama THEN sisa tetap nol tanpa penerimaan baru.

### FR-129 · Barang temuan dan potret

Sistem harus memisahkan hasil dasar dari undian potret. FR-066 menguji spesialti. Uji jalur mandiri tanpa temuan bersama FR-070 dan FR-139.

- Sumber: GAME-907, GAME-914, GAME-915, GAME-918, GAME-919
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-907, GAME-914, GAME-915, GAME-918, GAME-919
- GIVEN syarat kemunculan terpenuhi WHEN sistem membuka temuan THEN sistem langsung mengundi jenis barang dan seluruh anggota server itu dapat melihat jenis yang sama sebelum klaim. Pembacaan ulang dan perebutan tidak mengubah jenis. Pemenang menerima jenis yang terlihat, terpisah dari undian potret.
- GIVEN klaim sah saat jeda kerja masih berjalan WHEN anggota menang THEN ia memperoleh `HASIL_TEMUAN` unit setara hasil dasar tanpa uang, EXP, bukti pemasok atau perubahan energi dan akhir jeda. Uji bahan mentah, olahan dan barang habis pakai.
- GIVEN pemenang menjual hasil biasa WHEN pembeli mencoba memakainya sebagai bukti pemasok ujian THEN ketiadaan pembuat pemain tetap berlaku dan ujian gagal tanpa konsumsi.
- GIVEN undian `PELUANG_POTRET` berhasil WHEN pemenang mengambil temuan THEN ia juga memperoleh satu potret untuk dipajang di profil. Pengiriman ulang tidak menggandakan potret atau mengulang undian. Jika undian gagal, hanya hasil biasa yang diterima.
- GIVEN potret dipajang WHEN pemain bekerja dalam kondisi yang sama seperti tanpa potret THEN biaya, hasil dan progres sama. Penjualan, lelang dan pemindahan potret ditolak tanpa efek.

### FR-130 · Keikutsertaan solo dan party

Sistem harus memeriksa setiap peserta saat pertarungan dimulai melalui slash command. Gunakan syarat keahlian FR-070. Lingkup rilis menunggu OQ-051 dan independensi akun menunggu OQ-030.

- Sumber: GAME-932, GAME-949, GAME-951, GAME-952, GAME-953, OQ-113
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-932, GAME-949, GAME-951, GAME-952
- GIVEN pemain memiliki profesi aktif, sedikitnya satu profesi Advance atau lebih tinggi dan pasokan sendiri WHEN ia memulai pertarungan solo tanpa pemasok hadir THEN pertarungan dapat dimulai tanpa anggota lain.
- GIVEN dua hingga `UKURAN_PARTY` pemain lintas server menyetujui ajakan dan menyiapkan pasokan pada waktu berbeda WHEN pembuat memulai setelah semua siap dan sebelum `MASA_PARTY` berakhir THEN party bertarung bersama. Uji kedua batas jumlah anggota dan permulaan sesaat sebelum tenggat.
- GIVEN satu anggota belum siap WHEN pembuat meminta mulai THEN pertarungan tidak dimulai dan tidak ada biaya. Uji hasil yang sama saat seluruh anggota siap tetapi anggota selain pembuat meminta mulai.
- GIVEN pemain menolak ajakan party WHEN ia memilih dari daftar pendek termasuk “tanpa alasan” THEN ia tidak bergabung dan pilihan tercatat tanpa isian bebas. Bila sistem menolak keikutsertaan karena akun sudah mengikuti party lain, catat alasan sistem menurut SEC-005.
- GIVEN satu pemain saja atau jumlah anggota melampaui batas WHEN peserta mencoba memulai sebagai party THEN pertarungan tidak dimulai dan tidak ada biaya.
- GIVEN satu akun menerima dua ajakan party serentak WHEN keduanya diproses dari server berbeda THEN akun itu masuk paling banyak satu party. Persetujuan ulang tidak menambah anggota.
- GIVEN party belum mulai WHEN `MASA_PARTY` habis THEN party bubar tanpa konsumsi, keausan, energi atau jeda bagi siapa pun. Uji party belum lengkap dan party lengkap yang sudah siap, termasuk permintaan mulai tepat pada tenggat.
- GIVEN satu anggota kehilangan kelayakan sebelum mulai WHEN pembuat memulai THEN pertarungan batal tanpa efek bagi seluruh peserta. Uji pula peserta solo tanpa profesi aktif.

### FR-131 · Pasokan peserta dan pembuat asal

Sistem harus memeriksa `JUMLAH_MASUKAN` unit per profesi dari persediaan tiap peserta. Gunakan riwayat gabungan FR-050 dan pembuat tercatat (OQ-030).

- Sumber: GAME-932, GAME-933, GAME-938, GAME-943, GAME-952
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-932, GAME-933, GAME-938, GAME-943, GAME-952
- GIVEN tiap peserta membawa bahan mentah Miner, perlengkapan Blacksmith, bahan olahan Jewelcraft, barang habis pakai Alchemy dan struktur Builder WHEN setiap unit merupakan hasil lintas profesi atau lanjutan mitra THEN pasokan diterima. Uji pilihan kedua cabang setiap profesi secara bergantian.
- GIVEN satu anggota kekurangan satu unit dari satu kategori WHEN anggota lain memiliki kelebihan kategori itu THEN pertarungan batal tanpa pemakaian siapa pun. Uji setiap kategori, unit yang sudah dijual dan hadiah tanpa tahap.
- GIVEN satu unit buatan peserta kembali melalui perantara WHEN peserta mencoba memakainya setelah perbaikan atau pindah profesi THEN pertarungan gagal tanpa efek.
- GIVEN hasil gabungan memiliki satu asal buatan peserta atau tidak memiliki tahap WHEN peserta memilih hasil itu THEN pertarungan ditolak tanpa efek. Dengan semua asal dari mitra dan tahap memadai, unit diterima.

### FR-132 · Biaya pertarungan dan kelayakan terakhir

Sistem harus membebankan biaya kepada setiap peserta yang bertarung. Uji menang dan kalah. Gunakan FR-033 untuk larangan penghematan, FR-060 dan FR-064 untuk jeda bersama dan efek Miner.

- Sumber: GAME-934, GAME-936, GAME-937, GAME-939, GAME-940
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-934, GAME-936, GAME-937, GAME-939, GAME-940
- GIVEN sisa tiap jatah yang berlaku tepat `ENERGI_AKSI` WHEN pertarungan dimulai THEN setiap sisa itu menjadi nol. Uji kedua jatah pada hari kerja dan hanya mingguan pada akhir pekan.
- GIVEN pasokan tepat cukup WHEN pertarungan selesai THEN tiap peserta kehilangan bahan mentah, bahan olahan dan barang habis pakai yang dipilih. Perlengkapan dan struktur masing-masing mengalami satu pemakaian menurut FR-036.
- GIVEN perlengkapan atau struktur masih memiliki satu pemakaian WHEN peserta bertarung lalu mencoba lagi dengan alat yang sudah tidak layak THEN hanya pertarungan pertama berjalan. Percobaan kedua tidak menghabiskan pasokan lain.
- GIVEN satu peserta kekurangan energi atau masih menjalani jeda meski hari berganti WHEN pertarungan diminta THEN tidak ada pertarungan, biaya, keausan, hadiah atau jeda baru bagi siapa pun.
- GIVEN kapasitas berlaku (OQ-041) WHEN ruang sesudah konsumsi tidak cukup bahkan untuk hadiah wajib THEN pertarungan batal tanpa efek. Jika seluruh kemungkinan hadiah muat hanya setelah konsumsi, syarat ruang terpenuhi.
- GIVEN spesialti aktif WHEN kemenangan dibandingkan dengan kemenangan tanpa spesialti pada undian sama THEN jumlah dan jenis hadiah tetap.

### FR-133 · Peluang menang dan kekalahan beruntun

Sistem harus menentukan satu hasil bersama untuk party dan menghitung tambahan peluang dari riwayat tiap pemain. Gunakan peluang dasar sesuai ukuran party (FR-136).

- Sumber: GAME-945, GAME-946, GAME-950
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-945, GAME-950
- GIVEN peluang menang akhir menurut `PELUANG_MENANG_BOSS` dan tambahan yang berlaku WHEN hasil undian berada di sisi menang atau kalah dari batas akhir THEN peserta solo menang atau kalah sesuai undian. Uji juga kedua hasil pada party dengan mutu dan riwayat seragam, seluruh anggota menerima hasil yang sama.
- GIVEN peserta solo dengan peluang belum mencapai maksimum WHEN hanya mutu perlengkapan atau hanya mutu struktur dinaikkan THEN undian di antara peluang lama dan baru berubah dari kalah menjadi menang.
- GIVEN mutu alat dan rentetan kalah anggota berbeda WHEN sistem menentukan peluang party THEN hitung dua rata-rata terpisah untuk pengaruh mutu dan tambahan akibat kekalahan. Sertakan semua anggota, termasuk yang nilainya nol. Tambahkan kedua rata-rata pada peluang dasar. Uji tiap pengaruh secara terpisah lalu bersama, dengan undian di kedua sisi batas. Menukar urutan anggota tidak mengubah hasil.
- GIVEN jumlah peluang dasar dan kedua tambahan mencapai atau melampaui peluang maksimum WHEN sistem menentukan hasil THEN peluang akhir sama dengan maksimum. Uji juga jumlah di bawah maksimum tanpa pemotongan.
- GIVEN pemain solo kalah berturut-turut WHEN peluang pertarungan berikutnya dibandingkan setelah tiap kekalahan THEN tambahan naik sebesar `TAMBAHAN_PELUANG` per kekalahan selama masih di bawah maksimum. Setelah kemenangan tambahan kembali nol.
- GIVEN anggota party memiliki riwayat kekalahan berbeda WHEN mereka menang bersama lalu masing-masing bertarung solo THEN tambahan peluang setiap anggota kembali nol. Jika party kalah, kekalahan itu menambah satu pada rentetan masing-masing.

### FR-134 · Hadiah dan batas kemajuan dari boss

Sistem harus membedakan bahan kemenangan dari barang berefek. Uji solo dan party, dengan asal serta hak dagang FR-032. Lingkup rilis mengikuti OQ-051.

- Sumber: GAME-931, GAME-935, GAME-941, GAME-944, GAME-948, GAME-950
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-935, GAME-941, GAME-944, GAME-948, GAME-950
- GIVEN peserta menang dan undian `PELUANG_LANGKA` gagal WHEN hasil diberikan THEN hadiah berupa bahan langka menurut `HASIL_LANGKA` dengan bagian sama bagi anggota party.
- GIVEN undian tambahan berhasil pada kemenangan solo WHEN hadiah diserahkan THEN pemain mendapat satu barang bermutu tinggi berefek khas boss selain seluruh bahan langka.
- GIVEN party menang WHEN sistem mengundi barang berefek sekali untuk seluruh party THEN setiap anggota menerima satu barang berefek khas boss bila berhasil dan tidak seorang pun menerimanya bila gagal. Pada kedua hasil, jumlah bahan langka sama bagi setiap anggota. Pengiriman ulang tidak mengulang undian atau pemberian.
- GIVEN peserta kalah WHEN hasil diselesaikan THEN tidak ada bahan kemenangan atau barang berefek.
- GIVEN pertarungan selesai WHEN pemain memeriksa saldo, EXP dan produksi THEN tidak ada upah, EXP atau hasil produksi profesi. Kemenangan tidak menambah target harian, event atau bukti ujian.

### FR-135 · Perebutan biaya dan pengulangan pertarungan

Sistem harus mencegah pemakaian ganda atas energi dan pasokan pertarungan.

- Sumber: GAME-942
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-942
- GIVEN sisa energi atau unit terakhir hanya cukup untuk satu aksi WHEN dua pertarungan atau satu pertarungan dan satu pekerjaan bersaing THEN hanya aksi sah pertama memakai sumber daya dan menghasilkan akibatnya. Peserta lain dalam party yang batal tidak menanggung biaya.
- GIVEN hasil menang atau kalah sudah ditentukan WHEN perintah yang sama dikirim ulang setelah layanan dimulai kembali THEN tidak ada undian kedua, perubahan tambahan peluang kedua, biaya atau hadiah tambahan. Uji pula pengulangan serentak oleh peserta.

### FR-136 · Perbandingan kesulitan dan hadiah boss

Sistem harus menyesuaikan kesulitan dan jumlah hadiah menurut ukuran party. Uji ini menilai parameter Phase 7 tanpa menetapkan lingkup rilis (OQ-051). Cara membandingkan laju hadiah menunggu OQ-114.

- Sumber: GAME-944, GAME-947, GAME-948
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-944, GAME-948
- GIVEN mutu dan riwayat kekalahan sama WHEN peninjau membandingkan pertarungan solo dan setiap ukuran party yang sah THEN peluang dasar menang dan jumlah hadiah cocok dengan parameter untuk jumlah peserta masing-masing. Satu peluang dan jumlah tetap untuk semua ukuran tidak memenuhi syarat.
- GIVEN parameter Phase 7 untuk tiap ukuran party WHEN peninjau memeriksa undian tambahan FR-134 THEN `PELUANG_LANGKA` mengikuti jumlah peserta pada satu undian bersama. Periksa hasil untuk setiap ukuran tanpa mengalikan jumlah undian dengan jumlah anggota.
- GIVEN biaya energi dan pasokan per pemain sama WHEN peninjau membandingkan rata-rata hadiah per peserta dengan memperhitungkan kekalahan THEN setiap ukuran party memberi rata-rata lebih tinggi daripada solo. Semua jenis hadiah tetap dapat diperoleh solo.

### FR-137 · Jenis Mahakarya dan jalur cabang

Sistem harus menerima satu jenis Mahakarya per profesi aktif bertingkat Legendary. FR-070 menguji lisensi pada profesi lain. Gunakan pasangan jalur FR-051 tanpa menetapkan cakupan rilis cabang (OQ-034).

- Sumber: GAME-967, GAME-968, GAME-969, GAME-976
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-969, GAME-976
- GIVEN pemain Legendary pada profesi aktif WHEN ia memilih masing-masing cabang secara bergantian dengan pasokan yang sesuai THEN kedua cabang menghasilkan jenis Mahakarya profesi itu. Uji kelima profesi dan tolak jenis profesi lain tanpa efek.
- GIVEN dua jalur wajib tepat mengikuti resep lanjutan cabang pilihan WHEN tiga profesi lainnya masing-masing memasok hasil salah satu cabang dan semua jalur memenuhi `JUMLAH_MASUKAN` THEN pilihan cabang ketiganya tidak menghalangi pembuatan.
- GIVEN satu jalur wajib salah cabang, satu profesi tidak ada atau satu jalur kurang satu unit WHEN pemain mengajukan karya dengan kelebihan pada jalur lain THEN setiap kasus gagal tanpa pemakaian, seri atau pengakuan. Uji juga ketiadaan mitra seprofesi.

### FR-138 · Asal pasokan Mahakarya

Sistem harus menilai pembuat asli dan tahap tiap unit meski satu mitra memasok beberapa profesi. Gunakan asal tercatat sesuai FR-050 (OQ-030).

- Sumber: GAME-968, GAME-973, GAME-976, GAME-980
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-973, GAME-976, GAME-980
- GIVEN satu mitra menghasilkan pasokan beberapa profesi pada tahap lintas profesi atau lanjutan WHEN pembuat memakai unit itu termasuk dari profesinya sendiri THEN sistem menerima pasokan mitra tanpa menuntut pemasok berbeda per profesi.
- GIVEN satu unit dibuat sendiri sebelum pindah profesi WHEN unit kembali melalui perantara atau telah diperbaiki mitra THEN pembuatan gagal tanpa pemakaian, seri atau pengakuan.
- GIVEN pemain memilih unit gabungan bertahap memadai WHEN salah satu pembuat asal adalah pemain itu THEN karya ditolak tanpa efek. Uji pembanding dengan seluruh asal sah dari mitra.
- GIVEN satu unit bertahap dasar, tidak bertahap atau asalnya tidak terbukti WHEN unit dicampur dalam pasokan sah THEN seluruh pembuatan ditolak tanpa efek.

### FR-139 · Jalur quest tanpa kompetisi

Sistem harus memungkinkan kemajuan hingga Mahakarya tanpa temuan atau boss. FR-104 menguji klaim mingguan dan FR-032 menguji pemakaian bahan langka. Lingkup boss menunggu OQ-051.

- Sumber: GAME-914, GAME-941, GAME-978
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-914, GAME-941, GAME-978
- GIVEN pemain tidak pernah mengambil temuan atau melawan boss WHEN ia menuntaskan ujian FR-070 dengan pasokan mitra THEN seluruh gerbang hingga Legendary dapat dilalui tanpa syarat kemenangan atau klaim temuan.
- GIVEN pemain hanya mengumpulkan bahan langka dari quest tanpa event atau kompetisi WHEN ia memenuhi `BAHAN_LANGKA` dan seluruh pasokan profesi THEN ia dapat menyelesaikan karya tanpa sumber tambahan lain.
- GIVEN satu hasil profesi diganti dengan hadiah, barang event, boss atau temuan WHEN pemain mencoba membuat karya THEN upaya gagal tanpa konsumsi, seri atau pengakuan meski jumlah barang cukup.

### FR-140 · Pembuatan, pengakuan dan penggunaan terakhir bahan

Sistem harus mengaitkan pengakuan Onee-sama dengan satu karya selesai. Gunakan mutu dan penomoran FR-030 serta pencapaian FR-108.

- Sumber: GAME-966, GAME-968, GAME-970, GAME-971, GAME-974, GAME-976, GAME-981
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-970, GAME-974, GAME-976, GAME-981
- GIVEN seluruh syarat terpenuhi dengan tepat `BAHAN_LANGKA` unit tambahan WHEN pemain menyelesaikan pembuatan THEN bahan langka, mentah, olahan dan barang habis pakai yang diwajibkan habis. Perlengkapan dan struktur aus menurut FR-036. Satu Mahakarya bermutu dengan seri jenisnya menjadi satu-satunya barang hasil dan mendapat pengakuan Onee-sama.
- GIVEN energi habis dan jeda kerja masih aktif WHEN pemain membuat Mahakarya yang memenuhi syarat THEN pembuatan berhasil tanpa mengubah energi atau akhir jeda. Uji juga saat energi tersedia dan tidak ada jeda, tanpa pengurangan energi atau jeda baru. Terapkan FR-033 untuk tiap asal barang langka terpasang.
- GIVEN bahan langka kurang satu unit WHEN pemain mengajukan karya THEN tidak ada pemakaian, keausan, seri atau pengakuan.
- GIVEN dua pembuatan berbeda memerlukan sisa bahan langka yang sama WHEN keduanya bersaing lalu permintaan pemenang dikirim ulang THEN hanya satu pembuatan memakai pasokan, memperoleh seri dan mendapat pengakuan.
- GIVEN pembuat kembali memenuhi seluruh syarat WHEN ia membuat ulang jenis yang sama THEN karya baru mendapat seri tersendiri dan kedua karya tetap terikat pada pembuat tanpa keausan.

### FR-141 · Profil dan batas pemakaian Mahakarya

Sistem harus mempertahankan identitas karya dan setiap pemasok pada profil pembuat.

- Sumber: GAME-972, GAME-974, GAME-977
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-972, GAME-974, GAME-977
- GIVEN satu karya memiliki beberapa pemasok termasuk satu mitra pada lebih dari satu jalur WHEN profil dibuka THEN jenis, mutu, nomor seri, nama pembuat dan nama semua pemasok per jalur cocok dengan pasokan sebenarnya.
- GIVEN pembuat memiliki karya aktif WHEN ia mencoba memasangnya di pasar, melelang, menjual langsung, menukarkan atau menghadiahkannya THEN kepemilikan dan seri tetap tanpa penawaran, pembayaran atau pemindahan.
- GIVEN pemain memilih karya sebagai perlengkapan, struktur atau pasokan profesi WHEN ia mencoba menjalankan kegiatan yang memerlukan unit tersebut THEN kegiatan gagal tanpa biaya atau keausan karya.

### FR-142 · Seri pengganti Mahakarya

Sistem harus mengganti seri masukan dengan satu karya bermutu lebih tinggi. FR-031 dan FR-050 menguji kesamaan pembuat, jenis dan mutu, nama pemasok serta riwayat seri pertama.

- Sumber: GAME-975, GAME-979
- Prioritas usulan: Must
- Rilis: Post-MVP
- Memuat USULAN: GAME-975, GAME-979
- GIVEN pembuat memiliki tepat `JUMLAH_GABUNG` karya sah di bawah mutu maksimum WHEN ia menggabungkannya THEN satu seri baru milik pembuat itu mengganti seluruh seri masukan dan naik satu tingkat tanpa undian. Uji lagi dengan seri pengganti sebagai masukan bila mutunya masih dapat naik. Seluruh pemasok awal tetap tercatat tanpa EXP achievement kedua.
- GIVEN dua penggabungan membutuhkan satu seri yang sama WHEN keduanya bersaing THEN hanya satu seri pengganti terbit dan seluruh seri yang tidak dipakai pemenang tetap aktif.

### FR-143 · Dashboard dan kesehatan ekonomi

Aplikasi Owner harus menampilkan indikator ekonomi pada dashboard. Menurut OQ-117, pemain aktif ialah akun yang menjalankan sedikitnya satu pekerjaan dalam 7 hari permainan terakhir. Untuk setiap profesi, bagi jumlah uang yang diterima dari pemain lain dan Onee-sama selama 7 hari itu dengan jumlah pemain aktif pada profesi tersebut. Definisi untuk panel ini tidak mengubah penilaian profesi sepi dengan `JENDELA_AKTIF` di FR-041.

- Sumber: OQ-005/OQ-007, OQ-022, OQ-040, OQ-109, OQ-117, OQ-122, OQ-123 dan CR-020
- Prioritas usulan: Must
- Rilis: MVP sebagian
- GIVEN Owner masuk ke aplikasi Owner WHEN Owner membuka dashboard THEN panel kesehatan ekonomi tersedia tanpa mengubah nilai pemain.
- GIVEN saldo dan arus uang harian diketahui WHEN staf memeriksa panel THEN jumlah uang beredar cocok dengan saldo keseluruhan. Uang masuk dan keluar tampil terpisah untuk tiap hari. Uji dua hari dengan selisih bersih sama tetapi arus berbeda.
- GIVEN harga pasar pembanding serta beberapa profesi yang masing-masing memiliki pemain aktif, tanpa perpindahan atau penerimaan oleh akun tidak aktif WHEN staf membuka panel THEN harga rata-rata barang sesuai pembanding. Hitung tiap akun aktif sekali meski bekerja di beberapa server. Sertakan pemain aktif tanpa penerimaan dalam pembagi. Cocokkan rata-rata tiap profesi dengan jumlah penerimaan dari kedua sumber dibagi jumlah akun aktifnya, tanpa mengurangi pengeluaran.
- GIVEN periode 7 hari permainan terakhir dengan batas hari menurut FR-059 WHEN staf memeriksa periode itu THEN pekerjaan dan penerimaan tepat pada pukul 00.00 WIB hari pertama masuk hitungan, sedangkan yang sesaat sebelumnya tidak. Pekerjaan pada hari terakhir juga masuk hitungan. Geser periode satu hari. Akun yang hanya bekerja pada hari pertama keluar dari hitungan aktif, dan penerimaan hari itu keluar dari perhitungan.
- GIVEN akun pemain tanpa kewenangan admin WHEN ia meminta dashboard THEN tidak ada data panel admin yang dikirim.

**Pendapatan per profesi (OQ-122)**

- GIVEN pemain bekerja dan menerima uang sebelum dan sesudah pindah profesi secara sah dalam 7 hari permainan terakhir WHEN staf membandingkan kedua profesi THEN setiap pekerjaan dan penerimaan masuk ke profesi yang aktif saat kejadian. Pemain masuk sekali dalam pembagi tiap profesi tempat ia bekerja. Setiap penerimaan masuk sekali dalam pembilang profesi terkait.
- GIVEN pemain menerima uang di dua profesi tetapi hanya bekerja di salah satunya selama periode itu WHEN staf memeriksa rata-rata THEN panel menghitung akun itu hanya pada profesi tempat ia bekerja dan hanya menyertakan uang yang diterimanya saat profesi itu aktif. Uji juga akun yang tidak bekerja sama sekali. Penerimaannya tidak menambah pembilang profesi mana pun.
- GIVEN suatu profesi tidak memiliki pemain aktif selama periode itu WHEN staf melihat pendapatan rata-ratanya THEN panel menampilkan “belum ada data”. Bandingkan dengan profesi yang memiliki pemain aktif tanpa penerimaan sama sekali. Rata-ratanya nol.

**Harga rata-rata barang (OQ-123)**

- GIVEN pembelian penawaran pasar dengan jumlah unit dan harga per unit berbeda WHEN staf memeriksa 7 hari permainan yang sama THEN panel mengelompokkan semua pembelian itu menurut jenis, tahap, tingkat dan mutu. Untuk tiap kelompok, bagi jumlah harga sebelum potongan dengan jumlah unit yang dibeli. Ubah satu ciri barang tiap kali dan pastikan kelompoknya terpisah.
- GIVEN pembelian penawaran tepat pada awal periode dan sesaat sebelumnya serta transaksi barang sejenis melalui permintaan, lelang dan jual beli langsung WHEN staf memeriksa harga rata-rata THEN hanya pembelian penawaran tepat pada awal periode yang masuk hitungan. Uji juga penawaran yang belum dibeli. Penawaran itu tidak menambah harga maupun jumlah unit.

**Perputaran antarpemain (OQ-022)**

- GIVEN pembayaran penawaran dan permintaan pemain, upah, hadiah, belanja Toko, biaya dan kosmetik selama 7 hari permainan terakhir WHEN Owner membuka dashboard THEN persentasenya sama dengan uang yang diterima pemain dari pemain lain dibagi jumlah uang itu, uang masuk dan uang keluar. Satu pembayaran dihitung sekali. Uji penjualan dengan potongan: bagian penjual masuk pembilang dan potongannya masuk uang keluar.
- GIVEN uang sedang disisihkan, uang sisihan dikembalikan, hadiah barang gratis dan koreksi Owner WHEN Owner memeriksa persentase THEN tidak satu pun mengubah pembilang atau pembaginya.
- GIVEN pembayaran antarpemain sudah selesai WHEN Owner memeriksa dashboard THEN jumlah transaksinya tampil di samping persentase. Bila tidak ada uang yang berpindah selama periode itu, dashboard menampilkan "belum ada data".
- GIVEN pembelian dari Toko bot dan pembelian antarpemain WHEN Owner membuka riwayat uang akun terkait THEN keduanya tercatat dengan waktu, jumlah, jenis dan nomor transaksi.

**Barang buatan yang laku**

- GIVEN pemain membuat sejumlah unit selama periode dan sebagian dibeli atau diserahkan untuk permintaan pemain lain WHEN Owner memeriksa profesi pembuatnya THEN persentasenya sama dengan unit buatan periode itu yang sudah berpindah dibagi semua unit yang dibuat pada periode itu. Unit yang dijual ulang tetap dihitung sekali.
- GIVEN stok yang dibuat sebelum periode, barang Toko dan hadiah sistem WHEN semuanya terjual atau dipakai THEN persentase profesi tidak berubah. Hasilnya tidak pernah melebihi 100%.
- GIVEN unit dari beberapa produksi digabung, dipecah atau berpindah pemilik WHEN sebagian terjual THEN waktu produksi, profesi pembuat dan penyerahan pertamanya tetap dapat ditelusuri dan hasilnya sama dengan unit yang tidak pernah digabung.
- GIVEN profesi tanpa produksi selama periode dan profesi yang berproduksi tanpa penjualan WHEN Owner membandingkannya THEN yang pertama menampilkan "belum ada data" dan yang kedua nol.

**Uang di 10% pemain teratas**

- GIVEN akun aktif menurut OQ-117 dengan saldo berbeda WHEN Owner memeriksa dashboard THEN hasilnya sama dengan jumlah saldo 10% akun aktif terkaya dibagi jumlah saldo semua akun aktif. Jumlah akun teratas dibulatkan ke atas. Saldo mencakup uang bebas, beku dan yang disisihkan. Uji 10, 11 dan 20 akun aktif.
- GIVEN akun kaya yang tidak bekerja selama periode WHEN dashboard dihitung THEN akun itu tidak masuk kedua kelompok. Bila tidak ada akun aktif atau seluruh saldonya nol, dashboard menampilkan "belum ada data".
- GIVEN Owner membuka angka ini WHEN rincian tampil THEN dashboard hanya menunjukkan jumlah kelompok dan jumlah akunnya, tanpa daftar nama.

**Perubahan dan arti angka**

- GIVEN hari terakhir belum selesai WHEN dashboard membandingkan dua pekan THEN periode pembanding digeser tepat 7 hari dan berhenti pada jam yang sama. Bila pembandingnya nol, dashboard menampilkan "belum ada pembanding".
- GIVEN saldo awal dan akhir periode, uang masuk, uang keluar dan koreksi Owner WHEN dashboard memeriksanya THEN saldo akhir dikurangi saldo awal sama dengan uang masuk dikurangi uang keluar ditambah koreksi. Bila berbeda, dashboard menampilkan peringatan catatan uang di urutan pertama.
- GIVEN Owner membuka satu angka WHEN rinciannya tampil THEN dashboard menunjukkan arti, kemungkinan dampak, hal yang dapat diperiksa, cara menghitung dan waktu perhitungan. Teksnya tidak menyebut dua hal yang berubah bersamaan sebagai sebab dan akibat.
- GIVEN batas sehat suatu angka belum ditetapkan di Economy Design Document, atau datanya belum cukup WHEN dashboard dibuka THEN angka tampil tanpa penilaian. Setelah batasnya ada, dashboard memakai batas itu dan menuliskan keadaannya dengan kata.
- GIVEN uang masuk dan keluar dari beberapa jenis transaksi WHEN Owner membuka rincian THEN jumlah menurut sumber dan tujuan sama dengan totalnya. Pertumbuhan uang dan perbandingan uang keluar dengan uang masuk memakai total yang sama.
- GIVEN quest Onee-sama, maintenance, tombol fitur atau pengaturan berubah selama rentang grafik WHEN Owner membuka grafik THEN waktu perubahannya ditandai menurut audit.

### FR-144 · Konfigurasi yang diizinkan

Aplikasi Owner harus menampilkan semua pengaturan kepada pembaca berwenang. Hanya pemilik bot dapat mengubah `JEDA_EVENT` secara langsung. Angka lain tetap melalui CR. Penambahan pengaturan memerlukan keputusan PO.

- Sumber: OQ-005/OQ-007, OQ-103, OQ-110
- Prioritas usulan: Must
- Rilis: MVP sebagian
- GIVEN daftar pengaturan yang telah diputuskan PO WHEN pembaca berwenang membuka konfigurasi THEN semua pengaturan beserta nilai yang berlaku dapat diperiksa tanpa perubahan.
- GIVEN pemilik memenuhi FR-006 WHEN ia mengubah `JEDA_EVENT` lalu membaca ulang konfigurasi THEN hanya nilai itu berubah sekali. Uji saat permintaan aktif dan saat jeda berjalan menurut FR-121.
- GIVEN staf memiliki akses baca WHEN ia mencoba mengubah `JEDA_EVENT` THEN nilai tetap. Setelah izin baca dicabut, permintaan berikutnya dalam sesi yang sama tidak mengungkap pengaturan.
- GIVEN pengaturan selain `JEDA_EVENT` WHEN pemilik mencoba mengubahnya langsung melalui panel THEN nilainya tetap dan tidak ada catatan keberhasilan. Uji juga `ANGGARAN_ONEE_SAMA` dan `BATAS_HADIAH_EVENT`.

### FR-145 · Koreksi saldo pemain

Aplikasi Owner harus menerapkan koreksi uang melalui entri ledger kompensasi. Gunakan persetujuan dan uji serentak FR-006, lalu baca kembali melalui FR-005.

- Sumber: OQ-005/OQ-007
- Prioritas usulan: Must
- Rilis: MVP
- GIVEN dua pemain bersaldo sama dan salah satunya terbukti kekurangan uang sebesar s WHEN koreksi penambahan sah selesai THEN hanya saldo sasaran bertambah s dan selisihnya cocok dengan satu entri kompensasi baru.
- GIVEN kelebihan terbukti tepat sebesar saldo tersedia WHEN koreksi pengurangan sah selesai THEN saldo tersedia menjadi nol dan entri kompensasi mencatat pengurangan penuh. Uji penolakan kekurangan dana menurut FR-006.
- GIVEN staf dapat melakukan koreksi WHEN ia mencoba mengganti saldo tanpa entri kompensasi THEN saldo serta riwayat lama tetap.

### FR-146 · Koreksi persediaan pemain

Aplikasi Owner harus membatasi penyuntingan persediaan pada unit dan jumlah yang disetujui. Gunakan FR-006 untuk penolakan dan pengulangan serta FR-120 untuk pemulihan identitas.

- Sumber: OQ-005/OQ-007
- Prioritas usulan: Must
- Rilis: MVP
- GIVEN dua pemain memiliki barang sejenis WHEN koreksi sah mengganti barang yang hilang atau menarik kelebihan pada satu pemain THEN hanya stok sasaran berubah sebesar selisih yang disetujui dengan satu entri kompensasi. Uji kedua arah dan pengurangan tepat hingga nol.
- GIVEN persetujuan menyebut unit tertentu WHEN pelaksana mengganti unit dengan unit lain sejenis tanpa persetujuan baru THEN kedua unit dan riwayat kompensasi tetap.

### FR-147 · Peran dan kewenangan staf

Aplikasi Owner harus memungkinkan pemilik mengelola kewenangan menurut peran. Gunakan FR-006 untuk pengesahan dan FR-119 untuk batas fungsi. Pemetaan rinci mengikuti Permission Matrix pada Phase 9.

- Sumber: OQ-005/OQ-007
- Prioritas usulan: Must
- Rilis: MVP sebagian
- GIVEN akun belum memiliki peran staf WHEN pemilik memberikan satu peran lalu mengulang tindakan THEN hanya kewenangan peran tersebut berlaku pada akun tujuan. Uji satu tindakan yang diizinkan dan satu yang dilarang.
- GIVEN akun sedang menggunakan kewenangan dari satu peran WHEN pemilik mencabut peran itu dan akun meminta tindakan baru dalam sesi yang sama THEN tindakan ditolak tanpa mengubah sasaran. Hak akun lain tetap.
- GIVEN staf tanpa izin pengelolaan WHEN ia mencoba memberi dirinya atau staf lain kewenangan tambahan THEN kedua himpunan kewenangan tetap.

### FR-148 · Log aktivitas staf dan pemilik

Aplikasi Owner harus menampilkan tindakan staf dan pemilik sesuai cakupan §6 dan OQ-075. Akses ke jejak audit yang lebih luas tetap menunggu OQ-011.

- Sumber: OQ-005/OQ-007
- Prioritas usulan: Must
- Rilis: MVP sebagian
- GIVEN staf dan pemilik masing-masing melakukan tindakan berhasil dan ditolak sejak login WHEN peninjau berwenang membaca log THEN setiap percobaan dapat dicocokkan dengan pelaku, tindakan dan hasil sebenarnya. Uji pembacaan profil dan perubahan nilai secara terpisah.
- GIVEN dua pengiriman konfirmasi akhir hanya menghasilkan satu koreksi WHEN peninjau memeriksa aktivitas THEN kedua percobaan dapat ditelusuri tanpa melaporkan dua perubahan nilai. Bandingkan dengan FR-005.
- GIVEN akses peninjau sudah dicabut WHEN ia meminta ulang log THEN tidak ada entri yang dikirim dan entri lama tetap utuh.

### FR-149 · Statistik pemain

Aplikasi Owner harus menampilkan jumlah pemakaian tiap perintah sepanjang waktu untuk setiap pemain. Cocokkan dengan riwayat SEC-005.

- Sumber: OQ-005/OQ-007, OQ-075, OQ-109
- Prioritas usulan: Must
- Rilis: MVP
- GIVEN nilai statistik dua akun berbeda WHEN staf berwenang memeriksa setiap pemain THEN setiap hasil cocok dengan aktivitas pemain itu saja. Cocokkan jumlah per perintah lintas server, termasuk perintah baca seperti `profile` dan pemakaian yang ditolak.
- GIVEN hari serta minggu berganti WHEN pemain memakai satu perintah lagi THEN jumlah sepanjang waktu untuk perintah itu bertambah satu tanpa mengubah jumlah perintah lain atau milik pemain lain.
- GIVEN staf tidak memiliki hak statistik WHEN ia meminta statistik seorang pemain THEN tidak ada hasil yang diungkap.

### FR-150 · Mode maintenance

Aplikasi Owner harus memungkinkan perubahan status maintenance global. Gunakan FR-006 untuk kedua arah perubahan. Waktu yang berhenti saat maintenance juga berhenti saat layanan terputus lebih lama dari `BATAS_SINYAL`, dengan nilai awal 60 detik yang dikunci di Phase 6.

- Sumber: OQ-005/OQ-007, OQ-111, OQ-125, OQ-127, OQ-137, CR-017
- Prioritas usulan: Must
- Rilis: MVP sebagian
- GIVEN status maintenance tidak aktif WHEN pelaku berwenang mengaktifkannya lalu membaca kembali status THEN status aktif. Uji arah sebaliknya dari keadaan aktif.
- GIVEN pelaku tanpa kewenangan WHEN ia mencoba mengaktifkan atau menonaktifkan maintenance THEN status semula tetap dan percobaan tercatat sebagai penolakan.
- GIVEN perubahan status diajukan WHEN pelaku belum memenuhi FR-006 THEN status dan hak tetap. Uji pengiriman ulang keputusan sah tanpa pembalikan status kedua.
- GIVEN aksi pemain sedang berjalan WHEN maintenance mulai berlaku THEN aksi itu selesai sekali. Sistem menolak aksi baru pemain selain keluhan dan banding dengan pemberitahuan tanpa biaya atau hasil. Uji di kedua kanal. Staf tetap dapat memakai panel sesuai izin.
- GIVEN lelang, party, temuan, permintaan pemain dan permintaan Onee-sama masih terbuka WHEN maintenance berlangsung lalu berakhir THEN setiap tenggat bertambah sebesar durasi maintenance. Uji tenggat lama yang terlewati selama maintenance. Sisa waktu saat layanan kembali sama dengan saat maintenance dimulai, termasuk setelah pengiriman ulang keputusan. Aksi baru yang sah kembali diterima.
- GIVEN cerita belum dijawab, penawaran pasar, spesialti aktif dan musim masih berjalan WHEN maintenance berlangsung lalu berakhir THEN masing-masing berlanjut dengan sisa waktu yang sama seperti saat maintenance dimulai. Uji masa yang semula berakhir di tengah maintenance. Cerita tidak terselesaikan otomatis dan paket tidak kembali ke penjual sebelum sisa waktunya habis (OQ-125).
- GIVEN jeda aksi, jeda pindah profesi, sanksi berwaktu dan hari WIB masih berjalan WHEN maintenance berlangsung melewati akhirnya THEN masing-masing berakhir pada waktu semula (OQ-125).
- GIVEN tenggat yang berhenti saat maintenance masih berjalan WHEN layanan terputus tanpa maintenance lebih lama dari `BATAS_SINYAL`, lalu pulih THEN sisa waktunya sama dengan saat sinyal terakhir. Uji tenggat yang semula lewat saat layanan terputus.
- GIVEN tenggat tampak lewat setelah sinyal terakhir WHEN belum ada sinyal pada atau sesudah tenggat itu THEN sistem belum menyelesaikannya secara permanen. Setelah layanan pulih, hasilnya mengikuti sisa waktu yang sudah dihitung.
- GIVEN gangguan tidak lebih lama dari `BATAS_SINYAL` WHEN layanan pulih THEN waktu tetap berjalan seperti biasa.
- GIVEN gangguan tumpang tindih dengan maintenance atau fitur yang dimatikan WHEN semuanya berakhir THEN waktu yang sama hanya dihitung sekali.
- GIVEN jeda aksi, jeda pindah profesi, sanksi berwaktu dan hari WIB masih berjalan WHEN layanan terputus THEN masing-masing berakhir pada waktu semula, sama seperti OQ-125.
- GIVEN maintenance aktif dan bot masih berjalan WHEN pemain mengirim keluhan atau banding yang sah THEN kasus tersimpan sekali dan pemain diberi tahu bahwa kasus ditindak setelah maintenance. Aksi pemain lain tetap ditolak.
- GIVEN kasus menunggu saat maintenance WHEN Owner membukanya THEN isi kasus dapat dibaca, tetapi keputusan, penggantian dan pencabutan sanksi baru dapat dilakukan setelah maintenance berakhir.

### FR-151 · Pencarian dan profil pemain

Aplikasi Owner harus menerima pencarian berdasarkan ID Discord atau nama dan membatasi isi profil menurut kewenangan staf.

- Sumber: OQ-005/OQ-007, OQ-112
- Prioritas usulan: Must
- Rilis: MVP
- GIVEN dua pemain bernama sama WHEN staf mencari nama itu THEN keduanya tampil dalam daftar. Saat staf mencari dengan ID Discord, hanya akun yang sesuai ditemukan.
- GIVEN kedua akun memiliki data berbeda WHEN staf membuka setiap profil bergantian THEN saldo, barang, progres, sanksi dan riwayat cocok dengan akun pilihan. Ulangi dengan kewenangan terbatas dan pastikan data di luar izin tidak dikirim.
- GIVEN pencarian tidak memiliki kecocokan WHEN staf meminta hasil THEN tidak ada profil yang dikembalikan sebagai kecocokan.
- GIVEN pengguna tidak berwenang WHEN ia meminta pencarian atau profil melalui fungsi admin THEN tidak ada data admin yang diungkap. Akses profil pemain biasa tetap mengikuti FR-010.

### FR-152 · Pembekuan dan penangguhan melalui panel

Aplikasi Owner harus menerapkan pembatasan sementara pada akun yang dipilih. Gunakan FR-006 untuk alasan, kedua konfirmasi dan pencabutan izin. FR-115–116 menguji akibat dan durasi dalam permainan.

- Sumber: OQ-005/OQ-007
- Prioritas usulan: Must
- Rilis: MVP
- GIVEN dua akun berbeda tersedia dan hanya satu menjadi sasaran WHEN pelaku berwenang menuntaskan pembekuan atau penangguhan melalui panel THEN hanya akun terpilih mengalami pembatasan yang disetujui. Cocokkan sasaran dan pelaku pada log FR-148.
- GIVEN akun sedang dibekukan untuk pemeriksaan WHEN pelaku berwenang mencabut pembekuan dari panel THEN pembekuan yang dipilih berakhir tanpa mencabut penangguhan lain yang masih berlaku.
- GIVEN pembekuan untuk pemeriksaan dan penangguhan sama-sama aktif WHEN penangguhan berakhir lalu staf memeriksa akun lewat panel THEN pembekuan untuk pemeriksaan masih berlaku. Uji juga pengiriman ulang keputusan penangguhan semula tanpa mengaktifkannya kembali.

### FR-153 · Mematikan dan menyalakan satu fitur

Aplikasi Owner harus memungkinkan Owner menghentikan satu fitur tanpa maintenance global. Gunakan FR-006 untuk kedua arah perubahan. Daftar fitur yang memiliki tombol menunggu OQ-126.

- Sumber: OQ-005/OQ-007, CR-012
- Prioritas usulan: Must
- Rilis: MVP
- GIVEN dua fitur aktif WHEN Owner mematikan salah satunya sesuai FR-006 THEN aksi baru pada fitur itu ditolak di kedua kanal dengan pemberitahuan, tanpa biaya atau hasil. Fitur lain tetap berjalan. Setelah dinyalakan, aksi yang sah kembali diterima.
- GIVEN pelaku tanpa kewenangan atau Owner yang belum menuntaskan FR-006 WHEN ia mengajukan perubahan status THEN status semula tetap dan percobaan tercatat. Pengiriman ulang keputusan sah tidak membalikkan status.
- GIVEN aksi sah pada fitur sedang berjalan WHEN fitur dimatikan THEN aksi itu selesai sekali menurut aturannya. Penonaktifan hanya menolak aksi baru dan tidak menjadi alasan pembatalan. Tidak ada uang atau barang yang hilang atau ganda.
- GIVEN penawaran pasar dan permintaan di papan masih terbuka WHEN hanya salah satu fitur itu dimatikan THEN isi yang tersisih pada fitur itu tetap aman dan pihak lain tidak dapat menyelesaikannya, sedangkan fitur satunya tetap berjalan. Uji keduanya bergantian. Pemilik tanpa pembatasan akun dapat menarik miliknya di luar maintenance dan menerima kembali isinya utuh sekali. Penarikan oleh akun yang dibekukan atau ditangguhkan, atau selama maintenance global, ditolak dan sisihan tetap.
- GIVEN fitur memiliki tenggat atau masa klaim WHEN fitur dimatikan melewati akhir masa itu lalu dinyalakan THEN sisa waktunya sama dengan saat dimatikan. Jeda aksi, sanksi serta pergantian hari dan pekan tetap berjalan. Bila maintenance global bertumpang tindih, hitung waktu tumpang tindih sekali dan lanjutkan tenggat setelah kedua penghentian berakhir. Uji kedua urutan berakhirnya.
- GIVEN fitur lain bergantung pada fitur yang dipilih WHEN Owner meminta perubahan THEN panel menyebut fitur yang terdampak sebelum konfirmasi pertama.

### FR-154 · Persetujuan server selama masa uji

Sistem harus membatasi bot pada server yang disetujui Owner dan diundang oleh pemilik server itu. Pemeriksaan pemilik dilakukan saat bot diundang. Gunakan FR-006 untuk pemberian dan pencabutan persetujuan.

- Sumber: OQ-005/OQ-007, CR-012
- Prioritas usulan: Must
- Rilis: MVP
- GIVEN server sudah disetujui WHEN pemilik server itu mengundang bot THEN bot tetap di server dan perintah permainan dapat dipakai.
- GIVEN salah satu syarat tidak terpenuhi WHEN bot diundang THEN bot memberi pesan alasan bila ada tempat yang dapat ditulisi, lalu keluar. Tidak ada data permainan yang dibuat. Uji terpisah server yang belum disetujui dan pengundang yang bukan pemilik server.
- GIVEN bot aktif di server yang disetujui WHEN Owner mencabut persetujuan sesuai FR-006 THEN bot memberi pesan bila ada tempat yang dapat ditulisi, lalu keluar. Pesan yang gagal terkirim tidak menahan bot di server. Akun, saldo dan barang pemain tetap utuh dan dapat dipakai dari server lain.
- GIVEN pelaku tanpa kewenangan WHEN ia meminta daftar, persetujuan atau pencabutan THEN permintaan ditolak tanpa perubahan dan tercatat.

### FR-155 · Quest Onee-sama melalui panel

Aplikasi Owner harus memungkinkan Owner memasang dan membatalkan permintaan Onee-sama. FR-085–087 menguji hadiah, anggaran, kuota dan akhir permintaan. Gunakan FR-006 untuk pemasangan dan pembatalan.

- Sumber: OQ-005/OQ-007, CR-012
- Prioritas usulan: Must
- Rilis: MVP
- GIVEN isi, hadiah dan anggaran sah WHEN Owner menuntaskan pemasangan lewat panel THEN permintaan yang sama tampil sekali di situs dan Discord. Pengiriman ulang tidak menambah permintaan atau pemakaian anggaran.
- GIVEN permintaan melanggar FR-085–087 WHEN Owner mengajukannya THEN panel menolak dan menyebut syarat yang gagal, tanpa permintaan atau pemakaian anggaran.
- GIVEN sebagian kuota sudah terpenuhi WHEN Owner membatalkan permintaan THEN pemenuhan baru ditolak, dan hadiah yang sudah diterima tetap.
- GIVEN pelaku tanpa kewenangan WHEN ia mencoba memasang atau membatalkan THEN tidak ada perubahan dan percobaan tercatat.

### FR-156 · Kunci barang oleh pemain

Sistem harus menyediakan kunci sukarela yang dapat dibuka kembali oleh pemilik. Kunci ini terpisah dari ikatan permanen dan stok yang disisihkan.

- Sumber: OQ-021, CR-012
- Prioritas usulan: Should
- Rilis: MVP
- GIVEN barang bebas milik pemain WHEN ia menguncinya di tas THEN penjualan, penyerahan dan pemakaian barang itu ditolak di kedua kanal tanpa biaya. Unit lain sejenis yang tidak dikunci tetap dapat dipakai.
- GIVEN barang terkunci WHEN pemilik membuka kuncinya THEN barang kembali dapat dipakai dan diperdagangkan sesuai asal dan ikatannya. Barang terikat tetap terikat.
- GIVEN barang sedang ditawarkan WHEN pemilik mencoba menguncinya THEN permintaan ditolak dan penawaran tetap. Uji penguncian dan penawaran atas unit yang sama secara serentak. Hanya satu yang berhasil.
- GIVEN pemain lain WHEN ia mencoba mengunci atau membuka kunci barang itu THEN permintaan ditolak tanpa perubahan.

### FR-157 · Pencarian profil publik

Situs harus memungkinkan pemain yang sudah masuk mencari pemain lain dengan nama. FR-010 membatasi isi profil publik. FR-151 menguji pencarian admin secara terpisah.

- Sumber: OQ-013, OQ-021, CR-012
- Prioritas usulan: Should
- Rilis: MVP
- GIVEN dua pemain bernama sama WHEN pemain lain mencari nama itu THEN keduanya tampil dan masing-masing membuka profil publik yang sesuai.
- GIVEN pemain menerima daftar hasil atau membuka salah satu profilnya WHEN situs mengirim data THEN hanya isi profil publik yang diterima. Saldo, isi tas, ruang belajar, sanksi dan riwayat tidak dikirim, termasuk pada permintaan langsung.
- GIVEN tidak ada nama yang cocok atau pengunjung belum masuk WHEN pencarian diminta THEN tidak ada profil yang diungkap.

### FR-158 · Keluhan dan sanksi melalui panel

Aplikasi Owner harus memungkinkan Owner membaca serta memutus keluhan, pelanggaran dan banding. FR-116 menguji urutan dan masa sanksi, FR-117 akibat blokir, dan FR-118 pengajuan dari Discord. Gunakan FR-006 untuk setiap keputusan.

- Sumber: GAME-802, GAME-805, GAME-818, GAME-819, GAME-822, GAME-824, GAME-829, OQ-005/OQ-007, CR-012, CR-013, CR-022
- Prioritas usulan: Must
- Rilis: MVP
- Memuat USULAN: GAME-819, GAME-822, GAME-829
- GIVEN pemain mengirim satu keluhan dan pemain lain satu banding WHEN Owner membuka halaman kasus THEN masing-masing tampil sekali dengan pengirim, waktu, isi cerita dan status yang benar.
- GIVEN keluhan kehilangan belum diputus WHEN Owner menolaknya THEN status kasus berubah sekali tanpa perubahan saldo atau persediaan. Bila Owner menerimanya, penggantian berjalan lewat koreksi FR-145 atau FR-146 dan catatannya tertaut pada kasus itu.
- GIVEN pelanggaran biasa terbukti WHEN Owner menjatuhkan sanksi dari panel THEN panel menampilkan urutan pelanggaran dan masa menurut FR-116 sebelum konfirmasi. Pengiriman ulang tidak menaikkan urutan.
- GIVEN kasus keempat, pelanggaran paling parah atau akun pemasok GAME-829 yang terbukti WHEN Owner memutus lewat panel THEN pilihan blokir permanen tersedia dan akibatnya mengikuti FR-117. Pada dugaan yang belum terbukti, panel menolak blokir permanen tanpa mengubah status akun.
- GIVEN banding menunggu putusan WHEN Owner mengabulkannya THEN sanksi berakhir dan urutan pelanggaran berubah menurut FR-118. Bila Owner menolaknya, sanksi berjalan sampai akhir masa semula.
- GIVEN pelaku tanpa kewenangan WHEN ia mencoba membaca atau memutus kasus, termasuk lewat permintaan langsung THEN tidak ada isi kasus yang terkirim atau keputusan yang berlaku, dan percobaan tercatat.

### FR-159 · Titipan harian Onee-sama

Sistem harus meminta satu titipan per hari dan menukar barang yang sah dengan EXP serta satu tingkat koleksi. Titipan tersedia di kedua kanal seperti transaksi lain (OQ-021). FR-018 menguji pembelian barangnya, FR-068 menguji penerima EXP. Giliran saat pemain absen atau berganti profesi menunggu OQ-167.

- Sumber: GAME-444, GAME-706, GAME-707, GAME-708, GAME-709, GAME-710, GAME-712
- Prioritas usulan: Must
- Rilis: MVP
- Memuat USULAN: GAME-444, GAME-706, GAME-707, GAME-708, GAME-709, GAME-710, GAME-712
- GIVEN quest pemula belum selesai WHEN pemain membuka titipan THEN tidak ada permintaan. Setelah quest pemula selesai, satu permintaan menyebut profesi, tahap dan jumlahnya.
- GIVEN profesi aktif tetap WHEN pemain membuka titipan selama delapan hari berturut-turut THEN profesinya sendiri tidak pernah diminta dan keempat profesi lain masing-masing muncul sekali dalam empat hari pertama serta empat hari berikutnya.
- GIVEN permintaan alat atau struktur, lalu permintaan bahan (uji terpisah) WHEN pemain menyerahkan barang sah THEN satu alat atau struktur sudah cukup, sedangkan bahan memerlukan dua unit sejenis dan setahap. Uji dua unit dari pembuat berbeda, dua unit beda jenis dan satu unit saja. Hanya yang pertama diterima.
- GIVEN profesi dan tahap yang diminta WHEN pemain menyerahkan jenis mana pun dari profesi dan tahap itu THEN penyerahan diterima. Profesi lain ditolak tanpa efek.
- GIVEN tidak ada pemain lain yang menawarkan satu jenis barang pada tahap yang diminta dalam jumlah cukup WHEN pemain menyerahkan barang profesi itu pada tahap lain THEN penyerahan diterima. Bila penawarannya ada tetapi saldo pemain kurang, tahap lain ditolak.
- GIVEN barang Toko, barang terikat, barang buatan sendiri dan alat yang sudah terpakai (uji terpisah) WHEN pemain menyerahkannya THEN ditolak tanpa EXP, koleksi atau kehilangan barang.
- GIVEN pasar tidak memiliki penawaran dari profesi yang diminta WHEN pemain meminta pergantian THEN profesi lain diminta pada giliran itu tanpa biaya. Bila penawarannya ada, pergantian ditolak.
- GIVEN penyerahan sah WHEN penyerahan selesai THEN barang keluar dari peredaran, pemain menerima `EXP_TITIPAN` pada kedua jalur dan satu tingkat benda pilihannya, serta saldo semua akun tetap. Hentikan layanan di tengah proses. Semua efek berlaku sekali atau tidak satu pun.
- GIVEN dua penyerahan dari dua kanal tiba bersamaan, atau penyerahan dikirim ulang WHEN sistem memprosesnya THEN hanya satu berlaku dan barang untuk penyerahan lain tetap dimiliki.
- GIVEN titipan belum diisi WHEN hari berganti pukul 00.00 WIB THEN permintaan lama hilang tanpa hukuman dan hanya satu permintaan baru tersedia. Sisa barang dari paket tetap dapat dipakai untuk titipan berikutnya.
- GIVEN enam benda set bulan ini sudah mencapai `TINGKAT_KOLEKSI` WHEN pemain menyerahkan titipan THEN ia memilih benda dari set lama yang belum penuh dan benda itu naik satu tingkat. Selama satu benda set bulan ini belum penuh, benda set lama tidak dapat dipilih.
- GIVEN set bulan ini penuh dan satu benda set lama belum dimiliki WHEN pemain memilih benda itu dan menyerahkan titipan THEN benda itu dimiliki pada tingkat 1.
- GIVEN semua benda dari semua set sudah penuh WHEN pemain membuka titipan THEN ia diberi tahu sebelum menyerahkan bahwa koleksinya tidak naik. Bila tetap menyerahkan, barang keluar dan `EXP_TITIPAN` diterima tanpa perubahan koleksi. Bila batal, tidak ada yang berubah.

### FR-160 · Toko Onee-sama

Sistem harus menjual bekal belajar, benda koleksi dan hiasan profil tanpa undian. Pembelian tersedia di kedua kanal (OQ-021). FR-022 menguji bahwa tampilan tidak memberi manfaat kerja.

- Sumber: GAME-059, GAME-711, GAME-712, GAME-713, GAME-714, GAME-715
- Prioritas usulan: Must
- Rilis: MVP
- Memuat USULAN: GAME-059, GAME-711, GAME-712, GAME-713, GAME-714, GAME-715
- GIVEN saldo cukup WHEN pemain membeli bekal belajar THEN saldo dan total uang turun `HARGA_BEKAL` dan profesi aktif langsung menerima `EXP_BEKAL`. Pembelian kedua pada hari yang sama ditolak tanpa biaya. Setelah pukul 00.00 WIB, satu bekal dapat dibeli lagi.
- GIVEN dua pembelian bekal dari dua kanal tiba bersamaan WHEN keduanya diproses THEN hanya satu berhasil dan hanya satu biaya keluar.
- GIVEN set koleksi bulan ini WHEN pemain memilih satu benda THEN benda itu naik tepat satu tingkat, saldo dan total uang turun `HARGA_KOLEKSI`, dan tidak ada hasil yang diundi. Uji pembelian pertama yang membuka benda dan pembelian saat benda sudah dimiliki.
- GIVEN pemain sudah membeli `JATAH_KOLEKSI` tingkat hari itu WHEN ia membeli lagi THEN ditolak tanpa biaya. Tingkat dari titipan tidak memakai jatah pembelian.
- GIVEN benda sudah mencapai `TINGKAT_KOLEKSI` WHEN pemain membelinya THEN ditolak tanpa biaya.
- GIVEN bulan berganti menurut WIB WHEN pemain membuka Toko dan profil THEN set baru dijual, sedangkan benda serta tingkat dari set lama tetap tampil di profil.
- GIVEN pemain memiliki benda koleksi WHEN ia mencoba menjual, menyerahkan atau memakainya sebagai bahan THEN ditolak. Hasil kerja, EXP, energi, jeda dan harga sama dengan akun tanpa koleksi.
- GIVEN hiasan profil pada beberapa tingkat harga WHEN pemain membeli satu yang belum dimiliki THEN hiasan dimiliki sekali dan total uang turun sebesar harganya. Saat pilihan Toko berganti, hiasan yang sudah dibeli tetap dapat dipakai. Hiasan tidak dapat dijual atau diserahkan.

### FR-161 · Daftar dugaan akun ganda

Aplikasi Owner harus menampilkan akun yang diduga menerima pasokan dari akun ganda beserta buktinya. FR-115 menguji pemeriksaan, FR-116 dan FR-117 akibat sanksi, FR-158 keputusan kasus.

- Sumber: GAME-814, GAME-825, GAME-826, GAME-827, GAME-828, GAME-829, GAME-830, GAME-831, OQ-030, CR-022
- Prioritas usulan: Must
- Rilis: MVP
- Memuat USULAN: GAME-814, GAME-825, GAME-826, GAME-827, GAME-828, GAME-829, GAME-830, GAME-831
- GIVEN dua akun yang hampir hanya bekerja membeli barang satu akun dengan harga jauh di atas penjualan sejenis, tanpa balasan WHEN pemeriksaan harian selesai THEN akun penerima tampil sekali sebagai kuat dugaan bersama kedua pemasoknya.
- GIVEN keadaan yang sama dengan hanya satu pemasok, atau dengan harga wajar WHEN pemeriksaan selesai THEN akun penerima tampil sebagai perlu dilihat.
- GIVEN keluarga berisi tiga sampai lima orang saling membeli, atau teman yang santai membeli dengan cepat pada harga wajar WHEN pemeriksaan selesai THEN tidak ada yang tampil sebagai kuat dugaan. Gunakan kelompok uji TASK-080.
- GIVEN dua pemasok memiliki seluruh ciri kecuali balasan WHEN nilai balasannya tepat pada ambang lalu sedikit di atasnya THEN golongannya kuat dugaan lalu perlu dilihat.
- GIVEN akun masuk salah satu golongan WHEN pemeriksaan selesai dan diulang THEN akun tetap dapat bertransaksi, tidak menerima pesan, hitungan pelanggarannya tidak berubah dan kasusnya tidak berganda.
- GIVEN Owner membuka satu kasus WHEN rincian tampil THEN setiap pemasok menunjukkan nilai yang diberikan dan dibalas, harga dibanding penjualan sejenis, bagian kerja dan produksi, jumlah hari belanja pribadi, jeda pembelian, jam bermain dan daftar transaksinya. Jumlahnya cocok dengan ledger.
- GIVEN beberapa kasus dengan golongan dan nilai berbeda WHEN Owner membuka daftar THEN kuat dugaan tampil lebih dahulu. Dalam tiap golongan, urutannya menurut nilai bersih yang diterima.
- GIVEN Owner menutup kasus dengan alasan WHEN pemeriksaan berikutnya menemukan pemasok dan golongan yang sama THEN kasus tetap tertutup. Bila golongannya naik atau ada pemasok baru, kasus muncul lagi dengan catatan penutupan sebelumnya.
- GIVEN Owner menyatakan pelanggaran terbukti WHEN sanksi disahkan dan dikirim ulang THEN akibatnya mengikuti GAME-829 tepat sekali bagi setiap akun yang dipilih Owner. Pemasok yang tidak dipilih tidak terkena sanksi.
- GIVEN akun yang diblokir mengajukan banding WHEN Owner mengabulkannya THEN akun dapat bermain lagi dengan saldo dan barang yang tersisa, dan pelanggarannya keluar dari hitungan. Banding kedua atas keputusan yang sama ditolak.
- GIVEN pemain atau staf tanpa kewenangan WHEN ia meminta daftar atau ambang dugaan, termasuk lewat permintaan langsung THEN tidak ada isi yang terkirim dan percobaan tercatat.
- GIVEN 1.000 akun dengan riwayat 28 hari WHEN pemeriksaan berjalan saat pemain bertransaksi THEN batas waktu respons pada NFR tetap terpenuhi.

## 5. Non-functional requirements

PO menetapkan ambang NFR-001 sampai NFR-007 melalui OQ-074 dan ambang log melalui OQ-077 pada 2026-12-30. NFR-009 sampai NFR-012 ditetapkan lewat CR-014 dan CR-016 pada 2026-12-31. Target itu belum pernah diukur pada program sebenarnya. Uji ulang dilakukan saat irisan pertama selesai, dan batas yang tidak tercapai dibawa ke PO. Target untuk beban lebih besar belum diputuskan.

| ID | Aspek | Kondisi uji | Ambang | Rilis |
|---|---|---|---|---|
| NFR-001 | Performa, respons awal | 100 pemain aktif, 20 perintah serentak selama 1 jam (OQ-117) | p95 paling lama 1 detik | MVP |
| NFR-002 | Performa, hasil akhir | Beban NFR-001 selama 1 jam (OQ-117) | p95 paling lama 3 detik | MVP |
| NFR-003 | Skalabilitas | Beban NFR-001 selama 1 jam (OQ-117) | NFR-001 dan NFR-002 tetap terpenuhi | MVP |
| NFR-004 | Keandalan | Proses dimatikan mendadak di tengah aksi yang mengubah nilai, lalu permintaan diulang | Nol uang atau barang yang hilang atau ganda | MVP |
| NFR-005 | Observability | Bot atau situs berhenti melayani | Terdeteksi paling lambat 5 menit | MVP |
| NFR-006 | Maintainability | Seluruh FR berprioritas Must | 100% memiliki uji otomatis yang terlacak | MVP |
| NFR-007 | Ketersediaan | Setelah pindah ke AWS, per bulan. Tidak ada target selama lokal | Paling sedikit 99% | Future |
| NFR-008 | Ukuran dan keutuhan log (OQ-077) | Seluruh aksi asal dan catatan §6.3 setelah kompresi dan pemulihan. | Rata-rata paling banyak 40 byte per aksi dan tidak ada catatan yang hilang | MVP |
| NFR-009 | Memori | Beban NFR-001 selama 1 jam di laptop PO | Bot dan pekerja paling banyak 200 MB, situs 300 MB, PostgreSQL 300 MB, layanan admin 100 MB | MVP |
| NFR-010 | Ukuran halaman | Kunjungan pertama ke tiap halaman pemain, setelah kompresi | JavaScript paling banyak 250 KB. Seluruh halaman termasuk gambar paling banyak 1 MB | MVP |
| NFR-011 | Waktu buka halaman | Kunjungan ponsel ke beranda, pasar, papan, quest dan tas lewat alamat publik situs | Pada 75% kunjungan, isi utama terlihat paling lama 2,5 detik dan tanggapan sentuhan paling lama 200 milidetik | MVP |
| NFR-012 | Ukuran aplikasi Owner | Setiap pembangunan rilis. WebView2 bawaan Windows tidak dihitung dan tidak dibawa pemasang | `.exe` dan pemasangnya masing-masing di bawah 10.000.000 byte | MVP |

### Cara verifikasi

Gunakan data awal dan urutan permintaan yang sama pada pengulangan. Catat beban, waktu pengamatan dan hasil tiap percobaan. Cara menghitung p95 dan waktu tersedia di bawah merupakan metode uji untuk tinjauan PO.

| Verifikasi | Langkah dan pembanding |
|---|---|
| Uji NFR-001 | Siapkan 100 akun aktif. Simpan daftar command dan waktu pengiriman relatif terhadap awal uji. Selama 1 jam kirim satu kelompok berisi 20 command sah serentak dari akun berbeda setiap 10 detik (OQ-124). Jumlahnya 360 kelompok atau 7.200 command. Putar akun, pertahankan jenis dan jadwal command yang sama saat mengulang uji, serta patuhi SEC-009. Untuk setiap command yang diterima selama jam itu, ukur selang dari penerimaan sampai respons pertama. Urutkan selang dari yang terpendek dan ambil nilai pada posisi 95% dari jumlah command, dibulatkan ke atas. Bandingkan dengan 1 detik. Periksa juga batas tiap interaksi di §8 secara terpisah. |
| Uji NFR-002 | Untuk kumpulan command yang sama, ukur dari penerimaan sampai hasil akhir, termasuk hasil yang tiba setelah jam ukur berakhir. Hitung p95 dengan cara yang sama dan bandingkan dengan 3 detik. Laporkan respons atau hasil yang hilang. Sampel yang tidak lengkap tidak membuktikan kedua target. |
| Uji NFR-003 | Cocokkan jumlah akun berbeda, waktu dan banyaknya command serentak dengan jadwal NFR-001 selama 1 jam. Beban yang kurang tidak membuktikan target. Pada beban yang sesuai, kedua p95 harus memenuhi batas dalam pengamatan yang sama. |
| Uji NFR-004 | Catat saldo dan unit kedua pihak. Selesaikan pembelian FR-018 tanpa gangguan sebagai pembanding. Dari keadaan awal yang sama, hentikan layanan sebelum pelunasan saat aksi berlangsung, lalu ulangi permintaan yang sama setelah layanan pulih. Ulangi untuk gangguan sesudah pelunasan sebelum jawaban. Cocokkan uang, potongan, unit dan riwayat dengan satu penyelesaian sah menurut SEC-006 dan SEC-007. Ulangi untuk tiap jenis mutasi nilai dengan hasil normal FR terkait. |
| Uji NFR-005 | Dalam pengujian, hentikan layanan bot dan situs secara bergantian. Untuk tiap gangguan, hitung selang sejak layanan berhenti melayani hingga deteksi pertama. Tanpa deteksi atau bila selang melebihi 5 menit, uji gagal. |
| Uji NFR-006 | Daftarkan semua ID FR Must pada versi yang diuji. Telusuri tiap ID sampai ke uji otomatis yang memeriksa kriterianya dan jalankan kembali. Hitung persentase ID Must yang memiliki bukti eksekusi yang cocok. Hitung setiap ID sekali. Laporkan ID tanpa bukti dan hasil gagal secara terpisah. Cakupan harus 100%. |
| Uji NFR-007 | Setelah pindah ke AWS, gunakan satu bulan kalender penuh. Batasi setiap selang gangguan bot atau situs pada bulan itu dan gabungkan waktu yang tumpang tindih. Kurangi durasi bulan dengan total waktu tidak tersedia, lalu bagi hasilnya dengan durasi bulan. Bandingkan persentase tanpa pembulatan dengan 99%. Jangan simpulkan ketersediaan dari periode tanpa data. |
| Uji NFR-008 | Gunakan kumpulan aksi asal yang sama dengan contoh dari tiap baris §6.3. Catat jumlah aksi dan seluruh catatan awal. Bagi jumlah byte setelah kompresi dengan jumlah aksi asal, lalu pulihkan dan cocokkan setiap catatan beserta atributnya. Tepat 40 byte per aksi lulus bila semua catatan utuh. Uji terpisah rata-rata di atas batas dengan catatan utuh dan satu catatan hilang di bawah batas. Keduanya gagal. |
| Uji NFR-009 | Jalankan beban NFR-001 selama 1 jam di laptop PO dengan dashboard Owner terbuka. Catat memori tiap proses secara berkala dan bandingkan nilai tertingginya dengan batas masing-masing. |
| Uji NFR-010 | Buka tiap halaman pemain dengan cache kosong. Jumlahkan byte yang diterima setelah kompresi, terpisah untuk JavaScript dan seluruh halaman. |
| Uji NFR-011 | Ikuti [cara mengukur di CR-014](../15-change-requests/CR-014-batas-ringan-bot-dan-situs.md#cara-mengukur-nfr-011). Sasaran yang dikejar 1,5 detik. Hasil di antara 1,5 dan 2,5 detik tetap lulus. |
| Uji NFR-012 | Catat ukuran `.exe` dan pemasangnya pada setiap pembangunan. Bila salah satunya mencapai 10.000.000 byte, pembangunan gagal dan berkas tidak diterbitkan. |

## 6. Security requirements dan audit

Uji setiap kontrol bersama FR yang dirujuk, dengan syarat lain terpenuhi. Bila sistem menolak akses, tindakan yang diminta tidak mengubah permainan atau hak akses. Percobaan tetap masuk audit. Penolakan oleh pemain mengikuti akibat pada FR terkait. Status USULAN pada sumber GDD tetap berlaku. [Bab 21](../02-gdd/21-moderation.md) dan [Bab 22](../02-gdd/22-anti-exploit.md) mengatur permainan. Sumber fungsi panel adalah keputusan OQ-005 dan OQ-007. Rincian izin dan kebijakan sesi mengikuti Phase 9.

### 6.1 Autentikasi dan sesi

#### SEC-001 · Identitas pemain

Sistem harus mengaitkan tindakan dengan pemilik identitas yang terverifikasi di kanal asal. FR-009 dan FR-010 menentukan tindakan dan data yang boleh diakses.

- Sumber: GAME-001, GAME-002, GAME-003, GAME-004, OQ-013, OQ-021
- Prioritas usulan: Must
- Rilis: MVP
- GIVEN pemain A menggunakan situs dan Discord serta sedang melihat profil publik B WHEN A mengubah bahasa pilihannya THEN hanya preferensi A berubah dan audit mengenali A di kedua kanal.
- GIVEN identitas A terverifikasi WHEN A mengajukan perubahan preferensi sebagai B THEN sistem menolak tindakan atas nama B. Uji juga tanpa identitas terverifikasi. Preferensi kedua akun tetap dan B tidak tercatat sebagai pelaku.

#### SEC-002 · Sesi situs dan panel

Sistem harus mensyaratkan sesi yang masih sah untuk data pribadi pemain dan setiap fungsi admin, termasuk kelanjutan aksi yang sudah dimulai.

- Sumber: OQ-005/OQ-007, OQ-013
- Prioritas usulan: Must
- Rilis: MVP
- GIVEN sesi aktif dan izin cukup WHEN pemilik sesi meminta data pribadinya atau staf menjalankan fungsi panel THEN sistem mengaitkan hasil dengan akun yang masuk. Uji seluruh fungsi pada §6.2.
- GIVEN sesi berakhir setelah pembacaan atau langkah pertama FR-006 WHEN pemohon meminta ulang data atau melanjutkan perubahan THEN sistem tidak mengirim data terlindungi atau menerapkan perubahan. Uji juga sesi yang tidak pernah sah dan sesi yang kedaluwarsa dengan izin akun tetap sama.

### 6.2 Otorisasi

#### SEC-003 · Izin per tindakan

Sistem harus memeriksa izin untuk tindakan dan sasaran yang diminta pada setiap akses panel, termasuk permintaan langsung. Uji pada FR-005, FR-006, FR-143 sampai FR-155 dan FR-158. FR-119 menguji peran dalam permainan.

- Sumber: OQ-005/OQ-007
- Prioritas usulan: Must
- Rilis: MVP sebagian
- GIVEN izin untuk satu fungsi dan sesi sah WHEN staf meminta fungsi tersebut secara langsung THEN hasil dan batas data sama dengan akses melalui panel. Uji setiap fungsi dengan izin yang sesuai.
- GIVEN sesi yang sama dan izin untuk fungsi pertama saja WHEN staf meminta fungsi kedua yang tidak diizinkan THEN sistem menolak tanpa mengungkap data atau mengubah sasaran. Uji juga setelah pencabutan izin tanpa menutup sesi. Gunakan FR-005, FR-006, FR-144, FR-147 dan FR-148 untuk kasus pencabutan yang sudah dirinci.

#### SEC-004 · Cakupan konfirmasi

Sistem harus membatasi konfirmasi FR-006 pada tindakan, pelaksana dan sasaran yang diperiksa. Persetujuan pemilik atas koreksi tetap merupakan syarat tersendiri.

- Sumber: OQ-005/OQ-007
- Prioritas usulan: Must
- Rilis: MVP sebagian
- GIVEN dua tindakan berbeda memenuhi syarat dan masing-masing sudah melalui langkah pertama WHEN pelaksana menyelesaikan konfirmasi untuk satu tindakan THEN hanya tindakan itu berlaku. Cocokkan dengan alasan dan pelaku di FR-148.
- GIVEN satu langkah pertama sah WHEN pelaksana mengganti jenis tindakan, mengganti peran yang hendak diberikan atau memakai langkah pertama milik pelaksana lain THEN sistem menolak penyelesaian meski izin untuk tindakan pengganti cukup. Uji perubahan jumlah, sasaran dan unit koreksi menurut FR-006 dan FR-146.

### 6.3 Audit

#### SEC-005 · Riwayat aktivitas

Sistem harus mencatat setiap percobaan pemain, staf dan pemilik di bot serta seluruh aktivitas situs sejak login. Hitungan pemakaian perintah sepanjang waktu harus dapat diperiksa per pemain dan per perintah. Staf berwenang melihat hitungan itu pada statistik pemain (OQ-109, FR-149). OQ-011 tetap terbuka untuk akses audit yang lebih luas.

- Sumber: OQ-075, OQ-109, OQ-113, OQ-005/OQ-007, GAME-902, RULEBOOK §5.10
- Prioritas usulan: Must
- Rilis: MVP sebagian
- GIVEN jumlah awal diketahui WHEN pemain memakai `profile` di dua server, masuk ke situs dan melihat penawaran THEN tiap tindakan dapat ditelusuri sendiri. Jumlah `profile` naik dua dan hitungan pemain lain tetap. Uji melewati pergantian periode menurut FR-149.
- GIVEN satu perintah ditolak sistem WHEN peninjau mencocokkan percobaan dengan riwayat THEN pemakaian perintah tetap bertambah satu tanpa catatan keberhasilan.
- GIVEN jual beli atau ajakan ditolak WHEN peninjau memeriksa alasannya THEN penolakan otomatis memuat alasan sistem dan penolakan oleh pemain memuat pilihan pemain dari daftar pendek. Uji pilihan “tanpa alasan” dan pastikan pemain tidak dapat memasukkan teks bebas.
- GIVEN catatan lama serta percobaan mengubahnya menurut FR-119 WHEN peninjau membaca riwayat setelah pergantian periode THEN semua catatan lama tetap utuh dan percobaan baru dapat dibedakan. Periksa larangan isi obrolan dan suara menurut FR-125 pada seluruh kategori.

#### SEC-006 · Keterlacakan nilai

Sistem harus menyimpan keadaan uang dan persediaan terkini beserta riwayat yang hanya bertambah. Setiap transaksi antarpemain memiliki satu nomor bersama bagi semua pihak.

- Sumber: OQ-075, OQ-005/OQ-007, GAME-051, GAME-571, GAME-811
- Prioritas usulan: Must
- Rilis: MVP
- GIVEN dua transaksi sah antara pemain yang sama dengan harga dan barang identik WHEN keduanya selesai THEN setiap transaksi memiliki nomor berbeda. Pada tiap nomor, perubahan kedua pihak dan biaya sesuai FR-018. Saldo serta stok awal ditambah seluruh perubahan sama dengan keadaan akhir.
- GIVEN pengajuan ditolak atau konfirmasi akhir dikirim ulang setelah transaksi selesai WHEN riwayat dibandingkan dengan keadaan terkini THEN masing-masing percobaan terlihat tanpa penyerahan, pelunasan atau nomor transaksi selesai tambahan. Uji koreksi sebagai entri baru menurut FR-005 dan FR-145.

#### Peristiwa dan masa simpan

Untuk setiap peristiwa, catat waktu, kanal, pelaku bila diketahui, tindakan, sasaran bila ada dan hasil aktual. Catat server bila relevan. Untuk pengamatan keramaian, hanya hitung aktivitas menurut GAME-902 dan FR-125. Pesan biasa bukan perintah bot. Gabungkan atribut yang berlaku pada peristiwa yang sama tanpa menggandakan hitungan. Atribut yang tidak dirinci PO merupakan usulan minimum untuk menguji OQ-075. Jangan simpan rahasia, isi obrolan atau suara. Uji ukuran dan keutuhan log menurut NFR-008 (OQ-077). OQ-009a masih harus menyelesaikan benturan retensi dengan penghapusan data pribadi.

| Peristiwa | Atribut tambahan yang disimpan | Masa simpan |
|---|---|---|
| Aksi pemain dan staf di bot, termasuk baca, interaksi lanjutan, pengulangan dan penolakan | Akun dan aksi asal. Untuk perintah, simpan nama perintah dan hasil tiap pemakaian untuk hitungan sepanjang waktu | Tanpa batas waktu |
| Login dan setiap aktivitas situs pemain maupun panel, termasuk baca dan penolakan | Akun bila diketahui, fungsi yang diminta dan objek yang diakses | Tanpa batas waktu |
| Perubahan uang, persediaan atau hak atas nilai, termasuk biaya, hadiah dan kompensasi | Aksi asal, pihak, jenis nilai atau unit, jumlah masuk atau keluar, kaitan koreksi dengan selisih asal | Tanpa batas waktu |
| Pengajuan dan penyelesaian jual beli antarpemain, masing-masing terpisah | Pihak, tahap, barang, jumlah, harga, biaya, nomor bersama saat terjadi transaksi | Tanpa batas waktu |
| Penolakan jual beli atau ajakan | Pihak, pengajuan terkait, pihak yang menolak dan alasan sistem atau pilihan pemain menurut OQ-113 | Tanpa batas waktu |
| Pemasangan, penawaran dan akhir lelang saat tersedia | Lelang, barang, pihak, nilai tawaran, dana ditahan atau dilepas dan nomor transaksi bila laku | Tanpa batas waktu |
| Tindakan staf dan pemilik termasuk pengajuan, persetujuan, konfirmasi, pelaksanaan dan percobaan yang ditolak | Pelaku per tahap, akun atau pengaturan sasaran, alasan bila diwajibkan, perubahan nilai atau hak yang benar-benar terjadi dan rujukan kompensasi bila ada | Tanpa batas waktu |

### 6.4 Integritas transaksi

#### SEC-007 · Kesatuan perubahan dan bukti

Sistem harus menyelesaikan seluruh perubahan nilai, catatan transaksi dan audit perubahan sebagai satu kesatuan. Gunakan hasil normal tiap FR sebagai pembanding setelah gangguan NFR-004.

- Sumber: GAME-048, GAME-051, GAME-471, GAME-571, GAME-849, OQ-005/OQ-007, OQ-075, RULEBOOK §5.5
- Prioritas usulan: Must
- Rilis: MVP
- GIVEN pelunasan berhasil tetapi pemain belum menerima hasil WHEN layanan berhenti lalu permintaan yang sama diulang THEN keadaan akhir, riwayat nilai dan audit perubahan sesuai satu keberhasilan. Uji pembayaran FR-018 dan praktik FR-004 termasuk hak, EXP dan jeda.
- GIVEN catatan transaksi atau audit perubahan tidak dapat diselesaikan WHEN sistem mencoba menuntaskan aksi THEN tidak ada perubahan sebagian, bukti pelunasan atau hasil sukses. Setelah layanan pulih, cocokkan percobaan dengan SEC-005 dan uji ulang hingga satu penyelesaian sah.

#### SEC-008 · Persaingan lintas kanal

Saat menyelesaikan aksi, sistem harus memeriksa ketersediaan dana dan unit serta pembatasan akun yang berlaku di semua kanal. FR-004, FR-078, FR-115 dan FR-124 menguji urutan pembekuan. Penyelesaian lelang yang tertunda mengikuti pengecualian OQ-090.

- Sumber: GAME-052, GAME-093, GAME-532, GAME-543, GAME-572, GAME-807, GAME-815, GAME-821, GAME-843, GAME-849, OQ-090
- Prioritas usulan: Must
- Rilis: MVP sebagian
- GIVEN dua paket berbeda dan saldo bebas tepat cukup untuk keduanya WHEN pembeli meminta satu paket di situs dan satu di Discord secara serentak THEN kedua kanal menunjukkan saldo bebas akhir yang sama setelah pelunasan FR-019. Periksa nomor transaksi menurut SEC-006.
- GIVEN saldo hanya cukup untuk satu pembelian WHEN kedua permintaan bersaing dan permintaan yang kalah diulang selama dana tetap kurang THEN kedua kanal menunjukkan hanya satu pembelian dan sisa saldo yang sama. Uji kedua urutan, lalu ulangi dengan pembekuan pembeli dari panel sebelum keduanya selesai. Dalam kasus terakhir tidak ada pelunasan dan pembekuan tetap berlaku.
- GIVEN penjual atau pemenang dibekukan pada tenggat lelang WHEN penutupan FR-081 diproses ulang selama pembekuan THEN barang dan dana tetap disisihkan di kedua kanal. Setelah seluruh pembekuan berakhir, hanya satu pelunasan boleh terjadi. Bila akun itu justru diblokir permanen, masing-masing pihak memperoleh kembali miliknya sekali tanpa pelunasan (FR-117).

### 6.5 Pembatasan laju

#### SEC-009 · Batas permintaan

Setiap akun memiliki dua jatah terpisah. Command Discord di semua server dan aksi pemain yang mengubah data di situs berbagi jatah 5 permintaan per 10 detik bergulir. Panel admin membatasi akun yang sama hingga 5 aksi yang mengubah data per 10 detik bergulir. Saat permintaan tiba, keluarkan dari hitungan terkait setiap permintaan yang sudah berumur 10 detik atau lebih.

Hanya penolakan karena batas permintaan yang tidak memakai jatah. Sistem menyebut sisa waktu tunggu saat menolak karena batas ini. Command yang ditolak karena aturan permainan tetap memakai satu kesempatan. Bedakan kedua jatah dari statistik sepanjang waktu FR-149, jeda FR-060 dan keramaian FR-125.

- Sumber: OQ-116, OQ-121, OQ-075, OQ-109, Playbook Phase 3 §E dan §G. Klik ganda saja tidak membuktikan kesengajaan (GAME-814).
- Prioritas usulan: Must
- Rilis: MVP
- GIVEN jatah akun masih utuh WHEN akun mengirim lima command sah bergantian di dua server pada detik 0, 2, 4, 6 dan 8 THEN kelimanya diterima. Akun lain dengan jatah utuh tetap dapat mengirim command.
- GIVEN lima command diterima pada detik 0, 2, 4, 6 dan 8 WHEN command keenam tiba pada detik 9 THEN sistem menolak dan menyebut sisa tunggu 1 detik. Tepat pada detik 10, command detik 0 keluar dari hitungan dan satu command sah diterima lagi. Ulangi dari keadaan yang sama dengan percobaan sesaat sebelum detik 10 yang masih harus ditolak. Teks pemberitahuan mengikuti Message Catalogue.
- GIVEN jatah pemain habis WHEN sistem menolak command karena batas permintaan THEN percobaan masuk audit SEC-005 dan statistik FR-149 tanpa memakai jatah tambahan, energi, uang atau barang. Waktu tunggu dan jeda permainan tidak bertambah.
- GIVEN empat command sudah terhitung dan belum ada yang berumur 10 detik WHEN pemain mengirim command kelima yang gagal karena syarat permainan THEN penolakan tercatat menurut SEC-005 dan FR-149 serta memakai kesempatan terakhir. Command sah berikutnya ditolak karena batas sampai command pertama keluar dari hitungan.
- GIVEN tersisa satu kesempatan WHEN dua command sah akun yang sama tiba serentak di server berbeda THEN tepat satu diterima. Keduanya tercatat dan penolakan menyebut waktu hingga jatah berikutnya.
- GIVEN jatah habis dan pilihan cerita masih sah WHEN pemain mengeklik dua kali tombol pilihan yang sama THEN sistem memproses pilihan sekali menurut FR-007 atau FR-046. Klik tidak memakai jatah command. Uji juga dengan jatah utuh dan periksa bahwa kelima kesempatan masih tersedia.
- GIVEN konfirmasi beli dari command yang sudah terbuka masih sah dan jatah pemain habis WHEN pemain mengeklik dua kali tombol konfirmasi yang sama THEN sistem menyelesaikan satu pembelian. Ulangi dengan jatah utuh. Tombol lanjutan tidak memakai satu pun dari lima kesempatan.
- GIVEN empat command Discord masih terhitung WHEN pemain melakukan satu aksi sah yang mengubah data di situs lalu mengirim command di server lain sebelum jatah pulih THEN aksi situs berhasil dan command ditolak karena batas. Ulangi dengan empat aksi situs dan satu command. Aksi situs berikutnya ditolak tanpa mengubah data sampai kesempatan pertama kembali tersedia.
- GIVEN staf juga bermain dan kedua jatahnya utuh WHEN ia membuka halaman pemain dan membaca panel admin sesuai izin THEN kedua jatah tetap utuh. Ulangi saat keduanya habis. Halaman tetap dapat dibaca. Bandingkan dengan command baca `profile` di Discord yang tunduk pada batas pemain.
- GIVEN staf berwenang melakukan lima aksi panel yang mengubah data pada detik 0, 2, 4, 6 dan 8 WHEN ia mencoba perubahan keenam pada detik 9 THEN sistem menolak tanpa mengubah sasaran atau memakai jatah tambahan dan menyebut sisa tunggu 1 detik. Tepat pada detik 10 satu perubahan sah dapat dilakukan lagi. Jatah staf lain tetap utuh bila belum dipakai.
- GIVEN staf telah memakai seluruh jatah pemain dan belum memakai jatah panel WHEN ia melakukan perubahan yang sah di panel sebelum jatah pemain pulih THEN perubahan berhasil dan hanya memakai satu kesempatan panel. Uji arah sebaliknya dengan jatah panel habis dan jatah pemain utuh. Command sah berhasil dan hanya memakai satu kesempatan pemain.

Perlindungan terhadap banjir permintaan di luar kedua hitungan dibahas pada Phase 9 (OQ-121).

### 6.6 Aplikasi Owner

#### SEC-010 · Fungsi Owner tertutup dari internet

Sistem hanya melayani fungsi Owner lewat layanan admin yang tidak dapat dicapai dari alamat publik (ADR-016).

- Sumber: CR-016
- Prioritas usulan: Must
- Rilis: MVP
- GIVEN alamat publik situs dan sesi Owner yang sah WHEN setiap halaman dan aksi Owner diminta lewat alamat itu THEN tidak ada data yang dikirim dan tidak ada nilai yang berubah.
- GIVEN perangkat di luar laptop, atau di luar jaringan pribadi setelah pindah ke AWS WHEN perangkat menghubungi porta layanan admin THEN koneksi tidak terbentuk.
- GIVEN aplikasi berjalan tanpa login, dengan akun pemain, atau dengan sesi yang berakhir (uji terpisah) WHEN fungsi Owner diminta langsung ke layanan THEN permintaan ditolak menurut SEC-002 dan SEC-003.
- GIVEN halaman dari situs lain dibuka di laptop yang sama saat sesi Owner aktif WHEN halaman itu mengirim permintaan ke layanan admin THEN permintaan ditolak tanpa perubahan.
- GIVEN berkas aplikasi yang sudah terpasang WHEN isinya diperiksa THEN tidak ada kata sandi basis data, token bot atau rahasia login.

#### SEC-011 · PIN aplikasi Owner

Layanan admin mensyaratkan login Discord akun Owner dan PIN yang benar. Nilai berikut dikunci di Phase 9.

- Sumber: CR-016
- Prioritas usulan: Must
- Rilis: MVP

| Hal | Nilai awal |
|---|---|
| Panjang | Minimal 6 angka |
| Diminta saat | Aplikasi dibuka, setelah 10 menit tidak dipakai, dan pada konfirmasi kedua tindakan berat |
| Tindakan berat | Koreksi uang atau barang dan blokir permanen |
| Salah 5 kali berturut-turut | Terkunci 15 menit dan Owner diberi tahu lewat DM |
| Penyimpanan | Hash lambat dengan garam acak, hanya di server |
| Lupa PIN | Diatur ulang lewat perintah di mesin server, tercatat di audit dan diberitahukan lewat DM |

Untuk tindakan berat, Owner memeriksa sasaran dan jumlah pada konfirmasi pertama. PIN menjadi konfirmasi kedua FR-006, bukan langkah ketiga. Tindakan lain memakai dua konfirmasi biasa tanpa PIN.

- GIVEN login Discord Owner yang sah tanpa PIN, atau PIN benar dengan akun Discord lain (uji terpisah) WHEN fungsi Owner diminta langsung ke layanan THEN permintaan ditolak tanpa data atau perubahan.
- GIVEN sesi yang sudah dibuka dengan PIN WHEN tidak ada tindakan Owner selama 10 menit THEN permintaan berikutnya ditolak sampai PIN dimasukkan lagi. Pembaruan layar otomatis tidak dihitung sebagai tindakan.
- GIVEN empat PIN salah berturut-turut WHEN PIN kelima juga salah THEN layanan menolak semua PIN selama 15 menit menurut waktu basis data, termasuk PIN benar dan setelah layanan dimulai ulang. Satu DM dikirim.
- GIVEN konfirmasi pertama tindakan berat sudah sah WHEN konfirmasi kedua dikirim tanpa PIN atau dengan PIN salah THEN tidak ada nilai atau hak yang berubah. Dengan PIN benar, tindakan berlaku sekali menurut FR-006 dan SEC-004.
- GIVEN PIN diatur ulang di mesin server WHEN perintah selesai THEN PIN lama dan semua sesi Owner tidak berlaku, dan audit mencatatnya. PIN tidak pernah tampil di log atau audit.

## 7. Aturan bisnis lintas fitur

Status USULAN pada aturan asal tetap berlaku. Kolom FR menunjukkan tempat pengujian terkait.

| Aturan lintas fitur | Sumber | FR terkait |
|---|---|---|
| Satu akun memakai saldo, stok, progres dan pembatasan yang sama di semua server. Untuk aksi yang tersedia di situs dan Discord, pergantian kanal tidak membuka hak kedua. | GAME-001, GAME-002, GAME-532, GAME-815 | FR-001, FR-009, FR-077, FR-115 |
| Waktu penerimaan menentukan hari dan pekan aksi. Hari berganti pukul 00.00 WIB, pekan pada Senin. Permintaan ulang tetap milik periode asal, termasuk bila musim sudah berganti. | GAME-375, GAME-381, GAME-841 | FR-059, FR-103, FR-104, FR-110 |
| Saldo, harga dan biaya memakai satuan terkecil bulat. Pengeluaran dan penyisihan bersama tidak boleh membuat saldo bebas negatif. Cadangan rumah tetap bagian dari saldo total. | GAME-041, GAME-048, GAME-052, GAME-843, GAME-844 | FR-018, FR-019, FR-080, FR-096, FR-098 |
| Pembayaran, potongan dan penyerahan berlaku bersama. Setiap perubahan nilai harus dapat ditelusuri ke aksi asal. Pengulangan tidak menambah debit, penerimaan atau barang. | GAME-051, GAME-471, GAME-533, GAME-571, OQ-075 | FR-004, FR-018, FR-020, FR-021, FR-088 |
| Satu unit, sisa energi atau hak terakhir hanya dapat dipakai sekali. Aksi yang kalah tidak menghabiskan sumber daya pihak lain. | GAME-093, GAME-373, GAME-572, GAME-843, GAME-849, GAME-942 | FR-004, FR-023, FR-062, FR-089, FR-124, FR-135 |
| Perdagangan, perbaikan dan pergantian profesi tidak menghapus pembuat asal. Periksa setiap unit dan seluruh asal gabungan saat pekerjaan, ujian, boss atau Mahakarya mensyaratkan hasil mitra. Independensi akun masih menunggu OQ-030. | GAME-135, GAME-208, GAME-290, GAME-690, GAME-943, GAME-980 | FR-027, FR-050, FR-070, FR-131, FR-138 |
| Satu masukan atau alat terpakai buatan mitra cukup untuk syarat asal quest mingguan. Syarat setiap unit pada pekerjaan lanjutan tetap berlaku. | GAME-208, GAME-342, GAME-697 | FR-027, FR-103, FR-104 |
| Pembelian biasa tidak memberi EXP praktik. Praktik menghabiskan bahan atau barang habis pakai. Perlengkapan dan struktur tetap utuh tetapi terikat permanen seperti pajangan galeri. | GAME-096, GAME-470, GAME-471 | FR-003, FR-004, FR-026, FR-075, FR-076 |
| Hadiah tanpa tahap produksi tidak menggantikan pasokan wajib. Penggabungan tidak boleh membebaskan hadiah terikat. | GAME-290, GAME-690, GAME-846, GAME-938, GAME-978 | FR-032, FR-070, FR-122, FR-131, FR-139 |
| Pernikahan tidak memberi kuasa atas aset pasangan. Kedua pihak tetap harus menyetujui isi jual beli yang sama. Hadiah ulang tahun ikut mengurangi batas pengirim. | GAME-561, GAME-562, GAME-566, GAME-576, GAME-603, GAME-610 | FR-088, FR-089, FR-090, FR-092 |
| Pembekuan lebih dahulu menggagalkan transaksi biasa bagi kedua pihak. Hasil yang sudah lunas tetap berlaku. Lelang pada tenggat mengikuti SEC-008. Bonus aman cerita dan paket event yang tertahan tidak boleh terbit dua kali. | GAME-235, GAME-543, GAME-807, GAME-815, GAME-845 | FR-007, FR-046, FR-078, FR-081, FR-112, FR-115 |
| Setiap perubahan nilai atau hak oleh staf maupun pemilik memerlukan alasan dan dua langkah konfirmasi. Koreksi memerlukan persetujuan pemilik, menambah entri kompensasi sebesar selisih terbukti dan tidak membuka kembali klaim. | OQ-005/OQ-007, OQ-075, GAME-802, GAME-803, GAME-811, GAME-813, GAME-847 | FR-005, FR-006, FR-120, FR-123, FR-145, FR-146, FR-147, FR-152, FR-153, FR-154, FR-155 |
| Saat maintenance, aksi baru pemain selain keluhan dan banding ditolak dengan pemberitahuan, aksi berjalan diselesaikan dan staf tetap dapat memakai panel. Tenggat lelang, party, temuan dan permintaan bertambah selama maintenance. Sisa waktu cerita, penawaran pasar, spesialti aktif dan musim ikut berhenti lalu berlanjut (OQ-125). Jeda tunggu, sanksi dan pergantian hari atau minggu tetap berjalan. Aturan waktu yang sama berlaku saat layanan terputus lebih dari `BATAS_SINYAL` (CR-017). | OQ-005/OQ-007, OQ-111, OQ-125, OQ-127, OQ-137 | FR-118, FR-150, FR-081, FR-082, FR-087, FR-127, FR-130 |

## 8. System Constraints Register

Batas Discord dicocokkan dengan dokumentasi resminya pada 2026-12-30.

| Batas | Acuan dan tindak lanjut |
|---|---|
| Slash command | Paling banyak 100 command global per aplikasi, 25 opsi per command dan 25 pilihan tetap per opsi. Nama, deskripsi dan nilai satu command beserta opsinya paling banyak 8.000 karakter ([Discord](https://docs.discord.com/developers/interactions/application-commands)). |
| Respons interaksi | Respons awal paling lambat 3 detik setelah interaksi diterima. Tindak lanjut hanya dapat dikirim selama 15 menit ([Discord](https://docs.discord.com/developers/interactions/receiving-and-responding)). NFR-001 lebih ketat dari batas ini. |
| Embed | Paling banyak 10 embed per pesan, 4.096 karakter per deskripsi dan 6.000 karakter untuk seluruh embed dalam satu pesan ([Discord](https://docs.discord.com/developers/resources/message)). |
| Komponen | Paling banyak 40 komponen per pesan, 5 tombol per baris dan 25 pilihan per menu ([Discord](https://docs.discord.com/developers/components/reference)). |
| Laju permintaan ke Discord | 50 permintaan per detik per bot, di luar respons interaksi. Batas per rute dibaca dari jawaban Discord ([Discord](https://docs.discord.com/developers/topics/rate-limits)). |
| Izin data khusus | Isi pesan dan daftar anggota termasuk izin khusus yang ditinjau Discord setelah lebih dari 10.000 pengguna ([Discord](https://docs.discord.com/developers/events/gateway)). GAME-902 tidak memerlukan isi pesan. |
| Cakupan server | Perkiraan sekitar lima server pada tahun pertama (Charter). |
| Operasi | Rp0 per bulan saat lokal di laptop PO. Saat beralih, target satu EC2 ARM tanpa basis data terkelola. Anggaran AWS menunggu OQ-024. |
| Kapasitas pengembangan | Satu pengembang dibantu AI, sekitar 16–18 jam pada minggu normal dan 6–8 jam pada minggu tersibuk (Charter, OQ-014). |
| Waktu permainan | Acuan waktu basis data untuk jeda dan kedaluwarsa (RULEBOOK §5). |

## 9. Lampiran traceability dan tinjauan

[OS-RTM-001](OS-RTM-001_Requirement-Traceability-Matrix.md) mencatat setiap sumber. [OS-SRS-002](OS-SRS-002_Use-Case-User-Story-Catalogue.md) memuat aktor, prasyarat, alur utama, alternatif, kegagalan, hasil dan FR terkait untuk alur bertahap serta setiap fungsi admin.

[Hasil TASK-048](../ai/tasks/TASK-048-keputusan-oq-116-119-dan-kesiapan-g2.md#hasil) mencatat pemeriksaan Phase 3 §K dan §O. [Hasil TASK-049](../ai/tasks/TASK-049-finalisasi-dokumen-phase-3.md#hasil) memperbarui butir yang berubah setelah CR-010 dan keputusan OQ-121. Setelah itu PO menyetujui OQ-122 dan OQ-123 pada FR-143. PO menyetujui baseline Phase 3 pada 2026-12-31. [Tinjauan akhir](phase3-exit-review.md) memuat pemeriksaannya.
