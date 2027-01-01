# Upah dan potongan yang tetap

Hitungan ringan Claude setelah PO menolak upah yang turun dan potongan yang naik (2027-01-01 10:35). Semua angkanya kandidat uji. Model berasal dari `fase7-praktik`.

`node saring.mjs rancangan.json segar acak,termurah` memakai 80 pasar per baris, 180 hari. Batas lulus 72 menurut OQ-164. `latihan.json` memuat rancangan lain yang dicoba pada 20 pasar (`latih`).

| Rancangan, pemain memilih acak | Lama / gabungan / penuh | Uang hari 180/60 | Bagian 10% teratas | Rata-rata goyangan empat pekan |
|---|---:|---:|---:|---:|
| CR-021: upah turun, potongan naik | 34 / 58 / 76 | 1,09 | 47% | 3% |
| Upah penuh, potongan 15%, tanpa belanja baru | 0 / 0 / 0 | 2,26 | 42% | 24% |
| Upah penuh, potongan 5%, semua berbelanja | 18 / 24 / 3 | 1,18 | 28% | 8% |
| Sama, 90% berbelanja | 2 / 4 / 2 | 1,42 | 39% | 12% |
| Sama, 80% berbelanja | 0 / 0 / 0 | 1,56 | 45% | 15% |

- Belanja baru dalam model: tiap pekan, pemain berpeluang 50% membeli barang termahal yang mampu dibeli (50 sampai 800 RC) sambil menyisakan 400 RC. Uang itu keluar dari ekonomi. Apa yang dibeli belum dirancang.
- Dengan belanja itu, uang tidak lagi menumpuk dalam jangka panjang (batas 1,5) dan lebih merata. Rancangan ini **belum lulus**, karena uang per pemain berubah lebih dari 10% dalam empat pekan di sebagian besar pasar. Saldo rata-ratanya kecil, sekitar 500 RC, sehingga mudah bergoyang.
- Hasilnya bergantung pada hampir semua pemain berbelanja. Hiasan saja tidak cukup, sehingga barangnya perlu berguna.
- Titipan yang jarang diisi (peluang 50%) tidak banyak mengubah uang, berbeda dengan CR-021.
- Yang tidak membantu: upah tetap 50% sampai 80% tanpa belanja baru, upah hanya untuk satu atau dua kerja per hari, festival belanja saat uang banyak, dan bonus upah saat uang sedikit.
- Pilihan lain yang setara secara hitungan dengan CR-021: upah pokok 50% dan potongan 15% sejak awal, lalu bonus upah dan diskon potongan saat uang sedikit. Jumlah yang diterima pemain sama.

[Hasil lengkap](hasil.txt).
