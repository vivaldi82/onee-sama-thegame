# TASK-040: FR untuk Bab 01–05 (akun, uang, persediaan, item, alat)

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
Setiap aturan aktif di Bab 01–05 memiliki sedikitnya satu FR yang dapat diuji, atau dicatat tidak dapat diturunkan beserta alasannya. SRS dan RTM naik ke 0.6.

## Dokumen input
- Playbook `docs/00-project/OS-PLAYBOOK-001_v2.3.md` Phase 3 (baris 572–681)
- `docs/02-gdd/01-player.md` s.d. `05-equipment.md`, dan aturan bab lain yang dirujuk langsung
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md` dan `OS-RTM-001_Requirement-Traceability-Matrix.md`
- `docs/ai/tasks/TASK-034-review-cr-005.md` T4 dan T5
- `docs/ai/tasks/TASK-039-revisi-srs-rtm-0-5.md` bagian Tinjauan Claude

## Batasan
- Baca teks lengkap aturan di bab, bukan ringkasan Rule Index.
- Kelompokkan aturan menurut perilaku sistem. Satu FR boleh menguji beberapa aturan. Jangan membuat satu FR per aturan secara mekanis dan jangan menyalin narasi GDD.
- Setiap aturan pada baris Sumber harus benar-benar diuji oleh kriteria FR itu. Bila FR lama sudah menguji suatu aspek, rujuk FR itu dan tulis hanya aspek yang belum tercakup.
- Buat blok kriteria pendek, satu perilaku yang diamati per blok, mencakup keberhasilan, penolakan tanpa efek, dan permintaan serentak atau kirim ulang bila nilai berubah.
- Aturan yang memuat USULAN tetap diturunkan dan ditandai. Aturan yang bergantung pada OQ terbuka ditandai dengan ID OQ-nya.
- Lanjutkan nomor dari FR-009. Teks FR-001 s.d. FR-008 tidak diubah. Bila ada yang keliru atau bertentangan, catat di Hasil.
- Aturan yang kurang lengkap ditulis sebagai OPEN QUESTION di Hasil, bukan diisi sendiri.
- Jangan mengubah GDD, Rule Index, Loop, CR atau register. Jangan menjalankan Git atau simulasi. Jangan menyentuh `drafts/` dan brief TASK-007 s.d. TASK-020. Jangan membagi tugas ini lagi.
- Simpan setelah setiap bab selesai, supaya hasilnya tetap ada bila batas pemakaian habis.

## Output yang diharapkan
- SRS 0.6 dengan FR baru di §4, dan RTM 0.6 dengan tautan serta hitungan cakupan yang dihitung dari berkas.
- Bagian Hasil: jumlah FR dan blok per bab, aturan yang tidak diturunkan beserta alasannya, konflik, dan OPEN QUESTION.

## Kriteria selesai
- [x] Semua ID aktif Bab 01–05 tertaut ke FR atau tercatat beserta alasannya.
- [x] Relasi sumber dan FR cocok dua arah, 543 ID lengkap dan unik, FR-001 s.d. FR-008 tetap identik.
- [x] Tidak ada FR yang saling bertentangan atau duplikat dengan FR lain.
- [x] HANDOFF diperbarui.

---

## Hasil

Codex menambahkan 31 FR dengan 174 blok GIVEN–WHEN–THEN di [SRS 0.6](../../03-requirements/OS-SRS-001_Software-Requirements-Specification.md) §4 dan menyelaraskan [RTM 0.6](../../03-requirements/OS-RTM-001_Requirement-Traceability-Matrix.md). Claude menyusun brief. Tinjauan Claude atas hasil ini belum berlangsung.

| Bab utama | ID aktif tertaut | FR baru | Jumlah FR | Blok baru |
|---|---:|---|---:|---:|
| 01 Akun | 18/18 | FR-009–015 | 7 | 30 |
| 02 Uang | 24/24 | FR-016–022 | 7 | 40 |
| 03 Persediaan | 17/17 | FR-023–027 | 5 | 32 |
| 04 Item | 38/38 | FR-028–034 | 7 | 42 |
| 05 Alat | 25/25 | FR-035–039 | 5 | 30 |
| Total | 122/122 | FR-009–039 | 31 | 174 |

Setiap FR baru dihitung sekali menurut bab utama. Satu blok berarti satu baris GIVEN, termasuk bila tabel atau beberapa variasi memperluas uji. Tidak ada aturan aktif yang seluruhnya tertunda. GAME-002 sudah diuji FR-001. GAME-015 berstatus DEPRECATED karena isinya dipindahkan ke asumsi penyeimbangan. Aspek yang belum dapat dipastikan tercantum di bawah.

### Bukti pemeriksaan

- Pembacaan ulang 25 bab, Rule Index dan RTM menghasilkan himpunan identik berisi 543 ID unik. Dari 532 ID yang dapat ditelaah, 283 berstatus Awal dan 249 Belum. Dua ID DEPRECATED dan sembilan ID draf Bab 13 berada di luar penyebut.
- Pemeriksaan baris Sumber terhadap kolom Requirement menghasilkan 364 pasangan GAME dan FR yang cocok dua arah tanpa duplikat. Dua relasi OQ-005/OQ-007 ke FR-005–006 diperiksa terpisah. Ada 39 FR berurutan dengan 236 blok. Label USULAN pada sumber baru cocok dengan Rule Index.
- SHA-256 teks dari awal FR-001 hingga sebelum judul berikutnya setelah FR-008 sama sebelum dan sesudah, `30736B3439CC9CAA53BBD0BAD8373DE9D09EAD4042AD5A276BEB67F405ADFB71`.
- Tinjauan silang tidak menemukan pertentangan atau duplikasi FR. FR-001 memeriksa akun lintas server, FR-009–010 memeriksa kanal dan pembaca. FR-002–004 memeriksa praktik, FR-018–020 memeriksa pembayaran biasa dan penetapan tarif, FR-026 memeriksa ikatan. FR-005–006 tetap khusus admin. FR-007–008 menguji kit dan produksi Builder, FR-034 menguji pemakaian hasil, FR-039 menguji bonus alat.
- TASK-034 T4 tetap risiko bersyarat. FR-025 menguji penolakan saat seluruh tempat terikat. OQ-041 memulai permainan tanpa batas. T5 mengikuti GAME-096/097/473 pada FR-026, dari stok tersedia ke persetujuan lalu pengikatan. Unit yang sudah terikat tidak dipajang lagi. FR-007 mencakup larangan bahan kit.
- Berkas berubah hanya OS-SRS-001, OS-RTM-001, TASK-040 dan `docs/ai/HANDOFF.md`. Pemeriksaan terbatas pada dokumen, tanpa Git, simulasi atau uji implementasi.

### OPEN QUESTION

Pertanyaan berikut belum mendapat ID baru. Penanda blocking berlaku untuk kriteria yang disebut. Register tidak diubah.

```text
OPEN QUESTION: Bagaimana sistem menghitung batas perubahan tahunan dan awal kelayakan tepat pada batas masa tunggu?
Context : GAME-017/018 dan FR-015. Tanggal baru dapat dicatat menjelang pergantian tahun. Parameter Bab 15 menyebut hari sejak pencatatan.
Blocking: Ya, untuk kasus tepat di batas waktu.
Options : Tahun kalender atau setahun sejak perubahan terakhir. Hitung hari menurut pergantian hari permainan atau waktu penuh sejak pencatatan.
Impact  : Dua perubahan berdekatan atau pemberian terlalu dini dapat lolos.
```

```text
OPEN QUESTION: Siapa menanggung BIAYA_TRANSFER dalam jual beli langsung?
Context : GAME-042/044/048/059 dan Bab 15 menetapkan satu biaya per pertukaran berbayar. FR-018 dan FR-021 menguji harga serta selisih total.
Blocking: Ya, untuk debit dan kredit bersih per pihak pada jalur langsung.
Options : Pembeli, penjual, atau pembagian yang ditetapkan PO.
Impact  : Saldo yang tepat cukup bagi pembeli dan penerimaan bersih penjual dapat berbeda.
```

```text
OPEN QUESTION: Apakah pemulihan sampai penuh pada putusan OQ-044 hanya berlaku bagi perbaikan oleh profesi?
Context : GAME-167/178, FR-037 dan FR-038. GAME-178 mengusulkan pemulihan mandiri lebih kecil dari pemulihan profesi. OQ-044 menyebut pemulihan penuh tanpa membedakan jalur.
Blocking: Ya, untuk perbandingan hasil perbaikan mandiri dan profesi.
Options : Tegaskan cakupan khusus profesi atau selaraskan GAME-178 lewat CR bila kedua jalur harus penuh.
Impact  : Daya tahan setelah perbaikan, umur alat dan permintaan jasa berubah.
```

```text
OPEN QUESTION: Jika kapasitas kelak dibatasi, bagaimana pemain menerima hasil dasar ketika semua tempat berisi unit terikat permanen?
Context : TASK-034 T4, GAME-096/097/241/248 dan FR-025. Pengikatan tidak membebaskan tempat.
Blocking: Tidak selama OQ-041 tetap tanpa batas. Ya sebelum pemberlakuan batas.
Options : Pertahankan kondisi tanpa batas atau tetapkan jalur pemulihan melalui CR sebelum membatasi kapasitas.
Impact  : Pekerjaan dasar yang seharusnya memulihkan pasokan dapat selalu gagal.
```

### Asumsi dan batas

Prioritas Must adalah usulan seperti draf 0.5. Kasus serentak memakai permintaan yang sah bila dijalankan sendiri. Batas saldo dan stok hanya diuji bersyarat sesuai OQ-040/041. Tidak ada angka baru atau keputusan rilis. Perbandingan pendapatan GAME-062 menunggu simulasi Phase 7. OQ-009a, OQ-012, OQ-021, OQ-030 dan OQ-051 tetap terbuka sesuai cakupan masing-masing. Claude perlu meninjau FR dan menyalurkan pertanyaan ke PO.

## Tinjauan Claude

Ditinjau pada 2026-12-30. Diterima. Hitungan diulang dengan skrip terpisah: 39 FR, 236 blok, 543 ID unik, 364 pasangan cocok dua arah, FR-001 s.d. FR-008 identik dengan versi yang di-commit, dan tidak ada aturan aktif Bab 01–05 tanpa FR. Claude membaca FR-009 s.d. FR-039 dan mencocokkannya dengan teks Bab 01–05 serta contoh aturan bab lain yang dirujuk. Tidak ditemukan pertentangan. Empat pertanyaan dicatat sebagai OQ-078 s.d. OQ-081.

Sebagian aturan baru teruji pada satu aspek saja. Contohnya GAME-701, yang baru diuji pada komponen uang. Status Awal di RTM sudah tepat, dan sisanya diturunkan bersama bab asalnya.
