# TASK-070: Simulasi ekonomi rilis pertama selama 180 hari

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting untuk laporan
- Status: Done

## Fase dan batas
Fase aktif: Phase 7 dalam jendela desain bersama. "Phase 7: Menulis angka ekonomi di kode atau konfigurasi, menjanjikan besaran reward" dilarang sebelum selesai. Skrip ini alat bantu, bukan kode produk.

## Tujuan
Menentukan satu susunan angka untuk rilis pertama yang menjaga uang tetap stabil selama 180 hari, dengan Builder menjual sedikitnya 60% barangnya dan setiap profesi berguna. Simulasi lama belum dapat menjawabnya. Semua pemain dimulai dengan 300 satuan, jumlah pemain tetap, pembelian galeri ikut dihitung dan penjualan selalu per satuan.

## Dokumen input (baca, jangan diringkas ulang)
- `docs/06-economy/OS-ECO-001_Economy-Design-Document.md` §1 sampai §4
- `docs/06-economy/OS-ECO-002_Faucet-Sink-Model.md`
- `docs/06-economy/OS-ECO-003_Simulation-Framework.md` §2 sampai §4
- `drafts/simulasi-ekonomi/builder-inti/`: `model.mjs`, `barang.mjs`, `uji.mjs`, `jalan.mjs`, `beku.json` (objek K)
- `docs/02-gdd/OS-GDD-001_Game-Design-Document.md` §Pengecualian rilis pertama

Jangan membaca ulang laporan TASK-021 sampai TASK-060. Hasil yang diperlukan sudah ada di OS-ECO-003.

Catatan pelaksanaan: folder ini salinan cabang `claude/phase7-ekonomi` tanpa metadata Git. Jangan menjalankan Git dan jangan mengubah HANDOFF meski kriteria selesai atau perintah umum memintanya. Tulis teks entri HANDOFF di Hasil. Claude yang membuat cabang hasil. `periksa.mjs` harus mengulang validasi dan gagal bila hasilnya berbeda.

## Batasan
- Salin model `builder-inti` ke folder baru dan ubah seperlunya. Jangan mengubah folder lama.
- Skala uang 10 Rosa Coins per satuan lama. Semua uang bilangan bulat. Potongan dibulatkan ke atas.
- Ubah enam hal pada model:
  1. Permainan dibuka dengan uang nol. Uang pertama berasal dari quest pemula dan hadiah tujuh hari.
  2. Pemain bertambah. Mulai 30 pemain, lalu masuk bertahap sampai 50 atau 100 pada hari 60. Sebanyak 5% pemain berhenti tiap empat pekan dan diganti pemain baru. Uang pemain yang berhenti tetap ada, tetapi tidak dihitung sebagai uang pemain aktif.
  3. Profil kasual, reguler dan intensif 40%, 40% dan 20%, dengan energi menurut OS-ECO-002 §1.
  4. Penjualan paket. Bandingkan satuan dengan paket sampai lima unit.
  5. Tidak ada galeri, sketsa, latihan, pameran, perbaikan dan boss. Praktik tetap ada. Umur alat 10, cerita 10%.
  6. Toko, kosmetik dan biaya pindah menjadi pembelian pilihan. Uji tanpa pembelian pilihan sebagai keadaan terburuk.
- Semua level profesi dibatasi 50 dan ada satu ujian pada level 25. Pakai kurva EXP dari OS-ECO-001.
- Tahap 1, penalaan, lima benih: ubah satu hal per kali dari kandidat utama. Bandingkan bentuk dan besar potongan (ECO-014), upah Intermediate (ECO-010), modal awal (ECO-011 dan ECO-013), acuan uang per pemain aktif dan acuan tetap (ECO-015), serta bonus berisiko (ECO-041). Jangan menguji seluruh kombinasi.
- Bila kandidat utama gagal, paling banyak dua putaran perbaikan. Setelah itu laporkan syarat yang tidak tercapai.
- Tahap 2, validasi: bekukan satu rancangan, lalu jalankan satu kali dengan sepuluh benih baru, dua ukuran dan minat praktik 25% serta 65% (40 pasar). Jangan menala ulang setelahnya.
- Sertakan satu uji akun tambahan: 10% akun hanya bekerja dan memindahkan uangnya lewat pembelian mahal (ECO-101 dan ECO-102). Laporkan keuntungan akun utama dibanding pemain reguler.
- Setiap perintah selesai dalam beberapa menit. Jalankan beberapa bagian sekaligus bila memori laptop cukup, seperti `jalan.mjs`.
- Berhenti dan catat keadaan bila kuota Codex mendekati 95%.
- Angka hasil tetap usulan. Jangan mengubah GDD, SRS, OS-ECO atau register.

