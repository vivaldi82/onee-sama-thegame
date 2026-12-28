| Field | Nilai |
|---|---|
| Document ID | OS-GDD-003 |
| Title | Onee-sama Source & Sink Inventory |
| Version | 1.0 |
| Status | Approved |
| Owner | Vivaldi |
| Created | 2026-12-22 |
| Last Updated | 2026-12-28 |
| Approved By | Vivaldi (Product Owner), Phase 2 (Gate 1) |
| Approval Date | 2026-12-28 |
| Related ADR | — |
| Related CR | CR-001, CR-002, CR-004 |
| Supersedes | — |

# Source & Sink Inventory

Daftar asal dan jalan keluar uang serta barang menurut [OS-GDD-001](OS-GDD-001_Game-Design-Document.md). Dokumen ini menjadi masukan model ekonomi Phase 7. Belum ada angka di sini.

## Uang

| Arus | Jenis | Aturan | Status |
|---|---|---|---|
| Hadiah quest pemula | Source, sekali per pemain | GAME-055, GAME-058, GAME-682, GAME-683 | Sumber diputuskan (OQ-037). Pencairan per langkah USULAN |
| Upah `work` | Source, berulang, dibatasi energi | GAME-056, GAME-057, GAME-062, GAME-377 | Diputuskan (OQ-037), naik menurut tingkat keahlian (PO 2026-12-24). Rumus USULAN |
| Hadiah tujuh hari | Source, sekali per akun | GAME-699, GAME-701 | Diputuskan (PO 2026-12-24). Isi USULAN |
| Hadiah permintaan Onee-sama | Source, dibatasi anggaran mingguan pemilik bot serta jeda dan batas pengelola event | GAME-552, GAME-555, GAME-820 | Diputuskan (PO 2026-12-24, OQ-070) |
| Biaya pasar | Sink, berulang | GAME-059, `BIAYA_PASAR` | Diputuskan. Rincian diputuskan (OQ-048) |
| Potongan lelang | Sink, setiap barang langka laku | GAME-545 | Diputuskan. Tata cara USULAN (GAME-542–544) |
| Biaya pertukaran langsung | Sink, berulang | GAME-059, `BIAYA_TRANSFER` | Diputuskan. Jual beli langsung tersedia (OQ-049) |
| Biaya perbaikan mandiri | Sink, berulang | GAME-178 | Diputuskan |
| Biaya pindah profesi | Sink, sesekali | GAME-226, GAME-227 | Diputuskan |
| Biaya peningkatan rumah | Sink, berhenti pada tingkat maksimal | GAME-642 | Biaya diputuskan. Rincian diputuskan (OQ-065) |
| Kosmetik profil | Sink, berulang selama ada kosmetik baru | GAME-060 | Diputuskan. Dibeli di Toko (OQ-021) |
| Barang umum dari sistem, dijual di Toko | Sink, berulang | GAME-537–540 | Diputuskan. Batas USULAN |
| Harga jual beli dan bayaran permintaan | Perpindahan antarpemain | GAME-042, GAME-524, GAME-550 | Tidak mengubah jumlah uang beredar |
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
| Produk spesialti | Kelima profesi | Semua pemain | Habis saat diaktifkan | GAME-334, GAME-401 |
| Bahan langka | Quest mingguan, event, boss | Mahakarya | Habis saat pembuatan | GAME-697, GAME-764, GAME-935, GAME-970 |
| Barang langka berefek | Quest mingguan, event, boss | Dipasang pemiliknya, dilelang bila tidak soulbound | Rusak total | GAME-147–154, GAME-541, GAME-698, GAME-774, GAME-944 |
| Mahakarya | Pemain endgame | Profil dan pengakuan | Hanya digabung. Karya pada mutu tertinggi tidak pernah keluar | GAME-967–975 |

Temuan, kejadian saat bekerja dan hadiah tujuh hari menambah barang setara hasil dasar tanpa pembuat pemain (GAME-234, GAME-701–703, GAME-907). Potret Onee-sama hanya pajangan dan tidak memiliki sink (GAME-919).

Sistem juga dapat memasok bahan mentah, bahan olahan dan barang habis pakai setara hasil dasar (GAME-537–540, USULAN jenis barangnya). Barang yang diserahkan untuk permintaan Onee-sama keluar dari peredaran (GAME-555).

## Bukan barang

EXP, gelar dan tampilan tidak dapat dipindahkan dan tidak memiliki sink. Energi terpakai saat bekerja dan diganti pada periode berikutnya (Bab 10).

## Celah yang diteruskan

- Barang umum dari sistem menambah barang tanpa pekerjaan pemain. Jumlahnya perlu dibatasi (OQ-069).
- Efek hemat bahan dari barang langka quest mengurangi pemakaian bahan. Dampaknya diuji di Phase 7 (GAME-153).
- Barang yang dibuat pemain dan hanya disimpan tidak pernah mencapai sink (RSK-019).
- Penumpukan Mahakarya pada mutu tertinggi hanya memengaruhi koleksi karena karya itu tidak dapat dijual atau dipakai bekerja (GAME-977).
