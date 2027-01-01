# TASK-062 · Press Your Luck setelah rilis pertama

**Tangga 3–4–6 aman untuk `work` dan untuk perluasan ke graf menurut tiga syarat uji.** Selalu lanjut menurunkan bonus EXP cerita sekitar 21%. Setelah sukses pertama, pulang memberi 3, lanjut sekali rata-rata 2,67 dan lanjut sampai akhir 2,4 (40% × 6). Pemain yang mengejar rata-rata sebaiknya pulang.

## Hasil 180 hari pada tangga 3–4–6

Setiap pasangan menunjukkan pembeli acak / termurah. Penjualan dihitung dalam unit. Barang cerita mencakup graf dan bahan terikat dari kit.

| Lingkup dan pilihan | Lulus dari 80 | EXP cerita | Barang cerita | Kit terjual | Dasar Miner terjual | Builder terjual | Produksi Builder laku |
|---|---:|---:|---:|---:|---:|---:|---:|
| Tanpa lanjutan atau pulang | 75 / 77 | 222807 / 223527 | 223602 / 218384 | 88286 / 87048 | 351022 / 340532 | 272945 / 270133 | 97,36% / 97,38% |
| `work`, separuh lanjut | 75 / 77 | 198762 / 199413 | 223602 / 218384 | 88286 / 87048 | 351022 / 340532 | 272945 / 270133 | 97,36% / 97,38% |
| `work`, selalu lanjut | 75 / 77 | 176106 / 176496 | 223602 / 218384 | 88286 / 87048 | 351022 / 340532 | 272945 / 270133 | 97,36% / 97,38% |
| Keduanya, separuh lanjut | 78 / 79 | 198426 / 199392 | 210917 / 207806 | 88089 / 87587 | 353147 / 343277 | 272438 / 270679 | 97,43% / 97,41% |
| Keduanya, selalu lanjut | 76 / 78 | 175902 / 176634 | 201556 / 198360 | 88516 / 87531 | 354809 / 343768 | 273049 / 270214 | 97,45% / 97,40% |

OQ-164 mensyaratkan 72 pasar. Saldo per akun terendah antarprofesi mencapai 0,835 kali rata-rata (batas 0,75). Median waktu ke level 25 tetap 9 dan 11 hari (batas 13,5). Uang aktif akhir berubah −0,21% hingga +0,01%. Kit turun paling jauh 0,22% dengan galat baku 0,58 poin. Selisih sekecil itu masih wajar antarbenih. Galat baku maksimum untuk Miner dan Builder masing-masing 0,47 dan 0,25 poin. Batas penurunan tiap penjualan 5%. Batas kenaikan EXP cerita dan barang cerita masing-masing 2%.

**Tangga 2–3–5** juga lolos, termasuk ketika semua mengambil risiko (74–76 / 77 pasar). Nilai harapannya tetap 2. **Tolak 3–6–12** bila pemain bisa lanjut. Nilai harapan naik dari 3 ke 4 lalu 4,8. Saat selalu lanjut pada kedua lingkup, EXP cerita naik 56,97% / 56,75% dan barang naik 28,46% / 28,38% meski 74 / 74 pasar lulus.

## Batas model dan celah

- Bila bonus awal 1 dikalikan menurut rasio tiap anak tangga yang lolos lalu dibulatkan ke bawah tiap langkah, hasilnya 1–1–1. Lanjut hanya menambah risiko. Pilihan aman 1 tidak memicu lanjutan. Kit menaikkan peluang awal dari 35% ke 55% atau 80% dan memberi rata-rata 1,1 atau 1,6 bahan terikat per pemakaian. Manfaat ini tetap sama meski lanjutan gagal. Model membeli kit berdasarkan nilai bahan, sehingga belum mengukur perubahan minat karena EXP.
- Ikat jawaban ke pemilik, cerita dan langkah. Klik ulang, tombol lama dan tenggat yang bersamaan hanya boleh menghasilkan satu putusan. Tepat saat tenggat pertama berlaku aman tanpa kit (GAME-235). Pada lanjutan, cairkan yang dipegang sekali. Tahan selama pembekuan atau penangguhan hingga semuanya berakhir.
- Dua cerita aktif dapat berebut kit terakhir atau ruang tas yang sama. Periksa konsumsi dan kapasitas bersama, cadangkan ruang untuk bonus maksimum sebelum mengundi graf, pertahankan profesi asal dan ikatan bahan. Jangan gandakan bahan kit saat pulang atau membuka kembali cerita.
- **Boss §4** mempertahankan peluang solo B1 (40/70/90% pada laga pertama). Party dua anggota bermutu 16 dengan rentetan kalah 3 dan 0 serta nol jawaban tepat punya kekuatan 54,5. Ketahanan bulat 1–100 hanya memberi 54%. Pertahankan undian asli dengan presisi penuh. Pada 854 nilai kekuatan untuk 1–5 anggota, bar kalah yang dibulatkan ke bawah paling panjang 9 dari 10.

## Reproduksi

Jalankan `node drafts/simulasi-ekonomi/press-your-luck/periksa.mjs` dari root. [hasil.json](hasil.json) memuat pembanding dan seluruh 36 kombinasi untuk kedua cara membeli. Setiap kombinasi memakai 20 benih × 2 ukuran × 2 minat per cara. Galat baku berpasangan dihitung dengan mengeluarkan satu benih beserta empat pasarnya secara bergiliran.

Asumsi TASK-074 tetap berlaku. Cerita muncul 10%, semua cerita dalam lingkup bisa lanjut, tas cukup dan pemain langsung menjawab. Campuran mengundi 50% per sukses berisiko untuk lanjut sampai akhir. Pilihan awal biasa mengambil risiko jika peluang × bonus > 1. Dengan bonus 3 semua sudah berisiko, dengan 2 graf biasa selalu aman. Pembanding mengikuti pilihan awal yang sama. Aliran acak lanjutan terpisah untuk graf dan `work`. Model menghitung ulang EXP `work` dari keberhasilan pertama karena EXP pemain tidak mengubah aksi. Graf langsung memengaruhi persediaan. Jalur pasar identik dipakai bersama. Tidak ada kombinasi yang dilewati. Angka ini hanya untuk uji.
