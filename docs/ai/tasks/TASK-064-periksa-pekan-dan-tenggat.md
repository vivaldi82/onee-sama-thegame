# TASK-064: Periksa pembukaan pekan dan penundaan tenggat

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop
- Status: Done

## Fase dan batas
Fase aktif: Phase 5, penilaian Gate 4. RULEBOOK §3: sebelum Gate 4, jangan membuat paket baru atau menambah teknologi. Skrip di sini hanya alat uji di `drafts/`.

## Tujuan
Cari urutan kejadian yang membuat dua rancangan yang belum diuji memberi hasil salah. Satu contoh yang gagal lebih berguna daripada banyak putaran yang lulus. Hasilnya dipakai pada kartu Gate 4.

## Dokumen input
Baca hanya bagian ini. Jangan membaca seluruh arsitektur, GDD atau log HANDOFF.
- `docs/14-adr/ADR-010-transaksi-dan-kunci.md` §Decision
- `docs/14-adr/ADR-011-waktu-basis-data.md` §Decision
- `docs/04-architecture/OS-ARC-001_Architecture-Document.md` §9, "Layanan terputus dan maintenance"
- `docs/15-change-requests/CR-017-layanan-terputus-dan-bantuan-saat-maintenance.md` §Teks usulan
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md`: FR-020, FR-059 dan FR-150
- `drafts/uji-transaksi/lab.mjs` dan `proses.mjs`, untuk dipakai ulang tanpa diubah

## Yang diperiksa
Terapkan bunyi ADR apa adanya. Bila satu hal tidak ditentukan ADR, uji setiap tafsir yang masuk akal dan sebutkan mana yang aman.

**A. Pembukaan pekan**
1. Aksi pekan lama masih memegang gerbang bersama saat aksi pertama pekan baru datang. Saldo pembuka harus memuat hasil aksi lama itu.
2. Aksi diterima Minggu 23.59.59, tetapi baru mendapat gerbang setelah pekan dibuka. Apa yang terjadi pada tarif, energi dan saldo pembuka?
3. Beberapa aksi dan pekerja membuka pekan yang sama bersamaan. Harus ada satu pembuka tanpa deadlock.
4. Satu aksi lama menahan gerbang lebih lama dari `lock_timeout` 2 detik. Apa yang diterima pembuka dan pemain lain yang mengantre?

**B. Penundaan tenggat**
5. Tenggat tepat sebelum, pada dan sesudah sinyal terakhir, lalu bot mati lebih dari batas sinyal.
6. Situs membeli paket tepat di sekitar batas 60 detik, sementara bot menyimpan sinyal pemulihan. Uji kedua urutan, termasuk sinyal yang transaksinya sudah dimulai tetapi belum commit.
7. Tombol maintenance menunggu gerbang ketika pekerja menyelesaikan tenggat. Rentang penghentian tidak boleh menghidupkan lagi tenggat yang sudah diselesaikan.

Waktu boleh diperkecil, misalnya batas 60 detik menjadi 600 ms. Atur urutan dengan titik tahan, bukan banyak putaran acak. Paling banyak 20 putaran per skenario.

## Batasan
- PostgreSQL 16 lokal dan `pg` yang sudah terpasang untuk TASK-057. Jangan memasang apa pun.
- Jangan mengubah ADR, CR, OS-ARC-001, HANDOFF atau berkas `drafts/uji-transaksi/`. Claude memperbarui HANDOFF.
- Jangan menguji ulang 14 skenario TASK-057, beban, atau listrik putus.
- Berhenti bila pemakaian Codex mendekati 95%. Tulis bagian yang sudah selesai.

## Output yang diharapkan
- `drafts/uji-pekan-tenggat/uji.mjs`: satu skrip yang menjalankan ketujuh skenario
- Bagian Hasil di berkas ini, paling banyak 40 baris

## Kriteria selesai
- [x] Ketujuh butir memiliki hasil: lulus, gagal beserta urutan kejadiannya, atau tidak ditentukan ADR
- [x] Setiap kegagalan disertai usulan perubahan ADR paling kecil, dan usulan itu diuji pada skenario yang sama
- [x] Kontainer dan volume uji sudah dibersihkan

---

## Hasil (diisi pelaksana)

**Temuan untuk Gate 4.** Situs dapat menjual paket kedaluwarsa saat sinyal pemulihan belum commit. Menyimpan sinyal dan jeda secara atomik saja masih memungkinkan urutan ini. Uji 6 juga menunjukkan mengapa waktu sinyal perlu diambil setelah mendapat kunci.

| Uji | Hasil | Urutan kejadian dan hasil pembanding |
|---|---|---|
| 1 | Lulus bila pembacaan terpisah | Aksi lama menambah 1 lalu menahan gerbang. Jika kunci dan SUM satu pernyataan, pembuka tetap membaca 99 dengan tarif 0 meski aksi lama sudah commit saat kunci diperoleh. SUM pada pernyataan berikutnya membaca 100 dengan tarif 2. |
| 2 | ADR-010 belum membedakan periode | Aksi Minggu 23.59.59 WIB masuk setelah pembukaan Senin. Memakai waktu penerimaan untuk keduanya memberi tarif 0. Memakai pekan baru untuk keduanya mengurangi energi baru dari 3/6 ke 2/5. Sesuai FR-020 dan FR-059, tarif 2, energi lama 1/1 menjadi 0/0, energi baru tetap 3/6. Saldo pembuka tetap 100, total setelah transaksi 98. |
| 3 | Lulus dengan pemeriksaan ulang | Dua aksi melepas gerbang bersama lalu bersaing dengan dua pekerja. Tanpa memeriksa lagi, satu membuka dan tiga mendapat pelanggaran kunci unik `23505`. Setelah pemeriksaan di bawah kunci eksklusif, satu membuka dan tiga memakai hasilnya, tanpa deadlock. |
| 4 | ADR-010 belum merinci `55P03` | Aksi lama menahan gerbang. Pembuka mendapat `55P03` setelah sekitar 2 detik. Pemain di belakangnya mendapat kunci bersama, melihat pekan belum dibuka, lalu rollback. Saat menjadi pembuka, ia berhasil bila gerbang dilepas atau juga mendapat `55P03` bila tetap tertahan. Tidak ada pembukaan sebagian. |
| 5 | Lulus | Sinyal terakhir pada 0 ms. Pada +2 ms pekerja hanya mengembalikan paket bertenggat −1 dan 0 ms. Tanpa konfirmasi, paket +1 ms ikut kembali. Dengan ADR-011, paket itu masih punya 1 ms saat pulih pada 61.000 ms dan baru kembali sekali setelah sinyal berikutnya. |
| 6 | Gagal tanpa koordinasi | Tenggat +1.000 ms. Pada 59.999 dan 60.000 ms situs menolak sementara sebelum commit sinyal dan mengembalikan paket sesudahnya. Pada 60.001 ms, jika sinyal juga bertanggal 60.001 ms, kedua urutan menerima pembelian karena jeda berlaku sejak 0. |
| 6a | Gagal saat bot menulis dahulu | Sinyal 60.000 ms tertahan sebelum commit. Situs pada 60.001 ms membaca sinyal 0 dan menjual. Setelah commit ternyata tidak ada jeda. Dengan sinyal 61.000 ms dan pembelian 62.001 ms, situs juga menjual meski terlambat 1 ms. Dengan `FOR SHARE`, situs menunggu lalu mengembalikan paket pada kasus pertama dan menolak sementara pada kasus kedua. |
| 6b | Gagal saat situs mengunci dahulu | Bot mulai pada 60.000 ms. Situs mengunci dan membeli pada 60.001 ms, lalu bot mendapat kunci. Waktu awal transaksi bot menghapus dasar jeda sehingga penjualan terlambat 59.001 ms. Dengan waktu setelah kunci, jeda tercatat dan sisa saat pembelian 1.000 ms. |
| 7 | Awal maintenance belum ditentukan | Klik pada 999 ms, pekerja memegang gerbang dan mengembalikan paket saat tenggat terkonfirmasi pada 1.000 ms. Panel mendapat gerbang pada 1.001 ms. Setelah maintenance berakhir pada 2.000 ms, jeda sejak klik menyisakan 1 ms untuk paket yang sudah kembali. Jeda sejak mendapat gerbang mempertahankan status kedaluwarsa. |

### Usulan kalimat ADR yang diuji

- **ADR-010, uji 1 dan 3.** Setelah memperoleh gerbang eksklusif, periksa kembali kunci unik pekan pada pernyataan SQL berikutnya. Bila sudah dibuka, gunakan hasilnya. Bila belum, hitung saldo dan simpan tarif dalam transaksi itu.
- **ADR-010, uji 2.** Gunakan pekan yang berlaku setelah aksi memperoleh gerbang untuk memeriksa pembukaan dan menentukan tarif penyelesaian. Bebankan energi harian dan mingguan menurut waktu penerimaan pertama.
- **ADR-010, uji 4.** Perlakukan `55P03` sebagai kegagalan teknis tanpa efek. Aksi yang memperoleh gerbang tetap memeriksa pembukaan dan, bila perlu, mengulang dengan waktu penerimaan semula.
- **ADR-011, uji 5.** Pertahankan syarat sinyal pada atau setelah tenggat efektif.
- **ADR-010/011, uji 6.** Setelah gerbang dan sebelum mengunci paket, pembeli dan pekerja mengunci baris sinyal dengan `FOR SHARE` hingga akhir transaksi. Baca ulang sinyal dan jeda pada pernyataan berikutnya. Bot mengambil `FOR UPDATE` pada baris yang sama sebelum membaca waktu PostgreSQL untuk sinyal dan menyimpan jeda bersamanya.
- **ADR-011, uji 7.** Catat awal maintenance dengan waktu PostgreSQL saat status berubah setelah panel memperoleh gerbang eksklusif.

### Bukti dan batas uji

- `node --check drafts/uji-pekan-tenggat/uji.mjs` dan `node drafts/uji-pekan-tenggat/uji.mjs` keluar dengan kode 0. Semua pemeriksaan, termasuk reproduksi kegagalan, sesuai harapan pada PostgreSQL 16.14, `READ COMMITTED`. Docker menunjukkan 0 kontainer dan 0 volume bernama `onee-uji-057` setelah uji.
- Jam uji PostgreSQL memakai milidetik relatif terhadap Senin 00.00 WIB atau sinyal terakhir. Kunci, antrean dan batas tunggu 2 detik berjalan nyata. Angka saldo, tarif dan energi adalah data sintetis. Uji 2 menggabungkan dua pemeriksaan periode untuk membandingkan hasilnya.
- Uji hanya memodelkan perubahan saldo, energi dan status paket yang relevan. Dampak kunci sinyal pada beban dan pesan bagi pemain saat `55P03` belum diuji. Usulan belum mengubah ADR atau keputusan Gate 4.

## Tinjauan Claude (2026-12-31)

Diterima. Claude menjalankan ulang skrip dan semua hasilnya sama. Enam usulan kalimat ADR layak dipakai, dengan satu perubahan pada uji 6.

- **Ganti kunci baris sinyal dengan kunci advisory tersendiri.** Pembeli dan pekerja memegangnya bersama, bot memegangnya eksklusif saat menyimpan sinyal. Pada TASK-057 skenario 10, pemohon `FOR SHARE` baru dapat mendahului pihak yang menunggu, sedangkan pada kunci advisory tidak. Bila hal itu terjadi pada baris sinyal, bot dapat terus menunggu dan sinyalnya terlambat. Claude mengganti kedua kunci itu pada salinan skrip, lalu semua pemeriksaan lulus dengan hasil yang sama. Salinan itu tidak disimpan. Antrean panjang pada kunci sinyal belum diuji.
- Kunci sinyal perlu mendapat tempat tetap dalam urutan ADR-010, yaitu setelah gerbang dan sebelum baris lain. Hanya aksi yang menilai tenggat yang perlu mengambilnya.
- Bot perlu mencoba lagi bila penyimpanan sinyal mendapat `55P03`. Tanpa itu, sinyal yang gagal terus selama lebih dari 60 detik akan tampak seperti layanan mati.
- Pemisahan periode pada uji 2 mengikuti FR-020 dan FR-059: tarif menurut pekan penyelesaian, energi menurut waktu penerimaan.

Ketujuh butir memiliki hasil, usulannya diuji pada skenario yang sama, dan tidak ada kontainer atau volume uji yang tersisa.
