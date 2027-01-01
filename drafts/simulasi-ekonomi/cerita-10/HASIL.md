# Dampak peluang cerita 10% pada kit

Uji ini memakai model dan benih TASK-050 pada skenario K: kit untuk lima profesi, tanpa lapak dan tanpa batas tempat. Hanya peluang cerita yang diubah, dari 20% ke 10%. Isinya 40 pasar buatan dengan 50 dan 100 pemain selama lima pekan. Pada 20%, bagian produksi Builder yang laku dan jumlah kit terjual cocok dengan `ringkas.json` TASK-050.

| Ukuran | 20% | 10% |
|---|---:|---:|
| Kit terjual, semua pasar | 10.144 | 6.181 |
| Barang terjual per Builder | 46,4 | 40,4 |
| Produksi Builder yang laku | 96,2% | 95,4% |
| Pasar dengan produksi Builder laku ≥60% | 40/40 | 40/40 |
| Pasar sehat menurut enam syarat | 40/40 | 40/40 |
| Bonus bahan dari cerita pekerjaan graf | 16.801 | 8.514 |

Penjualan kit turun 39%. Builder tetap menjual hampir seluruh produksinya, tetapi barang yang terjual per orang turun 13%. Angka ini hasil model, bukan perilaku pemain nyata. Phase 7 tetap perlu mengujinya bersama parameter lain.

Jalankan ulang dari akar repositori: `node drafts/simulasi-ekonomi/cerita-10/uji.mjs`. Rinciannya ada di `hasil.json`.
