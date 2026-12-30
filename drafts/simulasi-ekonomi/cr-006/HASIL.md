# Dampak ekonomi CR-006

29 Desember 2026. Eksperimen lokal sebelum penerapan [CR-006](../../../docs/15-change-requests/CR-006-bonus-kit-exp-builder.md). T1 dan T2 disetujui PO. GDD 1.1 dan Loop 1.4 tetap berlaku. Seluruh angka selain keputusan terdokumentasi hanya berlaku untuk simulasi.

## Ringkasan untuk PO

T1 mempertahankan perilaku bahan dalam S0. Dalam pembanding yang membagikan bahan tanpa kit, sebagian pasokan menggantikan pemakaian kit. Penjualan Miner dan Builder berubah lebih sedikit daripada pasokan bonus dan arahnya berbeda antar pasar. T2 menutup jalur tambahan EXP dari produksi barang Builder. Besarnya percepatan bergantung pada bonus, frekuensi pemasangan dan jadwal produksi.

## T1 · Pasar dan bahan kit

Acuan berupa 40 pasar campuran [S0](../minat-rendah/utama-S0.json.gz) selama lima pekan, terdiri dari 10 benih validasi TASK-032 × 50 atau 100 pemain × minat latihan dan pameran 25% atau 65%. Ini pengulangan berpasangan atas sampel lama. Setiap percobaan memakai parameter pasar yang sama. Simulasi hanya membedakan penerbitan bahan saat pilihan berisiko tanpa kit berhasil.

Pemain yang memenuhi syarat dan tidak membeli kit pada cerita work memilih risiko dengan peluang r. Nilai r adalah uji sensitivitas. Peluang sukses tanpa kit 35%, dengan kit 55% atau 80% sesuai petunjuk. Hadiah model dua unit dasar terikat untuk Blacksmith atau Jewelcraft. Pembelian kit tetap mengikuti keputusan S0. Model tidak mengoptimalkan ulang kesediaan membeli berdasarkan adanya opsi gratis. Guliran pilihan memakai aliran acak terpisah dari guliran keberhasilan.

**Urutan aksi tetap.** Pada 2.953 kesempatan tanpa pembelian kit, tambahan bahan yang akan terbit bila tafsir longgar berlaku adalah 0, 538, 1.058 dan 2.150 unit untuk r sebesar 0%, 25%, 50% dan 100%. Pada r = 50%, ada 1.500 pilihan risiko dan 529 keberhasilan. Hitungan ini menahan urutan aksi, termasuk penjualan dan pembelian kit, agar efek langsung pemberian bahan terlihat.

**Pasar yang menyesuaikan diri.** Simulasi berikutnya memasukkan bahan gratis ke stok terikat. Keputusan pasar mengikuti kebijakan yang sama dan keadaan stok terbaru sehingga urutan aktual dapat berubah. Baris T1 sama di semua nilai r karena S0 tidak menambah bahan jika pemain tidak memakai kit. Seluruh volume dijumlahkan atas 40 pasar. Pasar besar berkontribusi lebih banyak pada total.

| Aturan | Unit gratis | Total bahan cerita | Bahan terpakai | Kit dibeli dan habis | Unit Miner laku | Unit Builder laku | Pasar sehat |
|---|---:|---:|---:|---:|---:|---:|---:|
| T1 atau pembanding r = 0% | 0 | 7.334 | 6.475 | 5.312 | 79.689 | 29.170 | 40/40 |
| Pembanding 25% | 572 | 7.622 | 6.650 | 5.169 | 79.711 | 29.088 | 39/40 |
| Pembanding 50% | 1.160 | 8.114 | 6.986 | 5.140 | 79.550 | 29.000 | 40/40 |
| Pembanding 100% | 2.296 | 9.112 | 7.708 | 5.009 | 79.203 | 28.931 | 39/40 |

Pada pembanding 50%, 1.160 bahan gratis diimbangi penurunan 380 unit dari kit yang berhasil. Selisih bersih 780 unit. Terhadap pembanding itu, T1 menurunkan bahan cerita 9,61%, menaikkan pemakaian kit 3,35%, penjualan Miner 0,17% dan penjualan Builder 0,59%. Unit Miner naik di 17 pasar dan turun di 23. Unit Builder naik di 23, turun di 17. Penerimaan penjualan barang setelah potongan, sebelum biaya produksi dan tanpa jasa, berubah dari 479.321 menjadi 477.365 untuk Miner dan dari 377.491 menjadi 378.998 untuk Builder. Volume yang naik tidak menjamin laba lebih tinggi.

T1 menerbitkan 3.788 logam dan 3.546 kristal melalui 3.667 keberhasilan dengan kit. Pada 1.645 kegagalan lainnya kit tetap habis. Dalam pembanding 50%, terbit 4.020 logam dan 4.094 kristal. Pada r = 25% dan 100% masing-masing satu pasar pembanding gagal hanya pada kriteria insentif S0 (hasil bersih per energi harus melampaui upah untuk semua pasangan profesi dan tingkat yang diuji). Keduanya pasar 100 pemain dengan minat 25%, benih 256079 dan 252041 berturut-turut. Enam kriteria S0 meliputi uang, event, pasar, barang, kesetaraan dan insentif. Hasil 40/40 tidak menguji ulang lima butir tambahan TASK-031 atau menjamin kesehatan semua pasar.

