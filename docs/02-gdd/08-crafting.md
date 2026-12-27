# Bab 08 · Crafting

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Blacksmith menempa perlengkapan, Jewelcraft mengolah bahan, Alchemy meracik barang habis pakai dan Builder membangun struktur. Pemain dapat meningkatkan mutu barang melalui penggabungan.

## Aturan inti

GAME-281 Setiap cabang keempat profesi dapat menghasilkan pasokan dasar tanpa masukan barang untuk memulai atau memulihkan produksi (OQ-027).

GAME-282 Produksi lintas profesi dan lanjutan memakai resep Bab 09. Pekerjaan yang selesai menghabiskan bahan dan barang habis pakai serta mengauskan perlengkapan dan struktur yang digunakan (OQ-027, OQ-028).

GAME-283 Setiap perlengkapan, struktur dan Mahakarya baru memperoleh mutu menurut `PELUANG_MUTU` kecuali hasil penggabungan yang mengikuti GAME-146. Bahan dan barang habis pakai tidak memperoleh mutu (OQ-053, CR-002).

GAME-284 Setiap hasil bermutu yang berhak atas nomor seri menurut GAME-142 mendapat nomor berikutnya dalam jenisnya. Sistem tidak memakai ulang nomor lama dan mempertahankan nama pembuat seri pertama setelah kerusakan total (GAME-142–143, OQ-053, CR-002).

GAME-285 Penggabungan menghabiskan `JUMLAH_GABUNG` unit sejenis dan semutu untuk menghasilkan satu unit setingkat lebih tinggi tanpa undian ulang (GAME-146, OQ-053, CR-002).

GAME-296 Pekerjaan dasar dan lintas profesi menghasilkan mutu paling tinggi `MUTU_ALAT_LANJUTAN`. Mutu di atasnya hanya berasal dari pekerjaan lanjutan, penggabungan atau hadiah GAME-144, termasuk saat `BONUS_MUTU` aktif. Dengan begitu alat pertama yang memenuhi GAME-228 selalu dapat dibuat tanpa pekerjaan lanjutan (PO 2026-12-24).

## Aturan tepi

GAME-286 Jika mutu sudah mencapai tingkat tertinggi dari `TINGKAT_MUTU`, sistem menolak penggabungan tanpa menghabiskan barang (USULAN, CR-002).

GAME-287 Produksi yang memenuhi seluruh syarat selalu berhasil. Mutu terendah tetap merupakan hasil sah dan seluruh biaya berlaku (PO 2026-12-24, OQ-055, CR-002).

## Kondisi kegagalan

GAME-288 Resep yang tidak terpenuhi gagal tanpa konsumsi, keausan, EXP, hasil atau nomor seri. Kegagalan tidak memulai jeda atau memotong energi (USULAN, OQ-046).

GAME-289 Penggabungan gagal bila jumlah kurang, jenis atau mutu berbeda, atau satu unit sudah rusak total (GAME-130, GAME-146, CR-002).

## Interaksi dengan sistem lain

GAME-290 Penggabung tercatat sebagai pembuat hasil penggabungan, dan nomor serinya mengikuti GAME-142. Hasil itu tetap mencatat semua pembuat barang asal, termasuk keterangan bila ada asal tanpa pembuat pemain, dan mewarisi tahap produksi terendah di antara masukan. Bila tahap itu lanjutan, hasilnya juga mewarisi tingkat 1 sampai 3 yang terendah (PO 2026-12-25). Hasil itu sah untuk GAME-208 bila pelaksana bukan salah satu pembuat barang asal (PO 2026-12-24, mengubah OQ-056). Penggabungan sendiri tidak membuktikan pekerjaan ujian, dan masukan tanpa pembuat pemain membuat hasilnya tidak bertahap (USULAN, CR-004).

GAME-291 Penggabungan Mahakarya mengikuti syarat tambahan Bab 25 (USULAN). Penggabungan tumpukan Bab 03 hanya menyatukan stok dan tidak mengubah mutu (CR-002).

GAME-292 Perbaikan mempertahankan nomor seri dan mutu tanpa undian baru (USULAN, OQ-035, CR-002).

## Anti-exploit

GAME-293 Dua pembuatan serentak yang berhasil untuk jenis yang sama dan berhak atas nomor seri mendapat nomor berbeda. Pengiriman ulang satu permintaan hanya mengeluarkan satu hasil sesuai resep (GAME-142, GAME-372, CR-002).

GAME-294 Barang yang telah terpakai untuk penggabungan tidak dapat dijual atau digabung lagi meskipun permintaan datang bersamaan (GAME-134, CR-002).

GAME-295 Penggabungan perlengkapan atau struktur hanya menerima barang dari cabang yang sama dan mewarisi daya tahan serta setiap sisa jatah perbaikan terendah di antara masukan (USULAN, CR-001, CR-002).

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Hasil resep | Produksi keempat profesi | Pemakaian, kerusakan total atau penggabungan |
| Barang bermutu | Pembuatan, quest, event atau boss sesuai GAME-144 | Penggabungan menarik semua masukan dan menerbitkan satu pengganti |

## Balancing assumption

Bandingkan permintaan bahan jika semua produksi sah berhasil dengan skenario kehilangan bahan. Ukur laju keluarnya barang lewat penggabungan terpisah dari kerusakan total (RSK-019).

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `PELUANG_MUTU` | Persen per tingkat dan sumber | Bab 04, bandingkan hasil kerja dengan hadiah |
| `TINGKAT_MUTU` | Jumlah tingkat | Bab 04, batas peningkatan |
| `JUMLAH_GABUNG` | Barang per penggabungan | Bab 04, uji penyusutan stok di Phase 7 |
| `MUTU_ALAT_LANJUTAN` | Tingkat mutu | Bab 06, batas mutu tanpa pekerjaan lanjutan |

## OPEN QUESTION

Nilai mengikuti Bab 04. Perdagangan dan perlakuan barang langka mengikuti putusan OQ-042 dan OQ-043.

```text
DIPUTUSKAN PO 2026-12-23: OQ-055 Apa akibat kegagalan produksi bagi bahan dan hasil?
Context : Playbook Phase 2 §F membedakan kegagalan acak dari syarat yang tidak terpenuhi.
Blocking: Selesai.
Putusan : Hilangkan kegagalan acak. Tolak permintaan tidak sah tanpa biaya dan serahkan seluruh hasil untuk setiap resep sah.
Impact  : Kehilangan masukan langka dapat menghentikan rantai pasokan.
```

```text
DIPUTUSKAN PO 2026-12-23: OQ-056 Apakah hasil penggabungan dapat memasok pekerjaan lanjutan?
Context : GAME-146 mengusulkan penggabung sebagai pembuat baru, termasuk bila ia menggabungkan stok pemain lain.
Blocking: Selesai.
Putusan : Pertahankan kegunaan biasa tetapi tolak hasil gabungan sebagai bukti produksi lintas profesi atau lanjutan. Diubah PO 2026-12-24: hasil gabungan sah menurut GAME-290.
Impact  : Perantara dapat menyamarkan stok sendiri atau hadiah sebagai hasil pemasok.
```
