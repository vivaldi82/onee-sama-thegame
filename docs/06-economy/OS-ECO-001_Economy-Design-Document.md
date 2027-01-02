| Field | Nilai |
|---|---|
| Document ID | OS-ECO-001 |
| Title | Economy Design Document |
| Version | 0.9.1 |
| Status | Review |
| Owner | Vivaldi (Game Designer) |
| Created | 2026-12-31 |
| Last Updated | 2027-01-02 |
| Approved By | — |
| Related ADR | ADR-010, ADR-011 |
| Related CR | CR-005, CR-011, CR-012, CR-017, CR-021, CR-022, CR-023, CR-024, CR-025 |
| Supersedes | — |

# Economy Design Document

Acuan seluruh angka ekonomi pada rilis pertama. Semua nilai di bawah berstatus **kandidat uji** sampai PO menyetujuinya. Angka ini belum boleh masuk kode, konfigurasi atau pesan kepada pemain (RULEBOOK §3).

Dokumen pendamping: [hitungan uang masuk dan keluar](OS-ECO-002_Faucet-Sink-Model.md), [simulasi](OS-ECO-003_Simulation-Framework.md) dan [telemetri serta batas dashboard](OS-ECO-004_Telemetry-Metrics.md).

## 1. Lingkup dan satuan

- Hanya sistem rilis pertama menurut OS-MVP-001. Gambling, jual beli langsung, lelang, rumah, boss dan kegiatan lain yang menyusul tidak dihitung. Posisi gambling tetap menunggu OQ-003.
- Batas untung 5% pada GAME-580 hanya berlaku bagi jual beli langsung, sehingga tidak berlaku pada rilis pertama. Pengujiannya wajib selesai sebelum fitur itu dibuka.
- ECO-001: satu satuan pada simulasi lama sama dengan 10 Rosa Coins. Harga rata-rata simulasi 4,4 terlalu kecil untuk potongan persentase, karena uang selalu bilangan bulat. Dengan skala ini harga yang sama menjadi 44.
- ECO-002: harga pasar bebas. Pemain menentukan sendiri harganya (GAME-524, OQ-048).

## 2. Hal yang perlu diputuskan setelah simulasi

TASK-070 menunjukkan bahwa potongan pasar saja tidak menahan uang, bahkan pada 40%. PO memilih titipan harian, upah dan potongan tetap, serta Toko Onee-sama yang menjual bekal belajar, benda koleksi dan hiasan (OQ-163, OQ-165, CR-021). PO menyetujui CR-021 pada 2027-01-01 14:26. Calon ini lulus TASK-077 menurut OQ-166, tetapi tidak menurut ketiga cara penilaian lama. TASK-078, TASK-080 dan TASK-071 sudah selesai. PO menyetujui CR-022, CR-023 dan batas OQ-162 pada 2027-01-01. PO memutuskan OQ-087, OQ-097 dan OQ-168 pada hari yang sama (CR-024). OQ-082 diputuskan pada pukul 21:01. Karena potongan tetap, temuan 2 di bawah tidak berlaku lagi.

Keempat temuan ini berasal dari pembacaan aturan dan hitungan Claude. TASK-070 dan TASK-071 mengujinya sebelum PO memilih.

1. **Potongan pasar mudah diperkecil dengan menjual paket.** GAME-063 memotong `BIAYA_PASAR` sekali per transaksi. Semua simulasi menjual satuan. Bila pemain menjual lima unit dalam satu paket, uang yang keluar tinggal sekitar seperlima. Usulan: potongan berupa persentase harga, dibulatkan ke atas (OQ-160).
2. **Acuan uang yang tetap tidak mengikuti jumlah pemain.** GAME-063 membandingkan seluruh uang dengan satu angka tetap. Bila acuan dihitung untuk 50 pemain dan yang bermain 25, potongan tidak pernah berjalan sampai saldo rata-rata melewati dua kali rencana. Bila pemain bertambah menjadi 100, potongan hampir selalu berjalan. Usulan: acuan per pemain aktif dikali jumlah pemain aktif saat pekan dibuka (OQ-161).
3. **Modal pemain baru terlalu besar.** Simulasi memberi 300 satuan dan 5 satuan per hari selama tujuh hari. Jumlahnya setara upah maksimal seorang Beginner selama 14 minggu. Akun tambahan dapat memindahkannya dengan membeli barang mahal dari akun utama. Kandidatnya dikecilkan pada §3.
4. **Upah dua kali lipat setelah ujian mempercepat pertumbuhan uang.** Simulasi mengandaikan separuh pemain Beginner. Setelah semua lulus ujian level 25, upah rata-rata naik sepertiga. Kandidat 15 per energi untuk Intermediate diuji di samping 20.

## 3. Daftar angka rilis pertama

Kolom Dasar memakai tiga label. **PO** sudah diputuskan. **S** berasal dari simulasi lama yang lolos. **A** adalah asumsi baru Claude yang wajib diuji. Kandidat pertama ialah usulan utama, sisanya pembanding.

### Uang

| ID | Parameter | Kandidat | Dasar |
|---|---|---|---|
| ECO-010 | `UPAH_PER_ENERGI` Beginner / Intermediate | 10 / 15, pembanding 10 / 20 | S untuk 10 / 20. A untuk 15. Harus di bawah hasil bersih produksi (GAME-062) |
| ECO-011 | `HADIAH_QUEST` | 200, pembanding 100, 400 dan 3.000 | A. Cukup untuk satu resep lintas profesi: dua sampai tiga bahan sekitar 44 dan sisa untuk alat termurah |
| ECO-012 | `BAGIAN_LANGKAH` | 40% lalu 60% dari hadiah | S (120 dan 180) |
| ECO-013 | `HADIAH_TUJUH_HARI` | Uang 20 per hari. Hari pertama alat sederhana, atau satu bahan bagi Builder (GAME-702). Hari lain satu bahan dasar. Pembanding uang 50 | A. 50 berasal dari S |
| ECO-014 | `BIAYA_PASAR` | 5% harga dibulatkan ke atas, tetap setiap pekan | Tetap: PO, OQ-163. Angka: A, TASK-077 |
| ECO-015 | Acuan uang per pemain aktif | 1.000, pembanding 500 dan 2.000 | Tidak dipakai lagi. Draf kedua CR-021 memakai potongan dan upah tetap |
| ECO-016 | `AMBANG_BIAYA` | 115% | Tidak dipakai lagi. Draf kedua CR-021 memakai potongan dan upah tetap |
| ECO-017 | `BIAYA_PINDAH` | 200, pembanding 400 | A. Sekitar satu sampai dua minggu upah |
| ECO-018 | `HARGA_KOSMETIK` | 100, 200, 400, 800, 1.600, 3.200 dan 6.400, di samping 200, 500 dan 1.000 dari TASK-070 | A, CR-021 GAME-715, TASK-077 |
| ECO-019 | `HARGA_SISTEM` | Dua kali harga dasar pada §4. Untuk bahan dasar 40 RC (hasil 3 per resep) dan 60 RC (hasil 2) | Pengali: PO, OQ-097, CR-024. Harga terendah: sama dengan TASK-077, disetujui PO 2027-01-02 15:24 |
| ECO-020 | `JATAH_BELI_SISTEM` | 3 unit per hari, pembanding 1 | A |
| ECO-021 | `ANGGARAN_ONEE_SAMA` | 500 per minggu untuk 50 pemain aktif, pembanding 1.000 | A. Sekitar 6% uang baru mingguan: 10 dari 167 RC per pemain (OS-ECO-002 §4.1) |
| ECO-022 | `JUMLAH_ACUAN` dan caranya | Nilai tengah harga satuan 20 penjualan terakhir | A. OQ-120, TASK-071, CR-023 |
| ECO-023 | `HARGA_ACUAN` | Harga dasar biaya produksi | A |
| ECO-025 | `TANGGA_UPAH` | 90%, 80%, 70%, 60%, 50% mulai 100%, 107%, 115%, 122%, 130% acuan | Tidak dipakai lagi. Draf kedua CR-021 memakai potongan dan upah tetap |
| ECO-026 | `ONGKOS_TITIPAN` | 0. Ongkos 10 lebih buruk pada TASK-072, ongkos 5 pada penyaringan | A, CR-021 |
| ECO-027 | `EXP_TITIPAN` | 100 | A, CR-021 |
| ECO-028 | `JUMLAH_TITIPAN` | 1 alat atau struktur, atau 2 bahan | A, CR-021, TASK-073 |
| ECO-029 | `TAHAP_TITIPAN` | Dasar, lintas dan lanjutan tingkat 1 dengan peluang sama | A, CR-021, TASK-074 |
| ECO-047 | `HARGA_BEKAL` / `EXP_BEKAL` | 75 / 50 EXP profesi, satu per hari | A, CR-021, TASK-077 |
| ECO-048 | `HARGA_KOLEKSI` / `JATAH_KOLEKSI` | 25 / 8 per hari | A, CR-021, TASK-077 |
| ECO-049 | `TINGKAT_KOLEKSI` | 50, dengan 6 benda per set. Pemain terrajin memperoleh paling banyak 31 × (8 + 1) = 279 tingkat sebulan, sedangkan set memuat 300 | PO, OQ-168, CR-024 |
| ECO-046 | `TANGGA_BIAYA_PASAR` | 10% mulai 105% acuan, 15% mulai 115% | Tidak dipakai lagi. Draf kedua CR-021 memakai potongan dan upah tetap |
| ECO-024 | `SALDO_MAKSIMUM`, `KAPASITAS_STOK`, `BATAS_TUMPUKAN` | Tidak dipakai | PO (OQ-040, OQ-041). Ukur pemusatan uang dahulu |

