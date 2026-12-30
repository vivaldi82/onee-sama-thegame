# Bab 16 · Marriage

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Pasangan dapat saling menemukan di profil untuk melanjutkan kerja sama antarsesi. Pemain tanpa pasangan tetap dapat memakai seluruh jalur produksi dan progres (OQ-026).

## Aturan inti

GAME-601 Dua pemain berbeda yang belum memiliki pasangan dapat menikah setelah keduanya menyetujui pasangan yang sama melalui slash command, termasuk pada sesi berbeda (USULAN, GAME-001).

GAME-602 Pasangan dapat membuka profil satu sama lain dari hubungan yang tampil di profil mereka dan melihat profesi aktif mitranya (USULAN, GAME-003, GAME-009).

GAME-603 Menikah tidak memerlukan barang atau biaya dan tidak memberi uang, diskon, energi, tambahan EXP pemain atau profesi, maupun akses ke persediaan pasangan (PO 2026-12-23, OQ-063).

GAME-613 Setiap pernikahan memiliki EXP dan tier sendiri, terpisah dari EXP pemain dan profesi (PO 2026-12-23, OQ-063).

GAME-614 `work` yang dijalankan salah satu pasangan menambah EXP pernikahan (PO 2026-12-23, OQ-063), tanpa mengurangi hasil `work` untuk dirinya, sampai `JATAH_EXP_NIKAH` per orang per hari (USULAN).

GAME-615 Tier pernikahan naik ketika EXP pernikahan mencapai `AMBANG_TIER` dan usia pernikahan mencapai `USIA_TIER`, sehingga tier tinggi menandakan pasangan yang awet (USULAN, OQ-063). Usia pernikahan bertambah satu setiap pergantian hari menurut GAME-381 (PO 2026-12-30, OQ-094, CR-009).

GAME-616 Kedua profil menampilkan tier dan tanggal menikah. Tier membuka hiasan profil pasangan tanpa keuntungan kerja atau uang (USULAN, OQ-026).

## Aturan tepi

GAME-604 Sampai penerima menyetujui permintaan, pengirim boleh menariknya dan kedua pemain tetap dapat bermain tanpa status pasangan (USULAN).

GAME-605 Salah satu pasangan dapat mengakhiri hubungan tanpa menunggu kehadiran atau persetujuan pasangannya. Kedua profil langsung kehilangan hubungan tersebut (USULAN, OQ-064).

GAME-606 Perceraian mempertahankan barang, rumah, saldo, progres pribadi dan pertukaran yang sudah selesai. Tidak ada pembagian aset atau pembayaran (USULAN).

## Kondisi kegagalan

GAME-607 Persetujuan atas permintaan yang sudah ditolak, ditarik atau gugur karena salah satu pihak menikah gagal tanpa mengubah hubungan saat ini (USULAN).

GAME-608 Permintaan kepada akun sendiri atau pemain yang masih memiliki pasangan gagal di semua server (USULAN).

## Interaksi dengan sistem lain

GAME-609 Pemain tanpa pasangan tetap dapat mencapai endgame dan tidak dapat dijadikan sasaran pencurian atas dasar hubungan pemain lain (OQ-026, GAME-011, GAME-454).

GAME-610 Pasangan tetap memerlukan persetujuan transaksi Bab 15 dan memenuhi syarat pembuat Bab 06. Menikah tidak mengaktifkan pencurian Bab 17 (USULAN).

## Anti-exploit

GAME-617 Perceraian mengakhiri EXP dan tier pernikahan itu. Menikah lagi, termasuk dengan orang yang sama, mulai dari tier awal (PO 2026-12-24, OQ-064).

GAME-611 Jika beberapa persetujuan memperebutkan pemain yang sama, hanya hubungan pertama yang sah terbentuk. Semua permintaan lain yang melibatkan salah satu pasangan gugur (USULAN).

GAME-612 Mengulangi perceraian atas hubungan lama tidak mengakhiri hubungan baru, termasuk bila kedua pemain menikah lagi satu sama lain (USULAN).

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| EXP pernikahan | `work` kedua pasangan | Hilang saat bercerai |
| Hubungan pada profil | Persetujuan kedua pihak | Perceraian menghapus hubungan aktif |
| Barang dan uang | Tidak ada pemberian | Tidak ada pungutan atau pemindahan otomatis |

## Balancing assumption

Bandingkan kemampuan pasangan dan pemain lain menemukan pemasok setelah pindah profesi. Uji apakah manfaat profil mendorong interaksi tanpa mengubah biaya pekerjaan yang sama.

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `JATAH_EXP_NIKAH` | EXP pernikahan per orang per hari | Tercapai dalam satu sesi, agar keawetan lebih menentukan daripada banyaknya `work` |
| `AMBANG_TIER` | EXP pernikahan per tier | Jumlah hari aktif berpasangan |
| `USIA_TIER` | Hari sejak menikah per tier | Jarak gengsi antartier |

## OPEN QUESTION

```text
DIPUTUSKAN PO 2026-12-23: OQ-063 Apa syarat dan manfaat marriage yang mendukung kerja sama tanpa menekan pemain lain?
Context : OQ-026 membatasi dampak pada nonpeserta. OS-LOOP-001 belum memilih manfaat pasangan.
Blocking: Selesai.
Putusan : Gratis, perlu persetujuan kedua pihak, tanpa keuntungan ekonomi. Pernikahan memiliki EXP dan tier sendiri sebagai gengsi, dengan EXP dari `work` (GAME-613–616).
Impact  : Manfaat ekonomi eksklusif dapat menjadikan pasangan syarat praktis untuk bersaing.
```

```text
DIPUTUSKAN PO 2026-12-23: OQ-064 Siapa yang dapat memutuskan perceraian dan apa akibatnya?
Context : Pasangan dapat berhenti bermain atau kembali pada waktu berbeda.
Blocking: Selesai.
Putusan : Izinkan pemutusan sepihak tanpa biaya dan pertahankan kepemilikan masing-masing.
Impact  : Persetujuan bersama dapat mengunci pemain pada pasangan yang tidak aktif. Pembagian aset membuka jalur transfer baru.
```
