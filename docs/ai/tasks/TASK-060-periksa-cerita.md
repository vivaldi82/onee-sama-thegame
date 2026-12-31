# TASK-060: Memeriksa 45 cerita dan aturan kemunculannya

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Done

## Fase dan batas
Fase aktif: Phase 5. Cerita ini eksplorasi Phase 10. Jangan menetapkan peluang, besar bonus atau angka ekonomi. Jangan menulis kode produk.

## Tujuan
Temukan cerita atau kalimat peluang yang menjanjikan hasil berbeda dari aturan permainan, atau yang dapat membuat pemain salah memilih. Claude menulisnya, sehingga pemeriksaan dilakukan model lain (RULEBOOK §8).

## Dokumen input (baca, jangan diringkas ulang)
Jalankan setelah TASK-057 sampai TASK-059. Bekerja dari cabang `claude/phase10-cerita`, lalu kirim hasil ke cabang `claude/task-060-periksa-cerita`.
- `docs/09-ux/OS-UX-006_Story-Catalogue.md`, seluruhnya
- `docs/09-ux/OS-UX-003_Message-and-Error-Copy-Catalogue.md` §1 dan §5
- `docs/02-gdd/06-job.md`: GAME-232 sampai GAME-238
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md`: FR-007, FR-046, FR-051 dan FR-150
- `docs/01-product/OS-MVP-002_Out-of-Scope-Register.md`
- `docs/15-change-requests/CR-018-peluang-dan-urutan-cerita.md` dan `drafts/simulasi-ekonomi/cerita-10/`

Catatan pelaksanaan: folder ini salinan cabang tanpa metadata Git. Jangan menjalankan Git dan jangan mengubah HANDOFF. Claude yang membuat cabang hasil. Untuk nomor 7, jangan mengubah `builder-inti/` atau `cerita-10/uji.mjs` dan `hasil.json`. Simpan skrip dan hasil ringkas baru di `drafts/simulasi-ekonomi/cerita-10/`. Selain data nomor 7, laporkan juga manfaat bersih kit bagi pembeli pada 20% dan 10%, bila model menyediakannya. Dahulukan nomor 1 sampai 6, lalu nomor 7, dan tulis Hasil bertahap.

## Batasan
- Jangan mengubah OS-UX-006, register atau HANDOFF. Tulis usulan dan teks entri HANDOFF di Hasil.
- Jangan menulis ulang cerita karena selera. Usulkan kalimat pengganti hanya untuk temuan.
- Hal yang tidak ada di dokumen ditulis sebagai OPEN QUESTION.
- Jangan melakukan push ke `main`.

## Output yang diharapkan
Bagian Hasil pada berkas ini, berisi:
1. Tabel temuan: kunci cerita, kutipan, aturan pembanding, tingkat (memblokir atau kecil) dan kalimat pengganti.
2. Tabel 45 baris: kunci, bonus menurut aturan, barang atau pengalaman yang dijanjikan teks, sesuai atau tidak.
3. Pemeriksaan lima tingkat peluang: tidak ada celah atau tumpang tindih, urutannya jelas, dan kalimat kit benar untuk setiap pasangan tingkat tanpa kit dan dengan kit.
4. Pemeriksaan pesan di §3 untuk jawaban aman, berhasil, gagal, dengan kit, habis waktu dan bonus yang ditahan.
5. Daftar cerita yang terlalu mirip satu sama lain.
6. Pemeriksaan CR-018: keadaan yang belum diuji keenam kriterianya, dan benturan dengan GAME-232 sampai GAME-238, FR-007, FR-046, FR-150 atau FR-153.
7. Uji ulang `cerita-10` dengan skenario awal, matang, `praktik25` dan `panjang` dari `builder-inti/beku.json`, pada peluang 20% dan 10%. Laporkan pasar sehat, bagian produksi Builder yang laku dan kit terjual. Jangan mengusulkan angka ekonomi baru.

## Kriteria selesai
- [x] Semua 45 kunci muncul di tabel nomor 2
- [x] Setiap temuan menyebut kunci dan ID aturan
- [x] Hasil uji nomor 7 dapat diulang dengan satu perintah
- [x] Teks entri HANDOFF ditulis di Hasil

---

## Hasil (diisi pelaksana)
Codex memeriksa OS-UX-006 0.4 terhadap GAME-232–238, FR-007, FR-045, FR-046, FR-051, FR-150, FR-153, OS-MVP-002 dan CR-018. Tiga hal perlu diperjelas sebelum teks dipakai pemain. Tingkat tengah menyatakan peluang sama persis, pesan kit belum membedakan semua akibatnya, dan kalimat penerimaan bonus bisa muncul saat bonus masih ditahan.

**Batas pemeriksaan.** Salinan ini hanya memuat OS-UX-003 0.2 §1 dan §5 sebagai pembanding. OS-UX-006 §3 menunjuk 0.3 di cabang lain. Temuan pesan berlaku untuk §3 yang tersedia dan perlu dicocokkan dengan 0.3. Log 21:32 mencatat penerapan T10 TASK-058 dan mengarahkan TASK-060. Saya mengikuti arahan itu dan instruksi sesi ini. TASK-058 di salinan ini masih Open, sedangkan TASK-057 dan TASK-059 tidak tersedia. Urutan penyelesaian ketiganya tidak dapat saya pastikan.

### 1. Temuan dan usulan teks

Memblokir berarti pemain bisa salah memilih atau mengira bonus sudah dibayar. Kecil berarti konteks atau baris hasil masih dapat menjelaskan artinya. Semua usulan di bawah hanya untuk ditinjau.

| ID dan kunci | Kutipan | Aturan dan masalah | Tingkat | Usulan pengganti |
|---|---|---|---|---|
| T1 · `cerita.pilihan`, `cerita.kit`, tingkat 3 | “sama seringnya berhasil dan gagal” | GAME-233, GAME-236. Pada 40% atau 60% kedua hasil tidak sama sering. Kalimat “pilihan ini sama seringnya berhasil dan gagal” juga sukar dibaca. | Memblokir | “peluang berhasil dan gagalnya hampir seimbang”. Pakai “Peluangmu hampir seimbang. Aku pun tidak berani menebak.” untuk ucapan. Lihat §3 untuk susunan kalimat. |
| T2 · `cerita.kit` | “sedikit lebih baik” | GAME-236, FR-007. Selisih di tingkat yang sama belum tentu kecil. Saat naik dari tingkat 1 ke 2, “lebih sering gagal” bisa terdengar seperti penurunan. | Memblokir | “Dengan kit, peluang berhasil naik. {petunjuk_kit}” Jika tingkat tetap, gunakan “Dengan kit, peluang berhasil naik meski masih di tingkat yang sama. {petunjuk_kit}” |
| T3 · `cerita.pilihan`, `cerita.kit`, `cerita.kit_builder` | “bonus kecil”, “Pakai kit”, “juga mendapat {bahan}” | GAME-233–236, FR-007, FR-046. Jenis bonus belum terlihat saat memilih. Tombol dapat terbaca sebagai pemakaian terpisah dari risiko. Untuk Builder, §3 belum memuat pemilihan bahan sebelum undian. | Memblokir | “{pilihan_aman} memberi sedikit {jenis_bonus}. Jika {pilihan_berisiko} berhasil, kamu mendapat lebih banyak {jenis_bonus}. {petunjuk} Jika gagal, kamu tidak mendapat bonus.” Tombol “Berisiko dengan kit”. Khusus Builder, “Pilih bahan terikat yang kamu terima jika berhasil.” Tampilkan “Pemotongan kristal” dan “Peracikan pengikat” sebelum memakai kit. Pertahankan peringatan biaya dan larangan jual. |
| T4 · `cerita.gagal`, `cerita.sukses_kit` | “Hasil kerjamu tetap utuh”, “Kitnya sudah habis” | GAME-236, FR-007. Saat gagal tak ada konfirmasi konsumsi. Saat sukses pemain yang membawa beberapa kit bisa mengira semuanya habis. | Kecil | Tambahkan hanya secara pribadi jika kit dipakai. Gagal “Satu kit terpakai.” Sukses “Satu kit terpakai. Kamu juga menerima {bahan} yang terikat padamu.” |
| T5 · `cerita.habis_waktu`, `cerita.ditahan` | “Kamu menerima {bonus}.” | GAME-235, FR-007, FR-046. §3 tidak mengecualikan akun yang masih dibatasi. `cerita.ditahan` ada di OS-UX-003 0.2. Pengumuman pembatasan di channel juga membuka keadaan akun. | Memblokir | Di channel “Waktu memilih sudah habis. {hasil_aman}” Jika bonus ditahan, kirim pribadi “Bonus amanmu belum diberikan. Kamu akan menerimanya setelah semua pembatasan akun berakhir.” Nyatakan penerimaan hanya setelah pemberian. |
| T6 · `cerita.graf.konstruksi_tambang.1` | “kristal yang masih tergeletak” dan “Kamu menariknya keluar” | GAME-234, FR-046, FR-051. Kristal mentah dan potong berbeda. Memungut beberapa benda tampak lebih menguntungkan daripada meraih satu. | Kecil | “Sisa kristal potong tercecer di lantai.” Saat sukses “Di balik batu itu, jarimu meraba tumpukan kristal potong. Kamu mengangkatnya ke cahaya lampu.” |
| T7 · `cerita.graf.konstruksi_tambang.2`, `cerita.graf.konstruksi_bengkel.2`, `cerita.graf.pemotongan_kristal.2` | “Kristal di rangka kayunya”, “gemerincing kristal”, “serpihan kristal” | GAME-234, FR-046, FR-051. Tidak ada penanda bahan olahan di ketiga cerita. | Kecil | “Kristal potong di rangka kayunya masih utuh.” / “Kamu mendengar gemerincing kristal potong di dalamnya.” / “Di sepanjang lipatan, kristal potong berkelip seperti kunang-kunang yang tersangkut jaring.” |
| T8 · `cerita.graf.pemurnian_mineral.2`, `cerita.graf.peracikan_ekstraktan.1` | “mineral paling bersih”, “encer”, “lebih pekat” | GAME-233–234, FR-046. Perbandingan dapat menyiratkan kenaikan mutu. Hanya jumlah yang naik. | Kecil | “Mineral murni menutupi dasar saringan.” / Aman “Ekstraktan menetes dari kain. Ujung jarimu masih kesemutan.” / Sukses “Aroma hutan memenuhi ruangan saat kamu menuang ekstraktan dari panci.” |
| T9 · `cerita.graf.tempa_industri.2`, `cerita.graf.peracikan_ekstraktan.2` | “poros itu lepas ke pelukanmu”, “cairan yang lolos masih bisa dipakai” | GAME-234, FR-046, FR-051. Hasil pertama bisa dibaca sebagai poros utuh, yang kedua belum menyebut jenis cairan pada jalur aman. | Kecil | “Di balik karat poros itu, kamu menemukan logam yang masih bagus.” / “Endapannya tertinggal. Ekstraktan yang menetes ke wadah masih bisa dipakai.” |
| T10 · `cerita.graf.tambang_logam.1` | “sebanyak yang sanggup kamu genggam” | GAME-233, FR-046, OS-MVP-002. Jumlah bonus mengikuti hasil undian, tanpa uji kapasitas pada rilis pertama. | Kecil | “Kamu menadah logam yang rontok dari dinding.” |
| T11 · `cerita.work.*`, `cerita.graf.*`, §7 | “Cerita pertama pada urutan baru tidak sama dengan cerita terakhir.” | GAME-232, CR-018. Pengecualian ketika hanya tersisa satu cerita belum disebut. | Kecil | “Jika kelompok masih berisi lebih dari satu cerita, cerita pertama setelah pengacakan berbeda dari cerita terakhir yang muncul.” |

### 2. Pemeriksaan setiap cerita

Saya membaca pembuka, kedua pilihan serta hasil aman, sukses dan gagal sebagai satu rangkaian. Pemeriksaan pola Markdown menemukan 45 kunci unik dengan 135 hasil. Panjang maksimum pembuka 337 karakter, aman 191, sukses 218 dan gagal 198, di bawah batas 450 dan 300 karakter untuk naskah sebelum penyisipan pesan.

Dalam tabel, E berarti EXP pemain. Bahan setelah tanda + hanya diberikan jika risiko berhasil setelah satu kit terpakai. Bahan itu terikat, bertahap dasar, tanpa pembuat pemain dan mengikuti profesi asal (GAME-236–237). Pilihan biasa yang berhasil di `work` hanya memberi E. Bonus graf selalu bertahap dasar tanpa pembuat pemain, tanpa kit atau EXP (GAME-234, FR-046, FR-051). Pada kedua jenis cerita, aman memberi bonus kecil, sukses berisiko memberi lebih banyak dan gagal tidak memberi bonus. Tidak ada kegagalan yang secara eksplisit menjanjikan hadiah atau memotong hasil asal. “Tidak jelas” menandai kemungkinan salah baca, bukan bukti bahwa sistem membayar barang lain.

| Kunci | Bonus menurut aturan | Janji naskah aman dan sukses | Sesuai? |
|---|---|---|---|
| `cerita.work.miner.1` | E + Peracikan ekstraktan | Letak tiang dan peta batin mata air | Ya |
| `cerita.work.miner.2` | E + Peracikan ekstraktan | Irama ketukan dan cara membaca rongga | Ya |
| `cerita.work.miner.3` | E + Peracikan ekstraktan | Mengendalikan kereta | Ya |
| `cerita.work.miner.4` | E + Peracikan ekstraktan | Menakar minyak dan mengingat gua | Ya |
| `cerita.work.miner.5` | E + Peracikan ekstraktan | Nama lorong dan catatan penambang | Ya |
| `cerita.work.blacksmith.1` | E + Tambang logam | Perubahan warna bara saat menempa | Ya |
| `cerita.work.blacksmith.2` | E + Tambang logam | Bentuk gagang dan kekuatan ayunan | Ya |
| `cerita.work.blacksmith.3` | E + Tambang logam | Penyok dan bunyi lonceng | Ya |
| `cerita.work.blacksmith.4` | E + Tambang logam | Irama pukulan dan teknik pergelangan | Ya |
| `cerita.work.blacksmith.5` | E + Tambang logam | Tanah liat dalam bak pendingin | Ya |
| `cerita.work.jewelcraft.1` | E + Tambang kristal | Retakan dan arah serat batu | Ya |
| `cerita.work.jewelcraft.2` | E + Tambang kristal | Perubahan warna di bawah cahaya sore | Ya |
| `cerita.work.jewelcraft.3` | E + Tambang kristal | Ukiran dan mekanisme kunci | Ya |
| `cerita.work.jewelcraft.4` | E + Tambang kristal | Membedakan kaca dan batu asli | Ya |
| `cerita.work.jewelcraft.5` | E + Tambang kristal | Keterampilan tangan saat memoles dan menarik kain | Ya |
| `cerita.work.alchemy.1` | E + Pemurnian mineral | Warna dan pusaran ramuan | Ya |
| `cerita.work.alchemy.2` | E + Pemurnian mineral | Mengenali reaksi isi botol | Ya |
| `cerita.work.alchemy.3` | E + Pemurnian mineral | Pola cahaya jamur dan bentuk daun | Ya |
| `cerita.work.alchemy.4` | E + Pemurnian mineral | Arah adukan yang terlupa | Ya |
| `cerita.work.alchemy.5` | E + Pemurnian mineral | Hubungan nada dengan panas | Ya |
| `cerita.work.builder.1` | E + pilihan Pemotongan kristal atau Peracikan pengikat | Mengukur dan memasang papan | Ya |
| `cerita.work.builder.2` | E + pilihan Pemotongan kristal atau Peracikan pengikat | Menilai beban dan kekuatan papan | Ya |
| `cerita.work.builder.3` | E + pilihan Pemotongan kristal atau Peracikan pengikat | Denah pintu dan rancangan tangga | Ya |
| `cerita.work.builder.4` | E + pilihan Pemotongan kristal atau Peracikan pengikat | Kemiringan menara dan gerak baling-baling | Ya |
| `cerita.work.builder.5` | E + pilihan Pemotongan kristal atau Peracikan pengikat | Rancangan dan daya dukung dahan | Ya |
| `cerita.graf.tambang_logam.1` | Tambang logam | Butiran dan urat logam | Tidak jelas soal jumlah (T10) |
| `cerita.graf.tambang_logam.2` | Tambang logam | Serpihan dan inti logam | Ya |
| `cerita.graf.tambang_kristal.1` | Tambang kristal | Kristal tepi dan dasar kolam | Ya |
| `cerita.graf.tambang_kristal.2` | Tambang kristal | Kristal lepas karena getaran | Ya |
| `cerita.graf.tempa_presisi.1` | Tambang logam | Serutan dan gumpalan logam | Ya |
| `cerita.graf.tempa_presisi.2` | Tambang logam | Logam sisa cetakan | Ya |
| `cerita.graf.tempa_industri.1` | Tambang logam | Logam dari dasar tungku | Ya |
| `cerita.graf.tempa_industri.2` | Tambang logam | Logam dari pelat atau poros utuh | Tidak jelas saat sukses (T9) |
| `cerita.graf.pemurnian_mineral.1` | Pemurnian mineral | Mineral murni di saringan | Ya |
| `cerita.graf.pemurnian_mineral.2` | Pemurnian mineral | Mineral halus atau paling bersih | Tidak jelas soal mutu (T8) |
| `cerita.graf.pemotongan_kristal.1` | Pemotongan kristal | Sisa potongan dan hasil belahan rata | Ya |
| `cerita.graf.pemotongan_kristal.2` | Pemotongan kristal | Serpihan kristal di kain | Tidak jelas tahapnya (T7) |
| `cerita.graf.peracikan_pengikat.1` | Peracikan pengikat | Pengikat dari endapan | Ya |
| `cerita.graf.peracikan_pengikat.2` | Peracikan pengikat | Pengikat dari pipa | Ya |
| `cerita.graf.peracikan_ekstraktan.1` | Peracikan ekstraktan | Perasan encer atau rebusan pekat | Tidak jelas soal mutu (T8) |
| `cerita.graf.peracikan_ekstraktan.2` | Peracikan ekstraktan | Cairan tersaring atau ekstraktan | Tidak jelas saat aman (T9) |
| `cerita.graf.konstruksi_tambang.1` | Pemotongan kristal | Kristal sisa pemasangan atau benda di celah | Tidak jelas jenis dan jumlahnya (T6) |
| `cerita.graf.konstruksi_tambang.2` | Pemotongan kristal | Kristal pada penanda | Tidak jelas tahapnya (T7) |
| `cerita.graf.konstruksi_bengkel.1` | Pemotongan kristal | Kristal potong di rumput dan bingkai | Ya |
| `cerita.graf.konstruksi_bengkel.2` | Pemotongan kristal | Kristal dari peti | Tidak jelas tahapnya (T7) |

### 3. Lima tingkat peluang

Untuk peluang sukses risiko p dalam persen, interval usulan §2 adalah (0,15), [15,40), [40,60], (60,85) dan [85,100). Batas 15, 40, 60 dan 85 masing-masing masuk tingkat 2, 3, 3 dan 5. Tepat di bawah dan di atas tiap batas, urutannya 1/2, 2/3, 3/4 dan 4/5. Tidak ada celah atau irisan untuk 0 < p < 100. Tulis syarat tingkat 1 sebagai “di atas 0% dan di bawah 15%” agar tabel sendiri mengecualikan 0%. Keduanya, 0% dan 100%, belum punya teks. Jangan membulatkan sebelum memilih tingkat. Peluang kemunculan 10% (GAME-232) tidak menentukan tingkat sukses (GAME-233, GAME-236).

Usulan untuk T1–T2 memakai kalimat utuh agar dapat mengikuti kedua tombol tanpa susunan janggal. Urutan dari 1 ke 5 ialah “Pilihan ini jarang sekali berhasil.”, “Pilihan ini lebih sering gagal.”, “Peluang berhasil dan gagalnya hampir seimbang.”, “Pilihan ini lebih sering berhasil.” dan “Pilihan ini hampir selalu berhasil.” Kata “lebih sering” juga benar di tingkat ekstrem. Batas tabel menentukan pemakaian masing-masing. Ucapan Onee-sama boleh dihapus tanpa menghilangkan petunjuk. Bila ada dua peluang, kaitkan setiap petunjuk dengan opsi yang tepat.

| Tanpa kit ↓ / dengan kit | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| 1 | S1 | N2 | N3 | N4 | N5 |
| 2 | X | S2 | N3 | N4 | N5 |
| 3 | X | X | S3 | N4 | N5 |
| 4 | X | X | X | S4 | N5 |
| 5 | X | X | X | X | S5 |

- N (10 pasangan) berarti naik tingkat. Pakai kalimat naik T2 dan petunjuk kolom tujuan. T1 berlaku juga untuk N3.
- S (5 pasangan) berarti tetap setingkat dengan peluang sesungguhnya meningkat. Pakai kalimat tingkat sama T2 dan petunjuk kolom tujuan. Contoh uji 16% ke 39% sama-sama tingkat 2 tetapi berselisih 23 poin persentase. Ini contoh pembacaan teks, bukan parameter permainan.
- X (10 pasangan) berarti turun dan bertentangan dengan GAME-236. Tolak dalam pemeriksaan parameter. Nilai mentah sama atau turun di diagonal juga tidak sah. Graf hanya memakai petunjuk tanpa kit.

### 4. Pesan §3 dan keadaan akun

| Kunci | Hasil pemeriksaan terhadap GAME-233–238 dan SRS |
|---|---|
| `cerita.pembuka_work`, `cerita.pembuka_graf`, `cerita.pilihan` | Hasil asal sudah diterima. Pertahankan tombol Jawab cerita di channel dan pilihan pribadi. Tampilkan jenis bonus sesuai T3 bahkan tanpa ucapan Onee-sama. OS-UX-003 0.2 menampilkan besaran sebelum jawaban, OS-UX-006 §3 menyembunyikannya. Lihat pertanyaan A. |
| `cerita.aman` | Sesuai untuk jawaban sah. Isi {bonus} dengan jumlah dan jenis bonus aman dari tabel §2 sekali. Tidak ada undian atau kit. |
| `cerita.sukses` | Sesuai jika {bonus} berisi jumlah lebih besar untuk jenis yang sama. Pada `work` tampilkan EXP pemain saja di channel, termasuk bila kit dipakai. Graf tidak memberi uang, EXP atau alat. |
| `cerita.gagal` | Sesuai tanpa kit. Dengan kit tambahkan T4 secara pribadi, tanpa bahan atau bonus. Sepatu, topi dan besi percobaan dalam cerita adalah unsur adegan. Tidak ada teks yang menyuruh mengurangi inventaris itu. |
| `cerita.kit`, `cerita.kit_builder`, `cerita.sukses_kit` | Biaya satu kit meski gagal dan ikatan bahan sudah disebut di §3. Pertahankan kedua opsi biasa meski punya kit. Setelah T3, habiskan satu kit sebelum undian sah, lalu tambahkan T4 hanya kepada pemilik. Gunakan profesi saat kerja meski sudah pindah. Jangan tawarkan kit pada graf. Bahan hanya untuk resep lintas profesi yang sah saat profesinya aktif, termasuk larangan resep tambahan Builder (GAME-237). |
| `cerita.kit`, `cerita.kit_builder` saat ditolak | §3 belum memberi langkah pemulihan (GAME-238, FR-007, OS-UX-003 §1). Jika stok habis setelah tombol tampil, usulkan “Kitmu sudah habis. Pilih aman atau berisiko tanpa kit sebelum waktunya habis.” Jika pilihan Builder kosong, “Pilih bahan dulu. Kitmu belum terpakai.” Tidak ada undian, konsumsi, bonus atau pengulangan kerja. Uji kapasitas hanya jika kelak berlaku (OS-MVP-002). |
| `cerita.habis_waktu` | Sesuai jika bebas pembatasan. Tepat di tenggat efektif tanpa jawaban sah, gunakan aman sekali, tanpa kit. Jangan gabungkan dengan `cerita.aman` kedua. Klik terlambat tidak mengulang hasil. |
| `cerita.ditahan` | Terapkan T5 untuk kedua jenis cerita saat tenggat efektif tiba di bawah pembekuan atau penangguhan. Setelah pembatasan terakhir berakhir, berikan bonus aman asal sekali. Usulan pesan pribadi saat itu “Sekarang kamu menerima {bonus} dari cerita tadi.” |
| `cerita.pilihan` saat tidak berhak | FR-007 dan FR-046 hanya menerima jawaban pelaksana. Usulan pribadi “Hanya pelaksana pekerjaan ini yang bisa menjawab. Kembali ke channel.” Akun yang dibekukan tidak boleh menjawab. Jika bebas sebelum tenggat, pilihan masih tersedia. |

Tidak ada janji fitur tertunda OS-MVP-002. Besi latihan, gambar rumah pohon dan pengetahuan memperbaiki jembatan dalam `cerita.work.blacksmith.1`, `cerita.work.builder.5` dan `cerita.work.builder.2` tidak mengaktifkan latihan, rumah atau jasa perbaikan. Usulan pesan memakai gaya A dan menyebut akibat tanpa mengandalkan komentar tokoh (OS-UX-003 §1).

### 5. Kemiripan adegan

Penilaian editorial atas GAME-232 dan OS-UX-006 §4. Kunci berbeda tetap dapat terasa berulang meski urutan sah. Tidak ada pelanggaran hadiah hanya karena kemiripan.

| Kunci setelah awalan `cerita.` | Kemiripan yang paling terasa |
|---|---|
| `work.miner.1` dan `work.miner.4` | Dalam satu kelompok, pembawa lampu memilih pulang atau menjelajah lorong gelap. Keberhasilan mengungkap ruang tersembunyi, kegagalan mematahkan dugaan. |
| `work.miner.2`, `work.builder.3` dan `graf.tambang_logam.1` | Bunyi dari balik dinding, pemeriksaan dekat dan usaha membuka rahasia. Dua yang terakhir juga memakai embusan dari celah. |
| `work.jewelcraft.1` dan `graf.pemotongan_kristal.1` | Garis pada batu di bawah lampu, belah mengikuti garis, permukaan indah atau hancur menjadi debu. Keduanya dapat ditemui Jewelcraft. |
| `graf.peracikan_pengikat.1` dan `graf.peracikan_ekstraktan.1` | Alchemy mengumpulkan sisa racikan dengan menyaring atau memeras, atau memanaskannya kembali dan berisiko kehilangan sisa. |
| `graf.konstruksi_bengkel.1` dan `graf.konstruksi_tambang.2` | Kristal dari bingkai lama. Ambil yang mudah dijangkau atau coba melepas sisanya sekaligus. |

### 6. CR-018 dan FR-045

Keenam butir CR-018 ada kata demi kata di FR-045. Bab 06 menetapkan peluang kemunculan 10% per pekerjaan yang memenuhi syarat. Pada kelompok tetap berisi lima atau dua cerita, tidak ada pertentangan langsung dengan keputusan PO. Pengacakan ulang dua cerita memaksa pola ABAB atau BABA. Nomor urutan penulisan di §5–6 tidak membagi kelompok pemain. Berikut kasus tambahan untuk pemeriksaan, bukan hasil uji bot.

| Kriteria dan kunci | Yang belum dibuktikan oleh enam butir | Pembanding dan hasil yang perlu diperiksa |
|---|---|---|
| Pemicu semua `cerita.*` | Uji tepat di kedua sisi batas 10% dengan undian terkendali. Sisipkan aksi gagal, ditolak, dikecualikan atau berhasil tanpa cerita di tengah urutan. | GAME-232, FR-045, FR-007. Hanya kemunculan sah memajukan posisi. Pengiriman ulang tanpa cerita tidak memperoleh kesempatan baru. Uji graf dan `work` terpisah. |
| 1 · `cerita.work.miner.*`, `cerita.graf.tambang_logam.*`, `cerita.graf.tambang_kristal.*` | Selang-seling ketiga kelompok dan dua server pada akun yang sama. Dua aksi sah berbeda memunculkan cerita bersamaan dalam satu kelompok, termasuk di ujung putaran. | GAME-232, FR-007. Posisi per akun, profesi dan kelompok tetap terpisah. Dua kemunculan memakai dua posisi, sekalipun dijawab terbalik. Periksa juga bahwa urutan diacak, sebab daftar tetap dapat lolos uji keunikan. Dua pemain boleh kebetulan mendapat urutan sama. |
| 2 · `cerita.graf.*` | Tarik satu dari dua cerita. Uji pula kelompok kosong lalu terisi lagi. | GAME-232 mengizinkan pengulangan jika hanya ada satu. FR-045 butir tambahan 2 mewajibkan berbeda tanpa pengecualian. Tambahkan “selama kelompok berisi lebih dari satu cerita”. Untuk nol, gunakan pengecualian butir 6 juga pada pemicu umum FR-045. |
| 3 · `cerita.pilihan`, `cerita.habis_waktu`, `cerita.ditahan` | Ulangi aksi asal sesudah jawaban, tenggat, penahanan dan pencairan. Uji dua kiriman awal bersamaan serta penolakan kit. | GAME-233–238, FR-007, FR-046. “Tetap terbuka” hanya selama cerita belum selesai. Sesudahnya jangan buka kembali. Jawaban, klik ganda, percobaan ulang, penolakan dan pencairan tidak menggeser urutan lagi, mengundi ulang atau menggandakan nilai. Penolakan sah untuk dicoba kembali sebelum batas. |
| 4 · `cerita.work.*` | Dua akun menjawab cerita dengan kunci sama, termasuk upaya menjawab milik pihak lain. | GAME-235, FR-007, FR-046. Pisahkan hak jawab, konsumsi, pemberian serta kemajuan. Satu akun dapat memiliki dua cerita aktif dengan satu kit. Hanya satu konsumsi yang berhasil. |
| 5 · `cerita.work.builder.*`, `cerita.graf.*` | Pindah profesi saat cerita terbuka, lalu mulai ulang bot, jawab dan kembali. | GAME-234–237, FR-007, FR-046, FR-051. Kunci, kelompok, profesi asal, jenis bonus dan hak pilih bahan Builder tetap. Uji juga bonus graf yang ditahan. |
| 5 · `cerita.habis_waktu`, `cerita.ditahan` | Maintenance melewati tenggat lama, penghentian fitur bila berlaku, serta tumpang tindih dengan dua urutan berakhir. Uji sanksi yang habis saat jeda. | FR-150, FR-153, GAME-235. Aksi berjalan selesai sekali. Tolak aksi baru yang terdampak. Pertahankan sisa waktu dengan menghitung irisan sekali. Jangan memilih aman atau memajukan urutan saat tenggat lama. Nilai pembatasan pada tenggat efektif karena sanksi tetap berjalan. |
| 6 · `cerita.graf.*`, `cerita.work.*` | Tarik satu-satunya entri tersisa di tengah putaran, tarik cerita yang sedang terbuka, tambah tanpa penarikan, dan ulangi aksi di kelompok kosong. | GAME-232, FR-045, FR-007, FR-046. Lewati entri yang ditarik dari antrean, sertakan tambahan pada pengacakan berikutnya. Saat kosong, pekerjaan tetap dibayar sekali tanpa cerita. Lihat pertanyaan B untuk cerita terbuka. |

FR-046 menyebut “hasil graf selain alat” lalu memberi aturan khusus untuk perlengkapan **atau struktur**. Untuk menghindari dua tafsir pada `cerita.graf.konstruksi_*`, usulan pembatasnya “selain perlengkapan dan struktur” sesuai GAME-234 dan FR-051. Pengujian di atas memakai aturan khusus. Tidak ada perubahan pada peluang sukses, biaya kit atau jenis hadiah akibat CR-018.

### 7. Uji ulang peluang kemunculan cerita

Dari akar salinan, jalankan `node drafts/simulasi-ekonomi/cerita-10/uji-060.mjs`. [Skrip](../../../drafts/simulasi-ekonomi/cerita-10/uji-060.mjs) menulis [ringkasan JSON](../../../drafts/simulasi-ekonomi/cerita-10/hasil-060.json). Dua putaran pada Node.js v24.18.0 memberi hasil sama untuk seluruh metrik utama. Pada 20%, keempat skenario cocok dengan `builder-inti/ringkas.json` untuk pasar sehat, bagian unit Builder yang laku, kit terjual dan manfaat bersih total. Toleransi untuk bagian unit di bawah 10⁻⁹.

Setiap baris memakai konfigurasi K dan kasus dari `builder-inti/beku.json`, tanpa lapak atau batas tempat. Sepuluh benih yang sama × dua ukuran × dua minat menghasilkan 40 pasar per baris, total 320 simulasi per putaran. Dalam setiap pasangan hanya peluang cerita yang berubah. `praktik25` mengubah kesediaan praktik. `panjang` memakai 16 pekan dengan `penuh: true`, tiga kasus lain lima pekan. Jangan membandingkan total penjualan lintas durasi sebagai laju.

| Kasus | Peluang | Sehat | Produksi Builder laku | Kit terjual | Bersih total | Bersih per kit | Pembeli untung / pembeli |
|---|---:|---:|---:|---:|---:|---:|---:|
| awal | 20% | 40/40 | 95,87% | 9.874 | 12.566 | 1,273 | 2.260 / 2.960 |
| awal | 10% | 40/40 | 95,27% | 6.064 | 7.797 | 1,286 | 1.900 / 2.678 |
| matang | 20% | 39/40 | 95,61% | 10.109 | 12.358 | 1,222 | 2.231 / 2.964 |
| matang | 10% | 40/40 | 95,24% | 6.212 | 7.873 | 1,267 | 1.922 / 2.714 |
| praktik25 | 20% | 38/40 | 94,93% | 9.368 | 10.147 | 1,083 | 2.128 / 2.969 |
| praktik25 | 10% | 39/40 | 93,47% | 5.983 | 6.598 | 1,103 | 1.838 / 2.736 |
| panjang | 20% | 24/40 | 98,71% | 30.479 | 48.714 | 1,598 | 2.914 / 3.000 |
| panjang | 10% | 26/40 | 98,67% | 19.142 | 31.272 | 1,634 | 2.716 / 2.997 |

Pasar sehat memenuhi keenam syarat `model.mjs`. Bagian produksi yang laku adalah rata-rata rasio unit terjual terhadap produksi Builder per pasar. Penjualan kit dan manfaat bersih dijumlahkan. Sesuai `barang.mjs` dan `nilai.mjs`, manfaat bersih pembeli dalam uang uji adalah nilai pembelian yang dapat dihemat lewat pemakaian bahan terikat saat pasokan tersedia dan terjangkau, dikurangi seluruh biaya kit (`nyata − bayar`). EXP tidak diberi harga. Bersih per kit membagi jumlah itu dengan seluruh pembelian kit, termasuk yang gagal. Pembeli untung memiliki manfaat bersih positif.

Pada 10%, penjualan kit turun 38,6% di awal, 38,5% di matang, 36,1% di praktik25 dan 37,2% di panjang. Penurunan terbesar pada bagian produksi Builder yang laku terjadi di praktik25, sebesar 1,46 poin persentase. Di setiap baris, pembeli secara gabungan untung di 40/40 pasar. Rata-rata bersih per kit naik sedikit, tetapi proporsi pembeli yang untung turun di keempat skenario. Di praktik25 proporsinya turun dari 71,7% ke 67,2%.

Hasil 40/40 sehat pada skenario utama di CR-018 tidak berlaku umum. Pada 10%, satu pasar praktik25 gagal pada syarat perputaran barang. Pada uji panjang, seluruh kegagalan berasal dari perubahan jumlah uang, 16 pasar pada 20% dan 14 pada 10%. Model TASK-050 menguji frekuensi cerita pada pasar sintetis. Model ini tidak menguji pengacakan kunci, pemahaman kalimat oleh pemain atau perilaku pemain nyata. Tidak ada penetapan angka ekonomi baru.

### OPEN QUESTION

```
OPEN QUESTION A: Apakah pemain melihat jumlah bonus aman dan sukses sebelum menjawab?
Context : OS-UX-003 0.2 §5 memuat jumlah. OS-UX-006 0.4 §3 menyebut penghilangan jumlah sebagai tafsir Claude. OQ-135 menyangkut peluang.
Blocking: Tidak untuk pemeriksaan ini. Cocokkan dengan OS-UX-003 0.3 sebelum menetapkan teks.
Options : Tampilkan jenis dan jumlah, atau jenis dan perbandingan besar bonus saja.
Impact  : Pemain mungkin tidak dapat menilai manfaat kit terhadap biayanya.

OPEN QUESTION B: Apa yang terjadi pada cerita yang sudah muncul ketika kuncinya ditarik dari katalog?
Context : CR-018 dan FR-045 mengatur sisa urutan. GAME-235 mengatur penyelesaian cerita aktif.
Blocking: Tidak untuk simulasi. Perlu kejelasan sebelum menguji perubahan katalog.
Options : Pertahankan naskah aktif sampai selesai, atau tunda penarikan kunci sampai tidak ada cerita aktif terkait.
Impact  : Hilangnya pilihan atau bonus yang sudah menjadi hak pemain dan kemungkinan kemunculan ganda.

OPEN QUESTION C: Jika cerita dapat dimatikan terpisah, bagaimana nasib pemicu dari pekerjaan yang tetap aktif?
Context : FR-153 dan OQ-126 belum memastikan cakupan tombol. FR-150 mengatur penghentian global.
Blocking: Tidak untuk pemeriksaan ini. Bergantung pada OQ-126.
Options : Cerita mengikuti fitur asal, atau memiliki kendali sendiri dengan aturan eksplisit bagi pemicu baru.
Impact  : Posisi urutan dapat terlewati atau cerita baru muncul selama fitur berhenti.
```

### Batas dan tindak lanjut

- Asumsi pemeriksaan teks mengikuti konteks satu adegan. Benda latar tidak otomatis menjadi hadiah. Penilaian kemiripan bersifat editorial. Semua perbaikan masih usulan.
- Berkas berubah hanya brief ini, `docs/ai/HANDOFF.md`, `cerita-10/uji-060.mjs` dan `cerita-10/hasil-060.json`. Katalog, register, model dan keluaran uji lama tetap. Tidak ada perintah Git. Claude menangani cabang hasil.
- Atas instruksi langsung sesi ini, Codex menambahkan entri berikut ke HANDOFF dan menyelaraskan status TASK-060. Pertanyaan A–C tetap di brief untuk peninjauan Claude. Belum ada keputusan PO atau perubahan register.

### Teks entri HANDOFF

```md
### 2026-12-31 21:48 — Codex — Pemeriksaan cerita dan uji CR-018
- Instruksi: brief TASK-060 dari Claude
- Dikerjakan oleh Codex: memeriksa 45 cerita, 25 pasangan tingkat peluang, pesan dan enam kriteria CR-018. Dua putaran simulasi memberi hasil sama. Pada 10%, penjualan kit turun 36,1–38,6% dan 26/40 pasar jangka panjang sehat. Claude menulis katalog dan brief.
- Berkas berubah: `docs/ai/tasks/TASK-060-periksa-cerita.md`, `drafts/simulasi-ekonomi/cerita-10/uji-060.mjs`, `drafts/simulasi-ekonomi/cerita-10/hasil-060.json`, `docs/ai/HANDOFF.md`.
- Keputusan / OQ baru: belum ada keputusan. Pertanyaan A–C di Hasil menyangkut jumlah bonus sebelum memilih, penarikan cerita aktif dan penghentian fitur.
- Berikutnya: Claude meninjau temuan, mencocokkan pesan dengan OS-UX-003 0.3 dan menangani cabang hasil. Salinan yang diperiksa hanya memuat OS-UX-003 0.2.
```

## Tinjauan Claude (2026-12-31)

Diterima. Simulasi nomor 7 dijalankan ulang dan `hasil-060.json` identik. OS-UX-006 tidak berubah. Entri HANDOFF yang ditulis Codex di salinan kerja tidak ikut dikirim. Teksnya ada di atas.

- **T1, T2 dan T5 layak diperbaiki.** Rentang 40% sampai 60% bukan "sama seringnya", dan kenaikan 16% ke 39% dalam tingkat yang sama bukan "sedikit". Bonus yang masih ditahan tidak boleh ditulis "Kamu menerima".
- **T3 benar soal jenis bonus dan pilihan bahan Builder.** Kalimat gantinya lebih panjang dari naskah sekarang, jadi susunannya diserahkan kepada penulis katalog.
- **Penjualan Builder tidak perlu disesuaikan.** Pada peluang 10%, rata-rata produksi Builder yang laku tetap 93,5% sampai 98,7% di keempat skenario, sedangkan penjualan kit turun 36% sampai 39%. Pertanyaan TASK-061 terjawab, sehingga brief itu dibatalkan.
- **Uang pada 16 pekan perlu diperiksa di Phase 7.** Sebanyak 14 dari 40 pasar gagal pada syarat uang. Pada peluang 20% jumlahnya 16, jadi masalahnya bukan berasal dari penurunan peluang.
- Tabel 45 cerita dan daftar kemiripan tidak diperiksa satu per satu.
