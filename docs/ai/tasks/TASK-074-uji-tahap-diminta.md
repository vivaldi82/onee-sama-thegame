# TASK-074: Uji titipan dengan tahap yang diminta

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting untuk laporan
- Status: Menunggu PO memilih cara menilai. Jangan dijalankan sebelum baris "Syarat penentu" diisi

## Fase dan batas
Fase aktif: Phase 7 dalam jendela desain bersama. Dilarang menulis angka ekonomi di kode atau konfigurasi produk dan menjanjikan besaran reward. Skrip ini alat bantu.

## Tujuan
Menentukan apakah calon ini memenuhi syarat pada perilaku biasa dan pada pemain yang selalu membeli barang termurah. Satu validasi atas satu calon beku, tanpa penalaan.

## Syarat penentu
- Pilihan PO: BELUM DIISI
- Syarat dibekukan sebelum hasil dilihat. Laporkan ketiga penilaian berdampingan, apa pun pilihannya.

## Dokumen input
- `drafts/simulasi-ekonomi/fase7-murah/`: `README.md`, `model.mjs`, `saring.mjs`, `rancangan.json`
- `drafts/simulasi-ekonomi/titipan-senilai/`: `saring.mjs`, `beku.json`, `periksa.mjs`
- `docs/15-change-requests/CR-021-titipan-harian-dan-upah-menyesuaikan.md` (GAME-063, GAME-066, GAME-706 sampai GAME-710)

Jangan membaca ulang laporan simulasi lain.

Catatan pelaksanaan: bila folder kerja berupa salinan tanpa metadata Git, jangan menjalankan Git dan jangan mengubah HANDOFF. Tulis teks entri HANDOFF di Hasil.

## Calon beku
`titipan-senilai/beku.json` dengan dua tambahan:
- `minta: [1,1,1]`. Tahap yang diminta diundi per pemain dan hari. Tahap lain diterima hanya bila tahap itu tidak ditawarkan dalam jumlah cukup.
- `tarif: [[105,10],[115,15]]`. Potongan 10% mulai 105% acuan dan 15% mulai 115%. Harga jual tetap dihitung dengan potongan 15%.

## Batasan
- Salin `fase7-murah` ke `drafts/simulasi-ekonomi/titipan-tahap/`. Jangan mengubah folder asal.
- Periksa perubahan Claude lebih dahulu, yaitu pilihan tahap, penerimaan tahap lain, simpanan dan potongan dua langkah. Perbaiki kesalahan dan laporkan pengaruhnya. Jangan mengubah calon.
- Validasi: 20 benih baru yang tidak ada di folder mana pun, 50 dan 100 pemain, minat 25% dan 65% (80 pasar). Dua skenario wajib lulus: pemilihan acak dan barang termurah. Batasnya 72 dari 80 untuk masing-masing.
- Tiga penilaian, seperti di README: syarat lama, gabungan saja dan usulan penuh. Syarat gabungan: saldo per akun tiap profesi sedikitnya 0,75 kali rata-rata, dan median hari ke level 25 angkatan hari 90 paling banyak 1,5 kali angkatan pertama.
- Keadaan buruk, dilaporkan tanpa menentukan kelulusan: praktik menurut keuntungan sendiri, praktik itu bersama barang termurah, tanpa pembelian pilihan, dan 10% akun tambahan.
- Cari peluang mencoba terendah yang masih lulus dengan pembeli termurah, paling banyak empat titik antara 50% dan 70%.
- Bila gagal, sebutkan syarat dan penyebabnya. Jangan melonggarkan syarat dan jangan menala.
- Setiap perintah selesai dalam beberapa menit. Berhenti dan catat keadaan bila kuota Codex mendekati 95%.
- Jangan mengubah GDD, SRS, OS-ECO, CR atau register.

## Output yang diharapkan
- `drafts/simulasi-ekonomi/titipan-tahap/`: model, `beku.json`, `hasil.json` ringkas dan `periksa.mjs` yang gagal bila pengulangan berbeda.
- `HASIL.md` di folder yang sama, paling banyak satu setengah halaman.

## Kriteria selesai
- [ ] Neraca uang dan barang cocok di setiap pasar, termasuk simpanan titipan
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
