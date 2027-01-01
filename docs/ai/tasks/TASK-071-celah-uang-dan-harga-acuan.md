# TASK-071: Celah uang dan harga acuan

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: xhigh (Playbook Phase 7 §I, deteksi sumber tersembunyi)
- Skill: karpathy-guidelines, antislop, antislop-copywriting untuk laporan
- Status: Ditahan. PO mendahulukan deteksi akun ganda (TASK-078). Dijalankan setelah TASK-078, tanpa jalur akun tambahan yang sudah dinilai di sana

## Fase dan batas
Fase aktif: Phase 7 dalam jendela desain bersama. "Phase 7: Menulis angka ekonomi di kode atau konfigurasi, menjanjikan besaran reward" dilarang sebelum selesai.

## Tujuan
Mencari jalur yang menghasilkan uang atau barang tanpa kerja sepadan, lalu memilih cara menghitung harga acuan yang tidak mudah digeser satu pembelian mahal. Claude menulis daftar awalnya, sehingga peninjauannya dilakukan model lain (RULEBOOK §8).

## Dokumen input (baca, jangan diringkas ulang)
- `docs/06-economy/OS-ECO-001_Economy-Design-Document.md`
- `docs/06-economy/OS-ECO-002_Faucet-Sink-Model.md` §5
- `docs/02-gdd/02-currency.md`, `14-marketplace.md`, `18-quest.md` dan `22-anti-exploit.md`
- `docs/02-gdd/09-recipe.md` GAME-344 sampai GAME-349, `06-job.md` GAME-232 sampai GAME-238, `12-progression.md` GAME-468 sampai GAME-471
- `drafts/simulasi-ekonomi/untung-minimal/simulasi.mjs`
- `docs/15-change-requests/CR-021-titipan-harian-dan-upah-menyesuaikan.md`
- `drafts/simulasi-ekonomi/toko-onee-sama/HASIL.md` (hasil TASK-077), beserta `beku.json`, `model.mjs` dan `periksa.mjs` di folder yang sama

## Batasan
- Hanya sistem rilis pertama. Jual beli langsung, lelang dan gambling tidak termasuk.
- Bagian 1, telaah: periksa ECO-101 sampai ECO-108 dan cari jalur lain, terutama gabungan dua sistem. Untuk tiap jalur tulis langkahnya, hasil per akun per minggu, penahan yang ada, dan perubahan terkecil yang menutupnya. Nyatakan juga jalur yang diperiksa dan terbukti aman.
- Anggap draf kedua CR-021 berlaku dengan angka pada `toko-onee-sama/beku.json`. CR itu disetujui PO pada 2027-01-01 14:26. Upah selalu penuh dan potongan tetap 5%, sehingga ECO-105 dan ECO-106 diduga gugur. Pastikan dugaan itu.
- Telaah jalur berikut dengan cara yang sama seperti ECO-101 sampai ECO-108:
  1. Barang diserahkan dua kali, atau kembali kepada pembuatnya setelah berpindah akun.
  2. Penawaran satu profesi atau tahap ditahan atau diborong agar GAME-707 atau GAME-708 membuka pilihan yang lebih murah.
  3. Pindah profesi, pergantian hari atau dua permintaan bersamaan dipakai untuk mendapat lebih dari satu titipan atau bekal per hari.
  4. Paket bernilai kecil atau harga yang dipecah dipakai untuk mengurangi potongan 5% yang dibulatkan ke atas.
  5. Koleksi, hiasan atau EXP dari bekal dipindahkan, dijual atau dikembalikan menjadi uang, termasuk lewat transaksi yang dibatalkan.
- Selisih saldo akun utama dan jalur akun tambahan yang memasok akun utama dikerjakan di TASK-078. Di sini cukup nilai celah yang tidak meninggalkan pola jual beli.
- PO menolak upah yang turun dan potongan yang naik (10:35). Jangan mengusulkan keduanya sebagai penutup celah. Untuk setiap usulan tulis juga akibatnya bagi pemain biasa.
- Bagian 2, uji kecil: bandingkan rata-rata 20 penjualan, nilai tengah 20 penjualan, dan nilai tengah dengan sedikitnya 3 penjual dan 3 pembeli. Uji satu, tiga dan sebelas pembelian seharga 10 kali lipat. Laporkan perubahan harga acuan dan biaya bagi pelakunya. Uji juga barang yang jarang terjual, dengan 3 dan 8 penjualan dalam riwayat.
- Jangan menjalankan ulang simulasi pasar penuh.
- Ini telaah perlindungan untuk permainan milik PO sendiri. Jangan mengubah GDD, SRS, OS-ECO atau register.
- Berhenti dan catat keadaan bila kuota Codex mendekati 95%.

## Output yang diharapkan
- `drafts/simulasi-ekonomi/celah-uang/HASIL.md`, paling banyak dua halaman: tabel jalur, perbandingan cara menghitung harga acuan dan satu saran untuk OQ-120.
- `drafts/simulasi-ekonomi/celah-uang/uji.mjs`: uji bagian 2.

## Kriteria selesai
- [ ] ECO-101 sampai ECO-108 masing-masing dinyatakan tertutup, terbuka atau keliru, dengan alasan
- [ ] Kelima jalur CR-021 dinilai dengan cara yang sama
- [ ] Setiap jalur baru merujuk ID aturan GDD
- [ ] Uji harga acuan memberi hasil sama saat diulang
- [ ] Teks entri HANDOFF ditulis di Hasil brief ini. HANDOFF diperbarui Claude

---

## Hasil (diisi pelaksana)
- Ringkasan:
- Berkas berubah:
- OPEN QUESTION:
- Asumsi:
- Hal yang belum selesai / risiko:
