# TASK-051: Simulasi tingkat kesulitan boss

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting (laporan), antislop-code (skrip)
- Status: Done

## Instruksi PO (2026-12-31 14:54)
"oke saya setuju dengan 3 ide tersebut, untuk tingkat kesulitan sendiri saya serahkan kepadamu simulasinya, yang saya pikirkan adalah, player yang sudah mempersiapkan dengan baik sebelum melawan boss itu baiknya lebih dimudahkan untuk menang, karna itu rumus dasar RPG, banyak orang yang farming dulu sebelum lawan boss agar bossnya lebih mudah dikalahkan bukan?"

Tiga ide itu:
1. Pertarungan tiga babak. Tiap babak memberi petunjuk, lalu pemain memilih bekal. Pilihan tepat menaikkan peluang menang. Party memakai suara terbanyak dengan batas waktu.
2. Boss berganti tiap minggu dengan kelemahan berbeda.
3. Kemah dari Builder: bekal tidak wajib, memaafkan satu pilihan yang salah, habis setelah pertarungan.

## Fase dan batas
Fase aktif: Phase 3. Tugas ini eksplorasi. Boss menyusul setelah versi pertama. Angka hanya parameter eksperimen. GDD, Rule Index, SRS, RTM, OS-SRS-002, Loop, register dan CR tidak diubah.

## Tujuan
Mengusulkan rumus peluang menang yang membuat persiapan lebih menentukan daripada keberuntungan, dan mengukur permintaan kemah bagi Builder.

## Dokumen input
- `docs/02-gdd/24-boss.md`, terutama GAME-933, 934 dan 945 s.d. 950
- Bab 04 dan 05 untuk mutu, tahap dan daya tahan
- Hasil TASK-050 dan `drafts/simulasi-ekonomi/builder-inti/` untuk harga serta pasokan

## Sasaran awal (boleh diperbaiki dengan alasan)
| Persiapan | Isi | Peluang menang |
|---|---|---:|
| Minimal | Bekal wajib bermutu terendah, memilih tanpa membaca petunjuk | sekitar 40% |
| Baik | Mutu bagus, sebagian besar pilihan tepat | sekitar 70% |
| Sangat baik | Mutu tinggi, pilihan tepat, membawa kemah | sekitar 90% |

Peluang tidak pernah 100% karena GDD menetapkan pemain dapat kalah.

## Pertanyaan yang dijawab
1. Rumus dan angka apa yang mencapai sasaran? Usahakan cukup sederhana untuk dijelaskan kepada pemain dalam satu atau dua kalimat. Pisahkan sumbangan mutu, pilihan dan kemah.
2. Apakah persiapan lebih berpengaruh daripada keberuntungan? Ukur bagian perbedaan hasil yang berasal dari persiapan, untuk satu pertarungan dan untuk sepuluh pertarungan.
3. Apakah pemain yang bersiap selalu lebih mudah menang daripada yang tidak, dengan pilihan dan riwayat kalah yang sama? Tidak boleh ada persiapan tambahan yang menurunkan peluang.
4. Apa pengaruh `TAMBAHAN_PELUANG` (GAME-946)? Cari nilai yang membatasi kekalahan beruntun tanpa membuat pemain sengaja kalah atau datang tanpa persiapan.
5. Bagaimana solo dibanding party 2 orang sampai ukuran terbesar yang diuji? Periksa suara terbanyak, suara seri, anggota yang tidak menjawab, dan satu anggota dengan bekal lemah di party yang kuat.
6. Apa yang terjadi bila jawaban boss minggu itu sudah tersebar di chat? Uji pemain yang belum tahu, tahu sebagian dan tahu semua. Persiapan mutu harus tetap berarti.
7. Berapa kemah yang dibeli bila pemain hanya membeli saat manfaatnya melebihi harga? Bandingkan penjualan Builder dengan dan tanpa kemah, dan jangan memaksa pembelian. Uji beberapa frekuensi melawan boss.
8. Berapa biaya bekal sampai menang pertama untuk tiap tingkat persiapan? Persiapan baik sebaiknya tidak lebih boros per kemenangan daripada persiapan minimal.

## Aturan uji
- Hitung peluang secara tepat bila mungkin, lalu cocokkan dengan simulasi acak pada benih yang dicatat.
- Pisahkan benih penalaan dari benih validasi. Bekukan paling banyak dua rancangan sebelum validasi.
- Aturan suara seri, batas waktu suara dan tempat belajar petunjuk belum ditentukan PO. Uji pilihan yang masuk akal dan tulis sebagai usulan.

## Batasan
- Jangan menjalankan Git, menambah dependensi atau menulis di folder simulasi lain. Jangan menyentuh `drafts/onee-sama/`, `.worktrees/` dan brief TASK-007 s.d. TASK-020.
- Jangan membagi tugas ini lagi. Hal yang belum ditentukan ditulis sebagai OPEN QUESTION di Hasil, tanpa ID.

## Output yang diharapkan
Di `drafts/simulasi-ekonomi/boss/`:
- skrip, parameter, hasil ringkas dan satu perintah pemeriksaan untuk Claude.
- `HASIL.md`: paling banyak 2 halaman untuk PO yang bukan ahli statistik. Isi: contoh tiga pemain dengan persiapan berbeda, rumus yang diusulkan, solo dan party, kekalahan beruntun, dampak kemah bagi Builder, kelemahan, aturan GDD yang perlu CR, dan paling banyak tiga keputusan PO.

## Kriteria selesai
- [x] Kedelapan pertanyaan dijawab dengan angka atau alasan mengapa belum dapat dijawab.
- [x] Perhitungan tepat dan simulasi acak cocok, dan hasil dapat diulang.
- [x] Angka laporan dicocokkan dengan hasil mentah lewat skrip.
- [x] HANDOFF diperbarui.

---

## Hasil

Codex, 2026-12-31. Claude menyusun brief. Codex menyelesaikan eksplorasi dan pemeriksaan mandiri. Tinjauan Claude masih menunggu. [Laporan PO](../../../drafts/simulasi-ekonomi/boss/HASIL.md) · [Parameter](../../../drafts/simulasi-ekonomi/boss/parameter.json) · [Pembekuan](../../../drafts/simulasi-ekonomi/boss/beku.json) · [Hasil mentah](../../../drafts/simulasi-ekonomi/boss/hasil-uji.json).

**Pemeriksaan Claude dari root** dengan Node.js (diuji pada v24.18.0), tanpa menulis ulang arsip.

```powershell
node drafts/simulasi-ekonomi/boss/periksa.mjs
```

Lulus. Pemeriksa mengulang penalaan dan validasi, memeriksa sidik berkas rancangan, membandingkan hasil dengan arsip, menghitung ulang hasil bersih dan mencocokkan 73 angka laporan. Penalaan memakai 20.000 sampel per kasus (510123), validasi 100.000 (9151723). Benih belanja masing-masing satu lebih tinggi. Pasar penalaan memakai 17 dan 43. Validasi memakai sepuluh benih lain dari `builder-inti/beku.json` pada dua ukuran dan dua minat. Satu rancangan B1 dibekukan lewat `beku.mjs latih` sebelum `beku.mjs validasi`. Tidak ada penalaan ulang.

### Bukti untuk delapan pertanyaan

1. **Rumus.** Satu undian bersama setelah tiga babak. Peluang dalam poin persentase = min(95, 30 + rata-rata nilai kedua barang seluruh anggota + 10 × jumlah jawaban tepat setelah koreksi + ukuran party − 1 + 5 × rata-rata kekalahan beruntun). Solo berukuran satu. Kemah bersama mengoreksi paling banyak satu jawaban salah, tidak mengoreksi babak kosong. Skor tiga jawaban tepat sama dengan dua tepat dan satu salah yang dikoreksi. Rata-rata solo awal 40%, 70%, 90%. Hasil acak 40,137%, 69,863%, 89,880%. Dengan mutu bagus, menebak memberi 56%, membaca 70%, membaca dengan kemah 74,88%. Ketepatan per babak adalah asumsi. Setiap babak menguji satu pilihan tepat dari tiga, tanpa biaya tambahan untuk memilih bekal yang sudah dibawa.
2. **Persiapan dan undian.** Dalam `exact.variance`, setiap profil tetap sepanjang seri dan berbobot sepertiga. Hitung distribusi pasangan (jumlah menang, rentetan kalah) setelah setiap laga. Porsi persiapan = varians rata-rata kemenangan antarprofil dibagi varians total. Sisanya mencakup jawaban acak dan undian hasil. Satu laga 19%, sepuluh laga 70,71% (acak 70,72%). Rata-rata menang 4,44, 7,16 dan 9,04 kali. Ini perbandingan kelompok sintetis. Proporsi profil, perilaku belajar dan korelasi kesalahan pemain nyata belum diketahui.
3. **Tidak merugikan.** Uji 307.740 perbandingan sepanjang semua jumlah nilai mutu, ukuran 1–5, skor 0–3 dan total kekalahan hingga batas pasti tercapai. Menaikkan satu barang, menambah jawaban tepat atau memakai kemah tidak menurunkan peluang. Setiap suku naik atau tetap, lalu dibatasi dari atas. Memperbaiki kesalahan yang sudah dimaafkan atau menambah kemah saat semua tepat memberi hasil sama. Jaminan ini berlaku pada komposisi dan riwayat tetap. Menambah anggota berbeda dapat menurunkan rata-rata.
4. **Rentetan kalah.** Ambang eksperimen risiko lima kekalahan pertama paling banyak 3% untuk penebak, sekitar satu dari 33 seri. Dengan tambahan 0, 3, 5, 8 dan 10 poin, risikonya 7,78%, 4,52%, 2,97%, 1,38% dan 0,73%. Pilih nilai terkecil yang lolos agar manfaat menumpuk kekalahan terbatas. Untuk profil baik, risiko itu 0,02365%. Kekalahan masih mungkin berapa pun panjang seri. Uji 1–13 laga murah sebelum beralih jika belum menang. Dari strategi itu, biaya terendah sampai menang adalah 24,77 (sekali menebak lalu beralih ke baik jika kalah), dibanding langsung baik 20,26. Salah semua masih bisa menang 30% pada laga pertama. Pemain minimal dengan enam kekalahan dapat menyamai 70% pemain baik yang baru mulai. Risiko menyimpan bonus untuk minggu berhadiah lebih bernilai atau membawa bonus ke party lain belum terselesaikan.
5. **Party.** `exact.party` menghitung semua kombinasi suara tepat, dua pilihan salah yang sama mungkin dan abstain. Peluang menjawab diasumsikan 70%, 90%, 98% pada 15, 30, 60 detik. Pasangan baik menang 68,84%, 70,76%, 70,99%. Tambahan waktu terakhir hanya memberi sekitar 0,23 poin. Jika keduanya merespons, seri terjadi pada 34% babak. Saat ketua bermutu rendah menebak, undian seri memberi 56% dibanding 49% bila ketua memutuskan. Saat ketua tahu jawabannya dan bermutu bagus, hasilnya 74% dibanding 77%. Satu orang diam dalam party baik berisi lima menyisakan 78,03%, semuanya diam 50% bahkan dengan kemah. Satu anggota dengan tiga kekalahan dalam pasangan baik menaikkan peluang dari 71% ke 78,5%. Semua anggota menang atau kalah bersama. Perbandingan hadiah per energi GAME-944/947–948 belum dapat dipastikan dari peluang saja, terutama saat kedua pihak mencapai 95%.
6. **Bocoran dan belajar.** Anggap boss berganti tiap pekan dan petunjuk lama tidak membantu. Pada mutu rendah, mengetahui 0, 1, 2, 3 jawaban dan menebak sisanya memberi 40%, 46,67%, 53,33%, 60%. Saat semua tahu, selisih mutu tertinggi dan terendah tetap 30 poin sebelum batas. Uji contoh petunjuk pada pengumuman sebelum laga (akurasi 80%), ulasan setelah kalah pertama (dari menebak ke 80%), dan tanpa belajar. Pemain bermutu bagus perlu rata-rata 1,39, 1,58 dan 1,69 laga. Ini menguji dampak asumsi akurasi, belum membuktikan pengumuman meningkatkan pemahaman.
7. **Kemah.** Pakai ulang 40 pasar campuran K dari TASK-050, kit lima profesi tanpa lapak. Pemeriksa mencocokkan volume kit dengan ringkasan TASK-050. Pasar asal hanya mencapai Intermediate. GAME-953 berarti tidak ada peserta sah di V1. Untuk mengukur permintaan setelahnya, andaikan 20% dari 3.000 akun sudah Advance, terbagi rata dalam tiga profil solo. Frekuensi tetap, bonus kembali nol setelah menang. Semua bekal wajib dan energi diasumsikan sudah tersedia. Penjualan lama, termasuk struktur, tetap di kedua sisi. Selisih hanya mengukur tambahan langsung dari kemah.

   Pembeli membandingkan harga dengan kenaikan peluang dikali biaya lanjutan sampai menang bila kalah, dihitung mundur dengan pilihan termurah di laga berikutnya. Ia menganggap kemah tersedia di kemudian hari. Pada laga awal nilainya 2,55, 0,93 dan 0. Pembeli harus menyisakan kas 70 dari saldo akhir pasar asal setelah belanja kemah. Pada harga 2 dan lima laga, ada 993 permintaan terjangkau dan 990 terlayani. Omzet Builder naik dari 135.658 menjadi 137.638. Jika pemain menghargai kemenangan sebesar 60 alih-alih biaya lanjutan, terjual 1.624 kemah, termasuk 814 ke profil baik. Nilai pribadi ini asumsi, bukan harga jual hadiah.

   Gunakan proksi resep kit K, satu Pemotongan kristal dan satu pengikat dasar menghasilkan 12 kemah. Batasi produksi tambahan per pasar hingga satu resep per Builder dan 5% dari volume penjualan bahan yang lebih sedikit, dibulatkan ke bawah. Jumlah maksimum 1.644 kemah. Pada 15 laga, 2.871 permintaan terjangkau melampaui kapasitas. Produksi mengikuti pesanan satu resep sekaligus jika penjualan seluruh hasil menutup biaya. Hasil bersih mengurangi potongan 1 per penjualan, harga rata-rata lokal bahan dan nilai satu energi sebesar 2 per resep termasuk stok tersisa. Pada lima laga, 990 dari 1.188 unit laku. Jika satu kemah menggusur satu kit seharga sama, tambahan omzet langsung menjadi nol. Model tidak memasangkan identitas pembeli dengan pembuat, tidak mengulang pasar dengan konsumsi boss dan tidak menghitung pembelian bersama dalam party.
