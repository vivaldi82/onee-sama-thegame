# Bab 21 · Moderation

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Staf meninjau dugaan pelanggaran, membatasi tindakan pemain dan memulihkan nilai yang keliru. Batas kewenangan mengikuti Catatan Keputusan OQ-007. Tingkat sanksi mengikuti OQ-067, dan pembagian peran staf mengikuti putusan PO 2026-12-24. Rilis pertama cukup memakai peran pemilik bot.

## Aturan inti

GAME-801 Sengaja menggandakan hadiah, memakai akun ganda untuk mengambil hak berulang, merekayasa transfer untuk menghindari batas, atau memalsukan keramaian demi temuan merupakan pelanggaran (USULAN, OQ-030, CR-002).

GAME-802 Staf yang berwenang dapat meninjau profil, statistik dan riwayat ledger pemain, serta membekukan atau menangguhkan akun untuk sementara. Koreksi saldo atau persediaan hanya berjalan setelah disetujui pemilik bot (OQ-007, PO 2026-12-24).

GAME-803 Setiap tindakan staf yang mengubah nilai atau hak akses memerlukan alasan dan konfirmasi dua langkah. Riwayat aktivitas mencatat pelaksana dan tindakannya, termasuk tindakan pemilik (OQ-007).

GAME-804 Jika terdapat bukti nilai bermasalah yang masih dapat dipindahkan, staf dapat membekukan perubahan nilai akun selama pemeriksaan. Staf mencabut pembekuan bila dugaan tidak terbukti (USULAN, OQ-067).

GAME-805 Setelah pelanggaran terbukti, dampak yang terukur dikoreksi menurut GAME-802. Sanksi normalnya adalah penangguhan, yaitu pembekuan akun selama `MASA_SUSPEND`: 1 hari untuk pelanggaran pertama, 7 hari untuk yang kedua dan 30 hari untuk yang ketiga (PO 2026-12-24, menyesuaikan OQ-067). Masa sanksi dihitung penuh sejak keputusan, 24 jam untuk setiap hari (PO 2026-12-30, OQ-102, CR-009).

GAME-816 Peran yang tersedia adalah pemilik bot, pengelola event dan moderator. Pemilik bot mengangkat staf dan dapat mencabut aksesnya kapan saja. Pengelola event hanya membuat permintaan Onee-sama, sedangkan moderator hanya melihat log pemain dan membatasi akun sementara (PO 2026-12-24. Izin rinci dikunci di Phase 9).

GAME-817 Staf tidak dapat menambah uang atau barang langsung ke akun siapa pun, termasuk akunnya sendiri. Staf juga tidak dapat mengubah atau menghapus log, termasuk catatan tindakannya sendiri (PO 2026-12-24).

GAME-818 Pemain menyampaikan keluhan dengan menceritakannya lewat perintah bot. Moderator meninjaunya, lalu mengajukan kasus yang layak kepada pemilik bot. Penggantian uang atau barang yang hilang baru diterbitkan setelah pemilik bot menyetujuinya (PO 2026-12-24). Selama belum ada moderator, keluhan langsung menuju pemilik bot (PO 2026-12-30, OQ-101, CR-009).

GAME-819 Hanya pemilik bot yang dapat memblokir akun secara permanen, sebagai hukuman terberat untuk pelanggaran paling parah (PO 2026-12-24). Pemblokiran memerlukan pelanggaran yang terbukti dan mengikuti GAME-803 (USULAN).

GAME-820 Hadiah permintaan Onee-sama yang dibuat pengelola event memakai jatah tersendiri, terpisah dari `ANGGARAN_ONEE_SAMA`. Permintaan berikutnya baru dapat dibuat setelah `JEDA_EVENT` berlalu sejak permintaan sebelumnya berakhir menurut GAME-557, dan pemilik bot dapat mengubah jeda itu. Total hadiah satu permintaan tidak boleh melampaui `BATAS_HADIAH_EVENT` yang ditetapkan pemilik bot (PO 2026-12-24, OQ-070). Semua pengelola event memakai satu jeda bersama. Jeda yang sedang berjalan memakai nilai lama, dan nilai baru dipakai setelah event berikutnya (PO 2026-12-30, OQ-103, CR-009).

GAME-823 `JEDA_EVENT` dapat diubah langsung oleh pemilik bot tanpa CR, sebagai pengecualian dari batasan angka ekonomi OQ-007 (PO 2026-12-24). Perubahan berlaku mulai event berikutnya dan dicatat menurut GAME-803. Angka ekonomi lain, termasuk `ANGGARAN_ONEE_SAMA` dan `BATAS_HADIAH_EVENT`, tetap berubah lewat CR (USULAN).

GAME-824 Pelanggaran keempat dan seterusnya naik ke pemilik bot untuk dipertimbangkan pemblokiran permanen. Pelanggaran paling parah, misalnya sengaja menggandakan uang lewat bug, dapat langsung dibawa ke pemilik bot tanpa melewati urutan GAME-805 (PO 2026-12-24). Akun tetap dibekukan selama menunggu keputusan pemilik bot. Bila tidak diblokir, sanksi pelanggaran keempat dan seterusnya adalah 30 hari (PO 2026-12-30, OQ-102, CR-009).

## Aturan tepi

GAME-806 Pembekuan tetap mengizinkan pemain melihat profil. Penangguhan berakhir tepat saat masa sanksi habis tanpa membatalkan pembekuan lain yang masih berlaku (USULAN).

GAME-807 Jika transaksi selesai sebelum pembekuan, staf menilai hasil akhirnya. Jika pembekuan berlaku lebih dulu, transaksi yang mengubah nilai pemain gagal bagi semua pihak, termasuk pembelian atas penawaran lama (USULAN).

GAME-808 Koreksi yang disetujui pemilik bot tetap dapat memulihkan nilai selama pembekuan tanpa memberi pemain hak bertransaksi (USULAN).

GAME-821 Saat akun diblokir permanen, penawaran dan permintaannya yang masih terbuka ditarik dari pasar. Lelangnya dibatalkan dan uang penawar tertinggi dibebaskan (PO 2026-12-24). Transaksi yang sudah selesai tetap berlaku (USULAN). Bila penawar tertinggi pada lelang pemain lain diblokir permanen sebelum tenggat, tawarannya gugur dan uangnya dibebaskan. Lelang berjalan lagi dari harga awal sampai tenggat yang sama, dan tawaran berikutnya diperlakukan sebagai tawaran pertama menurut GAME-542 (PO 2026-12-31, OQ-119, CR-010).

GAME-822 Pemain yang ditangguhkan dapat mengajukan banding lewat perintah bot, yang tetap dapat dipakai selama akunnya dibekukan. Banding tidak ditinjau oleh moderator yang membekukan akun itu, dan langsung menuju pemilik bot selama hanya ada satu moderator (PO 2026-12-24). Masa sanksi tetap berjalan selama banding ditinjau (USULAN). Selama belum ada moderator, banding juga langsung menuju pemilik bot. Banding yang dikabulkan mengakhiri sanksi dan mengeluarkan pelanggaran itu dari hitungan GAME-805. Catatannya tetap ada (PO 2026-12-30, OQ-101, CR-009).

## Kondisi kegagalan

GAME-809 Tindakan tanpa kewenangan, alasan atau konfirmasi yang diwajibkan gagal tanpa mengubah nilai atau hak akses (OQ-007).

GAME-810 Jika selisih tidak dapat dibuktikan atau pengurangannya melebihi stok atau saldo yang tersedia, staf tidak menerapkan koreksi sebagian dan meninjau kembali perpindahan berikutnya (USULAN).

## Interaksi dengan sistem lain

GAME-811 Koreksi saldo dan persediaan menambah entri kompensasi. Riwayat ledger semula tetap hanya dapat dibaca. Koreksi tidak mengubah angka ekonomi yang memerlukan CR (OQ-007).

