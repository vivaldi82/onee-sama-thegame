# TASK-054: Rancangan kemah yang lebih kokoh

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Done

## Fase dan batas
Fase aktif: Phase 4. Boss dan kemah menyusul setelah rilis pertama, jadi tugas ini hanya eksplorasi. GDD, SRS, RTM, register, Charter, CR, Loop dan OS-MVP-001/002 tidak diubah. Claude sedang mengubah dokumen itu selama tugas ini berjalan.

## Tujuan
TASK-053 hanya menemukan satu titik yang lolos dari 44 kombinasi, dan permintaan hilang ketika harga naik dari 2 menjadi 3. PO (2026-12-31 15:50 UTC+9): "Terkait simulasi kemah, lolos tapi masih rapuh kah, saya rasa perlu ditingkatkan sedikit lagi agar tidak terlalu rapuh".

Ubah rancangannya, bukan hanya angkanya, sampai ada **rentang** harga dan ukuran bonus yang lolos.

## Dokumen input
- `drafts/simulasi-ekonomi/kemah/` serta Hasil dan Tinjauan Claude di TASK-053
- `docs/02-gdd/24-boss.md`, Bab 04, 05 dan 14
- `docs/15-change-requests/CR-011-perlengkapan-kerja-lima-profesi.md`

## Rancangan yang dapat dicoba
Uji satu per satu supaya pengaruhnya terlihat, lalu gabungkan yang membantu.
1. Bahan lebih murah atau hasil per resep lebih banyak, supaya harga jual punya ruang di atas biaya.
2. Bonus menang yang lebih terasa tetapi terikat, misalnya bahan yang hanya berguna bagi pemiliknya. Jelaskan kegunaannya. Jangan menambah bahan langka yang dapat dijual.
3. Dibuat sesuai pesanan lewat papan permintaan, supaya Builder tidak menanggung stok sisa.
4. Paling banyak satu rancangan lain dengan alasan.

Arah yang disetujui PO tetap: manfaat saat menang dan kalah tidak bergantung pada jawaban, peluang menang tidak naik, kemah habis setelah laga, dan tiap orang membawa kemahnya sendiri dalam party.

## Sasaran
- Dua syarat PO tetap: bonus tidak terlalu kuat dan penjualan keempat profesi lain tidak terluka. Pakai batas TASK-053. Bila suatu batas perlu diubah, tulis alasannya sebelum penalaan dan laporkan hasil dengan kedua batas.
- **Kokoh berarti:** rancangan yang sama tetap lolos pada sedikitnya tiga harga berurutan, pada ukuran bonus satu langkah di bawah dan di atas titik tengah, dan ketika nilai hadiah bagi pemain 25% lebih rendah atau lebih tinggi. Tetapkan langkah uji sebelum penalaan.
- Builder tidak merugi pada peminat sedikit, atau sebutkan kerugian terbesarnya.
- Beri perbedaan selera antarpemain, supaya permintaan tidak hilang serentak pada satu harga hanya karena semua orang menilai hadiah sama. Laporkan juga hasil tanpa perbedaan itu, supaya kekokohan tidak berasal dari asumsi ini saja.
- Bila tidak ada yang memenuhi semuanya, laporkan rancangan terbaik dan syarat yang gagal. Jangan melonggarkan sasaran diam-diam.

## Aturan uji
- Pisahkan benih penalaan dan validasi. Bekukan paling banyak dua rancangan. Satu validasi.
- Angka hanya parameter eksperimen, dan jumlah peserta hanya asumsi.

## Batasan
- Jangan menjalankan Git, menambah dependensi, mengubah folder simulasi lain, atau menyentuh `drafts/onee-sama/`, `.worktrees/` dan brief TASK-007 s.d. TASK-020.
- Jangan membagi tugas ini lagi. Hal yang belum ditentukan ditulis sebagai OPEN QUESTION di Hasil, tanpa ID.

## Output yang diharapkan
Di `drafts/simulasi-ekonomi/kemah-kokoh/`: skrip, parameter, hasil ringkas, satu perintah pemeriksaan, dan `HASIL.md` paling banyak 1 halaman untuk PO. Laporan menyebut satu rancangan yang disarankan, rentang harga dan bonusnya, serta apa yang membuatnya gagal.

