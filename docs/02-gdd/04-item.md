# Bab 04 · Item

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Barang membawa informasi tentang siapa yang membuatnya dan pekerjaan yang menghasilkannya. Informasi ini menentukan kegunaan barang bagi konsumen dan kelayakannya untuk pekerjaan lanjutan.

## Aturan inti

GAME-121 Setiap barang hasil kerja mempertahankan identitas pembuat asli dan kategori. Hasil pada graf OS-LOOP-002 juga mencatat sub-profesi asal, tahap produksi dan, untuk hasil lanjutan, tingkat 1 sampai 3 (GAME-461).

GAME-122 Barang hasil pekerjaan baru mencatat pelaksana sebagai pembuat hasil tersebut, terpisah dari pembuat masukannya.

GAME-123 Pergantian pemilik, penjualan kembali dan perbaikan mempertahankan pembuat asli dan tahap hasil.

GAME-124 Hasil untuk konsumen berbeda pada graf tidak saling menggantikan meskipun kategorinya sama.

GAME-125 Setiap profesi menghasilkan produk spesialti yang dapat dibeli dan dipakai pemain dari profesi mana pun (OQ-036).

GAME-155 Hasil graf yang masih dapat dipakai dan tersedia, spesialti yang belum dipakai dan barang tambahan Builder GAME-157 yang belum diaktifkan dapat diperdagangkan. Hanya bahan dan barang habis pakai beratribut sama yang dapat ditumpuk. Perlengkapan, struktur dan barang tambahan Builder dicatat per unit (OQ-042). Hadiah sistem dapat diperdagangkan kecuali yang terikat menurut GAME-151, GAME-236, GAME-703 atau GAME-773. GAME-096 berlaku pada semua jalur penyerahan (USULAN, CR-005). Barang yang dibeli dari Toko boleh dijual lagi di pasar dengan label Toko (PO 2027-01-01 09:33, CR-023).

GAME-137 Pembuatan produk spesialti memakai masukan dari kedua pemasok profesi pembuatnya pada graf OS-LOOP-002 (OQ-036).

GAME-140 Setiap profesi memiliki produk spesialti dengan jenis efek sementara yang berbeda dari empat profesi lain (OQ-036). Pembagiannya: Alchemy menambah hasil kerja, Miner memperpendek jeda antaraksi, Blacksmith memperlambat keausan, Jewelcraft menambah EXP, Builder menurunkan biaya perbaikan mandiri (PO 2026-12-23, OQ-058, OQ-059).

GAME-138 Item langka tertentu hanya dapat diperoleh dari hadiah quest atau aksi khusus dan tidak dapat dibuat lewat pekerjaan profesi (PO 2026-12-22, OQ-043).

GAME-141 Setiap perlengkapan, struktur dan Mahakarya memperoleh satu tingkat mutu saat dibuat menurut `PELUANG_MUTU` (OQ-053). Bahan mentah, bahan olahan dan barang habis pakai tidak memiliki mutu.

GAME-142 Setiap barang bermutu buatan pemain memiliki nomor seri yang unik dalam jenisnya, berurutan menurut waktu pembuatan, dan tidak pernah dipakai ulang meskipun barangnya rusak total (OQ-053). Barang tanpa pembuat pemain tidak mendapat nomor seri (PO 2026-12-25), begitu pula hasil penggabungan yang memuat barang seperti itu (PO 2026-12-26), baik sebagai masukan langsung maupun sebagai asal dari penggabungan sebelumnya (PO 2026-12-27).

GAME-143 Nomor seri 1 setiap jenis barang tetap tercatat bersama nama pembuatnya setelah barang itu rusak total (OQ-053).

GAME-144 Barang bermutu tinggi dapat diperoleh dari pekerjaan profesi, quest, event, boss dan permintaan Onee-sama, tidak hanya dari satu sumber (PO 2026-12-22 22:26, OQ-053. Permintaan Onee-sama: PO 2026-12-25, GAME-554).

GAME-145 Quest, event dan boss masing-masing memiliki barang langka yang tidak tersedia dari sumber lain (USULAN).

GAME-146 Penggabungan mengeluarkan `JUMLAH_GABUNG` barang sejenis dengan mutu sama dari peredaran dan menghasilkan satu barang bermutu satu tingkat lebih tinggi, dengan penggabung sebagai pembuat dan nomor seri baru menurut GAME-142 (OQ-053. Pembuat dan nomor seri: USULAN).

GAME-147 Barang langka terbagi menjadi bahan langka yang habis untuk Mahakarya (GAME-773) dan barang langka berefek, yaitu barang tahan lama bermutu tinggi dari quest, event atau boss dengan efek yang tidak dimiliki barang buatan pemain (USULAN, PO 2026-12-22 21:51, OQ-043).

GAME-148 Pemain memasang paling banyak satu barang langka berefek. Barang itu tidak menggantikan perlengkapan atau struktur wajib pada graf (USULAN, OQ-043).

GAME-149 Barang langka berefek aus pada setiap pekerjaan selama terpasang dan diperbaiki menurut Bab 05, oleh Blacksmith untuk perlengkapan atau Builder untuk struktur (USULAN, OQ-043).

GAME-150 Barang langka berefek dapat dijual berulang kali, tetapi hanya melalui lelang Bab 14 (PO 2026-12-22 23:07, OQ-043).

GAME-151 Barang langka yang hanya diperoleh dari situasi tertentu, misalnya event, bersifat soulbound: terikat pada penerimanya dan tidak dapat dijual, dilelang atau dipindahkan (PO 2026-12-22 23:07, OQ-043).

GAME-152 Barang langka berefek dari event bersifat soulbound, sedangkan yang berasal dari quest dan boss dapat dilelang. Sifat ini tertera pada barang sebelum pemain memasangnya (USULAN, OQ-043).

GAME-156 Barang langka berefek tidak dapat digabung (PO 2026-12-24, GAME-146).

GAME-153 Selama terpasang, barang langka dari quest memberi `PELUANG_HEMAT` agar bahan tidak terpakai, barang dari boss menaikkan peluang mutu tinggi sebesar `BONUS_MUTU`, dan barang dari event menambah EXP profesi sebesar `BONUS_EXP_LANGKA` (PO 2026-12-23, OQ-043). Pada produksi barang tambahan Builder menurut GAME-344, barang event yang terpasang tidak memberi `BONUS_EXP_LANGKA`. Keausan barang terpasang tetap mengikuti GAME-149 (USULAN, PO 2026-12-29, CR-006).

GAME-154 Efek bahan tidak terpakai tidak berlaku pada ujian, boss dan Mahakarya, karena masukannya harus benar-benar dipakai (PO 2026-12-23, OQ-029).

GAME-157 Kit kerja, peningkatan bengkel pribadi, paket perawatan dan perabot adalah empat barang tambahan Builder tanpa mutu atau nomor seri. Kit kerja hanya untuk cerita. Kit berbeda dari perlengkapan Tempa dan barang habis pakai Alchemy. Keempatnya tidak menggantikan masukan graf, struktur, alat, spesialti, bahan langka atau bukti ujian (USULAN, CR-005).

GAME-158 Pemakaian sah menghabiskan satu unit barang tambahan Builder dan mencatat manfaatnya pada akun pemakai. Barang yang belum dipakai tetap milik pemain saat syarat gagal. Aktivasi tidak menerbitkan kembali barang itu dan tidak mengubah jatah perbaikan alat (USULAN, CR-005).

## Aturan tepi

GAME-126 Hasil dasar dapat memasok produksi lintas profesi tetapi tidak dapat memasok pekerjaan lanjutan.

GAME-127 Hanya hasil graf lintas profesi dan hasil graf lanjutan yang memenuhi syarat tahap masukan lanjutan. Periksa cabang, tingkat, mutu dan pembuat sesuai GAME-208, GAME-228, GAME-290 dan GAME-461. Tahap dagang barang GAME-344 tidak memberi hak ini (USULAN, CR-005).

GAME-128 Unit yang berbeda pembuat, tahap, kegunaan, kondisi atau riwayat perbaikannya tidak dapat menjadi satu tumpukan yang menghapus perbedaan itu.

## Kondisi kegagalan

GAME-129 Barang tanpa bukti pembuat atau tahap yang memenuhi syarat tidak dapat meloloskan pekerjaan lanjutan.

GAME-130 Barang yang sudah habis atau rusak total tidak dapat dipakai atau dijual.

## Interaksi dengan sistem lain

GAME-131 Bab 03 mempertahankan atribut setiap unit ketika stok dibagi. Bab 05 mengatur daya tahan perlengkapan dan struktur.

GAME-132 Pemakaian produk spesialti tidak menggantikan masukan wajib pada graf Bab 06.

GAME-139 Item langka dari hadiah atau aksi khusus tidak memiliki pembuat pemain sehingga tidak memenuhi masukan pekerjaan lanjutan (OQ-029).

## Anti-exploit

GAME-133 Klik ganda untuk pemakaian yang sama tidak menggandakan efek atau konsumsi barang.

GAME-134 Jika akun berbeda mencoba memakai dan menjual unit yang sama secara bersamaan, unit itu hanya dapat digunakan untuk satu hasil.

GAME-135 Menjual kembali barang ke pembuatnya melalui perantara tidak mengubahnya menjadi hasil pemain lain (RSK-020, OQ-030).

GAME-136 Memecah tumpukan barang hadiah tidak menciptakan klaim hadiah baru atau bukti produksi lintas profesi.

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Bahan mentah | Miner | Penempaan Blacksmith atau pengolahan Jewelcraft |
| Bahan olahan | Jewelcraft | Peracikan Alchemy atau pembangunan Builder |
| Barang habis pakai | Alchemy | Pembangunan Builder atau penambangan Miner |
| Perlengkapan | Blacksmith | Rusak total setelah pemakaian oleh Jewelcraft atau Alchemy |
| Struktur | Builder | Rusak total setelah pemakaian oleh Miner atau Blacksmith |
| Item langka | Hadiah quest, event atau boss | Bahan langka habis di Bab 25. Barang langka berefek keluar saat rusak total (USULAN, OQ-043) |
| Produk spesialti | Setiap profesi, dengan masukan kedua pemasoknya | Saat dipakai atau saat efek berakhir menurut jenisnya, tanpa pengeluaran ganda |
| Produk tambahan Builder | Resep GAME-344 | Konsumsi saat jawaban berisiko, pemasangan atau aktivasi menurut GAME-158 |
| Bahan terikat | GAME-236 | Habis saat produksi lintas profesi menurut GAME-237 |

## Balancing assumption

Uji permintaan ulang bahan dibandingkan dengan barang tahan lama. Bandingkan manfaat setiap spesialti dan uji penumpukan efek di Bab 11 agar tidak ada profesi yang wajib dipilih demi bonus (RSK-022). Bandingkan jumlah barang bermutu tinggi yang masuk per minggu dari pekerjaan, quest, event dan boss, agar tidak ada sumber yang membuat sumber lain diabaikan.

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `TINGKAT_MUTU` | Jumlah tingkat | Keputusan PO, OQ-043 |
| `PELUANG_MUTU` | Persen per tingkat dan sumber | Laju produksi per minggu dan target kelangkaan, simulasi Phase 7 |
| `JUMLAH_GABUNG` | Barang per penggabungan | Laju penumpukan barang bermutu rendah di Phase 7 |
| `PELUANG_LANGKA` | Persen per pemberian dan sumber | Laju barang langka berefek dari quest, event dan boss, simulasi Phase 7 |
| `PELUANG_HEMAT` | Persen per pekerjaan, atau per barang pada produksi massal (GAME-467) | Penurunan permintaan pemasok yang masih diterima, Phase 7 |
| `BONUS_MUTU` | Persen tambahan pada peluang mutu | Laju barang bermutu tinggi di pasar, Phase 7 |
| `BONUS_EXP_LANGKA` | EXP profesi per pekerjaan, atau per barang pada produksi massal (GAME-467). Tidak berlaku pada resep GAME-344 | Tidak memendekkan sasaran 16 minggu secara berarti, Phase 7 |

Batas tumpukan ada di Bab 03 dan keausan di Bab 05.

## OPEN QUESTION

```text
DIPUTUSKAN PO 2026-12-23: OQ-042 Barang mana yang dapat ditumpuk dan diperdagangkan di pasar maupun secara langsung?
Context : Barang tahan lama membawa kondisi dan riwayat perbaikan. Spesialti harus bisa dibeli.
Blocking: Selesai.
Putusan : Izinkan perdagangan hasil graf yang masih dapat digunakan dan spesialti yang belum dipakai. Tumpuk hanya bahan dan barang habis pakai yang atributnya sama. Catat perlengkapan dan struktur satu per satu.
Impact  : Pengikatan barang dapat memutus pasokan. Perdagangan bebas memperluas risiko RSK-015.
```

```text
DIPUTUSKAN PO 2026-12-23: OQ-043 Bagaimana aturan item langka dari quest dan aksi khusus?
Context : PO menetapkan 2026-12-22 bahwa sebagian item hanya muncul dari quest atau aksi khusus, dengan kelangkaan tinggi dan efek sangat baik. Jumlah tingkat kelangkaan, keausan dan jenis efeknya belum ditentukan. PO 23:07 memutuskan penjualan lewat lelang dan sifat soulbound.
Blocking: Selesai.
Putusan : Bahan langka terikat dan habis dipakai. Barang langka berefek aus, dapat diperbaiki, dijual hanya lewat lelang atau bersifat soulbound bila dari event, dan memiliki efek khas menurut sumbernya (GAME-147–154).
Impact  : Item langka yang tidak pernah aus menghapus kebutuhan akan Blacksmith dan Builder (RSK-019). Item langka yang bebas dijual menarik akun ganda (RSK-015).
```
