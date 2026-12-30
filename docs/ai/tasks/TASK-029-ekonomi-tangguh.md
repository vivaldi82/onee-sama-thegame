# TASK-029: Simulasi ekonomi, lolos tanpa semua pemain wajib ikut

- Dibuat oleh: Claude
- Tanggal: 2026-12-28
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: xhigh
- Skill: karpathy-guidelines, antislop, antislop-copywriting (ringkasan), antislop-code (skrip)
- Status: Done

## Instruksi PO
Sama dengan TASK-028 (PO, 2026-12-28 00:57 dan 00:59 UTC): cari jalan keluar sampai simulasinya lolos, cara apa pun boleh, termasuk mengubah profesi. Keputusan akhir di tangan PO.

## Masalah yang tersisa dari TASK-028
M0 lolos 6/6 hanya bila 100% pemain aktif bersedia membayar 144 per pekan untuk paket desa. Pada 90%, hanya 16/30 dan 10/30 pasar lolos. Itu asumsi minat baru yang tinggi, jadi lolosnya belum meyakinkan. Semua pasar berisi pemain baru gagal, penyelesaian quest turun dari 91,1% ke 78,5%, dan peran Builder serta ujian, rumah, boss dan Mahakarya banyak disederhanakan.

## Lanjutan sesi kedua (Claude, 2026-12-28)
Sesi pertama berhenti pukul 10.48 karena batas pemakaian Codex. Bagian ini mengalahkan bagian lain di brief ini bila berbeda.
- Lanjutkan dari `drafts/simulasi-ekonomi/tangguh/LOG-PUTARAN.md`. Jangan mengulang pencarian yang sudah tercatat. `bursa.mjs`, `model.mjs`, `parameter.json` dan `rencana.mjs` mungkin setengah diubah untuk uji rotasi; periksa dulu.
- Titik terbaik: H17, 15/15 pada minat 65% dan 14/15 pada 25%, kesediaan 65%, benih penalaan.
- Hemat: paling banyak satu kelompok pencarian lagi (rotasi atau perhalusan H17), lalu bekukan, validasi pada benih baru, uji kesediaan 50%, 65%, 80%, 100%, uji pemain baru, lalu tulis laporan. Rotasi hanya boleh jadi kandidat bila versi tanpa rotasi juga divalidasi.
- Selesai paling lambat pukul 15.30. Batas pemakaian yang sama dipakai untuk pemeriksaan GDD pukul 17.00, dan pemeriksaan itu lebih penting. Bila waktunya kurang, laporkan validasi H17 apa adanya.
## Fase dan batas
Phase 2, eksplorasi. Semua batasan TASK-021 sampai TASK-028 berlaku: hanya worktree ini, GDD, loop, register dan RULEBOOK tidak diubah, tanpa commit, push, dependensi baru atau render. Ambang dan cara ukur tidak diubah.

## Target
Keenam syarat lolos di seluruh pasar seimbang pada validasi benih baru, dengan syarat tambahan:
- Kesediaan ikut pesanan desa, atau kegiatan apa pun penggantinya, diperlakukan sebagai asumsi minat. Kelulusan utama diukur pada 65%, lalu dilaporkan pada 50%, 80% dan 100%. Cari dan sebutkan tingkat keikutsertaan terendah yang masih lolos.
- Pemain yang tidak ikut tetap bisa maju tanpa hukuman.
- Pertahankan sebanyak mungkin aturan GDD. Kembalikan ujian, rumah, spesialti, boss dan Mahakarya yang disederhanakan di M0, atau tunjukkan pengaruh penyederhanaannya.

## Langkah
1. Jelaskan mengapa M0 rapuh pada 90%: syarat mana yang gagal dan kelompok mana. Periksa juga apakah pemain baru gagal karena rancangan atau karena cara ukur.
2. Cari rancangan yang produksinya menyesuaikan diri dengan permintaan, sehingga turunnya keikutsertaan mengurangi produksi dan bukan membuat stok menumpuk. Contoh: produksi menurut pesanan, pesanan dibagi rata antarprofesi dan tingkat, imbalan yang sepadan dengan biaya, pembeli dari kegiatan yang sudah ada, paket lebih kecil. Contoh ini bukan batas.
3. Cari luas, perhalus, bekukan paling banyak tiga kandidat, lalu validasi pada benih baru. Bila gagal, kembali ke langkah 2 dengan benih validasi baru lagi. Catat jumlah validasi.
4. Untuk pemain baru, uji cara membantu mereka masuk ekonomi, terpisah dari target utama.
5. Bandingkan kontrol A, M0 dan kandidat terbaik: enam syarat, penjualan tiap profesi, saldo pemain, penyelesaian quest, dan banyaknya aturan GDD yang berubah.

Jika target terbukti mustahil di bawah tingkat keikutsertaan tertentu, tunjukkan perhitungannya.

## Waktu dan batas pemakaian
Berhenti paling lambat pukul 14.00 waktu setempat; Codex dibutuhkan pukul 17.00 untuk pemeriksaan GDD. Simpan kemajuan di `LOG-PUTARAN.md` setelah setiap kelompok rancangan. Skrip sekitar satu menit per kali jalan, paralel, sisakan CPU dan RAM, tanpa mengurangi benih atau pemeriksaan.

## Output yang diharapkan
Di `drafts/simulasi-ekonomi/tangguh/`: skrip, parameter, hasil mentah, `LOG-PUTARAN.md`, dan `HASIL-AKHIR.md` paling banyak 2 halaman untuk PO yang bukan ahli statistik, Bahasa Indonesia sederhana. Isi: lolos atau tidak pada tiap tingkat keikutsertaan, apa yang dialami pemain tiap profesi terutama Builder, angka dan rentangnya, biaya bagi pemain, skenario buruk, aturan `GAME-###` yang berubah, asumsi terbesar, dan keputusan PO beserta saran.

## Kriteria selesai
- [x] Target tercapai pada validasi benih baru, atau batas keikutsertaan terendah dibuktikan
- [x] Kekekalan uang dan barang, nilai nonnegatif dan determinisme lulus pada versi akhir
- [x] Angka HASIL-AKHIR dicocokkan dengan hasil mentah lewat skrip
- [x] HANDOFF di worktree ini diperbarui

---

## Hasil (diisi pelaksana)
**Ringkasan.** Claude menyusun brief dan membatasi sesi kedua pada satu kelompok penalaan terakhir. Codex melanjutkan dari H17, menuntaskan rotasi, membekukan H17, R40 dan R40T tanpa rotasi, lalu memvalidasi sekali pada sepuluh benih baru. [Laporan PO](../../../drafts/simulasi-ekonomi/tangguh/HASIL-AKHIR.md) dan [log putaran](../../../drafts/simulasi-ekonomi/tangguh/LOG-PUTARAN.md).

**Target 65% belum tercapai.** Pada minat latihan dan pameran 65% lalu 25%, H17 lolos 28/30 dan 27/30 pasar seimbang. Seluruh kegagalan terjadi pada 10 pemain akibat selisih kas per energi di atas 0,90. R40 dan R40T sama-sama lolos 26/30 dan 25/30. A dan M0 gagal seluruhnya pada kesediaan ini. Pada minat utama, Builder H17 menjual rata-rata 88,9%, terendah 83,8%. Semua 573 nonpemesan mencapai tahap produksi pembanding dan 559 menuntaskan sedikitnya satu quest mingguan.

**Batas terbukti untuk sampel ini.** Codex menguji setiap perubahan susunan pemesan menurut undian tetap per benih, ukuran dan minat, termasuk nol dan seluruh akun. H17 lolos penuh mulai sekitar 78,42472% peluang bersedia (79% dalam persen bulat). Pada titik pertama itu, 1.250 dari 1.600 akun bersedia. Tidak ada peluang yang meloloskan seluruh pasar R40 atau R40T. Ini tidak membuktikan kemustahilan rancangan lain. Di pasar pemula H17, penggantian potongan memperkecil penurunan uang rata-rata dari 8,4% menjadi 2,8%, tetapi jumlah pasar sehat tetap 26/30.

**Bukti.** Node.js v24.18.0, enam pekerja. Dua sesi mencakup 828 konfigurasi (24.840 kasus penalaan), 4.220 kasus validasi termasuk bantuan dan 9.780 kasus pemeriksaan batas, masing-masing dua kali. Sesi kedua memakai arsip penalaan lama dan hanya menambah 180 konfigurasi rotasi. Dari direktori hasil, `node periksa.mjs` memeriksa neraca, nonnegativitas, benih, enam syarat, hasil di empat peluang, 210 kasus pembanding terdahulu, tabel log dan ringkasan. Mesin simulasi membandingkan pengulangan per kasus serta memeriksa uang, dana tertahan, barang dan energi setiap hari.

**Berkas berubah.** `drafts/simulasi-ekonomi/tangguh/` berisi skrip, parameter, pilihan beku, delapan arsip mentah dan dua laporan. Brief ini dan `docs/ai/HANDOFF.md` diperbarui.

**OPEN QUESTION.** Tidak ada OQ baru. PO belum memilih rancangan. GDD, loop, register dan aturan proyek tetap.

**Asumsi dan risiko.** Kesediaan tetap lima pekan. Model mengarahkan pemesan ke profesi yang kekurangan pembeli dan mengutamakan tingkat tinggi. H17 menghapus Blacksmith dan Jewelcraft serta membatasi energi menjadi sembilan per pekan. Quest selesai 52,9% pada minat utama. Saldo akhir pemesan rata-rata 199 dan nonpemesan 388. R40 mengandaikan pemain senior memiliki lisensi setara dan bersedia bertukar. Alat sekali pakai, efek spesialti yang belum diterapkan dan perilaku pembeli membatasi kesimpulan. Tidak ada putaran lanjutan dalam brief ini.
