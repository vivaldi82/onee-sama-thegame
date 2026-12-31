# TASK-047: Simulasi awal batas untung 5% pada jual beli langsung

- Dibuat oleh: Claude
- Tanggal: 2026-12-30
- Dikerjakan oleh: Codex (GPT-6.3-Astra), setelah TASK-046
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Done

## Instruksi PO (2026-12-30 23:55)
"Saya mau tidur, sebelum saya tidur apakah ada pekerjaan yang bisa dilakukan di background agar saya bisa cek besok paginya?"

## Fase dan batas
Fase aktif: Phase 3. Ini eksperimen. Hasilnya tidak menetapkan angka ekonomi dan tidak mengubah GDD. Angka resmi ditentukan di Phase 7.

## Tujuan
Menunjukkan akibat GAME-580 (`UNTUNG_MINIMAL` 5%) sebelum Phase 7, terutama apakah pemain berpindah jalur atau penjualan macet.

## Dokumen input
- GAME-580, GAME-565, GAME-566 dan parameter di `docs/02-gdd/15-trading.md`, GAME-554 di `docs/02-gdd/14-marketplace.md`, resep di `docs/02-gdd/09-recipe.md`
- `docs/15-change-requests/CR-009-keputusan-srs-kedua.md` bagian Risiko
- Model S0 dan arsipnya di `drafts/simulasi-ekonomi/minat-rendah/`, serta cara pakainya di `drafts/simulasi-ekonomi/cr-006/`

## Batasan
- Kerjakan di `drafts/simulasi-ekonomi/untung-minimal/`. Jangan mengubah berkas simulasi lama.
- Model lama tidak memuat jual beli langsung. Tambahkan jalur itu sesederhana mungkin dan tulis setiap asumsi, terutama kapan pemain memilih jalur langsung.
- Bandingkan sedikitnya tanpa batas dan batas 5% pada pasar dan benih yang sama. Laporkan ketidakpastian antarbenih, dan jangan menyebut selisih yang tidak dapat dibedakan dari derau sebagai dampak.
- Ukur: usulan langsung yang ditolak, perpindahan ke pasar, stok tidak terjual, pendapatan tiap profesi, harga bahan yang naik tajam, dan harga acuan yang sengaja dinaikkan lewat pembelian antarakun.
- Semua parameter hanya untuk eksperimen. Tanpa dependensi baru. Jalankan di mesin ini. Hasil harus sama saat diulang.
- Jangan mengubah GDD, SRS, CR atau register. Jangan menjalankan Git. Jangan menyentuh `drafts/onee-sama/` dan brief TASK-007 s.d. TASK-020. Jangan membagi tugas ini lagi.
- Simpan hasil antara, supaya tetap ada bila batas pemakaian habis.

## Output yang diharapkan
- `HASIL.md` paling banyak dua halaman dengan bahasa biasa untuk PO, beserta skrip dan data ringkas.
- Bagian Hasil di brief ini: perintah, pemeriksaan, asumsi dan keterbatasan.

## Kriteria selesai
- [x] Hasil identik saat skrip diulang.
- [x] Setiap pengukuran di atas memiliki angka atau alasan tidak dapat diukur.
- [x] HANDOFF diperbarui.

---

## Hasil

Codex menyelesaikan eksperimen pada 2026-12-31. [Laporan PO](../../../drafts/simulasi-ekonomi/untung-minimal/HASIL.md) dan [data tiap pasar](../../../drafts/simulasi-ekonomi/untung-minimal/pasar.jsonl) menunggu tinjauan Claude. Dalam skenario utama, 8.045 dari 40.181 usulan ditolak. Sebanyak 3.987 langsung beralih ke pasar. Dari 3.360 unit berbeda yang sempat batal, 32 tersisa. Selisih stok akhir dan total penjualan terhadap tanpa batas untung berubah arah antarbenih.

### Cara mengulang

Dari root repositori, gunakan Node.js lokal (uji dengan v24.18.0).

```powershell
Set-Location drafts/simulasi-ekonomi/untung-minimal
node simulasi.mjs --check
node ringkas.mjs
```

Saat data belum ada, `node simulasi.mjs` membuat satu baris JSON per pasar setelah delapan skenario selesai. Selama penyusunan, pemeriksaan pesanan gagal karena pembelian stok siap jual Builder ikut terhitung sebagai pesanan. Codex memisahkan penyerahan dari antrean, lalu memakai `node simulasi.mjs --refresh` untuk menulis ulang data setelah menambahkan pelacakan setiap unit yang batal. Opsi `--check` menghitung ulang tanpa menulis. Hasilnya `40 pasar × 8 skenario identik` hingga tiap bita. SHA-256 berkas lokal `80ed101d8b50615e12902cc0c538d3325cf1b44eda288dcb4d67d93fc26c46fb`.

### Asumsi dan cakupan

