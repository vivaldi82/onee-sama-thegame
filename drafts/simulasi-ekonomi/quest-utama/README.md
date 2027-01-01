# Porsi quest dalam kemajuan profesi

Dihitung Claude pada 2027-01-01 dengan model TASK-077. Yang diubah hanya EXP quest harian. Jalankan `node hitung.mjs 400` (sekitar 40 detik), atau `node hitung.mjs 400 baru` untuk 20 benih yang belum pernah dipakai. Tiap baris berisi 80 pasar selama 180 hari.

Porsi EXP dihitung dari pemain reguler yang masuk pada hari pertama, sejak mulai sampai level 25. Quest berarti quest harian ditambah titipan Onee-sama. Bonus awal profesi yang sepi ikut menjadi pembagi.

| EXP quest harian | Skenario | Porsi quest | Quest harian saja | Hari ke level 25 | Lama / gabungan / OQ-164 | OQ-166 |
|---:|---|---:|---:|---:|---:|---:|
| 200 | Acak | 30,1% | 18,8% | 9 | 37 / 47 / 14 | 75 |
| 200 | Termurah | 29,9% | 18,6% | 9 | 41 / 56 / 12 | 79 |
| 200 | Praktik demi keuntungan sendiri | 30,1% | 18,7% | 9 | 43 / 52 / 14 | 78 |
| 200 | Praktik itu dan termurah | 29,8% | 18,3% | 9 | 49 / 59 / 13 | 79 |
| 400 | Acak | 40,8% | 32,5% | 7 | 27 / 46 / 12 | 77 |
| 400 | Termurah | 40,9% | 32,5% | 7 | 31 / 56 / 16 | 79 |
| 400 | Praktik demi keuntungan sendiri | 40,7% | 32,2% | 7 | 34 / 49 / 15 | 79 |
| 400 | Praktik itu dan termurah | 40,6% | 31,9% | 7 | 39 / 55 / 18 | 79 |
| 400, benih baru | Acak | 40,9% | 32,5% | 7 | 29 / 48 / 12 | 80 |
| 400, benih baru | Termurah | 40,8% | 32,2% | 7 | 34 / 57 / 12 | 79 |
| 400, benih baru | Praktik demi keuntungan sendiri | 40,8% | 32,1% | 7 | 38 / 51 / 13 | 79 |
| 400, benih baru | Praktik itu dan termurah | 40,6% | 31,8% | 7 | 37 / 54 / 20 | 80 |

Nilai 300 dan 350 menghasilkan sekitar 36% dan 38%. Pada 400, penjualan Builder terendah 93,5%, saldo profesi terendah 0,875 kali rata-rata dan pendatang hari 90 mencapai level 25 dalam 10 hari. Cara lama lebih sering gagal karena syarat level dinilai per pasar: pemain pertama kini selesai dalam 7 hari, sehingga batas bagi pendatang turun menjadi 10,5 hari.

## Selisih pendapatan antarprofesi

| Pembanding | Selisih rata-rata | Pasar yang lulus batas 30% |
|---|---:|---:|
| Pendapatan bersih rata-rata, dipakai sejak TASK-072 | 18% sampai 21% | 320 dari 320 |
| Upah rata-rata 14,65 RC per energi | 46% sampai 54% | 4 dari 320 |

Tabel ini memakai EXP quest harian 200. Pada 400 hasilnya 320 dan 2 dari 320, dan pada benih baru 319 dan 2 dari 320.

## Sebaran uang

| Hari | Saldo median | Persentil 90 | Uang di 10% pemain teratas |
|---:|---:|---:|---:|
| 30 | 219–231 | 391–394 | 21–22% |
| 90 | 221–231 | 385–389 | 22% |
| 180 | 240–249 | 403–410 | 21–22% |

Angka sebaran memakai EXP quest harian 400 dan benih lama, dengan rentang keempat skenario. Kebiasaan pemain di sini buatan dan belum diuji.
