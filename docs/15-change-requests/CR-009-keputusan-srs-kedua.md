# CR-009 · Keputusan kedua dari penyusunan SRS

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-009 |
| Tanggal Diajukan | 2026-12-30 |
| Pengaju | Claude, menurut keputusan PO atas OQ-088 s.d. OQ-096 dan OQ-099 s.d. OQ-108 |
| Kelas | Major. Perubahan ini menentukan harga terendah, hadiah, sanksi dan peluang. |
| Requested Change | Tulis keputusan PO ke GDD menurut teks di bawah, termasuk satu aturan baru GAME-580. |
| Reason | TASK-042 dan TASK-044 menemukan bahwa GDD belum menjawab hal-hal ini. |
| Affected Systems | Jual beli langsung, pasar, lelang, permintaan Onee-sama, ulang tahun, pernikahan, quest, moderasi, temuan, boss dan Mahakarya. |
| Affected Documents | OS-GDD-001 dan OS-GDD-002 1.4 → 1.5, Bab 01, 14, 15, 16, 18, 21, 23, 24 dan 25. SRS dan RTM setelahnya. |
| Affected Requirements | GAME-018, GAME-524, GAME-542, GAME-543, GAME-544, GAME-552, GAME-554, GAME-566, GAME-577, GAME-615, GAME-697, GAME-700, GAME-702, GAME-805, GAME-818, GAME-820, GAME-822, GAME-824, GAME-907, GAME-944, GAME-945, GAME-946, GAME-949, GAME-950, GAME-951, GAME-970. Baru: GAME-580 |
| Database Impact | Harga acuan bahan harus dapat dibaca saat usulan jual beli dibuat dan saat diselesaikan. Rancangannya menunggu Phase 6. |
| Economy Impact | Parameter baru `UNTUNG_MINIMAL` = 5% dari PO. Dampaknya belum disimulasikan. Lihat Risiko. |
| Security Impact | Uji harga acuan yang digerakkan lewat penjualan antarakun, dan perubahan harga acuan di antara persetujuan dan penyelesaian. |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Belum ada rilis. Pesan penolakan harga menyebut harga terendah yang sah. |
| Decision | Approved |
| Decision Date | 2026-12-30 |
| Decision Rationale | PO sudah memutuskan arahnya pada 2026-12-30 23:50 UTC+9. Teks dan cara hitung GAME-580 disetujui pada 23:53: "Ok saya setuju silahkan dilanjut". |
| Related ADR | — |
| Implemented In | Dokumen pada 2026-12-30: GDD dan Rule Index 1.5. SRS dan RTM diselaraskan lewat TASK-046. Belum ada implementasi bot. |

## Aturan baru

GAME-580: "Harga jual beli langsung setelah dikurangi `BIAYA_TRANSFER` harus lebih dari nol dan paling sedikit sebesar biaya produksi acuan ditambah `UNTUNG_MINIMAL`. Harga terendah dibulatkan ke atas satu kali. Usulan di bawahnya ditolak dengan menyebut harga terendah itu. Harga terendah dihitung saat usulan dibuat dan tidak diperiksa lagi sesudahnya."

Biaya produksi acuan dihitung sebagai berikut:

| Barang | Biaya produksi acuan per unit |
|---|---|
| Barang dengan resep | Jumlah harga acuan bahan yang habis dalam satu resep, dibagi jumlah hasil resep itu. Bahan dihitung pada tahap terendah yang sah untuk resep tersebut. |
| Perlengkapan dan struktur bekas | Biaya barang utuh dikali sisa daya tahan, dibagi daya tahan penuh. |
| Hasil pekerjaan dasar, temuan dan barang lain tanpa bahan | Nol. Penjual cukup menerima lebih dari nol setelah biaya jual beli. |

- Harga acuan bahan memakai cara GAME-554: rata-rata `JUMLAH_ACUAN` penjualan pasar terakhir. Selama penjualannya belum cukup, dipakai `HARGA_SISTEM` atau `HARGA_ACUAN`.
- Semua pemain memakai patokan yang sama. Harga yang benar-benar dibayar pembuat, energi, keausan alat dan mutu hasil tidak dihitung.
- Hadiah ulang tahun GAME-576 dikecualikan.
- Contoh dengan angka karangan: bahan acuan 100 dan biaya jual beli 5. Untung 5% dari 100 adalah 5, sehingga harga terendah 110.

PO memutuskan cakupannya hanya jual beli langsung (23:51 UTC+9). Pasar dan lelang tidak berubah.

## Perubahan aturan lain

| Aturan | Tambahan teks | Asal |
|---|---|---|
| GAME-018 | "Masa tunggu dihitung per hari permainan menurut GAME-381. Pada tahun tanpa 29 Februari, ulang tahun dan genap setahun untuk tanggal itu jatuh pada 28 Februari." | OQ-099 |
| GAME-524 | "Penjual tidak dapat membeli penawarannya sendiri." | OQ-088 |
| GAME-542 | "Tawaran pertama boleh sama dengan harga awal. Tawaran berikutnya harus lebih tinggi. Pada nilai yang sama, tawaran yang lebih dulu diterima berlaku." | OQ-089 |
| GAME-544 | "Rentang itu mencakup titik awalnya, dan perpanjangan dihitung dari tenggat lama." | OQ-089 |
| GAME-543 | "Bila penjual atau pemenang sedang dibekukan saat lelang berakhir, barang dan uang tetap disisihkan dan lelang diselesaikan sekali setelah pembekuan berakhir. Bila akun itu akhirnya diblokir permanen, barang dan uang kembali ke pemilik masing-masing." | OQ-090 |
| GAME-554 | "Penjualan yang dihitung adalah pembelian penawaran pasar, termasuk untuk praktik, dengan harga sebelum potongan. Permintaan pemain, lelang dan jual beli langsung tidak dihitung." | OQ-091 |
| GAME-552 | "Pengelola event hanya dapat memasang hadiah uang. Hadiah lain hanya dipasang pemilik bot." | OQ-092 |
| GAME-566 | "Hadiah ulang tahun ikut dihitung dalam batas pemberi." | OQ-093 |
| GAME-577 | "Dua barang berarti dua unit." | OQ-093 |
| GAME-615 | "Usia pernikahan bertambah satu setiap pergantian hari menurut GAME-381." | OQ-094 |
| GAME-697 | "Satu unit masukan atau satu alat terpakai buatan pemain lain sudah memenuhi syarat ini." | OQ-095 |
| GAME-700 | "Pekerjaan dan klaim harus terjadi pada hari yang sama." | OQ-096 |
| GAME-702 | "Profesi aktif dilihat saat klaim." | OQ-096 |
| GAME-818 | "Selama belum ada moderator, keluhan langsung menuju pemilik bot." | OQ-101 |
| GAME-822 | "Selama belum ada moderator, banding juga langsung menuju pemilik bot. Banding yang dikabulkan mengakhiri sanksi dan mengeluarkan pelanggaran itu dari hitungan GAME-805. Catatannya tetap ada." | OQ-101 |
| GAME-805 | "Masa sanksi dihitung penuh sejak keputusan, 24 jam untuk setiap hari." | OQ-102 |
| GAME-824 | "Akun tetap dibekukan selama menunggu keputusan pemilik bot. Bila tidak diblokir, sanksi pelanggaran keempat dan seterusnya adalah 30 hari." | OQ-102 |
| GAME-820 | "Semua pengelola event memakai satu jeda bersama. Jeda yang sedang berjalan memakai nilai lama, dan nilai baru dipakai setelah event berikutnya." | OQ-103 |
| GAME-907 | "Jenis barang diundi saat temuan muncul dan langsung terlihat oleh anggota server." | OQ-104 |
| GAME-949 | "Pembuat party memulai pertarungan setelah semua anggota siap." | OQ-105 |
| GAME-951 | "Party lengkap yang belum mulai saat `MASA_PARTY` berakhir juga bubar tanpa biaya." | OQ-105 |
| GAME-945 | "Dalam party, pengaruh mutu adalah rata-rata seluruh anggota. Peluang akhir tidak melampaui peluang maksimum." | OQ-106 |
| GAME-946 | "Dalam party, tambahan peluang seluruh anggota dirata-ratakan." | OQ-106 |
| GAME-950 | "Setiap anggota menerima bahan langka dalam jumlah yang sama." | OQ-107 |
| GAME-944 | "Dalam party, barang ini diundi sekali. Bila berhasil, setiap anggota mendapat satu. Peluangnya diatur menurut ukuran party di Phase 7." | OQ-107 |
| GAME-970 | "Pembuatan tidak memakai energi atau jeda. Barang langka yang terpasang tidak memberi efek dan tidak aus." | OQ-108 |

OQ-077 dan OQ-109 s.d. OQ-113 tidak mengubah GDD. Keputusannya masuk ke SRS.

## Risiko GAME-580

- Batas ini belum pernah diuji. Model simulasi hanya memuat pasar dan permintaan, tanpa jual beli langsung. Pengujiannya masuk Phase 7.
- Pemain tidak dapat membantu teman dengan harga murah untuk barang yang memakai bahan. Hasil pekerjaan dasar masih dapat dijual murah.
- Bila harga bahan naik tajam, barang lama harus dijual lebih mahal lewat jalur langsung. Penjual masih dapat memakai pasar.
- Pemain dapat mencoba menaikkan harga acuan dengan membeli bahan sendiri lewat akun lain. `JUMLAH_ACUAN` perlu cukup besar.
- Memakai bahan pada tahap terendah mencegah batas untung bertumpuk di setiap tahap produksi. Akibatnya, pembuat yang memakai bahan lebih mahal masih dapat merugi.
