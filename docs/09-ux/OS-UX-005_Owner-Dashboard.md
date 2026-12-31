| Field | Nilai |
|---|---|
| Document ID | OS-UX-005 |
| Title | Onee-sama Owner Dashboard |
| Version | 0.1 |
| Status | Draft |
| Owner | Vivaldi |
| Created | 2026-12-31 |
| Last Updated | 2026-12-31 |
| Approved By | — |
| Related ADR | ADR-016 (usulan) |
| Related CR | CR-016 (usulan) |
| Supersedes | — |

# Dashboard Owner

Rancangan layar Ringkasan pada aplikasi Owner. Dokumen ini eksplorasi Phase 10 dan belum boleh menjadi dasar kode. Batas angka menunggu Phase 7, sumber data menunggu Phase 6 dan hak akses menunggu Phase 9. CR-016 dan rancangan data ada di cabang `claude/phase5-arsitektur`.

Arahan PO (17:34): "Ok saya setuju menu di kiri, saya mau dashboard ini modern dan data driven sehingga saya tau signifikansi setiap angka dan impactnya terhadap ekonomi atau hal hal yang ada di game,".

Sketsa interaktif: [Sketsa dashboard Owner](https://claude.ai/artifact/SncLAKVSLmVb6cxRMfBoxa). Sumbernya ada di [`drafts/dashboard-owner/`](../../drafts/dashboard-owner/ringkasan.dc.html). Semua angka dan batas pada sketsa adalah contoh.

## 1. Aturan layar

1. Setiap angka utama memuat nilai, perubahan, batas sehat, arti, dampak, hal yang bisa diperiksa dan cara menghitungnya. Pada tabel, arti ditulis sekali di atas tabel.
2. Urutan layar: masalah terbesar, masalah lain dan kasus yang menunggu, empat angka utama, rincian angka yang dipilih, profesi, harga pasar.
3. Kalimat dampak memakai "dapat". Hal yang berubah bersamaan diberi judul "Berubah pada waktu yang sama, belum tentu penyebabnya". Kata "karena" tidak dipakai untuk menjelaskan perubahan angka.
4. Keadaan ditulis dengan kata: Perlu diperiksa, Dalam batas, Batas belum ada, atau Belum cukup data.
5. Semua kalimat berasal dari Message Catalogue dan dipilih menurut aturan tetap. Layar tidak mengarang penjelasan baru.
6. Dashboard hanya membaca. Tidak ada tombol yang mengubah ekonomi.

| Keadaan | Yang tampil |
|---|---|
| Batas sudah ada | Garis batas sehat. Masalah diurutkan menurut jarak dari batas dibagi lebar batas |
| Batas belum ada | Naik atau turun tanpa penilaian. Perubahan diurutkan menurut persentase terbesar |
| Data masih sedikit | Nilai dan tulisan Belum cukup data, tanpa perubahan dan tanpa peringatan |
| Gagal memuat | Angka terakhir beserta waktunya |

Rancangan data menghitung ulang angka hari ini paling cepat setiap 60 detik (OS-ARC-001 §12). Waktu perhitungan selalu tampil.

## 2. Angka yang sudah tercakup FR-143

Periode adalah 7 hari permainan terakhir termasuk hari ini, dimulai pukul 00.00 WIB hari pertama. M adalah jumlah semua saldo.

| Angka | Rumus | Sumber | Batas sehat |
|---|---|---|---|
| Uang beredar | M = jumlah saldo bebas, saldo beku dan uang yang disisihkan, masing-masing sekali | Saldo dan sisihan, GAME-064 | Tidak dinilai sendiri. Lihat pertumbuhan pada §3 |
| Uang masuk per hari | Jumlah upah `work`, quest pemula, hadiah tujuh hari dan hadiah permintaan Onee-sama | Ledger, OS-GDD-003 | Menunggu Phase 7 |
| Uang keluar per hari | Jumlah biaya pasar dan permintaan, pindah profesi, kosmetik serta barang Toko | Ledger, OS-GDD-003 | Menunggu Phase 7 |
| Pemain aktif per profesi | Banyaknya akun berbeda yang bekerja sedikitnya sekali saat profesi itu aktif | Riwayat pekerjaan, OQ-117 dan OQ-122 | Menunggu Phase 7. OQ-019 hanya menetapkan 2 pemain per profesi per server |
| Pendapatan rata-rata | Uang yang diterima pemain aktif saat profesi itu aktif dibagi jumlah pemain aktifnya. Pengeluaran tidak dikurangkan | Ledger, OQ-117 dan OQ-122 | `TOLERANSI_PENDAPATAN` dan OQ-082, Phase 7 |
| Harga rata-rata | Jumlah harga sebelum potongan dibagi jumlah unit, menurut jenis, tahap, tingkat dan mutu | Pembelian penawaran pasar, OQ-123 | Menunggu Phase 7 |

Koreksi Owner bukan sumber atau pengeluaran permainan. Koreksi tampil terpisah agar perubahan uang tetap cocok:

`M akhir − M awal = uang masuk − uang keluar + koreksi`

Bila kedua sisi berbeda, layar menampilkan "Catatan uang tidak cocok" di urutan pertama. Masalah ini tidak menunggu batas Phase 7.

FR-149 menghitung pemakaian perintah untuk setiap pemain. Angka itu tetap di halaman Pemain. Jumlah pemakaian seluruh pemain belum diminta dan tidak ditambahkan.

## 3. Tambahan yang memerlukan CR

FR-143 menampilkan nilai, tetapi tidak meminta perubahan, batas, arti atau tambahan di bawah. OS-SRS-001 sudah Approved, sehingga seluruh bagian ini memerlukan satu CR Major setelah CR-016.

### Turunan dari data yang sama

| Tambahan | Rumus | Batas sehat |
|---|---|---|
| Perubahan mingguan | (periode ini − periode sebelumnya) ÷ periode sebelumnya. Bila pembanding nol, tulis "belum ada pembanding" | Tidak ada |
| Pertumbuhan uang | (M sekarang − M awal periode) ÷ M awal periode | Menunggu Phase 7, RSK-002 |
| Uang keluar dibanding uang masuk | Uang keluar ÷ uang masuk selama periode | Menunggu Phase 7 |
| Rincian sumber dan tujuan uang | Jumlah menurut setiap baris uang di OS-GDD-003 yang aktif pada rilis pertama | Tidak ada |
| Penanda di grafik | Waktu quest Onee-sama, maintenance, tombol fitur atau pengaturan berubah menurut audit | Tidak ada |
| Batas, arti, dampak dan saran | Teks tetap untuk setiap angka dan arah perubahan | Dari Economy Design Document |

Periode sebelumnya digeser tepat 7 hari dan berhenti pada jam yang sama. Pada pukul 16.40, hari kedelapan ke belakang juga hanya dihitung sampai 16.40. Tanpa penyesuaian ini, hari yang belum selesai membuat uang masuk selalu tampak turun.

### Angka baru

| Angka | Rumus usulan | Mengapa berguna | Yang belum pasti |
|---|---|---|---|
| Barang buatan yang laku, per profesi | Unit buatan periode ini yang sudah dibeli atau diserahkan untuk permintaan ÷ unit yang dibuat periode ini | Memperlihatkan profesi yang hasilnya menumpuk (RSK-019). Uang dan jumlah pemain tidak menunjukkannya | Tumpukan perlu diketahui waktu pembuatannya. Pilihan lain: unit terjual ÷ unit dibuat pada periode sama, yang dapat melebihi 100% |
| Uang di 10% pemain teratas | Saldo 10% akun aktif terkaya ÷ saldo semua akun aktif, dengan jumlah akun dibulatkan ke atas | OQ-040 meminta konsentrasi uang diukur | Pada kurang dari 30 akun, kelompok ini hanya 1 sampai 3 orang |
| Perputaran antarpemain | Menunggu OQ-022 | Mengukur sasaran 10% di OS-CHT-001 | Pembilang, pembagi dan jendela. Belum digambar |

Garis 60% pada sketsa memakai sasaran penjualan Builder dari simulasi. PO belum menetapkannya sebagai batas permainan.

## 4. Kapan data cukup

| Angka | Usulan syarat |
|---|---|
| Perubahan mingguan | Dua periode penuh, 14 hari sejak ekonomi dibuka |
| Harga rata-rata | Sedikitnya `JUMLAH_ACUAN` penjualan pada masing-masing periode |
| Pendapatan dan barang laku per profesi | Jumlah pemain aktif minimum, menunggu Phase 7 |
| Uang di 10% pemain teratas | Jumlah akun aktif minimum, menunggu Phase 7 |

Profesi tanpa pemain aktif menampilkan "belum ada data", sedangkan pemain aktif tanpa penerimaan menghasilkan nol (FR-143).

## 5. Tampilan

- Menu berada di kiri dengan sembilan halaman OS-UX-004, dikelompokkan menurut pekerjaan.
- Warna mengikuti OQ-134. Merah anggur untuk menu terpilih dan uang masuk, abu hangat untuk uang keluar, kuning untuk hal yang perlu diperiksa dan hijau untuk rentang sehat.
- `#C4566A` untuk grafik dan `#9A8F86` untuk uang keluar adalah usulan tambahan di luar palet yang disetujui.
- Huruf memakai Segoe UI dan Georgia yang sudah ada di Windows, sehingga tidak menambah ukuran aplikasi (NFR-012 usulan).
- Tidak ada animasi pembuka seperti pada video contoh. Dari video itu diambil menu kiri, kartu angka dan grafik di layar pertama. Claude hanya melihat gambar diamnya.

## 6. Open Questions

Belum diberi ID agar tidak bertabrakan dengan register di cabang lain.

```
OPEN QUESTION: Angka baru mana pada §3 yang masuk rilis pertama?
Context : FR-143 dan lingkup Gate 3 tidak memuatnya.
Blocking: Tidak
Options : Barang laku dan konsentrasi uang; salah satu; tidak keduanya
Impact  : Tanpa keduanya, barang menumpuk dan uang yang terkumpul pada sedikit pemain tidak terlihat.
```

```
OPEN QUESTION: Apakah upah `work` termasuk pendapatan rata-rata profesi?
Context : FR-143 menyebut uang dari pemain lain dan Onee-sama. Upah adalah uang baru dari sistem dan tidak disebut.
Blocking: Tidak, tetapi perlu sebelum rumus dikunci
Options : Tidak termasuk, sesuai bunyi FR-143; termasuk; tampil terpisah
Impact  : Angka dapat menilai profesi miskin padahal upahnya cukup, atau menutupi barang yang tidak laku.
```
