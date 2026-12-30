# TASK-044: FR untuk Bab 21–25 dan panel admin (moderasi, anti-exploit, temuan, boss, Mahakarya)

- Dibuat oleh: Claude
- Tanggal: 2026-12-30
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Done

## Instruksi PO (2026-12-30 20:26)
"Gambarnya nanti dulu, kita lanjutkan yang lain, jangan bahas gambar hingga saya mention". Claude menafsirkannya sebagai melanjutkan langkah berikutnya di HANDOFF, yaitu penurunan FR per modul.

## Fase dan batas
Fase aktif: Phase 3. Jangan menambah fitur di luar GDD, menetapkan angka ekonomi atau ambang NFR, menentukan lingkup MVP, menyebut solusi teknis, atau menulis kode.

## Tujuan
Setiap aturan aktif di Bab 21–25 dan setiap baris web admin di RTM memiliki sedikitnya satu FR yang dapat diuji, atau dicatat tidak dapat diturunkan beserta alasannya. SRS dan RTM naik ke 0.9.

## Dokumen input
- Playbook `docs/00-project/OS-PLAYBOOK-001_v2.3.md` Phase 3 (baris 572–681)
- `docs/02-gdd/21-moderation.md` s.d. `25-mahakarya.md`, dan aturan bab lain yang dirujuk langsung
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md` dan `OS-RTM-001_Requirement-Traceability-Matrix.md`
- `docs/ai/tasks/TASK-042-fr-bab-14-20.md` bagian Tinjauan Claude
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md` baris OQ-074 s.d. OQ-098, serta OQ-005, OQ-007, OQ-013 dan OQ-021 untuk panel admin

## Batasan
- Baca teks lengkap aturan di bab, bukan ringkasan Rule Index.
- Kelompokkan aturan menurut perilaku sistem. Satu FR boleh menguji beberapa aturan. Jangan membuat satu FR per aturan secara mekanis dan jangan menyalin narasi GDD.
- Setiap aturan pada baris Sumber harus benar-benar diuji oleh kriteria FR itu. Bila FR lama sudah menguji suatu aspek, rujuk FR itu dan tulis hanya aspek yang belum tercakup.
- Buat blok kriteria pendek, satu perilaku yang diamati per blok, mencakup keberhasilan, penolakan tanpa efek, dan permintaan serentak atau kirim ulang bila nilai berubah.
- Aturan yang memuat USULAN tetap diturunkan dan ditandai. Aturan yang bergantung pada OQ terbuka ditandai dengan ID OQ-nya.
- Lanjutkan nomor dari FR-115. Teks FR-001 s.d. FR-114 di luar penyelarasan CR-008, §5 dan §6 tidak diubah. Bila ada yang keliru atau bertentangan, catat di Hasil.
- Aturan yang kurang lengkap ditulis sebagai OPEN QUESTION di Hasil, bukan diisi sendiri. Pada setiap pertanyaan, bedakan yang menghalangi G2 dari yang baru diperlukan di Phase 7. Saran di register yang belum bertanda DIPUTUSKAN bukan keputusan PO. CR-008 sudah Approved dan GDD menjadi 1.4. Selaraskan hanya FR lama yang terkait aturan CR-008 (OQ-078, OQ-079, OQ-080, OQ-083, OQ-085, OQ-086), termasuk rujukan versi di SRS dan RTM. Sebutkan setiap FR yang berubah di Hasil.
- Cakupan catatan aktivitas mengikuti OQ-075. Lingkup rilis boss menunggu OQ-051.
- Jangan mengubah GDD, Rule Index, Loop, CR atau register. Jangan menjalankan Git atau simulasi. Jangan menyentuh `drafts/` dan brief TASK-007 s.d. TASK-020. Jangan membagi tugas ini lagi.
- Simpan setelah setiap bab selesai, supaya hasilnya tetap ada bila batas pemakaian habis.

## Output yang diharapkan
- SRS 0.9 dengan FR baru di §4, dan RTM 0.9 dengan tautan serta hitungan cakupan yang dihitung dari berkas.
- Bagian Hasil: jumlah FR dan blok per bab, aturan yang tidak diturunkan beserta alasannya, konflik, dan OPEN QUESTION.

## Kriteria selesai
- [x] Semua ID aktif Bab 21–25 dan baris web admin tertaut ke FR atau tercatat beserta alasannya.
- [x] Relasi sumber dan FR cocok dua arah, 543 ID lengkap dan unik, FR-001 s.d. FR-114 tetap identik kecuali yang diselaraskan dengan CR-008.
- [x] Tidak ada FR yang saling bertentangan atau duplikat dengan FR lain.
- [x] HANDOFF diperbarui.

---

## Hasil

Codex menyelesaikan penurunan FR dan penyelarasan CR-008 pada 2026-12-30. Claude menyusun brief. SRS dan RTM 0.9 berstatus Review. Tinjauan Claude atas TASK-044 belum berlangsung.

### Cakupan

Hitungan berasal dari baris Sumber dan blok GIVEN–WHEN–THEN di SRS serta baris RTM. Setiap FR dihitung sekali pada bab utama. FR-139 juga menguji GAME-914 dan GAME-941. Kolom tautan pertama membandingkan dengan versi 0.8.

| Bab atau fungsi | Sumber tertaut | Tautan pertama | Rentang baru | FR baru | Blok baru |
|---|---:|---:|---|---:|---:|
| 21 Moderasi | 24/24 | 12 | FR-115–121 | 7 | 29 |
| 22 Anti-exploit | 9/9 | 3 | FR-122–124 | 3 | 8 |
| 23 Temuan | 19/19 | 18 | FR-125–129 | 5 | 22 |
| 24 Boss | 23/23 | 18 | FR-130–136 | 7 | 27 |
| 25 Mahakarya | 16/16 | 11 | FR-137–142 | 6 | 19 |
| Web admin | 12/12 | 10 | FR-143–152 | 10 | 29 |
| Total | 91 aturan dan 12 fungsi | 62 aturan dan 10 fungsi | FR-115–152 | 38 | 134 |

Tidak ada aturan aktif Bab 21–25 atau fungsi admin yang seluruhnya gagal diturunkan. GAME-841–845 sudah diuji oleh FR-074/103/110, FR-041, FR-098, FR-019 dan FR-112 masing-masing. FR-005 dan FR-006 tetap menguji riwayat ledger dan pengaman administratif. Status Awal di RTM menunjukkan cakupan sedikitnya satu aspek. Pertanyaan di bawah membatasi cakupan itu.

Berkas yang berubah hanya [OS-SRS-001](../../03-requirements/OS-SRS-001_Software-Requirements-Specification.md), [OS-RTM-001](../../03-requirements/OS-RTM-001_Requirement-Traceability-Matrix.md), brief ini dan [HANDOFF](../HANDOFF.md).

### Penyelarasan CR-008

| Keputusan | FR lama yang berubah | Perubahan |
|---|---|---|
| OQ-078, GAME-018 | FR-015 | Batas setahun sejak perubahan terakhir, termasuk saat tahun kalender berganti. |
| OQ-079, GAME-059 | FR-018, FR-021, FR-061, FR-088 | Pembeli cukup menyediakan harga yang disepakati. Penjual menanggung `BIAYA_TRANSFER` pada kedua tarif pasar. |
| OQ-080, GAME-178 | FR-037, FR-053, FR-066 | Perbaikan mandiri tidak mencapai daya tahan maksimum, termasuk dengan potongan biaya. FR-038 sudah menguji pemulihan penuh oleh profesi. |
| OQ-083, GAME-233/234 | FR-046 | Peluang tanpa kit, larangan memakai kit serta jenis dan cabang bonus graf, termasuk jalur pertama untuk perlengkapan dan struktur. |
| OQ-085, GAME-686 | FR-070, FR-102 | Kemajuan dua cabang level 50 tersimpan. Ujian level 100 memakai satu hasil lanjutan tiap profesi bersama pekerjaan ujian. |
| OQ-086, GAME-458 | FR-071, FR-102, FR-104 | EXP profesi terus tersimpan setelah Legendary tanpa level atau manfaat tambahan. |

### Pemeriksaan dan konflik

- Pembacaan ulang menemukan 543 ID unik yang sama pada 25 bab, Rule Index dan RTM. Seluruh 532 ID yang dapat ditelaah tertaut. GAME-015 dan GAME-488 berstatus DEPRECATED. Sembilan ID Bab 13 tetap draf Post-MVP, menunggu OQ-003 dan CR.
- FR-001–152 berurutan dengan 713 blok, terdiri atas 570 blok awal, kenaikan bersih sembilan blok dari CR-008 dan 134 blok baru. Seluruh 852 pasangan GAME dan FR unik cocok dua arah. Dua belas baris admin cocok dengan dua belas FR bersumber OQ-005/OQ-007. Tidak ada blok identik atau FR tanpa sumber, prioritas dan kriteria.
- Perbandingan teks dengan salinan awal di sesi ini menemukan hanya 13 FR lama di tabel yang berubah. Sebanyak 101 FR lama lainnya dan §5 hingga akhir SRS identik. Label USULAN pada FR-009–142 cocok dengan teks bab. FR-002–004 dan FR-006–008 sudah merujuk aturan berlabel USULAN tanpa baris khusus itu sejak versi sebelumnya. Batas brief mempertahankan format awalnya.
- Tidak ditemukan pertentangan atau duplikasi fungsi pada bagian yang diturunkan. FR-117 membatalkan lelang milik akun yang diblokir permanen sebelum penutupan. FR-081 menguji akhir lelang biasa. OQ-090 masih terbuka untuk pembekuan saat penutupan. FR-120 membedakan pemulihan oleh staf dari transaksi pemain selama pembekuan. FR-121 mempertahankan pengecualian `JEDA_EVENT` tanpa menganggap pengubahannya tersedia di web.
- Register OQ-079 menyebut GAME-042 dan GAME-059 diperjelas. Daftar perubahan CR-008 dan teks GDD menempatkan beban biaya penjual secara eksplisit di GAME-059. GAME-042 tetap umum dan konsisten dengan hasil itu.
- FR-134 memisahkan bahan wajib dan barang tambahan. FR-139 menguji jalur tanpa boss atau temuan. FR-140 memisahkan hasil karya dari EXP achievement FR-108. Sumber admin tetap keputusan OQ-005/OQ-007, dengan pengujian lintas fungsi menurut OQ-075.

### OPEN QUESTION sebelum G2

Blocking: Ya untuk perilaku berikut yang belum dapat diuji secara lengkap. Pilihan di tabel adalah bahan keputusan PO. Tidak ada jawaban atau ID register baru.

| OPEN QUESTION | Konteks | Pilihan yang perlu dibedakan | Dampak |
|---|---|---|---|
| Bagaimana mengukur masa tunggu hadiah ulang tahun dan batas perubahan pada tanggal kabisat? | GAME-018, FR-015, catatan CR-008 | Hari permainan atau waktu penuh untuk masa tunggu. Tetapkan titik genap setahun bila tanggal asal tidak ada tahun berikutnya. | Hak hadiah atau izin mengganti tanggal dapat terbuka pada waktu berbeda. |
| Bagaimana melunasi harga langsung yang sama dengan atau lebih rendah dari biaya penjual? | GAME-042/059/565, FR-018/021 | Tolak menurut batas harga atau periksa kewajiban bersih penjual, termasuk kasus hasil nol. | Harga bulat positif belum menjamin saldo penjual cukup. |
| Siapa menerima keluhan dan banding ketika hanya pemilik bot yang bertugas, dan apa akibat banding dikabulkan? | Bab 21, GAME-818/822, FR-118 | Bedakan nol moderator dari satu moderator. Tentukan penerima dan apakah keputusan mengubah sisa sanksi serta urutan pelanggaran. | Kasus dapat tidak tertangani atau memengaruhi sanksi berikutnya secara keliru. |
| Kapan sanksi berakhir dan bagaimana menangani pelanggaran berikutnya bila pemilik tidak memblokir? | GAME-805/806/824, FR-116 | Durasi penuh sejak keputusan atau batas hari permainan. Tentukan apakah sanksi sementara masih berlaku setelah eskalasi. | Akhir pembatasan dan hak bertransaksi belum pasti pada kasus ini. |
| Bagaimana jeda berlaku pada beberapa pengelola dan pada perubahan saat jeda sudah berjalan? | GAME-820/823, FR-086/121 | Jeda bersama atau per pengelola. Gunakan jeda baru untuk masa tunggu berjalan atau setelah event berikutnya. | Waktu pemasangan dan jumlah permintaan yang dapat aktif berbeda. |
| Dari mana jenis dan cabang hasil temuan ditentukan? | GAME-907/918, FR-129 | Hasil ditetapkan saat muncul atau saat klaim. Bedakan penentuan oleh sistem dari pilihan pemain. | Kategori sah sudah diketahui, tetapi hasil untuk satu kemunculan belum dapat dipastikan. |
| Bagaimana party memulai pertarungan dan apa akibatnya bila sudah lengkap tetapi belum mulai saat batas waktu? | GAME-949/951, FR-130 | Mulai saat semua siap atau dengan tindakan lanjutan. Tentukan pihak yang dapat memulai dan batas berlakunya persetujuan. | Peserta dapat kehilangan biaya atau tertahan dalam party. |
| Bagaimana satu hasil party memperhitungkan mutu dan tambahan peluang tiap anggota? | GAME-945/946/950, FR-133 | Gabungkan pengaruh per anggota atau nilai bersama. Tetapkan perlakuan saat tambahan mencapai batas peluang. | Anggota dengan riwayat berbeda belum memiliki satu peluang menang yang dapat diverifikasi. |
| Bagaimana menghitung bagian hadiah party dan undian barang tambahan? | GAME-935/944/947–950, FR-134/136 | Bedakan jumlah per anggota dari total yang dibagi rata dan undian bersama dari undian per anggota. Tentukan perlakuan bila jumlah tidak habis dibagi. | Satu barang tambahan dapat bertentangan dengan bagian sama. Jumlah barang yang terbit belum pasti. |
| Apakah pembuatan Mahakarya memakai energi, jeda dan efek barang terpasang selain penghematan? | GAME-149/153/154/379/970, FR-033/058/140 | Masukkan ke pekerjaan yang memakai energi, jeda atau keausan barang terpasang, atau batasi pada biaya Bab 25. | Biaya, peluang mutu dan EXP tambahan dapat berbeda. Penghematan bahan sudah dilarang. |
| Indikator ekonomi dan statistik pemain apa yang tampil di panel? | OQ-007/075, FR-143/149 | Tentukan ukuran, periode, sumber pembanding dan letak jumlah pemakaian perintah sepanjang waktu. | Hasil panel belum dapat dibandingkan dengan angka acuan yang disepakati. |
| Pengaturan apa yang dapat dibaca dan diubah melalui konfigurasi admin? | OQ-007/011, FR-144 | Bedakan daftar yang dapat dibaca dari daftar yang dapat diubah serta waktu mulai berlakunya. | Uji perubahan sah belum memiliki satu pengaturan pasti. OQ-011 tetap mengikuti tenggat register. |
| Apa yang dibatasi selama maintenance? | OQ-007, FR-150 | Bedakan akses baca, aksi baru, penyelesaian tertunda dan tenggat pada bot serta situs. | Pergantian status saja belum menentukan nasib transaksi berjalan. |
| Apa kunci pencarian dan isi profil admin? | OQ-007/013, FR-151 | Pencocokan identitas tepat atau nama yang dapat sama. Tentukan informasi yang tersedia di luar profil publik. | Hasil pencarian dan batas keterbukaan data belum dapat diuji lengkap. |
| Dari mana alasan penolakan perdagangan dan ajakan berasal? | OQ-075, SRS §4 dan §6 | Alasan sistem atau isian pemain, dibedakan menurut pihak yang menolak. | Keberadaan alasan wajib, tetapi isi yang sah belum pasti. |

### OPEN QUESTION untuk Phase 7

Blocking: Tidak untuk G2. Pertanyaan ini diperlukan sebelum menilai parameter.

| OPEN QUESTION | Konteks | Pilihan yang perlu dibedakan | Dampak |
|---|---|---|---|
| Bagaimana membandingkan laju hadiah solo dan party, termasuk arti sedikit lebih lambat? | GAME-947/948, FR-136 | Bandingkan bahan dan barang berefek per jenis atau dengan ukuran gabungan yang disepakati, pada biaya per peserta yang sama. Tetapkan selisih yang dapat diterima. | Rata-rata lebih tinggi saja belum membuktikan bahwa solo tetap dekat. |
| Bagaimana mengukur kelangkaan potret dan sebaran jenis temuan? | GAME-907/919, FR-129 | Bandingkan tingkat per klaim dengan jumlah yang terbit lintas server per bulan dan pasokan tiap kategori. | Peluang kecil per klaim belum membatasi jumlah barang yang beredar. |

### Asumsi dan tindak lanjut

Prioritas Must adalah usulan untuk pengujian. Uji memakai akun dan pembuat tercatat, keputusan staf yang diberikan sebagai kondisi awal, serta undian terkendali. Uji kapasitas hanya berlaku bila pembatasan diberlakukan (OQ-041). Bila kelak dibatasi, tentukan pula apakah ruang hadiah opsional boss diperiksa untuk seluruh kemungkinan atau hasil aktual sebelum biaya dipakai (GAME-939). OQ-030 tetap terbuka untuk independensi akun. Lingkup rilis situs, cabang, boss dan temuan mengikuti OQ-021, OQ-034, OQ-051 dan OQ-054.

Claude perlu meninjau hasil dalam sesi terpisah dan memilah pertanyaan untuk PO. OQ-077 dan OQ-088–096 tetap terbuka sebelum G2. SEC, OS-SRS-002 dan keputusan gate berada di luar brief. Pemeriksaan ini menilai dokumen. Tidak ada implementasi, simulasi, operasi Git atau perubahan register.

## Tinjauan Claude

Ditinjau pada 2026-12-30. Diterima.

- Hitungan diulang dengan skrip sendiri: 152 FR berurutan, 713 blok, 852 pasangan GAME dan FR yang cocok dua arah, 543 ID. Tidak ada aturan aktif yang tertinggal, dan kedua belas baris admin tertaut.
- Hanya 13 FR lama yang berubah dan semuanya terkait CR-008. Teks §5 hingga akhir SRS identik dengan salinan sebelum tugas.
- FR-115 s.d. FR-152 dibaca dan dibandingkan dengan teks aturan Bab 21–25. Tidak ditemukan pertentangan.
- Lima belas pertanyaan sebelum G2 dicatat sebagai OQ-099 s.d. OQ-113 beserta saran Claude. Dua pertanyaan Phase 7 dicatat sebagai OQ-114 dan OQ-115. Belum ada yang diputuskan PO.