## Kriteria selesai
- [x] Pengaruh tiap perubahan rancangan dilaporkan terpisah.
- [x] Rentang yang lolos ditunjukkan dengan angka, termasuk titik gagal di kedua sisinya.
- [x] Hasil dapat diulang dan angka laporan dicocokkan lewat skrip.
- [x] HANDOFF diperbarui di akhir. Baca ulang berkas itu tepat sebelum menulis, karena Claude juga mengubahnya.

---

## Hasil

Codex, 2026-12-31. Claude menyusun brief. Codex melakukan penalaan, membekukan satu rancangan, menjalankan satu validasi dan memeriksa ulang arsip. Tinjauan Claude masih menunggu. [Laporan PO](../../../drafts/simulasi-ekonomi/kemah-kokoh/HASIL.md) · [Parameter](../../../drafts/simulasi-ekonomi/kemah-kokoh/parameter.json) · [Penalaan](../../../drafts/simulasi-ekonomi/kemah-kokoh/beku.json) · [Validasi](../../../drafts/simulasi-ekonomi/kemah-kokoh/hasil-uji.json).

**Belum ada rancangan yang lolos penuh.** Paket 15 kemah seharga 3–5 lolos jika pemain menilai biaya selama pemakaian. Seluruh 54 kombinasi gagal jika batas biaya 15% berlaku pada saat membayar. Saran untuk uji pemain ialah harga paket 4, peluang cap 10% saat menang dan peluang menyelamatkan satu bekal 4% saat kalah. Tidak ada angka yang ditetapkan untuk produk.

Pemeriksaan dari root dengan Node.js v24.18.0, tanpa menulis arsip

```powershell
node drafts/simulasi-ekonomi/kemah-kokoh/periksa.mjs
```

Lulus. Skrip mengulang penalaan dan validasi pada benih yang sama, membandingkan seluruh arsip dan memeriksa batas secara terpisah. Hasil cocok untuk 54 kombinasi, 720 pasangan pasar dan skenario di titik tengah dan 44 angka laporan.

### Batas dan pilihan sebelum penalaan

- Batas TASK-053 tetap. Tambahan bahan langka maksimal 5% per kemenangan, manfaat bersih maksimal 5% biaya bekal, tambahan biaya maksimal 15%, kehilangan kotor per pemasok maksimal 3%, penurunan bersih nol di tiap pasar. Pada minat sedang, uji penjualan dan laba gabungan positif di tiap tingkat bocoran. Saat semua tahu, dua profil teratas harus bersedia sejak awal, termasuk pada selera terendah. Pada minat rendah, satu pasar merugi pun menggagalkan kombinasi.
- GAME-522/550 mensyaratkan harga bulat di atas potongan penuh, diasumsikan 1. Harga satuan minimal 2. Pada harga 3, dua pemasok masing-masing hanya boleh kehilangan 3% bekal. Penghematan maksimal 0,06 × 4,375. Tambahan biaya pemain baik minimal (3 − 0,2625) / 14,553 ≈ 18,81%. Jadi tiga harga satuan berurutan mustahil. Satu alternatif tambahan ialah menjual paket utuh agar selisih harga per laga lebih kecil. Uang keluar sekaligus. Uji biaya per pemakaian termasuk sisa tak terpakai serta beban pembayaran pertama dengan batas 15% yang sama.
- Harga paket 2–7, langkah 1. Peluang cap 8–12%, langkah 0,5 poin persentase, penyelamatan tetap 4%. Setiap blok menguji 3 harga × 3 peluang × nilai cap 75/100/125% × 2 pola selera. Nilai tengah 6 hanya asumsi. Selera seragam atau pengali acak merata 0,9–1,1 yang tetap per pemain. Batas manfaat memakai ujung tertinggi. Pilih blok dengan kelulusan per pemakaian terbanyak, lalu bonus dan harga tengah terendah.
- Penalaan memakai 8 pasar (17, 43), benih 540091/540092 untuk laga dan selera. Pembekuan lewat `uji.mjs latih`, lalu sekali `uji.mjs validasi` pada 40 pasar dari sepuluh benih TASK-053 lain, dengan 9540091/9540092. Pasar sintetis lama dipakai kembali, tanpa data pemain baru. Tidak ada penalaan ulang setelah validasi.

### Pengaruh setiap perubahan

Penalaan memakai 15 laga per peserta, selera seragam, nilai tengah dan semua jawaban tersebar. Harga per pemakaian 2, penyelamatan 20%, manfaat harapan saat menang 2,4. Angka di bawah berasal dari `separate`. Kolom pemakaian menghitung kemah yang dipakai pada minat sedang, kolom sisa menghitung persediaan Builder pada minat rendah.

| Perubahan tunggal dari TASK-053 | Pemakaian | Sisa | Dampak |
|---|---:|---:|---|
| Acuan, 12 per resep | 384 | 18 | Tambahan harapan 12,90 bahan langka terikat |
| Hasil resep 75 | 1.209 | 282 | Ada pasar yang kehilangan penjualan bersih pemasok |
| Cap 40% menggantikan bahan langka 4% | 384 | 18 | 129,02 cap, nol tambahan bahan langka. Permintaan tetap pada nilai harapan sama |
| Pesanan penuh per resep | 264 | 0 | Tidak laku pada sebagian tingkat bocoran |
| Paket 15 seharga 30 | 330 | 39 | Penggantian kotor bekal melampaui batas pada sebagian keadaan |

Pada gabungan titik tengah, `effects` mencatat 1.800 pemakaian dan tambahan harapan 138,15 cap. Mengembalikan hasil resep ke 12 atau menjual satuan seharga 2 menghapus penjualan. Mengganti cap dengan peluang 1% mendapat bahan langka terikat memberi 13,81 bahan tambahan dengan pemakaian yang sama. Tanpa menunggu pesanan lengkap, pada minat rendah penjualan naik dari 20 ke 32 paket, laba dari 27,57 ke 30,42 dan stok sisa dari 0 ke 120 kemah. Papan mengurangi risiko stok dengan mengorbankan penjualan.

### Asumsi dan hasil validasi

- Gunakan B1 TASK-053 tanpa efek jawaban, satu laga per pekan, bekal sah, ruang hadiah dan energi cukup. Menang mengulang seri dari nol. Kemah habis saat laga berlangsung. Cap hanya menghias catatan pribadi, tanpa nilai tukar, EXP, produksi, bahan langka atau undian tambahan GAME-944. Bekal yang selamat dipilih merata antara Jewelcraft dan Alchemy. Miner tetap dikonsumsi, alat dan struktur tetap aus. Dalam party seragam 2–5 anggota, semua sepakat memakai masing-masing satu kemah atau bermain tanpa kemah. Satu undian cap memberi hasil sama bagi seluruh anggota sesuai arah GAME-950. Batas diperiksa pada setiap peluang solo dan party, penjualan dihitung untuk solo.
- Pemain membeli bila manfaat laga pertama melebihi harga per unit, manfaat harapan seluruh sisa pemakaian melebihi harga paket dan saldo sesudah membeli minimal 70. Hitung kemenangan harapan dengan memperhitungkan rentetan kalah dan reset setelah menang. Harga bekal lintas, dompet, energi resep senilai 2 serta batas jumlah resep mengikuti TASK-053. Kapasitas lima pekan dipakai sekali untuk seluruh periode, tanpa pengisian tambahan. Angka minat 5/20/50% menghasilkan 160/600/1.500 peserta sintetis.
- Satu resep memakai satu Pemotongan kristal dan satu Peracikan pengikat dasar yang dibeli baru. Tidak memakai bahan terikat CR-011. Builder menunggu 5 peminta berbeda dalam pekan yang sama. Setiap permintaan mencakup 15 unit, dibayar penuh setelah potongan 1 per paket. Pesanan yang belum terpenuhi bisa diajukan lagi pekan depan. Simulasi mengandaikan pesanan tetap tersedia sampai kelimanya dipenuhi. GAME-547–550 tidak menjamin hal itu. Satu pembatalan atau pemenuh lain bisa menyisakan stok.
- **Rincian rentang.** Untuk 15 laga, 27/27 kombinasi lolos per pola selera. Saat semua tahu, minat sedang menghasilkan 300–585 paket dengan selera seragam dan 400–585 dengan selera berbeda. Pada harga 5, peluang 9,5% dan nilai 75%, penjualan masing-masing 300 dan 400. Manfaat profil baik pada ujung selera terendah hanya 0,3344 untuk biaya 0,3333 per laga. Harga 6 pada peluang 10% gagal di nilai 75%. Harga 2 tidak menutup biaya resep. Peluang 9% pada harga 5 gagal di nilai rendah dan selera terendah. Peluang 11% pada harga 3 mencapai 5,03% manfaat bersih di nilai tinggi dan selera tertinggi.
- **Kekuatan bonus.** Maksimum dalam blok 4,73% manfaat bersih, 2,43% biaya per pemakaian dan 1,20% kehilangan kotor per pemasok. Tiap resep menambah satu penjualan per pemasok untuk paling banyak 75 × 0,012 = 0,90 kehilangan harapan. Tanpa pembelian baru, penurunan bersih tetap mungkin. Hitungan unit tidak menjamin omzet atau penjualan tiap penjual. Saat pasti kalah, penyelamatan hanya bernilai 0,175, di bawah harga per unit terendah 0,20. Dalam uji pilihan per laga TASK-053, sengaja kalah tidak optimal. Bekal murah tetap optimal setelah 7/7/6 kekalahan pada 0/1/3 bocoran, dengan atau tanpa kemah. Uji itu mengasumsikan harga per pemakaian, tanpa keputusan pembelian paket.
- **Risiko.** Di titik tengah, penjualan 95/585/685 paket pada minat rendah/sedang/tinggi untuk setiap tingkat bocoran. Kerugian Builder terburuk pada minat rendah nol, dengan 21 pasar tanpa penjualan di titik tengah. Pembayaran awal terberat per kombinasi mencapai 21,96–36,95% biaya laga. Bila sejak awal hanya merencanakan lima laga, hanya harga 3 pada peluang 10% atau 10,5%, nilai 125% dan selera seragam lolos per pemakaian. Bila berhenti mendadak setelah lima laga di titik tengah saat semua tahu, selera bervariasi, minat sedang, kerugian manfaat bersih gabungan pembeli setara 879,05. Model belum mengukur pembelian ulang setelah paket habis.

### Hal yang belum ditentukan

OPEN QUESTION: Apakah pemain bersedia membayar di muka untuk 15 laga dan berapa nilai cap setelah beberapa kemenangan?
Context : Batas biaya gagal saat membayar dan permintaan turun jika pemain hanya ikut lima laga.
Blocking: Tidak untuk rilis pertama. Perlu sebelum memilih rancangan kemah.
Options : Ukur lama bermain, minat pada cap berulang dan kemampuan membayar paket, atau pertahankan aturan tanpa kemah.
Impact  : Pembeli dapat menanggung kerugian stok dan Builder kehilangan permintaan ulang.

OPEN QUESTION: Apakah lima permintaan bisa dipenuhi tanpa risiko pembatalan, dan bolehkah kemah menyelamatkan bekal serta memberi cap bersama dalam party?
Context : GAME-549/550 mengatur permintaan satu per satu. GAME-154/157 dan GAME-934/935/950 belum memberi efek kemah ini.
Blocking: Tidak untuk Phase 4. Perlu sebelum CR boss dan kemah.
Options : Pertahankan aturan atau uji risiko pesanan batal dan kesetaraan hadiah sebelum mengusulkan CR.
Impact  : Builder dapat merugi dan konsumsi atau pembagian hadiah bisa berbeda dari simulasi.

## Tinjauan Claude (2026-12-31)

Diterima sebagai eksplorasi. Sasaran kokoh belum tercapai, dan laporan menyebutkannya dengan jujur.

- `periksa.mjs` dijalankan ulang dan lulus.
- Paket 15 kemah tidak disarankan. Pemain membayar untuk 15 pekan di muka, dan pemain yang hanya ikut lima laga tidak membelinya.
- Penyebab utamanya adalah satuan uang yang kasar. Kemah bernilai sekitar 0,27 per laga, sedangkan harga terkecil yang sah adalah 2 dan naik per 1. Satuan uang belum ditetapkan dan menjadi keputusan Phase 7. Kemungkinan ini diuji di TASK-056.
