# TASK-058: Memeriksa draf UX terhadap kebutuhan sistem

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Done

## Fase dan batas
Fase aktif: Phase 5. Draf Phase 10 disiapkan lebih awal sebagai eksplorasi. Batas yang berlaku: sebelum Phase 10 selesai, dilarang menulis teks pesan langsung di kode dan mendaftarkan slash command global. Phase 7 sampai 9 belum selesai, jadi angka, nama operasi layanan, kode kesalahan dan nama permission tidak boleh diisi.

## Tujuan
Temukan alur, pesan atau layar pada empat draf UX yang bertentangan dengan SRS, GDD atau lingkup rilis pertama, serta keadaan gagal yang belum memiliki pesan. Claude menulis draf ini, sehingga pemeriksaannya dilakukan model lain (RULEBOOK §8).

## Dokumen input (baca, jangan diringkas ulang)
Kerjakan dari `main` terbaru yang memuat draf 0.2. Kirim hasilnya ke cabang `claude/task-058-periksa-ux`.
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md`: OQ-129 sampai OQ-138. Enam yang pertama sudah diputuskan Product Owner dan tidak perlu dinilai ulang
- `docs/09-ux/OS-UX-001_Discord-UX-Specification.md` sampai `OS-UX-004_Web-UX-and-Wireframes.md`, seluruhnya
- `docs/01-product/OS-MVP-001_MVP-Scope-Baseline.md` dan `OS-MVP-002_Out-of-Scope-Register.md`
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md`: semua FR berpenanda Rilis MVP atau MVP sebagian, §6 dan §8
- `docs/03-requirements/OS-SRS-002_Use-Case-User-Story-Catalogue.md`: UC-001, UC-002, UC-009, UC-010, UC-012, UC-013, UC-015 sampai UC-025
- `docs/02-gdd/`: aturan yang dirujuk FR, bila kata-katanya perlu dipastikan

## Batasan
- Jangan mengubah keempat draf. Claude memperbaikinya setelah menilai temuan.
- Jangan menambah fitur atau keputusan. Hal yang tidak ada di dokumen ditulis sebagai OPEN QUESTION.
- Jangan membahas gambar Onee-sama.
- Jangan mengubah HANDOFF. Tulis teks entrinya di bagian Hasil.
- Jangan melakukan push ke `main`.

## Output yang diharapkan
Bagian Hasil pada berkas ini, berisi:
1. Tabel temuan: nomor, tingkat (memblokir atau kecil), lokasi draf, FR atau GAME pembanding beserta kutipan pendek, masalah dan perbaikan yang disarankan.
2. Tabel jejak untuk 16 command dan 15 halaman situs: FR yang terpenuhi, kriteria GIVEN–WHEN–THEN yang belum tertampung, atau "lengkap".
3. Daftar penolakan pada SRS yang belum memiliki kunci pesan di OS-UX-003.
4. Penilaian atas lima tafsir Claude: tombol Kerja lagi memakai jatah SEC-009; keluhan tetap diterima saat maintenance; pesan umum sesudah respons pribadi pada `/work`; hadiah tujuh hari di situs; banding tidak ditawarkan pada blokir permanen.

## Kriteria selesai
- [x] Setiap FR rilis pertama pada OS-UX-001 bagian 12 dibandingkan dengan isi rancangannya, bukan hanya keberadaan nomornya
- [x] Setiap temuan menunjuk baris draf dan sumber pembanding
- [x] Jumlah FR, command dan halaman yang diperiksa disebutkan
- [x] Teks entri HANDOFF ditulis di Hasil

---

## Hasil (diisi pelaksana)

### Hasil pemeriksaan

Saya mencatat **17 temuan memblokir dan 8 temuan kecil** serta 17 kelompok penolakan yang belum memiliki pesan yang sesuai. Saya memeriksa 100 FR (33 utuh, 67 sebagian), 16 command, 15 halaman setelah login dan halaman publik secara terpisah. Daftar OS-UX-001 §12 baris 223–239 cocok dengan SRS dan OS-MVP-001 §2, tanpa ID hilang atau ganda. Ada 526 blok GIVEN dalam 100 FR tersebut sebelum penyaringan. Saya memakai batas tiap blok di OS-MVP-001 dan pengecualian GDD 1.8, termasuk CR-012 dan CR-013.

Draf 0.2 belum menampung semua alur. Prioritas perbaikan ialah persetujuan transaksi, pengamanan koreksi Owner dan hak yang masih berlaku saat periode atau status akun berubah. Pemeriksaan ini menilai dokumen, tanpa menguji bot atau situs.

- Berkas berubah: brief ini dan `docs/ai/HANDOFF.md` sesuai instruksi sesi. Keempat draf tetap utuh.
- Asumsi: 15 halaman berarti enam halaman pemain dan sembilan halaman Owner (OS-UX-004 baris 27–29). Pasar mencakup papan permintaan. Profil dan Cari pemain dihitung terpisah.
- Bukti: saya mencocokkan isi empat draf, kedua MVP, kedua SRS, register OQ dan brief dengan `main` di GitHub. Saya memeriksa SRS §6 dan §8 serta 17 alur UC-001, 002, 009, 010, 012, 013 dan 015–025.
- Pengiriman: direktori kerja tidak memiliki metadata Git. Hasil tersedia lokal. Tidak ada commit atau push ke `claude/task-058-periksa-ux` maupun `main`.

Dalam tabel, U1–U4 berarti OS-UX-001–004 diikuti nomor baris draf 0.2. B adalah urutan GIVEN dalam FR pada SRS 1.3. **Memblokir** berarti ada pertentangan, keputusan yang belum sah diperlakukan sebagai aturan, atau langkah wajib yang belum bisa dilakukan dengan aman. **Kecil** berarti alur pokok tersedia tetapi keterangannya perlu diperjelas. Tingkat ini hanya untuk perbaikan draf.

### Temuan

| No. | Tingkat | Baris draf | Pembanding dan kutipan | Masalah dan usulan perbaikan |
|---|---|---|---|---|
| T01 | Memblokir | U4 246–250, 266, 324–330. U3 210, 230–234 | FR-006 B2,7,10 “tanpa persetujuan pemilik bot”, SEC-004 “syarat tersendiri”, FR-146 B2 “unit tertentu” | Urutan umum hanya memperlihatkan pengisian dan tombol akhir. U3 punya tombol lanjut, tetapi persetujuan koreksi belum terpisah. Perlihatkan persetujuan Owner atas kasus, akun, arah, unit dan jumlah, lalu alasan, konfirmasi pertama tanpa efek dan konfirmasi akhir oleh pelaku yang sama. Cocokkan kompensasi dengan bukti sebelum mengabarkan pengembalian. |
| T02 | Memblokir | U4 247, 250, 266–270, 324. U3 210–213 | FR-158 “Gunakan FR-006 untuk setiap keputusan”, FR-120 B2 “hingga penerima berikutnya”, FR-123 B4 “sisa nol” | Penolakan keluhan atau banding juga memerlukan kedua konfirmasi. Bedakan keputusan atas kasus dari hasil koreksi. Saat aset telah berpindah, tautkan riwayat, sisa selisih dan entri kompensasi. Jangan menarik sebagian dari permintaan yang dananya kurang atau mencairkan ulang hak. |
| T03 | Memblokir | U4 276–281. U3 230–235 | FR-155 B2 “panel menolak dan menyebut syarat yang gagal”, FR-085 B5 “satu satuan di bawahnya”, FR-086 B2 “melampaui anggaran” | Formulir hanya menunjukkan biaya maksimum dan sisa. Tunjukkan syarat yang gagal saat memasang, termasuk batas uang per pemenuh untuk barang, anggaran seluruh kuota dan jenis hadiah. Gunakan acuan saat pemasangan, tanpa menghitung ulang hadiah aktif. |
| T04 | Memblokir | U1 106–108, 162–165. U3 146–148, 159–162, 194–195. U4 145–148 | FR-020 B6 “pekan penyelesaian menentukan potongan”, FR-003 B6 “menampilkan tarif saat itu” | Hanya pratinjau penjual menjelaskan pergantian pekan. Tampilkan tarif saat ini, penanggung dan aturan pekan penyelesaian sebelum persetujuan beli, jual, permintaan pemain dan praktik. Pisahkan hadiah Owner yang utuh (FR-021 B4). Bedakan biaya penuh untuk batas harga dari potongan aktual yang bisa nol. |
| T05 | Memblokir | U1 94, 114. U3 151, 198. U4 50 | FR-003 B2–6 “jumlah stok akhir berbeda tetapi biaya sama”, FR-020 B7 “tarif baru sekali” | Aturan batal bila data berubah terlalu luas. Pada praktik, perubahan stok saja dengan harga, unit dan biaya hitungan tetap tidak membatalkan. Jika salah satunya berbeda saat penyelesaian, tolak tanpa efek dan minta persetujuan baru. Pergantian tarif saja setelah persetujuan tidak membatalkan. |
| T06 | Memblokir | U1 162–168. U2 95–99, 142–146. U3 159–161. U4 136–149 | GAME-547 “menyebut mutu minimal”, FR-077 B2 “tingkat lanjutan”, FR-083 B1 “menyerahkan seluruhnya” | `min-quality` opsional tanpa syarat. Wajibkan untuk barang bermutu saja. Nyatakan tingkat 1 untuk hasil lanjutan pada daftar, syarat dan konfirmasi. Perlihatkan pemilihan seluruh unit yang cocok dan langkah pemenuhan di situs, termasuk bila peminta sudah keluar. |
| T07 | Memblokir | U2 131–136. U4 155–166 | FR-024 B2 “menyatukannya kembali”, B4 “unit tidak menyatu”, FR-156 B2 “membuka kuncinya”, GAME-084 “tumpukan yang cocok” | Kedua kanal hanya menyediakan pemecahan. Sediakan penyatuan stok yang cocok dengan asal dan ikatan tetap. Di situs tunjukkan juga cara membuka kunci sukarela tanpa melepas ikatan. Penggabungan mutu FR-031 tetap ditunda. |
| T08 | Memblokir | U1 154. U3 126–127, 139 | GAME-283 “memperoleh mutu menurut `PELUANG_MUTU`”, FR-028 B6 “Produksi lintas profesi menerima keduanya” | Draf mengatakan mutu masukan terendah memengaruhi hasil. Hapus klaim itu. Tunjukkan syarat minimum alat lanjutan, cabang dan tahap yang sah. Bahan tidak bermutu. Alat hasil produksi mendapat undian per unit (FR-030 B1). |
| T09 | Memblokir | U1 103–105, 153–156. U2 81–89. U3 120–123, 130 | FR-073 B2–4 “resep graf di bawah tingkat keahlian”, FR-057 B2 “seluruh aksi gagal”, FR-074 B3 “tiap target bertambah satu” | Produksi dasar langsung berjalan meski tabel juga meminta konfirmasi massal. Batasi jalur langsung pada satu pelaksanaan dasar. Untuk Intermediate, pratinjau massal hanya bagi dasar dan lintas. Bedakan pelaksanaan dari unit hasil, jumlahkan biaya dan pemakaian, nyatakan satu jeda, satu peluang cerita dan satu hitungan per target. Jika alat habis sebelum pelaksanaan terakhir, batalkan semuanya. |
| T10 | Memblokir | U1 50–56, 142–148. U2 71–73. U3 82–92 | FR-007 B1 “akibat memakai kit”, B8 “tetap bisa dijawab tanpa kit”, OQ-129 “data pribadi, konfirmasi dan penolakan” | Menaruh pilihan yang bergantung pada isi tas di bawah hasil umum mengungkap kepemilikan kit. Pisahkan hasil umum dari pilihan pribadi. Pertahankan asal profesi, hak menjawab tiap cerita dan pilihan tanpa kit jika kit terakhir terpakai. Jelaskan ikatan bagi kelima profesi sebelum undian. |
| T11 | Memblokir | U2 109–114. U3 180–184. U4 105–106, 115–122 | FR-104 B3 “mengklaim kedua hak dalam urutan berbeda”, FR-068 B3 “profesi A saat klaim” | Satu tombol tanpa periode tidak membedakan dua hak siap. Pada kedua kanal tampilkan periode dan profesi penerima setiap hak harian, biarkan pemain memilih urutannya. Bedakan target hari ini dari hak lama. Klaim serentak atas hak yang sama hanya membayar sekali. |
| T12 | Memblokir | U1 126, 204. U3 75, 183–184. U4 115–122 | FR-106 B2–5 “satu pekerjaan graf”, GAME-700 “pada hari yang sama”, FR-107 B3 “saat klaim” | “Buat satu barang” mencakup resep tambahan Builder yang bukan kerja graf. Pekerjaan dasar pertama juga bisa terjadi setelah klaim lewat `/work`. Tampilkan ajakan hanya jika hak masih ada, cek ulang hari WIB, urutan dan profesi saat klaim. Bedakan hadiah ini dari hak harian yang tidak hangus. |
| T13 | Memblokir | U1 174, 223. U2 122–125, 175. U3 134–137. U4 180–186 | FR-108 B1–2 “koleksi bertambah satu entri”, FR-071 B3 “kelebihan di atas ambangnya tertahan” | Tidak ada tempat untuk memeriksa pencapaian ujian tiap profesi. Pisahkan EXP akun dari pencapaian, EXP profesi ujian, EXP yang dilepas dan sisa di 50. Sebutkan bahwa syarat level tiap resep tetap berlaku. Jangan membuka ujian 50. |
| T14 | Memblokir | U1 189. U2 101, 144–146. U3 57–58. U4 149, 306–308 | FR-153 B4–6 “di luar maintenance”, “hitung waktu tumpang tindih sekali”, “sebelum konfirmasi pertama” | Hak Tarik dalam pesan dan situs tampak tanpa syarat. Berlakukan untuk kedua jenis sisihan milik akun bebas pembatasan saat hanya fitur itu mati. Tampilkan sisa tenggat sampai kedua penghentian berakhir. Tunjukkan ketergantungan sebelum langkah pertama. |
| T15 | Memblokir | U3 205–213. U4 249, 267–270 | FR-152 B2 “tanpa mencabut penangguhan lain”, FR-118 B5–6 “setelah masa berakhir” | Pencabutan pembekuan belum tentu memulihkan akses. Beri tahu pembatasan mana yang berakhir. Bedakan putusan banding sebelum dan setelah masa habis. Jika dikabulkan, keluarkan pelanggaran dari hitungan, pertahankan riwayat dan pembatasan lain. |
| T16 | Memblokir | U4 256–270. U3 204, 206–208 | FR-116 B3–5 “akun tetap dibekukan”, FR-158 B4 “kasus keempat atau pelanggaran paling parah” | “Bila memenuhi syarat” belum membedakan dugaan, pelanggaran biasa dan eskalasi. Tampilkan pembekuan sambil menunggu Owner pada kasus keempat atau berikutnya dan kasus terparah terbukti sejak pertama. Jika kasus keempat atau berikutnya tidak diblokir, hitung 30 hari sejak putusan. |
| T17 | Memblokir | U2 21. U3 54. U4 49–50, 324–330 | SEC-009 B8–11 “hanya memakai satu kesempatan panel”, “menyebut sisa tunggu”, FR-149 B1 “pemakaian yang ditolak” | Pesan hanya menyebut command. Bedakan perubahan situs pemain yang berbagi jatah Discord dari perubahan panel dengan jatah terpisah. Beri sisa tunggu sesuai jalur. Baca situs dan panel tetap tersedia saat jatah habis. Command baca Discord tetap dihitung. |
| T18 | Kecil | U1 122, 125. U3 73–75 | FR-041 B3–4 “hak tetap pada pilihan pertama”, FR-068 B2 “hanya EXP pemain” | Nyatakan hak bonus sesuai keadaan saat pilihan berhasil, termasuk jika berganti profesi sebelum kerja dasar pertama. Pisahkan EXP quest pemula dan EXP pekerjaan dari dua pembayaran uang. |
| T19 | Kecil | U1 156. U2 183–187. U3 123, 190–193 | FR-055 B4–5 “perawatan tetap menunggu”, FR-054 B4 “hanya sisa kelompok itu” | Bedakan sisa penghitung biasa, hitungan perawatan dan kesiapan tiap kelompok. Jelaskan kapan paket yang sudah dipakai memberi tambahan dan hitungan perawatan kembali nol. Bedakan sumber tambahan pada hasil massal. |
| T20 | Kecil | U1 185–186. U3 61. U4 102–103 | FR-058 B2–3 “hanya jatah mingguan”, FR-059 B2–3 “sisa mingguan tetap” | Satu sisa dan satu waktu isi ulang bisa menyiratkan energi tersedia besok saat jatah mingguan habis. Tunjukkan jatah yang membatasi dan waktu tersedia menurut WIB. Sembunyikan jatah harian pada akhir pekan di situs juga. |
| T21 | Kecil | U1 247. U3 173–174. U4 108–109 | FR-084 B1–2 “pemberitahuan pemenuhan”, GAME-551 “untuk dirinya sendiri” | U1 menjanjikan kabar transaksi di Beranda. Sketsa hanya memuat barang laku. Bedakan hasil transaksi tersimpan dari pemberitahuan yang dapat dimatikan tiap penerima. Tunjukkan juga permintaan yang terpenuhi tanpa mengirim ulang DM. |
| T22 | Kecil | U2 122–125, 205. U4 155, 180–189 | GAME-003 “melalui profilnya”, FR-109 B1 “Melepas dan memasangnya kembali”, FR-157 B2 “hanya isi profil publik” | Ruang belajar situs hanya tampak di Tas. Beri akses dari profil sendiri. Nyatakan cara melepas gelar dan bedakan level akun dari level profesi. Batasi hasil pencarian dan respons langsung pada data publik. |
| T23 | Kecil | U3 26, 33–35, 207, 218 | FR-116 B5 “paling parah telah terbukti”, OQ-133 “memarahi perbuatan dan bukan orangnya” | Sapaan “Bodoh” menyerang orangnya. Hilangkan dari contoh dan pesan, arahkan teguran pada tindakan yang terbukti. Pertahankan syarat berat dan terbukti di aturan tertulis. |
| T24 | Kecil | U1 93, 95, 148. U3 51, 91–92 | FR-007 B6,15 “tepat pada batas”, FR-150 B6 “tidak terselesaikan otomatis”, SRS §8 “selama 15 menit” | Bedakan umur respons Discord dari hak menjawab. Setelah mulai ulang atau maintenance, tampilkan seluruh cerita yang masih sah lewat profil. Jika hak sudah selesai, tampilkan hasil aman atau bonus tertahan sesuai keadaan, jangan menyatakan tidak ada perubahan. |
| T25 | Kecil | U4 224–226, 248, 320 | FR-143 B9 “jumlah harga sebelum potongan”, FR-149 B1 “lintas server”, FR-148 B2 “kedua percobaan” | Isi keterangan cara hitung dengan periode WIB, pembagi aktif per profesi saat kejadian dan harga per unit tertimbang dari penjualan. Nyatakan cakupan statistik baca dan penolakan. Pada log, bedakan tahap, percobaan ulang dan satu perubahan aktual beserta rujukan kompensasi bila ada. |

### Jejak command dan halaman

Kolom tengah menyebut bagian yang sudah terwakili. “Lengkap” berlaku untuk alur UX yang diperiksa. Efek internal seperti pencatatan sekali, penguncian dan pemulihan tetap harus diuji pada fase pengujian. Kolom terakhir menyebut blok yang masih memerlukan langkah, hasil atau penolakan. Nomor P merujuk daftar penolakan di bawah.

| Command dan baris U2 | FR dan bagian yang terlihat | Kriteria yang masih kurang |
|---|---|---|
| `/start` 54–63 | FR-011, FR-016, FR-041, FR-102. Lima profesi, pembeli, aktivasi gratis, pembayaran bertahap dan lanjut langkah. | FR-011 B5–6, FR-041 B2–4, FR-068 B2 (T18). FR-016 B5 bila hadiah sudah cair (T12). |
| `/work` 65–74 | FR-002, FR-007, FR-017, FR-045, FR-058, FR-060, FR-062. Upah, dua EXP, hitungan dan jeda bersama. | FR-007 B3,5–8,14–16 (T10, T24, P02). FR-002 B1–3 perlu hasil hitungan yang bisa diperiksa sendiri. FR-058 B2–3 (T20). SEC-009 dibahas di bawah. |
| `/craft` 76–89 | FR-008, FR-025, FR-027, FR-028, FR-030, FR-035, FR-036, FR-042, FR-043, FR-046, FR-047, FR-048, FR-049, FR-051, FR-052, FR-053, FR-056, FR-057, FR-073, FR-074. Dua cabang, pratinjau asal, alat terakhir, hasil dan seri. | FR-008 B1, FR-045 B2, FR-053 B2–4 membedakan hasil tambahan Builder tanpa EXP, target graf atau cerita. FR-028 B3–6, FR-048 B1–2, FR-049 B1–3 (T08, P03). FR-036 B5, FR-057 B1–2, FR-073 B2–5, FR-074 B3–4 (T09). FR-046 B2–6 dan FR-056 B1–3 perlu bonus sesuai asal dan seri tiap alat tambahan. |
| `/market` 91–101 | FR-009, FR-013, FR-018, FR-019, FR-020, FR-032, FR-077, FR-078, FR-084, FR-153. Paket utuh, penawaran sendiri, penarikan dan DM. | FR-018 B4–5, FR-019 B1–2, SEC-008 B1–2 perlu saldo bebas akhir yang sama di kedua kanal. FR-020 B5–7, FR-077 B2, FR-078 B1,4–6 (T04–T06, P06–07). |
| `/quest` 103–114 | FR-009, FR-016, FR-102, FR-103, FR-104, FR-106, FR-107. Target, profesi tujuan dan hadiah awal. | FR-103 B1–3,5–7 membedakan kerja graf harian dari `/work`. FR-104 B1,3, FR-106 B2–5 dan FR-107 B1–3 (T11–12). |
| `/profile` 116–125 | FR-001, FR-010, FR-012, FR-013, FR-022, FR-059, FR-069, FR-109, FR-115. Profil sendiri, publik, cerita dan ruang belajar. | FR-012 B3, FR-069 B6, FR-071 B1, FR-108 B1–2 perlu progres per profesi, EXP tertahan dan pencapaian. FR-007 B8,15 (T24). |
| `/bag` 127–136 | FR-023, FR-024, FR-025, FR-026, FR-032, FR-036, FR-156. Identitas, kondisi, pemecahan dan kunci. | FR-024 B2–6 dan FR-007 B13 (T07). FR-023 B1–3, FR-032 B2, FR-156 B4 (P05). |
| `/request` 138–146 | FR-009, FR-020, FR-082, FR-083, FR-084, FR-087. Pemasangan, sisihan, pemenuhan dan penarikan. | FR-082 B1–4, FR-083 B1–4 (T04, T06, P08). FR-087 B1–5 membedakan barang yang keluar, jumlah kerja tercapai dan kuota. FR-153 B4 (T14). |
| `/shop` 148–158 | FR-021, FR-022, FR-079. Harga, jatah barang umum, kosmetik dan larangan alat. | FR-079 B2–4 (P10). FR-021 B1 perlu membedakan pengiriman ulang dari pembelian baru (lihat pertanyaan di bawah). |
| `/profession` 160–167 | FR-012, FR-021, FR-040, FR-041. Biaya, jeda pindah dan pemulihan progres. | FR-040 B4–6, FR-012 B3–4 (P01). FR-041 B4 mempertahankan bonus awal di profesi asal. |
| `/exam` 169–177 | FR-027, FR-043, FR-052, FR-060, FR-070, FR-071, FR-102. Ujian 25, dua pilihan cabang, masukan, energi dan lisensi. | FR-070 B6,8, FR-068 B4, FR-071 B2–4, FR-108 B1–2 (T13, P03). |
| `/workshop` 179–187 | FR-034, FR-054, FR-055, FR-061. Peningkatan dan aktivasi per kelompok tanpa jeda kerja. | FR-054 B2–6, FR-055 B2–5 (T19), FR-023 B1–3 bila stok tidak tersedia (P04). |
| `/practice` 189–197 | FR-002, FR-003, FR-004, FR-026, FR-061, FR-075. Harga, biaya hitungan, energi, konsumsi atau ikatan permanen dan EXP pemain. | FR-003 B2–6 (T04–05), FR-004 B1–3,7–8, FR-026 B3,5–6 dan FR-075 B3–4 (P07, P11). |
| `/settings` 199–206 | FR-010, FR-022, FR-084, FR-109. Bahasa, kosmetik, gelar dan kabar individu. | FR-109 B1–2 (T22, P12). FR-010 B1 dan GAME-004 memerlukan pilihan Indonesia awal dan Inggris per pembaca. Terjemahan menunggu U3 37. |
| `/report` 208–215 | FR-115, FR-116, FR-118. Formulir pribadi ke Owner walau akun dibekukan. | FR-118 B2,5–6 (T15, P13). FR-150 B4 berlaku selama OQ-137 terbuka. |
| `/help` 217–224 | U1 152, 197–205, FR-052 dan FR-069. Empat command awal, topik dan syarat pembukaan. | Lengkap untuk bantuan sesuai konteks. Tidak ada FR tersendiri. |

| Halaman dan baris U4 | FR dan bagian yang terlihat | Kriteria yang masih kurang |
|---|---|---|
| Beranda 94–129, 186 | FR-009, FR-058, FR-059, FR-060, FR-084, FR-103, FR-104, FR-106. Energi, jeda, langkah, klaim harian dan penjualan. | FR-009 B3, FR-104 B3, FR-058 B3, FR-084 B1–2 (T11, T20–21). OQ-138 masih terbuka. |
| Pasar dan papan 132–149 | FR-009, FR-018, FR-019, FR-020, FR-077, FR-078, FR-082, FR-083, FR-087, FR-153, FR-155. Rincian pembelian, dua daftar aktif dan Tarik. | FR-020 B5–8, FR-077 B2, FR-082 B1–2, FR-083 B1–4, FR-087 B1–5, FR-153 B4–5 (T04–06, T14, P06–09). |
| Tas 151–168 | FR-009, FR-023, FR-024, FR-026, FR-032, FR-036, FR-156. Rincian, penjualan, pemecahan dan kunci. | FR-024 B2–6, FR-156 B2 (T07). FR-026 B7–8, FR-156 B1,3–4 (P05). |
| Toko 170–172 | FR-021, FR-022, FR-079. Harga, kepemilikan dan jatah. | FR-021 B1, FR-079 B1–3 perlu konfirmasi pembelian, total, jatah dan akibat penolakan seperti U3 170–172 (P10). |
| Profil 174–189 | FR-001, FR-009, FR-010, FR-012, FR-022, FR-069, FR-084, FR-109. Level akun, profesi dan pengaturan sendiri. | FR-010 B2, FR-108 B1–2 dan FR-109 B1–2 (T13, T22). |
| Cari pemain 186–189 | FR-157. Nama, hasil dan keadaan kosong. | FR-157 B1–3 perlu semua kecocokan, tautan masing-masing ke profil yang benar dan pembatasan data meski akses langsung. Foto masih bersyarat. |
| Ringkasan 195–218 | FR-143 B1–2, FR-158. Kasus menunggu, uang beredar dan arus terpisah per hari. | Lengkap untuk ringkasan. Batasi masing-masing data sesuai SEC-003. |
| Ekonomi 220–228 | FR-143. Pemain aktif, pendapatan dan harga, nol terpisah dari ketiadaan data. | FR-143 B3–4,6–10 (T25). FR-044 dan FR-072 menguji keseimbangan di Phase 7, tanpa kewajiban layar baru (U1 241). |
| Pemain 230–250 | FR-005, FR-006, FR-115, FR-119, FR-120, FR-123, FR-145, FR-146, FR-149, FR-151, FR-152. Nama atau ID, ledger hanya baca, statistik, pembatasan dan koreksi. | FR-005 B4, FR-006 B2,6–8,10, FR-120 B1–4, FR-123 B2,4, FR-145 B1–3, FR-146 B1–2, FR-149 B1, FR-152 B2–3 (T01–02, T15, T25). |
| Kasus 252–270 | FR-006, FR-115, FR-116, FR-117, FR-118, FR-158. Berkas kasus, pemeriksaan, keputusan dan tautan koreksi. | FR-116 B3–6, FR-117 B1,4 untuk penarikan keduanya dan transaksi lunas tetap utuh. FR-118 B5–6 dan FR-158 B2–5 (T02, T15–16). |
| Quest Onee-sama 272–281 | FR-006, FR-085, FR-086, FR-087, FR-155. Pasang, batalkan, hadiah maksimum, kuota dan tenggat. | FR-085 B1–6, FR-086 B1–2,4,9, FR-087 B5–8, FR-155 B2–3 (T03, P15). Pembatalan mempertahankan hadiah yang sudah diterima. |
| Server 283–291 | FR-006, FR-148, FR-154. Persetujuan, pencabutan dan akibat pada pemain. | Lengkap bersama U3 214–216. FR-154 B2–3 tetap mengharuskan bot keluar meski pesan gagal. |
| Fitur 293–312 | FR-006, FR-150, FR-153. Dua kontrol berbeda, dampak dan status. | FR-150 B4–7, FR-153 B3–6 (T14). Selesaikan aksi berjalan sekali. Jeda, sanksi dan periode terus berjalan. |
| Pengaturan 314–316 | FR-144 B1,4. Hanya baca. FR-147 dibatasi pada Owner tanpa halaman peran (U4 38). | Lengkap untuk tampilan. FR-147 B3 pengganti dan SEC-003 tetap menuntut penolakan pemberian hak tanpa izin. |
| Log 318–320 | FR-119, FR-148. Pelaku, tindakan, sasaran, hasil, alasan dan saringan. | FR-148 B1–3 (T25), SEC-005 dan SEC-006. Jangan kirim catatan setelah kewenangan dicabut. |

**Halaman publik tambahan.** Landing page (U4 73–92) lengkap untuk penjelasan dua syarat undangan FR-154 B1–2, cara bermain dan masuk. Kegagalan undangan memakai U3 214–215.

### Penolakan yang belum tertampung di OS-UX-003

Daftar ini mengelompokkan sebab yang belum punya kunci yang sesuai. Jika ada kunci dekat, kolom terakhir menjelaskan batas pemakaiannya. Satu kunci dapat melayani beberapa sebab selama teksnya tepat. Penolakan yang sudah cocok dengan pesan umum, misalnya saldo kurang, jeda, sesi berakhir atau akses panel tanpa izin, tidak dihitung lagi. Penolakan internal tanpa tindakan antarmuka tetap masuk audit. Nama kode kesalahan menunggu Phase 8.

| No. | Sumber | Penolakan yang perlu dijelaskan | Baris U3 yang diperiksa dan batasnya |
|---|---|---|---|
| P01 | FR-011 B5, FR-012 B4, FR-040 B4–6 | Pilihan awal atau perpindahan lain menang di server lain, pekerjaan lama meminta profesi yang sudah tidak aktif. | 63, 71–76, 185–187. Pemain sudah punya profesi. Arahkan ke profesi aktif tanpa menjanjikan pilihan gratis lagi. |
| P02 | FR-007 B3,5,8, FR-046 B4 | Builder belum memilih bahan, kit habis saat menjawab, atau kit dipilih pada cerita graf. | 85–92. Pilihan Builder dan hasil gagal undian berbeda dari penolakan sebelum undian. Jika cerita masih terbuka dan akun bebas, pertahankan pilihan sah. |
| P03 | FR-007 B4,9,12, FR-027 B2, FR-028 B3–4, FR-034 B1, FR-035 B2, FR-048 B1, FR-053 B4, FR-070 B6, FR-043 B3 | Salah cabang bahan atau alat, tahap tak terbukti, barang dagang Builder sebagai masukan, bahan kit untuk resep terlarang, hasil jadi menggantikan pekerjaan ujian (FR-043 B3). | 124–139, 157. Daftar sebab 139 terbatas. Penolakan khusus pekerjaan lanjutan keliru bila masalah terjadi pada produksi lintas atau resep tambahan. |
| P04 | FR-008 B6, FR-036 B4–5, FR-057 B2, FR-073 B3, FR-034 B2–3, FR-023 B2–3 | Resep tidak boleh massal, sisa pakai tidak cukup untuk seluruh rangkaian, peningkatan atau paket perawatan sudah tidak tersedia. | 125, 130, 188–193. Batas jumlah bukan sisa daya tahan. Bedakan barang habis dari bengkel belum memenuhi syarat. |
| P05 | FR-023 B1–3, FR-024 B1,3–6, FR-026 B8, FR-032 B2, FR-036 B7, FR-156 B4 | Jumlah tidak bulat positif, melebihi stok bebas, pecahan tumpukan tidak sah, stok tidak cocok, unit habis atau bukan milik pelaku, alat praktik hendak dipakai lagi. | 50, 156–158, 195. Pemilik tombol berbeda dari pemilik barang. Pesan ikatan hanya menjelaskan larangan jual atau serah. |
| P06 | FR-018 B4, FR-020 B5, FR-077 B2, FR-078 B1, FR-082 B1, GAME-547 dan pengecualian GDD | Harga pecahan, beli sebagian paket, tingkat belum dibuka, mutu minimal wajib belum diisi, bayaran permintaan tidak melampaui biaya penuh. | 146, 151–155, 159–166. Harga pecahan bisa di atas biaya. Gunakan 154 untuk harga rendah jika menyebut biaya penuh, sesuaikan untuk bayaran. |
| P07 | FR-004 B3,7–8, FR-078 B5–6, GAME-807 | Pihak lain dibatasi atau penarikan kalah oleh transaksi yang sudah selesai. | 59, 150–152, 164, 198. Jangan menyatakan akun pemohon dibekukan, membuka sanksi mitra atau menjanjikan pengembalian. Nyatakan tindakan tidak dapat diselesaikan dan arahkan ke hasil terbaru. |
| P08 | FR-020 B8, FR-083 B3–4 | Pemasok lain sudah memenuhi, permintaan ditarik atau tenggat tercapai saat penyerahan. | 162–166. Barang bisa cocok tetapi permintaan sudah tutup. Tidak ada penyerahan atau pembayaran baru. |
| P09 | FR-079 B3, FR-087 B1–5 | Owner mencoba ikut, barang bukan buatan pemain, hitungan kerja graf kurang, permintaan Owner dibatalkan atau kedaluwarsa. | 163, 165, 167–171. Bedakan penyerahan dari pekerjaan. Kabar kuota penuh tidak sesuai untuk pembatalan. |
| P10 | FR-079 B2,4, FR-087 B7 | Permintaan melebihi sisa jatah positif, menjual ke sistem di luar permintaan Owner atau mencoba membeli hadiah khusus Owner. | 170–172. “Sudah habis” hanya benar saat sisa nol. Kedua jalur terlarang tidak memerlukan tombol baru. |
| P11 | FR-026 B3,5–6, FR-075 B3 | Quest pemula belum selesai, unit tidak disetujui, asal tidak sah, profesi sama, penawaran sendiri atau bukan satuan, alat tak layak. | 153, 194–198. Penawaran bisa tetap sama tetapi tidak layak. Bedakan juga perubahan biaya hitungan akibat stok dari perubahan barang. |
| P12 | FR-103 B2, FR-104 B1, FR-106 B3,5, FR-109 B2 | Pekerjaan tidak dihitung untuk target graf, hari klaim sudah berganti, rangkaian tujuh hari selesai, gelar belum diperoleh. | 53, 180–184. Pengulangan yang sama bisa memakai 53. Untuk hari baru gunakan 183 dengan tanggal yang tepat. Setelah hari ketujuh jangan meminta pemain bekerja untuk hadiah berikutnya. |
| P13 | FR-116 B2, FR-118 B2,5–6, FR-152 B2–3 | Tindakan saat penangguhan masih aktif, pengajuan banding baru tanpa penangguhan aktif, akses masih terbatas setelah satu pembatasan berakhir. | 59, 204–213. Pemberitahuan putusan bukan penolakan pengajuan. Banding lama tetap ditinjau. |
| P14 | FR-006 B1–2,6–8,10, FR-120 B2, FR-123 B4, FR-146 B2, SEC-004 B2 | Konfirmasi pertama belum sah, pelaku atau tindakan tidak cocok, persetujuan Owner tidak ada atau berbeda, bukti kurang, selisih sudah pulih, saldo atau stok tidak cukup. | 230–234. Data sasaran bisa tetap sama. Bedakan kegagalan persetujuan dari kekurangan yang mencegah koreksi penuh. |
| P15 | FR-085 B5, FR-086 B2,9, FR-087 B8, FR-155 B2 | Hadiah uang di bawah acuan, anggaran tidak cukup, hadiah terlarang atau upaya menyunting permintaan aktif. | 230–235. Sebutkan syarat yang gagal tanpa menyatakan anggaran terpakai. |
| P16 | FR-115 B1, FR-116 B6, FR-158 B4 | Bukti atau urutan tidak memenuhi syarat untuk menjatuhkan sanksi atau memblokir permanen. | 204–208, 232–234. Owner dapat berwenang tetapi kasusnya tidak memenuhi syarat. Status tetap. |
| P17 | SEC-001 B2, SEC-009 B8–11, FR-157 B2 | Bertindak sebagai akun lain, meminta data privat pihak lain, atau perubahan situs pemain maupun panel melampaui jatah. | 50, 54, 224–226, 234. Jangan mengungkap data. Pesan waktu tunggu perlu konteks situs atau panel, bukan command berikutnya. |

### Lima tafsir Claude

| Tafsir dan lokasi | Penilaian | Dasar dan batas |
|---|---|---|
| Kerja lagi memakai jatah (U1 97) | Masuk akal sebagai usulan, belum eksplisit. | SEC-009 B6–7 dan OQ-121 membebaskan jawaban cerita dan kelanjutan command terbuka. Kerja lagi dan Buat lagi memulai pekerjaan baru setelah hasil akhir. Pastikan klasifikasinya, termasuk klik ganda, sebelum membebankan jatah. |
| Keluhan dan banding tetap masuk saat maintenance (U2 215, 237–241) | Bertentangan jika diterapkan sekarang. | FR-150 B4 menolak aksi pemain baru pada kedua kanal. FR-118 B2 dan GAME-822 membahas pembekuan akun. Selama OQ-137 belum menghasilkan perubahan resmi, gunakan `umum.maintenance`. Panel Owner tetap tersedia sesuai izin. |
| Hasil umum setelah respons pribadi `/work` (U1 58, 193) | Sesuai OQ-129 dengan syarat. | SRS §8 baris 2531 membatasi respons awal dan tindak lanjut. Menurut [dokumentasi Discord tentang tindak lanjut](https://docs.discord.com/developers/interactions/receiving-and-responding#create-followup-message), tindak lanjut langsung setelah penundaan pribadi dapat memperbarui respons pribadi yang sama. Selesaikan respons pribadi dahulu, lalu kirim keberhasilan sebagai pesan umum terpisah. Penolakan tetap pribadi. Uji kelayakan di Phase 5. |
| Hadiah tujuh hari di situs (U4 122–129) | Belum diputuskan. | GAME-001 mengizinkan klaim quest. GAME-705 merinci harian dan mingguan. GAME-699–704 dan FR-106 tidak menetapkan kanal hadiah tujuh hari. Pertahankan informasi dan arahkan ke `/quest` tanpa mengaktifkan klaim situs sampai OQ-138 diputuskan. |
| Tanpa tawaran banding pada blokir permanen (U2 213, U3 208, 218) | Sesuai lingkup saat ini. | GAME-822 dan FR-118 B2 memberi jalur banding untuk penangguhan. GAME-819, GAME-821 dan FR-117 membedakan blokir permanen. Tidak ada dasar menawarkan banding baru atas blokir. Jangan membatalkan banding penangguhan yang sudah masuk hanya karena masanya lewat. |

### OPEN QUESTION untuk ditinjau

OQ-135 sampai OQ-138 tetap terbuka. Berikut pertanyaan tanpa ID untuk ditinjau Claude sebelum pencatatan di register. Tidak ada keputusan baru.

| OPEN QUESTION | Konteks | Memblokir | Pilihan | Dampak |
|---|---|---|---|---|
| Apakah tombol yang memulai pekerjaan baru setelah hasil akhir dihitung seperti command? | U1 97, SEC-009 B6–7, OQ-121 | Tidak untuk Phase 5 | Hitung aksi baru atau kecualikan tombol tersebut. | Perlakuan berbeda mengubah sisa jatah lintas kanal. |
| Apakah pembelian baru kosmetik yang sudah dimiliki harus ditolak? | U2 155, U4 172, FR-021 B1, FR-022 B1, GAME-060 | Tidak untuk Phase 5 | Tolak pembelian baru atau pertahankan status kepemilikan saja sampai aturan ditetapkan. | Pengiriman ulang tidak boleh mendebit dua kali. Pembelian baru belum diatur oleh blok itu. |
| Bagaimana menanggapi pemilihan profesi yang sudah aktif? | U2 167, FR-040 B1–4, GAME-203–204 | Tidak untuk Phase 5 | Tampilkan status aktif tanpa menawarkan pindah atau nyatakan penolakan eksplisit. | Jangan menyimpulkan adanya biaya atau jeda baru dari pilihan yang sama. |

### Teks entri HANDOFF

```md
### 2026-12-31 21:22 — Codex — TASK-058 pemeriksaan draf UX 0.2
- Instruksi: brief TASK-058 dari Claude
- Dikerjakan oleh Codex: memeriksa 100 FR, 16 command, 15 halaman setelah login dan halaman publik, serta menilai lima tafsir. Claude menulis draf dan brief. Ada 17 temuan memblokir, 8 kecil dan 17 kelompok penolakan tanpa pesan yang sesuai.
- Berkas berubah: [TASK-058](tasks/TASK-058-periksa-draf-ux.md#hasil-diisi-pelaksana) dan `docs/ai/HANDOFF.md`. Keempat draf tetap utuh.
- Keputusan / OQ baru: belum ada keputusan. Tiga pertanyaan dalam Hasil menyangkut jatah tombol aksi baru, pembelian ulang kosmetik dan pemilihan profesi aktif. OQ-135 sampai OQ-138 tetap terbuka.
- Berikutnya: Claude meninjau temuan dan memperbaiki draf, terutama persetujuan koreksi, tarif dan hak klaim. Hasil lokal belum dikirim ke `claude/task-058-periksa-ux`.
```

## Tinjauan Claude (2026-12-31)

Diterima sebagai masukan untuk perbaikan draf. Tinjauan ini memeriksa contoh, bukan seluruh 25 temuan.

- T05, T06, T08 dan T10 dicocokkan langsung dengan draf dan acuannya, dan masalahnya memang ada. Keempat draf tidak berubah.
- Banyak temuan "Memblokir" berarti draf belum cukup rinci, bukan aturannya salah. Label itu berlaku untuk draf UX, bukan untuk Gate 4.
- Penulis draf memutuskan perbaikannya. Tafsir banding saat maintenance (OQ-137) dan hadiah tujuh hari di situs (OQ-138) tetap menunggu PO.
- Penghitungan jatah oleh tombol "Kerja lagi" sebaiknya masuk register, karena menyentuh SEC-009.