8. **Biaya sampai menang.** Satu unit per profesi dari pemain lain, tahap lintas atau L1 tanpa bonus tahap. Harga rata-rata tertimbang transaksi kedua cabang per profesi. Pada lintas, tiga bahan habis bernilai 11,53 dan pasangan perlengkapan serta struktur 18,14 sebelum pengali mutu. Hanya dua barang itu bermutu (GAME-141). Keduanya aus sekali meski kalah, pemakaian terakhir tetap sah. Asumsi tanpa perbaikan seperti TASK-050, dengan umur meningkat sesuai GAME-181. Biaya terpakai = biaya per laga × jumlah laga harapan dari penjumlahan peluang belum menang, termasuk ekor setelah batas. Belanja dari nol menghitung pembelian utuh dan pengganti saat umur habis. Profil sangat baik di contoh selalu membawa kemah sesuai brief, meski pembeli rasional menolaknya. Biaya terpakai untuk L1 berturut-turut 46,34, 32,15, 31,30. Pada lintas, mutu bagus masih lebih hemat daripada minimal hingga sekitar 6,41 kali harga alat rendah dengan umur uji tetap. Belanja dari nol lebih mahal. Energi, waktu dan hasil langka tidak dinilai sebagai uang.

Dalam 139 perbandingan per tahap, simulasi mengundi pilihan dan hasil langsung. Pemeriksa membandingkan hasil dengan enumerasi atau perhitungan berulang. Toleransi peluang dan rata-rata kemenangan memakai enam galat baku ditambah satu per ukuran sampel. Biaya memakai batas konservatif dari distribusi geometrik, sedangkan porsi variasi memakai toleransi 6/√n + 1/n. Ini pemeriksaan kecocokan program. Jumlah penjualan adalah hasil skenario dengan benih tercatat, tanpa klaim bahwa perilaku pemain mengikuti model.

