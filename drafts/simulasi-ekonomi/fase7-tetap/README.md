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

## Setelah PO memilih upah tetap dan belanja berguna (10:51)

Belanja dibagi dua: barang harian 75 RC dan barang besar mingguan (200 sampai 6.400 RC, barang termahal yang mampu dibeli). Pemain selalu menyisakan 300 RC. Upah penuh, potongan 5%. Tabel memakai 80 pasar dengan benih yang tidak dipakai saat memilih harga. [harian.json](harian.json), [hasil](hasil-harian.txt).

| Rancangan | Lama / gabungan / penuh | Uang hari 180/60 | Bagian 10% teratas |
|---|---:|---:|---:|
| Semua mau barang harian, tanpa barang besar | 58 / 65 / 20 | 1,03 | 20% |
| 90% mau barang harian, tanpa barang besar | 5 / 7 / 0 | 1,35 | 44% |
| 90% mau barang harian, semua kadang membeli barang besar | 39 / 46 / 9 | 1,05 | 23% |
| 70%, sama | 21 / 25 / 7 | 1,08 | 28% |
| 50%, sama | 9 / 12 / 2 | 1,12 | 29% |

- **Belum ada yang lulus** (batas 72), menurut cara mana pun. Penumpukan jangka panjang sudah tertahan, tetapi uang per pemain masih bergoyang lebih dari 10% dalam empat pekan.
- Pemain yang mau membeli barang harian mencobanya pada 90% hari hadir. Barang besar dicoba semua pemain dengan peluang 50% per pekan. Keduanya asumsi.
- Barang besar membuat rancangan jauh lebih tahan terhadap pemain yang menolak barang harian.
- Lima perilaku memilih barang dan praktik memberi 58 sampai 60 menurut syarat lama pada baris pertama, 65 sampai 73 gabungan dan 17 sampai 22 penuh.
- Cara penuh (OQ-164) menambahkan kembali uang pemain yang berhenti. Sekitar 5% pemain diganti tiap empat pekan, sehingga pasar yang seimbang tetap terbaca tumbuh sekitar 5%. Pada rancangan ini angka tanpa koreksi lebih mendekati keadaan sebenarnya. Syarat tidak diubah. PO perlu memutuskan bila syaratnya akan diganti.
- Pasar yang lebih besar lebih tenang. Pada saringan awal (barang 100 RC), syarat goyangan tanpa koreksi lolos di 16/16 pasar berisi 200 pemain dan 10/10 pasar berisi 400, tetapi hanya 7/20 pada 50 pemain.
- Yang tidak membantu: harga yang naik tiap tingkat, potongan 10% dan dana hadiah mingguan.
- Manfaat barang belum masuk model, termasuk tambahan EXP dan pengaruhnya pada sasaran 16 minggu.

## Setelah level 50

Sekitar 90% pemain dalam model berada di level 50 pada hari ke-180. Titipan dan bekal belajar hanya memberi EXP, dan EXP di atas level 50 disimpan untuk rilis berikutnya (CR-012). Minat pada keduanya bisa turun. 80 pasar, 90% pemain mau bekal, bekal memberi 50 EXP profesi. [batas50.json](batas50.json), [hasil](hasil-batas50.txt).

| Minat setelah level 50 | CR-021: lama / gabungan / penuh | Uang 180/60 | Belanja: lama / gabungan / penuh | Uang 180/60 |
|---|---:|---:|---:|---:|
| Tetap | 34 / 58 / 76 | 1,09 | 40 / 45 / 9 | 1,05 |
| Separuh | 11 / 36 / 7 | 1,36 | 13 / 22 / 3 | 1,16 |
| Hilang | 0 / 1 / 1 | 1,89 | 1 / 1 / 1 | 1,44 |

Kelemahan ini juga berlaku pada rancangan yang diuji TASK-072 sampai TASK-074. Uji itu menganggap minat tidak pernah turun. Hadiah titipan dan barang yang dijual perlu tetap diinginkan setelah level 50. Tambahan 50 EXP dari bekal hampir tidak mengubah hari mencapai level 25 (9 dan 11 hari).

[Hasil awal](hasil.txt).
