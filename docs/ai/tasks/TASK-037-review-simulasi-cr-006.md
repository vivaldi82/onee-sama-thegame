# TASK-037 · Tinjauan kriteria penerimaan dan simulasi CR-006

- Dibuat oleh: Codex
- Tanggal: 2026-12-29
- Dikerjakan oleh: Claude
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Done

## Fase dan batas
Phase 3, sesi tinjauan terpisah di worktree simulasi-ekonomi. Tanpa perubahan baseline, Git, kode fitur atau penetapan angka.

## Tujuan
Nilai penutupan temuan TASK-036 dan apakah bukti simulasi mendukung kesimpulan terbatas pada model lokal.

## Dokumen input
- RULEBOOK.md dan docs/ai/HANDOFF.md
- docs/ai/tasks/TASK-036-review-fr-cr-006.md bagian Hasil
- docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md dan docs/03-requirements/OS-RTM-001_Requirement-Traceability-Matrix.md versi 0.4, hanya FR-001–006 dan relasinya yang dipertahankan dari versi 0.3
- docs/15-change-requests/CR-006-bonus-kit-exp-builder.md dan docs/15-change-requests/CR-005-ekonomi-s0.md
- docs/02-gdd/OS-GDD-001_Game-Design-Document.md serta bab sumber dan docs/00-project/OS-OQ-001_Open-Questions-Register.md
- drafts/simulasi-ekonomi/cr-006/HASIL.md, simulasi.mjs, periksa.mjs dan hasil.json dalam direktori yang sama
- drafts/simulasi-ekonomi/minat-rendah/model.mjs dan drafts/simulasi-ekonomi/bahan-mentah/barang.mjs

## Batasan
Jangan menyunting hasil atau input. Gunakan hanya mode --check untuk mengulang simulasi. Jangan menganggap indeks EXP sebagai durasi aktual atau hasil S0 sebagai sampel baru.

## Output yang diharapkan
Isi Hasil dengan tabel temuan per FR, T1 dan T2, bukti hitung ulang, dampak serta saran. Laporkan pemisahan sesi di HANDOFF.

## Kriteria selesai
- [x] Cocokkan 30 blok kriteria dan 22 relasi dengan TASK-036. Periksa kegagalan tersembunyi pada kontrol jeda, hak akses dan kompensasi.
- [x] Periksa empat skenario T1 dan sembilan skenario T2, dasar pemilihan akun, satuan, pembagi, pengacakan dan neraca. Verifikasi ulang setidaknya satu baris per tabel dari data mentah.
- [x] Laporkan kekurangan dan dampaknya pada CR-006 yang diterapkan PO melalui Codex pada 30 Desember. Jangan mengubah keputusan PO. Tinjauan penerapan dan FR-007–008 ada di TASK-038.
- [x] HANDOFF diperbarui.

## Hasil

Ditinjau oleh Claude (Opus 5.6) pada 2026-12-30, di sesi yang terpisah dari penulisan. Codex menulis dan memeriksa draf sebelumnya, jadi ini tinjauan pertama oleh model lain.

**Kesimpulan.** Semua saran TASK-036 sudah masuk ke FR-001 s.d. FR-006. Angka simulasi di HASIL.md benar. Bukti simulasi cukup untuk kesimpulan terbatas dalam model, dan tidak ada temuan yang mengharuskan CR-006 dicabut. Lima celah uji di FR-003 s.d. FR-006 sebaiknya ditutup pada revisi SRS berikutnya.

### Kriteria penerimaan FR-001 s.d. FR-006

