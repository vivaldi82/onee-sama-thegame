# Log putaran TASK-022

Eksplorasi Phase 2, tanpa perubahan aturan atau ambang. Setiap baris penalaan membandingkan satu faktor terhadap pemenang sebelumnya pada 5 benih TASK-021 × 3 pasar seimbang. Penalti lebih kecil lebih baik. Rumus di [parameter.json](parameter.json) menghitung pelanggaran, bukan besarnya setiap kekurangan. Karena itu, penurunan penalti belum menjamin pasokan membaik.

| Putaran | Perubahan terpilih dan alasan | Penalti |
|---|---|---:|
| Kontrol | Tanpa kegiatan akhir. Semua 15 kasus cocok dengan TASK-021. | 0,4444 |
| Boss | Tambahkan pemakaian lima pasokan. Pada 50 pemain, rata-rata 30,8 pertarungan dan 48% hasil Builder laku, sebelumnya 44%. | 0,4431 |
| Mahakarya | Tambahkan tujuan bagi Legendary. Rata-rata 28,6 pertarungan dan 5 karya pada 50 pemain. | 0,4365 |
| Harga | Kalikan harga dan jasa dengan 0,5 untuk mengurangi kebutuhan kas. Uji uang yang lolos naik dari 10 ke 15. | 0,3682 |
| Resep | Kurangi hasil Alchemy dari 2 ke 1. Pelanggaran insentif berkurang, tetapi target Miner merosot. Uji umur alat 3, 4 dan 6 pemakaian serta variasi bahan dan hasil kalah skor. | 0,3520 |
| Energi | Perlambat pasokan alat yang menumpuk. Biaya resep Blacksmith dan Builder menjadi 3 energi. Selisih kas turun dari 13,31 ke 7,19. | 0,3414 |
| Harga relatif | Naikkan harga Miner 15% sebelum pembulatan. Selisih kas turun ke 5,81. | 0,3379 |
| Perbaikan | Turunkan biaya mandiri dari 4 ke 1 untuk mengurangi biaya alat. | 0,3349 |
| Upah | Urutan 1/3/4/5/6 menjaga batas uang dan menaikkan toleransi menurut rumus lama. Selisih riil justru naik dari 6,14 ke 6,63. | 0,3308 |
| Event | Kontrol tanpa hadiah sedikit unggul atas 30. Selisih ini belum cukup untuk menghapus hadiah. | 0,3301 |
| Resep ulang | Turunkan logam Blacksmith dari 2 ke 1. Porsi kelompok gagal mengalahkan upah turun ke sekitar 80%. | 0,3282 |
| Energi ulang | Naikkan biaya resep Alchemy ke 2. Selisih kas turun dari 6,60 ke 5,11, tetapi target profesi terlemah makin sulit tercapai. | 0,3120 |
| Harga ulang | Naikkan harga dan jasa Blacksmith 15%. Kelompok gagal turun ke sekitar 70%. Ini A. | 0,3108 |
| Biaya, upah, event | Tiga putaran terpisah berturut-turut tidak membaik. Hentikan penalaan. | 0,3108 |

**Pembanding B.** Sebelum validasi, saring hasil penalaan yang lolos uang dan event serta mempertahankan rata-rata profesi terlemah untuk penjualan dan pencapaian target setidaknya sebesar kontrol. Penalti terendah 0,3391 pada `resep2` indeks 13. B hanya mengubah hasil Alchemy menjadi 3 terhadap pemenang putaran event. Pada 50 pemain dengan A, mengubah hasil Alchemy saja dari 1 ke 2 meningkatkan pencapaian target Miner dari sekitar 8% ke 27% dan Builder dari 5% ke 20%. Menambah minat boss sampai 52,5% hanya membawa target Builder ke sekitar 4%. Minat tidak ditala.

**Harga usulan.** Urutan dasar, lintas, L1, L2, L3. Miner 9/14/20/26/35, Jewelcraft 10/17/25/34/46, Alchemy 9/14/19/27/35, Builder 32/54/80/109/148 dengan jasa 25. Blacksmith A 25/37/51/69/91 dengan jasa 14, B 22/33/44/60/79 dengan jasa 13. Contoh margin lintas A untuk Alchemy bila laku penuh adalah `(14 − 4 − 10 − (25 + 14 + 2)/6)/2`. Dua perbaikan mandiri dan satu jasa memberi total enam pemakaian. Model mempertahankan alokasi biaya satu siklus TASK-021 meski alat juga bisa dipakai untuk kegiatan akhir.

**Batas uang dan event saja.** Pada seluruh 15 uji penalaan, dengan perubahan satu per satu, A lolos pada upah rendah, naikL, naikM, naikA dan naikI di parameter, potongan 4 atau 6, hadiah 0 atau 30. B juga lolos pada upah awal, dengan pilihan potongan 3 atau 4 dan hadiah 0, 30 atau 60. Tidak ada rentang sehat penuh. Uji ini tidak membuktikan kombinasi atau nilai di antaranya aman.

## Validasi terpisah

Sepuluh benih baru. A melampaui batas uang satu kali pada 50 pemain (benih 1327, +20,55%). Berikut jumlah yang memenuhi batas uang, dari 30 per baris kecuali dua baris terakhir yang memakai 10 benih pada 50 pemain. Tak satu pun memenuhi semua ambang.

| Skenario | A | B |
|---|---:|---:|
| Campuran | 29 | 30 |
| Pemula baru | 30 | 30 |
| Legendary saja | 0 | 24 |
| Beginner dan Legendary | 30 | 30 |
| Akun ganda | 29 | 30 |
| Hanya work | 0 | 0 |
| Work lebih jarang | 30 | 30 |
| Event harian dengan hadiah 30 | 17 | 21 |
| Profesi timpang | 0 | 0 |
| Tanpa Builder | 0 | 0 |

Event harian tanpa hadiah identik dengan campuran. Karena itu `eventAktif` menguji batas 30 pada jeda biasa dan harian. Tanpa Builder, semua produksi lanjutan berhenti. Profesi keenam tidak diuji. Hambatan yang terlihat ialah harga, energi dan ketimpangan antarpemasok. Dengan enam profesi wajib, sasaran dua orang per profesi tidak muat di pasar 10 pemain (OQ-019).

## Bukti dan batas

Jalankan `node simulasi.mjs` lalu `node periksa.mjs` dari folder ini. Berkas `penalaan.json.gz` dan `validasi.json.gz` berisi JSON per putaran, indeks, parameter pengganti dan hasil tiap benih. Berkas JSON tanpa kompresi merangkum percobaan. Urutan `goods` ialah masuk, keluar, tersisa, terjual. `final` memisahkan minat, penyelesaian, bahan langka serta konsumsi dan keausan. Skor uji kepekaan dan validasi tidak memilih ulang parameter.

Model memakai graf GAME-321–335, tahapan GAME-208/228/459/461 dan alat GAME-163–182. Boss solo mengikuti GAME-932–946/953, quest mingguan GAME-697/705 dan Mahakarya GAME-967–980. Pemain membeli satu unit per profesi dari pemain lain kecuali alat layak yang sudah dimiliki. Kegiatan batal bila pasokan atau dana kurang. Perbaikan yang sudah selesai tetap berlaku. Energi Mahakarya 0 atau 1 adalah asumsi. Ketersediaan giliran tetap disyaratkan. Harga tetap dan tingkat pemain tidak berubah. Jeda, party, kualitas acak dan pengeluaran opsional belum dimodelkan.
