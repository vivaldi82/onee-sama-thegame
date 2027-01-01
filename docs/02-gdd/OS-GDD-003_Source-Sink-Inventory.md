| Field | Nilai |
|---|---|
| Document ID | OS-GDD-003 |
| Title | Onee-sama Source & Sink Inventory |
| Version | 1.4 |
| Status | Amended (disetujui PO lewat CR) |
| Owner | Vivaldi |
| Created | 2026-12-22 |
| Last Updated | 2027-01-01 |
| Approved By | Vivaldi (Product Owner), CR-012 dan CR-021 |
| Approval Date | 2027-01-01 |
| Related ADR | — |
| Related CR | CR-001, CR-002, CR-004, CR-005, CR-011, CR-012, CR-021 |
| Supersedes | — |

# Source & Sink Inventory

Daftar asal dan jalan keluar uang serta barang menurut [OS-GDD-001](OS-GDD-001_Game-Design-Document.md). Dokumen ini menjadi masukan model ekonomi Phase 7. Belum ada angka di sini.

Pada rilis pertama, arus yang bergantung pada sistem tertunda tidak berjalan, termasuk biaya dan bahan perbaikan. Lihat [Pengecualian rilis pertama](OS-GDD-001_Game-Design-Document.md#pengecualian-rilis-pertama) ([CR-012](../15-change-requests/CR-012-penyesuaian-rilis-pertama.md)).

## Uang

| Arus | Jenis | Aturan | Status |
|---|---|---|---|
| Hadiah quest pemula | Source, sekali per pemain | GAME-055, GAME-058, GAME-682, GAME-683 | Sumber diputuskan (OQ-037). Pencairan per langkah USULAN |
| Upah `work` | Source, berulang, dibatasi energi | GAME-056, GAME-057, GAME-062, GAME-377 | Diputuskan (OQ-037), naik menurut tingkat keahlian (PO 2026-12-24). Rumus USULAN |
| Hadiah tujuh hari | Source, sekali per akun | GAME-699, GAME-701 | Diputuskan (PO 2026-12-24). Isi USULAN |
| Hadiah permintaan Onee-sama | Source, dibatasi anggaran mingguan pemilik bot serta jeda dan batas pengelola event | GAME-552, GAME-555, GAME-820 | Diputuskan (PO 2026-12-24, OQ-070) |
| Biaya pasar dan permintaan pemain | Sink, sekali pada setiap transaksi selesai | GAME-059, GAME-063, GAME-064, GAME-524, GAME-550 | Persentase tetap setiap pekan (OQ-160, CR-021) |
| Potongan lelang | Sink, setiap barang langka laku | GAME-545 | Diputuskan. Tata cara USULAN (GAME-542–544) |
| Biaya pertukaran langsung | Sink, berulang | GAME-059, `BIAYA_TRANSFER` | Diputuskan. Jual beli langsung tersedia (OQ-049) |
| Biaya perbaikan mandiri | Sink, berulang | GAME-178 | Diputuskan |
| Biaya pindah profesi | Sink, sesekali | GAME-226, GAME-227 | Diputuskan |
| Biaya peningkatan rumah | Sink, berhenti pada tingkat maksimal | GAME-642 | Biaya diputuskan. Rincian diputuskan (OQ-065) |
| Kosmetik profil | Sink, berulang selama ada kosmetik baru | GAME-060 | Diputuskan. Dibeli di Toko (OQ-021) |
| Barang umum dari sistem, dijual di Toko | Sink, berulang | GAME-537–540 | Diputuskan. Batas USULAN |
| Bekal belajar | Sink, paling banyak sekali sehari | GAME-711 | Arah diputuskan (OQ-165, CR-021). Rincian USULAN |
| Benda koleksi | Sink, berulang dengan jatah harian dan set bulanan | GAME-712, GAME-713 | Arah diputuskan (OQ-165, CR-021). Rincian USULAN |
| Hiasan profil | Sink, berulang selama ada pilihan baru | GAME-715 | Diputuskan bersama CR-021. Rincian USULAN |
| Harga jual beli dan bayaran permintaan | Perpindahan antarpemain | GAME-042, GAME-524, GAME-550 | Harga berpindah antarpemain. Hanya potongan aktual keluar |
| Cadangan pencurian | Perpindahan antarpeserta | GAME-645, GAME-646 | Diputuskan (OQ-066), rincian USULAN |
| Koreksi yang disetujui pemilik bot | Penyesuaian terukur | GAME-802, GAME-811, GAME-818 | Bukan sumber atau sink permainan |
| Gambling | Belum ditentukan, Post-MVP | GAME-483 | OQ-003 |

Keempat sumber uang dan jenis sink sudah diputuskan PO. Kecukupan sink belum terbukti sampai simulasi Phase 7 (RSK-002).

## Barang

| Barang | Source | Pemakaian | Sink | Aturan |
|---|---|---|---|---|
| Bahan mentah | Miner | Blacksmith, Jewelcraft, perbaikan perlengkapan, boss, Mahakarya | Habis dipakai | GAME-322–327, GAME-335, GAME-934, GAME-970 |
| Perlengkapan | Blacksmith, alat sederhana hari pertama, hadiah permintaan Onee-sama | Jewelcraft, Alchemy, boss, Mahakarya | Rusak total atau digabung | GAME-163, GAME-168, GAME-285, GAME-554, GAME-702 |
| Bahan olahan | Jewelcraft | Alchemy, Builder, perbaikan struktur, rumah, boss, Mahakarya | Habis dipakai | GAME-328–331, GAME-335, GAME-642 |
| Barang habis pakai | Alchemy | Builder, Miner, perbaikan struktur, rumah, boss, Mahakarya | Habis dipakai | GAME-322, GAME-323, GAME-330, GAME-331, GAME-335 |
| Struktur | Builder, alat sederhana hari pertama, hadiah permintaan Onee-sama | Miner, Blacksmith, boss, Mahakarya | Rusak total atau digabung | GAME-163, GAME-168, GAME-285, GAME-554, GAME-702 |
| Tambahan hasil graf | Peningkatan dan perawatan bengkel pribadi | Mengikuti hasil biasa | Sama dengan unit asal, tanpa pengulangan bonus | GAME-346 sampai GAME-349 |
| Kit kerja | Resep tambahan Builder | Pilihan berisiko cerita `work` kelima profesi | Habis sebelum undian, termasuk saat gagal | GAME-157, GAME-236, GAME-344 |
| Bahan dasar terikat | Sukses dengan kit | Produksi lintas profesi pemilik | Habis sesuai resep, pengembalian tetap terikat | GAME-237, GAME-402 |
| Peningkatan dan paket perawatan | Resep tambahan Builder | Bengkel pribadi | Unit habis saat dipasang atau diaktifkan, manfaat perawatan terpakai sekali | GAME-158, GAME-345 sampai GAME-347 |
| Perabot | Resep tambahan Builder | Dekorasi rumah | Unit dagang habis saat dipasang, tampilan tetap | GAME-659 |
| Hasil graf untuk praktik dan galeri | Stok pemain lain | Praktik atau ilustrasi | Bahan praktik habis. Alat praktik dan semua ilustrasi terikat utuh di luar peredaran | GAME-096, GAME-468 sampai GAME-474 |
| Hasil graf untuk latihan dan pameran | Alat serta bahan tingkat 3 | EXP latihan atau poin koleksi | Bahan pameran habis, alat aus normal | GAME-184, GAME-185, GAME-239, GAME-776 |
| Produk spesialti | Kelima profesi | Semua pemain | Habis saat diaktifkan | GAME-334, GAME-401 |
| Bahan langka | Quest mingguan, event, boss | Mahakarya | Habis saat pembuatan | GAME-697, GAME-764, GAME-935, GAME-970 |
| Barang langka berefek | Quest mingguan, event, boss | Dipasang pemiliknya, dilelang bila tidak soulbound | Rusak total | GAME-147–154, GAME-541, GAME-698, GAME-774, GAME-944 |
| Mahakarya | Pemain endgame | Profil dan pengakuan | Hanya digabung. Karya pada mutu tertinggi tidak pernah keluar | GAME-967–975 |

Temuan, kejadian graf atau keberhasilan dengan kit dan hadiah tujuh hari menambah barang setara hasil dasar tanpa pembuat pemain (GAME-234, GAME-236, GAME-701–703, GAME-907). Potret Onee-sama hanya pajangan dan tidak memiliki sink (GAME-919).

Sistem juga dapat memasok bahan mentah, bahan olahan dan barang habis pakai setara hasil dasar (GAME-537–540, USULAN jenis barangnya). Barang yang diserahkan untuk permintaan Onee-sama keluar dari peredaran (GAME-555). Barang titipan buatan pemain lain juga keluar dari peredaran saat diserahkan, dari hasil kelima profesi (GAME-706 sampai GAME-709).

## Bukan barang

EXP, gelar dan tampilan tidak dapat dipindahkan dan tidak memiliki sink. Energi terpakai saat bekerja dan diganti pada periode berikutnya (Bab 10).

Poin koleksi dari sketsa, ilustrasi dan pameran tidak dapat dipindahtangankan atau ditukar. Benda koleksi dari titipan dan Toko terikat pada akun (GAME-714). Latihan memberi EXP profesi dan praktik memberi EXP pemain. Hitungan dari `work` habis saat praktik. Hak perawatan berakhir ketika unit bonusnya terbit (CR-005).

## Celah yang diteruskan

- Barang umum dari sistem menambah barang tanpa pekerjaan pemain. Jumlahnya perlu dibatasi (OQ-069).
- Efek hemat bahan dari barang langka quest mengurangi pemakaian bahan. Dampaknya diuji di Phase 7 (GAME-153).
- Barang yang dibuat pemain dan hanya disimpan tidak pernah mencapai sink (RSK-019).
- Praktik dan galeri menarik barang yang semula dapat dipakai. Uji pasokan untuk produksi serta pertumbuhan uang (CR-005).
- Uang hanya tertahan bila cukup banyak pemain mengisi titipan dan rutin berbelanja, juga setelah level 50. Periksa dengan pemain sungguhan (CR-021).
- Penumpukan Mahakarya pada mutu tertinggi hanya memengaruhi koleksi karena karya itu tidak dapat dijual atau dipakai bekerja (GAME-977).