## Output yang diharapkan
- `drafts/simulasi-ekonomi/rilis-pertama/`: model, parameter, `beku.json`, hasil ringkas `hasil.json` tanpa arsip besar, dan `periksa.mjs` yang mengulang validasi.
- `drafts/simulasi-ekonomi/rilis-pertama/HASIL.md`, paling banyak dua halaman, berisi:
  - angka yang disarankan dan alasannya;
  - tabel syarat OS-ECO-003 §4 dengan jumlah pasar yang lulus;
  - uang masuk dan keluar per hari menurut jenis serta perbandingannya untuk tiga profil;
  - saldo median, persentil 90 dan bagian 10% teratas pada hari 30, 90 dan 180;
  - bahan yang paling sering habis dan apakah itu menghambat pemain;
  - usulan `PELUANG_MUTU` dari laju pembuatan alat;
  - keadaan yang membuat rancangan gagal.

## Kriteria selesai
- [x] Jumlah uang akhir sama dengan uang masuk dikurangi uang keluar pada setiap pasar
- [x] Hasil sama saat dijalankan dua kali dengan benih yang sama
- [x] Kesembilan syarat OS-ECO-003 §4 dilaporkan, termasuk yang gagal
- [x] Uji tanpa pembelian pilihan dan uji paket dilaporkan
- [ ] HANDOFF diperbarui (teksnya ada di Hasil, dimasukkan saat cabang digabung)

---

## Hasil (diisi pelaksana)

Codex menyelesaikan simulasi pada 2027-01-01. **0/40 pasar lulus**, sedangkan OS-ECO-003 §4 meminta 36. Seluruh pasar memenuhi syarat penjualan kelima profesi dan kemampuan membeli bahan. Sebanyak 35 pasar memenuhi syarat waktu ke level 25. Lima syarat lain gagal di semua pasar. [Laporan](../../../drafts/simulasi-ekonomi/rilis-pertama/HASIL.md) memuat kesembilan batas dan hasilnya.

### Berkas dan bukti

- Perubahan mencakup brief ini dan `drafts/simulasi-ekonomi/rilis-pertama/` berisi `model.mjs`, `barang.mjs`, `parameter.json`, `uji.mjs`, `jalan.mjs`, `beku.json`, `hasil.json`, `periksa.mjs` dan `HASIL.md`. Salinan model memakai graf resep lama lewat `../builder/resep.mjs` serta parameter lama di folder saudara. Jalankan dari dalam repositori.
- Dengan Node 24.18.0 di folder hasil, Codex menjalankan `node jalan.mjs awal`, lalu mode `putaran1`, `putaran2`, `beku` dan `validasi` secara berurutan. Lima benih × dua ukuran × dua minat untuk tiap pembanding. Satu faktor berubah per pasangan. Bandingkan `tetapSatuan` dengan `tetap10`. Dua putaran hanya menaikkan persentase potongan. Pembekuan menutup penalaan. Tidak ada penyesuaian setelah validasi.
- Untuk mengulang, jalankan **`node periksa.mjs`**. Hasil identik untuk 40 pasar baru, dua kontrol masing-masing 20 pasar pada benih penalaan dengan tarif beku dan satu uji akun tambahan terpisah. Skrip mencocokkan parameter, ringkasan dan sidik hasil per kelompok. Perubahan 1 RC pada salinan `hasil.json` di memori membuat pemeriksaan gagal. Setiap hari model memeriksa saldo seluruh akun, termasuk akun yang berhenti. Setiap pasar juga memenuhi neraca akhir, hitungan unit penjualan dan jatah energi.

### Asumsi simulasi

- Pasar mulai Senin dengan 30 pemain, bertambah linear hingga hari 60. Lima profesi berimbang saat masuk. Profil kasual/reguler/intensif 40/40/20%. Kasual memakai dua energi sehari. Reguler menghadiri tiap sesi dengan peluang 88% (2+1+1 aksi hari kerja, 1+1 saat akhir pekan). Intensif memakai 24 per pekan penuh. Penggantian 5% berlangsung setiap 28 hari mulai hari 34 agar ada angkatan hari 90. Sisa pecahan dibawa ke putaran berikutnya. Pengganti mewarisi profil dan profesi awal slot, tanpa uang, EXP atau stok. Akun aktif berarti belum berhenti.
- GAME-064 menghitung semua saldo saat pekan dibuka. Ambang 115% memakai acuan per pemain aktif atau pembanding tetap 50.000 RC. Potongan sekali per harga paket, dibulatkan ke atas. Harga tawaran memperhitungkan biaya bahan, sepersepuluh harga alat per pakai, upah dan potongan penuh. Harga dasar tawaran minimal 20/30/40 RC untuk hasil 3/2/1 unit mengikuti skala lama. Penjual memperbarui penawaran setelah 72 jam. Bahan dan kit berpeluang 50% ditawarkan dalam paket utuh hingga lima dari hasil satu resep. Sisanya satuan. Praktik hanya membeli satuan dari profesi lain dan mengutamakan pemasok dengan neto rendah.
- Model memilih `work` saat saldo di bawah 50 RC atau dengan peluang 30%, lalu juga saat produksi dan praktik batal. Batas stok, minat praktik dan asumsi bahwa pemain menghabiskan energi sangat memengaruhi hasil. Permintaan Onee-sama membayar pekerjaan graf dengan plafon 500 RC per 50 pemain per pekan. Peluang mencoba Toko 10% per hari hadir, kosmetik 8% dan pindah 1% per pekan jika mampu. Pindah hanya setelah mencapai level 25 dan jeda tujuh hari. Ini perilaku sintetis.
- Kurva profesi memakai ambang kumulatif `floor(32 × level² / 5)`. EXP berlebih tetap tersimpan di gerbang 25 dan batas 50. Model memberi 150 EXP untuk pekerjaan ujian L1. Pemain memilih risiko bila nilai harapannya lebih tinggi. Semua alat berumur sepuluh pemakaian. Usulan mutu belum diuji.
- Neto pembanding menghitung penjualan setelah potongan dikurangi biaya unit terpakai dan aus, termasuk biaya produksi yang belum laku. Beginner memakai lintas profesi termasuk resep tambahan Builder, Intermediate memakai L1 di luar ujian. Sampel kosong gagal. Selisih memakai seluruh produksi per energi, termasuk ujian. Rasio arus empat pekan mengecualikan quest pemula dan uang tujuh hari. Waktu angkatan memakai median hari sejak masuk, termasuk hari masuk. Yang belum mencapai 25 diberi nilai 181. Angkatan hari 90 hanya tiga orang di pasar 50 pemain dan lima orang di pasar 100 pemain.
- Uji ECO-101/102 memasangkan satu akun tambahan dengan satu reguler per sepuluh slot. Sesudah pekerjaan dasar wajib, akun tambahan hanya menjalankan `work`, mengambil hadiah dan membeli satu barang akun utama seharga seluruh saldonya tiap akhir pekan atau hari terakhir bila ada satuan yang harganya kurang dari separuh saldo. Akun tambahan memperoleh 4.760 RC modal kumulatif, termasuk pengganti. Sebanyak 24.442 RC masih tersimpan di akun tambahan aktif. Perbandingan saldo tidak mengisolasi efek transfer.

### OPEN QUESTION dan risiko

Tidak ada OQ baru. OQ-160–162 tetap terbuka. Tarif 40% pun gagal menyeimbangkan arus. Jangan menetapkan angka rilis dari hasil ini. Claude belum meninjau hasil dalam sesi terpisah. GDD, SRS, OS-ECO, register dan model lama tidak berubah.

### Teks entri HANDOFF untuk Claude

```md
### 2027-01-01 01:50 — Codex — Phase 7, simulasi ekonomi rilis pertama
- Instruksi: brief TASK-070 dari Claude
- Dikerjakan oleh Codex: penalaan lima benih, dua putaran perbaikan, pembekuan, validasi 180 hari dan uji akun tambahan. Hasil 0/40 memenuhi sembilan syarat, 40/40 memenuhi target penjualan Builder. Pengulangan identik, neraca cocok.
- Berkas berubah: [TASK-070](tasks/TASK-070-simulasi-ekonomi-rilis-pertama.md#hasil-diisi-pelaksana) dan [simulasi rilis pertama](../../drafts/simulasi-ekonomi/rilis-pertama/HASIL.md).
- Keputusan / OQ baru: tidak ada. OQ-160 sampai OQ-162 tetap terbuka.
- Berikutnya: Claude meninjau hasil dan asumsi pemakaian energi sebelum TASK-071.
```

## Tinjauan Claude (2027-01-01)

Diterima sebagai hasil gagal: 0 dari 40 pasar memenuhi kesembilan syarat. `periksa.mjs` dijalankan ulang dan hasilnya identik. Berkas lain tidak berubah.

Claude mencurigai kegagalan itu berasal dari asumsi model, karena 61% aksi `work` pada validasi hanya menggantikan produksi atau praktik yang batal. Tiga asumsi diubah satu per satu pada 20 pasar penalaan (benih `latih`), dengan potongan 15% dan 40%:

| Perubahan sementara | Lulus semua | Rasio saldo hari 180/60 (15% dan 40%) |
|---|---:|---|
| Tanpa perubahan | 0/20 | 2,75 dan 2,54 |
| Batas stok pasar 7/2 dinaikkan sampai 100/20 | 0/20 | Tidak dicatat. Syarat rasio tetap 0/20 |
| Batas barang sendiri yang belum laku dilonggarkan lima kali | 0/20 | 2,76 dan 2,54 |
| Energi hangus bila produksi batal, tanpa beralih ke `work` | 0/20 | 2,10 dan 1,90 |

- **Kesimpulannya bertahan.** Uang tetap tumbuh sekitar dua kali lipat walaupun `work` pengganti dihapus seluruhnya. Potongan pasar saja tidak cukup, karena keluar/masuk hanya 21% sampai 36%.
- **Tarif 40% jangan dipakai.** Tarif itu membebani perdagangan dan tetap gagal.
- **TASK-071 perlu mengubah susunan, bukan menala angka lagi.** Menurut Claude, pilihan yang layak diuji lebih dahulu ialah upah `work` yang turun setelah beberapa kali sehari, dan pengeluaran rutin yang diinginkan pemain di luar pasar. Keduanya mengubah aturan, sehingga memerlukan keputusan PO dan CR.
- **Syarat perputaran dan selisih penghasilan perlu ditinjau.** Keduanya gagal di 40/40. Perputaran dibagi saldo yang terus membesar, jadi nilainya ikut turun akibat uang yang menumpuk.
- Uji akun tambahan hanya satu pasar. Kelebihan 27% belum dapat dipakai sebagai angka pasti.

## Tinjauan kedua Claude (2027-01-01)

- Pengulangan `periksa.mjs` di mesin lain memberi hasil identik.
- Kegagalan syarat perputaran berasal dari rumus yang keliru, akibat kalimat brief Claude yang tidak tegas. Dengan rumus OQ-022, 19 dari 20 pasar penalaan lulus.
- Selisih penghasilan sebagian berasal dari batas stok model yang sama untuk 50 dan 100 pemain.
- Penumpukan uang tetap nyata setelah syarat diperbaiki. Upah yang turun setelah beberapa kali sehari, usulan pada tinjauan pertama, ikut disaring dan gagal di 20 dari 20 pasar.
- Rincian, usulan syarat dan calon perbaikan ada di OS-ECO-003 §5.
