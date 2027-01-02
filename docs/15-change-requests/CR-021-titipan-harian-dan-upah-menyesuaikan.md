# CR-021 · Titipan harian, upah tetap dan Toko Onee-sama

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-021 |
| Tanggal Diajukan | 2027-01-01 |
| Pengaju | Claude, menurut pilihan PO atas OQ-163 |
| Kelas | Major. Mengubah potongan pasar dan quest harian, serta menambah lingkup rilis pertama. |
| Requested Change | Terapkan teks di bawah pada Bab 02, Bab 12 dan Bab 18, serta rujukannya di Bab 14. |
| Reason | TASK-070 gagal di 40 dari 40 pasar. Upah `work` menambah uang jauh lebih cepat daripada yang keluar, dan pasar tidak membutuhkan cukup barang. |
| Affected Systems | Potongan pasar, pembukaan pekan, quest harian, Toko, profil dan penjualan semua profesi. |
| Affected Documents | OS-GDD-001 sampai OS-GDD-003, Bab 02, 12 dan 18, OS-SRS-001 (FR-017, FR-020, FR-068, FR-103, FR-104 dan FR baru), OS-RTM-001, OS-SRS-002, OS-MVP-001, `docs/09-ux/`. |
| Affected Requirements | GAME-059, GAME-063, GAME-064, GAME-444, GAME-445. Aturan baru: GAME-706 sampai GAME-715. |
| Database Impact | Jenis ledger baru untuk bekal, koleksi dan hiasan (OS-DB-001 §4.2). Koleksi memerlukan tingkat per pemain dan benda. Titipan memerlukan satu catatan per pemain dan hari dengan profesi yang diminta, unit yang diserahkan dan klaimnya. Rancangan rincinya mengikuti di Phase 6. |
| Economy Impact | Lihat Hasil uji penuh. Uji terakhir ialah [TASK-077](../ai/tasks/TASK-077-uji-toko-onee-sama.md). |
| Security Impact | Satu titipan per akun per hari, sekali bayar. Akun tambahan dapat memakai titipan untuk membeli barang akun utama, tetapi titipan tidak memberi uang. |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Belum ada rilis. Harga, jatah dan pergantian set perlu terlihat di Toko. |
| Decision | Approved |
| Decision Date | 2027-01-01 |
| Decision Rationale | PO menyetujui pilihan "Setujui dan masukkan ke main" pada 14:26 UTC+9: "Ok Saya setuju A". PO juga meminta pendeteksian akun ganda didahulukan daripada simulasi pencegahan. |
| Related ADR | ADR-010, ADR-011 |
| Implemented In | Dokumen pada 2027-01-01: OS-GDD-001 1.10 (Bab 02, 12, 14 dan 18), OS-GDD-002 1.9, OS-GDD-003 1.4, SRS dan RTM 1.7, OS-SRS-002 1.5, OS-MVP-001 1.3. Rujukan potongan pada GAME-522, GAME-524 dan GAME-550 ikut disesuaikan tanpa aturan baru. Menyusul di pekerjaannya masing-masing: OS-DB-001, OS-ARC-001 §8 dan ADR-010 (tarif pekan tidak dihitung lagi), serta `docs/09-ux/`. Belum ada implementasi. |

PO menolak draf pertama pada 2027-01-01 10:35 karena upah dapat turun sementara potongan pasar naik. Draf kedua ini mengikuti pilihan PO sesudahnya: upah penuh, potongan tetap 5% dan belanja berguna (10:51, OQ-163), lalu EXP dan benda koleksi (11:05, OQ-165).

## Yang dirasakan pemain

- **Upah.** `work` selalu dibayar penuh, 10 RC per energi untuk Beginner dan 15 untuk Intermediate. Keadaan ekonomi tidak mengubahnya.
- **Potongan pasar.** Penjual membayar 5% dari setiap penjualan. Barang 60 RC dipotong 3 RC. Besarnya sama setiap pekan. Pekan bebas potongan pada aturan sekarang hilang.
- **Titipan.** Sekali sehari Onee-sama meminta barang buatan pemain lain. Dalam simulasi, harganya biasanya sekitar 60 RC, atau empat kali `work` seorang Intermediate (80% titipan antara 30 dan 96 RC). Uangnya sampai ke pemain yang membuat barang itu setelah potongan. Pemberi titipan mendapat EXP dan benda koleksi, tanpa uang. Titipan boleh dilewati tanpa hukuman.
- **Toko Onee-sama.** Bekal belajar untuk EXP, benda koleksi bulanan yang dipilih sendiri, dan hiasan profil. Semuanya pilihan. Koleksi dan hiasan hanya mengubah tampilan.

Angka 60 RC dihitung Claude dari 20 pasar berisi 100 pemain pada calon TASK-077, hari 90 dan seterusnya.

## Perubahan teks

Draf kedua, mengikuti pilihan PO 10:51 dan 11:05. Nilai parameter tetap kandidat Phase 7 setelah CR disetujui. Upah tidak berubah menurut keadaan ekonomi.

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

## Hasil uji penuh

[TASK-077](../../drafts/simulasi-ekonomi/toko-onee-sama/HASIL.md) (Codex) menguji teks ini pada 80 pasar per skenario. Batasnya 72. Claude mengulangnya dengan hasil identik. Ukuran OQ-166 menentukan kelulusan. PO memilihnya sebelum uji ini, tetapi Claude mengusulkannya setelah hasil hitungan ringan terlihat.

| Cara pemain bertindak | Lama | Gabungan | OQ-164 | OQ-166 (menentukan) |
|---|---:|---:|---:|---:|
| Memilih barang acak | 37 | 47 | 14 | **75** |
| Memilih barang termurah | 41 | 56 | 12 | **79** |
| Praktik demi keuntungan sendiri | 43 | 52 | 14 | **78** |
| Praktik itu dan barang termurah | 49 | 59 | 13 | **79** |
| 80% berbelanja, minat turun separuh setelah level 50 | 19 | 29 | 6 | 59, tidak lulus |
| 70% berbelanja, minat turun separuh setelah level 50 | 13 | 21 | 2 | 51, tidak lulus |

Draf ini tidak lulus menurut ketiga cara lama. Saldo terendah per akun profesi 0,88 kali rata-rata (batas 0,75), sedikitnya 96% produksi Builder laku secara rata-rata, dan 10% akun terkaya memegang sekitar 21% uang.

Pada [benih lain](../ai/tasks/TASK-077-uji-toko-onee-sama.md), rancangan tetap lulus bila hanya peserta belanja yang turun ke 80% atau hanya minat yang turun separuh.

**Koreksi 2027-01-02 (TASK-084).** Bagian kedua tidak berlaku umum. Dengan EXP quest harian 400, minat yang turun separuh meluluskan 211 dari 240 pasar, di bawah batas setara 216. Lihat OS-ECO-003 §5.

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

[TASK-074](../../drafts/simulasi-ekonomi/titipan-tahap/HASIL.md) menguji draf pertama tanpa tambahan GAME-445. Batas lulus 72 dari 80 pasar.

| Pemain memilih barang | Syarat lama | Gabungan saja | Usulan penuh, pilihan PO (OQ-164) |
|---|---:|---:|---:|
| Acak | 36 | 56 | 75 |
| Termurah | 32 | 55 | 77 |

Rancangan ini tidak lulus menurut syarat lama. Saldo per akun tiap profesi sedikitnya 0,84 kali rata-rata pada kedua baris.

Bila pemain memilih praktik demi keuntungan sendiri, saldo Blacksmith hanya 0,63 sampai 0,74 kali rata-rata, di bawah batas 0,75. Tambahan GAME-445 menaikkannya menjadi 1,12 pada [hitungan ringan](../../drafts/simulasi-ekonomi/fase7-praktik/README.md). TASK-077 memastikannya pada draf kedua.

## Risiko

- Rancangan bergantung pada belanja pemain. Bila hanya 80% yang berbelanja dan minat turun separuh setelah level 50, uang kembali menumpuk. Kebiasaan pemain nyata belum diketahui.
- Pemain dalam model berhenti berbelanja saat uangnya tinggal 300 RC. Batas itu asumsi dan ikut menentukan hasil.
- Koleksi memerlukan gambar baru setiap bulan. Model menganggap selalu ada benda yang dapat dinaikkan tingkatnya.
- Akun utama yang dibantu akun tambahan menyimpan sekitar 1,5 kali saldo pembanding (416 dan 269 RC). [TASK-071](../ai/tasks/TASK-071-celah-uang-dan-harga-acuan.md) memeriksa celah lain setelah [TASK-078](../ai/tasks/TASK-078-uji-deteksi-akun-ganda.md) menguji pendeteksiannya. Temuannya dapat mengubah angka atau menambah aturan lewat CR berikutnya.
- Titipan dan Toko menambah fitur pada lingkup yang dibekukan di Gate 3, termasuk tampilannya di Discord dan situs.
