# TASK-045: Security requirements, audit, aturan bisnis dan katalog use case

- Dibuat oleh: Claude
- Tanggal: 2026-12-30
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Done

## Instruksi PO (2026-12-30 20:26)
"Gambarnya nanti dulu, kita lanjutkan yang lain, jangan bahas gambar hingga saya mention". Claude menafsirkannya sebagai melanjutkan langkah berikutnya di HANDOFF, yaitu melengkapi SRS.

## Fase dan batas
Fase aktif: Phase 3. SRS menyatakan apa yang harus dilakukan sistem. Jangan menyebut solusi teknis, menetapkan ambang baru, menentukan lingkup MVP, menambah fitur atau menulis kode. Threat model dan Permission Matrix baru dikerjakan di Phase 9.

## Tujuan
Melengkapi deliverable Phase 3 yang belum ada: SEC, kebutuhan audit, aturan bisnis lintas fitur, dan OS-SRS-002.

## Dokumen input
- Playbook `docs/00-project/OS-PLAYBOOK-001_v2.3.md` Phase 3 (baris 572–681)
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md` dan `OS-RTM-001_Requirement-Traceability-Matrix.md`
- `docs/02-gdd/21-moderation.md`, `22-anti-exploit.md`, dan aturan bab lain yang dirujuk FR
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md` baris OQ-005, OQ-007, OQ-009a, OQ-011, OQ-013, OQ-021, OQ-030, dan OQ-074 s.d. OQ-115, beserta Catatan Keputusan OQ-007

## Batasan
- SRS §6: tulis SEC-### mulai SEC-001 untuk autentikasi dan sesi, otorisasi, audit, integritas transaksi, dan pembatasan laju. Setiap SEC memuat sumber, prioritas usulan dan blok GIVEN–WHEN–THEN untuk keberhasilan dan penolakan. Bila FR sudah menguji suatu perilaku, rujuk FR itu dan tulis hanya kontrol yang belum tercakup.
- Pembatasan laju memerlukan ambang yang belum diputuskan. Pakai nama parameter dan tulis OPEN QUESTION di Hasil beserta usulan angka dan alasannya. Jangan memasukkan angka itu ke SRS.
- Kebutuhan audit: satu tabel berisi peristiwa, atribut yang disimpan dan masa simpan, sesuai OQ-075 dan GAME-902.
- SRS §7: kumpulkan aturan bisnis yang berlaku di beberapa modul, masing-masing dengan sumber dan FR terkait. Jangan menyalin seluruh GDD.
- OS-SRS-002: berkas baru `docs/03-requirements/OS-SRS-002_Use-Case-User-Story-Catalogue.md` versi 0.9 dengan header metadata lengkap. Pilih alur pemain yang lebih dari satu langkah, sedikitnya produksi, pasar, lelang, jual beli langsung, pernikahan, ujian, boss dan Mahakarya, serta satu use case untuk tiap fungsi admin OQ-007. Tiap use case memuat user story, aktor, prasyarat, alur utama, alternatif, kegagalan, hasil dan FR terkait. Tulis ringkas.
- RTM: tambahkan tautan SEC dan use case bila formatnya memungkinkan tanpa mengubah tautan FR.
- Teks FR-001 s.d. FR-152, §5 dan §8 tidak diubah. Claude mengerjakan §8. Bila FR keliru atau bertentangan, catat di Hasil. SRS dan RTM menjadi 0.9.1.
- Saran di register yang belum bertanda DIPUTUSKAN bukan keputusan PO. Tandai bagian yang bergantung padanya dengan ID OQ.
- Jangan mengubah GDD, Rule Index, Loop, CR atau register. Jangan menjalankan Git atau simulasi. Jangan menyentuh `drafts/` dan brief TASK-007 s.d. TASK-020. Jangan membagi tugas ini lagi.
- Simpan setelah setiap bagian selesai, supaya hasilnya tetap ada bila batas pemakaian habis.

## Output yang diharapkan
- SRS 0.9.1 dengan §6 dan §7 lengkap, RTM 0.9.1, dan OS-SRS-002 0.9.
- Bagian Hasil: jumlah SEC per kategori, jumlah use case, daftar konflik atau duplikasi antar-FR yang ditemukan, OPEN QUESTION, dan keadaan setiap butir checklist Phase 3 §K dan §O.

## Kriteria selesai
- [x] Lima kategori SEC masing-masing memiliki kriteria yang dapat diuji.
- [x] Kedua belas fungsi admin memiliki use case.
- [x] Setiap rujukan FR, SEC dan GAME menunjuk ID yang ada.
- [x] FR-001 s.d. FR-152 dan §5 identik dengan versi 0.9, dan §8 tetap seperti yang ditulis Claude.
- [x] HANDOFF diperbarui.

---

## Catatan kelanjutan (Claude, 2026-12-30)

Jalan pertama berhenti karena batas pemakaian setelah menulis sebagian SRS §6. Periksa bagian yang sudah tertulis, lalu lanjutkan sampai seluruh keluaran selesai. Claude sudah memperbarui §8 dengan batas Discord, jadi pertahankan §8 yang sekarang. GDD sudah menjadi 1.5 lewat CR-009 dan OQ-077, OQ-088 s.d. OQ-096 serta OQ-099 s.d. OQ-113 sudah diputuskan. Keputusan itu boleh dipakai di §6, §7 dan OS-SRS-002. Penyelarasan FR dan GAME-580 dikerjakan di TASK-046, bukan di sini.

## Hasil

Codex menyelesaikan draf pada 2026-12-31. Claude menyusun brief dan memeriksa batas Discord di §8. Tinjauan hasil TASK-045 oleh Claude masih menunggu sesi terpisah. G2 belum dinilai.

### Keluaran dan pemeriksaan

- [OS-SRS-001 0.9.1](../../03-requirements/OS-SRS-001_Software-Requirements-Specification.md) §6 memuat 9 SEC dan 23 blok GIVEN–WHEN–THEN. Autentikasi dan sesi 2 (SEC-001, SEC-002), otorisasi 2 (SEC-003, SEC-004), audit 2 (SEC-005, SEC-006), integritas transaksi 2 (SEC-007, SEC-008), pembatasan laju 1 (SEC-009). Uji batas laju masih menggunakan parameter. Satu tabel mencakup tujuh kelompok peristiwa dengan retensi tanpa batas waktu. Atribut di luar rincian OQ-075 merupakan usulan minimum. §7 merangkum 13 aturan lintas fitur.
- [OS-SRS-002 0.9](../../03-requirements/OS-SRS-002_Use-Case-User-Story-Catalogue.md) memuat 21 use case. UC-001 sampai UC-009 mencakup delapan alur wajib dan praktik. UC-010 sampai UC-021 mencakup 12 fungsi OQ-007, masing-masing satu kali sebagai alur utama.
- [OS-RTM-001 0.9.1](../../03-requirements/OS-RTM-001_Requirement-Traceability-Matrix.md) menautkan 9 SEC dan 21 use case. Pemeriksaan lokal dengan Python mencocokkan 544 ID unik antara 25 bab dan Rule Index, 852 pasangan GAME dan FR dua arah pada 532 aturan serta 12 rujukan admin ke OQ-005/OQ-007. Seluruh ID FR, SEC, GAME dan UC yang dirujuk ada. GAME-580 satu-satunya aturan aktif di luar Bab 13 yang belum memiliki FR. Dua ID berstatus DEPRECATED.
- Perbandingan SHA-256 sebelum dan sesudah penyuntingan menunjukkan §4–5, §8 dan baris sumber lama RTM tetap identik. Pembandingnya berkas saat sesi lanjutan dimulai, yang sudah memuat §6 sebagian dan §8 dari Claude. Tidak ada pembandingan riwayat versi 0.9 melalui Git. Pemeriksaan ini menguji dokumen, bukan perilaku perangkat lunak.

### Konflik, cakupan dan duplikasi FR

| Rujukan | Hasil pemeriksaan |
|---|---|
| FR-018, FR-021, FR-088 | Syarat harga pada contoh FR-021 lebih lemah daripada GAME-580. Harga di atas biaya transfer saja belum menjamin untung minimum. Uji harga pada saat pengajuan, bukan saat pelunasan (OQ-100). |
| FR-080, FR-081, FR-115, FR-117 | Pelunasan pada tenggat dan kegagalan transaksi saat pembekuan memerlukan pengecualian eksplisit. OQ-090 menahan kedua aset sampai pembekuan berakhir atau mengembalikannya saat blokir permanen. Batas tawaran dan perpanjangan sudah diputuskan di OQ-089. |
| FR-086, FR-121, FR-144 | Contoh perubahan pengaturan nonekonomi FR-144 tidak memiliki objek yang diizinkan OQ-110. Hanya pemilik dapat mengubah `JEDA_EVENT` langsung. Bedakan perubahan saat permintaan aktif dari perubahan saat jeda bersama sudah berjalan (OQ-103). OQ-092 telah membatasi hadiah pengelola. |
| FR-103, FR-104 dan FR-027 | Kasus semua masukan dari mitra belum menguji campuran. OQ-095 menerima satu masukan atau alat mitra untuk target mingguan. Pekerjaan lanjutan tetap memeriksa semua unit. |
| FR-015, FR-078, FR-085, FR-089, FR-090, FR-093, FR-106, FR-107 | Lengkapi kasus tanggal, pembelian sendiri, sampel harga, batas pemberi dan penerima, usia pernikahan serta hari kerja dan profesi saat klaim menurut OQ-088, OQ-091, OQ-093, OQ-094, OQ-096 dan OQ-099. |
| FR-116, FR-118, FR-129, FR-130, FR-133, FR-134, FR-136, FR-033, FR-140 | Durasi sanksi, banding, jenis temuan, awal pertarungan, hasil party dan biaya Mahakarya belum seluruhnya mengikuti OQ-101, OQ-102 dan OQ-104 sampai OQ-108. |
| FR-143, FR-149, FR-150, FR-151, pengantar §4 dan §5 | Sebagian keputusan masih disebut terbuka. Gunakan OQ-109, OQ-111, OQ-112, OQ-113 dan OQ-077. PO baru menyetujui batas ukuran log. |
| FR-005, FR-006, FR-119, FR-120, FR-145, FR-146, FR-148 | Ada irisan pada akses baca, bukti, kompensasi dan pengulangan. Bedakan pengaman umum dari akibat koreksi serta pelaporan. FR-050 dan FR-142 sama-sama memeriksa seri pengganti, tetapi FR-142 juga menguji persaingan. Tidak ada dua baris kriteria identik di antara 713 blok FR. |

Temuan ini tidak mengubah FR. Penyelarasan keputusan baru dan pemetaan GAME-580 tetap bagian TASK-046. Nama parameter laju di §6 dibedakan dari `BATAS_PERMINTAAN` di FR-082 yang membatasi jumlah permintaan pasar aktif.

### OPEN QUESTION untuk dicatat Claude

```text
OPEN QUESTION: Berapa batas, jendela dan cakupan permintaan SEC-009?
Context : Playbook Phase 3 §E dan §K. Batas keluar ke Discord di §8 tidak menentukan laju tindakan pemain atau staf. OQ-074 mengukur beban serentak, bukan frekuensi per akun.
Blocking: Ya, usulan sebelum G2 untuk menetapkan hasil uji batas. Belum ada ID register.
Options : Usulan awal BATAS_LAJU = 10 percobaan per JENDELA_LAJU = 10 detik bergulir. LINGKUP_LAJU = satu akun terverifikasi lintas server dan kanal, dengan kelompok pemain dan panel terpisah. Hitung setiap tindakan yang diminta pengguna, termasuk baca dan kirim ulang. Pada waktu t hitung (t − 10 detik, t], sehingga percobaan tepat 10 detik lalu keluar dari hitungan. Alternatif lebih ketat untuk panel ialah 5 percobaan per 10 detik. PO perlu menentukan juga cakupan sebelum identitas diketahui.
Impact  : Sepuluh percobaan memberi ruang untuk pencarian, pemeriksaan dan dua konfirmasi berdekatan, sambil membatasi pengulangan cepat. Lima mempersempit ruang itu. Batas terlalu rendah menghambat aksi sah, sedangkan batas terpisah per server dapat dilampaui dengan berpindah server. Angka ini belum diuji atau disetujui.
```

