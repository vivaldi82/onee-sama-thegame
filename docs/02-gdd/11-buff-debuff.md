# Bab 11 · Buff/Debuff

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Pemain dapat memakai spesialti profesi mana pun. Efek sementara tetap memberi ruang untuk bekerja tanpa bonus (OQ-036).

## Aturan inti

GAME-401 Setiap profesi menyediakan jenis efek sementara yang berbeda (OQ-036). Pemakaian yang berhasil menghabiskan produk dan memulai `DURASI_EFEK` sejak aktivasi (waktu konsumsi USULAN).

GAME-402 Alchemy menambah `BONUS_HASIL` pada jumlah bahan mentah, bahan olahan atau barang habis pakai hasil graf. Untuk Tempa dan Konstruksi, spesialti yang sama mengembalikan `BONUS_HASIL` unit bahan yang terpakai. Pengembalian itu tidak melebihi jumlah yang benar-benar terpakai, sehingga bahan yang dihemat `PELUANG_HEMAT` tidak dihitung. Unit yang lebih dulu dipakai kembali lebih dulu dengan pembuat dan tahap semula, mengikuti urutan jalur pada resep Bab 09 lalu urutan pilihan pemain (PO 2026-12-27). Bonus Alchemy tidak berlaku pada spesialti atau resep GAME-344 dan tidak menambah barang bernomor seri (GAME-140). Pengembalian bahan tidak berlaku pada ujian dan Mahakarya, karena masukannya harus benar-benar dipakai (PO 2026-12-25, OQ-029, GAME-154, USULAN, CR-005).

GAME-403 Miner mengurangi `JEDA_AKSI` sebesar `POTONGAN_JEDA` hanya antara dua pekerjaan penghasil barang, dengan jeda efektif tetap positif (USULAN, OQ-046).

GAME-404 Blacksmith mengurangi `AUS_PER_PAKAI` sebesar `PENGURANGAN_AUS` dengan keausan efektif tetap positif pada setiap pemakaian (USULAN).

GAME-405 Jewelcraft menambah `BONUS_EXP` pada EXP profesi dari pekerjaan penghasil barang yang memberi EXP, tanpa mengubah syarat ujian (USULAN).

GAME-406 Builder mengurangi `BIAYA_PERBAIKAN_MANDIRI` sebesar `POTONGAN_PERBAIKAN` bagi pemilik dari profesi apa pun, dengan biaya akhir tetap positif (PO 2026-12-23, OQ-059, CR-001).

## Aturan tepi

GAME-407 Pada saat durasi berakhir, efek sudah tidak berlaku (USULAN).

GAME-408 Jeda singkat hanya berlaku bila efek Miner yang sama aktif saat pekerjaan pemicu dan permintaan berikutnya. Jika efek berakhir lebih dulu, gunakan jeda penuh sejak pemicu semula (USULAN).

## Kondisi kegagalan

GAME-409 Selama spesialti masih aktif, sistem menolak spesialti berikutnya tanpa konsumsi, penggantian atau perpanjangan, termasuk untuk jenis berbeda (PO 2026-12-24).

GAME-410 Jika syarat energi atau masukan gagal, efek tidak memberi hasil dan durasinya tetap berjalan (USULAN).

## Interaksi dengan sistem lain

GAME-411 Jika aksi pemicu atau aksi berikutnya adalah `work` atau perbaikan, gunakan jeda kerja penuh Bab 10. Efek tidak mengubah jeda pindah profesi (USULAN, OQ-046, CR-002).

GAME-412 Jika kelak ada debuff pada atribut yang sama, selama bertumpang tindih hanya debuff yang berlaku. Waktu bonus tetap berjalan dan bonus kembali hanya bila masih aktif (USULAN).

GAME-413 Efek tidak mengubah uang, energi, peluang mutu, hadiah, jatah temuan atau jumlah klaim. Bonus awal dan bonus server tidak ikut dikalikan (USULAN, OQ-012, OQ-016, RSK-022).

GAME-416 Efek barang langka yang terpasang boleh berjalan bersama satu spesialti aktif. Jika keduanya mengubah besaran yang sama, hanya efek yang lebih besar berlaku (USULAN, GAME-148, OQ-043).

## Anti-exploit

GAME-414 Jika aktivasi bersamaan, hanya produk yang berhasil aktif yang habis. Pindah server atau profesi tidak mengulang durasi (USULAN).

GAME-415 Unit tambahan Alchemy mempertahankan cabang, tahap dan pembuat hasil yang sama serta tidak dihitung sebagai aksi tambahan untuk quest (USULAN).

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Spesialti | Produksi Bab 09 | Aktivasi yang berhasil |
| Efek sementara | Aktivasi | Akhir durasi tanpa pengembalian produk |
| Tambahan hasil dan EXP | Pekerjaan yang memenuhi syarat | Bahan mengikuti Bab 04. EXP mengikuti Bab 12 |

## Balancing assumption

Bandingkan hasil bersih per energi, waktu tunggu dan umur barang dengan dan tanpa tiap efek. Uji pergantian efek dalam satu sesi bersama bonus OQ-012 dan OQ-016. Periksa pendapatan tidak langsung dari penjualan tambahan (RSK-022). Ukur juga permintaan spesialti ketika satu spesialti melayani produksi massal (GAME-467).

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `DURASI_EFEK` | Detik per jenis | Panjang sesi Bersambung |
| `BONUS_HASIL` | Unit per pekerjaan, atau per barang pada produksi massal (GAME-467) | Permintaan bahan dan harga jual |
| `JEDA_AKSI` | Detik per aksi | Bab 10, jeda penuh |
| `POTONGAN_JEDA` | Detik per jeda | Sela tunggu antarkerja dalam sesi |
| `AUS_PER_PAKAI` | Poin per pemakaian | Bab 05, laju dasar |
| `PENGURANGAN_AUS` | Poin per pemakaian | Permintaan pengganti RSK-019 |
| `BONUS_EXP` | EXP profesi per pekerjaan, atau per barang pada produksi massal (GAME-467) | Waktu menuju ujian |
| `POTONGAN_PERBAIKAN` | Satuan mata uang terkecil per perbaikan | Di bawah biaya perbaikan mandiri Bab 05 |

## OPEN QUESTION

OPEN QUESTION: Besaran menunggu Phase 7. Belum ada sumber debuff dalam keputusan yang dirujuk.

```text
DIPUTUSKAN PO 2026-12-23: OQ-058 Bagaimana efek spesialti bertabrakan dengan efek lain dan jeda bersama?
Context : GAME-140 mengusulkan jenis efek. OQ-046 mencakup jeda kerja bersama.
Blocking: Selesai.
Putusan : Batasi pemain pada satu spesialti aktif, dahulukan debuff seatribut dan pertahankan jeda penuh untuk `work`.
Impact  : Penumpukan dapat meningkatkan penerimaan uang atau membuat satu profesi wajib.
```

```text
DIPUTUSKAN PO 2026-12-23: OQ-059 Apa manfaat spesialti Builder jika stok tidak dibatasi?
Context : Usulan OQ-041 meniadakan batas yang diperlukan GAME-140.
Blocking: Selesai.
Putusan : Jika stok tanpa batas, ganti tambahan ruang dengan pengurangan biaya perbaikan mandiri bagi pemilik dari semua profesi jika biaya itu berlaku (CR-001), dengan biaya akhir tetap positif.
Impact  : Efek yang tidak berguna atau hanya menguntungkan sebagian pemain merusak kesetaraan profesi.
```
