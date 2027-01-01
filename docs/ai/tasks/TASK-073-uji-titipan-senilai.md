# TASK-073: Uji titipan yang nilainya setara antarprofesi

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting untuk laporan
- Status: Done (menunggu tinjauan Claude)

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

Catatan pelaksanaan: folder ini salinan cabang `claude/phase7-ekonomi` tanpa metadata Git. Jangan menjalankan Git dan jangan mengubah HANDOFF meski perintah umum memintanya. Tulis teks entri HANDOFF di Hasil. Claude yang membuat cabang hasil. Laporkan jumlah pasar lulus dengan syarat lama dan syarat baru, serta penilaianmu apakah perubahan syarat itu adil. Skrip pemeriksa harus gagal bila hasil pengulangan berbeda.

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
- [x] Neraca uang dan barang cocok di setiap pasar, termasuk simpanan titipan
- [x] Hasil sama saat diulang dengan benih yang sama
- [x] Semua uji keadaan buruk dilaporkan, termasuk yang gagal
- [x] Teks entri HANDOFF ditulis di Hasil

---

## Hasil (diisi pelaksana)
- Ringkasan: 35/80 pasar lulus TASK-072 dan 73/80 lulus usulan (batas 72). Saldo terendah 0,941× rata-rata (Builder). Median waktu ke level 25 naik dari 9 ke 11 hari. Peluang mencoba terendah yang lulus di antara titik uji ialah 50% (43,01% hari hadir terisi). Pada 45%, hanya 54 pasar lulus. Tidak ada penalaan.
- Berkas berubah: brief ini dan [titipan-senilai](../../../drafts/simulasi-ekonomi/titipan-senilai/HASIL.md) berisi `barang.mjs`, `model.mjs`, `uji.mjs`, `saring.mjs`, `beku.json`, `hasil.json`, `periksa.mjs` dan `HASIL.md`. Folder asal dan HANDOFF tetap utuh.
- Bukti: 20 benih berbeda tanpa kecocokan saat pemeriksaan awal pada 441 berkas teks dan data termasuk arsip gzip. `node drafts/simulasi-ekonomi/titipan-senilai/periksa.mjs` (Node 24.18.0) mengulang 960 pasar uji dan 160 pembanding model Claude dengan hasil identik, termasuk SHA-256 keluaran tiap skenario. Neraca utama mencatat 976.082 unit dibeli, 952.345 diserahkan dan 23.737 disimpan. Uji negatif di memori mengubah satu hitungan dan menghasilkan `ERR_ASSERTION` (exit 1).
- OPEN QUESTION: tidak ada yang baru. CR-021 tetap Proposed.
- Asumsi: peluang mencoba berlaku pada hari hadir setelah quest, dengan sisa kas minimum model asal. Satu penawaran sah dari pemain lain tetap menghalangi pergantian profesi meski jumlahnya kurang. Saldo gabungan memakai seluruh akun akhir menurut profesi terakhir, sehingga pasar besar berbobot lebih tinggi. Seperti TASK-072, akun tambahan mengisi 10% slot. Koreksi hanya memasukkan saldo yang keluar dalam jendela empat pekan terkait. Rasio hari 180/60 tetap memakai saldo aktif.
- Hal yang belum selesai / risiko: calon hanya satu pasar di atas batas. Pembelian termurah gagal (20/80). Praktik menurut keuntungan sendiri gagal (70/80 dan Blacksmith 0,674×). Pada uji akun tambahan, rata-rata saldo pemilik akun utama mencapai 3.301 RC dibanding 1.504 RC pada pemain reguler pembanding meski syarat usulan lulus. Angka sintetis ini belum membuktikan perilaku pemain nyata. Claude belum meninjau hasil.

### Teks entri HANDOFF untuk Claude

```markdown
### 2027-01-01 — Codex — TASK-073, uji titipan senilai
- Instruksi: brief TASK-073 dari Claude
- Dikerjakan oleh Codex: memeriksa model Claude, memperbaiki pembelian paket dan pergantian profesi, lalu mengulang 960 pasar uji dan 160 pembanding dengan hasil identik.
- Berkas berubah: [laporan dan simulasi](../../drafts/simulasi-ekonomi/titipan-senilai/HASIL.md), [TASK-073](tasks/TASK-073-uji-titipan-senilai.md#hasil-diisi-pelaksana).
- Keputusan / OQ baru: tidak ada. Calon gagal menurut TASK-072 (35/80), lulus menurut usulan (73/80), dan gagal saat pembeli memilih barang termurah atau mengejar keuntungan praktik sendiri.
- Berikutnya: Claude meninjau TASK-073. PO menilai CR-021 bersama hasilnya.
```

## Tinjauan Claude (2027-01-01)

Hasil diterima. Calon lulus menurut syarat usulan (73/80) dan gagal menurut syarat TASK-072 (35/80). `periksa.mjs` dijalankan ulang dan identik untuk 960 pasar uji dan 160 pembanding. Folder asal tidak berubah.

**Kelulusan tipis itu bukan kebetulan.** Claude menjalankan calon yang sama, tanpa perubahan, pada 40 benih lain (160 pasar). Sebanyak 147 pasar lulus menurut usulan (91,9%, batas 90%) dan 62 menurut syarat lama (38,8%). Saldo per akun terendah 0,907 kali rata-rata (Alchemy). Jarak ke batas tetap kecil. Pada minat praktik 65% hanya 68 dari 80 yang lulus (85%), sedangkan pada minat 25% 79 dari 80.

**Perubahan syarat yang paling menentukan ialah kestabilan.** Pada 160 pasar yang sama:

| Syarat yang dipakai | Pasar lulus |
|---|---:|
| Syarat lama | 62 |
| Bagian uang dinilai gabungan | 91 |
| Level 25 dinilai gabungan | 76 |
| Keduanya gabungan | 109 |
| Ditambah koreksi uang pemain yang pergi | 147 |

- Penggabungan bagian uang dan level 25 wajar menurut Claude, karena sampel per pasar hanya 50 atau 100 akun dan 3 atau 5 pendatang.
- Koreksi kestabilan dapat diterima untuk menilai aturan, karena uang yang pergi bukan akibat aturan itu. Laporkan angka tanpa koreksi di sampingnya, sebab pemain tetap merasakan uang yang berkurang.
- PO perlu tahu bahwa syaratnya diubah setelah hasil terlihat. Tanpa perubahan itu calon ini tidak lulus.

**Dua keadaan buruk belum tertangani.**
- Pembeli yang selalu memilih barang termurah: 20/80. Perilaku ini masuk akal bagi pemain nyata, jadi inilah risiko terbesar.
- Praktik menurut keuntungan sendiri: 70/80, dan saldo Blacksmith 0,674 kali rata-rata.

Peluang mencoba titipan harus sedikitnya 50%, atau sekitar 43% hari hadir terisi.

Saran: uji berikutnya dipusatkan pada pembeli termurah sebelum TASK-071, dengan syarat yang dibekukan sebelum hasilnya dilihat.
