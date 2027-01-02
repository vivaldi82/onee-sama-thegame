| Field | Nilai |
|---|---|
| Document ID | OS-ECO-002 |
| Title | Faucet & Sink Model |
| Version | 0.9.1 |
| Status | Review |
| Owner | Vivaldi (Game Designer) |
| Created | 2026-12-31 |
| Last Updated | 2027-01-02 |
| Approved By | — |
| Related ADR | ADR-010 |
| Related CR | CR-005, CR-011, CR-012, CR-017, CR-021, CR-022, CR-023, CR-024 |
| Supersedes | — |

# Faucet & Sink Model

> Angka yang berlaku ada di §4.1 sampai §4.3, serta batas `work` dan modal awal di §2. Baris `work` biasa di §2, tabel potongan 15% dan 20% di §3, dan seluruh §4 adalah hitungan awal yang disimpan sebagai riwayat. TASK-070 membantah asumsi 36% yang dipakainya: dalam simulasi 180 hari, 76% energi dipakai untuk `work`.

Hitungan uang masuk dan keluar pada rilis pertama, dalam Rosa Coins. Inventaris aturannya ada di [OS-GDD-003](../02-gdd/OS-GDD-003_Source-Sink-Inventory.md). Nilai kandidat berasal dari [OS-ECO-001](OS-ECO-001_Economy-Design-Document.md).

## 1. Profil pemain

| Profil | Pola | Energi terpakai per minggu |
|---|---|---:|
| Kasual | Satu sesi per hari, dua aksi berenergi | 14 |
| Reguler | Tiga sesi per hari, hadir 88% | 21 |
| Intensif | Seluruh jatah | 24 |

Jatah mingguan membuat pemain intensif hanya 14% lebih banyak bekerja daripada pemain reguler. Ini penahan utama terhadap jurang kekayaan dari waktu bermain. Pola kasual ialah asumsi.

## 2. Uang masuk

Batas tertinggi mengandaikan seluruh energi dipakai untuk `work`. Perilaku biasa memakai 36% energi untuk `work`, dihitung dari simulasi (11,4 satuan per pemain per minggu dengan upah rata-rata 1,5 pada 21 energi).

| Sumber | Kasual | Reguler | Intensif |
|---|---:|---:|---:|
| `work` biasa, Beginner (10) | 50 | 76 | 86 |
| `work` biasa, Intermediate (15) | 76 | 113 | 130 |
| `work` biasa, Intermediate (20) | 101 | 151 | 173 |
| `work` maksimal, Intermediate (15) | 210 | 315 | 360 |
| `work` maksimal, Intermediate (20) | 280 | 420 | 480 |

Angka di atas per minggu. Per hari, batas tertinggi seorang pemain ialah 480 ÷ 7 = 69 pada upah 20, atau 51 pada upah 15. Pada hari Sabtu atau Minggu satu pemain dapat menghabiskan seluruh sisa jatahnya, sehingga batas satu hari saja mencapai 24 energi.

| Sumber lain | Jumlah | Batas |
|---|---:|---|
| Quest pemula | 200 | Sekali per akun |
| Hadiah tujuh hari | 140 | Sekali per akun |
| Permintaan Onee-sama | 500 untuk semua pemain | Per minggu |

## 3. Uang keluar (riwayat)

Simulasi mencatat 9,4 sampai 12,4 pembelian per pemain per minggu dengan harga rata-rata 44, atau belanja 414 sampai 546 pada 21 energi. Belanja profil lain diperkirakan sebanding dengan energinya.

| Tujuan | Kasual | Reguler | Intensif | Sifat |
|---|---:|---:|---:|---|
| Potongan pasar 15% | 41–55 | 62–82 | 71–94 | Wajib saat menjual |
| Potongan pasar 20% | 55–73 | 83–109 | 95–125 | Wajib saat menjual |
| Potongan 10 per transaksi, paket isi 5 | 13–17 | 19–25 | 22–28 | Wajib, tetapi dapat dihindari |
| Kosmetik, Toko dan pindah profesi | 0–30 | 0–30 | 0–30 | Pilihan. Asumsi |

## 4. Perbandingan uang keluar dan masuk (riwayat)

Perilaku biasa, saat potongan berjalan. Kosmetik, Toko dan pindah profesi belum dihitung.

