| Field | Nilai |
|---|---|
| Document ID | OS-ECO-004 |
| Title | Telemetry & Metrics Specification |
| Version | 0.9.3 |
| Status | Review |
| Owner | Vivaldi (Game Designer) |
| Created | 2026-12-31 |
| Last Updated | 2027-01-02 |
| Approved By | — |
| Related ADR | ADR-010, ADR-016 |
| Related CR | CR-005, CR-011, CR-012, CR-017, CR-021, CR-022, CR-023 |
| Supersedes | — |

# Telemetry & Metrics Specification

Angka yang dipantau Owner, batas sehatnya dan data yang harus dicatat sejak hari pertama. Rumus tampilan ada di OS-UX-005 §3.

## 1. Batas sehat dashboard

Semua batas berstatus usulan. Kolom Bermasalah memicu prosedur OS-ECO-001 §5 setelah 7 hari, kolom Perlu diperiksa setelah 14 hari.

| ID | Angka | Sehat | Perlu diperiksa | Bermasalah |
|---|---|---|---|---|
| ECO-201 | Pertumbuhan uang per 7 hari, di luar modal pemain baru | −3% sampai 3% | Di luar itu, sampai ±5% | Lebih dari ±5% |
| ECO-202 | Uang keluar dibanding masuk per 7 hari, di luar modal pemain baru | 80% sampai 120% | 60% sampai di bawah 80%, atau di atas 120% sampai 150% | Di bawah 60% atau di atas 150% |
| ECO-203 | Uang masuk per hari | Tidak dinilai sendiri. Tanda galat bila upah satu akun dalam seminggu melebihi 24 × upah tertinggi | | |
| ECO-204 | Uang keluar per hari | Tidak dinilai sendiri. Lihat ECO-202 | | |
| ECO-205 | Pemain aktif tiap profesi | Sedikitnya setengah rata-rata lima profesi dan sedikitnya 2 pemain | Di bawah setengah, dengan sedikitnya 2 pemain | Kurang dari 2 pemain |
| ECO-206 | Pendapatan rata-rata tiap profesi terhadap rata-rata empat pekan sebelumnya | Berubah paling banyak 30% | Di atas 30% sampai 50% | Lebih dari 50% |
| ECO-207 | Harga rata-rata per 7 hari | Berubah paling banyak 15% | Di atas 15% sampai 30% | Lebih dari 30% |
| ECO-208 | Barang buatan yang laku | Sedikitnya 60% | 45% sampai di bawah 60% | Di bawah 45% |
| ECO-209 | Uang di 10% pemain teratas | Paling banyak 30% | Di atas 30% sampai 45% | Di atas 45% |
| ECO-210 | Perputaran antarpemain | Sedikitnya 30% | 10% sampai di bawah 30% | Di bawah 10% (sasaran PO) |
| ECO-211 | Uang per pemain aktif dibanding empat bulan sebelumnya, setelah dua bulan pembukaan | Naik paling banyak 20% | Naik lebih dari 20% | |

- Nilai dibandingkan dengan batas sebelum dibulatkan untuk tampilan. Nilai yang tepat pada batas sehat masih sehat.
- ECO-201 dan ECO-202 memisahkan quest pemula dan hadiah tujuh hari. Tanpa pemisahan ini, kedatangan banyak pemain baru terlihat seperti inflasi. OS-UX-005 perlu menambahkan rumus itu.
- ECO-201 memakai jumlah uang seluruh pemain. Selama delapan pekan pertama uang memang masih mengisi saldo pemain, sehingga dashboard menampilkan nilainya tanpa penilaian.
- ECO-206 membandingkan profesi dengan dirinya sendiri. Harga barang tiap profesi berbeda, sehingga pendapatan kotornya tidak dapat dibandingkan langsung.
- ECO-208 bagi Builder mengikuti arahan PO. Bagi empat profesi lain ini usulan.
- ECO-209: batas sehat 30% ditetapkan PO (OQ-162). Batas 45% masih usulan.
- ECO-211: batas 20% ditetapkan PO (OQ-162). Melewatinya berarti Owner memeriksa menurut OS-ECO-001 §5. OS-UX-005 perlu menambahkan angkanya.
  - Rumus: jumlah saldo akun aktif dibagi jumlah akun aktif, dibanding nilai yang sama 120 hari permainan sebelumnya. Saldo mencakup uang bebas, beku dan yang disisihkan.
  - Saldo akun tidak aktif tidak ikut, sama seperti pada ECO-209. Akun aktif mengikuti OQ-117 dan ditentukan ulang pada kedua tanggal.
  - Nilai pembanding paling awal ialah hari ke-60, sehingga penilaian pertama jatuh pada hari ke-180.
  - Simulasi yang menjadi dasar batas ini juga hanya menghitung saldo pemain yang masih bermain. Di sana pemain disebut tidak aktif setelah berhenti seterusnya, sedangkan di dashboard setelah 7 hari tanpa pekerjaan. Kembalinya pemain lama karena itu dapat menggeser angkanya. Uang seluruh akun tetap terlihat pada uang beredar dan ECO-201.
