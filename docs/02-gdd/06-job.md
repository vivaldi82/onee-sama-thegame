# Bab 06 · Job

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Profesi aktif menentukan pekerjaan yang dapat dilakukan pemain dan siapa yang membutuhkan hasilnya. Pemain dapat mempelajari profesi lain tanpa kehilangan progres terdahulu.

## Aturan inti

GAME-201 Pemain memilih satu profesi aktif dari Miner, Blacksmith, Jewelcraft, Alchemy dan Builder (OQ-002).

GAME-202 Kedua sub-profesi pada profesi aktif dapat dipakai tanpa jeda pindah sub-profesi (OQ-031–033).

GAME-203 Pindah profesi menonaktifkan profesi lama dan menyimpan progresnya hingga pemain mengaktifkannya kembali.

GAME-204 Setelah mengaktifkan profesi, pemain dapat pindah lagi ketika `JEDA_PINDAH` telah berlalu.

GAME-205 Sistem menentukan profesi sepi secara otomatis. Hanya pemain baru yang memilih profesi sepi sebagai profesi pertamanya memperoleh hak bonus penyeimbang (OQ-016).

GAME-229 Sebuah profesi dinilai sepi bila, sebelum pilihan itu dihitung, jumlah pemain berbeda yang profesi aktifnya profesi tersebut dan bekerja di dalamnya selama `JENDELA_AKTIF` di semua server berada di bawah `AMBANG_SEPI` (PO 2026-12-23, OQ-045).

GAME-230 Bonus penyeimbang berupa tambahan EXP profesi sebesar `BONUS_AWAL` pada pekerjaan dasar pertama, tanpa tambahan barang atau uang. EXP itu setara EXP dasar menurut GAME-214 (PO 2026-12-23, OQ-045. Bentuk EXP: PO 2026-12-25).

GAME-206 Pekerjaan dasar dapat memulai atau memulihkan pasokan tanpa masukan barang, dengan kategori dan konsumen yang sama seperti pada graf OQ-027.

