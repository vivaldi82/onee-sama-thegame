# TASK-050: Simulasi lapak dagang dan perlengkapan lima profesi

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting (laporan), antislop-code (skrip)
- Status: Done

## Instruksi PO
- (2026-12-31 13:15) "Ok 4 fitur besar itu bisa menyusul tapi tetap kita kerjakan sedikit sedikit, saya mau fokus ke Builder lagi, kalo furnitur sepi pembeli saya rasa perlu di tambahkan lagi corenya yang orang pasti beli barang di Builder,"
- (2026-12-31 14:47) "Ok saya setuju, silahkan dilanjutkan", atas usulan lapak dagang dan perlengkapan kerja untuk kelima profesi.
- (2026-12-31 14:55) "Saya setuju dengan batas levelnya", atas usulan bahwa versi pertama berhenti di level profesi 50 dengan satu ujian di level 25. Ujian level 50 dan tingkat sesudahnya menyusul. Kelebihan EXP tetap disimpan.

## Fase dan batas
Fase aktif: Phase 3. Tugas ini eksplorasi. Angka hanya parameter eksperimen (RULEBOOK §3 dan §5.6). GDD, Rule Index, SRS, RTM, OS-SRS-002, Loop, register dan CR tidak diubah, supaya jeda sebelum Gate 2 tidak dimulai ulang.

## Tujuan
Mencari rancangan dua barang Builder yang dibeli semua profesi, sehingga minimal 60% barang Builder laku pada versi pertama permainan tanpa merugikan profesi lain.

## Dokumen input
- `drafts/simulasi-ekonomi/minat-rendah/`: model S0, `beku.json`, `LOG-PUTARAN.md`, `HASIL-PAGI.md`
- `docs/ai/SERAH-TERIMA-EKONOMI.md`
- `docs/ai/tasks/TASK-030*.md` (Aturan uji), `TASK-031*.md` (arti memuaskan), `TASK-032*.md`
- `drafts/simulasi-ekonomi/cr-006/HASIL.md` dan `drafts/simulasi-ekonomi/untung-minimal/HASIL.md`
- GDD 1.6: GAME-152 s.d. 157, 230 s.d. 240, 344 s.d. 349, 521 s.d. 536, 580

## Versi pertama (V1)
Mulai dari S0, lalu selaraskan dengan GDD 1.6 bila perbedaannya memengaruhi hasil. Catat perbedaan yang dibiarkan.

Keluarkan: boss, Mahakarya, pernikahan, rumah beserta jasa peningkatan dan perabot, pencurian, lelang, produk khas profesi (spesialti), perbaikan alat (jasa dan mandiri) dan quest mingguan. Fitur S0 lainnya tetap ada, termasuk peningkatan bengkel dan paket perawatannya, praktik, latihan, sketsa dan galeri.

Tanpa perbaikan, alat tidak boleh lebih cepat habis. PO menolak barang yang lebih cepat aus. Setelan utama memberi alat jumlah pemakaian total yang sama dengan S0, yaitu 10. Uji umur 4 pemakaian hanya sebagai pembanding, dan jangan memilih rancangan karena hasil pembanding itu.

### Batas level (tambahan 14:55, tugas dimulai ulang karena ini)
- Hanya ada tingkat Beginner dan Intermediate (GAME-448). Pemain dapat membuat hasil dasar, hasil lintas profesi dan hasil lanjutan tingkat 1. Hasil lanjutan tingkat 2 dan 3 tidak ada di pasar (GAME-460, 461, 464). Upah, praktik, galeri dan barang lain mengikuti batas ini.
- Latihan (GAME-184, 239) dan pameran (GAME-776) mensyaratkan barang tingkat 3, sehingga keduanya tidak dapat dipakai di V1. Periksa apakah ada fitur S0 lain yang ikut gugur.
- Susunan tingkat pemain dalam model lama tidak berlaku. Uji pasar yang baru mulai (sebagian besar Beginner), pasar campuran, dan pasar setelah kebanyakan pemain mencapai level 50.
- EXP profesi di atas batas disimpan dan belum terasa. Uji manfaat praktik dan perlengkapan dengan nilai EXP yang turun atau nol setelah batas tercapai. Bedakan EXP pemain dari EXP profesi.
- V1 dengan batas ini menjadi pembanding semua varian. Laporkan keadaannya sebelum menambah lapak dan perlengkapan.
- Bila target belum tercapai dengan L dan K5, uji perbaikan lain secara terpisah. Mulai dari latihan dan pameran dengan syarat barang tingkat 1. Tandai sebagai pilihan yang belum disetujui PO.
- Berkas yang sudah ada di `builder-inti/` berasal dari awal tugas ini dan boleh dipakai atau diganti. Perbarui protokol di `LOG-PUTARAN.md` sebelum melihat hasil.

## Dua barang yang diuji
1. **Lapak dagang (L).** Menambah tempat penawaran aktif selama masa terbatas, lalu perlu lapak baru. Contoh dari percakapan: 7 hari, 5 tempat menjadi 10. Cari sendiri batas gratis, tambahan, masa berlaku, resep dan harga.
2. **Perlengkapan kerja untuk kelima profesi (K5).** Sekali pakai, menaikkan peluang pilihan berisiko pada cerita `work`. Blacksmith dan Jewelcraft tetap memakai GAME-236. Untuk Miner, Alchemy dan Builder, bandingkan paling sedikit tiga bentuk bonus: EXP saja, bahan masukan terikat yang biasanya dibeli dari profesi lain, dan sedikit bahan dasar dari profesinya sendiri. Usulkan bentuk lain bila lebih baik. Ukur berapa pembelian dari profesi lain yang tergantikan.

## Aturan uji
- Bandingkan empat keadaan pada benih yang sama: V1, V1+L, V1+K5 dan V1+L+K5. V1 memakai perlengkapan lama untuk dua profesi.
- S0 mungkin tidak membatasi penawaran secara berarti. Pisahkan pengaruh batas dari pengaruh lapak: uji V1 tanpa batas, V1 dengan batas gratis tanpa lapak, dan V1 dengan lapak. Penurunan penjualan karena batas itu sendiri dihitung sebagai kerugian, bukan manfaat lapak.
- Pemain membeli hanya bila manfaat yang ia perkirakan melebihi harga. Jangan memaksa pembelian. Penjualan Builder ke dirinya sendiri tidak dihitung.
- Ukuran pasar utama 50 dan 100 pemain, minat 25% dan 65%. Pasar 10 pemain dilaporkan terpisah dan boleh gagal.
- Ambang dan cara ukur TASK-030 sampai TASK-032 tidak dilonggarkan. Syarat yang bergantung pada fitur yang dikeluarkan disesuaikan secara tertulis sebelum melihat hasil.

## Target
Semua dinilai per pasar dan dilaporkan jumlah pasar yang lolos:
1. Minimal 60% unit Builder terjual kepada pemain lain. Laporkan juga per barang dan menurut nilai uang, supaya barang murah tidak menutupi barang yang tidak laku.
2. Profesi lain tidak dirugikan dibanding V1 tanpa batas penawaran: persentase penjualan tiap profesi turun paling banyak 5 poin, dan rata-rata kas tiap profesi tidak lebih rendah. Laporkan pula volume dan jumlah pasar yang memburuk.
3. Pembeli lapak dan perlengkapan rata-rata untung setelah membayar harganya. Untuk EXP, tampilkan hasil tanpa memberi nilai uang pada EXP.
4. Lapak tidak terasa wajib: pemain tanpa lapak masih menjual hampir sebanyak di V1 tanpa batas. Tetapkan batas "hampir" sebelum pencarian dan jelaskan alasannya.
5. Enam syarat pasar sehat tetap lolos paling sedikit di 18 dari 20 pasar untuk tiap tingkat minat.

## Langkah
1. Bangun V1, periksa kekekalan uang dan barang, nilai nonnegatif dan determinisme. Laporkan keadaan awalnya sebelum mengubah apa pun.
2. Cari parameter pada benih penalaan. Ulangi dengan parameter dan manfaat berbeda sampai target tercapai. Bila delapan kelompok rancangan yang jelas berbeda tidak memberi kemajuan, berhenti dan jelaskan syarat yang menghalangi.
3. Bekukan paling banyak dua rancangan, lalu validasi satu kali pada sepuluh benih baru per ukuran dan minat bersama V1. Sertakan uji 16 pekan.
4. Uji kepekaan rancangan akhir: kesediaan praktik 25%, 50% dan 75%, umur alat 4, tanpa paket bengkel, dan pembelian lapak atau perlengkapan oleh hanya sebagian pemain.

Skrip berjalan lokal, paralel, dan menyisakan CPU serta RAM. Simpan kemajuan di `LOG-PUTARAN.md` setelah setiap kelompok supaya pekerjaan dapat dilanjutkan bila sesi terputus.

## Batasan
- Jangan menjalankan Git, menambah dependensi atau menulis di folder simulasi lama. Jangan menyentuh `drafts/onee-sama/`, `.worktrees/` dan brief TASK-007 s.d. TASK-020.
- Jangan membagi tugas ini lagi.
- Hal yang tidak ada di dokumen ditulis sebagai OPEN QUESTION di Hasil, tanpa ID.

## Output yang diharapkan
Di `drafts/simulasi-ekonomi/builder-inti/`:
- skrip, parameter dan ringkasan hasil mentah yang cukup kecil untuk git. Arsip besar diberi nama `*.json.gz`.
- `LOG-PUTARAN.md`: semua kelompok yang diuji, termasuk yang gagal.
- `HASIL.md`: paling banyak 2 halaman untuk PO yang bukan ahli statistik. Isi: hasil terhadap tiap target, contoh dari sisi pemain, dampak ke kelima profesi, kelemahan, angka percobaan, aturan GDD yang perlu CR, dan paling banyak tiga keputusan PO.
- satu perintah pemeriksaan untuk Claude.

## Kriteria selesai
- [x] Empat langkah dijalankan, atau alasan melewatinya ditulis.
- [x] Kekekalan, nilai nonnegatif dan determinisme lulus pada versi akhir.
- [x] Angka laporan dicocokkan dengan hasil mentah lewat skrip.
- [x] HANDOFF diperbarui.

---

## Hasil

Codex, 2026-12-31. [Laporan PO](../../../drafts/simulasi-ekonomi/builder-inti/HASIL.md) dan [protokol serta bukti](../../../drafts/simulasi-ekonomi/builder-inti/LOG-PUTARAN.md). Claude menyusun brief. Tinjauan Claude atas hasil masih menunggu.

**Eksperimen selesai. Target gabungan gagal di 40/40 pasar utama.** V1 tanpa batas sudah melampaui 60% penjualan Builder di semua pasar utama. Setelah delapan kelompok penalaan, Codex membekukan P8 untuk satu validasi, tanpa mengubah parameter sesudahnya. Pasar campuran dengan keduanya sehat 20/20 pada tiap minat. Pembeli kit rata-rata untung di 40/40 tanpa memberi harga pada EXP. Pembeli lapak rata-rata untung terhadap batas dan kit yang sama di 31/40. Volume tanpa lapak terjaga di 40/40. Keempat profesi lain menjaga kas dan persentase penjualan bersamaan hanya di 4/40. Seluruh syarat ketat selain jangkauan terpenuhi di 1/40. Blacksmith tidak membeli lapak.

**Batas hasil.** Model memakai penawaran satuan, minat praktik terpisah 75%, upah 1/2 dan ambang kesetaraan 0,45. Asumsi EXP dan ujian tidak memprediksi waktu naik level. Harga dan isi resep kit ikut berubah. Masukan terikat menggantikan 12.390 unit belanja yang tersedia dan terjangkau, dibanding 4.459 di V1. Laba lapak mencakup perubahan pasar lain. Pada minat 25%, uang melewati ambang dalam 17/20 uji penuh 16 pekan meski semua jendela empat pekan lolos. Uji latihan dan pameran L1 hanya alternatif. Umur empat hanya pembanding. Tidak ada usulan yang diterapkan pada dokumen acuan.

**Pemeriksaan Claude dari root**

```powershell
node drafts/simulasi-ekonomi/builder-inti/periksa.mjs
```

Lulus 4.700 kasus termasuk 3.360 kasus dalam satu validasi lintas skenario dan kontrol. Setiap kasus dijalankan dua kali dengan audit uang, barang, nilai nonnegatif dan hasil identik. Pengulangan terpisah dengan skrip akhir cocok untuk seluruh 1.340 kasus awal dan penalaan serta sepuluh contoh validasi. Pemeriksa mencocokkan angka laporan, ringkasan dan tabel bukti dengan arsip. Angka pasar utama hanya menghitung 40 pasangan, tanpa menggandakan pengulangan.

OPEN QUESTION: Seberapa sering pemain tetap membeli untuk praktik saat profesi mencapai level 50?
Context : GAME-443/470 memberi EXP pemain. Nilai yang dirasakan setelah batas profesi belum diketahui.
Blocking: Tidak untuk eksplorasi atau G2. Perlu bukti sebelum penetapan parameter Phase 7.
Options : Ukur kesediaan dan nilai EXP pemain sebelum dan sesudah batas, dengan minat galeri dicatat terpisah.
Impact  : Pada minat 25%, pasar matang sehat 19/20 dengan nilai penuh dan 16/20 bila nilainya nol di batas.

OPEN QUESTION: Bagaimana pemain membagi stok antara penawaran satuan dan paket, serta mengelola penawaran saat lapak berakhir?
Context : GAME-522/526/527. Model menghitung satu tempat per unit dan mengantrekan kelebihan ketika lapak berakhir.
Blocking: Tidak untuk eksplorasi atau G2. Perlu dipastikan sebelum mengusulkan CR lapak.
Options : Bandingkan pengelompokan paket dengan penjualan satuan dan ukur frekuensi antrean per profesi.
Impact  : Paket dapat mengurangi kebutuhan lapak dan mengubah ketersediaan unit untuk praktik.

## Tinjauan Claude (2026-12-31)

Diterima. Kesimpulan tentang lapak berlaku. Kesimpulan "merugikan profesi lain" perlu dibaca lebih hati-hati.

- `periksa.mjs` lulus. Penjualan, kas dan omzet pasar utama dihitung ulang dari `validasi.json.gz` dengan skrip sendiri.
- **Angka 4/40 terlalu keras.** Tanpa potongan, kas kelima profesi selalu berjumlah nol, sehingga hampir selalu ada profesi yang turun sedikit. Rata-rata perubahan kas per pemain pada gabungan hanya -0,06 sampai +0,05 per pekan, dengan rentang 95% sekitar ±0,04. Brief meminta perbandingan rata-rata, bukan setiap pasar. Dampaknya nyaris nol, bukan kerugian besar.
- **Yang benar-benar berubah:** penjualan Jewelcraft turun 2,6 unit (sekitar 4%) dan Alchemy 1,5 unit (sekitar 2%) per pemain selama lima pekan. Penjualan Builder naik 11,2 unit, tetapi omzetnya tidak berubah (-1,0 ± 4,0 dari 226,7).
- **Persentase laku mudah terlihat tinggi** karena Builder dalam model hanya membuat barang yang diperkirakan laku. Ukuran yang lebih berguna adalah kas per pemain. Pada V1, kas Builder -0,68 per pekan, terbaik dari kelima profesi.
- Kit lama merugikan pembelinya (-0,17 per kit), sedangkan kit baru menguntungkan (+1,23). Harga dan isi resep ikut berubah, sehingga keuntungan ini bukan hanya akibat perluasan ke lima profesi.
- Penjualan Builder bergantung pada minat praktik. Pada minat 25%, unit per Builder turun dari 32,5 menjadi 24,7 bila hanya 25% pemain mau praktik.
- Pada minat 25%, V1 sendiri hanya sehat di 1/20 pasar setelah 16 pekan karena uang tumbuh. Itu masalah V1, bukan akibat kedua barang, dan dibawa ke Phase 7.
