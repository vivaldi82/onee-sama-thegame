# TASK-080: Uji ulang deteksi pada keluarga dan teman santai

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high (Playbook §10.6, analisis dan pengujian aturan)
- Skill: karpathy-guidelines, antislop, antislop-copywriting untuk laporan
- Status: Done (ditinjau Claude 2027-01-01)

## Fase dan batas
Fase aktif: Phase 7 dalam jendela desain bersama. "Phase 7: Menulis angka ekonomi di kode atau konfigurasi, menjanjikan besaran reward" dilarang sebelum selesai. Ini uji rancangan, bukan kode produk.

## Tujuan
Memastikan aturan "kuat dugaan" yang diperbaiki tidak menuduh keluarga berisi 3 sampai 5 orang atau teman yang bermain santai. Aturan TASK-078 menuduh seluruh penjual kelompok teman santai yang membeli cepat. Hasil uji ini menjadi dasar CR deteksi.

## Dokumen input (baca, jangan diringkas ulang)
- `docs/ai/tasks/TASK-078-uji-deteksi-akun-ganda.md`, terutama Tinjauan Claude
- Semua berkas di `drafts/simulasi-ekonomi/deteksi-akun/`

Catatan pelaksanaan: aturan kerja di "Catatan pelaksanaan" TASK-078 berlaku juga di sini. Uji SQL tidak perlu, kecuali menyesuaikan `deteksi.sql` seperti diminta di bawah. Untuk SQL, pakai nama kontainer `onee-080-pg`.

## Aturan yang diuji
Langkah 1 dan golongan "perlu dilihat Owner" tetap seperti `beku.json` TASK-078, metode `ringkas`. Hanya dugaan kuat yang berubah. Dugaan kuat memerlukan sedikitnya dua pemasok, dan masing-masing memenuhi ketiganya:
1. hampir hanya bekerja (`hidup`);
2. harganya menyimpang (`harga`);
3. bantuan hampir tidak berbalik: nilai dari penerima ke pemasok paling banyak 10% dari nilai sebaliknya.

Pembelian cepat tetap ditampilkan sebagai bukti, tetapi tidak menaikkan golongan. Bandingkan dengan `ringkas` dan `dua`. Jangan menyetel ambang lain.

Hitungan kasar Claude memakai 10 benih, 50 dan 100 pemain. Pelaku memakai 2, 4 dan 8 dummy. Skripnya tidak disimpan, jadi susun sendiri dan periksa apakah hasilnya searah:

| Kelompok, hitungan per penerima | `ringkas` kuat | `dua` kuat | Aturan baru kuat |
|---|---:|---:|---:|
| Pelaku polos | tidak dihitung | 60/60 | 60/60 |
| Keluarga membantu satu orang, harga wajar, santai dan cepat (3 dan 5 orang) | 40/40 | 0/40 | tidak dihitung, selalu bagian dari `dua` |
| Keluarga saling membeli dengan harga 3 kali lipat, santai (3 sampai 5 orang) | tidak dihitung pada 4 orang | 60/60 | 0/60 |
| Keluarga membantu satu orang dengan harga 3 kali lipat, santai (3 sampai 5 orang) | tidak dihitung pada 4 orang | 60/60 | 60/60 |

Baris terakhir adalah batas yang diketahui. Catatan transaksinya sama dengan akun dummy, sehingga aturan ini tidak dapat membedakannya.

Catatan pelaksanaan: folder ini salinan tanpa metadata Git. Jangan menjalankan Git dan jangan mengubah HANDOFF meski perintah umum memintanya. Tulis teks entri HANDOFF di Hasil. Claude yang membuat cabang hasil. Syarat di brief ini beku, jadi jangan mengubahnya setelah melihat hasil. Sediakan skrip pemeriksa yang gagal bila hasil pengulangan berbeda. Docker Desktop sudah menyala untuk uji SQL. Pakai kontainer baru `onee-080-pg` tanpa volume tetap, hapus setelah selesai, dan jangan menyentuh kontainer lain. Jangan memasang dependensi.

## Batasan
- Kelompok jujur baru, masing-masing dengan 3, 4 dan 5 orang:
  1. saling membeli dengan harga wajar;
  2. membantu satu orang dengan harga wajar;
  3. membantu satu orang dengan harga 3 kali lipat, tetapi semua anggota memproduksi dan berbelanja untuk dirinya;
  4. saling membeli dengan harga 3 kali lipat, dengan nilai balik di atas 10%. Laporkan nilai balik yang benar-benar terjadi;
  5. membantu satu orang dengan harga 3 kali lipat dan anggotanya hampir hanya bekerja.
  Uji nomor 1, 2 dan 4 pada anggota biasa dan santai, serta pembelian biasa dan cepat. Santai berarti hanya memakai `work` dengan belanja pribadi paling banyak 4 hari dalam 28 hari.
- Ulangi juga kelompok teman lima orang dari TASK-078 dalam bentuk biasa, santai, cepat, dan santai sekaligus cepat.
- Pelaku: kesembilan pola TASK-078. Tambahkan satu pola polos yang mengembalikan sekitar 12% nilai kepada tiap dummy agar turun golongan. Hitung keuntungannya.
- Penyebut kelompok jujur adalah penerima utama. Pada kelompok yang saling membeli, kelompok dianggap tertuduh bila salah satu anggotanya masuk dugaan kuat. Setiap bentuk kelompok memiliki sedikitnya 100 penerima atau kelompok.
- Pakai sedikitnya 20 benih yang belum muncul di berkas mana pun. Simpan `beku.json` sebelum uji akhir dan jalankan uji akhir sekali. Dugaan kuat tidak boleh diubah setelah hasil terlihat.
- Syarat beku:
  - pelaku polos dengan dua dummy atau lebih: sedikitnya 90% masuk dugaan kuat;
  - pelaku harga wajar dengan dua dummy atau lebih: sedikitnya 90% masuk dugaan kuat atau perlu dilihat;
  - setiap bentuk kelompok jujur nomor 1 sampai 4, kelompok teman, dan pemain umum: paling banyak 1% masuk dugaan kuat, dihitung terpisah per bentuk dan jumlah anggota.
- Kelompok nomor 5 dilaporkan terpisah dan tidak menentukan kelulusan. Tunjukkan berapa hari belanja pribadi atau bagian produksi yang membuatnya turun menjadi "perlu dilihat", serta bukti apa yang membantu Owner menilainya.
- Laporkan berapa akun jujur yang masuk "perlu dilihat" per 1.000 akun per 28 hari. Pisahkan pemain umum dari kelompok buatan, karena jumlah keluarga pada pemain sungguhan belum diketahui.
- Tanda hanya memberi tahu Owner. Jangan merancang ban otomatis, jangan menambah data pribadi, dan jangan mengubah GDD, SRS, OS-ECO, skema atau register.
- Berhenti dan catat keadaan bila kuota Codex mendekati 95%.

## Output yang diharapkan
- `drafts/simulasi-ekonomi/deteksi-ulang/HASIL.md`, paling banyak satu halaman: aturan dalam bahasa biasa, tabel per kelompok dan pelaku, serta batas yang tersisa.
- `uji.mjs`, `beku.json`, `hasil.json`, `periksa.mjs` dan `deteksi.sql` di folder yang sama. Pakai ulang berkas `deteksi-akun` lewat impor bila bisa. Folder asal tidak diubah.

## Kriteria selesai
- [x] Semua bentuk kelompok dan pelaku diuji pada benih baru setelah aturan dibekukan
- [x] Ketiga aturan dibandingkan pada pengamatan yang sama
- [x] Setiap syarat beku dinyatakan lulus atau gagal beserta penyebutnya
- [x] Hasil sama saat diulang, dan golongan dari SQL sama dengan JavaScript pada data tiruan
- [x] Teks entri HANDOFF ditulis di Hasil brief ini. HANDOFF diperbarui Claude

---

## Hasil (diisi pelaksana)
**Lulus dalam [simulasi 28 hari](../../../drafts/simulasi-ekonomi/deteksi-ulang/HASIL.md).** Dengan ≥2 dummy, 300/300 pelaku polos masuk dugaan kuat dan 300/300 pelaku harga wajar perlu dilihat Owner. Syarat ≥90% lulus pada setiap kombinasi 2, 4 dan 8 dummy dengan 50 dan 100 pemain (masing-masing 50/50). Semua 47 bentuk jujur yang menentukan kelulusan menghasilkan 0/100 dugaan kuat per bentuk. Pemain umum juga lulus batas 1% dengan 0/194.900 dan 0/409.900. OQ-030 tetap terbuka. Tidak ada OPEN QUESTION baru.

Claude menyusun brief dan hitungan awal. Codex mengisi brief ini dan membuat [enam berkas uji](../../../drafts/simulasi-ekonomi/deteksi-ulang/) berupa `HASIL.md`, `beku.json`, `uji.mjs`, `hasil.json`, `periksa.mjs` dan `deteksi.sql`. Tinjauan, pembaruan HANDOFF dan cabang hasil menunggu Claude sesuai catatan pelaksanaan.

### Pembanding dan beban tinjauan

Pada keluarga berisi 3, 4 dan 5 orang, setiap angka di bawah memakai 100 penerima atau kelompok per ukuran. Pada nomor 1 dan 4, satu anggota yang ditandai cukup untuk menghitung satu kelompok. Kolom berisi jumlah **tinjauan aturan baru** dalam urutan 3 / 4 / 5 orang. Seluruh sel yang diuji menghasilkan nol dugaan kuat kecuali nomor 5 dengan empat hari belanja, yang menghasilkan 100/100 pada tiap ukuran.

| Kelompok | Biasa | Cepat | Santai | Santai dan cepat |
|---|---:|---:|---:|---:|
| 1 | 5 / 5 / 13 | 5 / 5 / 13 | 100 / 100 / 100 | 100 / 100 / 100 |
| 2 | 7 / 6 / 15 | 7 / 6 / 15 | 100 / 100 / 100 | 100 / 100 / 100 |
| 3 | 100 / 100 / 100 | — | — | — |
| 4 | 100 / 100 / 100 | 100 / 100 / 100 | 100 / 100 / 100 | 100 / 100 / 100 |
| 5, empat hari | — | — | 0 / 0 / 0 | — |
| 5, pembanding lima hari | — | — | 100 / 100 / 100 | — |
| Teman 50%, lima orang | 15 | 15 | 100 | 100 |
| Teman 80%, lima orang | 26 | 26 | 100 | 100 |

- Hasil searah dengan hitungan kasar Claude. Pada nomor 2 santai dan cepat dengan 3 atau 5 orang, `ringkas` menuduh 197/200, sedangkan `dua` dan aturan baru 0/200. Pada nomor 4 santai dengan jeda biasa, `dua` menuduh 300/300 dan aturan baru 0/300. Pada nomor 5 keduanya menuduh 300/300. Dibandingkan dengan `dua`, aturan baru juga menurunkan satu pelaku samar 70% dan dua pelaku barang murah ke tinjauan.
- Per 1.000 pengamatan akun dalam 28 hari, tinjauan mencapai 0,033 pada pemain umum (20/604.800), 179,6 pada keluarga 1–4 (2.802/15.600), 120,5 pada teman (482/4.000) dan nol pada nomor 5 (0/1.200, dengan 300 dugaan kuat). Gabungan kelompok buatan 1–4 dan teman mencapai 167,6 (3.284/19.600). Angka ini bergantung pada campuran skenario. Pembanding lima hari dihitung terpisah. Penjual pembanding di luar kedua kelompok teman tidak masuk penyebut.

### Asumsi dan risiko

- Pasar tetap selama 28 hari, minat praktik 25%. Semua metode membaca transaksi yang sama. Keluarga membeli dari satu anggota sekali per pekan. Pada nomor 1 dan 4 penerima membeli kembali satu kali dari tiap anggota lain. Pada nomor 4 setiap pasangan membayar 240 RC dan menerima balik 90 atau 120 RC. Rata-rata rasio per pasangan menurut ukuran keluarga adalah 43,75%, 41,67% dan 43,75%. Cakupan ini jauh dari batas 10%. Teman memiliki empat pembeli yang mengalokasikan 50% atau 80% kepada penjual kelompok. Jeda biasa 3–600 detik, pembelian cepat berpeluang 85% terjadi dalam 2–12 detik. Jam sintetis tidak membuktikan kendali akun.
- Di luar produksi pembuka dan pesanan, anggota santai hanya memakai `work`. Pada nomor 5, pemasok memakai 95 dari 96 aksi untuk `work`. Belanja koleksi pada hari kelima menghilangkan ciri `hidup`. Bila aksi energi hanya produksi dan `work`, produksi harus melebihi 15% (minimal 15 dari 96). Dugaan turun saat tersisa kurang dari dua pemasok yang memenuhi ketiga ciri. Harga menyimpang tetap memicu tinjauan. Periksa ledger, barang yang dipakai atau dijual kembali, dan pola produksi sebelum menilai kesengajaan. Tanda hanya memberi tahu Owner.
- Pada pola balik 12%, akun utama membeli barang dummy setelah menerima pembayaran, sejauh stok, harga dan saldo memungkinkan. Dari 1.500 dummy, 1.352 menerima 11–13% dan 1.464 menerima lebih dari 10%. Nilai balik keseluruhan 220.172/1.855.818 RC (11,86%), dengan rentang individu 9,46–12,05%. Satu penerima dengan delapan dummy tetap masuk dugaan kuat. Dengan ≥2 dummy, manfaat rata-rata 1.079,97 RC per pekan termasuk belanja pilihan, sedangkan selisih saldo 193,85 RC per pekan. Kontrol memakai benih dan pesanan produksi yang sama tanpa penjualan terarah. Nilai stok akhir tidak dihitung.

### Bukti pengulangan

1. Pencarian 50 benih di salinan awal tidak menemukan kecocokan. Berkas log sesi yang terkunci berukuran nol byte. SHA-256 `beku.json` sebelum dan sesudah uji sama, `92BAE84BE235D48D43B15278D57A86656280C5A36EDCC60BD41E392B35CA1C24`. Enam benih latihan TASK-078 hanya dipakai untuk memeriksa pembentukan pasar sebelum uji akhir.
2. Dari folder uji, Codex menjalankan `node uji.mjs --simpan` sekali dengan Node 24.18.0. `node periksa.mjs` mengulang simulasi dan menghasilkan isi identik hingga tiap byte, termasuk sidik per benih. [hasil.json](../../../drafts/simulasi-ekonomi/deteksi-ulang/hasil.json) memuat 62 pemeriksaan di `syarat`. Kunci `tabel.kelompok/nomor/ukuran/bentuk` menghitung sasaran, `anggota/` menghitung akun. Urutan tiap metode ialah bersama, tinjau, kuat. Kode B, C, S dan SC mengikuti urutan kolom tabel. Ketiga metode mempertahankan himpunan akun yang terlihat Owner. Semua 18 baris laporan cocok dengan hasil.
3. `node periksa.mjs --sql | docker exec -i onee-080-pg psql -X -q -v ON_ERROR_STOP=1 -U postgres -d postgres` memakai PostgreSQL 16.14 dan skema uji. Pada 259.078 aksi dan 57.677 transaksi tiruan, golongan dan jumlah pemasok cocok untuk 1.430/1.430 akun (1.398 bersama, 23 tinjau, 9 kuat). Pengujian mencakup 20/200 dan 21/200 RC balik, 85% dan 80% kerja, empat dan lima hari pribadi serta jeda cepat pada harga wajar. Setelah rollback tidak ada tabel publik. Kontainer sementara tanpa jaringan memakai tmpfs dan sudah dihapus.

### Teks entri HANDOFF untuk Claude

```md
### 2027-01-01 16:00 — Codex — TASK-080, uji ulang deteksi keluarga
- Instruksi: brief TASK-080 dari Claude
- Dikerjakan oleh Codex: menguji tiga aturan pada 50 benih baru. Dengan ≥2 dummy, 300/300 pelaku polos masuk dugaan kuat dan 300/300 pelaku harga wajar masuk tinjauan. Aturan baru menuduh 0/100 pada tiap bentuk jujur wajib, tetapi menuduh 300/300 keluarga santai yang membantu searah pada harga 3×. Pengembalian sekitar 12% menurunkan 299/300 pelaku dengan ≥2 dummy ke tinjauan. Hasil ulang identik. SQL dan JavaScript cocok pada 1.430 akun tiruan.
- Berkas berubah: [laporan dan uji](../../drafts/simulasi-ekonomi/deteksi-ulang/HASIL.md), [TASK-080](tasks/TASK-080-uji-ulang-deteksi-keluarga.md).
- Keputusan / OQ baru: tidak ada. OQ-030 tetap terbuka. Owner menilai bukti sebelum menindak.
- Berikutnya: Claude meninjau TASK-080 sebelum menyusun CR deteksi.
```

## Tinjauan Claude (2027-01-01)

Diterima. Semua syarat beku lulus, dan `periksa.mjs` yang dijalankan ulang identik untuk 50 benih. Kode aturan baru sesuai brief. Kecocokan SQL dengan JavaScript tidak diulang.

Aturan baru memperbaiki salah tuduh yang ditemukan pada TASK-078. Dua hal perlu ditulis di CR:

1. **Mengembalikan sekitar 12% hampir tidak merugikan pelaku.** Dengan dua dummy atau lebih, keuntungannya turun dari 1.103 menjadi 1.080 RC per pekan (sekitar 2%), sedangkan 299 dari 300 pelaku turun dari "kuat dugaan" menjadi "perlu dilihat". Jadi "kuat dugaan" hanya menangkap pelaku yang tidak tahu aturannya. Ambang 10% jangan ditampilkan kepada pemain.
2. **"Perlu dilihat" tidak boleh dianggap ringan.** Golongan itu berisi keluarga jujur sekaligus pelaku yang menghindar. Saran: urutkan menurut nilai RC bersih yang diterima, lalu tampilkan nilai balik, jumlah hari belanja pribadi dan bagian produksi setiap pemasok. Urutan ini tidak mengubah golongan dan belum diuji.

Batas bukti:
- Nilai balik keluarga saling membeli dalam uji ini 37,5% sampai 50%. Keluarga yang membalas kurang dari 10% diperlakukan seperti bantuan searah (nomor 5) dan dapat masuk dugaan kuat bila anggotanya juga hampir hanya bekerja.
- Semua keluarga santai (100%) masuk "perlu dilihat". Banyaknya pekerjaan Owner bergantung pada jumlah keluarga yang sebenarnya, yang baru diketahui setelah rilis.
- Separuh peniru teman tetap lolos, dengan keuntungan sekitar 114 RC per pekan.

Claude mengulang `periksa.mjs` di mesin lain (2027-01-01) dan hasilnya identik. [CR-022](../../15-change-requests/CR-022-deteksi-dan-sanksi-akun-ganda.md) memakai aturan ini.
