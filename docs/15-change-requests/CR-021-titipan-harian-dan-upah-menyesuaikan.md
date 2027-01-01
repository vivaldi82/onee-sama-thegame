# CR-021 · Titipan harian, upah tetap dan Toko Onee-sama

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-021 |
| Tanggal Diajukan | 2027-01-01 |
| Pengaju | Claude, menurut pilihan PO atas OQ-163 |
| Kelas | Major. Mengubah potongan pasar dan quest harian, serta menambah lingkup rilis pertama. |
| Requested Change | Terapkan teks di bawah pada Bab 02, Bab 12 dan Bab 18. |
| Reason | TASK-070 gagal di 40 dari 40 pasar. Upah `work` menambah uang jauh lebih cepat daripada yang keluar, dan pasar tidak membutuhkan cukup barang. |
| Affected Systems | Potongan pasar, pembukaan pekan, quest harian, Toko, profil dan penjualan semua profesi. |
| Affected Documents | OS-GDD-001 sampai OS-GDD-003, Bab 02, 12 dan 18, OS-SRS-001 (FR-017, FR-020, FR-068, FR-103, FR-104 dan satu FR baru), OS-RTM-001, OS-SRS-002, OS-MVP-001, `docs/09-ux/`. |
| Affected Requirements | GAME-059, GAME-063, GAME-064, GAME-444, GAME-445. Aturan baru: GAME-706 sampai GAME-715. |
| Database Impact | Jenis ledger baru untuk bekal, koleksi dan hiasan (OS-DB-001 §4.2). Koleksi memerlukan tingkat per pemain dan benda. Titipan memerlukan satu catatan per pemain dan hari dengan profesi yang diminta, unit yang diserahkan dan klaimnya. Rancangan rinci mengikuti setelah CR disetujui. |
| Economy Impact | Lihat Hasil penyaringan. Uji penuh terakhir ada di [TASK-074](../ai/tasks/TASK-074-uji-tahap-diminta.md). |
| Security Impact | Satu titipan per akun per hari, sekali bayar. Akun tambahan dapat memakai titipan untuk membeli barang akun utama, tetapi titipan tidak memberi uang. |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Belum ada rilis. Harga, jatah dan pergantian set perlu terlihat di Toko. |
| Decision | Proposed. PO memilih arahnya pada 2027-01-01 09:25 UTC+9 lewat kartu: "Titipan harian dan upah menyesuaikan". Teks di bawah belum disetujui. |
| Decision Date | — |
| Related ADR | ADR-010, ADR-011 |
| Implemented In | — |

TASK-072 meluluskan 10 dari 40 pasar. Setelah itu jumlah barang pada GAME-706 diubah. TASK-073 menguji perubahan itu. Setelahnya tahap yang diminta dan potongan dua langkah ditambahkan. [TASK-074](../ai/tasks/TASK-074-uji-tahap-diminta.md) menguji rancangan itu dan memenuhi syarat OQ-164.

Pada 2027-01-01 10:35 PO menolak upah yang turun bersama potongan pasar yang naik (GAME-063 dan GAME-066) dan meminta cara lain. Bagian itu akan diganti. Pada 10:51 PO memilih upah penuh, potongan tetap 5% dan barang berguna untuk dibeli. Hasil penyaringannya ada di [fase7-tetap](../../drafts/simulasi-ekonomi/fase7-tetap/README.md) dan belum lulus. Pada 11:05 PO memilih EXP dan benda koleksi sebagai hadiah titipan dan barang harian (OQ-165).

## Perubahan teks

Draf kedua, mengikuti pilihan PO 10:51 dan 11:05. Nilai parameter tetap kandidat Phase 7. Upah tidak berubah menurut keadaan ekonomi.

### Potongan dan belanja, Bab 02

| Aturan | Usulan |
|---|---|
| GAME-063, ganti | "`BIAYA_PASAR` berupa persentase tetap dari harga setiap transaksi selesai, dibulatkan ke atas. Persentasenya sama setiap pekan." (OQ-160) |
| GAME-064, ganti | "Persentase potongan ditampilkan sebelum persetujuan. Pengulangan transaksi yang selesai mempertahankan potongan asal." Perbandingan uang dengan acuan tidak diperlukan lagi, sehingga `ACUAN_UANG`, `AMBANG_BIAYA` dan OQ-161 gugur. |
| GAME-059, tambahan | Bekal belajar GAME-711, benda koleksi GAME-713 dan hiasan GAME-715 sebagai uang keluar |

