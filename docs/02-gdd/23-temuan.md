# Bab 23 · Temuan server

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Anggota server memperebutkan temuan yang muncul saat obrolan atau voice ramai menurut kebiasaan server itu sendiri. Seluruh bab bergantung pada [CR-002](../15-change-requests/CR-002-mahakarya-kelangkaan-temuan-boss.md) (disetujui PO 2026-12-22). Lingkup MVP menunggu Phase 4.

## Aturan inti

GAME-901 Aktivitas obrolan dan voice dapat memicu temuan. Sistem membatasi kemunculan per server per hari dengan `JATAH_TEMUAN_SERVER` dan pengambilan per pemain per hari dengan `JATAH_TEMUAN_PEMAIN` (OQ-054, CR-002).

GAME-902 Sistem hanya menghitung pesan dan orang yang hadir menurut waktu serta status keikutsertaan. Sistem tidak membaca isi pesan, mendengarkan percakapan atau merekam suara (CR-002).

GAME-903 Obrolan dan voice memakai jatah yang sama (PO 2026-12-22, OQ-054). Jatah pemain berlaku lintas server, sedangkan setiap kemunculan memotong jatah server asal saat temuan muncul (USULAN).

GAME-904 Dalam setiap `JENDELA_RAMAI`, sistem menghitung akun pengirim pesan yang berbeda dan jumlah menit voice yang memenuhi syarat. Pesan dan kehadiran akun bot tidak dihitung (USULAN).

GAME-905 Satu menit voice dihitung jika sedikitnya dua orang hadir bersama dalam kanal yang sama sepanjang menit itu dan keduanya tidak deafen maupun mute, baik oleh diri sendiri maupun oleh server (PO 2026-12-22, OQ-054). Kanal AFK tidak dihitung, dan beberapa kanal yang memenuhi syarat pada menit yang sama tetap menyumbang satu menit server (USULAN).

GAME-906 Untuk tiap jalur, bandingkan hitungan jendela yang baru selesai dengan rata-rata jalur itu pada `RIWAYAT_RAMAI` jendela sebelumnya di server yang sama. Jalur dengan aktivitas positif memenuhi syarat bila rasionya mencapai `AMBANG_RAMAI` (USULAN).

GAME-907 Jika salah satu jalur memenuhi syarat, jatah server masih ada dan tidak ada temuan terbuka, sistem membuka satu temuan bagi anggota server tersebut. Pemain pertama yang berhasil mengambilnya melalui slash command selama `MASA_TEMUAN` memperoleh `HASIL_TEMUAN` unit bahan mentah, bahan olahan atau barang habis pakai setara hasil dasar yang boleh dijual (PO 2026-12-24, CR-002, CR-004. Tata cara: USULAN). Jenis barang diundi saat temuan muncul dan langsung terlihat oleh anggota server (PO 2026-12-30, OQ-104, CR-009).

GAME-919 Pengambilan yang berhasil juga dapat memberi satu potret Onee-sama menurut `PELUANG_POTRET` yang sangat kecil. Potret hanya menjadi pajangan di profil, tanpa pengaruh pada kerja, dan tidak dapat dijual, dilelang atau dipindahkan (PO 2026-12-23, PO 2026-12-24. Larangan pemindahan: USULAN).

## Aturan tepi

GAME-908 Selama riwayat belum lengkap, server mengumpulkan hitungan tanpa memunculkan temuan. Jika riwayat lengkap tetapi rata-rata suatu jalur nol, aktivitas positif pertama pada jalur itu memenuhi syarat tanpa pembagian (USULAN).

GAME-909 Jika kedua jalur memenuhi syarat bersamaan atau masih ada temuan terbuka, paling banyak satu temuan terbuka di server. Jendela yang terlewat tidak menghasilkan antrean susulan (USULAN).

GAME-910 Tepat saat masa pengambilan berakhir, temuan tanpa pemenang gugur tanpa menerbitkan barang atau mengembalikan jatah server. Pergantian hari tidak menerbitkan ulang temuan yang masih terbuka (USULAN).

GAME-911 Pengambilan yang menghabiskan sisa jatah terakhir pemain diperbolehkan. Jatah pemain mengikuti hari pengambilan, sedangkan jatah server mengikuti hari kemunculan menurut Bab 10 (USULAN, OQ-047).

## Kondisi kegagalan

GAME-912 Pengambil yang sudah keluar dari server asal, kehabisan jatah atau kekurangan ruang tidak mendapat barang dan tidak menutup kesempatan peserta lain. Klaim gagal tidak memotong jatah pemain (USULAN).

GAME-913 Setelah jatah server habis, jendela berikutnya tetap masuk riwayat tetapi tidak dapat memunculkan temuan sampai hari berganti, termasuk pada akhir pekan (USULAN).

## Interaksi dengan sistem lain

GAME-914 Temuan tidak memberi uang, EXP atau bukti pemasok. Tanpa temuan, pemain dapat lulus lewat ujian Bab 18 dan memenuhi kebutuhan bahan langka melalui quest (USULAN, GAME-139, GAME-693, GAME-978, CR-002).

GAME-915 Klaim temuan tidak mengubah energi atau jeda kerja. Efek spesialti tidak menambah jatah atau hasil klaim (USULAN, GAME-413, OQ-046).

## Anti-exploit

GAME-916 Pengiriman berulang oleh akun yang sama dalam satu jendela tidak menambah jumlah pengirim. Keluar dan masuk kembali ke voice tidak menggandakan menit yang sudah dihitung (USULAN).

GAME-917 Saat anggota berebut temuan yang sama, hanya pemenang memakai jatah dan mendapat barang. Jika pemain berebut di beberapa server dengan satu sisa jatah, hanya klaim sah pertama yang berhasil (USULAN).

GAME-918 Membuat server, pindah kanal atau masuk kembali tidak memperbarui jatah pemain. Server baru tetap harus membentuk riwayat sendiri. Barang temuan tidak memiliki pembuat pemain, termasuk setelah dijual (USULAN, GAME-139).

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Kesempatan server | Jatah harian bersama | Kemunculan, termasuk yang tidak diambil |
| Jatah pemain | Jatah harian global | Pengambilan yang berhasil |
| Barang setara hasil dasar | Klaim pemenang | Dipakai bekerja atau dijual kepada pemain lain |
| Potret Onee-sama | Klaim pemenang yang beruntung | Tidak ada, hanya pajangan |

## Balancing assumption

Bandingkan server sepi yang sesekali ramai dengan server besar pada kenaikan relatif yang sama. Uji server yang hanya aktif di voice, riwayat kosong, kehadiran pasif terus-menerus, banyak akun dan pembuatan server bergilir. Penghitungan kehadiran tidak membuktikan percakapan atau independensi orang. Jatah global membatasi penerimaan satu akun, tetapi jaringan akun masih dapat memperoleh lebih banyak barang (RSK-015).

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `JATAH_TEMUAN_SERVER` | Kemunculan per server per hari | Batas ketat pasokan termasuk temuan yang gugur |
| `JATAH_TEMUAN_PEMAIN` | Klaim berhasil per pemain per hari | Paparan lintas server |
| `JENDELA_RAMAI` | Menit per jendela berurutan tanpa tumpang tindih | Lama aktivitas bersama dan sesi Bersambung |
| `RIWAYAT_RAMAI` | Jendela terdahulu per server | Waktu tunggu server baru dan variasi keramaian lokal |
| `AMBANG_RAMAI` | Rasio terhadap rata-rata jalur setempat | Bandingkan lonjakan dengan aktivitas tetap, termasuk voice pasif |
| `MASA_TEMUAN` | Menit sejak kemunculan | Kesempatan anggota menanggapi dan frekuensi kedaluwarsa |
| `HASIL_TEMUAN` | Unit per klaim | Porsi kecil dari satu sesi pekerjaan dasar |
| `PELUANG_POTRET` | Persen per klaim | Sangat langka, dihitung dari jumlah temuan seluruh server per bulan |

## OPEN QUESTION

OQ-054 menetapkan kedua sumber aktivitas, jatah harian bersama dan syarat voice. Pemenang dan saat jatah dipotong mengikuti OQ-068. OQ-030 menyangkut akun ganda. Besaran menunggu Phase 7.

```text
DIPUTUSKAN PO 2026-12-23: OQ-068 Bagaimana menentukan pemenang, membebankan jatah dan memperlakukan temuan yang tidak diambil?
Context : Pemain dapat mengikuti beberapa server dan mengajukan klaim serentak di batas hari.
Blocking: Selesai.
Putusan : Potong jatah server saat muncul dan jatah pemain saat klaim sah pertama. Biarkan temuan kedaluwarsa tanpa pengganti.
Impact  : Pengembalian jatah memungkinkan pemain mengabaikan kemunculan untuk memancing pengganti. Perlombaan kecepatan dapat merugikan anggota yang jarang memantau Discord.
```