## T2 · EXP profesi dan waktu menuju gerbang

Model S0 tidak menyimpan kurva EXP atau pemakaian barang event. Untuk mengisolasi bonus, simulasi memutar ulang urutan aksi 600 akun Builder sintetis pada 40 pasar T1. Terdapat 1.699 resep tambahan berhasil, terdiri dari 401 kit, 282 peningkatan bengkel, 765 perabot dan 251 perawatan. Satu resep bisa menghasilkan banyak unit. Bonus pembanding dihitung sekali per resep, tanpa mengubah produksi, biaya, energi, keausan atau kalender. Tidak ada penghitungan bonus untuk resep gagal.

Setiap work atau produksi graf yang dicatat menyumbang satu satuan indeks. Pada aksi graf dengan barang event aktif, kedua jalur mendapat bonus b. Hanya pembanding yang juga memberi b pada resep tambahan dengan barang aktif. Peluang barang aktif per aksi diuji pada 0%, 50% dan 100%, menggunakan pola yang sama pada kedua jalur. Nilai b diuji sebesar 0,10, 0,25 dan 0,50 satuan. Dengan demikian selisih indeks pada urutan tetap sama dengan jumlah resep tambahan aktif dikali b. Tidak ada nilai EXP resmi yang diusulkan.

| Peluang aktif | b | Indeks T2 rata-rata | Indeks pembanding | Hari mencapai indeks 24, T2 | Hari pembanding | Lebih cepat tanpa T2 dari 600 |
|---|---:|---:|---:|---:|---:|---:|
| 0% | semua | 55,92 | 55,92 | 13,83 | 13,83 | 0 |
| 50% | 0,10 | 57,06 | 57,20 | 13,82 | 13,78 | 15 |
| 50% | 0,25 | 58,77 | 59,12 | 13,26 | 13,12 | 67 |
| 50% | 0,50 | 61,62 | 62,32 | 12,45 | 12,16 | 135 |
| 100% | 0,10 | 58,20 | 58,48 | 13,38 | 13,24 | 60 |
| 100% | 0,25 | 61,61 | 62,32 | 12,56 | 12,24 | 144 |
| 100% | 0,50 | 67,29 | 68,71 | 11,22 | 10,70 | 236 |

**Gerbang pertama.** Untuk mendekati ritme tujuh hari GAME-462, gunakan 120 akun dengan tingkat awal Beginner dari sampel seimbang. Median jumlah work dan aksi graf selama tujuh hari pertama adalah 13. Gunakan angka itu sebagai ambang ilustratif yang sama pada semua skenario. Ambang 24 di tabel utama hanya pembanding sensitivitas lintas tingkat.

- Tanpa barang event, kedua jalur mencapai ambang 13 rata-rata pada hari 7,075.
- Pada peluang aktif 50% dan b = 0,25, T2 mencapai ambang rata-rata pada hari 6,94 dibanding 6,76. Selisih rata-rata 0,18 hari. Tanpa T2, 13 dari 120 akun lebih cepat dan 107 sama. Median kedua jalur sama pada hari ke-6.
- Pada peluang aktif 100% dan b = 0,50, T2 mencapai ambang pada hari 5,58 dibanding 5,19. Tanpa T2, 34 dari 120 akun lebih cepat.

Indeks tidak memodelkan EXP quest, latihan, perbedaan EXP tiap tahap, durasi alat, bonus gabungan, lisensi atau EXP tertahan. Ujian S0 mengikuti jadwal model asal. Waktu yang dihitung adalah hari pertama melewati ambang indeks pada urutan tetap. Waktu nyata mencapai level 25 dan kelulusan ujian belum dapat ditentukan sampai parameter Phase 7 tersedia. OQ-029 tetap berlaku. Ulangi dengan kurva, tingkat penggunaan dan data pemain yang disetujui sebelum mengambil keputusan angka.

## Reproduksi dan pemeriksaan

Jalankan dari akar worktree pada Node.js 24.18.0. Perintah pertama menghitung ulang dan membandingkan keluaran dengan berkas tersimpan. Perintah kedua menguji neraca ringkas dan menghitung skenario Beginner.

```powershell
node drafts/simulasi-ekonomi/cr-006/simulasi.mjs --check
node drafts/simulasi-ekonomi/cr-006/periksa.mjs
```

[Simulasi](simulasi.mjs) menambahkan pencatatan dan perlakuan pembanding pada dua modul S0 di memori proses. Berkas model asli tetap. Tanpa opsi pemeriksaan, skrip hanya membuat hasil bila berkas belum ada. [Data mentah](hasil.json) berisi 160 pasangan pasar, 600 urutan aksi dan 5.400 pengamatan berpasangan T2. Dalam summary.t1, urutan empat angka setiap metrik adalah total T1, total pembanding, jumlah pasar dengan T1 lebih tinggi dan lebih rendah. [Pemeriksa](periksa.mjs) juga menampilkan benih yang gagal.

Hasil ulang identik dengan data tersimpan. Seluruh kontrol T1 cocok dengan arsip S0 setelah penghilangan kolom diagnostik yang juga dihilangkan oleh TASK-032. Pemeriksaan internal model meliputi neraca uang dan barang, stok dan energi nonnegatif. Kontrol r = 0% dan paparan event nol menghasilkan selisih nol. Eksperimen ini mengukur dampak aturan pada model lokal dan belum menguji implementasi bot.
