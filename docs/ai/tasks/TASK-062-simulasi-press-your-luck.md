# TASK-062: Simulasi ekonomi Press Your Luck

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Open

## Fase dan batas
Fase aktif: Phase 7 dalam jendela desain bersama. Ini eksplorasi setelah rilis pertama. Sebelum Phase 7 selesai, dilarang menetapkan angka ekonomi atau menjanjikan besaran reward. Jangan menulis kode produk.

## Tujuan
Uji apakah langkah lanjutan pada cerita dapat ditambahkan tanpa menambah inflasi, menurunkan penjualan pemain atau mengurangi permintaan kit Builder. Cari juga cara pemain mengeksploitasinya. Claude yang merancang, sehingga pemeriksaan dilakukan model lain (RULEBOOK §8).

## Penyesuaian 2027-01-01
Brief asal memakai `cerita-10` dan `builder-inti`. Keduanya belum memiliki titipan, upah menyesuaikan dan potongan dua langkah, sehingga hasilnya akan usang. Claude mengganti dasarnya dengan calon TASK-074, yaitu rancangan ekonomi pertama yang lulus OQ-164. Tangga bonus ikut disesuaikan karena `BONUS_BERISIKO` pada calon itu 3, bukan 2.

## Dokumen input (baca, jangan diringkas ulang)
- `docs/01-product/empat-mekanik-notes.md` §1, dan §4 untuk pemeriksaan nomor 6
- `docs/02-gdd/06-job.md`: GAME-232 sampai GAME-238
- `drafts/simulasi-ekonomi/titipan-tahap/`: `model.mjs`, `barang.mjs`, `saring.mjs`, `beku.json`, `periksa.mjs`
- `drafts/simulasi-ekonomi/boss/`, hanya untuk nomor 6

Jangan membaca ulang laporan simulasi lain.

Catatan pelaksanaan: folder ini salinan tanpa metadata Git. Jangan menjalankan Git dan jangan mengubah HANDOFF meski perintah umum memintanya. Tulis teks entri HANDOFF di Hasil. Claude yang membuat cabang hasil.

## Syarat penilaian, dibekukan sebelum hasil dilihat
Satu kombinasi disebut **aman** bila ketiganya terpenuhi pada pemain acak dan pada pembeli termurah:
1. Tetap lulus OQ-164 usulan penuh: sedikitnya 72 dari 80 pasar, saldo per akun tiap profesi sedikitnya 0,75 kali rata-rata, dan level 25 angkatan hari 90 paling banyak 1,5 kali angkatan pertama.
2. Kit terjual, penjualan bahan dasar Miner dan unit Builder terjual masing-masing tidak turun lebih dari 5% terhadap pembanding dengan `BONUS_BERISIKO` yang sama.
3. EXP pemain dan barang yang terbit dari cerita tidak naik lebih dari 2% terhadap pembanding itu.

Batas 5% dan 2% adalah batas uji Claude, bukan parameter permainan. Jangan mengubahnya setelah melihat hasil. Laporkan juga selisih yang wajar karena kebetulan antarbenih.

## Batasan
- Salin `titipan-tahap` ke `drafts/simulasi-ekonomi/press-your-luck/`. Jangan mengubah folder asal atau calon bekunya.
- Pakai 20 benih TASK-074 (80 pasar per kombinasi), supaya hasilnya dapat dibandingkan. Undian langkah lanjutan memakai aliran acak tersendiri agar undian lain tidak bergeser. Peluang cerita tetap 10%.
- Kit hanya berlaku pada langkah pertama. Bahan kit cair saat langkah pertama berhasil dan tidak dipertaruhkan. Nilai dibulatkan ke bawah.
- Perilaku pemain adalah asumsi. Sebutkan setiap asumsi.
- Jangan menala calon ekonomi. Jangan mengubah GDD, catatan rancangan, register atau HANDOFF.
- Setiap perintah selesai dalam beberapa menit. Berhenti dan catat keadaan bila kuota Codex mendekati 95%.

## Output yang diharapkan
Folder `drafts/simulasi-ekonomi/press-your-luck/` berisi model, skrip, `hasil.json`, `periksa.mjs` yang gagal bila pengulangan berbeda, dan `HASIL.md` satu halaman, serta bagian Hasil di berkas ini:
1. Pembanding tanpa langkah lanjutan, lalu tiga perilaku: selalu pulang, selalu lanjut, dan campuran 50%.
2. Dua lingkup: cerita `work` saja, lalu `work` dan pekerjaan graf.
3. Tiga tangga: utama 3, 4, 6 (peluang 2/3 dan 3/5), contoh catatan 2, 3, 5 dengan peluang yang sama dan pembanding `BONUS_BERISIKO` 2, serta satu tangga pelanggar 3, 6, 12 yang melampaui syarat "peluang × pembesaran ≤ 1".
4. Pemain mungkin lebih sering memilih jalur berisiko karena ada langkah lanjutan. Uji juga keadaan semua pemain memilih berisiko meskipun tanpa kit, dengan pembanding yang berperilaku sama.
5. Untuk tiap kombinasi: bonus EXP dan barang yang terbit, kit terjual, bagian produksi Builder yang laku, penjualan bahan dasar Miner, tiga syarat di atas dan putusannya. Tidak perlu menguji seluruh kombinasi pada nomor 1 sampai 4. Sebutkan yang dilewati.
6. Dampak pembulatan bila bonus awalnya kecil, misalnya 1 unit, dan apakah kit menjadi terlalu menguntungkan atau tidak berguna.
7. Periksa klaim §4: membaca undian boss sebagai ketahanan 1 sampai 100 tidak mengubah peluang menang solo dan party, dan bar tidak pernah penuh saat kalah.
8. Daftar celah eksploitasi, termasuk tenggat, dua cerita aktif dan akun yang dibekukan.

## Kriteria selesai
- [ ] Pembanding tanpa langkah lanjutan sama persis dengan TASK-074: 75/80 acak dan 77/80 termurah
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
