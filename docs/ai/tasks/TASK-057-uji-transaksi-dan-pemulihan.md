# TASK-057: Uji transaksi ekonomi dan pemulihan saat laptop mati

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Open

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
- [ ] Keempat belas skenario dijalankan, atau yang tidak bisa dijalankan disebut beserta alasannya.
- [ ] Pemeriksa menangkap ketiga varian yang salah.
- [ ] Kedua urutan pemenang muncul pada skenario 2, 4 dan 5.
- [ ] Angka di HASIL.md cocok dengan keluaran skrip.
- [ ] Untuk setiap butir pola 1 s.d. 9 ada pernyataan: dipertahankan, diubah atau ditolak.
- [ ] HANDOFF diperbarui.

---

## Hasil (diisi pelaksana)
- Ringkasan:
- Berkas berubah:
- OPEN QUESTION:
- Asumsi:
- Hal yang belum selesai / risiko:
