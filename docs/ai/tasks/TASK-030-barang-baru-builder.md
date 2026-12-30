# TASK-030: Simulasi ekonomi, tiga barang baru Builder

- Dibuat oleh: Claude
- Tanggal: 2026-12-28
- Dikerjakan oleh: Codex (GPT-6.3-Astra). Claude memeriksa hasilnya sesudah selesai.
- Reasoning effort: xhigh
- Skill: karpathy-guidelines, antislop, antislop-copywriting (ringkasan), antislop-code (skrip)
- Status: Done

## Instruksi PO (2026-12-28 11:44 dan 11:45 UTC)
"Ukuran server kecil 10 pemain gagal tidak apa apa, saya lebih tidak setuju dngan barang builder lebih cepat aus, itu mungkin buff untuk builder, tapi profesi lain berasa kena nerf, saya lebih ingin builder menghasilkan hal lain yang menguntungkan player lain dan mereka pasti beli"
"ok saya sepakat dengan 3 ide tersebut, saya suka ketiganya, minta astra simulasi"

Tiga ide yang disetujui untuk disimulasikan:
1. **Perlengkapan kerja.** Habis dipakai saat cerita acak `work` yang punya pilihan berisiko. Contoh: Miner membawa lampu dan tali ke terowongan berbahaya, risikonya lebih kecil dan hasilnya lebih besar. Setiap profesi punya versinya. Tanpa perlengkapan, `work` tetap berjalan seperti biasa.
2. **Peningkatan bengkel.** Rak atau meja kerja yang menambah hasil produksi. Pembelian berhenti sesudah bengkel maksimal.
3. **Perabot rumah.** Untuk dipajang di profil dan dikoleksi, tanpa kekuatan.

## Fase dan batas
Eksplorasi. GDD 1.0 sudah disahkan PO; semua hasil USULAN dan baru bisa masuk lewat CR. Baca GDD terbaru dengan `git show origin/main:docs/02-gdd/<berkas>` karena worktree ini memakai versi lama, dan `git show origin/main:docs/ai/HANDOFF.md` untuk fase aktif. Batasan TASK-021 tetap berlaku: hanya worktree ini, dokumen SoT dan RULEBOOK tidak diubah, tanpa commit, push, dependensi baru atau render.

## Aturan uji
- Umur struktur dan alat tidak lebih pendek daripada kontrol A TASK-026 (10 pemakaian termasuk perbaikan). Jangan membuat barang profesi lain lebih cepat aus.
- Lima profesi tetap. Jangan memakai proyek desa. Latihan dan pameran tetap aktif (PO sudah setuju arahnya); laporkan juga hasil tanpa keduanya.
- Ambang dan cara ukur `ASUMSI.sehatSebelumUji` tidak diubah. Kelulusan dinilai pada pasar 50 dan 100 pemain. Hasil 10 pemain dilaporkan terpisah, bukan syarat (keputusan PO).
- "Pasti beli" harus muncul dari keuntungan, bukan dipatok. Pemain membeli hanya bila keuntungan yang diperkirakan melebihi harga. Perabot bergantung pada minat dekorasi; perlakukan minat itu sebagai asumsi dan uji pada beberapa tingkat.
- Hadiah tambahan `work` adalah sumber uang atau barang baru. Catat sebagai source dan pastikan tidak membuat uang tumbuh melewati batas.

## Langkah
1. Tetapkan ukuran sebelum menguji: keuntungan pembeli dibanding harga, batas "terasa wajib" (selisih hasil pemain dengan dan tanpa barang) dan batas "Builder terlalu unggul". Tulis alasannya.
2. Uji setiap ide sendiri, lalu pasangan dan gabungan ketiganya. Tampilkan sumbangan masing-masing.
3. Tala banyak parameter sekaligus dan ulangi dengan variasi rancangan berbeda sampai Builder menjual minimal 60% di tiap pasar 50 dan 100 pemain dan keenam syarat lolos, atau sampai batasnya bisa dijelaskan. Gabungan parameter produksi menurut pesanan boleh dipakai.
4. Untuk bengkel, uji lebih dari lima minggu supaya terlihat apa yang terjadi sesudah semua bengkel maksimal.
5. Bekukan paling banyak tiga kandidat, validasi pada benih baru, minat 65% dan 25%, dan skenario buruk termasuk pemain baru, hanya `work` dan tanpa Builder. Catat jumlah validasi.

Simpan kemajuan di `LOG-PUTARAN.md` sesudah setiap kelompok rancangan supaya bisa dilanjutkan bila batas pemakaian habis. Skrip sekitar satu menit per kali jalan, paralel, sisakan CPU dan RAM, tanpa mengurangi benih atau pemeriksaan.

## Output yang diharapkan
Di `drafts/simulasi-ekonomi/barang-builder/`: skrip, parameter, hasil mentah, `LOG-PUTARAN.md`, dan `HASIL-BARANG-BUILDER.md` paling banyak 2 halaman untuk PO yang bukan ahli statistik, Bahasa Indonesia sederhana. Isi: tercapai atau tidak, tiap barang dari sudut pandang pembeli dan Builder dengan contoh tiap profesi, sumbangan masing-masing ide, harga dan keuntungan pembeli, dampak bagi empat profesi lain, apakah terasa wajib atau membuat Builder terlalu unggul, hasil pasar 10 pemain, asumsi terbesar, aturan `GAME-###` yang terdampak, dan keputusan PO.

Untuk pemeriksaan Claude, sediakan satu perintah yang memeriksa ulang hasil dan sebutkan di Hasil: berkas dan baris yang memuat keputusan beli, sumber hadiah baru, dan perhitungan enam syarat.

## Kriteria selesai
- [x] Target tercapai pada validasi benih baru, atau batasnya dijelaskan dengan perhitungan
- [x] Kekekalan uang dan barang, nilai nonnegatif dan determinisme lulus pada versi akhir
- [x] Angka laporan dicocokkan dengan hasil mentah lewat skrip
- [x] HANDOFF di worktree ini diperbarui

---

## Hasil (diisi pelaksana)

Claude menyusun brief. Codex menyelesaikan simulasi dan [laporan PO](../../../drafts/simulasi-ekonomi/barang-builder/HASIL-BARANG-BUILDER.md). Status Done berlaku untuk eksplorasi. Claude belum meninjau hasilnya.

**Penjualan Builder lolos 120/120, keenam syarat bersama 0/120.** Tiga kandidat beku H22, R56 dan G2 mencapai sedikitnya 66,4% laku pada 50 dan 100 pemain. Pada minat latihan dan pameran 65% dan 25%, H22 rata-rata menjual 75,8% dan 73,1%. Pada 10 pemain, hasil H22 terpisah sebesar 71,7% dan 69,6%, sehat 0/20. H22 tanpa kedua kegiatan menjual 73,0% di pasar utama dan gagal syarat uang 20/20. Lihat [log dan batas perhitungan](../../../drafts/simulasi-ekonomi/barang-builder/LOG-PUTARAN.md#batas-penjualan-dan-produksi).

Pada minat 25%, sedikitnya empat kelompok profesi dan keahlian gagal mengalahkan upah pada masing-masing dari 4.560 kasus utama penalaan dan pembanding. Pada validasi H22 di minat ini, Blacksmith perlu tambahan 2.677 keberhasilan produksi pada tahap tujuan dan sedikitnya 413 penjualan untuk mencapai syarat perputaran dengan jumlah niat dan produksi tetap. Penjualan tambahan saja tidak menyelesaikan keduanya. Batas berlaku pada konfigurasi dan perilaku yang diuji.

**Berkas berubah.** Di `drafts/simulasi-ekonomi/barang-builder/` ada `parameter.json`, `beku.json`, enam skrip MJS, sepuluh arsip JSON terkompresi, log dan laporan PO. Dua berkas lain ialah brief ini dan `docs/ai/HANDOFF.md`. GDD 1.0 dan HANDOFF dibaca dari `origin/main` fdd4ad2. Tidak ada perubahan SoT, register, dependensi, commit, push atau render.

### Pemeriksaan Claude

Jalankan dari root worktree dengan Node.js v24.18.0.

```text
node drafts/simulasi-ekonomi/barang-builder/periksa.mjs
PASS jadwal, pembekuan, neraca, pembelian, enam syarat, laporan PO dan tabel bukti.
```

Codex menjalankan 13.680 kasus pembanding dan penalaan, satu putaran validasi 2.800 kasus termasuk kontrol, skenario buruk dan kegiatan mati, 1.020 pembandingan kontribusi serta 360 kasus selama 16 pekan. Setiap kasus berjalan dua kali. Codex juga mengulangi kesepuluh kelompok dengan `simulasi.mjs <kelompok> --cocok`. Semua hasil versi akhir identik dengan arsip. Perintah lengkap tanpa menimpa hasil tersedia di [log](../../../drafts/simulasi-ekonomi/barang-builder/LOG-PUTARAN.md#reproduksi). Pemeriksaan pertama sebelum penulisan modul laporan berhenti karena `laporan.mjs` belum ada. Setelah modul lengkap, pemeriksaan laporan lulus.

| Yang diperiksa | Lokasi relatif terhadap folder simulasi ini |
| --- | --- |
| Keputusan beli, cadangan, harga dan larangan membeli milik sendiri | `barang.mjs:40–76`. Nilai bengkel dan perabot di `barang.mjs:77–87`, perlengkapan di `barang.mjs:88–99` |
| Sumber uang cerita dan stok tambahan | `barang.mjs:100–104`, `model.mjs:149–153,724–731,790`. Produksi, titipan dan bonus bengkel di `barang.mjs:106–190` |
| Enam syarat TASK-021 | `model.mjs:921–966`. Pemeriksaan kedua di `periksa.mjs:54–88`. Ambang asli dibandingkan di `rencana.mjs:9–12` |

**Asumsi dan risiko.** Pembeli tahu peluang cerita, memakai stok K bersama, menaksir penjualan B dari riwayat sendiri dan memberi nilai pribadi pada P. Ambang terasa wajib 10% adalah asumsi. Keuntungan K setara 23,0% upah khusus aksi yang memakai K pada H22. Dua pasar utama H22 melewati batas uang, keduanya juga melewatinya tanpa K dengan B dan P tetap. R56 dan G2 menjaga batas uang di seluruh uji utama lima pekan. Permintaan B berhenti saat maksimal. Uji panjang memakai H22, termasuk pasar yang sudah maksimal sejak awal. Tidak ada bukti bahwa semua pemain akan membeli.

**OPEN QUESTION.** Tidak ada OQ baru untuk eksplorasi. OQ-022 tetap memakai proksi sementara. PO perlu memilih apakah ada barang yang akan diajukan lewat CR. GAME-234 hanya mengizinkan EXP pemain pada cerita `work`. Angka serta hadiah uang di sini masih usulan.
