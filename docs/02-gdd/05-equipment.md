# Bab 05 · Equipment

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Perlengkapan dan struktur memungkinkan pekerjaan berulang. Keausan menjaga kebutuhan akan Blacksmith dan Builder setelah progres pemain mencapai batasnya.

## Aturan inti

GAME-161 Jewelcraft menggunakan perlengkapan Tempa presisi dan Alchemy menggunakan perlengkapan Tempa industri (OS-LOOP-002).

GAME-162 Miner menggunakan struktur Konstruksi tambang tanpa memerlukan housing dan Blacksmith menggunakan struktur Konstruksi bengkel.

GAME-183 Setiap Miner memiliki tambang permanen dan setiap Blacksmith memiliki bengkel permanen. Struktur buatan Builder berupa penyangga tambang dan tungku bengkel di dalamnya. Yang aus dan diganti adalah penyangga atau tungku itu, bukan tempatnya (PO 2026-12-24).

GAME-163 Setiap pemakaian untuk pekerjaan yang selesai mengurangi daya tahan sebesar `AUS_PER_PAKAI` hingga paling rendah nol, termasuk pada hasil dasar.

GAME-181 Perlengkapan dan struktur bermutu lebih tinggi lebih awet: setiap tingkat mutu memiliki `AUS_PER_PAKAI` yang lebih rendah daripada tingkat di bawahnya (PO 2026-12-24).

GAME-164 Perbaikan oleh profesi dilakukan pemain mana pun dengan profesi aktif Blacksmith untuk perlengkapan atau Builder untuk struktur, tanpa harus pembuat aslinya (OQ-028, OQ-035).

GAME-176 Perbaikan oleh profesi menghabiskan bahan dari profesi lain (OQ-035). Untuk barang milik pemain lain, perbaikan dilakukan lewat permintaan jasa GAME-548 (PO 2026-12-24).

GAME-177 Pemilik dengan profesi aktif apa pun dapat memperbaiki barangnya sendiri paling banyak `BATAS_PERBAIKAN_MANDIRI` kali sebelum barang itu memerlukan perbaikan oleh profesi (OQ-035, CR-001).

GAME-178 Perbaikan mandiri mengeluarkan `BIAYA_PERBAIKAN_MANDIRI` dari saldo pemilik ke luar ekonomi (PO 2026-12-22 23:06) dan memulihkan daya tahan lebih sedikit daripada perbaikan oleh profesi. Perbaikan mandiri tidak memulihkan daya tahan sampai penuh (USULAN, OQ-080, CR-008).

GAME-179 Perbaikan oleh profesi mengembalikan jatah perbaikan mandiri barang itu ke `BATAS_PERBAIKAN_MANDIRI` (USULAN).

GAME-165 Perbaikan oleh profesi yang berhasil mengurangi sisa kesempatan perbaikan tanpa mengubah pembuat asli.

GAME-184 Untuk latihan dan detail pameran, Miner boleh memakai struktur Konstruksi tambang, Blacksmith struktur Konstruksi bengkel, Jewelcraft perlengkapan Tempa presisi, Alchemy perlengkapan Tempa industri dan Builder salah satu dari kedua perlengkapan Tempa. Setiap pilihan memerlukan satu alat graf lanjutan tingkat 3 yang masih dapat dipakai dari pembuat lain menurut GAME-474 (USULAN, CR-005).

GAME-185 Setiap pemakaian sukarela GAME-184 yang memberi bonus mengauskan alat sekali menurut GAME-163 dan GAME-181. Penyimpanan untuk praktik dan galeri tidak dihitung sebagai pemakaian alat. Gunakan profesi aktif ketika aksi pemakaian disahkan. Jika alat tidak sah atau sudah habis, hanya bonus alat yang gugur. Pekerjaan asal tetap sah. Alat yang disimpan menurut GAME-096 tidak mengalami pemakaian ini (USULAN, CR-005).

## Aturan tepi

GAME-166 Menyimpan barang tanpa memakainya tidak menambah keausan.

GAME-167 Daya tahan setelah perbaikan tidak melampaui `DAYA_TAHAN_MAKSIMUM` dan jumlah perbaikan oleh profesi tidak melampaui `BATAS_PERBAIKAN`.

GAME-168 Kerusakan total mengeluarkan barang secara permanen, termasuk saat pemilik sudah mencapai level maksimal.

GAME-182 Barang rusak total ketika daya tahannya habis sedangkan jatah perbaikan mandiri dan `BATAS_PERBAIKAN` sudah habis (PO 2026-12-23, OQ-044. Penggabungan dengan GAME-179: USULAN).

## Kondisi kegagalan

GAME-180 Perbaikan mandiri setelah jatahnya habis ditolak tanpa mengurangi uang, bahan atau daya tahan.

GAME-169 Barang dengan daya tahan habis tidak dapat dipakai untuk pekerjaan berikutnya tanpa perbaikan.

GAME-170 Barang rusak total tidak dapat diperbaiki, dijual atau digunakan kembali.

## Interaksi dengan sistem lain

GAME-171 Bab 06 memerlukan pengganti dari jalur yang sama setelah kerusakan total. Bab 03 mengeluarkan unit yang rusak total dari stok tersedia.

## Anti-exploit

GAME-172 Klik ganda pada perbaikan yang sama hanya memakai satu kesempatan perbaikan.

GAME-173 Jika dua pekerjaan bersamaan membutuhkan pemakaian terakhir, hanya satu yang dapat memakai barang tersebut.

GAME-174 Perpindahan antar-akun tidak memulihkan daya tahan atau jatah perbaikan (OQ-030).

GAME-175 Memperbaiki barang tidak menerbitkan salinan baru atau mengulang hadiah pembuatan.

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Perlengkapan dan struktur | Hasil Blacksmith dan Builder | Kerusakan total sesuai OQ-028 |
| Daya tahan | Pembuatan dan perbaikan | Pemakaian. Perbaikan oleh profesi menghabiskan bahan. Perbaikan mandiri mengeluarkan uang |
| Alat kegiatan | Alat tingkat 3 dari graf | Latihan dan detail pameran memakai daya tahan biasa. Penyimpanan permanen GAME-096 mengakhiri peredaran tanpa aus |

## Balancing assumption

Uji jarak antarpermintaan pengganti saat semua pemain telah mencapai level maksimal. Bandingkan frekuensi kerja konsumen dengan kebutuhan pengganti tanpa pemain baru (RSK-019). Ulangi uji ini saat sebagian besar pemain memakai mutu tertinggi, karena barang awet mengurangi permintaan Blacksmith dan Builder.

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `DAYA_TAHAN_MAKSIMUM` | Poin per barang | Target umur pakai per kategori di Phase 7 |
| `AUS_PER_PAKAI` | Poin per pemakaian per tingkat mutu | Frekuensi pekerjaan konsumen per sesi dan umur pakai |
| `BATAS_PERBAIKAN` | Perbaikan oleh profesi per barang | Simulasi permintaan pengganti dan biaya perbaikan di Phase 7 |
| `BATAS_PERBAIKAN_MANDIRI` | Perbaikan mandiri per siklus | Jarak antarkunjungan ke Blacksmith atau Builder yang menjaga permintaan keduanya |
| `BIAYA_PERBAIKAN_MANDIRI` | Satuan mata uang terkecil per perbaikan | Dibandingkan dengan harga perbaikan oleh profesi di Phase 7 |

## OPEN QUESTION

OPEN QUESTION: Nilai parameter dan biaya belum ditetapkan. OQ-035 sudah diputuskan; daftar bahan perbaikan ditulis di Bab 09.

```text
DIPUTUSKAN PO 2026-12-23: OQ-044 Kapan barang rusak total dan seberapa jauh perbaikan memulihkan daya tahan?
Context : OQ-028 membatasi perbaikan tanpa menetapkan saat barang keluar.
Blocking: Selesai.
Putusan : Mulai dengan daya tahan penuh, perbaiki saat habis hingga penuh, lalu keluarkan barang ketika daya tahannya habis lagi setelah perbaikan terakhir.
Impact  : Mengeluarkan barang tepat saat diperbaiki menghilangkan manfaat perbaikan terakhir.
```
