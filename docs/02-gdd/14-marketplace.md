# Bab 14 · Marketplace

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Pasar global mempertemukan pemasok dengan pembeli lintas server. Pemain dapat menawarkan hasil kerja dan kembali setelah mitra membelinya.

## Aturan inti

GAME-521 Pemain dapat menemukan penawaran dari server lain dalam ekonomi yang sama (OQ-001).

GAME-522 Penawaran mengidentifikasi barang, jumlah, asal produksi dan harga yang harus dibayar sebelum pembeli menyetujui transaksi.

GAME-523 Penjual tetap memiliki barang yang belum terjual dan belum menerima hasil penjualan.

GAME-524 Saat pembelian selesai, pembeli memperoleh jumlah yang disepakati dan penjual menerima pembayaran menurut Bab 02.

GAME-537 Pasar juga menyediakan barang umum yang dipasok sistem. Pembayarannya keluar dari ekonomi (PO 2026-12-22 23:06).

GAME-538 Barang umum dari sistem setara hasil dasar dan tidak memiliki pembuat pemain, sehingga gagal memenuhi masukan pekerjaan lanjutan, ujian, boss dan Mahakarya (USULAN, OQ-029, OQ-069).

GAME-539 Sistem menjual barang umum pada `HARGA_SISTEM` yang lebih tinggi daripada harga wajar barang pemain, paling banyak `JATAH_BELI_SISTEM` unit per pemain per hari (USULAN, OQ-069).

GAME-540 Sistem tidak membeli barang dari pemain (USULAN, OQ-069).

GAME-541 Lelang menerima barang langka berefek yang tidak soulbound, dan barang itu tidak dapat dipasang sebagai penawaran biasa (PO 2026-12-22 23:07, GAME-150).

GAME-542 Penjual menetapkan harga awal, dan lelang terbuka bagi pemain semua server selama `DURASI_LELANG`. Penawar tertinggi saat waktu habis memperoleh barang (USULAN, OQ-048).

GAME-543 Uang penawar tertinggi disisihkan sampai lelang selesai dan langsung bebas kembali saat penawarannya terlampaui (USULAN, OQ-048).

GAME-544 Penawaran yang masuk dalam `PERPANJANGAN_LELANG` terakhir memperpanjang lelang selama waktu yang sama (USULAN, OQ-048).

GAME-545 Potongan lelang dibayar penjual dari harga akhir dan keluar dari ekonomi (PO 2026-12-22 23:06 untuk potongan penjualan. Pihak pembayar: USULAN).

## Aturan tepi

GAME-525 Tanpa penawaran pemain, pasar hanya menyediakan barang umum GAME-537 dan tidak menghasilkan uang bagi penjual (OQ-037).

GAME-526 Jika `BATAS_PENAWARAN` berlaku, penawaran yang mencapai batas diterima dan tambahan di atas batas ditolak.

GAME-527 Jika `MASA_PENAWARAN` diterapkan, penawaran tidak dapat dibeli sejak waktu berakhirnya.

GAME-546 Penjual tidak dapat menawar lelangnya sendiri atau menariknya setelah ada penawaran. Lelang tanpa penawar mengembalikan barang kepada penjual (USULAN, OQ-048).

## Kondisi kegagalan

GAME-528 Pembelian gagal tanpa pembayaran jika barang sudah terjual, tidak memenuhi syarat perdagangan, atau tidak lagi tersedia dalam jumlah yang disepakati.

GAME-529 Jika harga atau barang berubah sejak pembeli menyetujuinya, transaksi dengan syarat lama gagal tanpa memindahkan nilai.

GAME-530 Saldo yang kurang untuk total pembayaran atau persediaan yang tidak muat menggagalkan pembelian bagi kedua pihak.

## Interaksi dengan sistem lain

GAME-531 Pembelian mempertahankan pembuat, tahap hasil dan kondisi barang menurut Bab 04–05.

GAME-532 Melihat store atau lelang di situs (OQ-013) tidak menyelesaikan pembelian. Alur transaksi bab ini memakai slash command Discord (OQ-021).

## Anti-exploit

GAME-533 Klik ganda pada pembelian yang sama tidak menggandakan pembayaran atau barang.

GAME-534 Jika pembelian, penarikan penawaran dan pertukaran Bab 15 memperebutkan unit terakhir, hanya satu pihak yang dapat memperoleh atau mempertahankan unit itu.

GAME-535 Perdagangan melingkar melalui akun perantara tidak mengubah pembuat atau membuktikan pemakaian lanjutan (OQ-030, RSK-015).

GAME-536 Memasang ulang atau menjual kembali barang tidak menerbitkan ulang hadiah produksi.

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Barang dan uang | Penerimaan dari pihak lawan | Penyerahan ke pihak lawan, tanpa perubahan total dari transfer itu sendiri |
| Biaya pasar | Tidak berlaku | `BIAYA_PASAR` hanya menjadi sink jika dikeluarkan dari ekonomi |

## Balancing assumption

Uji apakah pemasok masih dapat menjual hasil bernilai rendah setelah biaya dan apakah batas penawaran menyisakan ruang untuk kedua cabang. Bandingkan penjualan wajar dengan jual beli melingkar dan pemecahan transaksi (RSK-002, RSK-015).

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `BATAS_PENAWARAN` | Penawaran aktif per pemain | Ragam stok dan penawaran bersamaan antarserver |
| `MASA_PENAWARAN` | Jam per penawaran | Jarak antarsesi penjual dan pembeli dalam Bersambung |
| `BIAYA_PASAR` | Satuan mata uang terkecil per penjualan | Simulasi margin pemasok, daya beli awal dan arus uang Phase 7 |
| `HARGA_SISTEM` | Satuan mata uang terkecil per unit | Di atas harga jual pemain untuk barang setara, simulasi Phase 7 |
| `JATAH_BELI_SISTEM` | Unit per pemain per hari | Kebutuhan saat pasokan pemain kosong tanpa menggantikan pemasok |
| `DURASI_LELANG` | Jam per lelang | Kesempatan pemain Bersambung melihat dan menawar |
| `PERPANJANGAN_LELANG` | Menit | Waktu bagi penawar lain untuk membalas penawaran terakhir |

## OPEN QUESTION

OPEN QUESTION: Nilai parameter belum ditetapkan. Kelayakan barang mengikuti OQ-042. Dampak keluar server mengikuti OQ-038. OQ-022 belum menetapkan cara menghitung transaksi.

```text
DIPUTUSKAN PO 2026-12-23: OQ-048 Bagaimana harga, biaya, batas dan masa berlaku penawaran ditentukan, termasuk hubungan dengan lelang?
Context : OS-LOOP-001 menetapkan pembayaran oleh pembeli tanpa memilih mekanisme harga.
Blocking: Selesai.
Putusan : Untuk penjualan biasa, penjual menetapkan harga bulat positif per paket utuh di atas biaya tetap. Potong biaya dari penjual hanya saat laku dan keluarkan dari ekonomi. Batasi penawaran aktif secara global, sisihkan stok sampai laku, ditarik atau mencapai `MASA_PENAWARAN`, lalu bebaskan stok yang belum terjual. Pisahkan lelang dari penjualan biasa menurut GAME-541–546.
Impact  : Biaya dapat menutup pasar awal. Stok yang tertahan terlalu lama menghambat produksi.
```

```text
DIPUTUSKAN PO 2026-12-23: OQ-069 Barang umum apa yang dijual sistem, dan bagaimana agar tidak menggantikan pemasok pemain?
Context : PO 2026-12-22 23:06 ingin uang juga dapat dipakai membeli barang umum yang dipasok bot.
Blocking: Selesai.
Putusan : Jual bahan mentah, bahan olahan dan barang habis pakai setara hasil dasar, lebih mahal daripada barang pemain, dengan jatah harian sesuai GAME-538–540. Perlengkapan dan struktur tetap hanya dari pemain.
Impact  : Barang sistem yang murah atau tanpa batas membuat profesi pemasok tidak dibutuhkan (RSK-018).
```
