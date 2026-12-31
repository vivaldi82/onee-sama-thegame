# TASK-062: Simulasi ekonomi Press Your Luck

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Open

## Fase dan batas
Fase aktif: Phase 5. Ini eksplorasi setelah rilis pertama. Sebelum Phase 7 selesai, dilarang menetapkan angka ekonomi atau menjanjikan besaran reward. Jangan menulis kode produk.

## Tujuan
Uji apakah langkah lanjutan pada cerita dapat ditambahkan tanpa menambah inflasi, menurunkan penjualan pemain atau mengurangi permintaan kit Builder. Cari juga cara pemain mengeksploitasinya. Claude yang merancang, sehingga pemeriksaan dilakukan model lain (RULEBOOK §8).

## Dokumen input (baca, jangan diringkas ulang)
Jalankan setelah TASK-057 sampai TASK-061 dan hanya bila pemakaian kuota Codex tetap di bawah 95%. Bekerja dari cabang `claude/empat-mekanik`, lalu kirim hasil ke cabang `claude/task-062-press-your-luck`.
- `docs/01-product/empat-mekanik-notes.md` §1, dan §4 untuk pemeriksaan nomor 6
- `docs/02-gdd/06-job.md`: GAME-232 sampai GAME-238
- `docs/15-change-requests/CR-018-peluang-dan-urutan-cerita.md`
- `drafts/simulasi-ekonomi/cerita-10/` dan `drafts/simulasi-ekonomi/builder-inti/`
- `drafts/simulasi-ekonomi/boss/`, hanya untuk nomor 6

## Batasan
- Pakai model, benih dan 40 pasar yang sama dengan `cerita-10`, peluang cerita 10%, supaya hasilnya dapat dibandingkan.
- Jangan mengubah GDD, catatan rancangan, register atau HANDOFF. Tulis usulan dan teks entri HANDOFF di Hasil.
- Perilaku pemain adalah asumsi. Sebutkan setiap asumsi.
- Jangan melakukan push ke `main`.

## Output yang diharapkan
Folder `drafts/simulasi-ekonomi/press-your-luck/` berisi skrip, `hasil.json` dan `HASIL.md` satu halaman, serta bagian Hasil di berkas ini:
1. Pembanding tanpa langkah lanjutan, lalu tiga perilaku: selalu pulang, selalu lanjut, dan campuran.
2. Dua lingkup: cerita `work` saja, lalu `work` dan pekerjaan graf.
3. Tangga bonus 2, 3, 5 dengan peluang 2/3 dan 3/5. Uji juga satu tangga yang sengaja melanggar syarat "peluang × pembesaran ≤ 1", untuk melihat akibatnya.
4. Untuk tiap kombinasi: bonus EXP dan bahan yang terbit, kit terjual, bagian produksi Builder yang laku, penjualan bahan mentah pemain, dan pasar sehat.
5. Dampak pembulatan bila bonus awalnya kecil, misalnya 1 unit, dan apakah kit menjadi terlalu menguntungkan atau tidak berguna.
6. Periksa klaim §4: membaca undian boss sebagai ketahanan 1 sampai 100 tidak mengubah peluang menang solo dan party, dan bar tidak pernah penuh saat kalah.
7. Daftar celah eksploitasi, termasuk tenggat, dua cerita aktif dan akun yang dibekukan.

## Kriteria selesai
- [ ] Hasil pembanding cocok dengan `cerita-10` pada peluang 10%
- [ ] Semua hasil dapat diulang dengan satu perintah
- [ ] Ada jawaban jelas: aman untuk `work`, aman untuk pekerjaan graf, atau belum
- [ ] Teks entri HANDOFF ditulis di Hasil

---

## Hasil (diisi pelaksana)
- Ringkasan:
- Berkas berubah:
- OPEN QUESTION:
- Asumsi:
- Hal yang belum selesai / risiko:
