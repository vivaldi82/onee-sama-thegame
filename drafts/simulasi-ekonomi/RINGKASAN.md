# Simulasi ekonomi awal | TASK-021

**Ekonomi belum sehat dalam model ini.** Dari 580 uji, tidak satu pun lolos semua syarat. Dengan angka usulan pada 50 pemain, jual beli barang antarorang mencapai 37,6% transaksi uang dan 80,7% nilainya. Namun hanya 76 dari 921 barang lanjutan tingkat 3 yang laku.

## Angka untuk uji berikutnya

**Usulan Phase 2. Belum ada rentang aman untuk keseluruhan ekonomi.** Tabel hanya menilai uang beredar dan anggaran event pada 50 pemain dengan lima tingkat merata. Setiap uji mengubah satu baris dan mempertahankan dua lainnya.

| Parameter | Usulan | Nilai yang lolos pada kelima benih |
|---|---|---|
| Upah per energi dari Beginner hingga Legendary | 1 / 2 / 3 / 4 / 5 | Hanya urutan ini dari enam urutan bertahap |
| Potongan penjual per paket laku atau jasa | 4 | 4 dan 6. Pada 6, Miner Beginner rugi 2,33 per energi sekalipun semua hasil laku |
| Total uang per permintaan pengelola event | 30 | 30, 60 dan 120. Kontrol tanpa event juga lolos |

Urutan upah berlaku untuk Beginner, Intermediate, Advance, Master dan Legendary di semua profesi. Menaikkan upah Legendary saja menjadi 6 membuat satu benih melewati batas pertumbuhan. Pembanding Legendary ialah produksi tingkat 3 (GAME-062).

Potongan tetap 4 menyisakan laba Miner Beginner 1,67 per energi bila semua hasil laku (GAME-522/524/550). Pengelola event meminta pekerjaan graf dengan kuota 5 orang dan jeda 14 hari sejak penutupan (GAME-553/557/820, OQ-070).

## Siapa yang tertinggal

Rata-rata lima benih pada 50 pemain. Kas bersih mencakup penjualan dan jasa dikurangi potongan, belanja bahan, alat dan perbaikan, tanpa upah atau hadiah. Kolom terakhir mengukur keberhasilan pada tahap pilihan pertama.

| Profesi | Kas bersih per energi | Unit laku | Target non-dasar tercapai |
|---|---:|---:|---:|
| Miner | -6,6 | 72,1% | 48,0% |
| Blacksmith | -12,4 | 49,8% | 25,5% |
| Jewelcraft | +5,2 | 61,6% | 32,8% |
| Alchemy | -3,2 | 64,2% | 48,3% |
| Builder | -15,3 | 43,9% | 17,1% |

Builder membutuhkan bahan terbanyak. Perbaikan menunda pembelian struktur dan perlengkapan pengganti. Hanya Jewelcraft mencatat arus kas produksi positif. Model belum memasukkan permintaan dari peserta boss dan pembuat Mahakarya, sehingga penjualan tingkat tinggi mungkin terlalu rendah.

## Risiko yang paling menentukan

Perubahan uang membandingkan saldo akhir pekan pertama dan kelima, dirata-ratakan atas lima benih.

- Uang bertambah 14,7% pada 50 pemain dan 15,2% pada 100 pemain. Pada 10 pemain, dua per profesi, kenaikannya 31,2% dan masih 28,1% tanpa event. Dengan komposisi Beginner dan Legendary yang sama pada 50 pemain, kenaikannya 33,7%. Jumlah pemain saja tidak menjelaskan selisihnya.
- Tanpa Builder, seluruh pekerjaan lanjutan berhenti dan jual beli tinggal 5,2% transaksi. Bila seluruh 50 pemain hanya memakai `work`, uang naik 76,2% tanpa perdagangan.
- Pada pasar kecil, event harian menaikkan pertumbuhan menjadi 41,6%. Dalam uji terpisah, satu orang dengan lima akun tambahan menguasai rata-rata 53,0% saldo, dibandingkan 30,6% untuk pemilik terkaya pada kondisi biasa.

## Keputusan yang perlu diambil PO

Tentukan perlakuan stok tak laku dalam laba produksi (GAME-062), penyebut dan periode transaksi pasar (OQ-022), serta kriteria akun independen (OQ-030). Uji permintaan tingkat tinggi dan umur alat sebelum menetapkan upah.

**Asumsi.** Harga dan tingkat tetap, stok awal kosong, pasar global tanpa pasokan luar. Hanya potongan dan perbaikan mandiri mengeluarkan uang. Pertumbuhan uang belum membuktikan kenaikan harga.

[Ambang sebelum uji](parameter.json) mencakup perubahan uang ±20%, anggaran event maksimal 5% dari saldo akhir pekan pertama, porsi pasar minimal 10%, penjualan minimal 60% unit dan keberhasilan minimal 50% per profesi. [Hasil mentah](hasil.json) memisahkan hadiah yang dipesan dan dibayar.
