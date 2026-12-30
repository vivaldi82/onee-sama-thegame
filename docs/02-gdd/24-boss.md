# Bab 24 · Boss

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Pemain menyiapkan pasokan dari kelima profesi antarsesi lalu menghadapi boss melalui slash command. PO menetapkan boss sebagai salah satu sumber barang langka. PO memutuskan 2026-12-22 23:09 bahwa pemain dapat bertarung sendiri atau dalam party dan dapat kalah (OQ-051). Seluruh bab bergantung pada [CR-002](../15-change-requests/CR-002-mahakarya-kelangkaan-temuan-boss.md) (disetujui PO 2026-12-22).

## Aturan inti

GAME-931 Pemain dapat memperoleh barang langka bermutu tinggi dari boss selain dari quest dan event (OQ-051, OQ-053, CR-002).

GAME-932 Pemain dengan profesi aktif dapat menghadapi boss sendiri atau dalam party melalui slash command (PO 2026-12-22 23:09, OQ-051). Ia memilih pasokan dari persediaannya sendiri tanpa menunggu pemasok hadir (USULAN, GAME-001).

GAME-933 Untuk setiap pertarungan, tiap peserta memilih `JUMLAH_MASUKAN` unit per profesi berupa bahan mentah Miner, perlengkapan Blacksmith, bahan olahan Jewelcraft, barang habis pakai Alchemy dan struktur Builder. Hasil salah satu cabang tiap profesi dapat dipilih, asalkan seluruh unit berasal dari produksi lintas profesi atau lanjutan pemain lain (USULAN).

GAME-934 Pertarungan yang dimulai, menang maupun kalah, menghabiskan bahan mentah, bahan olahan dan barang habis pakai, mengauskan perlengkapan serta struktur menurut Bab 05, dan memakai `ENERGI_AKSI` dari jatah kerja Bab 10 setiap peserta (PO 2026-12-24. Energi peserta: USULAN).

GAME-935 Kemenangan memberi `HASIL_LANGKA` unit bahan langka menurut GAME-773 untuk Mahakarya. Pemain tidak menerima upah, EXP atau hasil produksi profesi dari pertarungan (USULAN, GAME-978, CR-002).

GAME-944 Kemenangan juga dapat memberi satu barang langka berefek khas boss menurut `PELUANG_LANGKA`, terpisah dari bahan langka yang selalu diterima (USULAN, GAME-147, OQ-043). Dalam party, barang ini diundi sekali. Bila berhasil, setiap anggota mendapat satu. Peluangnya diatur menurut ukuran party di Phase 7 (PO 2026-12-30, OQ-107, CR-009).

GAME-945 Pemain dapat kalah melawan boss, baik sendiri maupun dalam party (PO 2026-12-22 23:09, OQ-051). Hasil diundi menurut `PELUANG_MENANG_BOSS`, dan mutu perlengkapan serta struktur yang dibawa menaikkan peluang itu (USULAN). Dalam party, pengaruh mutu adalah rata-rata seluruh anggota. Peluang akhir tidak melampaui peluang maksimum (PO 2026-12-30, OQ-106, CR-009).

GAME-946 Setiap kekalahan berturut-turut menaikkan peluang menang pertarungan pemain itu berikutnya sebesar `TAMBAHAN_PELUANG`, dan tambahan itu kembali nol setelah menang (PO 2026-12-24). Dalam party, tambahan peluang seluruh anggota dirata-ratakan (PO 2026-12-30, OQ-106, CR-009).

GAME-947 Tingkat kesulitan dan jumlah hadiah boss menyesuaikan jumlah anggota party (PO 2026-12-22 23:09, OQ-051).

GAME-948 Rata-rata hadiah per peserta untuk energi dan pasokan yang sama lebih tinggi dalam party daripada saat bertarung sendiri. Pemain solo tetap dapat memperoleh semua jenis hadiah boss dengan laju yang sedikit lebih lambat (PO 2026-12-22 23:09. Ukuran per peserta: USULAN).

GAME-949 Party terdiri dari dua sampai `UKURAN_PARTY` pemain, termasuk dari server berbeda. Anggota dapat menyetujui dan menyiapkan pasokannya pada waktu berbeda selama `MASA_PARTY` (USULAN). Pembuat party memulai pertarungan setelah semua anggota siap (PO 2026-12-30, OQ-105, CR-009).

GAME-950 Party menang atau kalah bersama. Saat menang, setiap anggota menerima bagian yang sama (USULAN). Setiap anggota menerima bahan langka dalam jumlah yang sama (PO 2026-12-30, OQ-107, CR-009).

GAME-953 Boss terbuka bagi pemain yang memiliki sedikitnya satu profesi bertingkat Advance, dan setiap anggota party harus memenuhi syarat itu (PO 2026-12-23, CR-003).

## Aturan tepi

GAME-936 Pemakaian terakhir perlengkapan atau struktur yang masih layak tetap sah untuk pertarungan itu. Pertarungan berikutnya memerlukan barang yang kembali layak pakai (USULAN, GAME-169–170).

GAME-937 Sisa energi tepat sebesar biaya sudah cukup pada setiap jatah yang berlaku. Akhir pekan tetap memakai sisa mingguan. Pergantian hari tidak memotong `JEDA_AKSI` yang masih berjalan (USULAN, GAME-362–367).

## Kondisi kegagalan

GAME-938 Kekurangan satu kategori, masukan yang sudah dijual, unit buatan sendiri atau hadiah tanpa tahap produksi menggagalkan pertarungan sebelum pemakaian pasokan atau energi (USULAN).

GAME-939 Jika hadiah tidak muat setelah memperhitungkan konsumsi, energi kurang atau jeda belum selesai, pemain tidak bertarung. Tidak ada keausan, hadiah, konsumsi atau jeda baru (USULAN, OQ-041, OQ-046).

GAME-951 Jika party belum lengkap saat `MASA_PARTY` berakhir atau satu anggota tidak lagi memenuhi syarat ketika pertarungan dimulai, pertarungan batal tanpa konsumsi, keausan atau energi bagi semua anggota (USULAN). Party lengkap yang belum mulai saat `MASA_PARTY` berakhir juga bubar tanpa biaya (PO 2026-12-30, OQ-105, CR-009).

## Interaksi dengan sistem lain

GAME-940 Pertarungan memakai jeda kerja bersama. Potongan jeda Miner tidak berlaku sebelum atau sesudah pertarungan. Efek spesialti tidak menambah hadiah (USULAN, GAME-403, GAME-413).

GAME-941 Kemenangan tidak dihitung sebagai pekerjaan graf untuk target harian, event atau ujian. Pemain dapat mencapai endgame melalui GAME-685–687 serta memperoleh bahan tambahan melalui GAME-693 tanpa menghadapi boss (USULAN, OQ-029, CR-002).

## Anti-exploit

GAME-942 Pengulangan perintah yang sama tidak memberi kemenangan kedua. Jika dua pertarungan atau satu pertarungan dan satu pekerjaan memerlukan sisa energi atau unit terakhir yang sama, hanya aksi sah pertama yang dapat menggunakannya (USULAN).

GAME-943 Menjual kembali stok sendiri melalui perantara, memperbaiki barang atau mengganti profesi tidak mengubah kelayakan pembuat asal. Hasil penggabungan dinilai menurut GAME-290 terhadap semua pembuat barang asal (USULAN, GAME-123, GAME-290).

GAME-952 Satu akun hanya dapat mengikuti satu party pada satu waktu. Setiap anggota membawa pasokan dan energinya sendiri, sehingga akun tambahan tidak mengurangi biaya anggota lain (USULAN, OQ-030).

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Pasokan mitra | Produksi kelima profesi | Konsumsi menurut GAME-934 dan kerusakan total Bab 05 |
| Energi | Jatah Bab 10 | Pertarungan yang selesai |
| Bahan langka | Kemenangan | Habis sebagai tambahan dalam GAME-970 (USULAN) |

## Balancing assumption

Bandingkan biaya lima pasokan dan energi per hadiah dengan jalur quest. Uji hilangnya satu profesi setelah stok habis, persaingan pasokan dengan ujian dan kemampuan pemain yang melewatkan boss untuk membuat Mahakarya (RSK-018, RSK-021). Periksa frekuensi permintaan pengganti Blacksmith dan Builder (RSK-019).

Bandingkan hadiah per energi pemain solo dan anggota party pada setiap ukuran party. Selisihnya harus terasa tanpa membuat pemain solo tertinggal jauh. Uji juga kekalahan beruntun dan party yang diisi akun ganda (RSK-015).

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `JUMLAH_MASUKAN` | Unit per jalur profesi per pertarungan | Bab 09, kebutuhan produksi dan ujian |
| `ENERGI_AKSI` | Poin per pertarungan | Bab 10, biaya peluang pekerjaan lain |
| `JEDA_AKSI` | Detik per aksi | Bab 10, sesi Bersambung |
| `HASIL_LANGKA` | Unit per kemenangan menurut sumber | Bab 20, pasokan lintas sumber dan konsumsi Bab 25 |
| `PELUANG_LANGKA` | Persen per pemberian dan sumber | Bab 04, laju barang langka berefek dari semua sumber |
| `PELUANG_MENANG_BOSS` | Peluang per pertarungan menurut ukuran party | Frekuensi kalah yang masih diterima pemain, simulasi Phase 7 |
| `TAMBAHAN_PELUANG` | Peluang per kekalahan berturut-turut | Batas panjang kekalahan beruntun |
| `UKURAN_PARTY` | Pemain per party | Sasaran jumlah pemain per server OQ-019 |
| `MASA_PARTY` | Jam sejak party dibuat | Jarak antarsesi Bersambung |

## OPEN QUESTION

OQ-051 sudah memutuskan pilihan solo dan party, kemungkinan kalah serta hadiah party yang lebih besar. PO menyetujui rinciannya 2026-12-23. Syarat tingkat keahlian mengikuti CR-003. Lingkup MVP diputuskan di Phase 4. Kategori dan sifat barang langka mengikuti OQ-043, energi dan jeda mengikuti OQ-046. Besaran menunggu Phase 7.
