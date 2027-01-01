# TASK-072: Uji penuh titipan harian dan upah menyesuaikan

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting untuk laporan
- Status: Selesai dan ditinjau Claude. Belum lulus, dilanjutkan di TASK-073

## Fase dan batas
Fase aktif: Phase 7 dalam jendela desain bersama. Dilarang menulis angka ekonomi di kode atau konfigurasi produk dan menjanjikan besaran reward. Skrip ini alat bantu.

## Tujuan
Menentukan apakah CR-021 menahan uang selama 180 hari tanpa merugikan satu profesi, dan nilai parameter mana yang paling kuat.

## Dokumen input
- `docs/15-change-requests/CR-021-titipan-harian-dan-upah-menyesuaikan.md`
- `docs/06-economy/OS-ECO-003_Simulation-Framework.md` §4 dan §5
- `drafts/simulasi-ekonomi/fase7-saring/`: `README.md`, `model.mjs`, `uji.mjs`, `saring.mjs`, `rancangan-titipan.json`

Jangan membaca ulang laporan simulasi lain.

Catatan pelaksanaan: folder ini salinan cabang `claude/phase7-ekonomi` (4e32038) tanpa metadata Git. Jangan menjalankan Git dan jangan mengubah HANDOFF meski perintah umum memintanya. Tulis teks entri HANDOFF di Hasil. Claude yang membuat cabang hasil. `periksa.mjs` harus gagal bila hasil pengulangan berbeda.

## Batasan
- Salin `fase7-saring` ke `drafts/simulasi-ekonomi/titipan/`. Jangan mengubah folder asal.
- Periksa salinan itu lebih dahulu. Claude menulis perubahannya, sehingga pemeriksaan kode termasuk tugas ini. Cari terutama kesalahan pada pembelian paket, simpanan dan neraca barang.
- Perbaiki dua penyederhanaan:
  1. Giliran profesi harus mengikuti GAME-706, bukan undian bebas.
  2. Pisahkan titipan dari sakelar pembelian pilihan, agar keadaan tanpa Toko, kosmetik dan pindah profesi dapat diuji.
- Terapkan `EXP_TITIPAN` 100 dan EXP quest harian 200.
- Syarat lulus memakai usulan OS-ECO-003 §5, yang sudah ada pada `syarat` di `saring.mjs`. Laporkan juga rasio uang keluar dan masuk. Tambahkan satu syarat usulan: tiap profesi memegang sedikitnya 10% uang pemain. Patokan merata ialah 20%.
- Tahap 1, lima benih: ubah satu hal per kali dari rancangan utama, yaitu ongkos 5 dan upah 50% mulai 100% acuan. Bandingkan ongkos 0, 5 dan 10, tangga 75%/50% dan langsung 50%, potongan pasar 15% dan 20%, serta acuan 700 dan 1.000. Tingkat upah tidak boleh di bawah 50%.
- Paling banyak dua putaran perbaikan. Setelah itu bekukan satu rancangan.
- Tahap 2, satu validasi: sepuluh benih baru, 50 dan 100 pemain, minat 25% dan 65% (40 pasar). Lulus bila sedikitnya 36 pasar memenuhi semua syarat.
- Untuk rancangan beku, uji juga pengisian titipan 20%, 40% dan 70%, pemain yang selalu mengambil barang termurah, keadaan tanpa pembelian pilihan, dan 10% akun tambahan.
- Angkatan hari 90 hanya tiga sampai lima orang per pasar. Laporkan gabungan semua pasar agar syarat level 25 tidak ditentukan kebetulan.
- Bila gagal, sebutkan syarat yang gagal dan penyebabnya. Jangan melonggarkan syarat.
- Setiap perintah selesai dalam beberapa menit. Berhenti dan catat keadaan bila kuota Codex mendekati 95%.
- Jangan mengubah GDD, SRS, OS-ECO, CR atau register.

## Output yang diharapkan
- `drafts/simulasi-ekonomi/titipan/`: model, `beku.json`, `hasil.json` ringkas dan `periksa.mjs` yang mengulang validasi.
- `HASIL.md` di folder yang sama, paling banyak dua halaman: angka yang disarankan, jumlah pasar lulus per syarat, uang per profesi, saldo median dan 10% teratas, batas pengisian titipan yang masih aman, serta kesalahan yang ditemukan pada model Claude.

## Kriteria selesai
- [x] Neraca uang dan barang cocok di setiap pasar, termasuk simpanan titipan
- [x] Hasil sama saat diulang dengan benih yang sama
- [x] Semua uji keadaan buruk dilaporkan, termasuk yang gagal
- [x] Teks entri HANDOFF ditulis di Hasil

---

## Hasil (diisi pelaksana)
- Ringkasan: [Laporan](../../../drafts/simulasi-ekonomi/titipan/HASIL.md). Kandidat terkuat saat penalaan lulus 6/20. Ongkos 0 RC, potongan 15%, acuan 1.000 RC dan upah 75% lalu 50%. Validasi lulus 10/40, di bawah 36/40. Bagian uang per profesi gagal di 23 pasar, kestabilan di 8, waktu level 25 di 5 dan rasio hari 180/60 di 1. Kegagalan dapat tumpang tindih. Dengan median angkatan gabungan hasilnya 13/40.
- Berkas berubah: brief ini dan `drafts/simulasi-ekonomi/titipan/`. Salinan mencakup model, pencatatan barang, pengukuran, penalaan, pemeriksa, angka beku, hasil dan laporan. Delapan sidik berkas sumber tetap sama. Sesuai catatan pelaksanaan, teks log tersedia di bawah untuk Claude.
- Bukti: `node periksa.mjs` mengulang 220 pasar penalaan dan 240 pasar rancangan beku dengan hasil identik. Neraca uang dan barang cocok termasuk sisa paket. Saat angka pembanding 4 diubah menjadi 5 hanya di memori, pemeriksa menolak dengan `ERR_ASSERTION`.
- OPEN QUESTION: Tidak ada OQ baru. OQ-162 tetap relevan untuk menilai pemusatan uang.
- Asumsi: pemain mencoba pada 20%, 40% atau 70% hari hadir. Giliran maju meski absen dan mulai kembali saat pindah profesi. Penawaran terjangkau menyisakan 50 RC setelah pembelian. Saat acuan nol, upah penuh dan potongan nol. Akun tambahan menempati 10% slot. [Metode dan batas pengukuran](../../../drafts/simulasi-ekonomi/titipan/README.md).
- Hal yang belum selesai / risiko: tidak ada tingkat pengisian yang terbukti aman. Pemain nyata belum diuji. CR-021 tetap Proposed. Claude meninjau hasil sebelum TASK-071.

### Teks entri HANDOFF untuk Claude

```md
### 2027-01-01 — Codex — TASK-072, uji titipan dan upah
- Instruksi: brief TASK-072 dari Claude
- Dikerjakan oleh Codex: memeriksa model Claude, memperbaiki giliran, EXP, upah pembuka dan neraca, lalu menguji 11 calon dan satu rancangan beku. Pengulangan 460 pasar identik.
- Berkas berubah: [laporan dan simulasi](../../drafts/simulasi-ekonomi/titipan/HASIL.md), [TASK-072](tasks/TASK-072-uji-titipan-dan-upah.md#hasil-diisi-pelaksana).
- Keputusan / OQ baru: tidak ada. CR-021 tetap Proposed. Hanya 10/40 pasar lulus dari target 36. Di 23 pasar, setidaknya satu profesi memegang kurang dari 10% uang. Belum ada tingkat pengisian yang terbukti aman.
- Berikutnya: Claude meninjau TASK-072 sebelum TASK-071. PO menilai CR-021 bersama hasilnya.
```

## Tinjauan Claude (2027-01-01)

Diterima sebagai hasil gagal: 10 dari 40 pasar, sasarannya 36. `periksa.mjs` dijalankan ulang dan hasilnya identik untuk 460 pasar. Perubahan pada `model.mjs` dan `uji.mjs` dibandingkan dengan salinan asal dan sesuai dengan laporan. Berkas asal tidak berubah.

- **Uang yang menumpuk hampir teratasi.** Saldo hari 180 terhadap hari 60 turun dari sekitar 2,7 (TASK-070) menjadi 1,21, dan 39 dari 40 pasar memenuhi batas 1,5. Syarat kestabilan per empat pekan masih gagal di 8 pasar.
- **Penghalang terbesar ialah ketimpangan antarprofesi.** Syarat bagian uang 10% gagal di 23 pasar. Tanpa syarat itu, 27 pasar lulus, masih di bawah 36.
- **Kegagalan itu bukan akibat cara ukur.** Claude menghitung ulang dengan saldo per akun, batas setengah dari rata-rata, supaya jumlah akun tiap profesi tidak berpengaruh. Hanya 14 pasar memenuhi syarat ini dan yang lulus semua tetap 10. Terhadap rata-rata, saldo per akun Blacksmith 1,60 kali, Builder 1,44, Jewelcraft 0,75, Miner 0,74 dan Alchemy 0,63.
- **Pengisian titipan menentukan hasil.** Pada pengisian 34% hanya 3 pasar lulus, pada 17% tidak ada. Rancangan ini bergantung pada kebiasaan pemain yang belum pernah diuji.
- **Kandidat beku bukan angka yang disarankan untuk rilis.** Selisih 6/20 dan 5/20 saat penalaan terlalu kecil untuk membedakan ongkos dan tangga upah. Ongkos 10 RC jelas lebih buruk.
- Langkah yang disarankan: seimbangkan nilai jual antarprofesi lebih dahulu, sebab alat dan struktur yang mahal menarik uang ke Blacksmith dan Builder, lalu uji ulang titipan. TASK-071 sebaiknya menunggu perbaikan itu. Penyebab ini dugaan Claude dan belum diuji terpisah.

### Pemeriksaan kedua

- `periksa.mjs` diulang dan identik untuk 460 pasar. Keempat perbaikan Codex pada model Claude benar.
- Dugaan penyebab kini terbukti dalam model: titipan satu unit membayar satu kali produksi penuh kepada Blacksmith dan Builder, tetapi hanya sebagian kepada tiga profesi lain. Rinciannya ada di [penyaringan lanjutan](../../../drafts/simulasi-ekonomi/fase7-nilai/README.md).
- Sebagian kegagalan syarat 10% memang bergantung pada cara ukur. Bila label profesi dikocok, sekitar 29 dari 80 pasar tetap gagal. Ketimpangan TASK-072 nyata karena 53 dari 80 pasar gagal.
