# Tinjauan ulang GDD (Phase 2), 2026-12-25

Masukan reviewer (Claude), bukan persetujuan (RULEBOOK §8). GDD, register dan repositori tidak diubah.

- Yang ditinjau: `main` di GitHub, commit 80c60ec. Isi GDD terakhir berubah pada 582eee0, 2026-12-24 19:31 (UTC+9). Jeda satu hari kalender (Playbook §12.2) terpenuhi.
- Laptop PO mati, jadi perubahan yang hanya ada di laptop tidak terlihat. Menurut catatan proyek, tidak ada yang tertinggal.
- Cakupan: 51 aturan baru, 46 aturan yang berubah, aturan yang merujuknya, dan skrip atas seluruh GDD.

## Hasil

Rekomendasi: **NO-GO hari ini**, dengan perbaikan kecil. Rancangan dasarnya utuh. Playbook Phase 2 §P menetapkan NO-GO selama masih ada konflik aturan atau aturan yang tidak dapat diuji. Status GO WITH CONDITIONS hanya untuk bab di luar MVP, sedangkan pembagian MVP baru diputuskan di Phase 4.

Temuan di bawah berasal dari aturan yang ditulis atau diubah 2026-12-24, atau dari pertemuannya dengan aturan lama. Bila perbaikan ditulis 2026-12-25, tinjauan berikutnya paling cepat 2026-12-26 di sesi lain.

## Temuan baru

| ID | Tingkat | Masalah | Usulan perbaikan |
|---|---|---|---|
| U-01 | Tinggi, konflik | Efek spesialti Alchemy mengembalikan bahan pada Tempa dan Konstruksi (GAME-402), tanpa pengecualian untuk ujian. OS-LOOP-002 mewajibkan masukan ujian benar-benar dipakai (OQ-029), dan GAME-154 sudah melarang efek serupa dari barang langka. | Pengembalian bahan tidak berlaku pada ujian dan Mahakarya, sama seperti GAME-154. |
| U-02 | Sedang, tidak dapat diuji | Produksi massal (GAME-464, 465) tidak menyebut hitungannya untuk quest harian, quest mingguan, event dan kejadian saat bekerja: satu aksi atau per barang. Akibat bila daya tahan alat habis di tengah jumlah yang diminta juga belum ada. | Satu aksi massal dihitung sebagai satu pekerjaan untuk target dan kejadian. Aksi ditolak bila daya tahan alat tidak cukup untuk seluruh jumlah. |
| U-03 | Sedang, tidak dapat diuji | Jeda dua minggu bagi pengelola event dihitung sejak permintaan sebelumnya berakhir (GAME-820). Masa berlaku hanya ada untuk permintaan pemain (GAME-556), jadi saat berakhirnya permintaan Onee-sama tidak ditentukan. | Pembuat menetapkan tanggal berakhir saat memasang. Permintaan berakhir pada tanggal itu, saat kuota penuh, atau saat dibatalkan. |
| U-04 | Sedang | Permintaan menyebut jenis, tahap dan jumlah (GAME-547), tetapi tidak menyebut tingkat 1–3 atau mutu. Padahal pekerjaan lanjutan bergantung pada tingkat bahan (GAME-461) dan mutu alat (GAME-228). Pemain dapat menerima barang yang tidak dapat dipakainya. Penawaran pasar (GAME-522) juga tidak mewajibkan keduanya tampil. | Tambahkan tingkat dan mutu minimal pada permintaan, dan tampilkan keduanya pada penawaran. |
| U-05 | Sedang, tidak dapat diuji | Hadiah uang Onee-sama tidak boleh di bawah harga pasar (GAME-554), tetapi harga pasar tidak didefinisikan. Pada minggu awal pasar masih kosong. Anggaran mingguan juga hanya membatasi uang, bukan barang (GAME-555). | Pakai harga rata-rata penjualan terakhir. Bila belum ada penjualan, pakai harga acuan sistem. Catat jumlah hadiah barang untuk simulasi Phase 7. |
| U-06 | Sedang, konflik | Bonus profesi sepi disebut "hasil dasar" di GAME-230, sedangkan parameternya berupa EXP. Tabel Bab 06 masih menulis bentuknya belum dipilih. | Tetapkan sebagai EXP, supaya tidak dapat dikumpulkan lewat akun ganda. |
| U-07 | Sedang | Alat hadiah pemain baru memiliki mutu (GAME-703), dan setiap barang bermutu mendapat nomor seri (GAME-142). Nomor seri 1 kemungkinan besar jatuh ke alat hadiah tanpa nama pembuat, bukan ke karya pemain. | Barang tanpa pembuat pemain tidak mendapat nomor seri. |
| U-08 | Rendah, tidak dapat diuji | Upah tiap tingkat harus di bawah pendapatan produksi tingkat itu (GAME-062). Yang terbuka di Legendary hanya Mahakarya, yang tidak dapat dijual (GAME-977). | Untuk Legendary, bandingkan dengan pekerjaan lanjutan tingkat 3. |
| U-09 | Rendah | Barang gabungan mewarisi tahap terendah (GAME-290), tetapi tingkat 1–3 hasilnya tidak disebut. | Warisi juga tingkat terendah di antara masukan. |
| U-10 | Rendah | OS-GDD-003 belum memuat alat hadiah sebagai sumber perlengkapan dan struktur (GAME-554, 702). Tabel Bab 02 dan 18 belum memuat uang hadiah tujuh hari, dan Bab 02 belum memuat hadiah Onee-sama. GAME-144 belum menyebut permintaan Onee-sama sebagai sumber alat bermutu tinggi. Kelayakan jual barang hadiah sistem hanya diatur untuk temuan (GAME-907). | Lengkapi tabel, GAME-144 dan GAME-155. |
| U-11 | Rendah | OQ-004 masih terbuka di register dan Bab 17, padahal GAME-648 dan 655 sudah menjawabnya. GAME-846 merujuk GAME-918 sebagai barang terikat, padahal barang temuan kini boleh dijual. | Tutup OQ-004 saat PO menyetujui 1.0 dan perbaiki rujukannya. |

U-06 memilih satu dari dua arti. PO dapat memilih arti yang lain.

## Status 17 temuan kemarin

| Temuan | Status |
|---|---|
| T-01, T-02, T-03, T-04, T-05, T-08, T-09, T-10, T-11, T-12, T-14, T-16 | Selesai |
| T-06 | Selesai untuk barang biasa. Sisanya menjadi U-04 dan U-09 |
| T-07 | Selesai, tetapi perbaikannya memunculkan U-01 |
| T-13, T-15 | Aturan dan skenario uji sudah tertulis. Pembuktian di Phase 7 |
| T-17 | Sebagian. Sisanya OQ-004 (U-11) |

## Pemeriksaan skrip

| Yang diperiksa | Hasil |
|---|---|
| Jumlah aturan | 509, termasuk dua DEPRECATED (GAME-015, GAME-488) |
| Nomor ganda atau di luar rentang bab | Tidak ada |
| Rujukan GAME dan OQ di GDD | Tidak ada yang putus |
| Rule Index | 509 aturan, cocok dengan bab, label USULAN sama |
| Aturan yang memuat USULAN | 234 |
| Parameter di aturan tanpa daftar | Tidak ada |

## Exit Criteria Phase 2 (§O)

| Kriteria | Hasil |
|---|---|
| GDD Approved 1.0 | Belum, menunggu PO |
| Seluruh sistem Core Loop punya bab | Terpenuhi |
| Rule Index lengkap, ID unik | Terpenuhi |
| Source & Sink lengkap | Sebagian (U-10) |
| Anti-Exploit disetujui | Menunggu PO. Bab 22 memuat lebih dari lima kelas |
| Balancing Assumptions tertulis | Terpenuhi |
| Tidak ada konflik tersisa | Belum (U-01, U-06) |
| OQ blocking jatuh tempo tertutup | Terpenuhi. OQ-051 dan OQ-054 tinggal lingkup MVP untuk Gate 3 |

Saat Gate 1 ditutup, OQ-003 (gambling) dicatat sebagai kondisi: pemilik PO, tenggat sebelum implementasi gambling.

## GAME-461: masih perlu jawaban

Aturannya: pekerjaan lanjutan tingkat 2 memakai bahan tingkat 1, dan tingkat 3 memakai bahan tingkat 2. Tepat satu tingkat di bawahnya, buatan pemain lain.

PO menjawab dengan ide produksi massal (GAME-464), yang tidak bertentangan dengan aturan ini. Produksi massal membantu pasokan bahan tingkat rendah. GAME-461 menjaga supaya bahan itu tetap dicari.

Usulan: pertahankan "tepat satu tingkat di bawahnya". Pilihan lain adalah "satu tingkat di bawahnya atau lebih tinggi". Itu lebih longgar bagi pemain, tetapi bahan tingkat rendah dapat kehilangan pembeli.

## Aturan yang masih memuat USULAN, menurut tema

Pokok rancangannya disetujui PO pada 2026-12-23. Yang masih USULAN adalah rinciannya, dan sebagian besar mengatur klik ganda, batas dan kegagalan. Dari 234 aturan, 37 juga memuat keputusan bertanggal dari PO.

| Tema | Jumlah | Yang paling terasa bagi pemain |
|---|---|---|
| Temuan, boss, Mahakarya | 48 | Boss memerlukan bekal dari kelima profesi (GAME-933). Hadiah party dibagi rata (GAME-950). Mahakarya terikat pada pembuatnya dan tidak dapat dijual (GAME-974, 977) |
| Quest, achievement, event | 39 | Quest mingguan memerlukan bahan buatan pemain lain (GAME-697). Hitungan event tidak terbawa ke musim berikutnya (GAME-765) |
| Profesi, energi, efek, progres | 35 | Bahan tepat satu tingkat di bawah (GAME-461). `work` dan produksi berbagi energi yang sama (GAME-378) |
| Profil, pernikahan, rumah | 31 | Peserta pencurian menyisihkan cadangan, dan hanya cadangan itu yang dapat hilang (GAME-645, 646). Tier pernikahan juga memerlukan usia pernikahan (GAME-615) |
| Uang, pasar, jual beli | 27 | Barang bot lebih mahal dan dijatah harian (GAME-539). Bayaran permintaan disisihkan di depan (GAME-549) |
| Barang dan produksi | 25 | Penggabungan menghabiskan barang asal (GAME-146). Barang langka event terikat, yang dari quest dan boss boleh dilelang (GAME-152) |
| Moderasi dan anti-exploit | 22 | Transaksi dengan akun beku gagal bagi semua pihak (GAME-807) |
| Gambling, draf Post-MVP | 7 | Belum berlaku |

## Konflik situs web W1–W11

Tidak ada yang menahan Gate 1. Catatan situs adalah bahan mentah, dan OQ-021 bertenggat Gate 3. Rencana CR di Phase 4 masih sah, tetapi waktunya kurang tepat untuk W1 dan W6: SRS diturunkan dari GDD dan disetujui di Phase 3, sebelum Phase 4. Bila aturan lama dibiarkan, SRS ditulis dengan aturan yang sudah PO ubah lalu ikut diperbaiki.

| Butir | Usulan |
|---|---|
| W1 (transaksi lewat web) dan W6 (barang bot pindah ke Toko) | Tulis sekarang bersama perbaikan lain: GAME-001, 532, 525 dan 537. GDD belum 1.0, jadi tidak perlu CR atas GDD. OQ-021 ikut diperbarui. Pembagian rilisnya tetap di Phase 4 |
| W3 (teman dan dinding), W8 dan W9 (peringkat dan season), W11 (kunci dan hancurkan barang) | Fitur baru. Tetap lewat CR di Phase 4 |
| W2 (lingkup MVP) | Phase 4 |
| W4, W5, W7, W10 | Bukan konflik aturan GDD. Dibahas di Phase 7, 9 dan 10, dan izin karakter anime sebelum dirilis |

## Setelah keputusan PO

1. Perbaikan U-01 s.d. U-11, W1 dan W6 ditulis ke GDD, Rule Index dan Source & Sink.
2. Tinjauan berikutnya di sesi lain, paling cepat satu hari kalender kemudian, hanya atas aturan yang berubah, aturan yang merujuknya, dan skrip.
3. Bila bersih, PO memutuskan GDD 1.0 dan Gate 1.

## Tindak lanjut 2026-12-25

PO memilih "Perbaiki dulu" pada 17:57 (UTC+9). U-01 s.d. U-11, W1 dan W6 sudah ditulis ke GDD, Rule Index, Source & Sink dan register. Isi temuan di atas menggambarkan keadaan sebelum perbaikan. Dua hal belum selesai: OQ-004 ditutup saat PO menyetujui GDD 1.0, dan besaran parameter menunggu Phase 7.

PO juga menjawab GAME-461 pada 17:58 (UTC+9): "Ya, tepat satu tingkat". Label USULAN pada aturan itu dilepas.

Aturan baru: GAME-466. Parameter baru: `JUMLAH_ACUAN` dan `HARGA_ACUAN` di Bab 14. Jumlah sekarang 510 aturan, 233 di antaranya memuat USULAN.

Untuk tinjauan berikutnya, periksa juga apakah efek yang dihitung "per pekerjaan" (`BONUS_HASIL`, `BONUS_EXP`, `PELUANG_HEMAT`, `BONUS_EXP_LANGKA`) berlaku sekali per aksi massal atau per barang. GAME-466 hanya mengatur target dan kejadian.