- ECO-210 pada simulasi hampir selalu jauh di atas 10%, karena belanja pasar lebih besar daripada upah. Karena itu 30% dipakai sebagai peringatan awal.

## 2. Data minimum sebelum dinilai

| Angka | Syarat |
|---|---|
| Pertumbuhan uang dan perbandingan keluar masuk | Ekonomi berjalan 8 pekan dan sedikitnya 20 pemain aktif |
| Harga rata-rata | Sedikitnya 10 pembelian dari 3 pembeli berbeda pada tiap periode |
| Pendapatan dan barang laku per profesi | Sedikitnya 3 pemain aktif pada profesi itu dan 20 unit dibuat |
| Uang di 10% pemain teratas | Sedikitnya 30 pemain aktif |
| Perputaran antarpemain | Sedikitnya 30 transaksi antarpemain |

Di bawah syarat itu dashboard menulis "Belum cukup data". Angkanya tetap terlihat.

## 3. Data yang harus dicatat

Tabel ringkasan mengikuti OS-ARC-001 §12. Kolom Kurang menjadi masukan Phase 6.

| Angka | Sumber | Kurang di OS-ARC-001 §12 |
|---|---|---|
| Uang beredar, masuk dan keluar | Ringkasan uang per hari dan jenis ledger | Jenis ledger terpisah untuk quest pemula, hadiah tujuh hari, `work`, permintaan Onee-sama, potongan pasar, Toko, kosmetik dan pindah profesi |
| Saldo median, persentil 90 dan 10% teratas | Saldo akun aktif saat hari berganti | Saldo per akun pada jam pembanding |
| Pemain aktif dan pendapatan | Ringkasan akun dan profesi | Tidak ada |
| Harga | Ringkasan harga | Jumlah pembeli berbeda per kelompok |
| Barang laku | Unit dibuat dan dibeli menurut profesi pembuat | Asal unit setelah tumpukan dipecah atau digabung |
| Umur alat | Waktu dibuat dan waktu habis tiap alat | Dua waktu itu pada data alat |
| Tahap kemajuan | Jumlah pemain per level dan per lisensi | Hari pertama mencapai level 25 dan 50 |
| Pemakaian energi | Energi terpakai per hari menurut jenis aksi | Satu ringkasan per hari dan jenis aksi |
| Ukuran paket | Jumlah unit per pembelian | Jumlah transaksi per kelompok harga |

Dua baris terakhir diperlukan untuk memeriksa asumsi terpenting model: bagian energi untuk `work` dan kebiasaan menjual paket.

## 4. Data untuk daftar dugaan akun ganda

FR-161 memeriksa 28 hari terakhir sekali sehari. Semua sumbernya sudah termasuk aksi yang dicatat, dan tidak ada data pribadi baru (CR-022).

| Yang dibaca | Dipakai untuk |
|---|---|
| Pembelian antarakun beserta nilai dan barangnya | Pemusatan pemasok dan bantuan yang berbalik |
| Harga penjualan sejenis | Harga janggal |
| Jumlah `work`, produksi dan belanja tiap akun | Akun yang hampir hanya bekerja |
| Waktu penawaran dipasang dan dibeli, jam bermain dan umur akun | Bukti tambahan bagi Owner |
| Kasus yang ditutup beserta pemasok dan golongannya | Mencegah kasus yang sama muncul lagi |

Phase 6 perlu menjaga riwayat 35 hari tetap dapat dibaca tanpa membongkar arsip. Ambang yang dipakai saat rilis tidak ditulis di dokumen ini (GAME-831).

## 5. Change log

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.9.3 | 2027-01-02 | ECO-205: satu pemain selalu "bermasalah", juga bila rata-ratanya dua (TASK-084) |
| 0.9.2 | 2027-01-01 | Golongan tidak lagi bertumpang tindih di batasnya (TASK-082). Nilai batas tetap |
| 0.9.1 | 2027-01-01 | Rumus ECO-211. Hanya saldo akun aktif yang dihitung |
| 0.9 | 2027-01-01 | Siap ditinjau untuk Gate 5, tanpa perubahan batas |
| 0.5 | 2027-01-01 | Batas ketimpangan dan pertumbuhan uang dari PO (OQ-162), ECO-211 |
| 0.4 | 2027-01-01 | Kebutuhan data daftar dugaan akun ganda menurut CR-022 |
| 0.3 | 2026-12-31 | Draf awal batas dashboard, data minimum dan kebutuhan pencatatan |
