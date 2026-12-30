# Bab 10 · Cooldown dan energi

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Jeda pendek memberi pemain waktu untuk bekerja dan bertukar dalam satu sesi. Energi membatasi pemakaian sepanjang minggu sambil memberi keleluasaan pada akhir pekan.

## Aturan inti

GAME-361 Aksi yang memiliki jeda dapat diulang ketika waktu sejak aksi pemicu mencapai `JEDA_AKSI` untuk aksi tersebut.

GAME-362 Pada Senin hingga Jumat, aksi berenergi memerlukan sisa harian dan mingguan masing-masing sekurang-kurangnya sebesar `ENERGI_AKSI`.

GAME-363 Aksi berenergi yang berhasil pada hari kerja mengurangi kedua sisa jatah sebesar biaya aksi yang sama.

GAME-364 Pada Sabtu dan Minggu, aksi berenergi hanya memerlukan dan mengurangi sisa mingguan sebesar biaya aksi.

GAME-377 Command `work` memakai energi harian dan mingguan menurut GAME-362 sampai GAME-364 (PO 2026-12-22).

GAME-378 `work`, produksi, jasa, praktik dan sketsa pribadi memakai jatah energi yang sama. `ENERGI_AKSI` menentukan biaya masing-masing (USULAN, CR-005).

GAME-379 Energi dan satu jeda kerja bersama berlaku pada pekerjaan dasar, produksi lintas profesi, pekerjaan lanjutan, `work`, perbaikan oleh profesi, peningkatan rumah, produksi spesialti, resep GAME-344, praktik dan sketsa pribadi yang berhasil. Produksi massal mengikuti GAME-465 (OQ-046, USULAN, CR-005).

GAME-380 Profil, pemilihan profesi, pemasangan penawaran atau permintaan, pembelian dan pertukaran bebas energi dan jeda kerja. Demikian pula perbaikan mandiri, penggabungan, jawaban kejadian, klaim hadiah, pemasangan peningkatan bengkel atau perabot, aktivasi perawatan dan pengisian galeri. Latihan dan pameran tidak memotong energi atau memulai jeda tambahan. Pembelian untuk praktik tetap membebankan energi dan jeda hanya pada kegiatan praktik (OQ-046, USULAN, CR-005).

GAME-381 Hari berganti pukul 00.00 WIB untuk semua pemain dan minggu dimulai pada Senin. Sisa jatah lama diganti jatah baru tanpa akumulasi, dan waktu penerimaan aksi menentukan periodenya (PO 2026-12-23, OQ-047).

## Aturan tepi

GAME-365 Jika sisa jatah yang berlaku tepat sama dengan biaya, aksi dapat menghabiskannya hingga nol.

GAME-366 Pergantian hari dalam minggu yang sama tidak mengisi ulang jatah mingguan.

GAME-367 Memasuki akhir pekan tidak mengakhiri jeda aksi yang masih berjalan.

## Kondisi kegagalan

GAME-368 Jika jeda belum berakhir atau salah satu jatah wajib kurang, aksi ditolak tanpa hasil, potongan energi atau perpanjangan jeda.

GAME-369 Sisa mingguan yang habis menghalangi aksi berenergi meskipun pemain masih memiliki jatah harian.

## Interaksi dengan sistem lain

GAME-370 Jeda pindah profesi di Bab 06 tetap berlaku saat jatah energi berganti.

GAME-371 Jumlah sesi dan aksi dalam OS-LOOP-001 §Session Model tidak menjadi syarat untuk menolak aksi di Bab 06, 14 atau 15.

## Anti-exploit

GAME-372 Klik ganda pada aksi yang sama memberi satu hasil dengan satu pembebanan sesuai hari pelaksanaannya.

GAME-373 Jika dua aksi bersamaan membutuhkan sisa energi yang hanya cukup untuk salah satunya, hanya satu yang berhasil.

GAME-374 Berganti server atau profesi tidak memulihkan energi yang sudah digunakan dan tidak menghapus jeda yang masih berlaku.

GAME-375 Pergantian periode yang sama tidak dapat mengisi jatah atau membuka klaim hadiah periode itu berulang kali.

GAME-376 Transfer barang antar-akun tidak memindahkan jatah energi pembuat kepada penerima. Hubungan antar-akun tetap OQ-030.

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Energi harian | Jatah hari kerja sebesar `JATAH_HARIAN` | Aksi berenergi pada hari kerja |
| Energi mingguan | Jatah minggu sebesar `JATAH_MINGGUAN` | Aksi berenergi sepanjang minggu |

## Balancing assumption

Gunakan Bersambung dari OS-LOOP-001, yaitu 2–3 sesi per hari kerja, 5–8 menit dan 3–5 aksi bermakna per sesi. Untuk rangkaian aksi sejenis, bandingkan total waktu menjalankan perintah dan menunggu di antara aksi dengan durasi sesi. Uji juga sesi campuran produksi dan pembelian, lalu akhir pekan dengan sisa mingguan penuh dan habis.

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `JEDA_AKSI` | Detik per jenis aksi | Waktu sesi dikurangi waktu menjalankan perintah, dibagi jumlah sela tunggu pada rangkaian uji |
| `ENERGI_AKSI` | Poin per jenis aksi | Bandingkan hasil dan frekuensi kerja tiap profesi di Phase 7 |
| `JATAH_HARIAN` | Poin per pemain per hari kerja | Jumlah biaya aksi berenergi dalam sesi hari kerja Bersambung |
| `JATAH_MINGGUAN` | Poin per pemain per minggu | Simulasi pemakaian hari kerja dan sisa yang dapat dihabiskan saat akhir pekan |

## OPEN QUESTION

OPEN QUESTION: Nilai parameter belum ditetapkan.

```text
DIPUTUSKAN PO 2026-12-23: OQ-046 Aksi mana yang memakai energi dan berbagi jeda, termasuk jika pekerjaan gagal?
Context : Menghitung pembelian seperti pekerjaan dapat mengurangi kesempatan memperoleh bahan.
Blocking: Selesai.
Putusan : Kenakan energi dan jeda kerja bersama pada pekerjaan dasar, produksi lintas profesi, pekerjaan lanjutan dan perbaikan yang berhasil, serta `work`. Bebaskan profil, pilihan profesi, pemasangan, pembelian dan pertukaran dari keduanya. Pertahankan jeda pindah tersendiri.
Impact  : Jeda terpisah per cabang membuka celah berganti cabang. Biaya pada kegagalan dapat menghabiskan sesi.
```

```text
DIPUTUSKAN PO 2026-12-23: OQ-047 Kapan hari dan minggu berganti bagi pemain lintas server dan bagaimana sisa jatah diperlakukan?
Context : Pemain bisa menjalankan aksi saat batas hari dari server berbeda.
Blocking: Selesai.
Putusan : Gunakan tengah malam WIB untuk semua pemain, mulai minggu pada Senin dan ganti sisa jatah periode lama dengan jatah baru tanpa akumulasi. Gunakan waktu penerimaan aksi untuk menentukan periode.
Impact  : Batas yang berbeda memungkinkan pengisian ulang lintas server. Bila memakai UTC, Sabtu baru dimulai pukul 07.00 WIB.
```
