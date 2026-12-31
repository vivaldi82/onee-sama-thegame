# TASK-048: Terapkan OQ-116 s.d. OQ-119 dan periksa kesiapan Gate 2

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Done

## Instruksi PO (2026-12-31 10:05 s.d. 10:07)
"Batas command beruntun ini 10 command per 10 detik saya rasa kebanyakan, saya mau tau simulasi realnya contohnya gimana". "Ok saya setuju 5 per 10 detik, untuk 3 keputusan lainnya saya setuju sesuai rekomendasi mu".

## Fase dan batas
Fase aktif: Phase 3. Jangan menambah fitur, menetapkan angka baru, menentukan lingkup MVP, menyebut solusi teknis atau menulis kode. AI tidak menyatakan gate lulus.

## Tujuan
Keempat keputusan masuk ke SRS, RTM dan OS-SRS-002, dan PO mendapat daftar jujur tentang apa yang masih kurang sebelum Gate 2.

## Dokumen input
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md` baris OQ-116 s.d. OQ-121
- `docs/15-change-requests/CR-010-alat-gabungan-dan-blokir-penawar.md`
- Ketiga dokumen di `docs/03-requirements/`
- Playbook `docs/00-project/OS-PLAYBOOK-001_v2.3.md` Phase 3 §K, §O dan §P
- GDD Bab 08, 14, 15 dan 21 untuk aturan yang dirujuk
- `docs/ai/tasks/TASK-034-review-cr-005.md` bagian Hasil, temuan T3–T6

## Bagian A: keputusan
- SEC-009: jatah 5 command dalam 10 detik bergulir per akun, dihitung bersama di semua server. Contoh yang disetujui PO: lima command dari detik 0 sampai 8, command keenam pada detik 9 ditolak, dan satu command diterima lagi tepat pada detik 10. Command yang ditolak tidak memakai jatah, energi, uang atau barang, tetapi tetap dicatat. Pesan penolakan menyebut sisa waktu tunggu. Teks pesannya milik Message Catalogue.
- Tombol pilihan di dalam cerita tidak dihitung. Klik ganda pada tombol yang sama diproses sekali.
- OQ-121 belum disetujui PO. Tulis saran di register sebagai blok terpisah bertanda "USULAN, OQ-121", supaya mudah diganti. Jangan mencampurnya dengan kriteria yang sudah diputuskan.
- OQ-117: masukkan definisi pemain aktif, pendapatan rata-rata dan periode ke FR-143, serta jendela ukur 1 jam ke NFR-001 s.d. NFR-003. Uji batas 7 hari permainan dan pemain yang berganti profesi. Bila definisi belum menjawab kasus pergantian profesi, tulis OPEN QUESTION.
- OQ-118 dan OQ-119: tulis kriterianya di FR-088 dan di FR-080, FR-081 atau FR-117. Tandai "menunggu CR-010", karena teks GDD belum disetujui. Jangan mengubah GDD.

## Bagian B: kesiapan Gate 2
- Cari pertentangan dan duplikasi antar-FR, NFR, SEC dan use case di seluruh SRS, bukan hanya pada bagian yang berubah. Perbaiki yang jawabannya sudah ada di GDD atau keputusan PO. Sisanya ditulis sebagai OPEN QUESTION.
- Setiap NFR memiliki cara verifikasi yang dapat dijalankan ulang, tanpa menyebut alat atau solusi teknis.
- Hapus kalimat yang sudah usang di SRS dan RTM, misalnya rujukan ke OQ yang sudah dijawab.
- Isi Hasil dengan keadaan setiap butir §K dan §O beserta buktinya, semua OQ blocking yang jatuh tempo sebelum Gate 2 dan masih terbuka, serta keadaan T3–T6 dari TASK-034.

## Batasan
- FR yang tidak terkait Bagian A atau temuan Bagian B tetap identik. Sebutkan alasan setiap FR yang berubah.
- Jangan mengubah GDD, Rule Index, Loop, CR atau register. Jangan menjalankan Git atau simulasi. Jangan menyentuh `drafts/` dan brief TASK-007 s.d. TASK-020. Jangan membagi tugas ini lagi.
- Simpan setelah setiap bagian selesai.

## Output yang diharapkan
- SRS dan RTM 0.9.3, OS-SRS-002 0.9.2 bila berubah, dan bagian Hasil.

## Kriteria selesai
- [x] Contoh detik 0, 8, 9 dan 10 pada SEC-009 dapat diuji.
- [x] Usulan OQ-121 dan teks yang menunggu CR-010 dapat dibedakan dari keputusan.
- [x] 544 ID lengkap dan unik di RTM, dan relasi sumber dengan FR cocok dua arah.
- [x] Setiap butir §K dan §O memiliki keadaan dan bukti.
- [x] HANDOFF diperbarui.

---

## Hasil

Codex menyelesaikan pemeriksaan dokumen pada 31 Desember 2026. [SRS](../../03-requirements/OS-SRS-001_Software-Requirements-Specification.md) dan [RTM](../../03-requirements/OS-RTM-001_Requirement-Traceability-Matrix.md) 0.9.3 serta [katalog](../../03-requirements/OS-SRS-002_Use-Case-User-Story-Catalogue.md) 0.9.2 berstatus Review. Claude menyusun brief dan belum meninjau hasil ini. PO belum menilai G2.

### Hal yang masih perlu diputuskan

- **OQ-121** satu-satunya OQ blocking yang masih terbuka di [register](../../00-project/OS-OQ-001_Open-Questions-Register.md) dengan tenggat sebelum Gate 2. Dari 39 baris bertanda Ya dengan tenggat itu, 38 berstatus DIPUTUSKAN. PO perlu menentukan cakupan tombol lanjutan, situs dan panel. Blok “USULAN, OQ-121” di SEC-009 terpisah dari lima kriteria OQ-116. Contoh uji menerima command pada detik 0, 2, 4, 6 dan 8, menolak pada detik 9 dengan sisa 1 detik, lalu menerima lagi tepat pada detik 10.
- **FR-143** memuat dua OPEN QUESTION baru tanpa ID. Untuk menguji pendapatan per profesi, perlu diketahui cara mengelompokkan pemain yang berpindah profesi, penerimaan akun yang tidak bekerja dan hasil saat pembagi nol. Untuk menguji harga pasar, perlu ditentukan sampel, pengelompokan barang dan pembobotan per unit atau paket. Keduanya menghalangi penetapan hasil uji lengkap menurut pemeriksaan ini. Register tidak diubah sesuai brief.
- **[CR-010](../../15-change-requests/CR-010-alat-gabungan-dan-blokir-penawar.md)** menunggu keputusan atas teks GAME-580 dan GAME-821. OQ-118 dan OQ-119 sudah diputuskan. Biaya nol untuk hasil tanpa tahap merupakan tambahan Claude yang belum disetujui. Empat blok kriteria bersyarat pada FR-088 dan FR-117 masuk hitungan di bawah. GDD 1.5 tetap berlaku.
- OQ-120 menunggu Phase 7. Rumus harga acuan tidak berubah. Tidak ada simulasi, pengujian produk, penetapan lingkup rilis atau keputusan gate dalam tugas ini.

### Pemeriksaan silang dan alasan perubahan

Pemeriksaan mencakup FR-001–152, NFR-001–008, SEC-001–009 dan UC-001–021. Codex membandingkan ID, sumber, kriteria, hasil lintas kanal, penerima, jatah, tenggat dan pengecualian. Perbandingan blok sebelum dan sesudah penyuntingan menunjukkan tujuh FR berubah. Isi 145 FR lainnya tetap identik.

| FR | Alasan dan pemeriksaan |
|---|---|
| FR-005 | Ganti rujukan sementara ke kontrol otorisasi dengan SEC-003 untuk pencabutan izin dan akses tanpa hak (UC-019). |
| FR-046 | Selaraskan pemberian bonus aman pada tenggat dengan FR-007 dan GAME-235. Cerita selesai, tetapi bonus menunggu sampai semua pembatasan berakhir. |
| FR-061 | Pisahkan pola sesi GAME-371 dari jatah command SEC-009. Penolakan tetap masuk statistik FR-149 dan audit SEC-005. |
| FR-088 | OQ-118 dan UC-004 menguji satu resep menurut warisan GAME-290, termasuk penyusutan karena pemakaian. Pisahkan kasus tanpa tahap. |
| FR-104 | Bedakan waktu klaim GAME-705 dari profesi penerima saat target tercapai menurut FR-068. Hadiah hari pertama FR-107 memakai profesi saat klaim. |
| FR-117 | OQ-119 dan UC-003 membedakan blokir penawar sebelum tenggat, blokir penjual dan lelang tertunda pada tenggat (GAME-542/543/821, FR-080–081, SEC-008). |
| FR-143 | OQ-117 dan UC-010 menguji batas 7 hari permainan, akun lintas server dan perpindahan profesi. FR-041 tetap memakai jendela penyeimbang profesi. |

SRS §4 membedakan pembelian biasa di kedua kanal dari praktik di Discord (FR-009/075, UC-009). Katalog memperjelas prasyarat penarikan kelebihan stok pada UC-013 dan status awal kedua arah maintenance pada UC-017. Tidak ada blok GIVEN–WHEN–THEN yang identik. Pemeriksaan yang serupa tetap dipisahkan bila hasil berbeda, misalnya persetujuan staf FR-006 dan cakupan konfirmasi SEC-004, atau penerapan jeda FR-121 dan hak mengubahnya FR-144. NFR-003 memakai hasil NFR-001 dan NFR-002 pada beban yang sama tanpa target beban baru.

### Playbook Phase 3 §K

| Butir | Keadaan | Bukti |
|---|---|---|
| K1 · GAME dalam MVP memiliki FR | Cakupan awal terbukti, lingkup belum dikunci | Semua 533 aturan aktif di luar Bab 13 memiliki FR. GAME-015/488 DEPRECATED. GAME-481–487 dan GAME-489–490 draf Post-MVP. Pembagian rilis menunggu Phase 4. |
| K2 · Fitur panel memiliki FR | Terpetakan | RTM bagian Web admin dan Alur panel menghubungkan 12 fungsi OQ-005/OQ-007 ke FR-005–006 dan FR-143–152 serta UC-010–021. |
| K3 · Kriteria dapat diotomasi | Sebagian | 152 FR memiliki 766 blok GIVEN–WHEN–THEN. Hasil uji FR-143 belum lengkap. Empat blok menunggu CR-010. Contoh pembanding Phase 7 yang belum tersedia ialah OQ-082 pada FR-044 dan OQ-114 pada FR-136. |
| K4 · Sumber setiap FR | Terbukti secara struktural | 140 FR permainan merujuk GAME. Semua 12 FR panel merujuk OQ-005/OQ-007. FR-005/006 juga menautkan aturan moderasi. Tidak ada selisih sumber dua arah. |
| K5 · Ambang NFR | Tertulis | SRS §5 memuat 8 ambang dan 8 cara verifikasi. OQ-117 menetapkan 1 jam untuk NFR-001–003. |
| K6 · Cakupan SEC | Lima bidang tertulis, rincian laju belum lengkap | 24 blok uji. SEC-001–002 autentikasi, SEC-003–004 otorisasi, SEC-005–006 audit, SEC-007–008 integritas, SEC-009 laju. OQ-121 terbuka. |
| K7 · Aturan lintas fitur | Tertulis | SRS §7 memisahkan 13 aturan beserta sumber dan FR terkait. |
| K8 · Konflik dan duplikasi | Diperiksa, perlu tinjauan terpisah | Lihat tabel perubahan dan pemeriksaan silang di atas. Tidak ditemukan pertentangan lain pada kriteria yang sudah diputuskan. FR-143 dan teks bersyarat belum dapat dinilai penuh. |
| K9 · Kelengkapan RTM | Pemetaan awal lengkap, konfirmasi MVP tertunda | Himpunan 544 ID unik sama dengan Rule Index 1.5. Sebanyak 869 pasangan unik GAME dan FR cocok dari kedua arah, termasuk GAME-290 ke FR-088 dan GAME-542 ke FR-117. Semua sumber panel cocok dan tidak ada fungsi panel tanpa FR. |

### Playbook Phase 3 §O

| Butir | Keadaan | Bukti |
|---|---|---|
| O1 · Baseline SRS | Belum | Ketiga dokumen masih Review. Persetujuan 1.0 dan System Constraints Register menurut §L menunggu PO. |
| O2 · ID, kriteria dan sumber FR | Struktur lengkap | 152 ID unik, tanpa FR kosong atau tanpa sumber. Batas otomatisasi ada di K3. |
| O3 · Ambang terukur | Tertulis, belum diuji | SRS §5 mencakup p95, beban, kehilangan atau duplikasi nilai, deteksi gangguan, cakupan uji, ketersediaan dan ukuran serta keutuhan log. Metode posisi p95 dan penggabungan waktu gangguan merupakan usulan verifikasi. |
| O4 · SEC dan Anti-Exploit Rules | Sebagian | RTM Bab 22 memetakan GAME-841–849. Periksa hak berulang FR-041/074/103/110/124, saldo FR-019/098, paket FR-112, ikatan FR-122 dan koreksi FR-123 bersama SEC-005–008. SEC-009 menunggu cakupan OQ-121. |
| O5 · RTM lengkap untuk MVP | Konfirmasi tertunda | K1, K2 dan K9 membuktikan tautan awal. Satu tautan belum membuktikan seluruh rincian aturan atau pilihan rilis. |
| O6 · System Constraints | Tertulis | SRS §8 memuat batas command, respons, embed, komponen, laju dan izin Discord, serta batas operasi, anggaran, kapasitas dan waktu. |
| O7 · Tidak ada pertentangan | Belum dikonfirmasi | K8 mencatat koreksi dan batas pemeriksaan. Tinjauan Claude dan validasi maksud oleh PO masih diperlukan. |
| O8 · OQ blocking jatuh tempo | Belum | OQ-121 terbuka. Dua pertanyaan FR-143 di atas belum masuk register. |

Menurut [Playbook Phase 3 §P](../../00-project/OS-PLAYBOOK-001_v2.3.md), syarat baseline 1.0 belum terpenuhi. Bab 13 ditandai terpisah tanpa ketergantungan MVP. Persoalan panel dan laju belum dapat dianggap sebagai pengecualian non-MVP. Keputusan G2 tetap pada PO.

### Tindak lanjut [TASK-034](TASK-034-review-cr-005.md#hasil)

| Temuan | Keadaan |
|---|---|
| T3 · Perawatan tertahan | Terbuka untuk Phase 7. FR-054–057 memeriksa urutan bonus. Sebelum parameter disetujui, buktikan tiap kelompok yang dapat diaktifkan bisa mencapai resep tanpa bonus biasa. |
| T4 · Kapasitas | Belum aktif karena OQ-041 memulai tanpa batas. OQ-081 tetap terbuka sebelum kapasitas dibatasi. Periksa pemulihan FR-025 saat semua tempat terikat menurut FR-026. |
| T5 · Urutan ikatan | FR-026/076 dan UC-009 membedakan stok bebas, konfirmasi dan pengikatan. Koreksi redaksi Loop 001 masih menunggu revisi Loop. |
| T6 · Perlindungan rumah | OQ-004 sudah ditutup melalui GAME-648/655. FR-101 menguji perlindungan. Rujukan lama di Loop 001 masih menunggu koreksi redaksi. |

## Tinjauan Claude (2026-12-31)

Diterima dengan satu koreksi.

- Pemeriksaan ulang dengan skrip sendiri: 152 FR, 766 blok, 544 ID di GDD dan RTM, 869 pasangan GAME dan FR yang cocok dua arah. Semua perubahan teks SRS dan OS-SRS-002 dibaca.
- Koreksi: catatan OQ-116 di register terlalu luas, sehingga SEC-009 membebaskan command yang ditolak karena syarat permainan dari jatah. Akibatnya command gagal dapat dikirim tanpa batas. Penolakan yang tidak memakai jatah hanya penolakan karena batas itu sendiri. Perbaikannya masuk TASK-049.
- PO menyetujui OQ-121 dan CR-010 setelah tugas ini berjalan. Kedua OPEN QUESTION FR-143 dicatat sebagai OQ-122 dan OQ-123.