Karena belanja diperkirakan sebanding dengan energi, perbandingannya sama untuk ketiga profil.

| Skenario | Uang keluar dibanding masuk |
|---|---:|
| Beginner, potongan 15% | 82–108% |
| Intermediate upah 15, potongan 15% | 55–72% |
| Intermediate upah 15, potongan 20% | 73–96% |
| Intermediate upah 20, potongan 15% | 41–54% |
| Intermediate upah 20, paket isi 5 dengan potongan tetap | 12–16% |

Pada upah 20, uang yang masuk jauh melebihi yang keluar setelah kebanyakan pemain lulus ujian. Playbook menetapkan NO-GO bila keadaan ini dibiarkan. Upah 15 dengan potongan 20% hampir seimbang, dan pembelian pilihan menutup sisanya. TASK-070 menguji apakah potongan itu masih menyisakan untung bagi setiap profesi.

Tidak ada sumber uang tanpa penyerap: uang dari semua sumber dapat dibelanjakan di pasar, dan pasar memotongnya. Seorang pemain yang hanya `work` dan tidak pernah menjual tetap menumpuk uang. Lihat ECO-101.

## 4.1 Arus menurut draf kedua CR-021

Rata-rata per pemain per pekan, dalam RC, dihitung Claude dari 10 pasar berisi 100 pemain selama 180 hari dengan calon TASK-077 (pembeli acak, lima benih, dua minat praktik). Pembeli termurah memberi angka yang hampir sama.

| Masuk | RC | Keluar | RC |
|---|---:|---|---:|
| `work` | 138 | Bekal, koleksi dan hiasan | 111 |
| Quest pemula | 11 | Potongan pasar 5% | 27 |
| Permintaan Onee-sama | 10 | Barang umum Toko | 16 |
| Hadiah tujuh hari | 8 | Biaya pindah | 1 |

Semua angka per pekan. Per hari, uang masuk sekitar 24 RC dan uang keluar sekitar 22 RC per pemain. Sisanya menjadi saldo pemain. Titipan memindahkan sekitar 220 RC per pemain per pekan ke pemain lain dan hanya potongannya yang keluar. Penyerap terbesar bersifat sukarela, sehingga minat belanja menentukan keseimbangan.

## 4.2 Perbandingan per profil

RC per pemain per pekan pada calon TASK-077, rata-rata 180 hari ([cara hitung](../../drafts/simulasi-ekonomi/profil-uang/README.md)). Tabel ini menggantikan §4.

| Profil | Masuk | Keluar | Keluar ÷ masuk | Tanpa modal pemain baru |
|---|---:|---:|---:|---:|
| Kasual | 119,8 | 102,5 | 86% | 101% |
| Reguler | 189,3 | 174,9 | 92% | 103% |
| Intensif | 218,8 | 213,2 | 97% | 106% |

Bila hanya 70% pemain berbelanja dan minatnya separuh setelah level 50, angkanya menjadi 84%, 91% dan 97%, atau 97%, 101% dan 105% tanpa modal pemain baru.

**Uang masuk melebihi uang keluar pada ketiga profil bila modal pemain baru dihitung.** Playbook Phase 7 §P meminta mitigasi untuk keadaan ini. Selisihnya mengisi saldo yang mulai dari nol. Saldo rata-rata hari 180 hanya 1,03 sampai 1,05 kali hari 60 pada keempat skenario wajib TASK-077, dan 1,14 kali pada skenario belanja terlemah. Penahannya ialah Toko Onee-sama, yang bersifat sukarela. Karena itu OS-ECO-004 memantau perbandingan ini dan OS-ECO-001 §5 mengatur penyesuaiannya. Batas yang diterima PO ada di OQ-162. Kecukupannya dinilai PO di Gate 5.

Dengan EXP quest harian 400 (TASK-084) rasionya tetap 86%, 92% dan 97%, atau 102%, 103% dan 106% tanpa modal pemain baru. Pada keadaan belanja terlemah menjadi 84%, 91% dan 96%, atau 98%, 101% dan 104%.

## 4.3 Sebaran uang

Saldo per pemain aktif dalam RC, rentang empat skenario wajib dengan EXP quest harian 400 ([cara hitung](../../drafts/simulasi-ekonomi/quest-utama/README.md)).

| Hari | Median | Persentil 90 | Uang di 10% pemain teratas |
|---:|---:|---:|---:|
| 30 | 219–231 | 391–394 | 21–22% |
| 90 | 221–231 | 385–389 | 22% |
| 180 | 240–249 | 403–410 | 21–22% |

Jarak pemain teratas dengan pemain biasa tidak melebar dalam simulasi. Batas PO ialah 30% (OQ-162).

## 5. Sumber tersembunyi

TASK-071 tidak menemukan jalur yang menghasilkan uang tanpa batas. Kolom Hasil mengikuti tinjauan Claude.

| ID | Jalur | Akibat | Penahan yang diusulkan | Hasil |
|---|---|---|---|---|
| ECO-101 | Akun tambahan hanya `work`, lalu membeli barang mahal milik akun utama | Sampai 360 per minggu per akun pada upah 15 | Upah kecil, potongan persentase ikut memotong pembelian mahal, temuan akun ganda menurut Bab 22 | Terbuka. Ditangani deteksi CR-022 |
| ECO-102 | Akun baru mengambil modal awal lalu memindahkannya | 340 per akun, sekali | Modal kecil dan cair bertahap | Terbuka, sekali per akun. Ditangani deteksi CR-022 |
| ECO-103 | Paket besar untuk memperkecil potongan tetap | Penyerap utama hampir hilang | Potongan persentase | Gugur. Hemat paling banyak 1 RC per penggabungan dua transaksi |
| ECO-104 | Satu pembelian mahal menaikkan acuan hadiah permintaan Onee-sama | Hadiah minimum ikut naik | Nilai tengah 20 penjualan. Jumlah penjual dan pembeli ditampilkan kepada Owner | Ditutup CR-023 |
| ECO-105 | Akun tambahan menaikkan jumlah pemain aktif agar pekan bebas potongan | Potongan hilang satu pekan untuk semua | Gugur, karena potongan tetap setiap pekan (CR-021) | Gugur |
| ECO-106 | Menunda penyelesaian penjualan sampai pekan bebas | Potongan berkurang | Gugur, karena potongan tetap setiap pekan (CR-021) | Gugur |
| ECO-107 | Barang Toko atau barang cerita dijual kembali di atas harga beli | Untung tanpa kerja | `HARGA_SISTEM` di atas harga wajar dan jatah harian | Diterima. Tidak menghasilkan uang baru. PO mengizinkan jual ulang dengan label (2027-01-01 09:33) |
| ECO-108 | Kit, bengkel dan perawatan digabung sehingga bahan bertambah tanpa biaya | Barang membanjir | Kit memberi bahan terikat, tambahan bengkel dihitung per 16 unit | Tertutup |
| ECO-109 | Alat hampir habis diserahkan untuk permintaan Onee-sama | Hadiah penuh untuk sisa alat | Hanya alat yang belum terpakai | Ditutup CR-023 |
| ECO-110 | Satu pekerjaan dihitung pada dua permintaan Onee-sama | Dua hadiah untuk satu energi | Satu pekerjaan untuk satu permintaan | Ditutup CR-023 |
| ECO-111 | Menahan stok agar titipan lebih murah diterima | Hemat sekitar 30 RC per hari, tanpa uang baru | Tidak ada, karena pencegahannya menahan pemain jujur | Diterima |

## 6. Change log

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.9.1 | 2027-01-02 | Tinjauan Gate 5. Hitungan lama ditandai sebagai riwayat dan arus harian serta rasio dengan EXP quest harian 400 ditambahkan |
| 0.9 | 2027-01-01 | Sebaran uang pada hari 30, 90 dan 180. Siap ditinjau untuk Gate 5 |
| 0.7 | 2027-01-01 | CR-023 dan OQ-162 diputuskan PO |
| 0.6 | 2027-01-01 | Perbandingan per profil (§4.2) dan hasil TASK-071 |
| 0.5.1 | 2027-01-01 | CR-021 disetujui PO |
| 0.5 | 2027-01-01 | Arus menurut draf kedua CR-021. ECO-105 dan ECO-106 gugur pada potongan tetap |
| 0.4 | 2027-01-01 | Asumsi pemakaian energi dibantah TASK-070 |
| 0.3 | 2026-12-31 | Draf awal, tiga profil dan delapan sumber tersembunyi |
