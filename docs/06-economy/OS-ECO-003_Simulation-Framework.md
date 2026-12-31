| Field | Nilai |
|---|---|
| Document ID | OS-ECO-003 |
| Title | Economy Simulation Framework |
| Version | 0.3 |
| Status | Draft |
| Owner | Vivaldi (Game Designer) |
| Created | 2026-12-31 |
| Last Updated | 2026-12-31 |
| Approved By | — |
| Related ADR | — |
| Related CR | CR-005, CR-011, CR-012, CR-017 |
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

Dinilai per pasar. Satu rancangan lulus bila sedikitnya 36 dari 40 pasar memenuhi semuanya.

| Syarat | Batas |
|---|---|
| Uang per pemain aktif, pekan 9 dan seterusnya | Berubah paling banyak 10% per empat pekan |
| Uang per pemain aktif dalam jangka panjang | Hari 180 paling banyak 1,5 kali hari 60 |
| Uang keluar dibanding masuk, di luar modal pemain baru, pekan 9 dan seterusnya | 80% sampai 120% per empat pekan |
| Barang Builder yang laku | Sedikitnya 60% (PO) |
| Barang tiap profesi lain yang laku | Sedikitnya 60% |
| Pendapatan bersih per energi | Di atas upah tingkat yang sama, dan selisih antarprofesi paling banyak 30% upah rata-rata |
| Perputaran antarpemain | Sedikitnya 10% nilai uang per minggu (PO) |
| Pembelian pertama pemain baru | Separuh pemain baru mampu membeli bahan resep lintas profesi pada hari ketiga |
| Pemain baru yang masuk pada hari 90 | Mencapai level 25 paling lambat 1,5 kali waktu pemain hari pertama |

Batas selain yang bertanda PO ialah usulan. PO memutuskannya setelah melihat hasil. Pemusatan uang hanya dilaporkan, karena tingkat ketimpangan yang diterima belum diputuskan (OQ-162).

## 5. Tugas

1. [TASK-070](../ai/tasks/TASK-070-simulasi-ekonomi-rilis-pertama.md): simulasi rilis pertama selama 180 hari.
2. [TASK-071](../ai/tasks/TASK-071-celah-uang-dan-harga-acuan.md): celah uang dan harga acuan. Dijalankan setelah TASK-070 ditinjau.

Perilaku dalam simulasi bersifat buatan. Hasilnya menyaring rancangan yang buruk dan tidak meramalkan perilaku pemain. Semua angka diperiksa lagi pada masa uji pemain.

## 6. Change log

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.3 | 2026-12-31 | Penyebab kegagalan syarat uang dan rencana uji Phase 7 |
