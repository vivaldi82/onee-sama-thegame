# Menyeimbangkan nilai titipan antarprofesi

Hitungan ringan Claude setelah TASK-072. Hasilnya dipakai untuk memilih satu calon bagi TASK-073, bukan sebagai validasi. Angkanya belum menjadi parameter permainan.

Model disalin dari `../titipan/`. Tanpa opsi baru, hasilnya sama dengan model TASK-072 pada dua pasar pembanding. Jalankan `node saring.mjs rancangan.json segar rinci` di folder ini, sekitar 30 detik. Keluarannya ada di `hasil-segar.txt`.

Setiap baris memakai 80 pasar: 20 benih, 50 dan 100 pemain, minat praktik 25% dan 65%, 180 hari. Calon dipilih pada 20 benih lain.

## Penyebab ketimpangan

Satu kali produksi menghasilkan satu alat atau struktur, dua barang Jewelcraft atau Alchemy, atau tiga bahan Miner. Pendapatan per energi hampir sama, yaitu 37 sampai 42 RC pada TASK-072. Titipan TASK-072 meminta satu unit dari semua profesi. Satu titipan kepada Blacksmith atau Builder karena itu membayar satu kali produksi penuh, sedangkan kepada tiga profesi lain hanya setengah atau sepertiganya.

Uang titipan per pasar pada benih penalaan: Miner 28.906, Jewelcraft 46.123, Alchemy 41.989, Blacksmith 88.106 dan Builder 96.734 RC.

## Perbaikan

Titipan meminta **satu alat atau struktur, atau dua bahan sejenis dan setahap**. Jumlah dua lebih merata daripada tiga bahan Miner, yang membuat Miner menjadi 1,37 kali rata-rata pada benih penalaan. Upah turun dalam lima langkah (90% sampai 50%, mulai 100% sampai 130% acuan), supaya uang tidak berayun setiap tingkatnya berubah.

| Rancangan | Saldo per akun Miner, Blacksmith, Jewelcraft, Alchemy, Builder | Lulus syarat TASK-072 | Lulus syarat usulan | Hari 180/60 |
|---|---|---:|---:|---:|
| TASK-072 | 0,84 · 1,66 · 0,71 · 0,58 · 1,35 | 21/80 | 46/80 | 1,19 |
| Dua bahan | 1,10 · 1,18 · 0,97 · 0,92 · 0,93 | 35/80 | 60/80 | 1,12 |
| **Dua bahan, upah lima langkah** | 1,10 · 1,20 · 0,98 · 0,91 · 0,93 | 36/80 | 69/80 | 1,09 |

Saldo per akun dibandingkan dengan rata-rata seluruh pemain. Kolom syarat usulan belum menghitung dua syarat gabungan di bawah. Keduanya terpenuhi pada calon tebal, sedangkan TASK-072 gagal pada syarat saldo per akun.

## Syarat yang perlu diperbaiki

Usulan ini dibuat setelah hasil terlihat. Karena itu TASK-073 melaporkan syarat lama dan usulan berdampingan.

1. **Bagian uang 10% per profesi di setiap pasar.** Pasar kecil hanya berisi sepuluh akun per profesi, dan lima pemain teratas memegang hampir separuh uang. Bila label profesi dikocok sehingga semua profesi setara, sekitar 31 dari 80 pasar tetap gagal. Calon ini gagal di 27 pasar, jadi sisa kegagalannya tidak menunjukkan profesi yang lemah. TASK-072 gagal di 53 pasar. Usulan: rata-rata saldo per akun tiap profesi pada seluruh pasar sedikitnya 0,75 kali rata-rata pemain.
2. **Waktu ke level 25.** Angkatan hari 90 hanya tiga sampai lima orang per pasar. Usulan: bandingkan median gabungan seluruh pasar. Pada calon ini 9 dan 11 hari, di bawah batas 1,5 kali. Pemain baru memang lebih lambat, sehingga angkanya tetap dilaporkan.
3. **Uang stabil per empat pekan.** Hampir semua pelanggaran berupa penurunan, sebagian karena pemain kaya berhenti bermain. Usulan: kembalikan uang yang dibawa pemain berhenti ke hitungan. Yang dinilai ialah uang yang diterbitkan dan ditarik oleh aturan.

## Batas yang masih ada

| Keadaan, calon dua bahan dengan upah lima langkah | Lulus usulan | Hari 180/60 |
|---|---:|---:|
| Titipan terisi 48% hari hadir | 74/80 | 1,13 |
| Terisi 34% | 29/80 | 1,26 |
| Terisi 16% | 0/80 | 1,53 |
| Selalu mengambil barang termurah | 22/80 | 1,31 |
| Praktik dipilih menurut keuntungan sendiri | 70/80 | 1,07 |
| Tanpa Toko, kosmetik dan pindah profesi | 76/80 | 1,10 |

- Calon ini mendekati batas 90% (72 dari 80) dan belum melewatinya.
- Bila titipan jarang diisi, uang kembali naik. Pada pengisian 34%, 79 dari 80 pasar masih di bawah batas 1,5 kali untuk hari 180/60. Yang gagal ialah kestabilan per empat pekan.
- Saat pemain selalu mengambil barang termurah, Blacksmith kembali unggul (1,58). Sebagian besar berasal dari asumsi praktik, yang mendahulukan profesi berpendapatan terendah. Bila praktik dipilih menurut keuntungan, Blacksmith menjadi 0,85.
- Uang terkumpul pada pemain lama yang tidak memakai praktik. Sepuluh persen teratas memegang 46%. Titipan dua bahan tidak mengubah hal itu (OQ-162).
- Kosmetik tambahan, potongan pasar bertahap, ongkos 5 RC, acuan lain dan EXP per tahap sudah dicoba pada benih penalaan. Tidak ada yang lebih baik secara jelas. Opsi yang tidak dipakai sudah dihapus dari model, kecuali `tarif`.