### Kerja, alat dan Builder

| ID | Parameter | Kandidat | Dasar |
|---|---|---|---|
| ECO-030 | `ENERGI_AKSI` | 1 untuk semua aksi berenergi | S |
| ECO-031 | `JATAH_HARIAN` / `JATAH_MINGGUAN` | 4 / 24 | S |
| ECO-032 | `JEDA_AKSI` | 60 detik | A. Tiga sampai lima aksi harus muat dalam sesi 5 sampai 8 menit |
| ECO-033 | `JUMLAH_HASIL` | Miner 3, Jewelcraft 2, Alchemy 2, Blacksmith 1, struktur Builder 1 | S |
| ECO-034 | `JUMLAH_MASUKAN` | Blacksmith 2 logam, Jewelcraft 2 kristal, jalur lain 1 | S |
| ECO-035 | Umur alat mutu terendah | 10 pemakaian. Tiap tingkat mutu di atasnya bertambah 2 | S untuk 10, sudah mencakup seluruh perbaikan sah. A untuk tambahan 2 |
| ECO-036 | `PELUANG_MUTU` | Tiga tingkat: 100/0/0% pada tahap dasar dan lintas, 88/10/2% pada lanjutan tingkat 1 | Usulan TASK-070 dari laju pembuatan alat. Belum diuji dalam pasar |
| ECO-037 | Kit kerja | 12 per resep, harga awal 20, `BAHAN_KIT` 2 | S |
| ECO-038 | `PELUANG_TANPA_KIT` / `PELUANG_DENGAN_KIT` | 35% / 55% atau 80% menurut petunjuk | S |
| ECO-039 | `BATAS_BENGKEL`, `INTERVAL_BENGKEL`, `AMBANG_RAWAT` | 1 tingkat, 16 unit, 27 unit | S |
| ECO-040 | `PELUANG_KEJADIAN` | 10% | PO 2026-12-31, CR-018 |
| ECO-041 | `BONUS_AMAN` / `BONUS_BERISIKO` | 1 / 3, pembanding 1 / 2 | A. Dengan peluang 35%, bonus 2 hanya bernilai rata-rata 0,7 sehingga pilihan aman selalu lebih baik. Bonus 3 bernilai 1,05, sesuai arah Bab 06 |
| ECO-042 | `MASA_KEJADIAN` | 24 jam | A |
| ECO-043 | `BATAS_PENAWARAN` / `MASA_PENAWARAN` | 20 / 72 jam | A. Batas 8 menurunkan penjualan Builder pada TASK-050 |
| ECO-044 | `BATAS_PERMINTAAN` / `MASA_PERMINTAAN` | 5 / 72 jam | A |
| ECO-045 | `JUMLAH_MASSAL` | 5 | A |

### EXP, praktik dan profesi

