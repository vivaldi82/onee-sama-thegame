# Ukuran log aktivitas Onee-sama

Pada **200 aksi per pemain per hari**, hasil terkecil mencapai **9,21 byte per aksi** (55,24 kB per pemain dalam 30 hari). Dibandingkan dengan JSON polos 292,64 byte, ukurannya turun **96,85%**. Pada sebaran acak, hasil terkecil untuk beban yang sama menjadi 23,82 byte per aksi. Rekor uji ini **8,98 byte per aksi** pada 500 aksi sehari dalam sebaran utama. Semua catatan kembali utuh.

**Usulan OQ-077** untuk log terkompresi adalah rata-rata **40 byte per aksi** per kelompok uji, termasuk kepala blok. Untuk 50, 200 dan 500 aksi per hari, anggarannya masing-masing 0,06, 0,24 dan 0,60 MB per pemain dalam 30 hari. Gunakan angka ini untuk menguji ukuran. Seluruh riwayat tetap disimpan tanpa batas waktu, termasuk saat anggaran terlampaui.

## Ukuran dan waktu akses

Perbandingan dalam byte per aksi untuk 200 aksi sehari, sebaran utama, 10 pemain per blok. Angka setelah nama kompresor menunjukkan tingkat kompresi.

| Bentuk | Polos | gzip 9 | Brotli 6 | zstd 9 |
|---|---:|---:|---:|---:|
| JSON | 292,64 | 22,79 | 21,49 | 20,15 |
| Baris berkode | 123,52 | 19,41 | 18,73 | 18,10 |
| Biner | 63,68 | 16,96 | 15,03 | 15,96 |
| Kolom dengan selisih waktu dan nomor transaksi | 51,67 | 13,20 | 11,82 | 13,34 |

Skrip juga menguji Brotli 11 dan zstd 19 pada susunan kolom. Brotli 11 dengan 100 pemain per blok menghasilkan ukuran terkecil pada keenam sampel. **Brotli 6 dengan 10 pemain per blok** memangkas waktu baca dari 23,61 menjadi 1,55 ms dan waktu tulis per 1.000 aksi dari 62,88 menjadi 1,82 ms dibandingkan dengan pilihan paling hemat ruang. Pada 200 aksi, ukurannya 70,91 kB per pemain per 30 hari, atau 168,38 kB pada sebaran acak. Anggaran 40 byte memberi ruang 30,4% di atas rata-rata tertinggi pilihan ini (30,68 byte pada 50 aksi acak).

| Kolom, 200 aksi/hari | Pemain/blok | Byte/aksi | Baca 1 pemain (ms) | Tulis 1 blok (ms) | Tulis per 1.000 aksi (ms) |
|---|---:|---:|---:|---:|---:|
| Brotli 6 | 1 | 14,65 | 0,154 | 0,873 | 4,364 |
| Brotli 6 | 10 | 11,82 | 1,547 | 3,648 | 1,824 |
| Brotli 6 | 100 | 10,77 | 22,037 | 34,889 | 1,744 |
| Brotli 11 | 1 | 13,81 | 0,312 | 18,355 | 91,775 |
| Brotli 11 | 10 | 10,24 | 3,318 | 173,745 | 86,872 |
| Brotli 11 | 100 | 9,21 | 23,607 | 1.257,517 | 62,876 |

Tabel memakai median tujuh ulangan setelah dua pemanasan pada eksekusi kedua (RAM, i7-11800H). Waktu baca mencakup pencarian blok, pembukaan dan penyaringan 200 aksi pemain ke-58 selama sehari. Aksi pihak lain yang menyasarnya tidak ikut. Waktu tulis mencakup pengodean dan kompresi satu blok terurut. Uji ini tidak mengukur akses disk, waktu tunggu hingga blok penuh, transaksi atau beban serentak OQ-074.

## Pertumbuhan per tahun

Proyeksi kolom Brotli 6, 10 pemain per blok. Setiap pasangan angka menunjukkan **utama / acak**. GB per tahun = byte per aksi sebelum pembulatan × aksi harian × pemain aktif setiap hari × 365 ÷ 10⁹. Satuan desimal.

| Aksi/hari/pemain | Byte/aksi | 100 pemain (GB) | 1.000 pemain (GB) | 10.000 pemain (GB) |
|---:|---:|---:|---:|---:|
| 50 | 13,67 / 30,68 | 0,025 / 0,056 | 0,249 / 0,560 | 2,495 / 5,599 |
| 200 | 11,82 / 28,06 | 0,086 / 0,205 | 0,863 / 2,049 | 8,627 / 20,486 |
| 500 | 11,04 / 27,54 | 0,202 / 0,503 | 2,016 / 5,026 | 20,156 / 50,257 |

Penghitung terpisah memakai **72 byte per pemain** untuk ID 8 byte dan delapan penghitung bot masing-masing 8 byte, termasuk perintah gagal atau ditolak. Untuk 10.000 pemain, totalnya 0,72 MB sekali simpan. Setiap perintah tambahan memerlukan 8 byte per pemain.

## Cara mengulang dan batas uji

Jalankan `node drafts/uji-ukuran-log/uji.mjs` dari root (Node.js v24.18.0, benih 20261230). Dua eksekusi menghasilkan ukuran identik. Skrip memeriksa semua bidang dan urutan 150.000 aksi tiruan dalam enam sampel. Seluruh 324 kombinasi lulus. Skrip juga memeriksa penghitung tiap sampel.

- Utama memakai 100 pemain, ID 19 digit, lima server, empat jendela aktivitas per hari, satu sesi situs sejak login dan nomor transaksi naik 1–4. Jumlah 1–12 dan harga 1–5.000. Pengajuan dan jawaban trade berbagi nomor, masing-masing punya catatan sendiri.
- Acak menyebar waktu sepanjang hari, mengacak server dari 100 pilihan dan nomor transaksi, memperluas jumlah hingga 10.000 dan harga hingga 10 juta, serta menambah 16–80 karakter acak per penolakan. Ini uji beban gabungan. PO belum menentukan sumber alasan penolakan (OQ-075).
- Setiap blok memuat kepala 12 byte dan aksi terurut menurut pelaku lalu waktu. Kamus kode tetap ada di skrip. Proyeksi mengulang satu hari dengan komposisi serupa, tanpa biaya PostgreSQL, indeks, cadangan atau salinan lain. Angka ini belum menetapkan teknologi atau skema.
