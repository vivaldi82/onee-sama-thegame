# Bab 21 · Moderation

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Staf meninjau dugaan pelanggaran, membatasi tindakan pemain dan memulihkan nilai yang keliru. Batas kewenangan mengikuti Catatan Keputusan OQ-007. Tingkat sanksi mengikuti OQ-067.

## Aturan inti

GAME-801 Sengaja menggandakan hadiah, memakai akun ganda untuk mengambil hak berulang, merekayasa transfer untuk menghindari batas, atau memalsukan keramaian demi temuan merupakan pelanggaran (USULAN, OQ-030, CR-002).

GAME-802 Staf yang berwenang dapat meninjau profil, statistik dan riwayat ledger pemain, membekukan akun, menangguhkan pemain serta mengoreksi saldo atau persediaan (OQ-007).

GAME-803 Setiap tindakan staf yang mengubah nilai atau hak akses memerlukan alasan dan konfirmasi dua langkah. Riwayat aktivitas mencatat pelaksana dan tindakannya, termasuk tindakan pemilik (OQ-007).

GAME-804 Jika terdapat bukti nilai bermasalah yang masih dapat dipindahkan, staf dapat membekukan perubahan nilai akun selama pemeriksaan. Staf mencabut pembekuan bila dugaan tidak terbukti (USULAN, OQ-067).

GAME-805 Setelah pelanggaran terbukti, staf mengoreksi dampak yang terukur. Jika pemain mengulangi pelanggaran yang sudah terbukti, staf dapat menangguhkan aksi permainan selama `MASA_SUSPEND` (USULAN, OQ-067).

## Aturan tepi

GAME-806 Pembekuan tetap mengizinkan pemain melihat profil. Penangguhan berakhir tepat saat masa sanksi habis tanpa membatalkan pembekuan lain yang masih berlaku (USULAN).

GAME-807 Jika transaksi selesai sebelum pembekuan, staf menilai hasil akhirnya. Jika pembekuan berlaku lebih dulu, transaksi yang mengubah nilai pemain gagal bagi semua pihak, termasuk pembelian atas penawaran lama (USULAN).

GAME-808 Koreksi staf yang berwenang tetap dapat memulihkan nilai selama pembekuan tanpa memberi pemain hak bertransaksi (USULAN).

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
| `MASA_SUSPEND` | Hari per penangguhan | Keputusan PO tentang dampak sanksi terhadap pemain dan mitra |

## OPEN QUESTION

OQ-030 masih membatasi pembuktian independensi akun. Kewenangan rinci dan audit mengikuti Phase 9. OQ-007 menunda penghentian per fitur dan penanganan permintaan data pemain.

```text
DIPUTUSKAN PO 2026-12-23: OQ-067 Bagaimana membedakan penanganan dugaan, pelanggaran terbukti dan pengulangan?
Context : OQ-007 menyediakan freeze, suspend dan koreksi tanpa menentukan tingkat sanksi.
Blocking: Selesai.
Putusan : Bekukan perubahan nilai yang berisiko selama pemeriksaan, pulihkan selisih yang terbukti dan gunakan penangguhan sementara untuk pelanggaran berulang.
Impact  : Hukuman otomatis dapat menghentikan pemasok sah. Koreksi berlebih dapat menggandakan aset.
```