- [Skrip](../../../drafts/simulasi-ekonomi/untung-minimal/simulasi.mjs) memakai arsip dan rancangan S0 seperti CR-006. Hanya salinan modul di memori yang berubah. Setiap benih memakai empat pasar `campuran` selama lima pekan, 10 atau 20 akun tiap profesi, minat 25% atau 65%, peluang praktik 75%. Parameter lain mengikuti `x` arsip. S0 tetap model lama, tanpa implementasi lengkap GDD 1.5.
- Satu peluang 50% per percobaan produksi yang memerlukan pembelian lewat `useInputs`. Pembeli harus sanggup membayar harga pasar. Prioritasnya satu alat baru yang diperlukan, jika tidak maka unit pertama bahan yang kurang. Penjual termurah bersedia menarik unit itu untuk mitra dan menyetujui harga langsung. Penawaran sebesar 70% harga iklan dibulatkan ke bawah, minimal 2. Uji lain memakai 100%. Aliran acak pilihan jalur dan respons terpisah dari S0.
- Biaya transfer 1 per unit tunggal, tanpa pembebasan. Batas 3 unit keluar per penjual per hari, termasuk unit ketiga. Selebihnya langsung melalui pasar tanpa usulan (`cap`). Transaksi langsung menggantikan satu penjualan, tidak memakai jatah bebas potongan pasar. S0 menggabungkan biaya keluar dalam `flow.pasar`. Penerimaan tiap profesi menjumlahkan pembayaran barang seluruh jalur dikurangi potongan, tanpa jasa, upah, harga bahan atau biaya produksi.
- Tanpa batas untung, penerimaan harus tetap positif. Pada batas 0% dan 5%, harga minimum adalah 1 ditambah nilai terbesar antara 1 dan biaya acuan dikali 1 atau 1,05 yang dibulatkan ke atas sekali. Hitung saat pengajuan. Persetujuan dan penyelesaian segera. Hasil dasar berbiaya nol. Resep GAME-322–333 memakai bahan habis pada tahap terendah (dasar untuk lintas, lintas untuk L1, L1 untuk L2, L2 untuk L3), dibagi hasil biasa S0. Alat masukan, keausan dan bonus tidak masuk acuan.
- GAME-554 memakai lima pembelian pasar terakhir per cabang dan tahap, termasuk praktik. Satu mutu per barang dan satu unit per penjualan. Harga sebelum potongan, tanpa pesanan atau transaksi langsung. Jika riwayat kurang, gunakan dua kali harga dasar rancangan S0 untuk bahan Toko dan harga rancangan tahap terkait untuk bahan lain. Ini terjadi pada 122 dari 37.865 usulan tanpa batas. Harga S0 lama untuk keputusan produksi lain tetap mengikuti model asal.
- Setelah penolakan, peluang membeli unit yang sama dengan harga pasar penuh adalah 50%, 100% atau 0%. Jika batal, unit tetap tersedia. Percobaan produksi itu berhenti sebelum konsumsi dan keausan. Pemain dapat mencoba lagi. `held` menghitung unit berbeda yang batal, `resoldMarket` dan `resoldDirect` mencatat penjualan berikutnya, `remains` sisa unit itu. `unsold` mencakup semua stok jual akhir, tanpa barang yang sudah dimiliki pembeli.
- Urutan data adalah S0 asli, tanpa batas untung, biaya saja, 5% dengan peluang beralih 50%, 100%, 0%, lalu dua uji harga penuh tanpa batas dan dengan 5% (peluang beralih 50%). Usulan dapat berbeda setelah uang dan stok berubah. `fixed` menguji ambang pada usulan identik tanpa mengubah keputusan. `stress` memakai 22.688 usulan yang sama dengan 20 penjualan tiap bahan. Uji pertama melipatgandakan seluruh harga bahan tiga kali. Uji kedua menyisipkan satu pembelian hipotetis bahan pertama pada harga terakhir atau sepuluh kalinya sebelum usulan. Setiap uji berdiri sendiri, tanpa perubahan saldo atau stok S0. Nilai acuan dan harga minimum pada data berupa jumlah untuk dibagi `eligible`.

### Pemeriksaan dan keterbatasan

Semua 40 kontrol cocok dengan arsip setelah mengeluarkan tiga rincian yang tidak diarsipkan seperti pada CR-006. Pemeriksaan mencakup saldo dan persediaan harian S0, biaya, batas harian, rumus dan pembulatan, jumlah pesanan, rekonsiliasi produksi dengan penjualan dan stok akhir, serta nasib tiap unit yang batal. [Ringkasan](../../../drafts/simulasi-ekonomi/untung-minimal/ringkas.mjs) memeriksa pasangan dan menghitung rentang sepuluh benih. Selisih per benih memakai empat pasar berpasangan. Rentang bersifat deskriptif, tanpa anggapan 40 pasar independen.

Model tidak mengukur kemauan mitra sebenarnya, penawaran balik, waktu tunggu, penjualan langsung di luar masukan produksi, barang bekas atau gabungan, hadiah, biaya manipulasi, maupun laba riil. Simulasi tidak menetapkan parameter Phase 7. Tidak ada OQ baru atau perubahan dokumen acuan.

## Tinjauan Claude (2026-12-31)

Diterima sebagai eksperimen.

- `node simulasi.mjs --check` dijalankan ulang oleh Claude dengan hasil "40 pasar × 8 skenario identik". SHA-256 `pasar.jsonl` sama dengan yang tercatat. Angka HASIL.md dicocokkan dengan keluaran `ringkas.mjs`.
- Rumus harga terendah di skrip dibaca dan sesuai dengan GAME-580, termasuk pembulatan ke atas satu kali dan barang tanpa bahan.
- Tingkat penolakan sekitar 20% bergantung pada asumsi bahwa mitra menawar 70% dari harga pasar. Pada tawaran seharga pasar, penolakan hanya 1,5%. Angka 20% tidak boleh dibaca sebagai perkiraan perilaku pemain.
- Kerawanan harga acuan dicatat sebagai OQ-120 untuk Phase 7. GDD tidak diubah.
