# TASK-022: Iterasi simulasi ekonomi sampai sehat

- Dibuat oleh: Claude
- Tanggal: 2026-12-28
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting (ringkasan), antislop-code (skrip)
- Status: Done

## Instruksi PO (2026-12-27 15:04 UTC)
"Ok, ini mau saya tinggal tidur laptopnya, minta astra terus mengerjakan simulasi dan pengujiannya hingga mendapatkan hasil yang kita inginkan, segala jenis rekomendasi dapat kamu langsung approve saja apabila itu dapat membuat hasil simulasinya lebih baik, besok pagi hasilnya akan saya cek, lakukan apapun yang kamu butuhkan untuk mendapat hasil terbaik tetapi tetap hemat tokenmu, kerahkan semua pekerjaan ke Astra, dan bila simulasi tersebut membutuhkan profesi baru agar ekonominya lebih stabil silahkan dilakukan, tapi keputusan akhir tetap ditangan saya nanti"

Kerjakan seluruh putaran dalam satu sesi ini tanpa menunggu jawaban siapa pun. Pilih sendiri rekomendasi yang memperbaiki model dan catat alasannya. Jangan membagi pekerjaan lagi.

## Fase dan batas
Phase 2, eksplorasi (RULEBOOK §3). GDD belum disahkan. Semua hasil USULAN; PO yang memutuskan.

## Tujuan
Menemukan susunan angka, dan bila perlu usulan aturan atau profesi baru, yang membuat ekonomi lolos ukuran sehat. Lanjutkan dari `drafts/simulasi-ekonomi/`.

## Dokumen input
- `docs/ai/tasks/TASK-021-simulasi-ekonomi-awal.md` (Hasil), `drafts/simulasi-ekonomi/`
- `docs/02-gdd/` bab boss, Mahakarya, equipment, job, gathering, crafting, marketplace dan OS-GDD-003 sesuai kebutuhan
- `docs/01-product/OS-LOOP-002_Job-Ecosystem-Map.md` untuk syarat graf profesi

## Langkah
1. Tambahkan permintaan dari boss dan Mahakarya. Uji umur alat, jumlah bahan, hasil, harga dan permintaan akhir, karena semuanya masih asumsi.
2. Ulangi: cari penyebab kegagalan terbesar, ubah satu hal, uji, catat di log putaran. Dahulukan angka yang belum ditetapkan GDD, lalu usulan aturan.
3. Modelkan profesi baru hanya bila lima profesi tetap gagal sesudah angkanya ditala. Bandingkan dengan susunan lima profesi terbaik pada ukuran dan benih yang sama.
4. Uji susunan terbaik pada benih baru yang tidak dipakai saat menala, pada pasar 10, 50 dan 100 pemain, dan pada semua skenario buruk TASK-021.
5. Berhenti bila lolos di langkah 4, atau bila beberapa putaran berturut-turut tidak lagi membaik. Hasil terbaik yang jujur beserta alasan kegagalannya adalah hasil sah.

## Batasan
- Batasan TASK-021 tetap berlaku: hanya worktree ini, tanpa mengubah GDD, loop, register atau RULEBOOK, tanpa commit, push, pemasangan dependensi atau render.
- Ambang `ASUMSI.sehatSebelumUji` tidak diubah. Bila suatu ukuran terbukti keliru, laporkan hasil dengan ukuran lama dan ukuran usulan berdampingan beserta alasannya. Skenario buruk boleh punya syarat sendiri, asal ditetapkan sebelum diuji.
- Jangan menaikkan permintaan atau mengubah perilaku pemain hanya agar lolos. Setiap asumsi harus masuk akal dan diuji kepekaannya.
- Simpan hasil TASK-021. Hasil baru di `drafts/simulasi-ekonomi/lanjutan/`.
- Buat skrip cepat: targetkan sekitar satu menit per kali jalan, jalankan bagian yang tidak saling bergantung secara paralel, dan sisakan inti CPU serta RAM. Jangan mengurangi benih atau pemeriksaan yang diperlukan agar hasil andal; bila perlu lebih lama, biarkan.

## Output yang diharapkan
Di `drafts/simulasi-ekonomi/lanjutan/`: skrip, parameter, hasil mentah, `LOG-PUTARAN.md` (singkat), dan `HASIL-PAGI.md`, Bahasa Indonesia sederhana untuk PO, paling banyak 2 halaman: lolos atau tidak, perbandingan sebelum dan sesudah, angka terbaik dengan rentang aman, nasib setiap profesi, profesi baru bila diusulkan beserta tugas dan pemasoknya, aturan GDD yang perlu berubah (`GAME-###`), asumsi terpenting, dan keputusan yang diperlukan dari PO.

## Kriteria selesai
- [x] Uji kekekalan uang dan barang, tanpa nilai negatif, dan determinisme lulus pada versi akhir
- [x] Hasil akhir diuji pada benih baru dan dilaporkan terpisah dari benih penalaan
- [x] Setiap perubahan ambang atau aturan dinyatakan terbuka
- [x] Angka di HASIL-PAGI dicocokkan dengan hasil mentah lewat skrip
- [x] HANDOFF di worktree ini diperbarui

---

## Hasil (diisi pelaksana)

**Eksplorasi selesai, ekonomi belum sehat.** Claude menulis brief. Codex mengerjakan seluruh pemodelan, penalaan, validasi dan [laporan PO](../../../drafts/simulasi-ekonomi/lanjutan/HASIL-PAGI.md). Tidak ada perubahan ambang, aturan GDD atau graf. TASK-021 tetap utuh.

Pada 5 benih penalaan, 0 dari 4.785 kasus lolos. Setelah biaya, upah dan batas event tidak lagi memperbaiki skor dalam tiga putaran berturut-turut, Codex menghentikan pencarian. Sebelum validasi, Codex memilih A menurut skor dan B sebagai pembanding yang mempertahankan pasokan profesi terlemah. [Log](../../../drafts/simulasi-ekonomi/lanjutan/LOG-PUTARAN.md) mencatat cara memilih, perubahan satu faktor, rentang bersyarat dan kegagalan. Profesi keenam tidak diusulkan. Pasar terkecil tidak dapat menyediakan dua pemain untuk masing-masing dari enam profesi wajib (OQ-019).

Pada 10 benih baru, 0 dari 900 kasus lolos. Dari 30 pasar campuran seimbang per kandidat, A memenuhi batas perubahan uang 29 kali dan B 30 kali. Keduanya gagal pada perputaran barang, kesetaraan dan insentif di semua pasar tersebut. Pada A, 406 dari 600 kelompok profesi dan tingkat gagal mengalahkan upah. Pada B, 544 dari 600 gagal. Tidak ada rentang aman penuh. Uji mencakup kontrol dan pengulangan kondisi, sehingga jumlah kasus bukan jumlah sampel independen.

**Berkas berubah.** `drafts/simulasi-ekonomi/lanjutan/` memuat `parameter.json`, `model.mjs`, `simulasi.mjs`, `periksa.mjs`, ringkasan dan data mentah `penalaan.json[.gz]` serta `validasi.json[.gz]`, `LOG-PUTARAN.md` dan `HASIL-PAGI.md`. Codex juga memperbarui brief ini dan `docs/ai/HANDOFF.md`.

### Bukti

Jalankan dari root worktree dengan Node.js v24.18.0. Eksekusi lengkap terakhir bersama pemeriksa memerlukan sekitar 22 detik. Dua arsip mentah menghasilkan hash yang sama saat dijalankan ulang.

```text
node drafts/simulasi-ekonomi/lanjutan/simulasi.mjs
PASS 4785 uji x 2, neraca harian, nonnegatif, determinisme, pekerja 6
PASS 900 uji x 2, neraca harian, nonnegatif, determinisme, pekerja 6
node drafts/simulasi-ekonomi/lanjutan/periksa.mjs
PASS 5685 neraca dan ambang, 15 kontrol TASK-021, pilihan A/B dan seluruh HASIL-PAGI cocok.
```

Pemeriksa membaca ulang arsip, membandingkan ambang dengan TASK-021, memeriksa matriks benih, menghitung ulang enam syarat dan mencocokkan laporan serta tabel skenario buruk. Saat menyiapkan uji, Codex memperbaiki pemanggilan Worker pada Windows dan nama impor pemeriksa. Pencocokan tabel mengoreksi jumlah uji uang B yang lolos saat event harian berhadiah 30 menjadi 21 dari 30.

### Asumsi dan risiko

Minat mingguan sintetis, harga tetap, tingkat tetap, seluruh alat produksi bermutu minimum, boss solo dan quest mingguan otomatis diklaim. Model hanya menghitung pembelian yang bisa dipenuhi dan melarang pasokan sendiri. Belanja akhir memengaruhi kas profesi, sedangkan GAME-062 memakai biaya resep dan alokasi alat satu siklus. Penilaian ini peka terhadap stok akhir dan tidak memperkirakan harga pasar bebas. Tidak ada bukti bahwa kombinasi terbaik secara global sudah ditemukan. OQ-022, OQ-030 dan perlakuan stok tak laku untuk GAME-062 tetap terbuka seperti TASK-021.

```text
OPEN QUESTION: Apakah pembuatan Mahakarya memakan energi dan jeda kerja bersama?
Context : GAME-970 menetapkan konsumsi dan keausan. GAME-379 tidak menyebut Mahakarya secara eksplisit.
Blocking: Tidak untuk eksplorasi. Perlu kepastian sebelum kalibrasi Phase 7.
Options : Satu giliran tanpa biaya energi seperti model utama atau satu aksi berenergi seperti uji kepekaan.
Impact  : Biaya peluang produksi dan jumlah pasokan yang dibeli dapat berubah.
```

Register tetap utuh sesuai brief. Seluruh angka masih usulan Phase 2.
