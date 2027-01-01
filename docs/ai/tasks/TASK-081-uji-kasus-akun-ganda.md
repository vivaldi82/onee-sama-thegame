# TASK-081: Uji kasus akun ganda dan hitungan pekerjaan di laptop

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop
- Status: Done

## Fase dan batas
Fase aktif: Phase 6, rancangan data. RULEBOOK §3: sebelum Phase 6 selesai, jangan menjalankan migrasi terhadap data yang dipertahankan atau membangun dompet dan inventory. Skrip di sini hanya alat uji di `drafts/`.

## Tujuan
Claude menambahkan data untuk CR-022, CR-023 dan CR-024, lalu mengujinya di mesin cloud. Tugas ini memeriksa apakah pemeriksaan harian tetap ringan di laptop PO dengan memori terbatas, dan mencari urutan kejadian yang membuat kasus, sanksi atau hitungan pekerjaan salah. Anggap uji Claude belum membuktikan apa pun di luar tabel `HASIL.md`.

## Dokumen input
Baca hanya bagian ini. Jangan membaca seluruh GDD, SRS, arsitektur atau log HANDOFF.
- `docs/05-database/OS-DB-002_Concurrency-Transaction-Design.md` §1, §2, serta baris dan penjelasan tentang dugaan, putusan, banding, produksi dan titipan di §3
- `docs/05-database/OS-DB-001_Database-Specification.md` bagian "Data untuk mengenali akun ganda" dan "Kebutuhan data CR-023 dan CR-024"
- FR-161 dan FR-074 di `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md`
- `drafts/uji-data/dugaan.mjs`, `coba-dugaan.mjs`, serta `act`, `credit`, `craft`, `fulfil`, `handIn` dan `CHECKS` di `alat.mjs`
- `drafts/uji-transaksi/lab.mjs`, untuk menjalankan PostgreSQL di Docker tanpa mengubah berkasnya

## Yang diperiksa

**A. Beban di laptop**
1. Jalankan `coba-dugaan.mjs` dengan `BAGIAN=23`, 1.000 akun dan `DETIK=30`. Batasi PostgreSQL pada 300 MB memori (NFR-009). Laporkan lama pemeriksaan, p95 dan waktu terlama aksi pemain dengan dan tanpa pemeriksaan. Batasnya p95 paling lama 1 detik (NFR-001).

**B. Kebenaran bukti**
2. Hitung ulang seluruh isi `evidence` dengan JavaScript sendiri dari baris mentah, tanpa menyalin kueri `SCAN`, untuk sedikitnya 200 akun buatan. Data harus memuat akun pemasok yang sekaligus penerima, penjualan murah, barang tanpa harga pembanding, permintaan pemain (`via` 3) dan jual beli tepat di kedua batas jendela. Nilainya harus sama.

**C. Persaingan, masing-masing sedikitnya 50 kali**
3. Pemeriksaan harian mencatat hasil bersamaan dengan Owner menutup atau memutus kasus yang sama.
4. Dua kasus dengan pemasok yang sama, dan dua kasus yang saling berkebalikan (A memasok B, B memasok A), diputus bersamaan. Tidak boleh ada deadlock yang sampai ke Owner, blokir aktif ganda atau pelanggaran yang hilang.
5. Putusan bersamaan dengan pemasok membeli, menjual, membuka permintaan dan menyerahkan titipan.
6. Banding dikabulkan bersamaan dengan kasus lain yang memblokir akun yang sama. Tentukan keadaan akhir yang benar menurut GAME-822 dan GAME-829. Bila dokumen tidak menjawab, tulis sebagai OPEN QUESTION.
7. Produksi bersamaan dengan permintaan Onee-sama yang dibatalkan, penuh atau lewat tenggat. Satu pekerjaan tidak pernah dihitung dua kali, dan hadiah tidak pernah terbit tanpa jumlah yang cukup.
8. Benda terakhir set bulan ini menjadi penuh lewat pembelian di Toko bersamaan dengan titipan yang memilih benda set lama. Hasilnya harus sama dengan salah satu urutan.

Setelah setiap butir, seluruh `CHECKS` harus kosong.

**D. Membaca saja**
9. Cari paling banyak tiga keadaan yang membuat kasus muncul lagi padahal seharusnya tertutup, atau tidak muncul padahal seharusnya muncul.

