| Field | Nilai |
|---|---|
| Document ID | OS-ECO-003 |
| Title | Economy Simulation Framework |
| Version | 0.9.7 |
| Status | Review |
| Owner | Vivaldi (Game Designer) |
| Created | 2026-12-31 |
| Last Updated | 2027-01-02 |
| Approved By | — |
| Related ADR | — |
| Related CR | CR-005, CR-011, CR-012, CR-017, CR-021, CR-022, CR-023, CR-024 |
| Supersedes | — |

# Economy Simulation Framework

Apa yang sudah diuji, apa yang belum, dan syarat lulus uji Phase 7.

## 1. Hasil yang dipakai kembali

| Pertanyaan | Jawaban | Sumber |
|---|---|---|
| Apakah Builder menjual sedikitnya 60%? | Ya, sedikitnya 93% di 40 dari 40 pasar pada cerita 10% | TASK-060 |
| Apakah kit lima profesi laku? | Ya, kelima profesi membeli di 40 dari 40 pasar | [TASK-050](../../drafts/simulasi-ekonomi/builder-inti/HASIL.md) |
| Apakah alat perlu cepat habis? | Tidak. Umur 10 sudah cukup | TASK-050 |
| Apakah pasar 10 pemain sehat? | Hanya 1 dari 20. PO menerima risiko ini | TASK-050 |
| Apakah satu pembelian mahal menggeser rata-rata? | Ya, juga pada 20 penjualan | [TASK-047](../../drafts/simulasi-ekonomi/untung-minimal/HASIL.md) |

## 2. Mengapa 14 pasar gagal pada syarat uang

Batas 20% ditetapkan untuk perubahan selama empat pekan. Uji 16 pekan membandingkan pekan 16 dengan pekan 1, sehingga batas empat pekan dipakai untuk 15 pekan. Bila diukur per empat pekan, 40 dari 40 pasar lolos dengan perubahan tertinggi 14,6%.

Uangnya memang terus bertambah pada pasar yang jarang berbelanja. Keempat belas pasar yang gagal berada pada minat 25%:

| Potongan (pengali 10 dari simulasi) | Minat | Saldo per pemain pekan 1 → 8 → 16 | Masuk per minggu | Keluar per minggu |
|---|---:|---:|---:|---:|
| Aturan sekarang | 25% | 3.110 → 3.570 → 3.770 | 114 | 66 |
| Aturan sekarang | 65% | 3.110 → 3.510 → 3.500 | 114 | 83 |
| Selalu dipotong | 25% | 3.010 → 3.140 → 3.370 | 114 | 91 |
| Selalu dipotong | 65% | 2.980 → 2.890 → 2.880 | 114 | 122 |
| Tidak pernah dipotong | Keduanya | 3.110 → 3.900 → 4.820 | 114 | 0 |

Ada dua penyebab. Potongan baru berjalan setelah uang naik 15%, dan setelah berjalan pun tidak menyerap seluruh upah bila pembelian sedikit. Simulasi hanya memiliki satu penyerap, sedangkan rilis pertama juga memiliki Toko, kosmetik dan biaya pindah.

Skripnya ada di [`fase7-diagnosa`](../../drafts/simulasi-ekonomi/fase7-diagnosa/README.md).

## 3. Yang berbeda dari rilis pertama

Model lama belum dapat menilai rilis pertama karena:

- semua pemain memulai dengan 300 satuan, padahal uang permainan dimulai dari nol;
- jumlah pemain tetap, tanpa pemain baru atau yang berhenti;
- pembelian untuk galeri masih dihitung, padahal galeri ditunda;
- penjualan selalu per satuan;
- semua pemain memakai pola energi yang sama;
- Toko, kosmetik dan biaya pindah tidak ada.

## 4. Syarat lulus

Ini syarat awal. OQ-164 lalu OQ-166 mengganti batas uang, level dan cara menilainya (§5). Yang menentukan sekarang ialah OQ-166, sedikitnya 72 dari 80 pasar.

Pada syarat awal, penilaian dilakukan per pasar. Satu rancangan lulus bila sedikitnya 36 dari 40 pasar memenuhi semuanya.

| Syarat | Batas |
|---|---|
| Uang per pemain aktif, pekan 9 dan seterusnya | Berubah paling banyak 10% per empat pekan |
| Uang per pemain aktif dalam jangka panjang | Hari 180 paling banyak 1,5 kali hari 60 |
| Uang keluar dibanding masuk, di luar modal pemain baru, pekan 9 dan seterusnya | 80% sampai 120% per empat pekan |
| Barang Builder yang laku | Sedikitnya 60% (PO) |
| Barang tiap profesi lain yang laku | Sedikitnya 60% |
| Pendapatan bersih per energi | Di atas upah tingkat yang sama, dan selisih antarprofesi paling banyak 30% pendapatan bersih rata-rata (OQ-082) |
| Perputaran antarpemain | Sedikitnya 10% per minggu (PO). Rumus OQ-022: nilai antarpemain dibagi nilai antarpemain ditambah uang masuk dan keluar |
| Pembelian pertama pemain baru | Separuh pemain baru mampu membeli bahan resep lintas profesi pada hari ketiga |
| Pemain baru yang masuk pada hari 90 | Mencapai level 25 paling lambat 1,5 kali waktu pemain hari pertama |

Batas selain yang bertanda PO ialah usulan. PO memutuskannya setelah melihat hasil. Pemusatan uang semula hanya dilaporkan. PO menetapkan batasnya pada 2027-01-01, setelah hasil TASK-077 terlihat: 10% pemain teratas memegang paling banyak 30% uang (OQ-162).

## 5. Hasil TASK-070 dan penyaringan

TASK-070 meluluskan 0 dari 40 pasar. Claude mengulang validasinya dengan hasil identik. Kegagalan utamanya nyata: saldo rata-rata hari 180 mencapai 2 sampai 3 kali hari 60. Empat syarat atau cara ukurnya perlu diperbaiki:

| Syarat | Masalah | Usulan |
|---|---|---|
| Perputaran | Dihitung terhadap saldo karena kalimat brief tidak tegas. Dengan rumus OQ-022, 19 dari 20 pasar penalaan lulus | Pakai rumus OQ-022 |
| Perubahan per empat pekan | Permainan dibuka dengan uang nol dan pemain bertambah sampai hari 60, sehingga pekan 9 masih masa pengisian | Dinilai mulai pekan 13 |
| Uang keluar dibanding masuk | Mengabaikan uang yang tersimpan pada pemain yang berhenti | Tetap dilaporkan. Yang menentukan lulus ialah dua syarat saldo |
| Pendapatan per energi | Barang lanjutan hanya sedikit dibuat, sehingga satu barang yang tidak laku membuat syarat gagal. Selisih antarprofesi juga membesar karena batas stok model tidak mengikuti jumlah pemain | Bandingkan seluruh produksi tiap profesi dengan upah tertinggi. Selisih paling banyak 30% dari pendapatan rata-rata |

Perubahan ini usulan dan dibuat setelah hasil terlihat. Aturan sekarang tetap gagal di 20 dari 20 pasar dengan syarat baru.

[Penyaringan ringan](../../drafts/simulasi-ekonomi/fase7-saring/README.md) membandingkan delapan calon pada 20 pasar dengan benih baru. Calon terkuat ialah titipan harian bersama upah mingguan yang menyesuaikan, dengan 12 pasar lulus semua dan saldo hari 180 sebesar 1,15 kali hari 60. Calon itu belum mencapai batas 90% pada §4 dan memusatkan 52% uang pada 10% pemain teratas. PO memilih arah itu pada 2027-01-01 09:25 (OQ-163).

