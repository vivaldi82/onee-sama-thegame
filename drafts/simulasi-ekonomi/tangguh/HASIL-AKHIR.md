# Pesanan sukarela masih gagal di pasar 10 pemain

**Target kesediaan 65% belum tercapai.** H17 lolos 28/30 pasar saat minat latihan dan pameran 65%, lalu 27/30 saat minat 25%. Pasar 50 dan 100 pemain selalu lolos. Di pasar kecil, hanya selisih kas antarprofesi yang melampaui batas.

## Berapa banyak yang perlu bersedia?

M0 mengaitkan hadiah quest dengan belanja desa. H17 memisahkannya dan menyisakan tiga profesi. R40 mempertahankan lima profesi dengan rotasi sukarela pemain senior. R40T meniadakan rotasi.

Kolom menunjukkan peluang tiap akun bersedia membiayai desa selama 5 pekan. Tiap sel memuat dua hasil dari 30 pasar, untuk minat kegiatan 65% / 25%.

| Rancangan | 50% | 65% | 80% | 100% |
| --- | --- | --- | --- | --- |
| M0 | 0 / 0 | 0 / 0 | 3 / 2 | 30 / 30 |
| H17 | 26 / 24 | 28 / 27 | 30 / 30 | 30 / 30 |
| R40 | 26 / 24 | 26 / 25 | 29 / 28 | 29 / 29 |
| R40T | 26 / 24 | 26 / 25 | 29 / 28 | 29 / 29 |

Pada sepuluh benih baru, **79% adalah peluang terendah dalam persen bulat** yang membuat H17 lolos di semua pasar. Batas hitungnya sekitar 78,42472%. Saat itu 1.250 dari 1.600 pemain bersedia. Di satu pasar kecil, pemesan kelima menurunkan selisih kas dari 1,05 ke 0,79 per energi, di bawah batas 0,90. Hasil ini hanya berlaku untuk undian yang diuji.

## Hasil saat kesediaan dan minat sama-sama 65%

| Model | Uang | Event | Pasar | Barang | Kas | Insentif | Quest | Saldo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 30 | 30 | 30 | 0 | 0 | 0 | 91,1% | 303 |
| M0 | 24 | 30 | 30 | 9 | 1 | 30 | 46,2% | 333 |
| H17 | 30 | 30 | 30 | 30 | 28 | 30 | 52,9% | 267 |
| R40 | 30 | 30 | 30 | 29 | 27 | 30 | 65,8% | 265 |
| R40T | 30 | 30 | 30 | 29 | 27 | 30 | 65,6% | 265 |

Enam angka pertama menghitung pasar yang lolos untuk perubahan jumlah uang, anggaran event, porsi perdagangan, perputaran barang, kesetaraan kas, dan laba produksi dibanding upah. Quest menunjukkan persentase target mingguan yang selesai. Saldo awal 300. A adalah pembanding tanpa pesanan desa.

---

## Yang berubah bagi pemain

Di H17, Miner memasok logam dan kristal. Alchemy memasok ekstraktan dan pengikat. Builder membeli logam dan pengikat dengan total biaya 4 lalu membuat komponen tambang atau bengkel sesuai pesanan. Harga 8–11 menyisakan 3–6 setelah bahan dan potongan. Builder menjual rata-rata **88,9%** produksinya, terendah 83,8%. Jasa rumah kembali, perbaikan hilang.

Tiap sel memuat **persentase laku per pasar · belanja antarpemain · saldo akhir**. Nominal per orang selama 5 pekan pada kesediaan dan minat 65%.

| Profesi | A | M0 | H17 | R40T |
| --- | --- | --- | --- | --- |
| Miner | 86,3% · 1.395 · 312 | 94,0% · 656 · 355 | 86,1% · 334 · 270 | 87,8% · 353 · 267 |
| Blacksmith | 58,9% · 942 · 251 | 93,8% · 674 · 323 | profesi dihapus | 89,5% · 357 · 266 |
| Jewelcraft | 83,2% · 1.313 · 317 | 93,9% · 679 · 328 | profesi dihapus | 89,1% · 362 · 262 |
| Alchemy | 83,4% · 1.261 · 330 | 93,9% · 673 · 337 | 87,8% · 336 · 268 | 87,6% · 358 · 264 |
| Builder | 46,8% · 1.068 · 304 | 93,7% · 677 · 320 | 88,9% · 353 · 262 | 88,8% · 367 · 264 |

**Pemesan H17 membayar rata-rata 46 per pekan untuk desa.** Saldo akhir mereka 199, dibanding 388 bagi yang menolak. Semua 573 pemain yang menolak berhasil berproduksi sesuai tingkat keahlian. Sebanyak 559 menyelesaikan sedikitnya satu quest mingguan tanpa membiayai desa. Model menempatkan pemesan di profesi yang kekurangan pembeli dan mendahulukan tingkat tinggi. Pembagian ini juga memengaruhi saldo.

## Keputusan untuk PO

Rotasi R40 tidak menambah kelulusan dibanding R40T pada kesediaan 65%. H17 membatasi energi menjadi 9 per pekan. Ujian akhir, boss dan Mahakarya kembali meminta beberapa pemasok. Model mencatat aktivasi spesialti tanpa menerapkan manfaatnya.

Di pasar pemula H17, penggantian potongan penjualan mengurangi penurunan uang dari 8,4% ke 2,8%. Kelulusan tetap 26/30 akibat ketimpangan kas. Saat pemain jarang mengambil upah, hanya 7/30 pasar lolos. Pasar timpang atau tanpa Builder gagal semua.

**Pertahankan lima profesi dan uji minat membayar sebelum mengubah GDD.** H17 menghapus Blacksmith dan Jewelcraft (GAME-201/322–331). Semua kandidat mengubah alat, tahap dan pasar (GAME-163/208/231/461/547). [Log pengujian](LOG-PUTARAN.md) merinci dampak pada ujian dan kegiatan akhir (GAME-686/933–934/968–970). Seluruh rancangan masih usulan Phase 2.