GAME-207 Produksi lintas profesi memakai seluruh masukan pada baris sub-profesinya di [OS-LOOP-002](../01-product/OS-LOOP-002_Job-Ecosystem-Map.md#masukan-hasil-dan-konsumen), termasuk bila pasokan berasal dari pekerjaan dasar.

GAME-231 Setiap profesi memiliki kelebihan dan kekurangan sendiri. Miner cepat laku dengan harga satuan rendah. Blacksmith berharga jual tinggi dan mendapat bayaran perbaikan, tetapi pembelinya jarang kembali. Jewelcraft beruntung besar per barang dengan jeda kerja lebih panjang. Alchemy sering dibeli dengan untung tipis. Builder bernilai per barang tertinggi dengan kebutuhan bahan terbanyak. Selisih pendapatan per energi kelimanya tidak melebihi `TOLERANSI_PENDAPATAN` pada simulasi Phase 7 (PO 2026-12-23, OQ-052. Batas uji: USULAN).

GAME-208 Pekerjaan lanjutan mensyaratkan setiap unit masukan wajib berasal dari produksi lintas profesi atau pekerjaan lanjutan pemasok yang sesuai dan dibuat oleh pemain selain pelaksana (OQ-029).

GAME-228 Pekerjaan lanjutan yang memakai perlengkapan atau struktur mensyaratkan alat bermutu sekurang-kurangnya `MUTU_ALAT_LANJUTAN`. Pekerjaan dasar dan lintas profesi menerima alat bermutu apa pun (PO 2026-12-24, CR-004).

GAME-223 Command `work` memerlukan profesi aktif dan memberi EXP pemain, EXP profesi aktif dan uang (PO 2026-12-22, OQ-037).

GAME-224 Command `work` tidak menghasilkan barang, berbeda dari pekerjaan dasar GAME-206 (USULAN).

GAME-232 Pekerjaan graf dan `work` yang berhasil sesekali memunculkan cerita pendek menurut `PELUANG_KEJADIAN`, dengan satu pilihan aman dan satu pilihan berisiko (PO 2026-12-23, PO 2026-12-24). Ujian, boss dan Mahakarya tidak memunculkannya (USULAN).

GAME-233 Hasil dan EXP pekerjaan sudah diterima sebelum cerita muncul, dan tidak ada pilihan yang menguranginya. Pilihan aman selalu memberi `BONUS_AMAN`. Pilihan berisiko memberi `BONUS_BERISIKO` yang lebih besar atau tidak memberi apa pun, dan ceritanya memuat petunjuk tentang hasilnya (PO 2026-12-24).

GAME-234 Bonus pekerjaan graf berupa bahan mentah, bahan olahan atau barang habis pakai setara hasil dasar tanpa pembuat pemain. Bonus `work` hanya berupa EXP pemain. Kejadian tidak memberi uang dan tidak memakai energi (USULAN, GAME-139, RSK-002).

GAME-226 Pindah profesi mengeluarkan `BIAYA_PINDAH` dari saldo pemain ke luar ekonomi. Pemilihan profesi pertama gratis (PO 2026-12-22 23:06).

## Aturan tepi

GAME-209 Pemain yang telah memaksimalkan semua profesi tetap hanya dapat bekerja dalam profesi aktif.

GAME-210 Jika satu jalur pemasok kosong, pekerjaan dasar tetap tersedia meski pekerjaan yang memerlukan pasokan itu terhenti.

GAME-211 Untuk Tempa presisi lanjutan, bahan Tambang logam buatan mitra tidak dapat menutupi penggunaan struktur Konstruksi bengkel buatan pelaksana sendiri.

## Kondisi kegagalan

GAME-212 Permintaan pindah sebelum jeda berakhir gagal tanpa mengganti profesi atau memperpanjang jeda.

GAME-227 Jika saldo kurang dari `BIAYA_PINDAH`, pindah profesi gagal tanpa potongan dan pemain tetap memakai profesi semula (USULAN).

GAME-213 Pekerjaan yang kekurangan masukan wajib atau memakai cabang yang salah gagal sebelum menghabiskan bahan.

## Interaksi dengan sistem lain

GAME-214 Aksi dasar memberi EXP, tetapi Bab 12 tidak dapat membuka tahap lanjut hanya dari EXP dasar atau hadiah (OQ-025).

GAME-225 EXP dari `work` tidak dapat membuka tahap lanjut tanpa pemakaian masukan buatan pemain lain (OQ-029).

GAME-215 Pekerjaan lanjutan yang selesai memberi EXP tahap lanjut pada profesi aktif pelaksana tanpa mensyaratkan pihak lain memakai hasilnya (OS-LOOP-001 §Reward Loop).

GAME-216 Pembelian barang jadi di Bab 14 atau 15 tidak menggantikan pemakaian semua masukan dalam pekerjaan lanjutan untuk mencapai endgame.

## Anti-exploit

GAME-217 Klik ganda saat memilih profesi pertama menghasilkan paling banyak satu hak bonus penyeimbang.

GAME-218 Pindah ke profesi sepi, kembali ke profesi pertama atau mengganti server tidak memberi hak susulan, termasuk jika pilihan pertama tidak memperoleh bonus.

GAME-219 Jika beberapa permintaan pindah bersamaan, hanya satu perubahan dapat berhasil sebelum jeda berikutnya.

GAME-235 Setiap kejadian hanya dapat dijawab sekali oleh pelaksana pekerjaannya. Kejadian yang belum dijawab setelah `MASA_KEJADIAN` dianggap memilih aman (USULAN).

GAME-220 Pekerjaan yang bersamaan dengan perpindahan hanya dapat memberi hasil dan EXP untuk profesi yang aktif ketika pekerjaan itu dilakukan.

GAME-221 Stok sendiri tetap gagal memenuhi OQ-029 setelah pindah profesi atau dijual kembali melalui akun perantara. Independensi akun masih OQ-030.

GAME-222 Mengulangi klaim bonus untuk pilihan awal yang sama tidak menambah imbalan, sekalipun status sepi berubah.

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Hasil kerja | Pekerjaan pada jalur OS-LOOP-002 | Konsumsi dan keausan di Bab 04–05 |
| EXP | Aksi dasar dan pekerjaan lanjutan | Pindah profesi mempertahankan progres |
| Bonus profesi sepi | Pilihan pertama yang memenuhi syarat | EXP mengikuti Bab 12, tanpa barang atau uang (GAME-230) |

## Balancing assumption

Bandingkan pemain menetap dengan pemain yang pindah setiap kali jeda berakhir, termasuk saat bonus OQ-012 berlaku. Uji profesi ramai dengan satu cabang sepi pada sasaran OQ-019. Jumlah pemain tidak menjamin pasokan (RSK-017, RSK-018, RSK-021).

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `JEDA_PINDAH` | Hari | Arah beberapa hari dari OQ-002, uji stok mandiri RSK-020 di Phase 7 |
| `BIAYA_PINDAH` | Satuan mata uang terkecil per perpindahan | Pendapatan `work` per minggu dan daya serap uang di Phase 7 |
| `AMBANG_SEPI` (usulan) | Pemain aktif per profesi | Bandingkan cakupan pemasok dan waktu tunggu di pasar global |
| `JENDELA_AKTIF` (usulan) | Hari | Pola kembali bekerja menurut Session Model dan pasokan aktual |
| `BONUS_AWAL` (usulan) | EXP profesi per pemain baru yang memenuhi syarat | Simulasi manfaat bagi pemain baru dan risiko RSK-017 di Phase 7 |
| `MUTU_ALAT_LANJUTAN` | Tingkat mutu | Bab 08, peluang dan harga alat yang memenuhi syarat ketika pemain lulus ujian pertama |
| `PELUANG_KEJADIAN` | Persen per pekerjaan | Beberapa cerita per minggu tanpa terasa berulang, sesi Bersambung |
| `BONUS_AMAN` | Unit atau EXP pemain | Porsi kecil dari satu pekerjaan dasar |
| `BONUS_BERISIKO` | Unit atau EXP pemain | Nilai harapan sedikit di atas pilihan aman bila petunjuk dibaca |
| `MASA_KEJADIAN` | Jam | Jarak antarsesi Bersambung |
| `TOLERANSI_PENDAPATAN` | Persen | Simulasi pendapatan per energi di Phase 7 |

## OPEN QUESTION

OPEN QUESTION: Nilai parameter belum ditetapkan. Bentuk dan besaran bonus server tetap OQ-012. OQ-034 menyangkut cakupan MVP.

```text
DIPUTUSKAN PO 2026-12-23: OQ-045 Bagaimana sistem mengenali profesi sepi dan apa bentuk bonusnya?
Context : OQ-016 menetapkan penilaian otomatis untuk pemain baru.
Blocking: Selesai.
Putusan : Saat pilihan pertama diproses, hitung pemain berbeda yang masih aktif dalam profesi itu dan bekerja di sana selama `JENDELA_AKTIF` secara global. Jika jumlah sebelum pilihan di bawah `AMBANG_SEPI`, usulkan tambahan `BONUS_AWAL` pada pekerjaan dasar pertama tanpa melewati OQ-029.
Impact  : Menghitung akun pasif menyamarkan kekurangan pemasok. Bonus yang bisa dipindahkan memicu pengumpulan melalui akun ganda.
```

```text
DIPUTUSKAN PO 2026-12-23: OQ-052 Apa keunggulan dan kekurangan khas setiap profesi?
Context : PO 2026-12-22 menginginkan pemain memilih kelebihan dan menerima kekurangan sebuah profesi, tanpa profesi yang paling diuntungkan atau dirugikan.
Blocking: Selesai.
Putusan : Miner: bahannya cepat laku, harga satuannya rendah. Blacksmith: harga jual tinggi dan ada pendapatan perbaikan, pembeli jarang kembali. Jewelcraft: untung per barang besar, jeda kerja lebih panjang. Alchemy: pembeli sering kembali, untung per barang tipis. Builder: nilai per barang paling tinggi, bahan yang dibutuhkan paling banyak. Pendapatan per energi kelima profesi diuji setara di Phase 7.
Impact  : Perbedaan tanpa uji pendapatan membuat satu profesi selalu dipilih. Perbedaan yang terlalu kecil membuat pilihan profesi tidak berarti.
```
