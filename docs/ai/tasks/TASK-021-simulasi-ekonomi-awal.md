# TASK-021: Simulasi ekonomi awal

- Dibuat oleh: Claude
- Tanggal: 2026-12-27
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting (ringkasan), antislop-code (skrip)
- Status: Done

## Instruksi PO (2026-12-27 14:24 UTC)
"Ok kita akan memulai simulasi ekonominya, karena tokenmu sudah mau habis, khusus untuk saat ini, lempar semua pekerjaan ke Astra, tugasmu menghemat token saja untuk percakapan ini, proses pekerjaan berikan semua ke Astra"

Seluruh pekerjaan, termasuk pemeriksaan dan ringkasan, dikerjakan Codex. Jangan membaginya lagi. Claude hanya meneruskan hasil.

## Fase dan batas
Fase aktif: Phase 2. GDD belum disahkan. Ini eksplorasi (RULEBOOK §3: eksplorasi dan catatan boleh, keputusan dan implementasi tidak). Semua angka berstatus USULAN, bukan baseline dan bukan hasil Phase 7.

## Tujuan
1. Menguji apakah uang dan barang berputar sehat antara Miner, Blacksmith, Jewelcraft, Alchemy dan Builder.
2. Mencari angka awal beserta rentang amannya untuk upah `work` per tingkat keahlian, potongan pasar, dan batas total hadiah per event.

## Dokumen input
- `docs/02-gdd/OS-GDD-003_Source-Sink-Inventory.md` (mulai dari sini), `docs/02-gdd/OS-GDD-002_Rule-Index.md`, lalu bab `docs/02-gdd/` yang relevan
- `docs/01-product/OS-LOOP-001_Core-Loop-Document.md`, `docs/01-product/OS-LOOP-002_Job-Ecosystem-Map.md`
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md` (OQ terkait ekonomi, termasuk OQ-022)

## Batasan
- Bekerja hanya di worktree ini. Jangan menyentuh checkout utama `H:\Project\AI Based\Claude\Onee-sama` atau worktree lain.
- Jangan mengubah GDD, dokumen loop, register atau RULEBOOK. Jangan commit atau push.
- Jangan memasang dependensi. Pakai alat yang sudah terpasang di Windows, utamakan pustaka standar. Jangan merender gambar karakter dan jangan menyalakan ComfyUI.
- Aturan GDD dirujuk dengan ID `GAME-###`. Angka yang tidak ada di GDD diberi label ASUMSI di satu berkas parameter, bukan tersebar di skrip. Celah aturan ditulis sebagai OPEN QUESTION, jangan diisi diam-diam.

## Output yang diharapkan
Folder `drafts/simulasi-ekonomi/`:
- skrip simulasi, berkas parameter dan berkas hasil mentah, dapat dijalankan ulang dengan satu perintah dan benih tetap;
- `RINGKASAN.md`, Bahasa Indonesia sederhana untuk PO, paling banyak 2 halaman: jawaban sehat atau tidak dan alasannya, tabel angka usulan dengan rentang aman, profesi yang tertinggal atau terlalu untung, skenario yang merusak ekonomi, asumsi terpenting, keputusan yang diperlukan dari PO.

## Kriteria selesai
- [x] Ukuran "sehat" ditetapkan sebelum simulasi dijalankan, dengan alasannya
- [x] Uji sensitivitas untuk ketiga angka, jumlah pemain (termasuk server kecil dengan 2 pemain per profesi) dan sebaran profesi, memakai beberapa benih
- [x] Skenario buruk diuji: profesi kosong, akun ganda, pemain hanya `work`, event terlalu sering
- [x] Uji otomatis: uang dan barang kekal (saldo akhir = awal + source - sink), tanpa saldo atau stok negatif, hasil sama untuk benih sama
- [x] Angka di RINGKASAN dicocokkan ulang dengan berkas hasil mentah; perintah dan keluarannya dicatat di Hasil
- [x] Kegagalan dan batas model ditulis apa adanya
- [x] HANDOFF di worktree ini diperbarui

---

## Hasil (diisi pelaksana)

Codex mengerjakan pemodelan, eksekusi, pemeriksaan dan [ringkasan untuk PO](../../../drafts/simulasi-ekonomi/RINGKASAN.md). Claude menulis brief. Status Done hanya untuk eksplorasi Phase 2.

**Hasil ekonomi.** Tidak ada rentang aman penuh. Dari 580 uji, tidak ada yang memenuhi semua syarat. Dengan usulan upah 1/2/3/4/5 per energi, potongan tetap 4 dan batas total 30 per permintaan, uang tumbuh rata-rata 14,7% pada 50 pemain dan 31,2% pada 10 pemain. Builder tertinggal dan Jewelcraft unggul. Batas uang saja bisa lolos walau penjualan gagal. Semua angka tetap USULAN.

**Berkas berubah.** `drafts/simulasi-ekonomi/` memuat `parameter.json`, `simulasi.mjs`, `hasil.json`, `periksa.mjs` dan `RINGKASAN.md`. Dua berkas lain ialah brief ini dan `docs/ai/HANDOFF.md`.

### Bukti dan cara mengulang

Dari root worktree, PowerShell dengan Node.js v24.18.0 tanpa dependensi tambahan. Perintah pertama membangun ulang hasil mentah. Perintah kedua membaca hasil di disk dan mencocokkan angka ringkasan.

```text
node drafts/simulasi-ekonomi/simulasi.mjs
PASS 580 uji x 2, neraca uang dan stok harian, nonnegatif, deterministik. Sehat 0/580.
node drafts/simulasi-ekonomi/periksa.mjs
PASS 580 neraca akhir dan batas event. RINGKASAN cocok: pasar, L3, profesi, upah, potongan, hadiah, risiko.
```

- Sebelum eksekusi pertama, Codex mencatat ambang dan alasan di `ASUMSI.sehatSebelumUji`. Setelah uji awal, Codex menambahkan `ujiLanjutan` dan `ujiPerTingkat` tanpa mengubah ambang. Kelima benih sama untuk seluruh perbandingan. Hasil eksplorasi belum diuji pada sampel terpisah.
- Matriks mencakup upah × potongan, variasi batas hadiah, kenaikan satu tingkat upah per langkah, pasar global 10/50/100 pemain, profesi timpang atau tanpa Builder, pemula baru, Legendary, dua tingkat saja, akun tambahan, hanya `work`, `work` lebih jarang dan event harian. Pasar kecil mewakili satu server tanpa pasokan luar (OQ-001/019). Akun ganda menerima hadiah awal dan upah secara terpisah. Ukuran konsentrasi menggabungkan saldonya per orang.
- Neraca harian menghitung stok tiap cabang dan tahap termasuk alat terpasang, hadiah dan barang belum laku. Jual beli hanya memindahkan barang. Sumber dan pengeluaran mengikuti OS-GDD-003, GAME-055/056/059/178/524/550/555/682/701. Jatah energi bersama mengikuti GAME-362–364/377–381. Event uang memakai GAME-553/557/820, terpisah dari event musiman GAME-769. Pengelola meminta pekerjaan, sehingga harga minimum penyerahan barang GAME-554 tidak berlaku.
- OQ-022 sementara memakai jumlah jual beli barang pasar antarorang dibagi seluruh transaksi uang selama lima pekan. Biaya menyatu dengan transaksi, jasa hanya masuk penyebut. Perubahan uang memakai empat pekan setelah pekan pembuka. `team.uji` membandingkan penerimaan penjualan aktual tahap terkait dengan biaya bahan dan alokasi biaya alat per pemakaian selama satu siklus penuh. `margin` mengasumsikan semua unit laku dengan masukan satu tahap di bawah. `team.perEnergi` menghitung arus kas aktual semua tahap termasuk jasa, tanpa menilai stok sisa.

### Asumsi, kegagalan dan risiko

Graf sepuluh cabang mengikuti GAME-321–333 dan syarat masukan GAME-208/228/461. Harga, jumlah bahan dan hasil, umur alat, jatah energi, kehadiran, kecenderungan bekerja dan sasaran stok adalah asumsi dalam satu berkas. Profil lama mulai dengan uang dan tanpa barang. Hanya akun baru menerima quest bertahap dan hadiah tujuh hari. Model tidak menjalankan progresi, negosiasi harga, jeda dalam detik, bonus server OQ-012, seluruh sumber barang atau seluruh pengeluaran opsional. Minimnya permintaan akhir dan harga tetap membatasi kesimpulan tentang laba, inflasi dan keseimbangan jangka panjang.

Pemeriksaan awal kas gagal karena pembandingan ketat JavaScript membedakan 0 dan -0. Codex mengubah pemeriksaan menjadi jumlah arus bersih ditambah biaya sama dengan nol. Pemeriksa ringkasan juga menangkap pembulatan 15,1% pada 100 pemain. Angka yang benar 15,2%. Kedua pemeriksaan ulang lulus.

### OPEN QUESTION

```text
OPEN QUESTION: Bagaimana PO menilai hasil yang belum laku untuk GAME-062?
Context : Laba jika seluruh barang laku berbeda dari penerimaan aktual selama lima pekan.
Blocking: Tidak untuk eksplorasi. Perlu jawaban sebelum kalibrasi Phase 7.
Options : Pendapatan terealisasi dalam jendela tetap atau margin per resep dengan syarat minimum penjualan.
Impact  : Penilaian stok terlalu tinggi bisa membuat work lebih menarik daripada produksi.

OPEN QUESTION: Apa penyebut, satuan dan periode OQ-022?
Context : Pangsa jumlah dan nilai transaksi memberi hasil berbeda.
Blocking: Tidak untuk eksplorasi. OQ-022 tetap terbuka sebelum Gate 5.
Options : Frekuensi atau nilai bruto, terhadap seluruh arus uang atau hanya pembelian, per pekan atau beberapa pekan.
Impact  : Pasar bisa terlihat aktif walau hanya sedikit barang yang laku.

OPEN QUESTION: Apa bukti independensi akun untuk OQ-030?
Context : Simulasi mengenal pemilik akun sintetis. Permainan belum tentu memiliki bukti itu.
Blocking: Tidak untuk eksplorasi. Rujuk OQ-030 sebelum Gate 6.
Options : Hitung per akun atau kelompokkan akun yang terbukti terkait.
Impact  : Konsentrasi saldo dan transaksi semu bisa luput.
```

Register tetap utuh sesuai brief. Claude dapat meneruskan pertanyaan GAME-062 bersama hasil kepada PO.

**Pemeriksaan lingkup.** PASS R-17/18/36/38 dan C-5 melalui pencocokan hasil mentah, label asumsi dan batas bukti. PASS R-02/05/15/16/31 melalui pemeriksaan bahasa ringkasan, judul, tautan lokal, alasan ambang dan komentar skrip. PASS R-35 melalui dua perintah di atas. Blok desain visual dan interaksi tidak berlaku.
