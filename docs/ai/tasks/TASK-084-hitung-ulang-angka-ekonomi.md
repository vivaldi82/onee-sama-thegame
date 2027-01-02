# TASK-084: Hitung ulang angka di dokumen ekonomi untuk Gate 5

- Dibuat oleh: Claude
- Tanggal: 2027-01-02
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop
- Status: Done

## Fase dan batas
Fase aktif: Phase 7, menjelang Gate 5. RULEBOOK §3: angka ekonomi belum boleh masuk kode atau konfigurasi. Skrip di sini hanya alat uji di `drafts/`.

## Tujuan
PO akan menilai Gate 5 dari dokumen ekonomi. Hitung ulang setiap angka dan contoh di dalamnya, lalu laporkan yang tidak cocok. Claude memeriksa aturan dan syarat gate secara terpisah. Jangan menilai apakah gate lulus.

## Dokumen input
Baca hanya ini. Jangan membaca seluruh GDD, SRS atau log HANDOFF.
- `docs/06-economy/OS-ECO-001` sampai `OS-ECO-004`
- `docs/15-change-requests/CR-021` sampai `CR-025`, hanya bagian yang memuat angka
- `drafts/simulasi-ekonomi/quest-utama/`, `profil-uang/`, `toko-onee-sama/`, `titipan-tahap/barang.mjs`, `titipan-tahap/uji.mjs`, `titipan/saring.mjs`, `rilis-pertama/parameter.json`

## Yang diperiksa
1. **Hitungan di atas kertas.** Turunkan ulang setiap angka yang dapat dihitung dari angka lain di dokumen: level dan EXP, tingkat koleksi sebulan, hadiah tujuh hari, batas uang harian dan mingguan, persentase anggaran Onee-sama terhadap uang baru, tabel §4, §4.1 dan §4.2 OS-ECO-002, serta contoh potongan pasar di CR-021.
2. **Parameter.** Cocokkan kandidat utama ECO-010 sampai ECO-059 dengan nilai yang benar-benar dipakai model TASK-077 dengan EXP quest harian 400. Golongkan tiap parameter: sama, berbeda (tulis kedua nilainya), atau tidak dimodelkan. Periksa kode, bukan hanya `beku.json`. Yang paling penting: perbedaan yang dapat mengubah hasil lulus.
3. **Hasil simulasi.** Jalankan ulang `quest-utama/hitung.mjs 400`, `quest-utama/hitung.mjs 400 baru`, `profil-uang/hitung.mjs` dan `toko-onee-sama/periksa.mjs`. Cocokkan setiap angka hasilnya dengan OS-ECO-002 dan OS-ECO-003.
4. **Skenario belanja lemah dengan EXP quest harian 400.** Ini belum pernah diuji. Pakai model yang sama, 80 pasar per skenario dan benih beku: (a) 80% pemain berbelanja, (b) minat setelah level 50 turun separuh, (c) keduanya, (d) 70% berbelanja dan minat turun separuh. Tafsirkan skenario persis seperti di `toko-onee-sama/periksa.mjs` dan tulis nilainya. Laporkan jumlah lulus menurut cara lama, gabungan, OQ-164 dan OQ-166, rasio saldo hari 180/60, serta uang di 10% pemain teratas. Ulangi juga perbandingan keluar dan masuk per profil dengan EXP quest harian 400.
5. **Nilai harapan.** Hitung nilai rata-rata untuk pilihan aman dan berisiko pada cerita kerja, dengan dan tanpa kit, serta umur rata-rata alat menurut `PELUANG_MUTU`. Sebutkan bila angka di dokumen membuat satu pilihan selalu lebih baik.

## Batasan
- Jangan mengubah `docs/06-economy/`, skrip atau hasil yang sudah ada, atau `docs/ai/HANDOFF.md`. Claude memperbarui HANDOFF. Batasan ini menggantikan permintaan entri log dari skrip delegasi.
- Repositori ini publik. Jangan menulis ambang deteksi akun ganda.
- Jangan memasang apa pun. Setiap perintah selesai dalam beberapa menit.
- Hal yang tidak dijawab dokumen ditulis sebagai OPEN QUESTION. Jangan mengusulkan rancangan baru.
- Berhenti bila pemakaian Codex, baik jatah 5 jam maupun mingguan, mendekati 95%. Dahulukan butir 2, 4, lalu 3.

## Output yang diharapkan
- `drafts/simulasi-ekonomi/gate5/hitung.mjs`: satu skrip untuk butir 4 dan 5
- `drafts/simulasi-ekonomi/gate5/hasil.json`: angka hasil, tanpa log panjang
- Bagian Hasil di berkas ini: tabel ketidakcocokan (letak, tertulis, hasil hitung ulang, akibat), lalu ringkasan butir yang cocok. Paling banyak 50 baris.

## Kriteria selesai
- [x] Setiap butir memiliki hasil, atau alasan mengapa belum dikerjakan
- [x] Setiap ketidakcocokan menyebut berkas dan bagian
- [x] Skrip berjalan ulang dengan hasil identik

---

## Hasil (diisi pelaksana)

| Letak | Tertulis | Hitung ulang / pelaksanaan model | Akibat |
|---|---|---|---|
| OS-ECO-003 §5, Hasil TASK-077, dan CR-021, Hasil uji penuh | Tahan bila hanya minat turun separuh | Pada benih beku, 90% calon pembeli dengan pengali 0,5 memberi 67/80 menurut OQ-166 pada 200 maupun 400 EXP. Hanya menurunkan peserta ke 80% memberi 75/80 pada keduanya | Klaim pada benih lain tidak berlaku umum. Pada 400 EXP, syarat gabungan waktu juga gagal untuk b dan c |
| OS-ECO-001 §3 ECO-031 dan OS-ECO-002 §2 | 4/hari, 24/pekan, tetapi akhir pekan bisa 24/hari. Batas harian 51 atau 69 RC | 360/7 dan 480/7 ialah rata-rata. Pada 10/15/20 RC, batas 4 aksi memberi 40/60/80 RC. `model.mjs` membagi 4 × 5 + 2 × 2, akhir pekan hanya 20/30/40 RC | Model tidak menguji penumpukan energi pada akhir pekan |
| OS-ECO-001 §3 ECO-013 | Alat pada hari pertama | `gift` memberi Builder satu bahan `potong`, empat profesi lain alat. Hari 2–7 satu logam | Modal barang berbeda |
| OS-ECO-001 §3 ECO-019, §4 dan CR-024 GAME-539 | Dua kali biaya produksi termasuk potongan | `optional` menggandakan harga dengan batas bawah 20/30, jadi 40/60 RC untuk hasil 3/2. Tanpa batas bawah, `quote` dengan upah 15 memberi 7/9, dua kalinya 14/18 | Harga Toko dan uang keluar bisa lebih tinggi. `quote` juga menambah 1 setelah membulatkan biaya ke bawah |
| OS-ECO-001 §3 ECO-020 | 3 unit/hari | `optional` mencoba satu pembelian satu unit per hari hadir | Permintaan tambahan tidak diuji |
| OS-ECO-001 §3 ECO-021 dan OS-ECO-002 §2 | 500 RC untuk semua, sekitar 10% uang baru | 500 untuk 50, 1.000 untuk 100. Anggaran 10 RC/akun, dibagi dan dibulatkan ke bawah. Pada sampel §4.1, anggaran 10/167,35 = 5,98%, realisasi 9,81/167,35 = 5,86%, atau 6,62% tanpa modal | Porsi bergantung pada pembagi dan jumlah pemain |
| OS-ECO-001 §3 ECO-035/036 | 10/12/14 pemakaian, mutu 100/0/0 lalu 88/10/2% | `consume` memakai 10 untuk semua tahap. Nilai harapan dasar dan lintas 10, lanjutan 10,28 | Model dapat melebihkan kebutuhan alat lanjutan |
| OS-ECO-001 §3 ECO-043 | 20 penawaran, 72 jam | `refresh` membatasi 20, tetapi setiap 3 hari model otomatis memperpanjang semua lot | Stok tidak kedaluwarsa selama penjual aktif |
| OS-ECO-001 §3 ECO-017/056 | Pindah sekitar 1–2 pekan upah, bonus 500 setara sehari | 200/360 sampai 200/240 = 0,56–0,83 pekan penuh. Dua produksi dasar dan quest saja memberi 600 EXP | Durasi bergantung pada kegiatan |
| OS-ECO-002 §3, paket intensif | 22–28 RC | 9,4 × 24/21 × 10/5 = 21,49, jadi 21–28 bila hanya hasil akhir dibulatkan | Selisih 1 RC pada taksiran lama |
| OS-ECO-002 §4.1 dan CR-021, asumsi sisa saldo | Toko umum 16, bekal + koleksi + hiasan 111, sisa 300 | 15,452 ≈ 15. Dari 110,717 ada kosmetik lama 4,922 sehingga tiga pos baru 105,795. Sisa 300 hanya untuk tiga pos baru, pembelian umum memakai 50 | Tabel menggabungkan pos. Total keluar 153,39 dari 167,35 RC |
| OS-ECO-004 §1 ECO-205 | Sehat ≥ setengah rata-rata, bermasalah < 2 | Dengan 10 pemain, 1 memenuhi keduanya | Status tidak tunggal |
| CR-021, Hasil uji penuh | 10% terkaya memegang sekitar 21% | Benar untuk empat skenario wajib. Dua baris belanja lemah memberi 24,75% dan 26,83% | Rata-rata wajib tidak mewakili dua baris itu |

**Pemetaan OS-ECO-001 §3 ke TASK-077** (nomor ECO, `beku.x.expHarian` 200 diganti 400, hadiah pemula tetap 200).
- Sama (angka aktif) — 010–012, 014, 017–018, 021 per 50 pemain, 026–030, 033–034, 037–041, 047–048, 050–059. ECO-031 sama untuk plafon 4/24. Perbedaan 013, 019–020, 031, 035 dan 043 ada di tabel.
- Tidak dimodelkan — 022–023 (undi hadiah mingguan tanpa acuan), 032, 036, 042, 044–045 (paket hingga 5 bukan aksi massal), 049 (penghitung tanpa batas set), serta level pemain dan gerbang 7 hari di bawah ECO-059. 015–016, 024–025 dan 046 juga tidak dimodelkan, sesuai dokumen. Batas stok simulasi mengatur produksi.
- Dasar pemeriksaan — `toko-onee-sama/model.mjs` dan nilai saat dijalankan, `titipan-tahap/barang.mjs`, `uji.mjs`, `titipan/saring.mjs`, `rilis-pertama/parameter.json`. Praktik alat 150/300/450, profesi sepi <5 dalam 7 hari, selisih dibagi rerata neto lima profesi.

**Belanja lemah, 400 EXP** — 2 ukuran (50/100) × 2 minat praktik (25/65%) × 20 benih beku, 180 hari, pembeli acak. Skor per pasar mengikuti `periksa.mjs`. Rasio dan bagian uang ialah rerata 80 pasar.

| Skenario | `suka` / `minat50` | Lama / gabungan / OQ-164 / OQ-166 | Saldo 180/60 | 10% teratas hari 180 | Pasar di atas 30% |
|---|---|---|---:|---:|---:|
| Acuan | 0,9 / 0,9 | 27 / 46 / 12 / 77 | 1,0580 | 21,58% | 0 |
| a | 0,8 / 0,9 | 19 / 34 / 11 / 75 | 1,0597 | 23,42% | 0 |
| b | 0,9 / 0,5 | 19 / 47 / 12 / 67 | 1,0885 | 22,31% | 0 |
| c | 0,8 / 0,5 | 17 / 37 / 5 / 68 | 1,1007 | 24,41% | 2 |
| d | 0,7 / 0,5 | 7 / 25 / 4 / 60 | 1,1120 | 25,84% | 8 |

- `suka` menyeleksi calon pembeli bekal dan koleksi. Mulai level 50, pengali 0,5 memberi peluang titipan 35% dan bekal 45% (acuan 63% dan 81%). Koleksi tetap 80% per unit. Hiasan tidak mengikuti `suka`.
- Batas OQ-166 72/80 terpisah dari dua syarat gabungan. Kas terendah ≥0,872 kali rata-rata. Median ke level 25 angkatan pertama 7 hari, pendatang hari 90 butuh 11 hari pada b/c (batas 10,5), lainnya 10.
- Profil kasual/reguler/intensif, 20 pasar menurut `profil-uang` (5 benih tiap kombinasi), keluar ÷ masuk dengan lalu tanpa modal. Acuan 86/92/97% dan 102/103/106%, d 84/91/96% dan 98/101/104%. RC per pekan dan rasio semua skenario ada di `profil20` dan `profil80`.

**Hitungan yang cocok dan batas bukti**
- OS-ECO-001 §§1–3 dan CR-024/025 — 4,4 × 10 = 44. Modal lama 335/24 ≈ 14 pekan, upah 15 ke 20 naik sepertiga. Modal baru 80 + 120 + 7 × 20 = 340. Koleksi 31 × 9 = 279 < 6 × 50 = 300. EXP level 25/50 = 4.000/16.000.
- ECO-041 per cerita `work`, tanpa kit lalu dengan kit 55% dan 80% — bonus aman 1, berisiko 1,05/1,65/2,40. Pada bonus 3, model selalu memilih risiko demi EXP. Pada bonus 2 (0,70/1,10/1,60), aman unggul hanya tanpa kit. Bahan terikat aman 0, 2 dan 2, berisiko 0, 1,1 dan 1,6 jika mengikuti cabang `kit && reward`. Tanpa nilai tukar tidak ada pilihan terbaik untuk kedua hasil dengan kit.
- OS-ECO-002 §§1–4 — 24 × 88% = 21,12 ≈ 21, selisih 14% terhadap 21. Tabel upah cocok pada 36%. Belanja 413,6–545,6. Rasio lama sebelum pembulatan per transaksi memberi 82–108%, 55–72%, 73–96%, 41–54%, 12–16%.
- §4.1 acak (100 pemain, 5 benih pertama, dua minat, 158.710 hari akun) — masuk 138,38 + 11,28 + 9,81 + 7,88. Potongan 26,51, pindah 0,71. Titipan 222,59 bruto, 209,98 neto. §4.2 `node profil-uang/hitung.mjs` dan hasil TASK-077, seluruh angka profil dan rasio saldo 1,03–1,05 serta 1,14 cocok pada 200 EXP. §4.3 cocok dengan empat rerata benih beku pada 400, termasuk median 240–249, P90 403–410 dan 21–22% pada hari 180.
- CR-021 — 60 = 4 × 15, potongan 3, neto 57. Median 60 dan 79,4% dalam 30–96 untuk pengeluaran per titipan termasuk sisa paket (asumsi 10 benih pertama × dua minat, 100 pemain, hari ≥90). 416/269 ≈ 1,55. CR-023, nilai tengah 20 setelah satu pembelian 200, menjadi 110 setelah sepuluh, potongan 100.
- OS-ECO-003 §2 — kenaikan pekan 1–16 dari 3.110 ke 3.770 sebesar 21,22%. Saldo akhir kelima baris berbeda paling banyak 8 RC dari 3.000 + 16 × arus bersih yang dibulatkan. Angka empat pekan perlu deret lengkap.
- OS-ECO-003 §5 — `node toko-onee-sama/periksa.mjs` identik di 660 pasar. `node quest-utama/hitung.mjs 200` mengonfirmasi sekitar 30%, 320/320 terhadap pendapatan dan 4/320 terhadap upah. Pada `400` dan `400 baru`, porsi 40,6–40,9%, OQ-166 77–79 dan 79–80. Rentang skor lain 27–39 / 46–57 / 12–20. Terhadap pendapatan 320 dan 319 dari 320, terhadap upah masing-masing 2.
- OS-ECO-004 §1 dan §4 — ECO-203 = 360/pekan, ECO-211 mulai 60 + 120 = 180. Riwayat 35 hari mencakup 28 hari CR-022.
- Berkas yang diubah Codex — brief ini dan [skrip](../../../drafts/simulasi-ekonomi/gate5/hitung.mjs) serta [hasil](../../../drafts/simulasi-ekonomi/gate5/hasil.json). Dari `drafts/simulasi-ekonomi/`, dua eksekusi `node gate5/hitung.mjs` memberi SHA-256 identik `101c62b582cf28d88856dbd6a86e0d4cb1c5ddd47fce5f7642e135c54a6e9d00`.
- OPEN QUESTION — Pembagi apa yang dipakai untuk 10% ECO-021, berapa batas energi akhir pekan dan apakah batas bawah harga Toko termasuk biaya dasar? Ketiganya memengaruhi perbandingan arus. Untuk ECO-205, status mana yang berlaku saat batas bertumpang tindih?
- Batas — Sebaran perilaku sintetis. Angka historis OS-ECO-003 §§1–5 sebelum TASK-077 dan uji terpisah CR-022/023 hanya dapat dicocokkan antardokumen atau secara aritmetis karena sumber ujinya di luar brief. Claude menangani tinjauan aturan dan HANDOFF. Tidak ada penilaian Gate 5.

## Tinjauan Claude, 2027-01-02

Diterima. `gate5/hitung.mjs` memberi hasil identik di mesin cloud. Claude mengulang minat yang turun separuh dengan dua kelompok benih lain (69 dan 75 dari 80), menguji harga Toko tanpa batas bawah, lalu menerapkan temuan yang memengaruhi penilaian. Jawaban atas pertanyaan di atas:

- ECO-021: pembaginya uang baru per pekan pada OS-ECO-002 §4.1, sehingga porsinya sekitar 6%.
- Energi akhir pekan: aturannya tetap tanpa batas harian (OS-ECO-002 §2). Simulasinya menjadi kondisi sebelum Gate 6.
- Harga Toko: batas bawah termasuk harga dasar (OS-ECO-001 §4), disetujui PO pada Gate 5 (2027-01-02 15:24).
- ECO-205: kurang dari 2 pemain selalu bermasalah.

Taksiran lama di OS-ECO-002 §3 dan perkiraan lama pindah profesi dibiarkan karena tidak menentukan hasil.
