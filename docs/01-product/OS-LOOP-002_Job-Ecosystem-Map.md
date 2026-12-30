| Field | Nilai |
|---|---|
| Document ID | OS-LOOP-002 |
| Title | Onee-sama Job Ecosystem Map |
| Version | 1.4 |
| Status | Amended (disetujui PO lewat CR) |
| Owner | Vivaldi |
| Created | 2026-12-21 |
| Last Updated | 2026-12-29 |
| Approved By | Vivaldi (Product Owner), CR-005 |
| Approval Date | 2026-12-29 |
| Related ADR | — |
| Related CR | CR-001, CR-003, CR-004, CR-005 |
| Supersedes | — |

# Job Ecosystem Map

**Keputusan PO (OQ-027, 2026-12-21).** Graf 0.2 disetujui sebagai dasar GDD, termasuk titik mulai (pekerjaan dasar tanpa masukan; hasil dasar tidak memenuhi syarat tahap lanjut). Miner memakai struktur Builder di luar housing. Sesuai [arahan PO](phase1-exploration-notes.md), setiap profesi memiliki sub-profesi dan tidak ada profesi pusat. Acuan kesetaraan adalah [Vision, Design Philosophy §5](OS-VIS-001_Product-Vision.md).

**Hubungan dengan [Core Loop](OS-LOOP-001_Core-Loop-Document.md).** Setiap panah mengarah dari produsen ke konsumen. Label panah adalah nama kerja sub-profesi di dalam profesi asal. Pembagian pekerjaan ini menguji kebutuhan konsumen. **Keputusan PO 2026-12-21 (OQ-031, OQ-032):** setiap profesi punya dua sub-profesi, dan pemain dapat memakai keduanya selama profesi itu aktif. Tidak ada aturan pindah sub-profesi (OQ-033 gugur). Nama sub-profesi masih label kerja.

```mermaid
flowchart LR
    Miner -->|Tambang logam| Blacksmith
    Blacksmith -->|Tempa presisi| Jewelcraft
    Jewelcraft -->|Pemurnian mineral| Alchemy
    Alchemy -->|Peracikan pengikat| Builder
    Builder -->|Konstruksi tambang| Miner
    Miner -->|Tambang kristal| Jewelcraft
    Jewelcraft -->|Pemotongan kristal| Builder
    Builder -->|Konstruksi bengkel| Blacksmith
    Blacksmith -->|Tempa industri| Alchemy
    Alchemy -->|Peracikan ekstraktan| Miner
```

## Masukan, hasil dan konsumen

**Disetujui PO (OQ-027).** Setiap sub-profesi menggunakan seluruh masukan pada barisnya untuk produksi lintas profesi. Hasil untuk konsumen berbeda memiliki kegunaan berbeda meski kategorinya sama. Kolom terakhir menunjukkan pemakaian pada graf utama. Kegiatan tambahan berikut juga dapat menarik barang dari peredaran.

| Profesi | Sub-profesi (label kerja) | Masukan wajib dan asalnya | Kategori hasil | Konsumen | Sink hasil |
|---|---|---|---|---|---|
| Miner | Tambang logam | Barang habis pakai Alchemy dan struktur Builder | Bahan mentah | Blacksmith | Habis saat ditempa |
| Miner | Tambang kristal | Barang habis pakai Alchemy dan struktur Builder | Bahan mentah | Jewelcraft | Habis saat diolah |
| Blacksmith | Tempa presisi | Bahan mentah Miner dan struktur Builder | Perlengkapan | Jewelcraft | Aus saat pengolahan lalu dikeluarkan permanen |
| Blacksmith | Tempa industri | Bahan mentah Miner dan struktur Builder | Perlengkapan | Alchemy | Aus saat peracikan lalu dikeluarkan permanen |
| Jewelcraft | Pemurnian mineral | Bahan mentah Miner dan perlengkapan Blacksmith | Bahan olahan | Alchemy | Habis saat diracik |
| Jewelcraft | Pemotongan kristal | Bahan mentah Miner dan perlengkapan Blacksmith | Bahan olahan | Builder | Habis saat dibangun menjadi struktur |
| Alchemy | Peracikan pengikat | Perlengkapan Blacksmith dan bahan olahan Jewelcraft | Barang habis pakai | Builder | Dikonsumsi saat pembangunan |
| Alchemy | Peracikan ekstraktan | Perlengkapan Blacksmith dan bahan olahan Jewelcraft | Barang habis pakai | Miner | Dikonsumsi saat penambangan |
| Builder | Konstruksi tambang | Bahan olahan Jewelcraft dan barang habis pakai Alchemy | Struktur | Miner | Aus saat penambangan lalu dikeluarkan permanen |
| Builder | Konstruksi bengkel | Bahan olahan Jewelcraft dan barang habis pakai Alchemy | Struktur | Blacksmith | Aus saat penempaan lalu dikeluarkan permanen |

### Pemakaian tambahan di luar graf wajib (CR-005)

Builder memakai Pemotongan kristal dan Peracikan pengikat untuk kit kerja, peningkatan bengkel pribadi, paket perawatan dan perabot. Blacksmith dan Jewelcraft dapat memakai kit untuk peluang bahan dasar terikat saat `work`. Semua profesi dapat meningkatkan bengkel pribadi untuk tambahan hasil dan memasang perabot rumah. Peningkatan ini tidak menggantikan tungku atau penyangga. Perawatan berlaku setelah peningkatan maksimal.

Praktik menghabiskan bahan profesi lain atau menyimpan alat utuh secara permanen. Galeri mengikat hasil profesi lain sebagai ilustrasi. Latihan dan pameran memakai alat tingkat 3 pada jalur konsumen di tabel, dengan pilihan Tempa presisi atau industri bagi Builder. Pameran juga dapat menghabiskan bahan tingkat 3. Kegiatan tersebut tidak mengubah syarat ujian, resep graf atau umur alat per pemakaian.

## Uji pasar kosong

**Asumsi uji (titik mulai disetujui PO, OQ-027).** Pasar dan persediaan kosong, seluruh spesialisasi terwakili dan pemain dapat saling memperoleh hasil kerja. Setiap profesi dapat memulai pekerjaan dasar secara mandiri dalam kategori dan untuk konsumen yang sama seperti pada tabel. Pengecualian ini hanya berlaku untuk memulai produksi, termasuk saat pasokan perlu dibangun kembali.

- **Mulai.** Masing-masing pemasok menyediakan hasil dasar tanpa menunggu profesi lain. Misalnya, Alchemy dan Builder bisa memasok Miner sekalipun Miner belum menghasilkan bahan mentah. Hal yang sama berlaku pada setiap pasangan pemasok di tabel uji hapus.
- **Produksi lintas profesi.** Setiap spesialisasi memakai masukan dari kedua pemasoknya. Hasil dasar boleh dipakai di sini. Contohnya, Jewelcraft mengolah bahan Miner dengan perlengkapan Blacksmith. Hasil olahannya kini dapat dipakai untuk pekerjaan lanjutan.
- **Pekerjaan lanjutan.** Semua masukan wajib harus berasal dari produksi lintas profesi atau pekerjaan lanjutan pemasok. Hasil dasar saja tidak memenuhi syarat. Hasil pekerjaan lanjutan kembali memenuhi syarat sebagai masukan sehingga produksi bisa diulang tanpa memulai dari awal. Pekerjaan lanjutan terbagi menjadi tingkat 1 sampai 3 menurut tingkat keahlian, melalui jalur yang sama (CR-003). Perlengkapan atau struktur yang dipakai harus mencapai mutu minimal, dan alat semutu itu dapat dibuat lewat produksi lintas profesi sehingga urutan ini tidak saling menunggu (CR-004).

Jika pekerjaan dasar juga menuntut masukan, semua pemain bisa saling menunggu. Jika hasil dasar langsung memenuhi syarat lanjutan, pemasok di belakang produsen bisa dilewati. Uji ini menunjukkan urutan kerja yang mungkin. Daya beli awal, ketersediaan spesialisasi dan kecukupan pasokan untuk mengulangnya belum terbukti (OQ-037, RSK-018).

## Uji hapus profesi

Hilangkan satu profesi beserta seluruh spesialisasinya. Anggap stoknya sudah habis, termasuk barang tahan lama dan hasil lanjutan yang bergantung padanya. Uji ini mengisolasi graf wajib tanpa pasokan pengganti. Dalam permainan, uji juga saat Toko atau kit masih memasok hasil dasar. Keduanya tidak mengganti hasil pemasok untuk pekerjaan lanjutan. Baca kolom pemasok dan konsumen sebagai bukti hubungan langsung saat graf utuh. Kolom konsumen juga menunjukkan siapa yang langsung kehilangan masukan wajib saat profesi pada baris itu dihapus.

| Profesi dihapus | Pemasok wajib sebelum dihapus | Konsumen langsung yang kehilangan masukan | Profesi lain yang kemudian kehilangan pasokan lanjutan |
|---|---|---|---|
| Miner | Alchemy, Builder | Blacksmith, Jewelcraft | Alchemy, Builder |
| Blacksmith | Miner, Builder | Jewelcraft, Alchemy | Builder, Miner |
| Jewelcraft | Miner, Blacksmith | Alchemy, Builder | Miner, Blacksmith |
| Alchemy | Blacksmith, Jewelcraft | Builder, Miner | Blacksmith, Jewelcraft |
| Builder | Jewelcraft, Alchemy | Miner, Blacksmith | Jewelcraft, Alchemy |

Pada graf wajib, setiap profesi memiliki dua pemasok dan dua konsumen berbeda. Misalnya, tanpa Builder, Miner dan Blacksmith hanya bisa menghasilkan pasokan dasar. Jewelcraft kehilangan masukan lanjutan dari keduanya dan Alchemy kehilangan perlengkapan lanjutan Blacksmith. Mereka masih bisa mengolah hasil dasar, tetapi pekerjaan lanjutan seluruh profesi yang tersisa terhenti. Pola ini sama pada setiap baris. Pekerjaan dasar tetap tersedia bagi semua profesi yang tersisa.

**Batas bukti.** Kedua rangkaian panah pada diagram masing-masing melintasi semua profesi dan kembali ke asal. Simetri hubungan dan dampak penghapusan tidak menjamin kesetaraan pendapatan, waktu tunggu atau frekuensi pembelian. Perlengkapan dan struktur dapat dipakai berulang, sedangkan bahan langsung habis. Uji perbedaan permintaan ini dalam simulasi Phase 7. Sink barang juga tidak membuktikan keseimbangan mata uang (RSK-002).

## Permintaan setelah progresi maksimal dan syarat endgame

**Keputusan PO 2026-12-21 (OQ-028): keausan yang bisa diperbaiki.** Perlengkapan dan struktur aus saat dipakai dan dapat diperbaiki oleh profesi pembuatnya (Blacksmith untuk perlengkapan, Builder untuk struktur). Pemilik barang, apa pun profesinya, juga dapat memperbaikinya sendiri hingga batas tertentu. Setelah batas itu habis, ia memerlukan pemain dengan profesi pembuat yang aktif (CR-001). Setelah beberapa kali perbaikan oleh profesi, barang rusak total dan keluar permanen. Kecepatan aus, jumlah perbaikan, dan biayanya ditentukan di Phase 7; rincian perbaikan di OQ-035. Setelah rusak total, barang tidak dapat dijual atau digunakan kembali. Untuk melanjutkan pekerjaan, konsumen membutuhkan pengganti dari spesialisasi yang sesuai. Misalnya, penggantian struktur tambang memerlukan Konstruksi tambang, yang kembali memakai hasil Pemotongan kristal dan Peracikan pengikat. Pola ini berlaku juga untuk hasil dasar dan tetap berjalan tanpa kenaikan level, pemain baru atau housing. Barang dalam stok bebas belum mencapai sink. Alat praktik dan barang galeri keluar dari peredaran melalui pengikatan permanen (CR-005). Bila pemain berhenti bekerja, permintaan juga bisa berhenti (RSK-019).

**Keputusan PO 2026-12-21 (OQ-029, direvisi PO pada hari yang sama): wajib memakai bahan buatan pemain lain.** Untuk naik ke tahap lanjut di profesi mana pun, pemain wajib memakai masukan buatan pemain lain. Hasil kerja sendiri tidak wajib dipakai pemain lain. Asal barang ditentukan dari pembuat, bukan penjual terakhir. EXP dari aksi dasar tetap ada tetapi tidak cukup tanpa syarat ini (OQ-025 sebagian). Risiko progres macet bila pemasok sepi: RSK-021. Uraian: Untuk mencapai endgame di profesi mana pun, pemain harus menyelesaikan pekerjaan lanjutan melalui spesialisasi yang dapat ia gunakan. Setiap masukan wajib harus benar-benar dipakai dan dibuat oleh pemain selain pelaksana, sesuai jalur pada tabel. Contohnya, untuk Tempa presisi, pemain harus memakai bahan Tambang logam dan struktur Konstruksi bengkel buatan pemain lain. Membeli hasil akhir, menjual kembali stok sendiri melalui perantara atau membawa hasil sendiri dari profesi terdahulu tidak memenuhi syarat. Asal ditentukan dari pembuat, bukan penjual terakhir. Barang gabungan memenuhi syarat bila pelaksana bukan salah satu pembuat barang asalnya (CR-004).

**Uji silang OQ-025.** Walaupun EXP dari aksi dasar atau hadiah mencukupi, pemain yang belum memenuhi syarat kerja di atas belum dapat mencapai endgame. Syarat ini tidak mewajibkan pemain menguasai seluruh spesialisasi. Pembuktian bahwa akun berbeda mewakili orang berbeda masih terbuka (OQ-030).

## Titik putus dan jalur pintas

| Skenario uji | Dampak | Mitigasi konsep yang perlu diuji |
|---|---|---|
| Pasar kosong atau daya beli awal tidak cukup | Hasil dasar tersedia tetapi tidak berpindah ke konsumen. | Uji pertukaran pertama tanpa stok atau pendapatan dari penjualan sebelumnya. Perolehan awal masih OQ-037. |
| Profesi terwakili tetapi spesialisasi sepi | Misalnya, Builder tersedia hanya untuk bengkel. Miner tetap kekurangan struktur. | Uji cakupan spesialisasi pada sasaran OQ-019 dan cari pemasok lintas server (OQ-001). Penyeimbang profesi OQ-016 tidak menjamin pasokan tiap cabang. |
| Pasar global, store, lelang atau penjualan kembali | Transaksi atau pembelian barang jadi dapat disalahartikan sebagai kerja sama. | Telusuri pembuat dan pemakaian akhir. Jangan mengandalkan transaksi web (OQ-021, OQ-022). |
| Hadiah, pasokan sistem, pencurian, kompetisi atau gambling | Bahan atau EXP pengganti dapat melewati pemasok. | Uji progresi tanpa hasil pemain lain. Pertahankan keuntungan materi dengan risiko setimpal dan perlindungan nonpeserta sesuai OQ-026. Hadiah saja tidak memenuhi OQ-029. |
| Pindah profesi atau spesialisasi dengan stok sendiri | Jeda memperlambat produksi mandiri tetapi tidak mengubah asal barang. | Uji pemakaian stok sendiri setelah pindah dan setelah dijual kembali (OQ-002, RSK-020). |
| Pindah berulang untuk bonus atau berpindah server | Insentif bisa lebih menarik daripada memasok kebutuhan teman. | Pastikan pindah tidak memperbarui hak pemain baru. Bandingkan dengan pemain menetap, termasuk bonus server PO (OQ-012, OQ-016, RSK-017). |
| Akun ganda atau perdagangan melingkar | Satu orang bisa mengendalikan pemasok dan konsumen. | Uji rantai pengembalian barang dan nilai. Akun berbeda belum membuktikan pemain independen (RSK-015, OQ-030). |
| Housing ditunda atau pencurian tidak diaktifkan | Ketergantungan pada housing akan memutus kegunaan Builder. | Uji pemakaian dan penggantian struktur oleh Miner dan Blacksmith tanpa keduanya. Jalur Builder ke Miner telah diputuskan PO. |
| Semua profesi maksimal dan tidak ada pemain baru | Permintaan barang tahan lama bisa berhenti bila penggantian hanya mengikuti kenaikan level. | Ulangi pekerjaan sampai barang aus dan telusuri penggantinya hingga ke pemasok bahan (OQ-028, RSK-019). |
| Pembeli beralih ke praktik, bengkel atau galeri | Volume masukan biasa dapat turun meski persentase laku tinggi. | Bandingkan volume dan kas per profesi, stok alat, kesediaan praktik dan pertumbuhan uang saat bengkel maksimal (CR-005). |

## Produk spesialti

**Keputusan PO 2026-12-21.** Selain hasil untuk dua konsumen pada graf, setiap profesi membuat produk spesialti yang bisa dibeli dan dipakai pemain dari profesi mana pun. Contoh dari PO: Alchemy membuat potion yang bisa diminum semua profesi dengan efek bonus tertentu. Produk spesialti menambah ketergantungan dari setiap profesi ke seluruh pemain, bukan hanya ke dua konsumennya.

Syarat konsep agar sesuai pilar "Setiap profesi dibutuhkan" dan Design Philosophy §5:

- Kelima profesi punya produk spesialti dengan nilai yang setara; tidak ada spesialti yang menjadi wajib sehingga satu profesi lebih penting dari yang lain.
- Produk spesialti keluar dari peredaran saat dipakai atau setelah efeknya berakhir (sink), sehingga permintaannya berulang.
- Efek bonus adalah pengganda faucet: besaran, durasi, dan aturan penumpukan efek ditentukan di Phase 7 dengan simulasi (RULEBOOK §5.7, RSK-022).
- Masukan produk spesialti belum ditetapkan. Bila cukup dibuat dari pekerjaan dasar, penjualannya melewati pemasok pada graf (OQ-036).
- Jenis produk spesialti tiap profesi selain contoh Alchemy belum ditetapkan (OQ-036). Item spesifik ditulis di GDD (Phase 2).

## OPEN QUESTION

Pertanyaan berikut merujuk ke [register](../00-project/OS-OQ-001_Open-Questions-Register.md). 

```text
OPEN QUESTION: OQ-030 — Kapan pertukaran lintas akun dapat dianggap sebagai kontribusi pemain independen?
Context : Akun berbeda tidak menjamin orang berbeda. Jual beli kembali lewat pasar global dapat menyamarkan asal barang.
Blocking: Tidak untuk Gate 1. Tinjau sebelum Gate 6 sesuai register.
Options : Uji asal dan pemakaian barang di luar rantai akun yang saling mengembalikan nilai; atau batasi klaim pada interaksi antar-akun dan ajukan risiko sisanya kepada PO.
Impact  : Progres mandiri dan pengambilan bonus lewat akun ganda bisa tampak seperti kerja sama yang sehat.

OPEN QUESTION: OQ-034 — Apakah seluruh spesialisasi masuk MVP atau sebagian ditunda ke Post-MVP?
Context : Setiap cabang menambah aturan dan skenario uji. Menunda cabang dapat menghilangkan jalur wajib pada graf.
Blocking: Tidak untuk Phase 1. Keputusan lingkup oleh PO di Phase 4.
Options : Sertakan seluruh spesialisasi atau tunda sebagian dengan tetap melayani semua kebutuhan melalui profesi induk dan ulangi uji graf.
Impact  : Cakupan penuh menambah beban MVP (RSK-001). Pemangkasan tanpa uji ulang dapat memutus sirkulasi.

OPEN QUESTION: OQ-036 — Produk spesialti apa yang dibuat masing-masing profesi (selain potion Alchemy), jenis efek apa yang diberikannya, dan apakah pembuatannya wajib memakai masukan profesi lain?
Context : Keputusan PO 2026-12-21 tentang produk spesialti untuk semua pemain.
Blocking: Tidak untuk Phase 1. Wajib dijawab di GDD sebelum Gate 1 ditutup.
Options : Codex mengusulkan satu kategori spesialti per profesi untuk dipilih PO; atau PO menuliskan sendiri.
Impact  : Spesialti yang tidak setara membuat satu profesi lebih dibutuhkan dari yang lain.

OPEN QUESTION: OQ-037 — Dari mana mata uang pertama masuk ke ekonomi, dan bagaimana pemain baru membayar pembelian pertamanya?
Context : Penjual menerima mata uang dari pembeli. Belum ada sumber mata uang yang ditetapkan, sehingga pada pasar kosong tidak ada yang mampu membeli.
Blocking: Tidak untuk Phase 1. Ya untuk penutupan Gate 1 (Source & Sink Inventory, Phase 2).
Options : Modal awal; imbalan quest; sistem membeli hasil dasar secara terbatas; atau barter untuk pertukaran pertama. Besaran di Phase 7.
Impact  : Tanpa sumber, pasar tidak bergerak. Sumber yang terlalu longgar menjadi faucet yang dieksploitasi (RSK-002).
```

## Change Log

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.4 | 2026-12-29 | Produk tambahan Builder, pemakaian koleksi dan batas uji hapus profesi (CR-005). Graf wajib tetap. |
| 1.3 | 2026-12-24 | Mutu minimal alat untuk pekerjaan lanjutan dan syarat barang gabungan (CR-004). Graf tidak berubah. |
| 1.2 | 2026-12-23 | Pekerjaan lanjutan bertingkat menurut keahlian (CR-003). Graf tidak berubah. |
| 1.1 | 2026-12-22 | Perbaikan mandiri oleh pemilik hingga batas tertentu (CR-001). Graf tidak berubah. |