### Hal yang belum ditentukan

OPEN QUESTION: Bagaimana petunjuk mingguan, batas suara, seri dan babak kosong berlaku setelah party mulai?
Context : GAME-949 mengatur persiapan asinkron. Kehadiran saat memilih belum pasti.
Blocking: Tidak untuk G2. Perlu sebelum CR boss.
Options : Contoh sebelum laga atau ulasan setelah kalah. Uji 15/30/60 detik, undian atau suara ketua saat seri, babak kosong tanpa poin.
Impact  : Anggota yang tidak hadir dan ketua yang keliru dapat mengubah peluang seluruh party.

OPEN QUESTION: Bagaimana bonus kalah lintas minggu dan hadiah party diseimbangkan?
Context : GAME-945–948 merata-ratakan bonus dan membatasi peluang. Nilai hadiah mingguan belum tersedia.
Blocking: Tidak untuk G2. Perlu sebelum penetapan angka Phase 7.
Options : Uji kesinambungan bonus sesuai GAME-946 pada nilai hadiah berbeda dan perubahan party. Ajukan CR bila mekanisme perlu berubah.
Impact  : Menyimpan kekalahan dapat menarik jika hadiah mendatang jauh lebih berharga.

OPEN QUESTION: Siapa yang membawa kemah bersama dan berapa pasokan yang layak dibuat?
Context : Kemah sekali pakai belum termasuk GAME-157/344. Kemah tidak mengganti struktur wajib.
Blocking: Tidak untuk G2. Perlu sebelum CR kemah dan penetapan harga.
Options : Uji satu penyumbang sukarela per party, produksi sesuai pesanan dan pembanding tanpa kemah di pasar Advance.
Impact  : Pembelian bisa hilang ketika jawaban tersebar. Produksi berlebih atau penggantian penjualan kit dapat merugikan Builder.

## Tinjauan Claude (2026-12-31)

Diterima sebagai bahan CR boss nanti. Boss tidak masuk versi pertama, sehingga tidak ada keputusan yang mendesak.

- `periksa.mjs` lulus. Peluang 40%, 70% dan 90% serta porsi persiapan 19% untuk satu laga cocok dengan hitungan tangan.
- Arahan PO terpenuhi: persiapan yang lebih baik tidak pernah menurunkan peluang, dan pemain yang bersiap menghabiskan bekal sekitar sepertiga lebih sedikit sampai menang.
- Sasaran "persiapan lebih menentukan daripada keberuntungan" hanya tercapai dalam banyak laga (70,7% pada sepuluh laga). Dalam satu laga, undian tetap lebih besar. Ini wajar selama pemain dapat kalah.
- Kemah tidak berguna bagi pemain yang sudah tahu semua jawaban. Permintaannya hilang bila jawaban mingguan tersebar di chat. Angka 990 penjualan bergantung pada asumsi 600 peserta, jadi bukan perkiraan penjualan.
- Akurasi menjawab dan perilaku membaca petunjuk adalah asumsi. Hanya uji dengan pemain yang dapat memastikannya.
