# TASK-071: Celah uang dan harga acuan

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: xhigh (Playbook Phase 7 §I, deteksi sumber tersembunyi)
- Skill: karpathy-guidelines, antislop, antislop-copywriting untuk laporan
- Status: Ditahan sampai TASK-077 selesai. Claude menyesuaikan rancangan dasarnya dengan draf kedua CR-021 sebelum tugas ini dijalankan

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
- `drafts/simulasi-ekonomi/titipan-tahap/HASIL.md` (hasil TASK-074), beserta `beku.json` dan `model.mjs` di folder yang sama
- `drafts/simulasi-ekonomi/fase7-praktik/README.md` (EXP praktik dengan alat)

## Batasan
- Hanya sistem rilis pertama. Jual beli langsung, lelang dan gambling tidak termasuk.
- Bagian 1, telaah: periksa ECO-101 sampai ECO-108 dan cari jalur lain, terutama gabungan dua sistem. Untuk tiap jalur tulis langkahnya, hasil per akun per minggu, penahan yang ada, dan perubahan terkecil yang menutupnya. Nyatakan juga jalur yang diperiksa dan terbukti aman.
- Anggap CR-021 berlaku dengan angka pada `titipan-tahap/beku.json` dan EXP praktik alat 1,5 kali. Telaah juga jalur pada titipan dan upah menyesuaikan: akun tambahan yang membeli barang akun utama untuk titipan, barang yang diserahkan dua kali, penggelembungan jumlah pemain aktif agar upah tetap 100% (gabungkan dengan ECO-105), serta menahan atau memindahkan uang menjelang pembukaan pekan.
- Telaah juga dua jalur dari calon TASK-074: mengosongkan atau menahan penawaran satu tahap agar tahap lain diterima (GAME-707), dan akun tambahan yang membeli alat akun utama untuk praktik.
- Pada TASK-074, saldo akun utama yang dibantu akun tambahan rata-rata 2.982 dibanding 1.502 pada akun pembanding. Uraikan asal selisih itu (upah akun tambahan, quest pemula, hadiah tujuh hari, titipan atau praktik) dengan skenario `akun` yang sudah ada, lalu beri perubahan terkecil yang menurunkannya. Bedakan akibat akun tambahan dari perbedaan kebiasaan bermain kedua kelompok.
- Bagian 2, uji kecil: bandingkan rata-rata 20 penjualan, nilai tengah 20 penjualan, dan nilai tengah dengan sedikitnya 3 penjual dan 3 pembeli. Uji satu, tiga dan sebelas pembelian seharga 10 kali lipat. Laporkan perubahan harga acuan dan biaya bagi pelakunya. Uji juga barang yang jarang terjual, dengan 3 dan 8 penjualan dalam riwayat.
- Di luar penguraian skenario `akun`, jangan menjalankan ulang simulasi pasar penuh.
- Ini telaah perlindungan untuk permainan milik PO sendiri. Jangan mengubah GDD, SRS, OS-ECO atau register.
- Berhenti dan catat keadaan bila kuota Codex mendekati 95%.

## Output yang diharapkan
- `drafts/simulasi-ekonomi/celah-uang/HASIL.md`, paling banyak dua halaman: tabel jalur, perbandingan cara menghitung harga acuan dan satu saran untuk OQ-120.
- `drafts/simulasi-ekonomi/celah-uang/uji.mjs`: uji bagian 2 dan penguraian skenario `akun`.

## Kriteria selesai
- [ ] ECO-101 sampai ECO-108 masing-masing dinyatakan tertutup, terbuka atau keliru, dengan alasan
- [ ] Enam jalur CR-021 dan selisih akun utama dinilai dengan cara yang sama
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
