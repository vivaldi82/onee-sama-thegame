# TASK-027: Simulasi ekonomi, nasib Builder

- Dibuat oleh: Claude
- Tanggal: 2026-12-28
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting (ringkasan), antislop-code (skrip)
- Status: Done

## Instruksi PO (2026-12-28 00:29 UTC)
"Saya sepakat dengan keduanya, karena keputusan GDD masih nanti sore, saya mau kamu berikan tugas simulasi lagi kepada astra untuk untuk builder, kalau perlu builder sedikit lebih di buff dibanding profesi lainnya agar seimbang, bila perlu, builder kita ubah secara keseluruhan profesinya, dengan builder hanya menjadi subclass, berikan semuanya kepada astra untuk simulasi"

"Keduanya" berarti kegiatan latihan dan pameran dari TASK-025/026. Arahnya disetujui PO, angkanya belum. Subclass berarti sub-profesi.

## Fase dan batas
Phase 2, eksplorasi. Semua batasan TASK-021 sampai TASK-026 berlaku: hanya worktree ini, GDD, loop, register dan RULEBOOK tidak diubah, tanpa commit, push, dependensi baru atau render. Ambang `ASUMSI.sehatSebelumUji` tidak diubah.

## Dokumen input
- Hasil di `docs/ai/tasks/TASK-026-simulasi-biaya-profesi.md`, `drafts/simulasi-ekonomi/biaya/`
- `docs/01-product/OS-LOOP-002_Job-Ecosystem-Map.md` dan bab `docs/02-gdd/` job, crafting, recipe, housing
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md` (OQ-027, OQ-031, OQ-032: graf dan sub-profesi yang sudah diputuskan PO)

## Langkah
Latihan dan pameran aktif di semua jalur, mulai dari kandidat A.
1. **Jalur 1, Builder tetap profesi dengan buff.** Uji buff dari kecil ke besar, misalnya hasil resep, biaya, energi, umur struktur, manfaat struktur bagi pembeli atau permintaan rutin yang sudah ada di GDD. Sebutkan buff terkecil yang cukup dan akibatnya bagi empat profesi lain.
2. **Jalur 2, Builder menjadi sub-profesi.** Jalankan juga walau jalur 1 membaik, supaya PO bisa membandingkan. Usulkan minimal dua susunan: di bawah profesi mana Builder berada, siapa yang mengambil pasokan dan pembelinya, dan apakah tersisa empat profesi atau ada pengganti. Setiap profesi tetap harus memasok dan membutuhkan profesi lain, tanpa profesi pusat. Hitung ulang jumlah pemain per profesi pada pasar 10, 50 dan 100.
3. Bandingkan kontrol A, terbaik jalur 1 dan terbaik jalur 2 pada benih baru yang sama, pasar 10, 50 dan 100, minat 25% dan 65%, serta skenario buruk termasuk satu profesi kosong.
4. Pada susunan terbaik, ukur latihan saja, pameran saja, keduanya dan tanpa keduanya, supaya dampak masing-masing terlihat.

## Waktu dan batas pemakaian
Selesaikan sebelum pukul 13.00 waktu setempat. Codex dibutuhkan lagi pukul 17.00 untuk pemeriksaan GDD, jadi hemat: satu sesi, tanpa putaran tambahan sesudah langkah 4. Simpan kemajuan di `LOG-PUTARAN.md`. Skrip sekitar satu menit per kali jalan, paralel, sisakan CPU dan RAM, tanpa mengurangi benih atau pemeriksaan.

## Output yang diharapkan
Di `drafts/simulasi-ekonomi/builder/`: skrip, parameter, hasil mentah, `LOG-PUTARAN.md`, dan `HASIL-BUILDER.md` paling banyak 2 halaman untuk PO yang bukan ahli statistik, Bahasa Indonesia sederhana. Isi: jalur mana yang disarankan dan sebabnya, tabel perbandingan, arti tiap jalur dari sudut pandang pemain Builder, dampak latihan dan pameran masing-masing, aturan `GAME-###`, OQ dan dokumen loop yang harus berubah untuk tiap jalur (beserta perkiraan besar perubahannya), asumsi terbesar, dan keputusan PO untuk sore ini.

