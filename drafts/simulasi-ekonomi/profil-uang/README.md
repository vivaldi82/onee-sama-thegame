# Uang masuk dan keluar per profil pemain

Dihitung Claude pada 2027-01-01 dengan model TASK-077 tanpa perubahan. Jalankan `node hitung.mjs` (sekitar 5 detik). Tiap baris ialah rata-rata 20 pasar selama 180 hari: 50 dan 100 pemain, minat praktik 25% dan 65%, lima benih.

RC per pemain per pekan:

| Skenario | Profil | Masuk | Keluar | Keluar ÷ masuk | Tanpa modal pemain baru |
|---|---|---:|---:|---:|---:|
| Pembeli acak | Kasual | 119,8 | 102,5 | 86% | 101% |
| Pembeli acak | Reguler | 189,3 | 174,9 | 92% | 103% |
| Pembeli acak | Intensif | 218,8 | 213,2 | 97% | 106% |
| Belanja 70%, minat separuh | Kasual | 131,3 | 110,1 | 84% | 97% |
| Belanja 70%, minat separuh | Reguler | 204,1 | 186,4 | 91% | 101% |
| Belanja 70%, minat separuh | Intensif | 234,2 | 226,3 | 97% | 105% |

Modal pemain baru ialah quest pemula dan hadiah tujuh hari. Kolom terakhir membandingkan uang keluar dengan `work` dan permintaan Onee-sama saja.

Uang masuk lebih besar daripada uang keluar pada ketiga profil bila modal awal dihitung. Selisihnya menjadi saldo pemain. Hitungan mencakup masa pembukaan, saat saldo semua pemain masih nol. Titipan dan belanja antarpemain tidak dihitung karena uangnya hanya berpindah.

Pola kasual tetap dua aksi per hari. Minat belanja ialah asumsi model dan belum diuji dengan pemain.