OQ-109 menetapkan indikator ekonomi. Untuk uji FR-143, periode, arti pemain aktif dan pembagi rata-rata masih perlu diperjelas. Jendela pengukuran NFR-001 sampai NFR-003 di §5 juga belum tertulis. OQ-009a (penghapusan dan retensi), OQ-030 (independensi akun) dan OQ-011 (akses audit lebih luas) tetap mengikuti tenggat register. Tidak ada perubahan register.

### Playbook Phase 3 §K dan §O

Urutan sesuai [Playbook](../../00-project/OS-PLAYBOOK-001_v2.3.md). Status ini merupakan pemeriksaan dokumen oleh penulis.

| Butir | Keadaan dan bukti |
|---|---|
| K1. Aturan MVP memiliki FR | Belum terbukti. GAME-580 belum tertaut. Phase 4 menentukan lingkup. |
| K2. Fungsi admin memiliki FR | Terpenuhi untuk 12/12 fungsi OQ-007, termasuk FR-005 dan FR-006. |
| K3. Kriteria dapat diotomasi | Sebagian. Semua FR memiliki blok lengkap. Definisi pengukuran FR-044 (OQ-082), FR-136 (OQ-114) dan dasar hitung FR-143 masih membatasi verifikasi. |
| K4. Rujukan balik FR | Terpenuhi secara struktural. Seluruh 152 FR memuat sumber dan cocok dengan RTM. |
| K5. Ambang NFR | Terpenuhi untuk tujuh NFR tertulis. NFR-003 mewarisi dua ambang pertama. OQ-077 belum masuk §5. |
| K6. Lima kategori SEC | Tercakup. Ambang SEC-009 belum disetujui. |
| K7. Aturan bisnis terpisah | Terpenuhi di §7 dengan sumber dan FR terkait. |
| K8. Bebas pertentangan | Belum. Lihat tabel konflik dan cakupan di atas. |
| K9. RTM lengkap | Sebagian. Fungsi admin lengkap secara jumlah. Pemetaan tambahan CR-009 dan konfirmasi lingkup masih menunggu. |
| O1. SRS Approved 1.0 | Belum. Ketiga dokumen masih Review. |
| O2. ID, kriteria dan sumber FR | Terpenuhi secara struktural, 152 ID unik dan 713 blok lengkap. |
| O3. Ambang NFR terukur | Tujuh NFR mempunyai ambang. Verifikasi menyeluruh menunggu jendela ukur dan penyelarasan OQ-077. |
| O4. SEC lengkap dan konsisten | Sebagian. Bab 22 tercermin pada pengulangan, persaingan, pembekuan dan pemeriksaan asal. Keputusan laju dan tinjauan terpisah masih diperlukan. |
| O5. RTM lengkap untuk MVP | Belum terbukti, sama dengan K9. |
| O6. Constraint sistem | Tertulis di §8, termasuk batas Discord yang diperiksa Claude. |
| O7. Tanpa konflik | Belum, sama dengan K8. |
| O8. OQ blocking jatuh tempo | Belum dapat dinyatakan tuntas. Keputusan PO yang tercatat tidak mencakup ambang SEC-009. |

## Tinjauan Claude (2026-12-31)

Diterima.

- Pemeriksaan ulang dengan skrip sendiri: 152 FR, 713 blok, 852 pasangan GAME dan FR yang cocok dua arah. §4 dan §5 identik dengan SRS 0.9, dan §8 identik dengan teks yang ditulis Claude. Semua ID yang dirujuk SRS, RTM dan OS-SRS-002 ada.
- §6, §7 dan 21 use case dibaca dan dibandingkan dengan keputusan OQ-075, OQ-088 s.d. OQ-096 dan OQ-099 s.d. OQ-113. Tidak ditemukan pertentangan. Kedua belas fungsi admin memiliki use case.
- Batas SEC-009 dicatat sebagai OQ-116. Definisi panel ekonomi dan jendela ukur NFR dicatat sebagai OQ-117. Keduanya menunggu PO.
- Tabel konflik di Hasil menjadi masukan TASK-046.
