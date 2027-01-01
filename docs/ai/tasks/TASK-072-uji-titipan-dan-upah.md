# TASK-072: Uji penuh titipan harian dan upah menyesuaikan

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting untuk laporan
- Status: Open. Dijalankan sebelum TASK-071

## Fase dan batas
Fase aktif: Phase 7 dalam jendela desain bersama. Dilarang menulis angka ekonomi di kode atau konfigurasi produk dan menjanjikan besaran reward. Skrip ini alat bantu.

## Tujuan
Menentukan apakah CR-021 menahan uang selama 180 hari tanpa merugikan satu profesi, dan nilai parameter mana yang paling kuat.

## Dokumen input
- `docs/15-change-requests/CR-021-titipan-harian-dan-upah-menyesuaikan.md`
- `docs/06-economy/OS-ECO-003_Simulation-Framework.md` §4 dan §5
- `drafts/simulasi-ekonomi/fase7-saring/`: `README.md`, `model.mjs`, `uji.mjs`, `saring.mjs`, `rancangan-titipan.json`

Jangan membaca ulang laporan simulasi lain.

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
- [ ] Neraca uang dan barang cocok di setiap pasar, termasuk simpanan titipan
- [ ] Hasil sama saat diulang dengan benih yang sama
- [ ] Semua uji keadaan buruk dilaporkan, termasuk yang gagal
- [ ] Teks entri HANDOFF ditulis di Hasil

---

## Hasil (diisi pelaksana)
- Ringkasan:
- Berkas berubah:
- OPEN QUESTION:
- Asumsi:
- Hal yang belum selesai / risiko:
