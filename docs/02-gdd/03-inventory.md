# Bab 03 · Inventory

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Persediaan menunjukkan barang milik pemain dan jumlah yang dapat dipakai. Pemain perlu membedakan hasil sendiri dari pasokan mitra sebelum memilih bahan.

## Aturan inti

GAME-081 Pemain hanya dapat memakai atau menyerahkan unit miliknya yang masih tersedia.

GAME-082 Persediaan membedakan tumpukan menurut jenis, jalur produksi, tahap hasil dan pembuat asli sesuai Bab 04.

GAME-083 Saat tumpukan dipecah, setiap bagian mempertahankan asal dan jumlah seluruh bagian sama dengan jumlah semula.

GAME-084 Penggabungan tumpukan yang cocok mempertahankan jumlah unit serta pembuatnya.

GAME-096 Alat praktik dan semua pajangan galeri tetap utuh dalam persediaan pemilik dengan asal, kondisi, nomor seri bila ada dan pemakaian kapasitas semula. Setelah pemilik menyetujui pengikatan permanen, unit itu keluar dari stok tersedia dan tidak dapat dipakai, dipindahkan, dijual, diperbaiki, digabung, dihancurkan atau dijadikan pajangan kedua. Ikatan ini berlaku lintas profesi, server dan musim (USULAN, CR-005).

GAME-097 Stok terikat dan bebas selalu terpisah, termasuk saat tumpukan dipecah atau disatukan. Penetapan unit untuk praktik atau galeri memerlukan persetujuan pemilik atas barang, harga bila ada dan akibat akhirnya. Unit yang sudah disisihkan, terkunci dari pemakaian atau tidak tersedia ditolak tanpa perubahan (USULAN, CR-005).

## Aturan tepi

GAME-085 Persediaan kosong tidak menghalangi pekerjaan dasar Bab 06.

GAME-086 Jika `KAPASITAS_STOK` berlaku, penerimaan yang tepat memenuhi kapasitas setelah memperhitungkan barang keluar dapat diselesaikan.

GAME-087 Jika semua tempat terisi, penambahan ke tumpukan yang cocok tetap dapat dilakukan selama muat dalam `BATAS_TUMPUKAN` yang berlaku.

## Kondisi kegagalan

GAME-088 Permintaan dengan jumlah unit bukan bilangan bulat positif atau melebihi stok tersedia gagal tanpa mengubah stok.

GAME-089 Jika hasil pertukaran melampaui kapasitas yang berlaku, seluruh pertukaran gagal tanpa menghilangkan kelebihan barang.

## Interaksi dengan sistem lain

GAME-090 Bab 06 menilai pembuat setiap unit yang dipakai untuk pekerjaan lanjutan, termasuk ketika pemain memiliki stok sejenis dari beberapa pembuat.

GAME-091 Barang yang telah diserahkan melalui Bab 14 atau 15 tidak lagi tersedia bagi pemilik lama.

## Anti-exploit

GAME-092 Klik ganda pada pemecahan tumpukan yang sama hanya memindahkan jumlah yang diminta sekali.

GAME-093 Jika pemakaian dan penjualan memperebutkan unit terakhir, hanya aksi yang berhasil lebih dahulu memperoleh unit itu (RSK-003).

GAME-094 Pemindahan melalui akun perantara tidak menyatukan tumpukan yang berbeda pembuat (OQ-030).

GAME-095 Memindahkan atau menghabiskan barang hadiah tidak membuka kembali klaim yang telah dipakai.

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Stok pemain | Hasil pekerjaan dan barang yang diterima | Konsumsi, kerusakan total atau penyerahan. GAME-096 mengikat barang utuh di luar stok tersedia |
| Stok global | Produksi, hadiah dan bonus | Konsumsi dan kerusakan total mengurangi stok. Pengikatan mengurangi stok beredar tanpa memusnahkan unit |

## Balancing assumption

Bandingkan ruang yang dibutuhkan pemain dengan banyak pemasok dan pemain dengan pemasok tetap. Pemisahan menurut pembuat dapat mempercepat penuhnya persediaan.

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `KAPASITAS_STOK` (jika dibatasi) | Tempat per pemain | Ragam pasokan per sesi dan jumlah pembuat berbeda dalam simulasi Phase 7 |
| `BATAS_TUMPUKAN` (jika dibatasi) | Unit per tumpukan | Volume produksi dan pemakaian per jenis dalam Session Model |

## OPEN QUESTION

OPEN QUESTION: Nilai kedua batas belum ditetapkan.

```text
DIPUTUSKAN PO 2026-12-23: OQ-041 Apakah persediaan dan tumpukan memiliki batas, dan apa akibatnya bagi hasil kerja yang tidak muat?
Context : Pemisahan pembuat memperbanyak tumpukan.
Blocking: Selesai.
Putusan : Mulai tanpa batas permainan untuk keduanya. Jika dibatasi, tolak pekerjaan yang hasilnya tidak muat sebelum bahan atau energi terpakai.
Impact  : Kapasitas yang sempit dapat menghukum pemain yang memakai banyak pemasok.
```
