# TASK-077: Uji Toko Onee-sama dengan upah tetap

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting untuk laporan
- Status: Ready

## Fase dan batas
Fase aktif: Phase 7 dalam jendela desain bersama. Dilarang menulis angka ekonomi di kode atau konfigurasi produk dan menjanjikan besaran reward. Skrip ini alat bantu.

## Tujuan
Menentukan apakah draf kedua CR-021 lulus dengan upah dan potongan tetap. Satu validasi atas satu calon beku, tanpa penalaan.

## Dokumen input
- `docs/15-change-requests/CR-021-titipan-harian-dan-upah-menyesuaikan.md`, bagian Perubahan teks
- `docs/06-economy/OS-ECO-003_Simulation-Framework.md` §4, §5 dan bagian OQ-166 (syarat penentu)
- `drafts/simulasi-ekonomi/fase7-tetap/`: `README.md`, `model.mjs`, `saring.mjs`, `calon.json`
- `drafts/simulasi-ekonomi/titipan-tahap/`: `beku.json`, `saring.mjs`, `periksa.mjs`

Jangan membaca laporan simulasi lain.

## Calon beku
`titipan-tahap/beku.json` ditambah `expAlat: 1.5` dan isi pertama `calon.json` ("90% ikut, minat setelah 50 0.9, harga dengan potongan 5%").

## Batasan
- Salin ke `drafts/simulasi-ekonomi/toko-onee-sama/`. Jangan mengubah folder asal.
- Periksa dahulu perubahan Claude pada `fase7-tetap/model.mjs` terhadap `titipan-tahap/model.mjs`: upah dan potongan tetap, bekal, koleksi, hiasan, minat setelah level 50 dan pengali EXP alat. Perbaiki kesalahan dan laporkan pengaruhnya. Jangan mengubah calon.
- 20 benih baru yang tidak ada di folder mana pun, 50 dan 100 pemain, minat 25% dan 65% (80 pasar), 180 hari. Tulis benih sebelum menjalankan uji.
- Empat skenario wajib lulus: acak, termurah, praktik demi keuntungan sendiri, serta praktik itu bersama termurah. Batasnya 72 dari 80 untuk masing-masing dan kedua syarat gabungan terpenuhi.
- Laporkan empat angka berdampingan di setiap skenario: syarat lama, gabungan saja, penuh (OQ-164) dan OQ-166 yang menentukan.
- Dilaporkan tanpa menentukan kelulusan, dengan pembeli acak: titipan dicoba 50% hari hadir, 80% pemain berbelanja dengan minat 0,5 setelah level 50, 70% dengan minat 0,5, 10% akun tambahan, serta 200 pemain (20 pasar).
- Laporkan juga saldo per akun tiap profesi, bagian uang 10% teratas, pengeluaran per pemain per pekan untuk bekal, koleksi dan hiasan, serta bagian barang Builder yang laku.
- Bila gagal, sebutkan syarat dan penyebabnya. Jangan melonggarkan syarat dan jangan menala.
- Setiap perintah selesai dalam beberapa menit. Berhenti dan catat keadaan bila kuota Codex mendekati 95%.
- Jangan mengubah GDD, SRS, OS-ECO, CR, register atau HANDOFF. Bila folder kerja tidak memiliki metadata Git, jangan menjalankan Git.

## Output yang diharapkan
- `drafts/simulasi-ekonomi/toko-onee-sama/`: model, `beku.json`, `hasil.json` ringkas dan `periksa.mjs` yang gagal bila pengulangan berbeda.
- `HASIL.md` di folder yang sama, paling banyak satu setengah halaman.

## Kriteria selesai
- [ ] Keempat skenario wajib dinyatakan lulus atau gagal
- [ ] Neraca uang dan barang cocok di setiap pasar
- [ ] Hasil sama saat diulang dengan benih yang sama
- [ ] Semua keadaan buruk dilaporkan, termasuk yang gagal
- [ ] Teks entri HANDOFF ditulis di Hasil

---

## Hasil (diisi pelaksana)
- Ringkasan:
- Berkas berubah:
- Bukti:
- OPEN QUESTION:
- Asumsi:
- Hal yang belum selesai / risiko:
