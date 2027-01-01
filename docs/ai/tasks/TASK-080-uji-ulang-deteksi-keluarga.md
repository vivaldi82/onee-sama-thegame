# TASK-080: Uji ulang deteksi pada keluarga dan teman santai

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high (Playbook §10.6, analisis dan pengujian aturan)
- Skill: karpathy-guidelines, antislop, antislop-copywriting untuk laporan
- Status: Ready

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
- [ ] Semua bentuk kelompok dan pelaku diuji pada benih baru setelah aturan dibekukan
- [ ] Ketiga aturan dibandingkan pada pengamatan yang sama
- [ ] Setiap syarat beku dinyatakan lulus atau gagal beserta penyebutnya
- [ ] Hasil sama saat diulang, dan golongan dari SQL sama dengan JavaScript pada data tiruan
- [ ] Teks entri HANDOFF ditulis di Hasil brief ini. HANDOFF diperbarui Claude

---

## Hasil (diisi pelaksana)
- Ringkasan:
- Berkas berubah:
- OPEN QUESTION:
- Asumsi:
- Hal yang belum selesai / risiko:
