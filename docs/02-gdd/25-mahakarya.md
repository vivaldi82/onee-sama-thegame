# Bab 25 · Mahakarya

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Onee-sama mengakui karya puncak tiap profesi. OQ-050 baru memutuskan arah tujuan ini. Seluruh aturan bab ini bergantung pada [CR-002](../15-change-requests/CR-002-mahakarya-kelangkaan-temuan-boss.md) (disetujui PO 2026-12-22).

## Aturan inti

GAME-966 Onee-sama memberi pengakuan atas Mahakarya yang selesai dibuat (OQ-050, CR-002).

GAME-967 Setiap profesi mempunyai satu jenis Mahakarya. Hanya pemain bertingkat Legendary pada profesi aktifnya dapat membuat jenis tersebut (PO 2026-12-23, CR-003).

GAME-968 Pembuat memakai `BAHAN_LANGKA` unit bahan langka tambahan dan `JUMLAH_MASUKAN` unit hasil kerja per jalur dari kelima profesi. Setiap unit hasil profesi harus dibuat pemain selain pembuat Mahakarya pada tahap lintas profesi atau lanjutan, termasuk pasokan dari profesinya sendiri (PO 2026-12-24, OQ-029).

GAME-969 Untuk dua pemasok wajib, pembuat memilih satu cabang aktif dan memakai kedua jalur Bab 09 persis seperti pekerjaan lanjutan. Untuk profesi selebihnya, hasil salah satu cabang masing-masing memenuhi syarat (USULAN).

GAME-970 Pembuatan menghabiskan bahan langka, bahan mentah, bahan olahan dan barang habis pakai serta mengauskan perlengkapan dan struktur sesuai Bab 05. Pembuatan hanya menghasilkan Mahakarya (USULAN). Pembuatan tidak memakai energi atau jeda. Barang langka yang terpasang tidak memberi efek dan tidak aus (PO 2026-12-30, OQ-108, CR-009).

GAME-971 Mahakarya mendapat mutu dan nomor seri unik per jenis menurut GAME-141–143 (OQ-053, CR-002).

GAME-972 Profil menampilkan jenis, mutu, nomor seri, nama pembuat dan nama pembuat setiap pasokan profesi menurut jalurnya (USULAN).

## Aturan tepi

GAME-973 Seorang mitra boleh memasok beberapa profesi dari riwayat kerjanya. Pembuat Mahakarya tetap tidak boleh memasok dirinya sendiri (USULAN).

GAME-974 Pemain dapat membuat ulang jenis yang sama dengan memenuhi kembali seluruh syarat. Setiap karya baru memiliki seri sendiri, terikat pada pembuat dan tidak aus (USULAN).

GAME-975 Penggabungan hanya menerima Mahakarya milik pembuat yang sama, sejenis dan semutu. Seri pengganti memuat nama seluruh pemasok dari seri masukan dan mengikuti GAME-146 tanpa mengulang ujian (USULAN, CR-002).

## Kondisi kegagalan

GAME-976 Ketiadaan satu profesi, asal yang tidak terbukti atau kurangnya bahan langka menggagalkan pembuatan tanpa pemakaian, nomor seri atau pengakuan (USULAN).

GAME-977 Sistem menolak penjualan dan pertukaran Mahakarya di Bab 14 dan 15. Mahakarya tidak dapat dipakai sebagai perlengkapan, struktur atau pasokan profesi (USULAN).

## Interaksi dengan sistem lain

GAME-978 Bahan langka dapat berasal dari quest tanpa kewajiban kompetisi. Hadiah, event, boss atau temuan tidak menggantikan hasil profesi mana pun (USULAN, OQ-026, OQ-043, OQ-051, OQ-053, OQ-054).

GAME-979 Seri yang telah digabung keluar dari koleksi barang aktif. Pengakuan pembuat dan catatan seri pertama tetap ada, tanpa EXP achievement kedua untuk profesi yang sama (USULAN, Bab 19).

## Anti-exploit

GAME-980 Pemeriksaan memakai pembuat asli setiap unit, termasuk setelah perdagangan melingkar, perbaikan dan pindah profesi. Hasil gabungan dinilai menurut GAME-290, dan yang tanpa tahap gagal sebagai pasokan (OQ-029, OQ-056, USULAN).

GAME-981 Jika dua pembuatan memerlukan bahan langka terakhir, hanya satu yang berhasil. Pengulangan permintaan yang berhasil tidak membuat seri atau pengakuan kedua (USULAN).

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Pasokan profesi | Produksi lintas profesi atau lanjutan mitra | Konsumsi atau keausan sesuai kategori |
| Bahan langka | Quest atau aksi khusus yang memenuhi syarat | Habis saat pembuatan |
| Mahakarya | Pembuatan atau penggabungan | Penggabungan menarik seri masukan. Penyimpanan tidak mengurangi stok |

## Balancing assumption

Uji penghapusan tiap profesi setelah stok habis, khususnya ketiadaan rekan seprofesi. Bandingkan waktu menunggu mitra dengan waktu memperoleh bahan langka dari quest. Ukur penumpukan karya pada mutu tertinggi (RSK-018, RSK-021).

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `JUMLAH_MASUKAN` | Unit per jalur profesi | Bab 09, pasokan lima profesi |
| `BAHAN_LANGKA` | Unit per karya | Laju perolehan dari quest dan sumber khusus |
| `PELUANG_MUTU` | Persen per tingkat dan sumber | Bab 04, frekuensi pembuatan |
| `JUMLAH_GABUNG` | Karya per penggabungan | Bab 04, laju keluarnya seri lama |

## OPEN QUESTION

OQ-050 mencakup pilihan syarat, pembuatan berulang, pengikatan, keausan dan pengakuan. OQ-042 dan OQ-043 menyangkut perdagangan dan bahan langka. OQ-030 belum membuktikan independensi pemasok. Besaran menunggu Phase 7.