| ID | Parameter | Kandidat | Dasar |
|---|---|---|---|
| ECO-050 | `AMBANG_EXP` profesi | 6,4 × level², dibulatkan ke bawah. Level 25 pada 4.000, level 50 pada 16.000 | Bentuk kuadrat dan 7 hari: PO, CR-003. Angka: A |
| ECO-051 | `EXP_SUMBER` pekerjaan dan `work` | 100. Lintas profesi 120, lanjutan tingkat 1 150 | Perbandingan 1 : 1,2 : 1,5 dari S |
| ECO-052 | `EXP_SUMBER` quest harian | 400 untuk profesi dan pemain. Sebelumnya 200 | A, CR-024. Lihat hitungan di bawah |
| ECO-053 | `TARGET_HARIAN` | 2 pekerjaan graf | S |
| ECO-054 | EXP pemain dari praktik | 100 dasar, 200 lintas profesi, 300 lanjutan tingkat 1. Alat buatan Blacksmith 1,5 kali | S dikali 10. Pengali alat: A, CR-021, TASK-075 |
| ECO-055 | `KERJA_PRAKTIK`, `KERJA_SURPLUS`, `STOK_SURPLUS` | 2, 1, 2 | S |
| ECO-056 | `BONUS_AWAL` | 500 EXP profesi | A. Setara satu hari bermain |
| ECO-057 | `JENDELA_AKTIF` / `AMBANG_SEPI` | 7 hari / 5 pemain | A. 7 hari sama dengan definisi dashboard OQ-117. Lima ialah setengah rata-rata pada 50 pemain |
| ECO-058 | `JEDA_PINDAH` | 7 hari, pembanding 5 | Arah beberapa hari: PO, OQ-002. Angka: A |
| ECO-059 | `TOLERANSI_PENDAPATAN` | 30% dari pendapatan bersih rata-rata kelima profesi, per energi | PO, OQ-082. Ukuran diusulkan setelah hasil uji pertama terlihat |
| ECO-060 | `LEVEL_RESEP` | 1 untuk resep dasar dan lintas profesi, 25 untuk lanjutan tingkat 1 | Sama dengan model TASK-077. Resep lanjutan untuk umum tetap menunggu kelulusan ujian (GAME-446) |

PO menetapkan quest sebagai jalur utama bila quest harian dan titipan memberi sedikitnya 40% EXP profesi pemain reguler sampai level 25 (OQ-087). Hitungan lama di dokumen ini menulis separuh, tetapi [simulasi](../../drafts/simulasi-ekonomi/quest-utama/README.md) dengan EXP quest harian 200 hanya memberi 30%. Dengan 400 porsinya 40,6% sampai 40,9%, dan level 25 tercapai dalam 7 hari seperti arahan PO pada CR-003. Marginnya tipis, sehingga diperiksa lagi pada uji pemain. Uji ini dijalankan Claude pada 640 pasar, separuhnya dengan benih baru.

Waktu menuju level 50 dihitung dari pemain hari pertama yang bertahan dan tidak pindah profesi, pada 80 pasar yang sama ([skrip](../../drafts/simulasi-ekonomi/quest-utama/level50.mjs)):

| Profil | Level 25 | Level 50 |
|---|---:|---:|
| Kasual | Hari 9 | Hari 40 |
| Reguler | Hari 6 | Hari 28 |
| Intensif | Hari 5 | Hari 25 |

Sasaran FR-072 untuk level 50 ialah 4 × 7 = 28 hari, dan pemain reguler tepat mencapainya. Level 25 di sini lebih cepat sehari daripada hitungan porsi quest karena pemain yang pindah profesi atau berhenti tidak ikut dihitung.

Nilai harapan untuk sistem berbasis peluang, dihitung Codex (TASK-084):

| Sistem | Rata-rata |
|---|---|
| Cerita kerja, pilihan aman | Bonus 1 |
| Cerita kerja, pilihan berisiko | Bonus 1,05 tanpa kit, 1,65 atau 2,40 dengan kit menurut petunjuk |
| Umur alat dasar dan lintas profesi | 10 pemakaian |
| Umur alat lanjutan tingkat 1 | 10,28 pemakaian menurut ECO-036 |

Pilihan berisiko selalu sedikit lebih baik dalam rata-rata EXP. Dengan kit, pilihan aman memberi lebih banyak bahan: 2 dibanding 1,1 atau 1,6. Semua simulasi memakai umur alat 10 pada setiap tahap.

Dua pemeriksaan yang diminta OS-MVP-001 §3:

- Kesepuluh jalur dapat dibuka. Resep dasar dan lintas profesi tersedia sejak level 1, resep ujian pada level 25, dan resep lanjutan tingkat 1 setelah lulus sampai level 50 (ECO-060).
- Paket perawatan tidak tertahan selamanya (FR-055). Pada bengkel maksimal satu resep menambah hitungan paling banyak 3 × 1 = 3, sedangkan tambahan biasa terbit tiap 16. Karena itu selalu ada resep tanpa tambahan biasa yang dapat memakai perawatan.

Gate 3 meminta dampak umur alat tanpa perbaikan disimulasikan. Semua uji Phase 7 memakai alat 10 pemakaian tanpa perbaikan, sehingga rilis pertama sudah tercakup. Umur alat diperiksa lagi bila perbaikan dibuka.

`WAKTU_GERBANG` tetap 7 hari dan level maksimum rilis pertama tetap 50. Level pemain hanya gengsi, sehingga memakai rumus yang sama. Parameter lain di GDD milik sistem yang menyusul.

## 4. Model harga

Harga dasar biaya produksi per unit = (biaya bahan + bagian harga alat yang terpakai + energi × upah tingkat itu) ÷ jumlah hasil, lalu ditambah potongan. Untuk bahan tahap dasar, harga dasar paling rendah 20 RC bila resep menghasilkan 3 unit dan 30 RC bila menghasilkan 2 unit. Simulasi memakai batas itu sebagai harga jual awal pemain. Tanpa batas ini rumus hanya memberi 7 dan 9 RC, sehingga Toko menjual seharga 14 dan 18 RC, lebih murah daripada pemain. Itu bertentangan dengan GAME-539. Saat belanja melemah, harga semurah itu juga menurunkan hasil uji dari 67 menjadi 51 dari 80 pasar karena jarak pendapatan antarprofesi melebar.

Harga ini dipakai untuk memeriksa simulasi, `HARGA_ACUAN` dan `HARGA_SISTEM`. Pemain tetap bebas memasang harga lain.

Produksi harus menghasilkan lebih banyak daripada `work` dengan energi yang sama (GAME-062). Bila tidak, pemain memilih mencetak uang dan pasar kosong.

## 5. Prosedur penyesuaian angka

1. **Pemicu.** Satu angka ekonomi berada di daerah "perlu diperiksa" pada OS-ECO-004 selama 14 hari berturut-turut, atau di daerah "bermasalah" selama 7 hari. Penggandaan uang atau barang tidak menunggu pemicu ini. Fitur terkait dimatikan menurut aturan darurat.
2. **Pemeriksaan.** Claude memeriksa arus per sumber dan membandingkannya dengan simulasi. Astra menjalankan ulang simulasi dengan data nyata yang sudah disamarkan.
3. **Keputusan.** Hanya PO yang memutuskan. Perubahan angka setelah Gate 6 memakai CR dan simulasi.
4. **Besar perubahan.** Ubah satu angka per kali, paling banyak 20% dari nilai lama, lalu tunggu 14 hari. Batas ini asumsi awal.
5. **Pengumuman.** Pemain diberi tahu sedikitnya 3 hari sebelumnya, dengan nilai lama, nilai baru dan alasannya. Perubahan berlaku pada pembukaan pekan agar sama bagi semua pemain. Saldo yang sah tidak dikurangi.

Saldo tidak direset setelah permainan dibuka. Bila simulasi menunjukkan perlu direset, PO memutuskannya sebelum uji pemain dimulai.

## 6. Change log

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.9.1 | 2027-01-02 | Tinjauan Gate 5. `LEVEL_RESEP` (ECO-060), waktu ke level 50, nilai harapan, harga dasar terendah bahan (§4), pemeriksaan FR-055 dan umur alat ditulis. Porsi anggaran Onee-sama diperbaiki dari 10% menjadi 6%. Harga Toko kini ditulis seperti yang diuji, dan kandidat lain tetap |
| 0.9 | 2027-01-01 | Siap ditinjau untuk Gate 5. Pembanding `TOLERANSI_PENDAPATAN` diputuskan PO (OQ-082) |
| 0.8.6 | 2027-01-01 | CR-024. Kandidat EXP quest harian naik dari 200 menjadi 400 |
| 0.8.5 | 2027-01-01 | CR-022, CR-023 dan OQ-162 diputuskan PO |
| 0.8.4 | 2027-01-01 | Hasil TASK-071. Kandidat `JUMLAH_ACUAN`, `TINGKAT_KOLEKSI` dan `PELUANG_MUTU` |
| 0.8.3 | 2027-01-01 | CR-021 disetujui PO |
| 0.8.2 | 2027-01-01 | Hasil TASK-077 |
| 0.8.1 | 2027-01-01 | Upah dan potongan tetap, kandidat Toko Onee-sama (ECO-047 sampai ECO-049) |
| 0.8 | 2027-01-01 | Pengali EXP praktik dengan alat. `TANGGA_BIAYA_PASAR` menjadi ECO-046 karena ECO-030 sudah milik `ENERGI_AKSI` |
| 0.7 | 2027-01-01 | Kandidat `TAHAP_TITIPAN` dan `TANGGA_BIAYA_PASAR` |
| 0.6 | 2027-01-01 | Kandidat setelah TASK-072, `JUMLAH_TITIPAN` baru |
| 0.5 | 2027-01-01 | Kandidat parameter CR-021 |
| 0.4 | 2027-01-01 | Hasil TASK-070: potongan saja tidak cukup, OQ-163 dibuka |
| 0.3 | 2026-12-31 | Draf awal: daftar angka kandidat, model harga dan prosedur penyesuaian |
