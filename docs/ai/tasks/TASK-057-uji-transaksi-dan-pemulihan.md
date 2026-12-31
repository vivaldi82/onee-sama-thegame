# TASK-057: Uji transaksi ekonomi dan pemulihan saat laptop mati

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Done

## Fase dan batas
Fase aktif: Phase 5. Batas RULEBOOK §3: sebelum Gate 4, jangan membuat paket baru, merombak struktur repo atau menambah teknologi di luar ADR. Tabel dan skrip di sini hanya alat uji di `drafts/` dan dibuang setelahnya. Skema permainan dirancang di Phase 6.

## Tujuan
Buktikan atau bantah bahwa pola transaksi di bawah tidak menggandakan atau menghilangkan uang dan barang, baik saat dua permintaan bersaing maupun saat proses atau basis data mati mendadak. Hasilnya menentukan isi ADR-003, ADR-010, ADR-011 dan ADR-012 sebelum PO menilai Gate 4. Bila pola ini salah, temuanmu lebih berguna daripada hasil lulus.

## Dokumen input
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md`: NFR-004, SEC-005 s.d. SEC-008, FR-018, FR-019, FR-078, FR-115, FR-150, FR-153
- `docs/00-project/OS-PLAYBOOK-001_v2.3.md`: Phase 5 §F, Phase 6 §E (batas transaksi, konkurensi, idempotensi)
- `RULEBOOK.md` §5

## Pola yang diuji
1. PostgreSQL 16, `READ COMMITTED`, `fsync`, `full_page_writes` dan `synchronous_commit` menyala.
2. Satu aksi = satu transaksi berisi catatan aksi, perubahan saldo atau barang, ledger, audit dan pesan keluar (outbox).
3. Dua kunci unik. **Kunci percobaan** mengenali kiriman yang sama (ID interaksi Discord atau ID permintaan situs). **Kunci hak** mengenali hak yang hanya boleh terpakai sekali, misalnya ID pengajuan beli pada tombol konfirmasi. Dua klik tombol membawa dua ID interaksi tetapi satu ID pengajuan. Pemanggil kedua membaca hasil yang tersimpan.
4. Urutan kunci: gerbang maintenance dan fitur (`pg_advisory_xact_lock_shared` untuk aksi, `pg_advisory_xact_lock` untuk tombol, lalu baca statusnya), kunci percobaan, baris pemain menurut ID naik (`FOR UPDATE`), penawaran atau pengajuan, unit barang menurut ID naik, lalu penghitung global. Baca penawaran tanpa kunci untuk mengetahui penjual, kunci pemain, lalu kunci dan periksa ulang penawaran.
5. Penolakan aturan permainan membatalkan perubahan nilai lewat `SAVEPOINT`, tetapi catatan aksi yang ditolak tetap di-commit. Gangguan teknis membatalkan semuanya.
6. Galat `40P01` dan `40001` diulang dengan kunci dan waktu penerimaan yang sama.
7. Waktu penerimaan memakai `now()` basis data pada awal transaksi pertama.
8. Tidak ada Redis atau BullMQ (keputusan PO, CR-015). Outbox dikirim setelah commit. Pekerja mengambil baris dengan `FOR UPDATE SKIP LOCKED`, menandai pengambil dan batas waktu pengerjaan, menutup transaksi, baru mengirim. Baris menyimpan jumlah percobaan dan waktu percobaan berikutnya. Baris yang batas pengerjaannya lewat boleh diambil lagi, dan pengambil lama tidak boleh menandainya. Penyapu tenggat juga membaca PostgreSQL.
9. Batas permintaan 5 per 10 detik bergulir dihitung di PostgreSQL dengan satu perintah atomik per percobaan, sebelum transaksi aksi. Catatannya memuat waktu lima kesempatan terakhir per akun dan hitungan. Bandingkan tabel biasa dengan tabel `UNLOGGED`.

## Skenario
Jalankan bot, situs dan pekerja tiruan sebagai proses Node terpisah. Untuk tiap skenario persaingan, ulangi sedikitnya 200 kali, dengan jeda acak berbenih tetap, dan pastikan kedua urutan pemenang benar-benar muncul.

| No. | Skenario | Hasil yang wajib |
|---|---|---|
| 1 | Klik ganda pada satu pengajuan, dari dua proses | Satu pembelian, kedua pemanggil menerima hasil yang sama |
| 2 | Dua pembeli berebut satu paket | Satu pembeli. Yang kalah tidak membayar |
| 3 | Dua paket di dua kanal, saldo cukup untuk satu | Satu pembelian dan saldo tidak negatif |
| 4 | Beli, tarik dan kedaluwarsa bersaing atas satu paket | Tepat satu akhir |
| 5 | Pembekuan pembeli atau penjual bersaing dengan pembelian | Bila pembekuan lebih dulu, tidak ada efek. Bila pelunasan lebih dulu, hasilnya tetap |
| 6 | A membeli dari B saat B membeli dari A | Tidak macet. Tunjukkan juga jumlah deadlock bila urutan kunci dilanggar |
| 7 | Proses Node dimatikan paksa sebelum commit, lalu setelah commit sebelum jawaban. Permintaan diulang, sekali dengan ID percobaan sama dan sekali dengan ID percobaan baru tetapi pengajuan sama | Sama dengan satu keberhasilan normal |
| 8 | PostgreSQL dimatikan paksa saat beban berjalan, 20 kali, lalu dipulihkan | Semua commit yang sudah diakui klien masih ada. Tidak ada perubahan sebagian |
| 9 | Dua pekerja mengambil pesan keluar yang sama. Satu dimatikan paksa pada tiga titik terpisah: setelah mengambil, setelah layanan tujuan tiruan menerima pesan, dan setelah menandai selesai. Tujuan tiruan juga gagal beberapa kali lalu pulih, dan satu pesan selalu gagal | Tidak ada pesan yang hilang. Tanpa kematian proses, tiap pesan terkirim sekali. Jeda ulang memanjang. Pesan yang selalu gagal berhenti di batas percobaan tanpa menahan pesan lain. Laporkan jumlah pesan ganda |
| 10 | Maintenance atau tombol fitur dinyalakan saat aksi berjalan | Aksi berjalan selesai sekali, aksi baru ditolak. Ukur lama tunggu tombol dan bandingkan dengan gerbang `FOR SHARE`. Uji singkat Claude dengan 20 koneksi dan transaksi 50 ms: 64 ms dengan kunci advisory, 3.759 ms dengan `FOR SHARE` |
| 11 | Tenggat terlewati saat maintenance dan mati fitur yang tumpang tindih. Ulangi dengan bot yang dimatikan paksa tanpa maintenance, juga saat maintenance berlangsung. Bot menyimpan sinyal tiap 10 detik, dan sinyal yang lebih tua dari 60 detik berarti waktu berhenti sejak sinyal itu (OS-ARC-001 §9). Interval boleh diperpendek dalam uji | Sisa waktu sama dengan saat berhenti atau sinyal terakhir, tumpang tindih dihitung sekali. Pekerja mencatat rentangnya sebelum menyelesaikan tenggat. Gangguan yang lebih pendek dari batas tidak dihitung |
| 12 | Dua pekerja membuka pekan yang sama saat aksi pertama pekan itu masuk (FR-020). Pembuka memakai gerbang eksklusif | Satu acuan tarif, dihitung dari saldo sebelum aksi pertama pekan baru |
| 13 | Penulisan ledger atau audit sengaja digagalkan | Tidak ada perubahan nilai dan tidak ada jawaban sukses |
| 14 | Satu akun mengirim 50 permintaan serentak dari dua proses, lalu permintaan tersebar melewati jendela 10 detik. Ulangi dengan dua akun dan dengan hitungan admin terpisah | Tidak pernah lebih dari 5 diterima dalam jendela 10 detik mana pun menurut waktu basis data. Akun atau hitungan lain tidak terpengaruh. Penolakan tetap tercatat di audit |

Setelah setiap skenario, periksa: saldo awal ditambah semua ledger sama dengan saldo akhir per pemain; jumlah uang seluruh pemain dan uang yang keluar tetap seimbang; tiap unit punya tepat satu pemilik atau satu sisihan; tiap kunci hak paling banyak satu keberhasilan; tiap transaksi punya satu nomor bersama di kedua pihak.

**Uji alat ukurnya.** Buat sedikitnya tiga varian yang sengaja salah: tanpa kunci baris, tanpa kunci hak, dan ledger di transaksi terpisah. Pemeriksa harus menangkap ketiganya. Bila tidak, skenarionya belum cukup kuat.

**Bandingkan** `READ COMMITTED` dengan kunci baris terhadap `SERIALIZABLE` pada skenario 1 s.d. 6: jumlah pengulangan, waktu p95 dan kerumitan kode. Pilih satu dan tulis alasannya.

**Beban.** 100 akun, 20 aksi serentak setiap 10 detik selama 10 menit di laptop. Laporkan p95 per aksi, waktu menunggu koneksi dan memori PostgreSQL. Pekerja dan batas permintaan ikut menyala. Laporkan tambahan waktu dari batas permintaan, umur pesan keluar tertua dan bagian waktu PostgreSQL yang dipakai pekerja. Ulangi dengan pool 5, 10 dan 20 per proses. `connectionTimeoutMillis` dan `lock_timeout` masing-masing 2 detik. Pembanding dari Claude di mesin cloud ada di `drafts/uji-ringan/HASIL.md`. Ini perkiraan awal, bukan bukti NFR-001.

## Alat
- Periksa dahulu Node.js, Docker dan PostgreSQL yang sudah ada. Pakai kontainer dan volume baru bernama `onee-uji-057`, dengan porta yang tidak terpakai. Jangan menyentuh kontainer atau volume lain.
- Klien `pg` dipasang di dalam folder uji saja dan `node_modules` tidak di-commit. Bila sandbox memblokir jaringan atau Docker, tulis apa yang diblokir di Hasil dan selesaikan skripnya. Claude menjalankannya di luar sandbox.
- Keadaan laptop, diperiksa Claude pada 2026-12-31 20:12: Node.js 24.18.0, Docker Desktop menyala dengan image `postgres:16-alpine` tersedia, dan `pg` 8.23.1 sudah terpasang di `drafts/uji-transaksi/`. Jangan mengunduh apa pun. Porta 5432, 5433 dan 6379 dipakai kontainer lain.
- PO meminta program tidak dipasang di `C:`. Bila Docker atau WSL belum ada, jangan memasangnya. Beri status Blocked beserta daftar yang kurang.
- Jangan mematikan laptop, menjalankan `wsl --shutdown` atau menghentikan layanan yang bukan milik uji ini.

## Batasan
- Mematikan kontainer tidak sama dengan listrik laptop yang putus. Tulis dengan tegas apa yang belum terbukti, terutama penyimpanan WSL2 dan cakram. Usulkan satu prosedur uji putus daya untuk Phase 16 yang dijalankan PO sendiri.
- Angka permainan hanya angka uji. Jangan mengubah GDD, SRS, RTM, register, `docs/04-architecture/` atau `docs/14-adr/`. Jangan menjalankan Git. Jangan membagi tugas ini lagi.

## Output yang diharapkan
- `drafts/uji-transaksi/HASIL.md`, paling banyak dua halaman: jawaban lulus atau gagal di awal, tabel 14 skenario beserta jumlah ulangan, temuan yang harus mengubah ADR, hal yang belum terbukti.
- Skrip di folder yang sama, dapat diulang dengan satu perintah dari keadaan kosong.
- Bagian Hasil di brief ini dan entri HANDOFF.

## Kriteria selesai
- [x] Keempat belas skenario dijalankan, atau yang tidak bisa dijalankan disebut beserta alasannya.
- [x] Pemeriksa menangkap ketiga varian yang salah.
- [x] Kedua urutan pemenang muncul pada skenario 2, 4 dan 5.
- [x] Angka di HASIL.md cocok dengan keluaran skrip.
- [x] Untuk setiap butir pola 1 s.d. 9 ada pernyataan: dipertahankan, diubah atau ditolak.
- [x] HANDOFF diperbarui.

---

## Hasil (diisi pelaksana)
- Ringkasan: Codex menjalankan [14 skenario](../../../drafts/uji-transaksi/HASIL.md), tiga kontrol yang sengaja salah dan beban 3 × 1.200 aksi. Semua 940 commit yang diakui bertahan, 26 lainnya tersimpan tanpa jawaban. Tidak ada selisih nilai pada pola utama. Rekomendasi untuk Claude ialah mempertahankan kunci terurut dan advisory, memakai tabel kuota biasa serta menunda penyelesaian permanen tenggat selama status layanan belum pasti.
- Berkas berubah: `drafts/uji-transaksi/` berisi HASIL.md, uji.sql, skrip .mjs, skenario.json dan beban.json. Brief ini dan HANDOFF diperbarui. Tidak ada perubahan ADR atau dokumen acuan.
- OPEN QUESTION: tidak ada yang baru. Risiko pada ADR-011 terkait OQ-127 dan CR-017 teramati pada dua pembacaan di sekitar batas sinyal.
- Asumsi: harga 10, biaya 1, dua unit per paket. Sinyal uji 100 ms dengan batas 600 ms. Tujuan tiruan mencatat penerimaan terpisah di PostgreSQL. Beban terbagi rata antara bot dan situs. Semua angka khusus uji.
- Pelaksanaan: sandbox menolak Docker. Akses tambahan disetujui dan pengujian berjalan lokal tanpa unduhan. Setelah koreksi tipe hasil COUNT, penanganan putus koneksi dan waktu persaingan, Codex menjalankan kembali kelompok terkait. Keluaran skenario dihimpun dari putaran yang selesai per kelompok. Perintah lengkap dari root ialah `node drafts/uji-transaksi/jalankan.mjs`. Kontainer dan volume sementara sudah tidak ada.
- Hal yang belum selesai / risiko: satu pesan terkirim dua kali setelah tujuan menerima pesan sebelum pencatatan selesai. Kuota UNLOGGED hilang 20/20 kali. Uji batas sinyal menguji pembacaan, belum menguji usulan penundaan penyelesaian. Pemutusan daya fisik WSL2 dan cakram menunggu pengujian PO pada Phase 16. Claude belum meninjau hasil ini.

## Tinjauan Claude (2026-12-31)

Diterima. Pola transaksi terbukti dalam batas uji ini, dengan tiga perubahan untuk ADR dan satu bagian yang belum terbukti.

**Uji ulang.** Keempat belas skenario dan ketiga kontrol dijalankan lagi oleh Claude dari salinan terpisah, selama 11 menit. Semuanya lulus. Hasilnya ada di [skenario-ulang.json](../../../drafts/uji-transaksi/skenario-ulang.json). Pada 20 penghentian PostgreSQL, 990 commit yang diakui bertahan dari 1.012 yang tersimpan. `READ COMMITTED` tidak mengulang satu aksi pun, sedangkan `SERIALIZABLE` mengulang 1.597 kali pada 3.000 aksi. Uji beban tiga kali 10 menit tidak diulang.

**Usulan yang disetujui untuk masuk ADR:**
- ADR-003: hitungan 5 per 10 detik memakai tabel biasa. Tabel `UNLOGGED` kosong setelah PostgreSQL mati.
- ADR-011: penyelesaian tenggat ditunda selama belum pasti apakah bot sempat mati. Tanpa itu, hak pemain dapat dinyatakan habis lalu ternyata masih berlaku. Usulan ini belum diuji.
- ADR-012: pesan yang sudah diterima tujuan tetapi belum tercatat dapat terkirim dua kali. Nilai pemain tidak terpengaruh.

**Tambahan dari Claude:**
- Skenario 12 hanya membuktikan satu pembuka per pekan. Pembuka memakai kunci 3, sedangkan aksi biasa tidak mengambil kunci itu, dan setiap putaran hanya memuat satu aksi. Jadi aksi pekan lama yang masih berjalan belum diuji. Pembuka harus mengambil kunci eksklusif pada gerbang yang sama dengan yang dipegang bersama oleh semua aksi.
- Pembuka pekan sebaiknya berupa transaksi terpisah sebelum aksi. Dua aksi yang sudah memegang kunci bersama lalu sama-sama meminta kunci eksklusif akan saling mengunci.
- Letak kunci hak belum disebut dalam urutan ADR-010. Skrip mengambilnya setelah baris barang. Tetapkan satu tempat.

**Belum terbukti:** listrik laptop yang putus, penyimpanan WSL2 dan cakram, NFR-001, serta aksi selain pembelian, penarikan, kedaluwarsa dan pembekuan.
