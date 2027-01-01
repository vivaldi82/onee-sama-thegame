# TASK-077: Uji Toko Onee-sama dengan upah tetap

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting untuk laporan
- Status: Done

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

Catatan pelaksanaan: folder ini salinan tanpa metadata Git. Jangan menjalankan Git dan jangan mengubah HANDOFF meski perintah umum memintanya. Tulis teks entri HANDOFF di Hasil. Claude yang membuat cabang hasil. Syarat di brief ini beku, jadi jangan mengubahnya setelah melihat hasil. Skrip pemeriksa harus gagal bila hasil pengulangan berbeda.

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
- [x] Keempat skenario wajib dinyatakan lulus atau gagal
- [x] Neraca uang dan barang cocok di setiap pasar
- [x] Hasil sama saat diulang dengan benih yang sama
- [x] Semua keadaan buruk dilaporkan, termasuk yang gagal
- [x] Teks entri HANDOFF ditulis di Hasil

---

## Hasil (diisi pelaksana)
- Ringkasan: Keempat skenario wajib lulus OQ-166. Acak mencapai 75/80, termurah 79/80, praktik demi keuntungan sendiri 78/80 dan gabungannya 79/80. Keduanya, saldo per akun profesi dan waktu ke level 25, memenuhi syarat gabungan di seluruh skenario. [Laporan](../../../drafts/simulasi-ekonomi/toko-onee-sama/HASIL.md) memuat empat cara penilaian dan lima uji tambahan.
- Berkas berubah: brief ini dan `drafts/simulasi-ekonomi/toko-onee-sama/` (`model.mjs`, `beku.json`, `hasil.json`, `periksa.mjs`, `HASIL.md`). Sesuai catatan pelaksanaan, HANDOFF tetap utuh di salinan ini.
- Bukti: Codex memeriksa perbedaan kedua model, memeriksa keunikan 20 benih dan menyimpannya sebelum uji. Dari folder hasil, `node periksa.mjs --simpan` membuat acuan satu kali. `node periksa.mjs` menghasilkan ringkasan dan SHA-256 identik, termasuk neraca uang dan barang yang cocok di 660 pasar. Uji negatif dengan SHA-256 acak yang diubah di memori memicu `ERR_ASSERTION`.
- Pemeriksaan model: upah penuh, harga dan potongan 5% dengan pembulatan ke atas pada potongan, EXP alat Blacksmith ×1,5 dan penurunan minat titipan serta bekal sesuai calon. Model asal menggabungkan belanja dengan kosmetik lama dan tidak mencatat hadiah koleksi titipan. Salinan memisahkan ketiga pengeluaran, menghitung hadiah dan mengabaikan jalur upah serta tarif berubah. Angka goyangan tambahan pada saringan Claude memakai koreksi pemain keluar. OQ-166 memakai saldo aktif tanpa koreksi. Batas 1,5 yang turut diperiksa saringan tidak mengubah hasil karena batas 1,2 lebih ketat. Pembandingan dengan model asal pada 660 pasar yang sama memberi empat skor, total saldo tiap profesi dan jumlah titipan terpenuhi yang identik.
- OPEN QUESTION: Tidak ada yang baru.
- Asumsi: peluang dasar titipan 50% tetap dikalikan 0,9 pada level 50. Minat bekal dan koleksi memakai kelompok pemain yang sama. Hiasan tersedia bagi semua pemain biasa pada awal pekan. Model menghitung tingkat koleksi tanpa batas persediaan set bulanan. Uji 200 pemain membagi benih berselang-seling, sepuluh per minat praktik.
- Hal yang belum selesai / risiko: minat nyata belum diketahui. Saat minat titipan dan bekal pada level 50 turun separuh, belanja 80% dan 70% hanya mencapai 59/80 dan 51/80. Dalam uji akun tambahan, saldo akun utama rata-rata 416 RC dibanding 269 RC pada pembanding. Claude belum meninjau hasil ini dan CR-021 masih Proposed.

### Teks entri HANDOFF untuk Claude

```md
### 2027-01-01 11:18 — Codex — TASK-077, uji Toko Onee-sama
- Instruksi: brief TASK-077 dari Claude
- Dikerjakan oleh Codex: memeriksa model Claude, memisahkan belanja dan hadiah koleksi, lalu menguji satu calon beku tanpa penalaan. Keempat skenario wajib lulus OQ-166 di 75, 79, 78 dan 79 dari 80 pasar. Neraca cocok dan hasil identik saat 660 pasar diulang. Pada minat setelah level 50 sebesar 0,5, belanja 80% dan 70% hanya mencapai 59 dan 51 dari 80.
- Berkas berubah: [laporan dan simulasi](../../drafts/simulasi-ekonomi/toko-onee-sama/HASIL.md), [TASK-077](tasks/TASK-077-uji-toko-onee-sama.md).
- Keputusan / OQ baru: tidak ada.
- Berikutnya: Claude meninjau hasil, lalu PO menilai draf kedua CR-021.
```

## Tinjauan Claude (2027-01-01)

Diterima. Calon **lulus** keempat skenario wajib menurut OQ-166 (75, 79, 78 dan 79 dari 80, batas 72) dan kedua syarat gabungan terpenuhi. `periksa.mjs` dijalankan ulang dan identik di 660 pasar. Perubahan model diperiksa baris demi baris. Perubahan Codex hanya memisahkan pencatatan belanja dan membuang jalur yang tidak dipakai.

**Kelulusan ini bergantung pada syarat yang dipilih.** Menurut OQ-164 penuh hasilnya 12 sampai 14, menurut syarat lama 37 sampai 49. OQ-166 dipilih PO sebelum uji ini, tetapi diusulkan Claude setelah hasil hitungan ringan terlihat.

Claude menjalankan calon yang sama pada 40 benih lain (160 pasar per baris, batas setara 144):

| Keadaan | Lama | Gabungan | OQ-164 penuh | OQ-166 |
|---|---:|---:|---:|---:|
| Acak | 74 | 96 | 22 | 153 |
| Termurah | 73 | 96 | 19 | 158 |
| Praktik demi keuntungan sendiri | 101 | 121 | 36 | 158 |
| Praktik itu dan termurah | 101 | 114 | 33 | 159 |
| 80% berbelanja, minat setelah level 50 tetap 0,9 | 65 | 80 | 17 | 152 |
| 70% berbelanja, minat 0,9 | 53 | 61 | 9 | 144 |
| 90% berbelanja, minat 0,5 | 58 | 89 | 12 | 148 |
| 85% berbelanja, minat 0,7 | 54 | 75 | 13 | 150 |
| 80% berbelanja, minat 0,5 | 48 | 74 | 9 | **138** |

- **Empat skenario wajib tetap lulus pada benih lain.** Kegagalan Blacksmith dari TASK-074 sudah hilang: saldo terendah antarprofesi 0,858.
- **Calon tahan terhadap satu kelemahan, tetapi tidak terhadap dua sekaligus.** Bila hanya peserta belanja turun ke 80%, atau hanya minat setelah level 50 turun separuh, pasar masih lulus. Peserta 70% tepat di batas. Keduanya bersama gagal karena uang menumpuk.
- **Akibat bagi rancangan:** yang dilindungi cukup salah satu. Hadiah titipan dan isi toko yang tetap menarik setelah level 50 lebih mudah dijaga daripada memaksa semua pemain berbelanja.
- Saldo rata-rata hari 180 hanya sekitar 250 RC per akun, sedangkan pemain dalam model berhenti berbelanja pada 300 RC. Batas berhenti itu asumsi dan ikut menentukan hasil. Kebiasaan menabung pemain nyata perlu dipantau sejak masa uji.
- Pada uji akun tambahan, akun utama menyimpan 416 dibanding 269 RC. Selisihnya mengecil dari hampir dua kali (TASK-074) menjadi sekitar 1,5 kali. TASK-071 tetap diperlukan.
