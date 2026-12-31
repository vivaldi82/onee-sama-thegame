# TASK-046: Selaraskan SRS dan RTM dengan CR-009 dan keputusan 30 Desember

- Dibuat oleh: Claude
- Tanggal: 2026-12-30
- Dikerjakan oleh: Codex (GPT-6.3-Astra), setelah TASK-045 ditinjau Claude
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Done

## Instruksi PO (2026-12-30 23:50 s.d. 23:53)
"sisanya saya setuju dan bisa dilanjut". "Ok saya setuju silahkan dilanjut" (persetujuan CR-009).

## Fase dan batas
Fase aktif: Phase 3. Jangan menambah fitur, menetapkan angka baru, menentukan lingkup MVP, menyebut solusi teknis atau menulis kode.

## Tujuan
SRS, RTM dan OS-SRS-002 sesuai dengan GDD 1.5 dan semua keputusan PO sampai 2026-12-30 23:53.

## Dokumen input
- `docs/15-change-requests/CR-009-keputusan-srs-kedua.md`
- Teks lengkap aturan yang disebut CR-009 di `docs/02-gdd/`, termasuk GAME-580 di `15-trading.md`
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md` baris OQ-077, OQ-088 s.d. OQ-096 dan OQ-099 s.d. OQ-113
- `docs/03-requirements/` ketiga dokumennya
- Tabel "Konflik, cakupan dan duplikasi FR" di `docs/ai/tasks/TASK-045-sec-dan-use-case.md`. Selesaikan setiap barisnya atau tulis alasannya di Hasil.

## Batasan
- Ubah hanya FR, SEC dan use case yang terkait keputusan itu. Hapus tanda OQ yang sudah terjawab.
- Turunkan GAME-580 ke FR baru mulai FR-153 atau ke FR jual beli langsung yang ada. Uji harga tepat pada batas, satu satuan di bawahnya, barang tanpa bahan, alat bekas, harga acuan yang belum cukup penjualannya, perubahan harga acuan setelah usulan dibuat, dan hadiah ulang tahun.
- OQ-077: tambahkan ambang log ke §5 sebagai NFR baru, yaitu rata-rata paling banyak 40 byte per aksi setelah dikompres tanpa catatan yang hilang. Ukuran bot dan situs belum diputuskan.
- OQ-109 s.d. OQ-113 tidak ada di GDD. Terapkan langsung pada FR admin dan FR penolakan.
- OQ-116 dan OQ-117 belum diputuskan PO. Jangan memasukkan sarannya ke SRS. Pertahankan parameter dan rujuk ID itu, termasuk di SEC-009.
- Aturan yang masih kurang ditulis sebagai OPEN QUESTION di Hasil.
- Jangan mengubah GDD, Rule Index, Loop, CR atau register. Jangan menjalankan Git atau simulasi. Jangan menyentuh `drafts/` dan brief TASK-007 s.d. TASK-020. Jangan membagi tugas ini lagi.

## Output yang diharapkan
- SRS dan RTM 0.9.2, dan OS-SRS-002 0.9.1 bila berubah.
- Bagian Hasil: daftar FR, NFR, SEC dan use case yang berubah per OQ, serta OPEN QUESTION.

## Kriteria selesai
- [x] Setiap OQ di atas memiliki kriteria yang mengujinya.
- [x] 544 ID lengkap dan unik di RTM, dan relasi sumber dengan FR cocok dua arah.
- [x] FR yang tidak terkait tetap identik.
- [x] HANDOFF diperbarui.

---

## Hasil

Codex menyelaraskan [SRS 0.9.2](../../03-requirements/OS-SRS-001_Software-Requirements-Specification.md), [RTM 0.9.2](../../03-requirements/OS-RTM-001_Requirement-Traceability-Matrix.md) dan [katalog 0.9.1](../../03-requirements/OS-SRS-002_Use-Case-User-Story-Catalogue.md) pada 2026-12-31. Claude menyusun brief dan menerapkan CR-009 pada GDD sebelum tugas ini. Tinjauan Claude atas hasil ini masih menunggu sesi terpisah. G2 belum dinilai.

### Perubahan per keputusan

Tabel hanya menyebut ID yang disunting. Kriteria yang sudah sesuai tetap berlaku, termasuk SEC-005 untuk alasan penolakan dan SEC-008 untuk lelang tertunda.

| OQ | Requirement yang berubah | Alur yang berubah | Kriteria yang diperiksa |
|---|---|---|---|
| OQ-077 | NFR-008, tabel audit §6.3 | Tidak ada | Tepat 40 byte per aksi setelah kompresi, di atas batas dan kehilangan satu catatan. Ukuran bot dan situs belum diputuskan. |
| OQ-088 | FR-078 | Tidak ada | Penjual gagal membeli paket sendiri meski berganti server. |
| OQ-089 | FR-080, FR-081 | Tidak ada | Harga awal, urutan tawaran sama, awal jendela, perpanjangan dari tenggat lama dan batas penutupan. |
| OQ-090 | FR-081, FR-115, FR-117 | Tidak ada | Kedua aset tetap disisihkan saat pembekuan. Hanya satu pelunasan atau pengembalian saat blokir permanen. |
| OQ-091 | FR-085, FR-088 | Tidak ada | Pembelian penawaran biasa dan praktik sebelum potongan, tanpa permintaan pemain, lelang atau jual beli langsung. |
| OQ-092 | FR-086, FR-121 | Tidak ada | Pengelola hanya boleh memasang hadiah uang. Pemilik boleh memasang hadiah lain yang sah. |
| OQ-093 | FR-089, FR-090 | Tidak ada | Batas pengirim bersama penjualan dan hadiah, dua unit per penerima dari semua pemberi. |
| OQ-094 | FR-093 | Tidak ada | Usia pernikahan bertambah pada pukul 00.00 WIB. |
| OQ-095 | FR-103, FR-104 | Tidak ada | Satu masukan atau alat mitra yang dipakai cukup untuk target mingguan. FR-027 tetap memeriksa semua unit wajib pekerjaan lanjutan. |
| OQ-096 | FR-106, FR-107 | Tidak ada | Kerja dan klaim pada hari yang sama, profesi saat klaim menentukan isi hari pertama. |
| OQ-099 | FR-015 | Tidak ada | Masa tunggu per hari permainan, ulang tahun 29 Februari dan batas perubahan setahun. |
| OQ-100 | FR-018, FR-021, FR-088, FR-090 | UC-004 | GAME-580 diuji saat pengajuan di FR-088. Batas bersih positif dan untung 5% atas biaya acuan, pembulatan sekali, tepat batas dan kurang satu, tanpa bahan, alat bekas, sampel kurang, acuan berubah serta pengecualian pasar, lelang dan hadiah. Angka contoh hanya dari CR-009. |
| OQ-101 | FR-118 | Tidak ada | Tanpa moderator, keluhan dan banding langsung ke pemilik. Banding yang dikabulkan mengakhiri sanksi dan mengurangi hitungan tanpa menghapus riwayat. |
| OQ-102 | FR-116 | UC-020 | Setiap hari sanksi berlangsung 24 jam sejak keputusan. Akun dibekukan selama eskalasi. Mulai pelanggaran keempat, penangguhan 30 hari bila tidak diblokir. |
| OQ-103 | FR-086, FR-121, FR-144 | UC-011 | Satu jeda bersama. Uji perubahan saat permintaan masih aktif dan saat jeda sudah berjalan. |
| OQ-104 | FR-129 | Tidak ada | Jenis diundi dan terlihat saat muncul, terpisah dari undian potret. |
| OQ-105 | FR-130 | UC-007 | Pembuat memulai setelah semua siap. Party lengkap maupun belum lengkap bubar tanpa biaya jika belum mulai pada tenggat. |
| OQ-106 | FR-133 | UC-007 | Rata-rata pengaruh mutu dan tambahan peluang seluruh anggota, dengan batas maksimum. |
| OQ-107 | FR-134, FR-136 | Tidak ada | Bahan sama banyak. Satu undian bersama menurut ukuran party memberi satu barang per anggota bila berhasil. |
| OQ-108 | FR-033, FR-140 | Tidak ada | Mahakarya tidak memakai energi atau jeda. Barang terpasang tidak berefek atau aus, alat masukan tetap aus. |
| OQ-109 | FR-143, FR-149 | UC-010 | Indikator ekonomi dan hitungan tiap perintah per pemain sepanjang waktu. |
| OQ-110 | FR-144 | Tidak ada | Semua pengaturan dapat dibaca sesuai izin. Hanya pemilik dapat mengubah `JEDA_EVENT` langsung. |
| OQ-111 | FR-150 | UC-017 | Aksi berjalan selesai, aksi baru ditolak dengan pemberitahuan, panel staf tetap tersedia dan tenggat bertambah sebesar durasi maintenance. |
| OQ-112 | FR-151 | Tidak ada | ID Discord, daftar nama sama dan pembatasan isi profil menurut izin. |
| OQ-113 | FR-088, FR-091, FR-130, pengantar §4 | UC-004, UC-005, UC-007 | Alasan sistem atau pilihan pemain termasuk “tanpa alasan”, tanpa teks bebas. |

OQ-116 dan OQ-117 tetap terbuka sebelum G2. SEC-009 mempertahankan parameter batas, jendela dan cakupan. FR-143, UC-010 dan §5 untuk NFR-001 sampai NFR-003 merujuk OQ-117. Usulan angka dan definisi belum menjadi kriteria.

### Pemeriksaan dan konflik TASK-045

- Tujuh baris pertama tabel konflik TASK-045 tercakup di atas. Pada baris terakhir, FR-005 menguji pembacaan ledger, FR-006 pengesahan, FR-119 batas peran dan FR-120 pemulihan berdasarkan bukti. FR-145 dan FR-146 membedakan koreksi uang dan barang. FR-148 memeriksa laporan percobaan dan hasil. FR-050 menjaga asal dan riwayat seri, sedangkan FR-142 menguji seri pengganti saat dua penggabungan bersaing. Perbedaan hasil uji ini tetap diperlukan. Kesembilan FR tersebut tidak berubah.
- Pembacaan ulang berkas dan perbandingan himpunan ID mencocokkan 544 ID unik beserta babnya di RTM dengan 25 bab GDD dan Rule Index 1.5. Sebanyak 533 aturan memiliki FR, dua DEPRECATED dan sembilan draf Post-MVP. Seluruh 867 pasangan GAME dan FR pada baris Sumber cocok dua arah tanpa duplikasi.
- Dari 152 FR, 34 berubah dan 118 identik dengan teks awal sesi. Terdapat 760 blok FR unik, 8 NFR, 9 SEC dengan 23 blok dan 21 use case. Pemeriksaan mencocokkan FR terkait pada sembilan alur pemain dan FR utama pada dua belas alur admin dengan RTM. Pemeriksaan hanya mencakup dokumen. Tidak ada simulasi atau uji bot.

### OPEN QUESTION

Dua kasus berikut belum memiliki ID. Keduanya belum dijadikan kriteria. Status blocking di bawah merupakan penilaian Codex untuk tinjauan Claude.

```text
OPEN QUESTION: Biaya acuan apa yang dipakai saat menjual langsung alat hasil penggabungan?
Context : GAME-285 menghabiskan beberapa alat untuk satu hasil. GAME-290 mewariskan tahap terendah. GAME-580 mengecualikan mutu hasil tetapi tidak menyebut cara menilai penggabungan.
Blocking: Ya, untuk menentukan batas uji FR-088 pada alat gabungan.
Options : Gunakan resep satu alat pada tahap warisan atau hitung biaya acuan alat-alat yang habis saat digabung.
Impact  : Harga yang sama dapat lolos menurut satu cara dan ditolak menurut cara lain.

OPEN QUESTION: Bagaimana lelang berjalan bila penawar tertinggi diblokir permanen sebelum tenggat?
Context : GAME-821 membatalkan lelang milik akun yang diblokir. GAME-543 mengatur pembekuan pada tenggat yang kemudian berujung blokir. Dalam kasus ini penjual masih aktif dan blokir penawar mendahului tenggat.
Blocking: Ya, untuk menentukan pemenang dan pelepasan dana FR-080, FR-081 dan FR-117 pada kasus ini.
Options : Batalkan lelang dan bebaskan dana atau gugurkan tawaran akun itu, bebaskan dananya dan lanjutkan lelang dengan ketentuan penawaran yang diputuskan PO.
Impact  : Tanpa aturan, dana dapat tetap tertahan atau barang diserahkan kepada akun yang diblokir.
```

## Tinjauan Claude (2026-12-31)

Diterima.

- Pemeriksaan ulang dengan skrip sendiri: 152 FR, 760 blok, 544 ID di GDD dan RTM, 867 pasangan GAME dan FR yang cocok dua arah.
- Teks SRS yang berubah dibaca dan dibandingkan dengan keputusan di register dan GAME-580. Contoh harga 110, 109 dan 105 sesuai dengan CR-009. Tidak ditemukan pertentangan.
- Saran OQ-116 dan OQ-117 tidak masuk ke kriteria.
- Kedua OPEN QUESTION dicatat sebagai OQ-118 dan OQ-119. Keduanya menunggu PO.