## Batasan
- Jangan mengubah isi `drafts/uji-data/`, `drafts/uji-transaksi/`, dokumen di `docs/05-database/`, ADR atau `docs/ai/HANDOFF.md`. Claude memperbarui HANDOFF. Batasan ini menggantikan permintaan entri log dari skrip delegasi.
- Repositori ini publik. Pakai hanya ambang data uji TASK-080 yang sudah ada di `beku.json`. Jangan mengusulkan atau menulis ambang rilis.
- PostgreSQL 16 di Docker dan `pg` yang sudah terpasang untuk TASK-057. Jangan memasang apa pun.
- Jangan mengulang TASK-078, TASK-080 atau uji yang sudah tercatat di `HASIL.md`, kecuali butir 1.
- Waktu dari PostgreSQL dibawa sebagai teks.
- Setiap skrip selesai dalam sekitar satu menit. Butir 1 boleh lebih lama.
- Berhenti bila pemakaian Codex mendekati 95%. Dahulukan butir 1, 3, 4 dan 7. Tulis bagian yang sudah selesai.

## Output yang diharapkan
- `drafts/uji-kasus-ganda/uji.mjs`: satu skrip untuk butir 2 sampai 8
- `drafts/uji-kasus-ganda/hasil.json`: angka hasil, tanpa log panjang
- Bagian Hasil di berkas ini, paling banyak 40 baris

## Kriteria selesai
- [x] Setiap butir memiliki hasil: lulus, gagal beserta urutan kejadiannya, atau belum dikerjakan beserta alasannya
- [x] Setiap kegagalan disertai usulan perubahan terkecil, dan usulan itu diuji pada skenario yang sama
- [x] Kontainer dan volume uji sudah dibersihkan

---

## Hasil (diisi pelaksana)
- Ringkasan: Codex menguji purwarupa Claude di laptop PO. Rancangan belum lulus pada penutupan kasus dan pencatatan pemasok. Usulan di bawah hanya diuji di basis data sementara.
- Bukti: [skrip butir 2–8](../../../drafts/uji-kasus-ganda/uji.mjs) dan [angka](../../../drafts/uji-kasus-ganda/hasil.json). Jalankan `node drafts/uji-kasus-ganda/uji.mjs`. Skrip memeriksa hasil asli termasuk kegagalan yang dapat diulang, lalu menguji usulan secara terpisah.
- 1. Gagal dengan setelan awal PostgreSQL 16.14 di Docker 300 MiB (memori dan memori + swap masing-masing 314.572.800 byte). VACUUM paralel kehabisan ruang di /dev/shm (53100). Tanpa paralelisme pemeliharaan dan dengan maintenance_work_mem 16 MiB, pemeriksaan bersama pemain terputus (oom_kill 1).
- 1. Uji ulang lulus NFR-001 dengan `shared_buffers=32MB`, `max_parallel_maintenance_workers=0` dan memori pemeliharaan bawaan. `coba-dugaan.mjs`, BAGIAN=23, AKUN=1000, DETIK=30, 20 pekerja, 5.600.000 aksi, 112.000 jual beli. Dua putaran, waktu dalam ms.

| Putaran | Pemeriksaan sendiri | Terlama bersama pemain | Aksi tanpa pemeriksaan p95 / maks. | Aksi saat diperiksa p95 / maks. |
|---|---:|---:|---:|---:|
| 1 | 7.994 | 16.153 | 39,4 / 130 | 44,5 / 117 |
| 2 | 7.390 | 15.362 | 40,3 / 128 | 45,0 / 115 |

- 1. Kedua putaran menemukan tiga kasus, tanpa OOM. Pemeriksaan `trade cocok dengan ledger` gagal pada 112.000 transaksi riwayat yang dibuat tanpa ledger, nol pada transaksi pemain selama uji. Sesudah pengukuran kedua, saya melengkapi riwayat dengan ledger debit, kredit, biaya, serta saldo awal dan penutup sintetis. Semua 12 CHECKS kosong.
- 2. Lulus. Hitung ulang JavaScript dari 601 jual beli dan aksi 240 akun cocok untuk seluruh kolom 239 pasangan di 198 kasus. Ada 159 akun pada kedua peran, harga murah, barang tanpa pembanding, via 3, awal jendela termasuk dan akhir tidak.
- 3. Gagal. Bila pemeriksaan menambah pemasok sebelum Owner menutup, `dismiss` menerima 25/25 penutupan tanpa melihat perubahan. Pemeriksaan berikutnya tidak membuka ulang. Teruskan `seen` seperti `prove` dan tolak versi lama (30). Usulan dan `prove` masing-masing menolak 25/25. Bila Owner lebih dulu, masing-masing membuka kasus baru 25/25.
- 4. Gagal untuk pemasok bersama. Dua putusan mencatat kedua akun utama tetapi hanya blokir pertama menyimpan hubungan ke pemasok (50/50). Simpan pasangan putusan dan pemasok meski blokir masih aktif. Tabel uji `proof081` mencatat keduanya dengan satu blokir aktif 50/50. Kasus berbalik lulus 50/50, kedua akun mendapat sanksi atas kedua perannya. Tidak ada deadlock sampai ke Owner.
- 5. Lulus untuk beli, jual, buka permintaan dan serahkan titipan, masing-masing 50 kali. Aksi yang mendahului blokir berhasil 25 kali, sisanya ditolak (20). Tidak tersisa penawaran atau permintaan aktif milik pemasok.
- 6. Hasil bergantung pada urutan, gagal bila banding hanya berlaku per putusan. Banding dahulu lalu putusan kedua menghasilkan satu blokir baru 25/25. Urutan sebaliknya membebaskan akun 25/25 karena putusan kedua melewati pemasok yang masih diblokir. Dengan catatan butir 4, saat mencabut blokir aktifkan putusan lain yang belum dibatalkan. Usulan menyisakan satu blokir dari kasus kedua 50/50.
- 7. Lulus untuk batal, kuota penuh dan tenggat lewat, masing-masing 50 kali. Penutupan atau tenggat sebelum pemilihan menolak 25 aksi, sesudah pemilihan menyisakan 25 kemajuan tanpa hadiah. Pengiriman ulang ke sasaran lain tidak menambah hitungan. Pemain pesaing baru mendapat hadiah setelah dua pekerjaan.
- 8. Lulus 50/50. Beli lebih dulu membuat titipan menaikkan benda lama 25 kali. Titipan lebih dulu ditolak (34) dan barang tetap utuh 25 kali.
- 9. Telaah `dugaan.mjs` baris 57 dan 79 menjelaskan kasus hilang pada butir 3. Penutupan tanpa `seen` membuat pemasok baru dianggap sudah dinilai. Risiko lain pada baris 60 bila dua hari diproses bersamaan dan sama-sama tidak melihat kasus terbuka. Pencatatan yang kalah saat INSERT melewati bukti baru sampai pemeriksaan berikutnya. Risiko kedua hanya dari pembacaan, tanpa uji sesuai bagian D.
- OPEN QUESTION: Apakah banding hanya membatalkan putusan yang dirujuk bila ada putusan lain terhadap pemasok yang sama?
- Context: FR-161 mengacu GAME-822 dan GAME-829 untuk satu putusan. Masukan brief tidak merinci dua putusan aktif. Blocking: Ya, untuk menetapkan hasil butir 6. Options: pertahankan putusan lain atau gabungkan alasan blokir dalam satu keputusan banding. Impact: pemain bisa bebas walau putusan kedua masih berlaku.
- Asumsi: usulan butir 6 memilih pembatalan per putusan. Uji memakai Owner yang sama untuk dua putusan dan menunggu kunci lewat `pg_blocking_pids`. Sanksi pada kasus berbalik mengikuti hitungan purwarupa (1 lalu 7 hari). Penutupan permintaan dimodelkan lewat `act`, kuota lewat `fulfil`, tenggat lewat waktu PostgreSQL. Setiap varian memakai 25 percobaan per urutan.
- Berkas berubah: TASK-081, `drafts/uji-kasus-ganda/uji.mjs`, `drafts/uji-kasus-ganda/hasil.json`. Claude menangani HANDOFF sesuai batasan brief.
- Verifikasi: 16 varian × 50 percobaan. Seluruh 12 CHECKS kosong setelah masing-masing butir 2–8. Docker melaporkan nol kontainer dan nol volume `onee-uji-057`.
- Hal yang belum selesai / risiko: Claude perlu meninjau usulan dan PO memutuskan cakupan banding. Angka waktu berlaku untuk beban dan setelan uji ini.

## Tinjauan Claude (2027-01-01)

Diterima. Ketiga kegagalan benar dan penyebabnya terlihat di `dugaan.mjs`.

- Butir 3, 4, 6 dan risiko kedua pada butir 9 sudah diperbaiki. Butir 4 dan 6 cukup dengan satu baris `sanction` untuk tiap putusan, sehingga tabel tambahan tidak diperlukan.
- `uji.mjs` sekarang memeriksa rancangan yang diperbaiki dan dapat memakai `DATABASE_URL`. Semua variannya lulus di mesin cloud. Skrip awal ada di commit `589b2ae`.
- Koreksi: pemeriksaan sendiri pada putaran 1 memakan 7.526 ms menurut keluaran asli di laptop. Angka 7.994 ms pada tabel dan `hasil.json` berasal dari percobaan yang kehabisan memori. Kesimpulannya tidak berubah.
- Pertanyaan tentang banding dicatat sebagai OQ-169.