Pemeriksaan lanjutan menunjukkan angka 12 pasar terlalu baik. Undian barang lebih sering mengambil alat mahal, sehingga Blacksmith memegang 46% uang. Bila profesi yang diminta bergilir, uang lebih merata dan 7 dari 20 pasar lulus dengan ongkos titipan 5 RC. Rancangan itu ditulis di [CR-021](../15-change-requests/CR-021-titipan-harian-dan-upah-menyesuaikan.md) dan diuji penuh di TASK-072.

### Hasil TASK-072

[TASK-072](../../drafts/simulasi-ekonomi/titipan/HASIL.md) meluluskan 10 dari 40 pasar. Saldo hari 180/60 turun menjadi 1,21, tetapi bagian uang profesi gagal di 23 pasar. [Penyaringan lanjutan](../../drafts/simulasi-ekonomi/fase7-nilai/README.md) menemukan bahwa titipan satu unit memberi Blacksmith dan Builder nilai yang jauh lebih besar. Titipan dua bahan meratakannya.

Penyaringan itu juga mengusulkan tiga perubahan syarat: saldo per akun dan waktu ke level 25 dinilai pada gabungan pasar, dan kestabilan dihitung tanpa uang yang dibawa pemain berhenti. Usulan dibuat setelah hasil terlihat. TASK-073 menilai keadilannya dan melaporkan syarat lama berdampingan.

### Hasil TASK-073

[TASK-073](../../drafts/simulasi-ekonomi/titipan-senilai/HASIL.md) meluluskan 35 dari 80 pasar menurut syarat lama, 51 bila bagian uang dan level 25 dinilai gabungan, dan 73 bila uang pemain yang berhenti juga dikembalikan ke hitungan kestabilan. Batasnya 72. PO memilih cara terakhir pada 2027-01-01 10:16 (OQ-164), sehingga cara itu menggantikan penilaian per pasar di §4 untuk tiga syarat tersebut. Angka menurut kedua cara lain tetap dilaporkan di setiap uji. Kelemahan terbesar ialah pembeli termurah (20 dari 80), yang ditangani oleh calon pada [TASK-074](../ai/tasks/TASK-074-uji-tahap-diminta.md).

### Hasil TASK-074

[TASK-074](../../drafts/simulasi-ekonomi/titipan-tahap/HASIL.md) memenuhi syarat OQ-164 pada kedua skenario wajib:

| Pemain memilih barang | Syarat lama | Gabungan saja | Usulan penuh (menentukan) |
|---|---:|---:|---:|
| Acak | 36/80 | 56/80 | 75/80 |
| Termurah | 32/80 | 55/80 | 77/80 |

Batasnya 72. Menurut syarat lama, rancangan ini tidak lulus. Pengulangan dengan benih lain memberi hasil searah. Titipan perlu dicoba pada sedikitnya 60% hari hadir.

Bila pemain memilih praktik demi keuntungan sendiri, saldo Blacksmith turun menjadi 0,63 sampai 0,74 kali rata-rata. [Hitungan ringan](../../drafts/simulasi-ekonomi/fase7-praktik/README.md) menunjukkan bahwa EXP praktik 1,5 kali untuk alat menaikkannya menjadi 1,12. TASK-075 memeriksanya.

### Draf kedua CR-021 dan OQ-166

PO menolak upah yang turun (10:35), lalu memilih upah dan potongan tetap dengan Toko Onee-sama. Pada 11:09 PO mengganti ukuran kestabilan (OQ-166). Syarat yang menentukan sejak itu:

| Syarat | Batas |
|---|---|
| Uang per pemain aktif per empat pekan, mulai pekan 13, tanpa koreksi uang pemain yang berhenti | Berubah paling banyak 20% |
| Uang per pemain aktif, hari 180 | Paling banyak 1,2 kali hari 60 |
| Saldo per akun tiap profesi, gabungan 80 pasar | Sedikitnya 0,75 kali rata-rata |
| Median hari ke level 25 angkatan hari 90, gabungan 80 pasar | Paling banyak 1,5 kali angkatan pertama |
| Syarat lain | Seperti §4 dengan perbaikan §5, per pasar |

Lulus bila sedikitnya 72 dari 80 pasar memenuhi syarat per pasar dan kedua syarat gabungan terpenuhi. Claude mengusulkan ukuran ini setelah hasil terlihat. Batas goyangan lebih longgar daripada OQ-164 (10%), sedangkan batas jangka panjang lebih ketat daripada §4 (1,5). Angka menurut syarat lama, gabungan dan penuh (OQ-164) tetap dilaporkan.

[Hitungan ringan](../../drafts/simulasi-ekonomi/fase7-tetap/README.md) dengan harga yang memakai potongan 5%: 43 / 51 / 7 menurut ketiga cara lama dan 77 menurut OQ-166, bila 90% pemain berbelanja.

### Hasil TASK-077

[TASK-077](../../drafts/simulasi-ekonomi/toko-onee-sama/HASIL.md) lulus menurut OQ-166 pada keempat skenario wajib. Batasnya 72 dari 80 pasar.

| Skenario | Lama | Gabungan | OQ-164 | OQ-166 |
|---|---:|---:|---:|---:|
| Acak | 37 | 47 | 14 | 75 |
| Termurah | 41 | 56 | 12 | 79 |
| Praktik demi keuntungan sendiri | 43 | 52 | 14 | 78 |
| Praktik itu dan termurah | 49 | 59 | 13 | 79 |

Menurut ketiga cara lama rancangan ini tidak lulus. Bila hanya 80% pemain berbelanja dan minat turun separuh setelah level 50, 59 pasar lulus. Uji ulang dengan EXP quest harian 400 ada di bagian Belanja lemah di bawah.

### Porsi quest dan EXP quest harian 400

[Hitungan Claude](../../drafts/simulasi-ekonomi/quest-utama/README.md) menemukan bahwa quest hanya memberi 30% EXP profesi pada calon TASK-077, di bawah batas 40% dari PO (OQ-087). Dengan EXP quest harian 400 porsinya 40,6% sampai 40,9%. Keempat skenario lulus OQ-166 di 77 sampai 79 pasar, dan 79 sampai 80 pada benih baru. Menurut cara lama / gabungan / OQ-164, rentangnya 27–39 / 46–57 / 12–20.

### Belanja lemah dengan EXP quest harian 400

Codex menguji lima keadaan dengan benih beku ([TASK-084](../ai/tasks/TASK-084-hitung-ulang-angka-ekonomi.md)). Batas OQ-166 ialah 72 dari 80 pasar.

| Keadaan | Lama | Gabungan | OQ-164 | OQ-166 | Saldo hari 180 ÷ 60 | Uang di 10% teratas |
|---|---:|---:|---:|---:|---:|---:|
| Acuan, 90% berbelanja | 27 | 46 | 12 | 77 | 1,06 | 21,6% |
| 80% berbelanja | 19 | 34 | 11 | 75 | 1,06 | 23,4% |
| Minat turun separuh setelah level 50 | 19 | 47 | 12 | 67 | 1,09 | 22,3% |
| Keduanya | 17 | 37 | 5 | 68 | 1,10 | 24,4% |
| 70% berbelanja dan minat turun separuh | 7 | 25 | 4 | 60 | 1,11 | 25,8% |

Claude mengulang dua keadaan dengan benih lain. Pada 80% berbelanja, 73 pasar lulus. Pada minat yang turun separuh, 69 dan 75 pasar lulus, sehingga gabungan ketiga kelompok benih 211 dari 240 dengan batas setara 216. Bila minat turun ke 0,7 pada benih beku, 78 pasar lulus ([skrip](../../drafts/simulasi-ekonomi/gate5/ulang-claude.mjs)).

Jadi rancangan tahan bila lebih sedikit pemain berbelanja, tetapi sedikit di bawah batas bila minat turun separuh. Pernyataan lama bahwa rancangan tahan terhadap masing-masing keadaan berasal dari benih lain dengan EXP 200 dan tidak berlaku umum. Kegagalannya berupa saldo yang naik lebih dari 1,2 kali dan jarak pendapatan antarprofesi. Pendatang hari 90 juga memerlukan 11 hari ke level 25, di atas batas 10,5.

Yang belum diuji: energi yang disimpan lalu dihabiskan pada akhir pekan, penawaran yang benar-benar kedaluwarsa setelah 72 jam, dan pembelian Toko lebih dari satu unit sehari.

Syarat selisih pendapatan di uji memakai pendapatan rata-rata. Terhadap upah rata-rata, hanya 4 dari 320 pasar TASK-077 yang lulus batas 30%. PO memilih pendapatan rata-rata pada 2027-01-01 21:01 (OQ-082), dan menurut ukuran itu semua 320 pasar lulus.

## 6. Tugas

1. [TASK-070](../ai/tasks/TASK-070-simulasi-ekonomi-rilis-pertama.md): simulasi rilis pertama selama 180 hari.
2. [TASK-072](../ai/tasks/TASK-072-uji-titipan-dan-upah.md): uji penuh CR-021. Selesai, belum lulus.
3. [TASK-073](../ai/tasks/TASK-073-uji-titipan-senilai.md): titipan yang nilainya setara antarprofesi. Selesai.
4. [TASK-074](../ai/tasks/TASK-074-uji-tahap-diminta.md): titipan dengan tahap yang diminta. Selesai, lulus menurut OQ-164.
5. [TASK-071](../ai/tasks/TASK-071-celah-uang-dan-harga-acuan.md): celah uang dan harga acuan. Selesai, tanpa celah uang tak terbatas.
6. [TASK-075](../ai/tasks/TASK-075-uji-praktik-alat.md): EXP praktik dengan alat. Dibatalkan, pertanyaannya masuk TASK-077.
7. [TASK-077](../ai/tasks/TASK-077-uji-toko-onee-sama.md): uji penuh draf kedua CR-021. Selesai, lulus menurut OQ-166.

Perilaku dalam simulasi bersifat buatan. Hasilnya menyaring rancangan yang buruk dan tidak meramalkan perilaku pemain. Semua angka diperiksa lagi pada masa uji pemain.

## 7. Change log

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.9.7 | 2027-01-02 | Tinjauan Gate 5. Pembanding selisih pendapatan di §4 disamakan dengan OQ-082, dan status menjadi Review. Hasil belanja lemah dari TASK-084, yang membatalkan pernyataan bahwa rancangan tahan bila minat turun separuh |
| 0.9.6 | 2027-01-01 | Keputusan PO atas OQ-082 |
| 0.9.5 | 2027-01-01 | Porsi quest dan pembanding selisih pendapatan |
| 0.9.4 | 2027-01-01 | Batas pemusatan uang dari PO (OQ-162) |
| 0.9.3 | 2027-01-01 | Hasil TASK-071 |
| 0.9.2 | 2027-01-01 | Hasil TASK-077 |
| 0.9.1 | 2027-01-01 | Draf kedua CR-021, keputusan PO atas OQ-166 dan TASK-077 |
| 0.9 | 2027-01-01 | Hasil TASK-074 dan TASK-075 |
| 0.8 | 2027-01-01 | Keputusan PO atas OQ-164 |
| 0.7 | 2027-01-01 | Hasil TASK-073, OQ-164 dan TASK-074 |
| 0.6 | 2027-01-01 | Hasil TASK-072, penyebab ketimpangan dan TASK-073 |
| 0.5 | 2027-01-01 | Pilihan PO atas OQ-163, koreksi hasil penyaringan dan TASK-072 |
| 0.4 | 2027-01-01 | Tinjauan TASK-070, usulan perbaikan syarat dan hasil penyaringan |
| 0.3 | 2026-12-31 | Penyebab kegagalan syarat uang dan rencana uji Phase 7 |
