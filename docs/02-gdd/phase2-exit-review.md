# Tinjauan akhir GDD (Phase 2)

Masukan reviewer (Claude), bukan persetujuan (RULEBOOK §8). Ditinjau 2026-12-24 di sesi terpisah dari penulisan. Revisi isi terakhir: 2026-12-23 18:03 (UTC+9), commit 0cd8408. Jeda satu hari kalender (Playbook §12.2) terpenuhi.

Dibaca utuh: 25 bab OS-GDD-001, OS-GDD-003, CR-001 s.d. CR-003, OS-LOOP-001, OS-LOOP-002, register OQ dan `phase4-exploration-notes.md`. OS-GDD-002 diperiksa dengan skrip. GDD tidak diubah pada sesi ini.

## Hasil: belum lulus, dan perbaikannya kecil

Rekomendasi untuk Gate 1 hari ini adalah **NO-GO**. Playbook Phase 2 §P menetapkan NO-GO bila masih ada konflik aturan atau aturan yang tidak dapat diuji, dan keduanya ditemukan. Rancangan dasarnya tetap utuh: graf profesi, ujian, energi dan sumber uang tidak perlu dirombak.

Perbaikan sebaiknya dilakukan sebelum 1.0. Selama GDD masih draf, perubahan cukup ditulis. Setelah 1.0, setiap perubahan aturan memerlukan CR. Perubahan yang menyentuh OS-LOOP-001 atau OS-LOOP-002 tetap memerlukan CR sekarang.

## Exit Criteria (§O)

| Kriteria | Hasil | Bukti |
|---|---|---|
| GDD Approved 1.0 | Belum | Draf 0.1 |
| Seluruh sistem Core Loop punya bab | Sebagian | 25 bab ada. "Permintaan bantuan lewat perintah interaktif" di OS-LOOP-001 §Social Interaction belum punya aturan (T-01) |
| Rule Index lengkap, ID unik | Terpenuhi | Skrip: 458 aturan, tanpa ID ganda, semua ada di indeks, tidak ada rujukan ke ID yang tidak terdefinisi |
| Source & Sink lengkap | Sebagian | Lengkap untuk aturan saat ini. Hadiah tujuh hari belum tercatat |
| Anti-Exploit disetujui | Menunggu PO | Bab 22 memuat tujuh kelas, syaratnya lima |
| Balancing Assumptions tertulis | Terpenuhi | Ada di setiap bab |
| Tidak ada konflik tersisa | Belum | T-02 s.d. T-08 |
| OQ blocking jatuh tempo tertutup | Terpenuhi | OQ-025 s.d. OQ-069 yang bertenggat Gate 1 sudah dijawab. OQ-051 dan OQ-054 tinggal lingkup MVP (Gate 3) |

## Tindak lanjut 2026-12-24

T-01 s.d. T-17 sudah ditangani di GDD setelah tinjauan ini. T-13 dan T-15 masih diuji di Phase 7. Status OQ-004 menunggu tinjauan ulang. [CR-004](../15-change-requests/CR-004-permintaan-alat-dan-rilis-pertama.md) disetujui PO, sehingga OS-LOOP-001 dan OS-LOOP-002 menjadi 1.3. Isi temuan di bawah menggambarkan keadaan sebelum perbaikan. PO sudah menilai aturan USULAN yang paling terasa bagi pemain pada malam yang sama. GAME-057 diubah, GAME-805 diganti, dan sisanya disetujui. Untuk GAME-461 PO menambahkan produksi massal (GAME-464), sehingga labelnya tetap USULAN. Rekomendasi NO-GO berlaku sampai tinjauan ulang di sesi lain, paling cepat 2026-12-25.

## Temuan yang memerlukan keputusan PO

**T-01 (tinggi). Pemain tidak dapat meminta, dan pekerja jasa tidak dibayar.** Tiga lubang dengan akar yang sama:

- Pasar hanya memuat penawaran penjual. Pemain yang kekurangan bahan tidak dapat menunjukkan kebutuhannya, dan penjual tidak diberi tahu barangnya laku (G1).
- Perbaikan oleh profesi (GAME-164, GAME-176) tidak menjelaskan cara barang sampai ke tangan pekerja, siapa yang menyediakan bahan, dan berapa bayarannya. OQ-052 menjanjikan pendapatan perbaikan bagi Blacksmith, tetapi tidak ada aturan yang memberikannya.
- Peningkatan rumah (GAME-642) memakai bahan dan energi Builder, sedangkan seluruh uang pemilik keluar dari ekonomi. Builder rugi setiap kali membantu.

Usulan: satu papan permintaan. Pemain menulis barang atau jasa yang dibutuhkan beserta bayarannya, uangnya disisihkan, lalu pemain lain memenuhinya. Bayaran masuk ke pekerja setelah potongan pasar. Untuk rilis pertama cukup permintaan barang, karena perbaikan sudah diarahkan menyusul.

**Diputuskan PO 2026-12-24 18:51 (UTC+9):** papan untuk barang dan jasa, ditambah permintaan buatan pemilik bot dengan hadiah yang dapat diatur. Ditulis sebagai GAME-547 s.d. GAME-560 setelah tinjauan ini, jadi masuk cakupan tinjauan ulang.

**T-02 (tinggi). Mutu tinggi hampir tidak berguna.** Mutu hanya memengaruhi peluang menang boss (GAME-945) dan tampilan Mahakarya. Pada pekerjaan biasa, barang mutu terendah dan tertinggi sama saja. Hasil penggabungan malah lebih buruk: ditolak untuk pekerjaan lanjutan (GAME-290, OQ-056) dan untuk boss (GAME-943). Pemain yang menggabungkan barang kehilangan beberapa barang dan mendapat satu yang lebih terbatas.

Usulan: mutu lebih tinggi lebih awet. Barang gabungan boleh dipakai untuk pekerjaan lanjutan selama pemakainya bukan salah satu pembuat barang asalnya, dengan tahap terendah di antara masukan. Ini mengubah OQ-056. Besaran diuji di Phase 7 karena barang awet mengurangi permintaan Blacksmith dan Builder (RSK-019).

**T-09 (sedang). Ide rilis pertama belum ada di GDD.** SRS diturunkan dari GDD, sehingga fitur yang dipilih PO pada 2026-12-23 tidak dapat dibangun bila tidak ditulis di sini.

| Ide | Perubahan yang diusulkan | CR |
|---|---|---|
| Kejadian saat bekerja | Pilihan aman atau berisiko, memberi petunjuk, tidak menghapus hasil yang sudah dibayar. Menyesuaikan GAME-333 yang melarang hasil sampingan | Ya, OS-LOOP-001 |
| Hadiah tujuh hari (G4) | Sekali per akun, hari terlewat hanya tertunda, dicatat di Source & Sink. Diklaim setelah satu pekerjaan (usulan Claude, belum dinilai PO) | Ya, OS-LOOP-001 |
| Alat pertama (G5) | Satu alat sederhana setingkat hasil dasar, terikat, menjadi bagian hadiah tujuh hari. Builder menerima bahan. Tidak memerlukan sistem pinjaman | Ikut hadiah tujuh hari |
| Bengkel permanen (G6) | Struktur Builder berwujud penyangga tambang dan tungku bengkel. Aturan aus tetap | Tidak, graf dan sifat barang tetap |
| Isi temuan (G2) | Bahan setingkat hasil dasar yang langsung berguna dan boleh dijual, ditambah potret Onee-sama yang sangat langka, hanya pajangan dan tidak dilelang. Mengganti GAME-907 dan GAME-918 | Ya, OS-LOOP-001 |

Fitur yang menyusul (spesialti, perbaikan, quest mingguan, lelang, kalender 31 hari) tidak perlu dihapus dari GDD. Pembagian rilis dikunci di Phase 4.

## Konflik aturan yang dapat diperbaiki tanpa keputusan baru

