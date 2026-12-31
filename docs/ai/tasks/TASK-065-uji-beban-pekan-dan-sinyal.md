# TASK-065: Uji beban pembukaan pekan dan kunci sinyal

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop
- Status: Open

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
- [ ] Setiap butir memiliki hasil: lulus, gagal beserta urutan kejadiannya, atau belum dikerjakan beserta alasannya
- [ ] Butir 1 sampai 5 melaporkan aksi per detik, p95 dan waktu terlama
- [ ] Setiap kegagalan disertai usulan perubahan terkecil, dan usulan itu diuji pada skenario yang sama
- [ ] Kontainer dan volume uji sudah dibersihkan

---

## Hasil (diisi pelaksana)
- Ringkasan:
- Berkas berubah:
- OPEN QUESTION:
- Asumsi:
- Hal yang belum selesai / risiko:
