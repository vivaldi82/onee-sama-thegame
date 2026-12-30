# TASK-041: FR untuk Bab 06–12 (profesi, pengumpulan, produksi, resep, energi, efek, progres)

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
Setiap aturan aktif di Bab 06–12 memiliki sedikitnya satu FR yang dapat diuji, atau dicatat tidak dapat diturunkan beserta alasannya. SRS dan RTM naik ke 0.7.

## Dokumen input
- Playbook `docs/00-project/OS-PLAYBOOK-001_v2.3.md` Phase 3 (baris 572–681)
- `docs/02-gdd/06-job.md` s.d. `12-progression.md`, dan aturan bab lain yang dirujuk langsung
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md` dan `OS-RTM-001_Requirement-Traceability-Matrix.md`
- `docs/ai/tasks/TASK-034-review-cr-005.md` T3
- `docs/ai/tasks/TASK-040-fr-bab-01-05.md` bagian Tinjauan Claude
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md` baris OQ-074 s.d. OQ-081

## Batasan
- Baca teks lengkap aturan di bab, bukan ringkasan Rule Index.
- Kelompokkan aturan menurut perilaku sistem. Satu FR boleh menguji beberapa aturan. Jangan membuat satu FR per aturan secara mekanis dan jangan menyalin narasi GDD.
- Setiap aturan pada baris Sumber harus benar-benar diuji oleh kriteria FR itu. Bila FR lama sudah menguji suatu aspek, rujuk FR itu dan tulis hanya aspek yang belum tercakup.
- Buat blok kriteria pendek, satu perilaku yang diamati per blok, mencakup keberhasilan, penolakan tanpa efek, dan permintaan serentak atau kirim ulang bila nilai berubah.
- Aturan yang memuat USULAN tetap diturunkan dan ditandai. Aturan yang bergantung pada OQ terbuka ditandai dengan ID OQ-nya.
- Lanjutkan nomor dari FR-040. Teks FR-001 s.d. FR-039, §5 dan §6 tidak diubah. Bila ada yang keliru atau bertentangan, catat di Hasil.
- Aturan yang kurang lengkap ditulis sebagai OPEN QUESTION di Hasil, bukan diisi sendiri.
- Jangan mengubah GDD, Rule Index, Loop, CR atau register. Jangan menjalankan Git atau simulasi. Jangan menyentuh `drafts/` dan brief TASK-007 s.d. TASK-020. Jangan membagi tugas ini lagi.
- Simpan setelah setiap bab selesai, supaya hasilnya tetap ada bila batas pemakaian habis.

## Output yang diharapkan
- SRS 0.7 dengan FR baru di §4, dan RTM 0.7 dengan tautan serta hitungan cakupan yang dihitung dari berkas.
- Bagian Hasil: jumlah FR dan blok per bab, aturan yang tidak diturunkan beserta alasannya, konflik, dan OPEN QUESTION.

## Kriteria selesai
- [x] Semua ID aktif Bab 06–12 tertaut ke FR atau tercatat beserta alasannya.
- [x] Relasi sumber dan FR cocok dua arah, 543 ID lengkap dan unik, FR-001 s.d. FR-039 tetap identik.
- [x] Tidak ada FR yang saling bertentangan atau duplikat dengan FR lain.
- [x] HANDOFF diperbarui.

---

## Hasil

Codex menyelesaikan penurunan FR pada 2026-12-30. Claude menyusun brief dan belum meninjau hasil ini. SRS dan RTM 0.7 berstatus Working Draft.

### Cakupan

Setiap FR baru dihitung sekali pada bab utama, termasuk bila kriterianya menguji aturan dari beberapa bab. Kolom aturan menghitung ID unik di bab asal. Kolom terakhir menghitung aturan yang belum memiliki FR pada 0.6.

| Bab | Aturan aktif tertaut | Rentang FR baru | Jumlah FR baru | Blok GIVEN–WHEN–THEN baru | ID baru tertaut |
|---|---:|---|---:|---:|---:|
| 06 Profesi | 40/40 | FR-040–046 | 7 | 28 | 15 |
| 07 Pengumpulan | 14/14 | FR-047–048 | 2 | 9 | 8 |
| 08 Produksi | 16/16 | FR-049–050 | 2 | 8 | 1 |
| 09 Resep | 29/29 | FR-051–057 | 7 | 32 | 19 |
| 10 Jeda dan energi | 21/21 | FR-058–062 | 5 | 22 | 15 |
| 11 Efek | 16/16 | FR-063–067 | 5 | 21 | 5 |
| 12 Progres | 34/34 | FR-068–076 | 9 | 50 | 15 |
| Total | 170/170 | FR-040–076 | 37 | 170 | 78 |

Tidak ada aturan aktif Bab 06–12 tanpa FR. Sebanyak 92 sudah memiliki tautan awal pada 0.6. Selain 78 tautan pertama pada bab tugas, 21 ID bab lain mendapat tautan pertama dari kriteria lintas bab. Status Awal hanya membuktikan adanya aspek yang diuji. Rincian yang belum dapat diturunkan tercantum di bawah.

Berkas berubah hanya [OS-SRS-001](../../03-requirements/OS-SRS-001_Software-Requirements-Specification.md), [OS-RTM-001](../../03-requirements/OS-RTM-001_Requirement-Traceability-Matrix.md), brief ini dan [HANDOFF](../HANDOFF.md). Pada RTM, pemisah kosong sebelum FR pertama di kolom Requirement ikut dihapus. Bagian web admin tetap identik.

### Bukti pemeriksaan dan konflik

- Pembacaan ulang berkas menghasilkan 76 FR berurutan dan 406 blok. Seluruh blok memiliki kondisi, aksi dan hasil. Tidak ada blok identik. Label USULAN pada setiap FR baru cocok dengan teks bab untuk semua ID pada baris Sumber.
- Himpunan ID di 25 bab, Rule Index dan RTM sama, masing-masing 543 unik. Seluruh 556 pasangan GAME dan FR cocok dua arah tanpa pengulangan. Dari 532 aturan yang dapat ditelaah, 382 berstatus Awal dan 150 Belum. Dua DEPRECATED dan sembilan draf Post-MVP tetap terpisah.
- Perbandingan teks dengan salinan awal sesi menunjukkan FR-001–039 dan §5 hingga akhir SRS identik. Peninjauan isi tidak menemukan FR yang menduplikasi atau menentang FR lain. FR-007 tetap mengatur penahanan bonus kedua jenis cerita. FR-046 hanya merinci hasil graf. FR-008 tetap mengecualikan EXP resep tambahan Builder. FR-057 dan FR-074 membedakan tambahan per resep dari kemajuan per aksi.
- GAME-413 melarang perubahan uang oleh efek, sedangkan GAME-406 secara khusus mengurangi biaya perbaikan mandiri. FR-066 mengikuti diskon eksplisit FR-029 dan membandingkan imbalan uang secara terpisah. GAME-444 menyebut profesi aktif. Untuk hadiah tertunda, FR-068 memakai waktu pencapaian target menurut GAME-705. Keduanya perlu diperhatikan saat tinjauan.
- FR-044 dan FR-072 menguji sasaran parameter Phase 7. GAME-231 belum memberikan ukuran untuk menilai ciri pasar secara mutlak. GAME-462 belum membuktikan durasi aktual. FR-055 mencatat T3 dari TASK-034. Bila setiap resep kelompok selalu menghasilkan tambahan biasa, paket telah habis tetapi perawatan tidak pernah terpakai. Belum ada kesimpulan tentang parameter nyata.
- Asumsi pengujian mengikuti draf sebelumnya. Prioritas Must masih usulan. Kasus serentak memakai aksi yang masing-masing sah bila dijalankan sendiri, kecuali ketika penolakan memang diuji. Besaran uji bersifat simbolis. FR-067 hanya berlaku bila ada sumber debuff. Tidak ada keputusan rilis, angka baru, perubahan register, simulasi, kode fitur atau operasi Git.

### OPEN QUESTION

Pertanyaan berikut belum diberi ID. Claude perlu meninjau dan meneruskannya kepada PO. OQ-012, OQ-030, OQ-034 dan OQ-051 tetap mengikuti register. OQ-077–080 tetap terbuka sebelum G2. OQ-081 bersyarat bila kapasitas kelak dibatasi.

```text
OPEN QUESTION: Bagaimana selisih pendapatan per energi dan ciri pasar tiap profesi diukur?
Context : GAME-231, FR-044. Perbandingan harus mencakup seluruh produk tambahan Builder, tetapi penyebut persentase, periode dan ukuran cepat laku atau jarang dibeli ulang belum ditetapkan.
Blocking: Ya untuk penilaian parameter Phase 7.
Options : Bandingkan rentang terhadap rata-rata atau terhadap pendapatan terendah, lalu tetapkan periode dan pembanding untuk ciri tiap profesi.
Impact  : Data yang sama dapat memberi hasil berbeda terhadap TOLERANSI_PENDAPATAN.
```

```text
OPEN QUESTION: Bagaimana cerita graf menentukan peluang sukses pilihan berisiko serta jenis dan cabang bahan bonus?
Context : GAME-232–236, FR-046. PELUANG_KEJADIAN mengatur kemunculan. Peluang dengan dan tanpa kit hanya disebut untuk work. Kategori bonus graf diketahui, termasuk ketika hasil asal berupa alat.
Blocking: Ya untuk memilih hadiah konkret dan menguji petunjuk risiko graf.
Options : Kaitkan peluang dan hadiah dengan pekerjaan asal atau dengan cerita yang muncul.
Impact  : Petunjuk peluang dan pasokan tiap cabang dapat berbeda.
```

```text
OPEN QUESTION: Apa yang terjadi pada bonus barang cerita bila persediaan penuh saat jawaban, tenggat atau pencabutan pembatasan?
Context : GAME-235/238/248, FR-007/025/046. Pemeriksaan sebelum undian dengan kit sudah jelas. Hasil pekerjaan graf telah diterima sebelum bonus graf muncul.
Blocking: Tidak selama kapasitas tanpa batas. Ya sebelum batas berlaku.
Options : Tentukan kapan ruang harus tersedia atau kapan bonus tertunda boleh diterima.
Impact  : Hak aman dapat hilang atau diterbitkan berulang saat pemain mencoba kembali. OQ-081 membahas hasil dasar.
```

```text
OPEN QUESTION: Bagaimana pekerjaan ujian bertahap dan pasokan tambahan ujian terakhir diselesaikan?
Context : GAME-449/452/460/461/686/694, FR-060/070. Level 50 meminta kedua cabang. Level 100 meminta pekerjaan tingkat 3 serta hasil lanjutan lima profesi tanpa rincian jumlah, tingkat tiap pasokan tambahan dan pemakaiannya.
Blocking: Ya untuk biaya, kemajuan parsial dan pemeriksaan stok ujian lengkap.
Options : Bedakan bukti per pekerjaan dari penyerahan sekaligus dan tetapkan jumlah, tingkat serta konsumsi atau keausan pasokan tambahan.
Impact  : Biaya percobaan ulang dan kelayakan lulus dapat berbeda.
```

```text
OPEN QUESTION: Apa yang terjadi pada EXP tertahan setelah lulus gerbang 100 dan EXP profesi setelah Legendary?
Context : GAME-445/450/458, FR-071. Level profesi sudah maksimum dan tidak ada gerbang berikutnya.
Blocking: Ya untuk saldo akhir EXP profesi, tanpa menghalangi uji lisensi.
Options : Simpan kelebihan sebagai riwayat progres atau hentikan akumulasi pada maksimum.
Impact  : Saldo setelah lulus, berpindah profesi dan menerima hadiah tertunda berbeda.
```

```text
OPEN QUESTION: Bagaimana membuktikan bahwa quest merupakan jalur progres utama?
Context : GAME-442/444/462, FR-068/072. Jalur penerima EXP sudah ditentukan, tetapi ukuran kontribusi utama pada ritme bermain biasa belum tersedia.
Blocking: Ya untuk membandingkan sumber EXP di Phase 7.
Options : Ukur porsi EXP quest per jalur atau pengaruhnya terhadap waktu ke gerbang pada ritme yang disepakati.
Impact  : Uji penerima EXP dapat lulus meski quest tidak menjadi jalur utama.
```

### Tindak lanjut

Claude meninjau hasil di sesi terpisah. G2 belum dinilai.

## Tinjauan Claude

Ditinjau pada 2026-12-30. Diterima. Hitungan diulang dengan skrip terpisah: 76 FR, 406 blok, 543 ID unik dan 556 pasangan cocok dua arah. FR-001 s.d. FR-008 identik dengan versi yang di-commit. Tidak ada aturan aktif Bab 06–12 tanpa FR. Claude membaca seluruh FR-040 s.d. FR-076 dan mencocokkannya dengan teks Bab 06–12. Tidak ditemukan pertentangan.

Enam pertanyaan dicatat sebagai OQ-082 s.d. OQ-087. OQ-083, OQ-085 dan OQ-086 perlu dijawab sebelum G2. Pembacaan FR-066 atas GAME-413 dan GAME-406 serta FR-068 atas GAME-444 dan GAME-705 diterima, karena aturan yang lebih khusus menjelaskan aturan umumnya. FR-044 dan FR-072 menguji parameter Phase 7, bukan perilaku sistem, sehingga belum dapat dinyatakan lulus di Phase 3.