## Kriteria selesai
- [x] Keempat langkah dijalankan, atau alasan melewatinya ditulis
- [x] Kekekalan uang dan barang, nilai nonnegatif dan determinisme lulus pada versi akhir
- [x] Validasi memakai benih baru dan dilaporkan terpisah
- [x] Angka HASIL-BUILDER dicocokkan dengan hasil mentah lewat skrip
- [x] HANDOFF di worktree ini diperbarui

---

## Hasil (diisi pelaksana)
**Ringkasan.** Claude menyusun brief. Codex menjalankan keempat langkah dan berhenti sesudah membandingkan kegiatan. [Laporan PO](../../../drafts/simulasi-ekonomi/builder/HASIL-BUILDER.md) menyarankan mempertahankan lima profesi dan menunda perubahan umur struktur. Belum ada buff yang cukup.

**Penalaan.** Lima benih, kedua minat, tiga ukuran. Dari 95 perubahan terhadap A, paling banyak 15/30 pasar mencapai target jual Builder. B3 mempersingkat umur nominal dari 10 ke 8 pemakaian termasuk perbaikan. Untuk empat profesi, Jewelcraft mengungguli Alchemy sebagai induk. Kedua susunan mempertahankan dua pemasok dan dua pembeli tiap profesi. Codex membekukan B3 dan Jewelcraft serta memilih B3 untuk langkah 4 sebelum validasi.

**Validasi.** Sepuluh benih baru yang sama, tanpa perubahan ambang. Tidak ada kasus sehat. Pada minat 65%, penjualan Builder naik dari 47,3% pada A ke 52,7% pada B3, di bawah 60%. Selisih kas antarprofesi naik dari 2,45 ke 2,70 per energi. Kelompok gagal mengalahkan upah mencapai 30,1% pada A, 28,0% pada B3 dan 41,7% pada Jewelcraft. Saat satu profesi kosong, semua 60 kasus kehilangan pekerjaan lanjutan.

**Kegiatan.** Pada B3 dan minat 65%, dari 608 kelompok, 450 gagal tanpa kegiatan, 393 dengan latihan, 202 dengan pameran dan 170 dengan keduanya. Pada 25%, hasilnya 450, 412, 388 dan 384. Gabungan memakai kembali 60 kasus validasi.

**Bukti.** Node.js v24.18.0, enam pekerja, tiap kasus dua kali. [Log](../../../drafts/simulasi-ekonomi/builder/LOG-PUTARAN.md) memuat metode, pembagian pemain, hasil per ukuran, dampak bagi empat profesi lain dan skenario buruk.

```text
node simulasi.mjs --penalaan --catat
node simulasi.mjs --validasi --catat
node simulasi.mjs --kegiatan --catat
PASS 2940 penalaan, 1960 validasi, 180 uji kegiatan, masing-masing × 2. Neraca harian, nonnegativitas dan determinisme lulus.
node periksa.mjs --tulis
node periksa.mjs
PASS kontrol A TASK-026, ambang TASK-021, pilihan beku, benih, neraca, kelompok, pembelian dan kedua laporan.
```

**Berkas berubah.** Di `drafts/simulasi-ekonomi/builder/` terdapat `parameter.json`, `rencana.mjs`, `resep.mjs`, `model.mjs`, `simulasi.mjs`, `periksa.mjs`, `beku.json`, tiga arsip mentah .json.gz dan kedua laporan. Codex juga memperbarui brief ini dan HANDOFF.

**Asumsi dan risiko.** Pemain yang sama berminat pada kedua kegiatan. Model menaksir manfaat EXP dan poin selama lima minggu. Empat profesi mengubah resep dan jumlah pasokan akhir sekaligus. Hasil per induk dapat menutupi kelemahan penjualan struktur. A memperoleh penalti lebih rendah daripada B3 saat validasi. Angka masih usulan Phase 2. Arah latihan dan pameran sudah disetujui PO.

**OPEN QUESTION.** Tidak ada yang baru. GAME-062, GAME-686/690/694, GAME-970/379, OQ-022 dan OQ-030 tetap terbuka. Register tidak diubah.

**Pemeriksaan keluaran.** PASS R-17/18/35/36/38 dan C-5 melalui pemeriksaan arsip dan penandaan asumsi. PASS R-02/05/15/16/31 melalui tinjauan kedua laporan dan komentar. Tidak ada UI atau aset visual.
