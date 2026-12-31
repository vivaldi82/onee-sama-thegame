# Bab 15 · Trading

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Bab ini mengatur jual beli langsung dengan mitra tertentu di luar penawaran pasar, serta hadiah ulang tahun. PO membuka jalur ini pada 2026-12-23 (OQ-049).

## Aturan inti

GAME-561 Pemain dapat berjual beli langsung (PO 2026-12-23, OQ-049). Hanya pihak yang menyetujui isi pertukaran yang dapat menyerahkan barang atau uang miliknya.

GAME-562 Persetujuan berlaku untuk mitra, jenis barang, kondisi, jumlah dan pembayaran yang sama dengan yang disetujui.

GAME-563 Pertukaran selesai ketika masing-masing pihak menerima seluruh bagian yang disepakati.

GAME-576 Pemberian tanpa pembayaran hanya diperbolehkan kepada pemain yang sedang berulang tahun menurut GAME-017 (PO 2026-12-23, OQ-049).

GAME-577 Pemain yang berulang tahun menerima paling banyak dua barang hadiah pada hari itu, dihitung dari semua pemberi (PO 2026-12-23, OQ-049. Hitungan dari semua pemberi: USULAN). Dua barang berarti dua unit (PO 2026-12-30, OQ-093, CR-009).

GAME-578 Barang soulbound tidak dapat dihadiahkan (PO 2026-12-23, GAME-151). Uang, bahan langka dan barang langka yang wajib melalui lelang juga tidak dapat dihadiahkan (USULAN).

GAME-579 Barang hadiah mempertahankan pembuat asli dan tetap mengikuti syarat pasokan OQ-029 (USULAN).

## Aturan tepi

GAME-564 Usulan tanpa barang atau tanpa pembayaran ditolak, kecuali hadiah ulang tahun GAME-576 (USULAN).

GAME-565 Jual beli langsung selalu menukar barang dengan uang dalam jumlah bulat positif. Barter barang dengan barang tidak tersedia (PO 2026-12-24, OQ-049). Saldo yang kurang menggagalkan pertukaran.

GAME-580 Harga jual beli langsung setelah dikurangi `BIAYA_TRANSFER` harus lebih dari nol dan paling sedikit sebesar biaya produksi acuan ditambah `UNTUNG_MINIMAL`. Harga terendah dibulatkan ke atas satu kali. Usulan di bawahnya ditolak dengan menyebut harga terendah itu. Harga terendah dihitung saat usulan dibuat dan tidak diperiksa lagi sesudahnya. Batas ini tidak berlaku pada pasar, lelang dan hadiah ulang tahun GAME-576 (PO 2026-12-30, OQ-100, CR-009).

Biaya produksi acuan pada GAME-580 dihitung per unit:

| Barang | Biaya produksi acuan per unit |
|---|---|
| Barang dengan resep | Jumlah harga acuan bahan yang habis dalam satu resep, dibagi jumlah hasil resep itu. Bahan dihitung pada tahap terendah yang sah untuk resep tersebut. |
| Perlengkapan dan struktur bekas | Biaya barang utuh dikali sisa daya tahan, dibagi daya tahan penuh |
| Perlengkapan dan struktur hasil penggabungan | Biaya resep satu barang pada tahap dan tingkat yang diwariskan menurut GAME-290. Jumlah barang yang digabung dan mutunya tidak dihitung. Hasil tanpa tahap dihitung nol. Bila sudah aus, biayanya dikali sisa daya tahan seperti baris di atas (PO 2026-12-31, OQ-118, CR-010) |
| Hasil pekerjaan dasar, temuan dan barang lain tanpa bahan | Nol |

Harga acuan bahan memakai cara GAME-554. Harga yang benar-benar dibayar pembuat, energi, keausan alat dan mutu hasil tidak dihitung.

GAME-566 Penyerahan tepat pada sisa `BATAS_TRANSFER` diperbolehkan, dan penyerahan yang melebihi sisanya gagal seluruhnya. Hadiah ulang tahun ikut dihitung dalam batas pemberi (PO 2026-12-30, OQ-093, CR-009).

## Kondisi kegagalan

GAME-567 Penolakan atau perubahan isi setelah persetujuan membatalkan persetujuan lama tanpa memindahkan nilai.

GAME-568 Jika salah satu pihak kekurangan barang, saldo atau ruang yang diperlukan, keduanya mempertahankan kepemilikan semula.

## Interaksi dengan sistem lain

GAME-569 Syarat perdagangan barang Bab 04 berlaku juga pada jalur langsung. Barang rusak total di Bab 05 tidak dapat diserahkan.

GAME-570 Pertukaran yang selesai mempertahankan pembuat asli pada persediaan Bab 03 dan tidak dihitung sebagai pekerjaan lanjutan Bab 06.

GAME-575 Barang langka berefek tidak dapat diserahkan lewat pertukaran langsung (PO 2026-12-22 23:07, GAME-150).

## Anti-exploit

GAME-571 Klik ganda pada persetujuan yang sama tidak mengulang pertukaran.

GAME-572 Jika penjualan pasar dan pertukaran langsung memerlukan stok atau saldo yang sama, jumlah yang diserahkan tidak boleh melebihi yang tersedia.

GAME-573 Pengembalian melalui rangkaian akun tidak mengubah asal barang maupun membuka kembali batas transfer yang telah terpakai dalam periode yang sama (OQ-030).

GAME-574 Menerima kembali barang yang sama tidak memberi hadiah produksi atau memperbarui hak bonus pemain baru.

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Barang dan uang | Penerimaan dari mitra | Penyerahan ke mitra tanpa penciptaan nilai |
| Biaya langsung | Tidak berlaku | `BIAYA_TRANSFER` keluar dari ekonomi (GAME-059) |

## Balancing assumption

Bandingkan biaya efektif jalur langsung dan pasar untuk jumlah barang yang sama. Uji pemecahan kiriman ke banyak mitra dan pengembalian lewat akun perantara. Batas unit saja belum melindungi barang bernilai tinggi (RSK-015).

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `BATAS_TRANSFER` | Unit barang keluar per pemain per hari | Kebutuhan pasokan mitra per hari Bersambung dan simulasi transfer melingkar |
| `BIAYA_TRANSFER` | Satuan mata uang terkecil per pertukaran berbayar | Perbandingan biaya pasar dan margin pemasok di Phase 7 |
| `UNTUNG_MINIMAL` | Persen dari biaya produksi acuan | 5% (PO 2026-12-30, GAME-580). Uji pada jual beli langsung di Phase 7 |
| `MASA_TUNGGU_ULTAH` | Hari sejak tanggal dicatat | Mencegah tanggal diisi hanya untuk menerima barang (GAME-018) |

## OPEN QUESTION

OPEN QUESTION: Nilai parameter belum ditetapkan. OQ-030 tetap terbuka untuk independensi akun.

```text
DIPUTUSKAN PO 2026-12-23: OQ-049 Apakah pertukaran langsung tersedia dan bentuk pertukaran apa yang diizinkan?
Context : Transfer sepihak dapat melewati biaya pasar dan menyamarkan aliran nilai.
Blocking: Selesai.
Putusan : Jual beli langsung sesuai usulan. Pemberian gratis hanya pada hari ulang tahun penerima, paling banyak dua barang, dan barang soulbound tidak dapat diberikan (GAME-576–579).
Impact  : Jalur yang lebih murah dapat mengalihkan seluruh perdagangan dari pasar. Pembatasan berlebihan menyulitkan bantuan langsung.
```