GAME-812 Perubahan persediaan mempertahankan asal, tahap, seri dan kondisi yang dapat dibuktikan. Koreksi tidak menerbitkan bukti kerja, kelulusan atau hak hadiah baru (USULAN, GAME-121, GAME-142, CR-002).

## Anti-exploit

GAME-813 Konfirmasi berulang atau dua koreksi serentak untuk selisih yang sama tidak boleh memulihkan lebih dari selisih yang terbukti. Kesalahan koreksi ditangani dengan entri kompensasi berikutnya (USULAN).

GAME-814 Perdagangan timbal balik, koneksi voice yang lama atau klik ganda saja tidak membuktikan kesengajaan. Staf memeriksa hubungan antara tindakan, hak yang dilanggar dan nilai yang diperoleh sebelum menjatuhkan sanksi (USULAN, OQ-030, CR-002).

GAME-815 Pindah server tidak mengakhiri pembekuan atau penangguhan. Berakhirnya pembatasan tidak mengulang hadiah yang sudah diterima (USULAN, GAME-002).

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Saldo dan barang | Kompensasi kekurangan yang terbukti | Penarikan kelebihan yang terbukti. Catat selisih bersih terpisah dari hasil bermain |
| Hak akses | Pencabutan pembatasan atau akhir penangguhan | Pembatasan tidak menghapus aset |

## Balancing assumption

Bandingkan salah sasaran pada pemasok yang rutin bertransaksi dengan kasus pengembalian nilai lewat perantara. Uji pembelian tertunda ketika akun dibekukan dan koreksi saat barang sudah berpindah (RSK-015).

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `MASA_SUSPEND` | Hari per penangguhan menurut urutan pelanggaran | 1, 7 lalu 30 hari (PO 2026-12-24) |
| `JEDA_EVENT` | Hari sejak permintaan event sebelumnya berakhir | 14 hari (PO 2026-12-24), dapat diubah pemilik bot |
| `BATAS_HADIAH_EVENT` | Satuan mata uang terkecil per permintaan | Tambahan uang baru yang tidak memicu inflasi, simulasi Phase 7 |

## OPEN QUESTION

OQ-030 masih membatasi pembuktian independensi akun. Kewenangan rinci dan audit mengikuti Phase 9. Penghentian per fitur masuk rilis pertama lewat CR-012, dan daftar tombolnya menunggu OQ-126. OQ-007 menunda penanganan permintaan data pemain.

```text
DIPUTUSKAN PO 2026-12-24: OQ-070 Berapa lama jeda antarevent dan berapa batas hadiah tiap event bagi pengelola event?
Context : PO 2026-12-24 memisahkan jatah pengelola event dari anggaran mingguan pemilik bot dan meminta jedanya diatur.
Blocking: Selesai.
Putusan : Jeda 2 minggu sejak event sebelumnya berakhir, dapat diubah pemilik bot. Setiap event memiliki batas total hadiah, dan angkanya dicari di Phase 7.
Impact  : Tanpa jeda dan batas, jatah terpisah menambah uang baru tanpa kendali (RSK-002).
```

```text
DIPUTUSKAN PO 2026-12-23: OQ-067 Bagaimana membedakan penanganan dugaan, pelanggaran terbukti dan pengulangan?
Context : OQ-007 menyediakan freeze, suspend dan koreksi tanpa menentukan tingkat sanksi.
Blocking: Selesai.
Putusan : Bekukan perubahan nilai yang berisiko selama pemeriksaan, pulihkan selisih yang terbukti dan gunakan penangguhan sementara untuk pelanggaran berulang. Disesuaikan PO 2026-12-24: pembekuan berjangka menjadi sanksi normal (GAME-805).
Impact  : Hukuman otomatis dapat menghentikan pemasok sah. Koreksi berlebih dapat menggandakan aset.
```
