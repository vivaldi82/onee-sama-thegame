# CR-021 · Titipan harian dan upah yang menyesuaikan

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-021 |
| Tanggal Diajukan | 2027-01-01 |
| Pengaju | Claude, menurut pilihan PO atas OQ-163 |
| Kelas | Major. Mengubah upah, potongan pasar dan quest harian, serta menambah lingkup rilis pertama. |
| Requested Change | Terapkan teks di bawah pada Bab 02, Bab 12 dan Bab 18. |
| Reason | TASK-070 gagal di 40 dari 40 pasar. Upah `work` menambah uang jauh lebih cepat daripada yang keluar, dan pasar tidak membutuhkan cukup barang. |
| Affected Systems | Upah `work`, potongan pasar, pembukaan pekan, quest harian dan penjualan semua profesi. |
| Affected Documents | OS-GDD-001 sampai OS-GDD-003, Bab 02, 12 dan 18, OS-SRS-001 (FR-017, FR-020, FR-068, FR-103, FR-104 dan satu FR baru), OS-RTM-001, OS-SRS-002, OS-MVP-001, `docs/09-ux/`. |
| Affected Requirements | GAME-056, GAME-057, GAME-059, GAME-063, GAME-064, GAME-444, GAME-445. Aturan baru: GAME-065, GAME-066, GAME-706 sampai GAME-710. |
| Database Impact | Tabel `week` menyimpan jumlah pemain aktif dan tingkat upah. Satu jenis ledger baru untuk ongkos titipan (OS-DB-001 §4.2). Titipan memerlukan satu catatan per pemain dan hari dengan profesi yang diminta, unit yang diserahkan dan klaimnya. Rancangan rinci mengikuti setelah CR disetujui. |
| Economy Impact | Lihat Hasil penyaringan. Uji penuh terakhir ada di [TASK-074](../ai/tasks/TASK-074-uji-tahap-diminta.md). |
| Security Impact | Satu titipan per akun per hari, sekali bayar. Akun tambahan dapat memakai titipan untuk membeli barang akun utama, tetapi titipan tidak memberi uang. Jumlah pemain aktif dapat digelembungkan akun tambahan (ECO-105, TASK-071). |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Belum ada rilis. Tingkat upah pekan berjalan perlu terlihat sebelum `work`. |
| Decision | Proposed. PO memilih arahnya pada 2027-01-01 09:25 UTC+9 lewat kartu: "Titipan harian dan upah menyesuaikan". Teks di bawah belum disetujui. |
| Decision Date | — |
| Related ADR | ADR-010, ADR-011 |
| Implemented In | — |

TASK-072 meluluskan 10 dari 40 pasar. Setelah itu jumlah barang pada GAME-706 diubah. TASK-073 menguji perubahan itu. Setelahnya tahap yang diminta dan potongan dua langkah ditambahkan. [TASK-074](../ai/tasks/TASK-074-uji-tahap-diminta.md) menguji rancangan itu dan memenuhi syarat OQ-164.

Pada 2027-01-01 10:35 PO menolak upah yang turun bersama potongan pasar yang naik (GAME-063 dan GAME-066) dan meminta cara lain. Bagian itu akan diganti. Pada 10:51 PO memilih upah penuh, potongan tetap 5% dan barang berguna untuk dibeli. Hasil penyaringannya ada di [fase7-tetap](../../drafts/simulasi-ekonomi/fase7-tetap/README.md) dan belum lulus. Teks CR ditulis ulang setelah PO memilih barangnya (OQ-165).

## Perubahan teks

Nilai parameter tetap kandidat Phase 7 dan dicatat di OS-ECO-001.

### Upah dan potongan, Bab 02

| Aturan | Usulan |
|---|---|
| GAME-056, tambahan | "Upah dikalikan tingkat upah pekan berjalan menurut GAME-066, dibulatkan ke bawah." |
| GAME-063, ganti `ACUAN_UANG` tetap | "`ACUAN_UANG` ialah nilai per pemain aktif dikali jumlah pemain aktif menurut GAME-065 saat pekan dibuka." (OQ-161) |
| GAME-063, ganti potongan tetap | "`BIAYA_PASAR` berupa persentase harga seluruh transaksi, dibulatkan ke atas. Persentasenya naik dalam dua langkah menurut uang dibanding `ACUAN_UANG` saat pekan dibuka." (OQ-160) |
| GAME-065, baru | "Pemain aktif ialah akun yang sudah menyelesaikan quest pemula dan memakai energi pada sedikitnya satu dari tujuh hari sebelum pekan dibuka." |
| GAME-066, baru | "Saat pekan dibuka, bandingkan uang menurut GAME-064 dengan `ACUAN_UANG`. Tingkat upah 100% bila uang di bawah ambang pertama pada `TANGGA_UPAH`, lalu turun menurut ambang yang tercapai. Tingkat terendah 50%. Tingkat itu berlaku sama bagi semua profesi dan tingkat keahlian sampai pekan berikutnya, dan ditampilkan sebelum `work`. EXP tidak berubah." |

Karena persentasenya sama, Intermediate tetap menerima upah lebih besar daripada Beginner (GAME-057).

### Titipan Onee-sama, Bab 18

| Aturan | Usulan |
|---|---|
| GAME-706, baru | "Setelah quest pemula selesai, Onee-sama menitipkan satu permintaan per hari. Titipan meminta barang graf buatan pemain lain dari satu profesi selain profesi aktif pemain: satu alat atau struktur, atau dua bahan sejenis dan setahap. Onee-sama juga menyebut tahap barang yang diminta hari itu. Profesi yang diminta bergilir, sehingga keempat profesi lain muncul sekali sebelum berulang." |
| GAME-707, baru | "Pemain boleh menyerahkan jenis apa pun dari profesi dan tahap yang diminta. Bila pemain lain tidak menawarkan satu jenis barang pada tahap itu dalam jumlah cukup, tahap lain diterima. Kekurangan uang tidak membuka tahap lain. Barang Toko, barang terikat, buatan sendiri dan alat yang sudah terpakai ditolak. Sisa paket boleh disimpan untuk titipan berikutnya." |
| GAME-708, baru | "Bila pasar tidak memiliki penawaran dari profesi yang diminta, pemain dapat berganti ke profesi lain pada giliran itu tanpa biaya." |
| GAME-709, baru | "Saat diserahkan, barang keluar dari peredaran, pemain membayar `ONGKOS_TITIPAN` yang keluar dari ekonomi, dan menerima `EXP_TITIPAN` untuk pemain dan profesi aktif. Ketiganya terjadi bersama atau tidak sama sekali. Titipan tidak memberi uang." |
| GAME-710, baru | "Titipan berganti pukul 00.00 WIB. Titipan yang terlewat tidak menumpuk dan tidak memberi hukuman. Dua penyerahan bersamaan hanya berlaku satu." |
| GAME-059, tambahan | "ongkos titipan GAME-709" sebagai uang keluar |
| GAME-445, tambahan (Bab 12) | "EXP praktik dengan alat buatan Blacksmith lebih besar daripada barang lain pada tahap yang sama." |
| GAME-444, tambahan | "Titipan memberi EXP pemain dan EXP profesi aktif." |

`EXP_TITIPAN` diambil dari EXP quest harian, sehingga jumlah EXP per hari tidak naik. Kandidatnya 200 untuk pekerjaan harian dan 100 untuk titipan.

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

- Uang tetap stabil hanya bila pemain mencoba titipan pada sedikitnya 60% hari hadir. Pada 50% dan 55%, rancangan gagal. Kebiasaan pemain nyata belum diketahui.
- Titipan hanya memberi EXP. Bila minat pemain turun separuh setelah level 50, rancangan lama ini lulus 11, 36 dan 7 dari 80 pasar (lama, gabungan, penuh) pada [hitungan ringan](../../drafts/simulasi-ekonomi/fase7-tetap/README.md). TASK-074 menganggap minat itu tetap.
- Tambahan GAME-445 belum diuji Codex.
- Akun utama yang dibantu akun tambahan menyimpan hampir dua kali saldo pembanding. TASK-071 memeriksanya.
- Titipan menambah fitur pada lingkup yang dibekukan di Gate 3, termasuk tampilannya di Discord dan situs.
- Pemain baru ikut menerima upah rendah saat pemain lama memiliki banyak uang. Quest pemula dan hadiah tujuh hari tidak ikut turun.
