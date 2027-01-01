# TASK-074: Uji titipan dengan tahap yang diminta

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting untuk laporan
- Status: Done

## Fase dan batas
Fase aktif: Phase 7 dalam jendela desain bersama. Dilarang menulis angka ekonomi di kode atau konfigurasi produk dan menjanjikan besaran reward. Skrip ini alat bantu.

## Tujuan
Menentukan apakah calon ini memenuhi syarat pada perilaku biasa dan pada pemain yang selalu membeli barang termurah. Satu validasi atas satu calon beku, tanpa penalaan.

## Syarat penentu
- Pilihan PO (2027-01-01 10:16 UTC+9, OQ-164): usulan penuh. Kedua syarat gabungan juga wajib terpenuhi.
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

Catatan pelaksanaan: folder ini salinan cabang `claude/phase7-ekonomi` tanpa metadata Git. Jangan menjalankan Git dan jangan mengubah HANDOFF meski perintah umum memintanya. Tulis teks entri HANDOFF di Hasil. Claude yang membuat cabang hasil. Syarat di brief ini beku, jadi jangan mengubahnya setelah melihat hasil. Skrip pemeriksa harus gagal bila hasil pengulangan berbeda.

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
- [x] Neraca uang dan barang cocok di setiap pasar, termasuk simpanan titipan
- [x] Hasil sama saat diulang dengan benih yang sama
- [x] Semua keadaan buruk dilaporkan, termasuk yang gagal
- [x] Teks entri HANDOFF ditulis di Hasil

---

## Hasil (diisi pelaksana)
- Ringkasan: calon beku lulus OQ-164. Acak mencapai 36/56/75 pasar dan termurah 32/55/77 dari 80 menurut syarat lama, gabungan saja dan usulan penuh. Rasio saldo terendah 0,892 dan 0,835. Median waktu ke level 25 pada kedua skenario 9 dan 11 hari untuk angkatan hari 1 dan 90.
- Berkas berubah: brief ini dan [titipan-tahap](../../../drafts/simulasi-ekonomi/titipan-tahap/HASIL.md) (`barang.mjs`, `uji.mjs`, `model.mjs`, `beku.json`, `saring.mjs`, `hasil.json`, `periksa.mjs`, `HASIL.md`). Folder asal dan HANDOFF tetap utuh.
- Bukti: `node periksa.mjs` di folder hasil, Node.js v24.18.0. Neraca dan pengulangan 800 pasar uji serta 160 pembanding cocok. Tabel laporan sesuai dengan [hasil.json](../../../drafts/simulasi-ekonomi/titipan-tahap/hasil.json). Pada benih yang sama model Claude semula mencapai 79/80 di kedua skenario. Codex memindahkan undian ke setiap hari setelah quest pemula, memisahkan pasokan pasar dari simpanan dan memperbaiki hitungan pekan berpotongan. Rumus potongan transaksi sudah benar.
- Uji negatif: ketika nilai acuan acak diubah dari 75 menjadi 76 hanya di memori, `periksa.mjs` mendeteksi perbedaan dan keluar dengan kode 1 (`ERR_ASSERTION`).
- OPEN QUESTION: tidak ada yang baru.
- Asumsi: kecukupan GAME-707 dihitung dari penawaran pemain lain untuk satu jenis dan tahap, sebelum memperhitungkan dana atau simpanan. Simpanan tetap dapat dipakai. Pada pembeli termurah, 60% terendah yang lulus di antara 50%, 55%, 60%, 65% dan acuan 70%.
- Hal yang belum selesai / risiko: saat praktik mengikuti keuntungan sendiri, Blacksmith hanya mencapai 0,73986 kali rata-rata, di bawah 0,75. Pada uji 10% akun tambahan, rata-rata saldo akun utama hampir dua kali pembanding. Perilaku pemain nyata belum diketahui. Claude masih perlu meninjau hasil. CR-021 tetap Proposed.

### Teks entri HANDOFF untuk Claude

```md
### 2027-01-01 — Codex — TASK-074, uji tahap titipan
- Instruksi: brief TASK-074 dari Claude
- Dikerjakan oleh Codex: memeriksa model Claude, memperbaiki undian harian, syarat tahap lain dan hitungan pekan berpotongan. Pengulangan 800 pasar uji dan 160 pembanding identik. Neraca uang, barang dan simpanan cocok.
- Berkas berubah: [laporan dan simulasi](../../drafts/simulasi-ekonomi/titipan-tahap/HASIL.md), [TASK-074](tasks/TASK-074-uji-tahap-diminta.md#hasil-diisi-pelaksana).
- Keputusan / OQ baru: tidak ada. Menurut OQ-164, acak lulus 75/80 dan termurah 77/80. Peluang mencoba terendah yang lulus di antara titik uji termurah 60%. Praktik demi keuntungan sendiri gagal pada saldo Blacksmith (0,73986).
- Berikutnya: Claude meninjau TASK-074, lalu PO menilai CR-021.
```

## Tinjauan Claude (2027-01-01)

Diterima. Calon **lulus** menurut syarat yang dibekukan sebelum hasil dilihat (OQ-164): acak 75/80 dan termurah 77/80, batas 72, dan kedua syarat gabungan terpenuhi. `periksa.mjs` dijalankan ulang dan identik untuk 800 pasar uji dan 160 pembanding. Koreksi Codex pada model Claude diperiksa baris demi baris dan sesuai dengan GAME-707. Folder asal tidak berubah.

Claude juga menjalankan calon yang sama, tanpa perubahan, pada 40 benih lain (160 pasar per skenario):

| Skenario | Lama | Gabungan saja | Usulan penuh | Saldo terendah |
|---|---:|---:|---:|---:|
| Acak | 77 | 119 | 155 (96,9%) | 0,917 |
| Termurah | 72 | 119 | 158 (98,8%) | 0,920 |
| Termurah, mencoba 60% | 74 | 135 | 154 (96,3%) | 0,927 |
| Praktik demi keuntungan sendiri | 51 | 117 | 153 (95,6%) | **0,631** (Blacksmith) |

- **Kelulusannya tidak bergantung pada benih.** Skenario wajib lulus dengan jarak yang lebih besar daripada TASK-073.
- **Kelemahan yang tersisa ialah praktik.** Bila pemain hanya memilih praktik yang paling menguntungkan dirinya, Blacksmith memegang 0,63 kali rata-rata. Angka 0,740 pada laporan Codex terlalu dekat dengan batas 0,75, sedangkan uji ulang ini menunjukkan kekurangannya lebih besar. Perilaku ini tidak menentukan kelulusan, tetapi perlu diputuskan sebelum Gate 5.
- Keberhasilan tetap bergantung pada pemain yang mencoba titipan pada sedikitnya 60% hari hadir. Hal itu baru dapat diperiksa dengan pemain nyata, jadi perlu masuk telemetri.
- Pada uji 10% akun tambahan, akun utama menyimpan hampir dua kali saldo pembanding. TASK-071 perlu memeriksanya.
