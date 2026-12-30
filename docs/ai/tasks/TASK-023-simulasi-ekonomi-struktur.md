# TASK-023: Simulasi ekonomi, putaran struktur

- Dibuat oleh: Claude
- Tanggal: 2026-12-28
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting (ringkasan), antislop-code (skrip)
- Status: Done

## Instruksi PO
Sama dengan TASK-022 (PO, 2026-12-27 15:04 UTC): terus bekerja "hingga mendapatkan hasil yang kita inginkan", rekomendasi yang memperbaiki hasil disetujui untuk disimulasikan, profesi baru boleh dimodelkan, keputusan akhir di tangan PO. TASK-022 berhenti setelah tiga putaran penalaan satu faktor. Masih ada waktu semalaman, jadi pencarian dilanjutkan ke struktur model.

## Fase dan batas
Phase 2, eksplorasi. Semua batasan TASK-021 dan TASK-022 berlaku: hanya worktree ini, GDD, loop, register dan RULEBOOK tidak diubah, tanpa commit, push, dependensi baru atau render. Ambang `ASUMSI.sehatSebelumUji` tidak diubah.

## Dokumen input
- `docs/ai/tasks/TASK-022-iterasi-simulasi-ekonomi.md` (Batasan dan Hasil), `drafts/simulasi-ekonomi/lanjutan/`
- Bab `docs/02-gdd/` yang relevan, terutama marketplace, trading, job, crafting dan OS-GDD-003

## Langkah
1. Kelayakan dulu: hitung dari resep, energi, umur alat dan jumlah pemain apakah keenam syarat bisa dipenuhi bersamaan. Sebutkan syarat mana yang saling bertabrakan atau mustahil, dan parameter apa penyebabnya.
2. Turunkan harga dari biaya, supaya setiap resep yang laku memberi laba di atas upah `work` pada tingkat yang sama. Hasil TASK-022 menunjukkan laba itu di bawah upah.
3. Periksa perilaku yang mungkin tidak realistis: harga tetap, pemain terus memproduksi barang tak laku, stok awal kosong. Uji harga yang mengikuti stok dan permintaan, serta produksi menurut pesanan atau stok, sejauh diizinkan aturan pasar GDD.
4. Cari beberapa parameter sekaligus (bukan hanya satu faktor), lalu perhalus di sekitar hasil terbaik.
5. Bila masih gagal, uji perubahan aturan sebagai USULAN satu per satu, lalu profesi keenam. Uji sungguh-sungguh, termasuk pada pasar 10 pemain, dan bandingkan dengan lima profesi pada benih yang sama. Tolak bila kalah, dengan angkanya.
6. Bekukan paling banyak dua kandidat, lalu validasi pada benih baru yang belum pernah dipakai TASK-021 dan TASK-022, termasuk semua skenario buruk.

Berhenti bila lolos pada validasi, atau bila langkah 1 sampai 5 sudah dijalankan dan pencarian tidak lagi membaik. Jangan membuat asumsi yang tidak masuk akal agar lolos. Kegagalan yang dijelaskan dengan jujur tetap hasil sah.

Bila batas pemakaian Codex hampir habis, simpan kemajuan di `LOG-PUTARAN.md` supaya bisa dilanjutkan. Skrip sekitar satu menit per kali jalan, bagian yang mandiri berjalan paralel, sisakan CPU dan RAM, tanpa mengurangi benih atau pemeriksaan.

## Output yang diharapkan
Di `drafts/simulasi-ekonomi/struktur/`: skrip, parameter, hasil mentah, `LOG-PUTARAN.md`, dan `HASIL-PAGI.md` paling banyak 2 halaman, Bahasa Indonesia sederhana untuk PO yang bukan ahli statistik. Isi: lolos atau tidak, syarat mana yang lolos dan gagal pada tiap ukuran pasar (awal, TASK-022, terbaik sekarang), angka terbaik dengan rentangnya, nasib tiap profesi, hasil uji profesi keenam, aturan `GAME-###` yang diusulkan berubah, asumsi terpenting, dan keputusan PO beserta saran.

## Kriteria selesai
- [x] Keenam langkah dijalankan, atau alasan melewatinya ditulis
- [x] Kekekalan uang dan barang, nilai nonnegatif dan determinisme lulus pada versi akhir
- [x] Validasi memakai benih baru dan dilaporkan terpisah
- [x] Angka HASIL-PAGI dicocokkan dengan hasil mentah lewat skrip
- [x] HANDOFF di worktree ini diperbarui

---

## Hasil (diisi pelaksana)

**Eksplorasi selesai. Ekonomi belum lolos.** Claude menyusun brief. Codex menjalankan keenam langkah, menyusun [laporan PO](../../../drafts/simulasi-ekonomi/struktur/HASIL-PAGI.md) dan mencatat kelayakan, penalaan, aturan dan validasi di [log putaran](../../../drafts/simulasi-ekonomi/struktur/LOG-PUTARAN.md). Tidak ada keputusan desain atau perubahan ambang.

Penalaan pada lima benih menghasilkan 0 dari 8.680 kasus sehat. Sesudah pencarian gabungan dan perhalusan, tiga kelompok perubahan berurutan tidak memperbaiki hasil. Dua usulan terpisah (GAME-461 dan GAME-179) kalah dari C. Perakit juga kalah pada ketiga ukuran. Pada 10 pemain, lima profesi lolos batas uang 5/5 kali, enam profesi 0/5. Dua rotasi kekurangan pemain tetap gagal. Hanya C dibekukan sebelum validasi.

Pada sepuluh benih baru, 0 dari 1.100 kasus lolos, termasuk kontrol dan skenario buruk. Pada 30 pasar seimbang C, uang lolos 29 kali, event dan pangsa transaksi masing-masing 30 kali, kesetaraan 9 kali, barang dan insentif 0 kali. Semua 250 kelompok L3 gagal mengalahkan upah. Jumlah kasus mencakup kondisi berulang. Tidak ada rentang aman penuh.

**Berkas berubah.** Di `drafts/simulasi-ekonomi/struktur/` terdapat `parameter.json`, `beku.json`, `biaya.mjs`, `model.mjs`, `simulasi.mjs`, `periksa.mjs`, `kelayakan.json`, ringkasan dan arsip mentah `penalaan.json[.gz]` serta `validasi.json[.gz]`, `LOG-PUTARAN.md` dan `HASIL-PAGI.md`. Codex juga memperbarui brief ini dan `docs/ai/HANDOFF.md`. TASK-021/022 tetap utuh.

**Bukti.** Dari root worktree dengan Node.js v24.18.0, simulasi lengkap berjalan sekitar 40 detik. Kedua arsip mentah identik saat diulang (Get-FileHash). Pemeriksa membaca arsip, menghitung ulang enam syarat, memeriksa kontrol lama, pemisahan benih, parameter beku, tabel skenario dan teks laporan.

```text
node drafts/simulasi-ekonomi/struktur/simulasi.mjs
PASS 8680 uji x 2, neraca harian, nonnegatif, determinisme, pekerja 6
PASS 1100 uji x 2, neraca harian, nonnegatif, determinisme, pekerja 6
node drafts/simulasi-ekonomi/struktur/periksa.mjs
PASS 8680 penalaan, 1100 validasi. Neraca, ambang, benih, kontrol, tabel log dan HASIL-PAGI cocok.
```

**Asumsi dan risiko.** Harga menutup biaya bila satu resep laku seluruhnya. Sinyal permintaan berasal dari pencarian barang tanpa jaminan pembelian. Model utama memulai pasar tanpa stok, mempertahankan keahlian dan mengabaikan ujian. Umur penuh alat dipakai untuk membagi biaya. Hasil nyata peka terhadap penjualan L3, tingkat kehadiran, umur alat dan pilihan pemain. Tidak ada bukti bahwa seluruh kemungkinan lima profesi mustahil. Hasil hanya usulan Phase 2.

**OPEN QUESTION.** Tidak ada pertanyaan baru. Pertanyaan TASK-021/022 tentang penilaian stok tak laku (GAME-062), biaya energi dan jeda Mahakarya (GAME-970/379), penyebut transaksi (OQ-022) serta bukti independensi akun (OQ-030) tetap terbuka. Register tidak diubah sesuai brief.