| ID | Bukti | Perilaku salah yang masih lolos | Saran |
|---|---|---|---|
| R1 · Tinggi · FR-006 | GAME-813, blok koreksi serentak | Blok itu hanya menguji dua koreksi penuh. Dua koreksi sebagian, misalnya masing-masing 60% dari satu selisih, dapat memulihkan 120% bila sistem hanya menolak permintaan yang nilainya sama. | Tambahkan dua koreksi sebagian yang jumlahnya melebihi selisih, dijalankan serentak dan berurutan. Total pemulihan tidak boleh melebihi selisih terbukti. |
| R2 · Tinggi · FR-005 | GAME-816, blok akun tanpa kewenangan | Kriteria tidak menyebut peran yang diuji. Sistem yang memberi hak baca ledger kepada semua staf tetap lolos bila pengujinya memakai akun pemain biasa. Pengelola event hanya berhak membuat permintaan Onee-sama. | Uji akun pengelola event dan akun pemain biasa secara terpisah. |
| R3 · Sedang · FR-006 | GAME-803, GAME-816 | Kewenangan hanya diuji sebelum aksi dimulai. Staf yang aksesnya dicabut di antara langkah pertama dan kedua, atau yang mengganti nilai sesudah pemilik menyetujui, dapat lolos. | Uji pencabutan akses di antara dua langkah. Uji juga nilai atau sasaran yang berbeda dari yang disetujui. Keduanya ditolak. |
| R4 · Sedang · FR-004 | GAME-849, GAME-528 | Persaingan hanya diuji antara dua praktik. Bila praktik dan pembelian biasa memakai penguncian berbeda, satu unit dapat terjual dua kali. | Uji praktik melawan pembelian biasa atas unit yang sama, dan melawan penarikan oleh penjual. |
| R5 · Sedang · FR-003, FR-004 | GAME-063, GAME-064 | Tidak ada kasus yang dikonfirmasi pada pekan bebas lalu selesai pada pekan berbayar. Sistem dapat memakai tarif saat konfirmasi atau membatalkan praktik karena tarif berganti. | Uji kedua arah pergantian. Praktik berhasil dengan potongan pekan penyelesaian. |
| R6 · Rendah · FR-004 | GAME-379, blok dua penawaran satu akun | Jeda bersama menolak permintaan kedua walaupun pemeriksaan hitungan keliru. Blok keempat berjalan sesudah persaingan selesai, jadi tidak membuktikan perlindungan saat serentak. | Ulangi blok persaingan dengan lama jeda uji nol. |
| R7 · Rendah · FR-005, FR-006 dan RTM | GAME-063, 802, 803, 809–813, 816–818 | FR-006 menyebut sebagian besar aturan ini sebagai pemeriksaan silang, dan FR-004 menguji tarif GAME-063. RTM masih mencatat semuanya "Belum", sehingga perubahan aturan itu tidak menunjuk ke FR terkait. | Pindahkan aturan yang benar-benar diuji ke baris Sumber, lalu perbarui RTM. |

FR-001 dan FR-002 tidak memiliki temuan. Kontrol jeda, pencabutan hak baca dan kompensasi dari TASK-036 sudah ada di teks. Hitungan dari berkas: 30 blok dengan sebaran 2/6/5/5/5/7. Relasi berjumlah 22, terdiri dari 20 relasi GAME dan 2 baris OQ-005/007. Semuanya cocok dua arah dengan RTM.

### T1, bahan kit

| Yang diperiksa | Hasil |
|---|---|
| Pengulangan | `simulasi.mjs --check` lulus dari worktree `simulasi-ekonomi`. `hasil.json` tidak berubah. |
| Hitung ulang dari data mentah | Seluruh baris keempat skenario cocok, dihitung dengan skrip Python terpisah. Contoh r = 50%: 7.334 dan 8.114 bahan, 5.312 dan 5.140 kit, 79.689 dan 79.550 unit Miner. |
| Neraca | Bahan sama dengan dua kali keberhasilan kit ditambah bahan gratis pada 160 pasangan. Baris r = 0% bernilai sama di kedua jalur. |
| Pasangan | Parameter dan benih sama. Sesudah aksi pertama berbeda, urutan acak kedua jalur tidak lagi sejajar, sehingga selisih kecil bercampur derau. |

- **S1 · Sedang. Dampak pada penjualan tidak dapat dibedakan dari derau.** 40 pasar berasal dari 10 benih, jadi pengamatan bebasnya sekitar 10. Selisih T1 terhadap pembanding dihitung per benih (rata-rata, dengan galat baku di dalam kurung):

| r | Kit | Unit Miner | Unit Builder | Penerimaan Miner | Penerimaan Builder |
|---|---:|---:|---:|---:|---:|
| 25% | +14,3 (4,0) | −2,2 (30,5) | +8,2 (9,7) | −74,0 (185,5) | −28,1 (164,8) |
| 50% | +17,2 (9,4) | +13,9 (27,2) | +17,0 (17,5) | −195,6 (209,9) | +150,7 (253,9) |
| 100% | +30,3 (8,8) | +48,6 (43,3) | +23,9 (13,8) | +330,6 (298,3) | +161,4 (234,7) |

  Kenaikan pemakaian kit searah di ketiga skenario dan jelas pada r = 25% dan 100%. Untuk penjualan dan penerimaan, tidak satu pun selisih melampaui dua galat baku. Alasan T1 tetap sah karena berasal dari aturan: bahan harus memerlukan kit. Simulasi tidak membuktikan bahwa T1 menaikkan permintaan Miner atau Builder.
- **S2 · Rendah. CR-006 tidak menyebut penerimaan Miner yang turun.** HASIL.md mencatat 479.321 menjadi 477.365 pada r = 50%. CR hanya menulis kenaikan unitnya dan peringatan umum soal laba. Tambahkan angka itu bila CR disunting lagi.

### T2, EXP resep Builder

| Yang diperiksa | Hasil |
|---|---|
| Sembilan skenario | Indeks, hari dan jumlah akun yang lebih cepat cocok dengan HASIL.md. Contoh 50% dan 0,25: indeks 58,77 dan 59,12, hari 13,26 dan 13,12, 67 dari 600 akun. |
| Pembagi | Semua 600 akun mencapai indeks 24 di kedua jalur, jadi rata-rata hari tidak membuang akun yang gagal. |
| Pengacakan | Kedua jalur memakai pola barang aktif yang sama. Selisih indeks sama dengan jumlah resep aktif dikali bonus. |
| Resep | 1.699 resep: 401 kit, 282 bengkel, 765 perabot, 251 perawatan. |
| Kelompok Beginner | 120 akun, median 13 aksi dalam tujuh hari, rentang 8 sampai 18. |

- **S3 · Sedang. Kelompok Beginner bukan pemain baru.** Model memberi akun ini saldo awal dan produksi lintas profesi sejak hari pertama (`unlocked: !fresh`, `cash: p.saldoLama`). Dalam GDD, produksi itu baru terbuka sesudah quest pemula (GAME-447, GAME-683). Sebanyak 108 dari 120 akun sudah membuat resep tambahan dalam tujuh hari pertama, 237 resep seluruhnya. Tingkat akun juga dapat naik selama simulasi. Angka 6,94 dan 6,76 hari menggambarkan pemain lama bertingkat Beginner, bukan waktu pemain baru menuju level 25.
- **S4 · Rendah. Satu pembulatan.** Skenario 100% dan 0,10 menghasilkan 13,235 hari. HASIL.md menulis 13,24. Kesimpulannya tidak berubah.

### Reproduksi

- **S5 · Sedang. Simulasi hanya dapat diulang di satu folder.** `--check` membaca `minat-rendah/utama-S0.json.gz` (2,3 MB). Claude tidak memasukkan arsip `*.json.gz` ke git pada 2026-12-30, jadi pemeriksaan ini gagal dari clone baru dan dari checkout utama. `periksa.mjs` tetap berjalan karena hanya membaca `hasil.json`. Saran: masukkan satu arsip ini ke git. PO yang memutuskan.

- Ringkasan: tujuh celah kriteria dan lima catatan simulasi. CR-006 tetap dapat dipertahankan.
- Berkas berubah: TASK-037 dan `docs/ai/HANDOFF.md`.
- OPEN QUESTION: tidak ada dari tinjauan ini.
- Asumsi: satu benih dihitung sebagai satu pengamatan bebas. Perbedaan ukuran pasar dan minat di dalam benih dijumlahkan.
- Hal yang belum selesai / risiko: R1–R7 menunggu revisi SRS dan RTM. S1 dan S3 perlu dibaca bersama angka CR-006 saat Phase 7. Tidak ada uji implementasi.