| ID | Tingkat | Konflik | Perbaikan |
|---|---|---|---|
| T-03 | Tinggi | OQ-044 mengeluarkan barang saat habis setelah perbaikan profesi terakhir. GAME-179 justru mengisi ulang jatah perbaikan mandiri pada saat itu. | Barang rusak total ketika daya tahannya habis dan kedua jatah perbaikan sudah habis |
| T-04 | Sedang | GAME-444 memberi EXP profesi dari quest mingguan. GAME-697 hanya menyebut EXP pemain. GAME-684 tidak menyebut jalurnya. | Samakan dengan GAME-444 dan CR-003 butir 5 |
| T-05 | Sedang | GAME-448 dan tabel Bab 12 menentukan tingkat dari level. GAME-449 menentukannya dari kelulusan. Pemain level 25 yang baru lulus masuk dua tingkat sekaligus. | Tingkat ditentukan oleh lisensi. Kolom level hanya menunjukkan rentang |
| T-06 | Sedang | GAME-461 meminta masukan tingkat tepat di bawahnya, tetapi GAME-121 tidak mencatat tingkat 1–3 pada barang. | Tambahkan tingkat pada atribut barang |
| T-07 | Sedang | Spesialti harus berguna bagi semua profesi (GAME-125, OQ-059). Efek Alchemy tidak berlaku untuk perlengkapan dan struktur (GAME-402), jadi tidak berguna bagi pekerjaan Blacksmith dan Builder. | Tambah bentuk manfaat untuk keduanya. Tidak mendesak karena spesialti diarahkan menyusul |
| T-08 | Rendah | GAME-059 menyebut daftar sink yang tidak memuat kosmetik, barang sistem dan lelang (GAME-060, GAME-537, GAME-545). | Lengkapi daftar |

## Aturan yang hilang atau tidak dapat diuji

**T-10 (tinggi). Sebagian putusan PO belum menjadi aturan ber-ID.** Isinya hanya ada di blok OPEN QUESTION, sedangkan Phase 3 menurunkan requirement dari `GAME-###`. Uji tidak dapat merujuknya.

| Putusan | Yang belum ber-ID |
|---|---|
| OQ-038 | Progres dan penawaran setelah keluar dari server terakhir |
| OQ-042 | Barang yang boleh diperdagangkan dan ditumpuk |
| OQ-044 | Kapan barang rusak total |
| OQ-045 | Cara menghitung profesi sepi dan bentuk bonusnya |
| OQ-046 | Daftar aksi yang memakai energi dan jeda. Pembuatan spesialti dan penggabungan belum disebut sama sekali |
| OQ-047 | Pergantian hari pukul 00.00 WIB dan minggu mulai Senin |
| OQ-048 | Harga per paket utuh, potongan dari penjual, stok disisihkan |
| OQ-052 | Keunggulan dan kekurangan tiap profesi |

**T-11 (sedang).** GAME-015 dan GAME-488 adalah catatan, bukan aturan yang dapat diuji. Tandai DEPRECATED dan pindahkan isinya ke balancing assumption.

**T-12 (sedang).** Tidak ada aturan tentang barter setelah OQ-037 diputuskan (GAME-565 masih menunjuknya), dan Bab 15 masih ditulis dengan syarat "jika PO membuka jalur". Usulan: barter tidak tersedia, dan jual beli langsung selalu memakai uang.

**T-13 (sedang).** Pemberian gratis dibatasi pada hari ulang tahun, tetapi penjualan langsung seharga satu koin memberi hasil yang hampir sama. `BATAS_TRANSFER` membatasi jumlah barang, bukan nilainya. Usulan: tambahkan skenario harga tidak wajar ke Bab 22 dan uji di Phase 7 (RSK-015).

**T-14 (sedang).** Level pemain hampir tidak berguna. Satu-satunya pemakaian nyata adalah mencocokkan lawan pencurian (GAME-644), karena tidak ada quest yang memakai `LEVEL_QUEST`. Usulan sederhana: tampilkan sebagai gengsi di profil dan hapus `LEVEL_QUEST` sampai dibutuhkan.

**T-15 (rendah).** Hasil pekerjaan lanjutan tingkat 3 tidak menjadi masukan tingkat mana pun (GAME-461). Pemakainya hanya ujian, boss, Mahakarya dan pekerjaan yang lebih rendah. Uji permintaannya di Phase 7.

**T-16 (rendah).** Nasib efek saat dua barang langka berefek digabung belum diatur (GAME-285, GAME-147). Usulan: tidak dapat digabung.

**T-17 (rendah).** Teks usang: Bab 07 menyebut OQ-052 masih dibahas, OS-GDD-003 menandai OQ-048, OQ-049, OQ-065, OQ-066 dan OQ-069 seolah belum selesai, dan OQ-004 bertenggat sebelum desain housing tetapi belum ditutup meskipun GAME-648 dan GAME-655 sudah menjawabnya.

## Aturan USULAN yang paling terasa bagi pemain

Dari 214 aturan berlabel USULAN, kebanyakan mengatur klik ganda, batas dan kegagalan. Dua belas berikut mengubah cara bermain. Tanpa keberatan PO, semuanya dipertahankan.

| No | Isi | Aturan |
|---|---|---|
| 1 | Upah `work` sama untuk semua profesi dan level | GAME-057 |
| 2 | Produksi dengan bahan profesi lain baru terbuka setelah quest pemula selesai | GAME-447, GAME-683 |
| 3 | Setelah lulus ujian, EXP tertahan berhenti lagi di gerbang berikutnya | GAME-458 |
| 4 | Pekerjaan tingkat 2 dan 3 memerlukan bahan tepat satu tingkat di bawahnya | GAME-461 |
| 5 | Quest harian boleh diselesaikan dengan pekerjaan dasar, dan hitungannya hangus saat hari berganti | GAME-688, GAME-689 |
| 6 | Produksi yang memenuhi syarat selalu berhasil, tanpa gagal acak | GAME-287 |
| 7 | Hanya satu spesialti aktif pada satu waktu | GAME-409 |
| 8 | Bercerai menghapus EXP dan tier pernikahan, termasuk bila menikah lagi dengan orang yang sama | GAME-617 |
| 9 | Pemain yang rugi karena pencurian otomatis keluar dari fitur itu | GAME-649 |
| 10 | Kalah dari boss tetap menghabiskan bekal, tetapi menaikkan peluang berikutnya | GAME-934, GAME-946 |
| 11 | Mahakarya memerlukan hasil kelima profesi, termasuk dari rekan seprofesi | GAME-968 |
| 12 | Penangguhan akun baru dipakai bila pelanggaran yang terbukti diulang | GAME-805 |

## Catatan semalam yang tidak menahan Gate 1

- G3 selesai dengan sendirinya selama lelang menyusul bersama boss.
- A1 (tombol mematikan satu fitur) dan aturan A2 memerlukan CR atas OQ-007, dibahas bersama lingkup panel admin di Phase 4.
- A3 s.d. A6 masuk Phase 6 dan Phase 9.
- Aturan uji 4 minggu ditambah uji ulang 2 minggu memerlukan CR atas Charter dan menjawab OQ-023.
- Gambling tetap draf Post-MVP. Saat Gate 1 ditutup, catat sebagai kondisi: OQ-003, pemilik PO, tenggat sebelum implementasi gambling dimulai (§P).

## Setelah perbaikan: apa yang ditinjau ulang

Semalam PO diberi tahu bahwa hanya bagian yang berubah perlu direview lagi. Itu benar sebagian.

- §12.2 meminta sesi terpisah dan jeda minimal satu hari kalender setelah dokumen selesai ditulis. Perbaikan membuat tanggal selesai baru, jadi jedanya dihitung ulang.
- §12.2 tidak mewajibkan membaca ulang bab yang tidak berubah. Namun kriteria "tidak ada konflik tersisa" berlaku untuk seluruh GDD. Tinjauan berikutnya mencakup aturan yang berubah, semua aturan yang merujuknya, dan pemeriksaan skrip atas seluruh dokumen.
- Bila perbaikan selesai 2026-12-24, penilaian paling cepat 2026-12-25.