GAME-065 dan GAME-066 dari draf pertama tidak dipakai. Nomornya tidak dipakai ulang.

### Titipan Onee-sama, Bab 18

| Aturan | Usulan |
|---|---|
| GAME-706, baru | "Setelah quest pemula selesai, Onee-sama menitipkan satu permintaan per hari. Titipan meminta barang graf buatan pemain lain dari satu profesi selain profesi aktif pemain: satu alat atau struktur, atau dua bahan sejenis dan setahap. Onee-sama juga menyebut tahap barang yang diminta hari itu. Profesi yang diminta bergilir, sehingga keempat profesi lain muncul sekali sebelum berulang." |
| GAME-707, baru | "Pemain boleh menyerahkan jenis apa pun dari profesi dan tahap yang diminta. Bila pemain lain tidak menawarkan satu jenis barang pada tahap itu dalam jumlah cukup, tahap lain diterima. Kekurangan uang tidak membuka tahap lain. Barang Toko, barang terikat, buatan sendiri dan alat yang sudah terpakai ditolak. Sisa paket boleh disimpan untuk titipan berikutnya." |
| GAME-708, baru | "Bila pasar tidak memiliki penawaran dari profesi yang diminta, pemain dapat berganti ke profesi lain pada giliran itu tanpa biaya." |
| GAME-709, baru | "Saat diserahkan, barang keluar dari peredaran dan pemain menerima `EXP_TITIPAN` untuk pemain dan profesi aktif serta satu tingkat benda koleksi pilihannya dari set yang sedang berjalan. Semuanya terjadi bersama atau tidak sama sekali. Titipan tidak memberi uang." |
| GAME-710, baru | "Titipan berganti pukul 00.00 WIB. Titipan yang terlewat tidak menumpuk dan tidak memberi hukuman. Dua penyerahan bersamaan hanya berlaku satu." |
| GAME-444, tambahan | "Titipan memberi EXP pemain dan EXP profesi aktif." |
| GAME-445, tambahan (Bab 12) | "EXP praktik dengan alat buatan Blacksmith lebih besar daripada barang lain pada tahap yang sama." |

### Toko Onee-sama, Bab 18

| Aturan | Usulan |
|---|---|
| GAME-711, baru | "Pemain dapat membeli satu bekal belajar per hari seharga `HARGA_BEKAL`. Bekal langsung memberi `EXP_BEKAL` kepada profesi aktif. Pada level 50 rilis pertama, EXP-nya disimpan seperti kelebihan EXP lain." |
| GAME-712, baru | "Set koleksi berganti setiap bulan. Setiap benda memiliki tingkat yang naik satu setiap kali pemain memperolehnya, sampai `TINGKAT_KOLEKSI`. Benda dari set lama tetap dimiliki dan tetap tampil." |
| GAME-713, baru | "Pemain memilih sendiri benda yang dibeli seharga `HARGA_KOLEKSI`, paling banyak `JATAH_KOLEKSI` per hari. Tidak ada undian." |
| GAME-714, baru | "Benda koleksi terikat pada akun, tampil di profil dan hanya mengubah tampilan menurut GAME-061." |
| GAME-715, baru | "Toko menjual hiasan profil dalam beberapa tingkat harga, dari murah sampai sangat mahal, dengan pilihan yang berganti." |

Koleksi dipilih, tidak diundi, supaya tidak menjadi bentuk judi (OQ-003). Benda bertingkat membatasi jumlah gambar yang perlu dibuat.

Kandidat uji: potongan 5%, `EXP_TITIPAN` 100, `HARGA_BEKAL` 75, `EXP_BEKAL` 50, `HARGA_KOLEKSI` 25, `JATAH_KOLEKSI` 8, hiasan 100 sampai 6.400 RC. Quest harian memberi 200 EXP.

Hasil draf kedua ada di [fase7-tetap](../../drafts/simulasi-ekonomi/fase7-tetap/README.md): dari 80 pasar, 43 lulus menurut syarat lama, 51 gabungan dan 7 menurut OQ-164, bila 90% pemain berbelanja. Batasnya 72. PO mengganti ukuran kestabilan pada 11:09 (OQ-166), dan menurut ukuran itu 77 lulus. [TASK-077](../ai/tasks/TASK-077-uji-toko-onee-sama.md) mengujinya sebelum PO menilai teks ini.

Bagian berikut mencatat uji draf pertama.

## Hasil penyaringan

[Hitungan ringan](../../drafts/simulasi-ekonomi/fase7-saring/README.md) pada 20 pasar, 180 hari, benih yang tidak dipakai saat memilih.

| Rancangan | Lulus semua | Saldo hari 180/60 | Uang di 10% teratas | Uang milik Blacksmith |
|---|---:|---:|---:|---:|
| Aturan sekarang | 0/20 | 2,74 | 30% | Sekitar 30% |
| Barang titipan diundi dari seluruh pasar (angka pada kartu PO) | 12/20 | 1,15 | 52% | 46% |
| Profesi bergilir, sisa paket disimpan | 5/20 | 1,47 | 41% | 32% |
| Sama, ongkos 5 RC, upah langsung 50% saat acuan tercapai | 7/20 | 1,29 | 44% | 31% |

Angka pada kartu terlalu baik. Undian dari seluruh pasar lebih sering mengambil alat Blacksmith yang mahal. Blacksmith memegang hampir separuh uang, sedangkan Jewelcraft 5% dan Alchemy 8%. Itu melanggar arah PO bahwa tidak ada profesi yang tidak berguna. Giliran profesi memperbaikinya, tetapi uang yang keluar berkurang, sehingga ongkos titipan ditambahkan.

## Setelah TASK-072

Uang hampir berhenti menumpuk (hari 180/60 menjadi 1,21), tetapi saldo Alchemy, Miner dan Jewelcraft jauh di bawah Blacksmith dan Builder. Penyebabnya satu unit alat setara satu kali produksi, sedangkan satu unit bahan hanya setengah atau sepertiganya. Dengan dua bahan, saldo per akun tiap profesi menjadi 0,91 sampai 1,20 kali rata-rata pada [hitungan ringan](../../drafts/simulasi-ekonomi/fase7-nilai/README.md). Bila hanya sepertiga hari hadir diisi titipan, uang masih berubah terlalu cepat.

## Setelah TASK-073

[TASK-073](../../drafts/simulasi-ekonomi/titipan-senilai/HASIL.md) meratakan uang antarprofesi (0,94 sampai 1,15 kali rata-rata). Calon itu lulus 35 dari 80 pasar menurut syarat lama dan 73 menurut syarat yang diusulkan setelah hasil terlihat. Bila pemain selalu membeli barang termurah, hanya 20 yang lulus. [Hitungan ringan](../../drafts/simulasi-ekonomi/fase7-murah/README.md) menunjukkan bahwa menyebut tahap yang diminta menghilangkan kelemahan itu. PO memilih syarat yang diusulkan sebagai cara menilai (OQ-164).

## Setelah TASK-074

[TASK-074](../../drafts/simulasi-ekonomi/titipan-tahap/HASIL.md) menguji seluruh teks di atas kecuali tambahan GAME-445. Batas lulus 72 dari 80 pasar.

| Pemain memilih barang | Syarat lama | Gabungan saja | Usulan penuh, pilihan PO (OQ-164) |
|---|---:|---:|---:|
| Acak | 36 | 56 | 75 |
| Termurah | 32 | 55 | 77 |

Rancangan ini tidak lulus menurut syarat lama. Saldo per akun tiap profesi sedikitnya 0,84 kali rata-rata pada kedua baris.

Bila pemain memilih praktik demi keuntungan sendiri, saldo Blacksmith hanya 0,63 sampai 0,74 kali rata-rata, di bawah batas 0,75. Tambahan GAME-445 menaikkannya menjadi 1,12 pada [hitungan ringan](../../drafts/simulasi-ekonomi/fase7-praktik/README.md). [TASK-075](../ai/tasks/TASK-075-uji-praktik-alat.md) memeriksanya dengan benih baru.

## Risiko

- Rancangan bergantung pada belanja pemain. Bila hanya 80% yang berbelanja dan minat turun separuh setelah level 50, 70 dari 80 pasar lulus menurut OQ-166, di bawah batas 72. Kebiasaan pemain nyata belum diketahui.
- Koleksi memerlukan gambar baru setiap bulan.
- Draf kedua dan tambahan GAME-445 belum diuji Codex.
- Akun utama yang dibantu akun tambahan menyimpan hampir dua kali saldo pembanding pada draf pertama. TASK-071 memeriksanya setelah disesuaikan.
- Titipan dan Toko menambah fitur pada lingkup yang dibekukan di Gate 3, termasuk tampilannya di Discord dan situs.
