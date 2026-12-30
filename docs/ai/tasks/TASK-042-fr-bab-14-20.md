# TASK-042: FR untuk Bab 14–20 (pasar, jual beli langsung, pernikahan, rumah, quest, achievement, event)

- Dibuat oleh: Claude
- Tanggal: 2026-12-30
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Done

## Instruksi PO (2026-12-30 20:26)
"Gambarnya nanti dulu, kita lanjutkan yang lain, jangan bahas gambar hingga saya mention". Claude menafsirkannya sebagai melanjutkan langkah berikutnya di HANDOFF, yaitu penurunan FR per modul.

## Fase dan batas
Fase aktif: Phase 3. Jangan menambah fitur di luar GDD, menetapkan angka ekonomi atau ambang NFR, menentukan lingkup MVP, menyebut solusi teknis, atau menulis kode.

## Tujuan
Setiap aturan aktif di Bab 14–20 memiliki sedikitnya satu FR yang dapat diuji, atau dicatat tidak dapat diturunkan beserta alasannya. SRS dan RTM naik ke 0.8.

## Dokumen input
- Playbook `docs/00-project/OS-PLAYBOOK-001_v2.3.md` Phase 3 (baris 572–681)
- `docs/02-gdd/14-marketplace.md` s.d. `20-event.md`, dan aturan bab lain yang dirujuk langsung
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md` dan `OS-RTM-001_Requirement-Traceability-Matrix.md`
- `docs/ai/tasks/TASK-041-fr-bab-06-12.md` bagian Tinjauan Claude
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md` baris OQ-074 s.d. OQ-087

## Batasan
- Baca teks lengkap aturan di bab, bukan ringkasan Rule Index.
- Kelompokkan aturan menurut perilaku sistem. Satu FR boleh menguji beberapa aturan. Jangan membuat satu FR per aturan secara mekanis dan jangan menyalin narasi GDD.
- Setiap aturan pada baris Sumber harus benar-benar diuji oleh kriteria FR itu. Bila FR lama sudah menguji suatu aspek, rujuk FR itu dan tulis hanya aspek yang belum tercakup.
- Buat blok kriteria pendek, satu perilaku yang diamati per blok, mencakup keberhasilan, penolakan tanpa efek, dan permintaan serentak atau kirim ulang bila nilai berubah.
- Aturan yang memuat USULAN tetap diturunkan dan ditandai. Aturan yang bergantung pada OQ terbuka ditandai dengan ID OQ-nya.
- Lanjutkan nomor dari FR-077. Teks FR-001 s.d. FR-076, §5 dan §6 tidak diubah. Bila ada yang keliru atau bertentangan, catat di Hasil.
- Aturan yang kurang lengkap ditulis sebagai OPEN QUESTION di Hasil, bukan diisi sendiri. Pada setiap pertanyaan, bedakan yang menghalangi G2 dari yang baru diperlukan di Phase 7. Penanggung `BIAYA_TRANSFER` menunggu OQ-079. Saran di register belum menjadi keputusan PO.
- Jangan mengubah GDD, Rule Index, Loop, CR atau register. Jangan menjalankan Git atau simulasi. Jangan menyentuh `drafts/` dan brief TASK-007 s.d. TASK-020. Jangan membagi tugas ini lagi.
- Simpan setelah setiap bab selesai, supaya hasilnya tetap ada bila batas pemakaian habis.

## Output yang diharapkan
- SRS 0.8 dengan FR baru di §4, dan RTM 0.8 dengan tautan serta hitungan cakupan yang dihitung dari berkas.
- Bagian Hasil: jumlah FR dan blok per bab, aturan yang tidak diturunkan beserta alasannya, konflik, dan OPEN QUESTION.

## Kriteria selesai
- [x] Semua ID aktif Bab 14–20 tertaut ke FR atau tercatat beserta alasannya.
- [x] Relasi sumber dan FR cocok dua arah, 543 ID lengkap dan unik, FR-001 s.d. FR-076 tetap identik.
- [x] Tidak ada FR yang saling bertentangan atau duplikat dengan FR lain.
- [x] HANDOFF diperbarui.

---

## Hasil

Codex menyelesaikan TASK-042 pada 2026-12-30. Claude menyusun brief. Tinjauan Claude atas hasil ini masih menunggu sesi terpisah. SRS dan RTM 0.8 berstatus Working Draft.

### Cakupan

Setiap FR baru dihitung sekali pada bab utama. Kolom terakhir menghitung ID bab tersebut yang belum memiliki tautan pada 0.7.

| Bab | Aturan aktif tertaut | Rentang FR baru | FR baru | Blok GIVEN–WHEN–THEN baru | ID baru tertaut |
|---|---:|---|---:|---:|---:|
| 14 Pasar | 40/40 | FR-077–087 | 11 | 57 | 19 |
| 15 Jual beli langsung | 19/19 | FR-088–090 | 3 | 12 | 10 |
| 16 Pernikahan | 17/17 | FR-091–094 | 4 | 15 | 16 |
| 17 Rumah | 19/19 | FR-095–101 | 7 | 26 | 14 |
| 18 Quest | 25/25 | FR-102–107 | 6 | 22 | 5 |
| 19 Achievement | 12/12 | FR-108–109 | 2 | 9 | 11 |
| 20 Event | 17/17 | FR-110–114 | 5 | 23 | 10 |
| Total | 149/149 | FR-077–114 | 38 | 164 | 85 |

Tidak ada aturan aktif Bab 14–20 yang seluruhnya gagal diturunkan. Sebanyak 64 ID sudah memiliki tautan pada 0.7. GAME-820, GAME-843 dan GAME-845 dari bab lain juga mendapat tautan pertama. Status Awal menunjukkan sedikitnya satu aspek memiliki kriteria. Rincian yang belum dapat diuji dicatat di bawah.

Berkas berubah hanya [OS-SRS-001](../../03-requirements/OS-SRS-001_Software-Requirements-Specification.md), [OS-RTM-001](../../03-requirements/OS-RTM-001_Requirement-Traceability-Matrix.md), brief ini dan [HANDOFF](../HANDOFF.md).

### Bukti pemeriksaan dan konflik

- Pembacaan ulang berkas menghasilkan 114 FR berurutan dan 570 blok lengkap tanpa blok identik. Label USULAN pada baris sumber setiap FR baru cocok dengan teks aturan bab.
- Himpunan ID di 25 bab, Rule Index dan RTM identik, masing-masing 543 ID unik. Seluruh 743 pasangan GAME dan FR cocok dua arah tanpa duplikasi. Dari 532 ID yang dapat ditelaah, 470 berstatus Awal dan 62 Belum. Dua DEPRECATED dan sembilan draf Post-MVP tetap terpisah.
- Perbandingan dengan teks awal sesi menunjukkan FR-001–076, SRS §5 hingga akhir dan bagian web admin RTM identik. Pemeriksaan ini menilai dokumen. Belum ada pengujian perangkat lunak atau tinjauan independen.
- Tidak ditemukan FR yang saling meniadakan atau mengulang seluruh perilaku FR lain. FR-077–083 merujuk FR-018–021 untuk harga, tarif dan pelunasan. FR-083 menguji penarikan yang bersaing dengan jasa, sedangkan FR-038 dan FR-096 menguji pemakaian bahan dan energi pekerja. FR-088 membiarkan pembagian `BIAYA_TRANSFER` terbuka sesuai OQ-079.
- GAME-648 dan GAME-655 melindungi sasaran percobaan sah termasuk saat penyerang kalah. FR-101 membedakan sasaran dari pihak yang kehilangan cadangan di FR-100. GAME-705 menentukan profesi penerima saat target tercapai sesuai FR-068, meski klaim baru terjadi kemudian. FR-113–114 mempertahankan ketentuan FR-039 dan FR-076 bahwa alat tidak sah hanya menggugurkan bonus alat bila bahan sah.
- Asumsi uji mengikuti §4. Prioritas Must masih usulan. Gunakan kasus yang masing-masing sah bila dijalankan sendiri untuk menguji persaingan. FR-085 memakai satu jenis barang per perhitungan dan FR-086 memakai hadiah uang untuk memeriksa batas pengelola. FR-103 memisahkan pasokan seluruhnya dari mitra dan seluruhnya buatan sendiri. FR-107 memakai profesi yang tidak berubah sebelum klaim. Kasus tersebut tidak menetapkan kebijakan untuk variasi yang belum jelas.
- Tidak ada keputusan G2, lingkup rilis, parameter final atau perubahan register. Tidak ada operasi Git, simulasi atau kode fitur.

### OPEN QUESTION

Pertanyaan ini belum diberi ID. OQ-078 dan OQ-079 tetap berlaku untuk FR-090 dan FR-088. Bukti ujian, EXP sesudah Legendary dan pengukuran peran quest tetap mengikuti OQ-085–087. Rincian berikut perlu ditinjau Claude sebelum diteruskan kepada PO.

#### Sebelum G2

```text
OPEN QUESTION: Bolehkah pemain membeli paket biasa miliknya sendiri?
Context : GAME-522–524, GAME-546, GAME-559, FR-075, FR-078. Larangan eksplisit tersedia untuk praktik, lelang dan pemenuhan permintaan sendiri.
Blocking: Ya, sebelum G2.
Options : Tolak pembelian sendiri atau tentukan dampaknya pada biaya dan sampel harga GAME-554.
Impact  : Penjualan sendiri dapat mengubah batas hadiah uang tanpa pergantian pemilik.

OPEN QUESTION: Tawaran lelang mana yang sah pada nilai dan waktu yang sama?
Context : GAME-542–544, FR-080–081. Belum jelas apakah harga awal boleh disamai, bagaimana menangani seri, serta apakah jendela terakhir mencakup titik awalnya.
Blocking: Ya, sebelum G2.
Options : Tetapkan syarat tawaran pertama dan kenaikan berikutnya, urutan saat seri, lalu pilih penambahan durasi dari tenggat lama atau penghitungan ulang dari saat tawaran.
Impact  : Pemenang, dana tertahan dan tenggat dapat berbeda untuk riwayat yang sama.

OPEN QUESTION: Bagaimana menyelesaikan lelang ketika pelunasan pada tenggat gagal?
Context : GAME-049, GAME-530, GAME-542–543, GAME-807 dan GAME-821, FR-081. Pembekuan sebelum transaksi menggagalkan perpindahan. Pembatalan eksplisit karena blokir permanen penjual belum menjawab pembekuan sementara.
Blocking: Ya, sebelum G2 untuk pembekuan. Kasus kapasitas hanya bila batas berlaku.
Options : Batalkan dan lepaskan titipan atau pertahankan titipan sampai syarat penyelesaian terpenuhi.
Impact  : Barang dan dana penawar dapat tertahan tanpa hasil akhir yang bisa diuji.

OPEN QUESTION: Penjualan mana yang masuk ke sampel harga permintaan Onee-sama?
Context : GAME-524, GAME-550, GAME-554, FR-085. Pasar memuat penawaran biasa dan permintaan pemain. Praktik juga menyelesaikan penjualan.
Blocking: Ya, sebelum G2.
Options : Tetapkan jalur yang masuk sampel dan apakah harga yang dihitung adalah harga paket sebelum potongan atau penerimaan bersih.
Impact  : Sampel atau dasar harga yang berbeda dapat mengubah penerimaan hadiah di batas minimum.

OPEN QUESTION: Bagaimana batas hadiah pengelola event berlaku pada hadiah nonuang?
Context : GAME-552, GAME-554–555, GAME-557, GAME-820, FR-086. Batas total memakai satuan uang, tetapi barang dan gelar tidak memiliki nilai pembanding yang ditetapkan.
Blocking: Ya, sebelum G2 untuk jenis hadiah yang boleh dipasang. Besaran batas menunggu Phase 7.
Options : Batasi jenis hadiah pengelola, periksa hanya komponen uang atau tetapkan cara menilai seluruh paket.
Impact  : Permintaan yang sama dapat lolos atau melampaui batas tergantung cara menghitungnya.

OPEN QUESTION: Apakah hadiah ulang tahun mengurangi BATAS_TRANSFER pemberi dan bagaimana menghitung barang bertumpuk?
Context : GAME-566, GAME-576–579, FR-089–090. Batas keluar dihitung per unit dan penerima dibatasi dua barang.
Blocking: Ya, sebelum G2.
Options : Hitung hadiah bersama transfer berbayar atau terpisah, lalu tegaskan apakah dua barang berarti dua unit atau dua tumpukan.
Impact  : Pemberi dengan sisa jatah nol dan penerima satu tumpukan dapat memperoleh hasil berbeda.

OPEN QUESTION: Bagaimana menghitung hari usia pernikahan untuk kenaikan tier?
Context : GAME-615, GAME-381, FR-093. USIA_TIER memakai hari sejak menikah. Pernikahan dapat terjadi sesaat sebelum tengah malam WIB.
Blocking: Ya, sebelum G2 untuk waktu kenaikan. Besaran ambang menunggu Phase 7.
Options : Hitung pergantian hari permainan atau hari penuh sejak persetujuan terakhir.
Impact  : Kedua profil dapat membuka hiasan pada hari berbeda menurut cara hitung.

OPEN QUESTION: Kapan pasokan campuran memenuhi target mingguan?
Context : GAME-207, GAME-697, FR-103. Produksi lintas profesi dapat memakai hasil dasar dan masukan dari beberapa pembuat.
Blocking: Ya, sebelum G2.
Options : Minta sedikitnya satu unit buatan mitra atau semua unit wajib buatan mitra. Tegaskan perlakuan alat yang hanya aus.
Impact  : Pekerjaan yang sama dapat membuka atau menunda hak bahan langka.

OPEN QUESTION: Kapan kelayakan dan isi hadiah pertama tujuh hari ditentukan bila pemain menunda klaim?
Context : GAME-699–702, FR-106–107. Pemain dapat bekerja, berganti profesi lalu mengklaim atau membiarkan hari berganti. GAME-705 secara khusus mengatur quest harian dan mingguan.
Blocking: Ya, sebelum G2.
Options : Gunakan profesi saat pekerjaan pertama atau saat klaim. Tetapkan apakah hari baru memerlukan pekerjaan baru jika kemarin belum mengklaim.
Impact  : Pemain dapat menerima jenis alat berbeda atau mengambil hadiah tanpa bekerja pada hari klaim.
```

#### Penilaian parameter Phase 7

```text
OPEN QUESTION: Apa pembanding harga wajar untuk HARGA_SISTEM?
Context : GAME-539, FR-079. Rumus GAME-554 mengatur hadiah Onee-sama. Belum ada rujukan yang menerapkannya pada harga Toko.
Blocking: Tidak untuk G2. Diperlukan sebelum menilai parameter Phase 7.
Options : Tentukan sampel transaksi barang setara, periode dan statistik pembanding atau gunakan harga pembanding dari simulasi.
Impact  : Belum dapat dibuktikan bahwa harga Toko lebih tinggi dari harga wajar pemain.

OPEN QUESTION: Berapa EXP pernikahan per work dan bagaimana menyesuaikannya dengan sisa jatah?
Context : GAME-614, FR-093. JATAH_EXP_NIKAH membatasi kontribusi tiap orang tetapi belum menyatakan besarnya per pekerjaan.
Blocking: Tidak untuk G2 selama capaian dan batas diuji secara simbolis. Diperlukan saat Phase 7.
Options : Tetapkan kontribusi yang membagi jatah secara tepat atau batasi tambahan terakhir sebesar sisa jatah.
Impact  : Lama mencapai tier dan kontribusi pekerjaan terakhir belum dapat dihitung.
```

Claude meninjau hasil di sesi terpisah. G2 belum dinilai.

## Tinjauan Claude

Ditinjau pada 2026-12-30. Diterima. Hitungan diulang dengan skrip terpisah: 114 FR, 570 blok, 543 ID unik dan 743 pasangan cocok dua arah. FR-001 s.d. FR-076 serta §5 dan sesudahnya identik dengan salinan SRS sebelum tugas dimulai. Tidak ada aturan aktif Bab 14–20 tanpa FR. Claude membaca seluruh FR-077 s.d. FR-114 dan mencocokkannya dengan teks Bab 14–20. Tidak ditemukan pertentangan.

Sebelas pertanyaan dicatat sebagai OQ-088 s.d. OQ-098. Sembilan yang pertama perlu dijawab sebelum G2. Keputusan OQ-078 s.d. OQ-080, OQ-083, OQ-085 dan OQ-086 dibuat PO saat tugas ini berjalan, sehingga FR terkait masih menulis "menunggu". Penyelarasannya menyusul setelah CR-008.
