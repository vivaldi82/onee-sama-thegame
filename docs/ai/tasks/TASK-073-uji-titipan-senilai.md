# TASK-073: Uji titipan yang nilainya setara antarprofesi

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting untuk laporan
- Status: Open

## Fase dan batas
Fase aktif: Phase 7 dalam jendela desain bersama. Dilarang menulis angka ekonomi di kode atau konfigurasi produk dan menjanjikan besaran reward. Skrip ini alat bantu.

## Tujuan
Menentukan apakah titipan "satu alat atau struktur, atau dua bahan" membuat kelima profesi setara dan menahan uang selama 180 hari. Ini satu validasi atas satu calon beku, tanpa penalaan.

## Dokumen input
- `drafts/simulasi-ekonomi/fase7-nilai/`: `README.md`, `model.mjs`, `uji.mjs`, `saring.mjs`, `rancangan.json`
- `drafts/simulasi-ekonomi/titipan/`: `saring.mjs`, `beku.json`, `periksa.mjs`
- `docs/15-change-requests/CR-021-titipan-harian-dan-upah-menyesuaikan.md` (GAME-066, GAME-706 sampai GAME-710)

Jangan membaca ulang laporan simulasi lain.

Catatan pelaksanaan: bila folder kerja berupa salinan tanpa metadata Git, jangan menjalankan Git dan jangan mengubah HANDOFF. Tulis teks entri HANDOFF di Hasil.

## Calon beku
`titipan/beku.json` dengan tiga perubahan:
- Titipan meminta 2 unit dari Miner, Jewelcraft atau Alchemy, sejenis dan setahap. Dari Blacksmith atau Builder tetap 1 unit.
- Tangga upah: 90% mulai 100% acuan, 80% mulai 107%, 70% mulai 115%, 60% mulai 122%, 50% mulai 130%.
- Pengisian 70%, ongkos 0, potongan 15%, acuan 1.000.

## Batasan
- Salin `fase7-nilai` ke `drafts/simulasi-ekonomi/titipan-senilai/`. Jangan mengubah folder asal.
- Periksa kode Claude lebih dahulu, terutama pembelian beberapa penawaran untuk satu titipan, simpanan sejenis dan setahap, hitungan uang pemain yang pergi, serta pengocokan label profesi. Perbaiki kesalahan dan laporkan pengaruhnya. Jangan mengubah calon.
- Validasi: 20 benih baru yang tidak ada di folder mana pun, 50 dan 100 pemain, minat 25% dan 65% (80 pasar).
- Laporkan dua penilaian berdampingan:
  1. Syarat TASK-072 tanpa perubahan.
  2. Syarat usulan. Per pasar: semua syarat TASK-072 kecuali bagian uang dan level 25, dengan kestabilan dihitung setelah uang pemain yang pergi dikembalikan. Lulus bila sedikitnya 72 dari 80 pasar. Gabungan seluruh pasar: saldo per akun tiap profesi sedikitnya 0,75 kali rata-rata pemain, dan median hari ke level 25 angkatan hari 90 paling banyak 1,5 kali angkatan pertama. Ketiganya wajib.
- Nilai sendiri apakah ketiga perubahan syarat itu adil. Claude mengusulkannya setelah melihat hasil. Bila salah satunya menutupi masalah nyata, tulis alasannya.
- Uji keadaan buruk pada benih yang sama: pengisian 20%, 40% dan 55%, barang termurah, praktik menurut keuntungan sendiri, tanpa pembelian pilihan, dan 10% akun tambahan.
- Cari pengisian terendah yang masih memenuhi syarat usulan, paling banyak empat titik.
- Bila gagal, sebutkan syarat dan penyebabnya. Jangan melonggarkan syarat dan jangan menala.
- Setiap perintah selesai dalam beberapa menit. Berhenti dan catat keadaan bila kuota Codex mendekati 95%.
- Jangan mengubah GDD, SRS, OS-ECO, CR atau register.

## Output yang diharapkan
- `drafts/simulasi-ekonomi/titipan-senilai/`: model, `beku.json`, `hasil.json` ringkas dan `periksa.mjs` yang mengulang validasi dan gagal bila hasil berbeda.
- `HASIL.md` di folder yang sama, paling banyak satu setengah halaman: lulus atau tidak, kedua penilaian, saldo per akun tiap profesi, pengisian terendah yang aman dan kesalahan model Claude.

## Kriteria selesai
- [ ] Neraca uang dan barang cocok di setiap pasar, termasuk simpanan titipan
- [ ] Hasil sama saat diulang dengan benih yang sama
- [ ] Semua uji keadaan buruk dilaporkan, termasuk yang gagal
- [ ] Teks entri HANDOFF ditulis di Hasil

---

## Hasil (diisi pelaksana)
- Ringkasan:
- Berkas berubah:
- Bukti:
- OPEN QUESTION:
- Asumsi:
- Hal yang belum selesai / risiko:
