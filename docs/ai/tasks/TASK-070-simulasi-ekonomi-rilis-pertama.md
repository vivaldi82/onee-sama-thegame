# TASK-070: Simulasi ekonomi rilis pertama selama 180 hari

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting untuk laporan
- Status: Open

## Fase dan batas
Fase aktif: Phase 7 dalam jendela desain bersama. "Phase 7: Menulis angka ekonomi di kode atau konfigurasi, menjanjikan besaran reward" dilarang sebelum selesai. Skrip ini alat bantu, bukan kode produk.

## Tujuan
Menentukan satu susunan angka untuk rilis pertama yang menjaga uang tetap stabil selama 180 hari, dengan Builder menjual sedikitnya 60% barangnya dan setiap profesi berguna. Simulasi lama belum dapat menjawabnya. Semua pemain dimulai dengan 300 satuan, jumlah pemain tetap, pembelian galeri ikut dihitung dan penjualan selalu per satuan.

## Dokumen input (baca, jangan diringkas ulang)
- `docs/06-economy/OS-ECO-001_Economy-Design-Document.md` §1 sampai §4
- `docs/06-economy/OS-ECO-002_Faucet-Sink-Model.md`
- `docs/06-economy/OS-ECO-003_Simulation-Framework.md` §2 sampai §4
- `drafts/simulasi-ekonomi/builder-inti/`: `model.mjs`, `barang.mjs`, `uji.mjs`, `jalan.mjs`, `beku.json` (objek K)
- `docs/02-gdd/OS-GDD-001_Game-Design-Document.md` §Pengecualian rilis pertama

Jangan membaca ulang laporan TASK-021 sampai TASK-060. Hasil yang diperlukan sudah ada di OS-ECO-003.

## Batasan
- Salin model `builder-inti` ke folder baru dan ubah seperlunya. Jangan mengubah folder lama.
- Skala uang 10 Rosa Coins per satuan lama. Semua uang bilangan bulat. Potongan dibulatkan ke atas.
- Ubah enam hal pada model:
  1. Permainan dibuka dengan uang nol. Uang pertama berasal dari quest pemula dan hadiah tujuh hari.
  2. Pemain bertambah. Mulai 30 pemain, lalu masuk bertahap sampai 50 atau 100 pada hari 60. Sebanyak 5% pemain berhenti tiap empat pekan dan diganti pemain baru. Uang pemain yang berhenti tetap ada, tetapi tidak dihitung sebagai uang pemain aktif.
  3. Profil kasual, reguler dan intensif 40%, 40% dan 20%, dengan energi menurut OS-ECO-002 §1.
  4. Penjualan paket. Bandingkan satuan dengan paket sampai lima unit.
  5. Tidak ada galeri, sketsa, latihan, pameran, perbaikan dan boss. Praktik tetap ada. Umur alat 10, cerita 10%.
  6. Toko, kosmetik dan biaya pindah menjadi pembelian pilihan. Uji tanpa pembelian pilihan sebagai keadaan terburuk.
- Semua level profesi dibatasi 50 dan ada satu ujian pada level 25. Pakai kurva EXP dari OS-ECO-001.
- Tahap 1, penalaan, lima benih: ubah satu hal per kali dari kandidat utama. Bandingkan bentuk dan besar potongan (ECO-014), upah Intermediate (ECO-010), modal awal (ECO-011 dan ECO-013), acuan uang per pemain aktif dan acuan tetap (ECO-015), serta bonus berisiko (ECO-041). Jangan menguji seluruh kombinasi.
- Bila kandidat utama gagal, paling banyak dua putaran perbaikan. Setelah itu laporkan syarat yang tidak tercapai.
- Tahap 2, validasi: bekukan satu rancangan, lalu jalankan satu kali dengan sepuluh benih baru, dua ukuran dan minat praktik 25% serta 65% (40 pasar). Jangan menala ulang setelahnya.
- Sertakan satu uji akun tambahan: 10% akun hanya bekerja dan memindahkan uangnya lewat pembelian mahal (ECO-101 dan ECO-102). Laporkan keuntungan akun utama dibanding pemain reguler.
- Setiap perintah selesai dalam beberapa menit. Jalankan beberapa bagian sekaligus bila memori laptop cukup, seperti `jalan.mjs`.
- Berhenti dan catat keadaan bila kuota Codex mendekati 95%.
- Angka hasil tetap usulan. Jangan mengubah GDD, SRS, OS-ECO atau register.

## Output yang diharapkan
- `drafts/simulasi-ekonomi/rilis-pertama/`: model, parameter, `beku.json`, hasil ringkas `hasil.json` tanpa arsip besar, dan `periksa.mjs` yang mengulang validasi.
- `drafts/simulasi-ekonomi/rilis-pertama/HASIL.md`, paling banyak dua halaman, berisi:
  - angka yang disarankan dan alasannya;
  - tabel syarat OS-ECO-003 §4 dengan jumlah pasar yang lulus;
  - uang masuk dan keluar per hari menurut jenis serta perbandingannya untuk tiga profil;
  - saldo median, persentil 90 dan bagian 10% teratas pada hari 30, 90 dan 180;
  - bahan yang paling sering habis dan apakah itu menghambat pemain;
  - usulan `PELUANG_MUTU` dari laju pembuatan alat;
  - keadaan yang membuat rancangan gagal.

## Kriteria selesai
- [ ] Jumlah uang akhir sama dengan uang masuk dikurangi uang keluar pada setiap pasar
- [ ] Hasil sama saat dijalankan dua kali dengan benih yang sama
- [ ] Kesembilan syarat OS-ECO-003 §4 dilaporkan, termasuk yang gagal
- [ ] Uji tanpa pembelian pilihan dan uji paket dilaporkan
- [ ] HANDOFF diperbarui

---

## Hasil (diisi pelaksana)
- Ringkasan:
- Berkas berubah:
- OPEN QUESTION:
- Asumsi:
- Hal yang belum selesai / risiko:
