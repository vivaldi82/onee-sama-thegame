# TASK-083: Uji pilihan permintaan dan perbaikan kasus akun ganda di laptop

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: medium
- Skill: karpathy-guidelines, antislop
- Status: Done

## Fase dan batas
Fase aktif: Phase 6, rancangan data. RULEBOOK §3: sebelum Phase 6 selesai, jangan menjalankan migrasi terhadap data yang dipertahankan atau membangun dompet dan inventory. Skrip di sini hanya alat uji di `drafts/`.

## Tujuan
Ada dua perubahan yang baru diuji Claude di mesin cloud. Yang pertama ialah perbaikan atas temuanmu di TASK-081. Yang kedua ialah pilihan permintaan Onee-sama yang sekarang disimpan (CR-025). Buktikan keduanya di laptop PO dan cari urutan kejadian yang membuat hasilnya salah.

## Dokumen input
Baca hanya bagian ini. Jangan membaca seluruh GDD, SRS, arsitektur atau log HANDOFF.
- GAME-553 dan GAME-709 pada teks di `docs/15-change-requests/CR-025-pilihan-permintaan-dan-koleksi-penuh.md`, serta FR-074 dan FR-159 di `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md`
- `docs/05-database/OS-DB-002_Concurrency-Transaction-Design.md` §1, dan penjelasan §3 tentang pekerjaan untuk satu permintaan, blokir dari beberapa putusan, banding dan pencatatan dugaan
- `act`, `JOBS`, `credit`, `choose`, `craft`, `fulfil`, `handIn` dan `CHECKS` di `drafts/uji-data/alat.mjs`, serta `drafts/uji-data/dugaan.mjs`
- `docs/ai/tasks/TASK-081-uji-kasus-akun-ganda.md`, bagian Tinjauan Claude

## Yang diperiksa
1. Jalankan `node drafts/uji-kasus-ganda/uji.mjs` tanpa `DATABASE_URL`, sehingga memakai kontainer sementara. Semua varian harus lulus. Bandingkan hitungannya dengan `hasil-ulang.json` di git, lalu kembalikan berkas itu ke isi semula.
2. Bandingkan pilihan permintaan dengan model JavaScript yang kamu tulis sendiri dari aturannya, tanpa menyalin kueri `JOBS`. Jalankan sedikitnya 2.000 langkah acak dengan benih tetap: memilih, bekerja, memenuhi, menutup permintaan, membuka permintaan baru dan tenggat yang lewat. Pakai beberapa pemain, sebagian tanpa pilihan. Kemajuan tiap pemain dan permintaan harus sama setelah setiap langkah.
3. Persaingan, masing-masing sedikitnya 50 kali: (a) ganti pilihan bersamaan dengan pekerjaan pemain yang sama, (b) dua pilihan berbeda dikirim bersamaan, (c) pekerjaan bersamaan dengan pemain yang sama memenuhi permintaan pilihannya, (d) memilih permintaan yang sedang ditutup. Hasilnya harus sama dengan salah satu urutan, dan satu pekerjaan menambah tepat satu permintaan selama masih ada yang cocok.
4. Titipan tanpa kenaikan koleksi (`handIn` dengan `item` kosong) saat satu benda set lama belum penuh, saat semuanya penuh, dan saat dua kiriman serentak. Barang hanya boleh keluar pada penyerahan yang berhasil.
5. Membaca saja: cari paling banyak tiga keadaan yang membuat pilihan pemain diabaikan padahal permintaannya masih dapat dikerjakan, atau sebaliknya. Perhatikan jeda permainan.

Setelah butir 2, 3 dan 4, seluruh `CHECKS` harus kosong.

## Batasan
- Jangan mengubah isi `drafts/uji-data/`, `drafts/uji-transaksi/`, `drafts/uji-kasus-ganda/`, dokumen di `docs/05-database/` atau `docs/ai/HANDOFF.md`. Claude memperbarui HANDOFF. Batasan ini menggantikan permintaan entri log dari skrip delegasi.
- Repositori ini publik. Jangan menulis ambang deteksi untuk rilis.
- PostgreSQL 16 di Docker dan `pg` yang sudah terpasang. Jangan memasang apa pun.
- Waktu dari PostgreSQL dibawa sebagai teks.
- Setiap skrip selesai dalam sekitar satu menit.
- Hal yang tidak dijawab dokumen ditulis sebagai OPEN QUESTION.
- Berhenti bila pemakaian Codex mendekati 95%. Dahulukan butir 1 dan 3.

## Output yang diharapkan
- `drafts/uji-pilihan/uji.mjs`: satu skrip untuk butir 2 sampai 4
- `drafts/uji-pilihan/hasil.json`: angka hasil, tanpa log panjang
- Bagian Hasil di berkas ini, paling banyak 30 baris

## Kriteria selesai
- [x] Setiap butir memiliki hasil: lulus, gagal beserta urutan kejadiannya, atau belum dikerjakan beserta alasannya
- [x] Setiap kegagalan disertai usulan perubahan terkecil yang diuji pada skenario yang sama
- [x] Kontainer dan volume uji sudah dibersihkan

---

## Hasil (diisi pelaksana)
- Codex menjalankan kedua skrip di laptop PO dengan PostgreSQL 16.14 di Docker. Claude menyiapkan perbaikan dan brief. Tinjauan Claude atas hasil ini masih menunggu.
1. Lulus. `node drafts/uji-kasus-ganda/uji.mjs` tanpa `DATABASE_URL`, 14 varian × 50. Seluruh hitungan termasuk 198 kasus dan 239 pasangan sama dengan git. Berkas `hasil-ulang.json` dipulihkan dari salinan byte awal.
2. Lulus. `node drafts/uji-pilihan/uji.mjs`, benih 83025, empat pemain termasuk satu tanpa pilihan. Pilihan, kemajuan dan tanda pemenuhan cocok setiap langkah (2.000/2.000). Dari 668 pekerjaan dan 333 percobaan pemenuhan, 108 pemenuhan berhasil.
3. Lulus. Masing-masing 50 kali, setiap pekerjaan menambah tepat satu permintaan. Angka berikut dari putaran terakhir.
   - Ganti pilihan dan bekerja. Permintaan baru bertambah 26 kali dan yang lama 24 kali.
   - Dua pilihan. Pekerjaan berikutnya mengikuti pilihan akhir, 27 kali tenggat awal dan 23 kali tenggat akhir.
   - Bekerja dan memenuhi. Saat kurang satu, 16 pemenuhan berhasil setelah bekerja dan 8 ditolak sebelum bekerja. Saat sudah cukup, 26 pekerjaan beralih dan pemenuhan berhasil.
   - Memilih dan menutup. Pilihan diterima 34 kali dan ditolak 16 kali. Pekerjaan berikutnya selalu beralih. Pada dua skenario terakhir, 16 dari 50 transaksi pertama ditahan sebelum savepoint agar transaksi kedua selesai lebih dulu.
4. Lulus. Dengan satu benda lama tingkat 19, penyerahan tanpa benda ditolak, stok tetap 4 dan EXP tetap 0. Saat semua penuh, satu kiriman maupun dua serentak menghasilkan satu klaim, stok akhir 2 dan tambahan 100 EXP uji. Tingkat semua benda tetap.
5. Tinjauan baca saja menemukan dua risiko waktu pada purwarupa. Keduanya belum dibuktikan dengan eksekusi.
   - `choose` dan `craft` tidak meminta kunci sinyal §1. Bila perpanjangan akibat jeda belum terlihat saat `JOBS` membaca tenggat lama yang sudah lewat, pilihan dapat ditolak atau pekerjaan beralih terlalu dini. Gunakan `signal: true` dan pemeriksaan sinyal §1 pada keduanya.
   - Setelah `x.at` diambil, permintaan baru dapat terbit sebelum `JOBS` dibaca. Tanpa batas `opened_at <= x.at`, pilihan baru dapat diterima untuk waktu sebelum permintaan dibuka. Samakan batas awal dengan waktu penilaian tenggat.
- Verifikasi: 12/12 `CHECKS` kosong setelah masing-masing butir 2, 3 dan 4. Percobaan awal kekurangan baris `week`. Setelah baris ditambahkan ke data uji, dua putaran lengkap lulus. Kontainer dan volume `onee-uji-057` tidak tersisa.
- Berkas berubah: brief ini, [skrip](../../../drafts/uji-pilihan/uji.mjs) dan [angka hasil](../../../drafts/uji-pilihan/hasil.json). HANDOFF menjadi bagian Claude sesuai batasan brief.
- OPEN QUESTION: tidak ada keputusan baru yang diperlukan untuk uji ini.
- Asumsi dan batas: semua pekerjaan uji cocok. Tenggat lewat disimulasikan dengan memundurkan tenggat di PostgreSQL. Titipan memakai satu kolom EXP purwarupa. Dua jalur EXP dan pemberitahuan sebelum penyerahan tidak diuji.

## Tinjauan Claude (2027-01-01)
Diterima. Skrip Codex dijalankan ulang di mesin cloud dan lulus. Modelnya ditulis dari aturan, tidak menyalin kueri `JOBS`.

- Kedua celah pada butir 5 nyata. Uji baru di `drafts/uji-data/coba.mjs` gagal tanpa perbaikan dan lulus dengannya.
- Kunci sinyal saja belum cukup. Sebelum bot menyimpan jeda, permintaan masih terbaca berakhir. Karena itu sinyal yang lebih tua dari 60 detik dipakai sebagai waktu penilaian.
- `uji.mjs` sekarang menerima `DATABASE_URL`, dan langkah tenggat lewat memperbarui sinyal bot. `hasil.json` tetap memuat angka dari laptop.
- Perbaikan ini belum dijalankan di laptop. Perubahannya satu kueri dan dua kunci yang sudah dipakai aksi lain, sehingga tidak dibuatkan tugas tersendiri.
