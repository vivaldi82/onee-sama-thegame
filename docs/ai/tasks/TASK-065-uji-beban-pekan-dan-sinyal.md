# TASK-065: Uji beban pembukaan pekan dan kunci sinyal

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop
- Status: Done

## Fase dan batas
Fase aktif: Phase 6, rancangan data. RULEBOOK §3: sebelum Phase 6 selesai, jangan menjalankan migrasi terhadap data yang dipertahankan atau membangun dompet dan inventory. Skrip di sini hanya alat uji di `drafts/`.

## Tujuan
Gate 4 mensyaratkan uji beban pembukaan pekan dan kunci sinyal sebelum Gate 5. TASK-064 sudah memeriksa urutannya satu per satu. Tugas ini memeriksa apakah rancangan yang sama tetap benar dan cukup cepat ketika banyak pemain beraksi, dengan skema Phase 6 di laptop PO. Cari keadaan yang membuat sinyal bot gagal terus atau semua pemain ikut menunggu.

## Dokumen input
Baca hanya bagian ini. Jangan membaca seluruh arsitektur, OS-DB-001, GDD atau log HANDOFF.
- `docs/05-database/OS-DB-002_Concurrency-Transaction-Design.md` §1, §2 dan §5
- `drafts/uji-data/skema.sql`: tabel `week`, `heartbeat`, `pause`, `offer`, serta fungsi `paused` dan `is_due`
- `drafts/uji-data/alat.mjs`: pembungkus `act`, `openWeek`, `buy`, `close`, `CHECKS`
- `drafts/uji-transaksi/lab.mjs`, untuk menjalankan PostgreSQL di Docker tanpa mengubah berkasnya

## Yang diperiksa
Pakai 100 akun dan 20 aksi serentak. Campurannya boleh mengikuti bagian 10 di `drafts/uji-data/coba.mjs`.

**A. Pembukaan pekan di bawah beban**
1. Pekan berganti saat beban berjalan. Harus ada satu baris `week`. `money` harus sama dengan jumlah saldo tepat saat gerbang eksklusif didapat. Semua aksi selesai atau ditolak dengan alasan yang jelas. Ulangi 10 kali.
2. Ulangi sekali dengan satu aksi yang menahan gerbang bersama 1,5 detik, lalu sekali dengan 3 detik. Laporkan yang dialami pemain lain, termasuk jumlah `55P03`.

**B. Kunci sinyal di bawah beban**
3. Semua 20 pekerja terus membeli atau menutup penawaran, sehingga kunci sinyal bersama hampir selalu dipegang. Bot menyimpan sinyal menurut §5. Jalankan 90 detik dengan jarak sinyal 1 detik. Laporkan lama tunggu bot dan lama tunggu pemain di belakang bot.
4. Tambahkan satu transaksi yang menahan kunci sinyal bersama 3 detik, berulang setiap 5 detik. Bot mencoba lagi setiap detik setelah `55P03`. Umur sinyal tidak boleh mencapai 60 detik, dan baris `pause` dengan sebab 3 tidak boleh muncul.
5. Hentikan proses bot lebih dari 60 detik saat 500 penawaran jatuh tempo, lalu nyalakan lagi bersama beban. Harus ada satu selang `pause`. Tidak ada penawaran yang ditutup selama tenggatnya masih tertunda, dan semuanya selesai setelah tenggat baru. Waktu boleh diperkecil dengan perbandingan yang sama.

**C. Urutan kunci, dengan membaca saja**
6. Baca §2 dan §3 OS-DB-002. Cari dua aksi yang dapat mengunci dalam urutan terbalik atau satu perubahan nilai yang tidak terlindung. Tulis paling banyak tiga temuan beserta urutan kejadiannya. "Tidak ditemukan" adalah hasil yang sah.

Setelah setiap skenario, seluruh `CHECKS` harus kosong.

## Batasan
- Salin fungsi dari `alat.mjs` ke skrip sendiri bila jam atau pekan perlu diatur. Jangan mengubah isi `drafts/uji-data/`, `drafts/uji-transaksi/`, dokumen di `docs/05-database/`, ADR, atau `docs/ai/HANDOFF.md`. Claude memperbarui HANDOFF. Batasan ini menggantikan permintaan entri log dari skrip delegasi.
- PostgreSQL 16 di Docker dan `pg` yang sudah terpasang untuk TASK-057. Jangan memasang apa pun.
- Jangan mengulang TASK-057, TASK-064, klik ganda, atau uji ukuran.
- Waktu dari PostgreSQL dibawa sebagai teks. `Date` di JavaScript memotong mikrodetik dan pernah menggagalkan uji di `coba.mjs`.
- Berhenti bila pemakaian Codex mendekati 95%. Dahulukan butir 1, 3, 4 dan 5. Tulis bagian yang sudah selesai.

## Output yang diharapkan
- `drafts/uji-beban-pekan/uji.mjs`: satu skrip untuk butir 1 sampai 5
- `drafts/uji-beban-pekan/hasil.json`: angka hasil, tanpa log panjang
- Bagian Hasil di berkas ini, paling banyak 40 baris

## Kriteria selesai
- [x] Setiap butir memiliki hasil: lulus, gagal beserta urutan kejadiannya, atau belum dikerjakan beserta alasannya
- [x] Butir 1 sampai 5 melaporkan aksi per detik, p95 dan waktu terlama
- [x] Setiap kegagalan disertai usulan perubahan terkecil, dan usulan itu diuji pada skenario yang sama
- [x] Kontainer dan volume uji sudah dibersihkan

---

## Hasil (diisi pelaksana)
- Ringkasan: Codex menjalankan `node drafts/uji-beban-pekan/uji.mjs` dengan PostgreSQL 16.14 di Docker lokal, 100 akun dan 20 pekerja. Seluruh 12 `CHECKS` kosong pada masing-masing dari 16 pengujian. Tidak ada `40P01`.
- Angka per baris menyatakan aksi per detik, lalu p95 dan maksimum dalam ms sejak permintaan hingga jawaban, termasuk satu percobaan ulang bila terjadi `55P03`. Butir 5 menghitung laju selama pekerja aktif, termasuk penolakan kode 16 (belum jatuh tempo).
1. Lulus 10/10. 3.000 aksi berhasil tanpa `55P03`. Rentang laju 592,898–812,999 aksi/detik, p95 30,649–74,098 ms, maksimum 78,806 ms. Setiap putaran menyisipkan satu pekan di tengah 300 aksi. Selama gerbang eksklusif pertama dipegang, jumlah perubahan `coins + held` di ledger sama dengan `week.money`. Ada uang yang disisihkan.
2. Lulus. Penahan gerbang bersama menghambat pembuka eksklusif, lalu aksi baru ikut mengantre. Pada 1,5 detik tercatat 160,502 aksi/detik, 1.526,563 / 1.540,157 ms dan 0 `55P03`. Pada 3 detik tercatat 86,406 aksi/detik, 3.057,243 / 3.072,304 ms dan 2 `55P03`. Kedua percobaan ulang berhasil. Kedua saldo cocok, 600/600 aksi selesai.
3. Lulus. Selama 90 detik, 46.748 aksi berhasil (519,21 aksi/detik, 70,594 / 268,053 ms). Bot mendapat 90/90 kunci dengan waktu tunggu 55,413 / 65,391 ms. Sebanyak 1.518 permintaan pemain yang mulai menunggu saat bot mengantre menunggu 49,925 / 68,739 ms. Umur sinyal maksimum 1,056 detik.
4. Lulus. Dalam 65 detik dengan 13 penahanan, 22.006 aksi berhasil (338,455 aksi/detik, 67,229 / 2.099,021 ms). Bot 25 kali berhasil (50,591 / 57,017 ms) dan 13 kali terkena `55P03` (maksimum 2.000,974 ms), lalu mencoba lagi satu detik kemudian. Umur maksimum 4,049515 detik, tanpa jeda sebab 3.
   - Saat bot menunggu hingga batas waktu, 258 pengambilan kunci bersama yang berhasil memerlukan 1.998,296 / 2.000,599 ms. Ada dua `55P03` pada aksi pemain. Keduanya pulih dengan satu percobaan ulang.
5. Gagal pada `close` asli (614,24 aksi/detik, 41,018 / 84,235 ms). Sinyal berhenti, tenggat awal lewat, pekerja menutup 250 penawaran berdasarkan jam saat itu. Bot baru mencatat jeda saat kembali. Pemeriksaan saldo dan barang tidak menangkap kesalahan waktu ini.
   - Perbaikan terkecil untuk pekerja kedaluwarsa mengikuti §5. Sesudah kunci sinyal bersama, periksa `seen_at >= due_at` dan `is_due(..., seen_at)`. Uji ulang lulus (585,23 aksi/detik, 41,578 / 45,303 ms). Satu jeda 6,220086 detik, 500 penolakan sementara, 0 penutupan dini, lalu 500/500 selesai setelah sinyal melewati tenggat baru.
6. Telaah §2 dan §3, tanpa eksekusi. Tidak ditemukan urutan terbalik jika §1 dipatuhi. Ada dua risiko pada pembacaan tabel §3.
   - Kepala tabel menyebut kunci setelah langkah 3, tetapi baris beli dan kedaluwarsa mencantumkan sinyal. Jika satu jalur memegang `receipt` lebih dulu, jalur lain bisa memegang sinyal bersama sambil menunggu `receipt` yang sama. Bot lalu mengantre eksklusif dan jalur pertama menunggu sinyal di belakang bot. Tegaskan bahwa sinyal selalu diambil sebelum `receipt`, sesuai §1–2.
   - Produksi mencatat kemajuan permintaan Onee-sama dengan `onee_quest_player`. Jika kemajuan mensyaratkan permintaan aktif, produksi bisa membaca status aktif, Owner menutup `onee_quest`, lalu produksi menulis kemajuan setelah penutupan. Dalam kondisi itu, kunci dan periksa kembali `onee_quest` sebelum barang. §2–3 tidak memastikan syarat tersebut.
- Berkas berubah: brief ini, [uji.mjs](../../../drafts/uji-beban-pekan/uji.mjs) dan [hasil.json](../../../drafts/uji-beban-pekan/hasil.json). Pemeriksaan `docker container ls -a` dan `docker volume ls` untuk `onee-uji-057` tidak menemukan sisa.
- OPEN QUESTION: tidak ada yang baru.
- Asumsi: pekan digeser saat transaksi dimulai. Setiap aksi butir 1–2 menambah satu satuan uji. Butir 3–4 bergantian membeli dan menarik per 100 penawaran dengan sinyal tiap detik. Butir 5 menonaktifkan pengirim sinyal, dengan pekerja penutup tetap tersedia. Skala 1:10, batas 6 detik, tenggat awal 2 detik, jeda sejak sinyal terakhir sampai sinyal baru.
- Risiko: Antrean bot dapat menahan hampir semua pekerja selama dua detik. Jumlah `55P03` bergantung pada saat permintaan masuk. Waktu tunggu di belakang bot diukur dari selang permintaan kunci PostgreSQL yang bertumpang tindih. Angka lokal tidak menjamin kapasitas produksi. Perubahan hanya di alat uji. Claude meninjau hasil dan memperbarui HANDOFF sesuai batasan brief.

## Tinjauan Claude (2027-01-01)

Diterima. Claude menjalankan ulang `uji.mjs` satu kali. Lulus dan gagalnya sama pada semua butir, dan seluruh `CHECKS` kosong. `hasil.json` tetap memuat angka dari Codex.

- **Butir 5 adalah kekurangan purwarupa, bukan rancangan.** OS-DB-002 §5 sudah meminta sinyal pada atau setelah tenggat, tetapi `close` di `drafts/uji-data/alat.mjs` belum memeriksanya. Perbaiki `close` menurut usulan Codex. `CHECKS` tidak menangkap kesalahan ini, jadi pengujiannya perlu dibuat terpisah.
- **Usulan tambahan: `lock_timeout` khusus sinyal bot 500 ms.** Claude mengujinya satu kali. Pada butir 4, waktu terlama pemain turun dari sekitar 2,1–2,3 detik menjadi 0,62 detik, laju naik dari 306–338 menjadi 446 aksi per detik, dan `55P03` pada pemain menjadi 0. Umur sinyal maksimum tetap 4,05 detik. Pada butir 3 bot tetap mendapat 90 dari 90 kunci. Aksi pemain tetap memakai 2 detik.
- **Butir 6 belum diuji.** Kedua usulannya masuk akal dari pembacaan §1 sampai §3: tegaskan sinyal diambil sebelum `receipt`, dan kunci `onee_quest` sebelum barang bila kemajuan mensyaratkan permintaan aktif.
