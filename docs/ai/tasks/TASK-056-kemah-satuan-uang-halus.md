# TASK-056: Kemah dengan satuan uang yang lebih halus

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Done

## Fase dan batas
Fase aktif: Phase 4. Kemah menyusul setelah rilis pertama, jadi tugas ini hanya eksplorasi. Dokumen di luar folder keluaran, brief ini dan HANDOFF tidak diubah.

## Tujuan
TASK-054 lolos 54/54 bila biaya dihitung per pemakaian, tetapi 0/54 bila seluruh paket 15 kemah dibayar di muka. Uji apakah masalahnya hilang ketika satuan uang lebih halus, sehingga kemah dapat dijual satuan atau dalam paket kecil. PO meminta rancangan yang tidak rapuh.

## Dugaan yang diuji
Semua harga, upah, biaya dan dompet dikalikan faktor yang sama, misalnya 10 atau 100, sehingga nilai relatif tidak berubah dan hanya langkah harga menjadi lebih kecil. Potongan pasar ikut dikalikan. Potongan yang tetap per penjualan dapat tetap menjadi penghalang bagi barang murah. Karena itu bandingkan:
1. penjualan satuan;
2. paket kecil, paling banyak 8 kemah;
3. hasil per resep yang berbeda, selama setiap resep masih menambah penjualan pemasok lebih banyak daripada bekal yang diselamatkan.

Bila penjualan satuan hanya gagal karena potongan tetap, sebutkan berapa besar potongan yang membuatnya lolos. Jangan mengusulkan perubahan aturan pasar.

## Dokumen input
- `drafts/simulasi-ekonomi/kemah-kokoh/` serta Hasil dan Tinjauan Claude di TASK-054
- `drafts/simulasi-ekonomi/kemah/`
- `docs/02-gdd/14-*.md`: GAME-063, GAME-522 dan GAME-524

## Sasaran
- Semua batas TASK-053 dan pengertian kokoh TASK-054 tetap. Batas biaya 15% berlaku pada **pembayaran penuh saat membeli**.
- Langkah harga untuk "tiga harga berurutan" sedikitnya 10% dari harga tengah. Langkah yang lebih kecil tidak membuktikan kekokohan.
- Pemain yang hanya merencanakan lima laga tetap mau membeli.
- Bila tidak ada yang lolos, sebutkan batas mana yang saling bertentangan. Setelah tugas ini tidak ada penalaan lanjutan sebelum Phase 7.

## Aturan uji
Benih penalaan dan validasi terpisah, paling banyak dua rancangan dibekukan, satu validasi.

## Batasan
- Jangan menjalankan Git, menambah dependensi, mengubah folder simulasi lain, atau menyentuh `drafts/onee-sama/`, `.worktrees/` dan brief TASK-007 s.d. TASK-020 serta TASK-055.
- Jangan membagi tugas ini lagi. Hal yang belum ditentukan ditulis sebagai OPEN QUESTION di Hasil, tanpa ID.

## Output yang diharapkan
Di `drafts/simulasi-ekonomi/kemah-satuan/`: skrip, parameter, hasil ringkas, satu perintah pemeriksaan, dan `HASIL.md` paling banyak 1 halaman untuk PO.

## Kriteria selesai
- [x] Dugaan dijawab dengan angka, termasuk titik gagal di kedua sisi rentang.
- [x] Hasil dapat diulang dan angka laporan dicocokkan lewat skrip.
- [x] HANDOFF diperbarui. Baca ulang berkas itu tepat sebelum menulis.

---

## Hasil

Ditulis Claude pada 2026-12-31. Codex menyelesaikan model, penalaan, satu validasi, pemeriksaan dan [laporan PO](../../../drafts/simulasi-ekonomi/kemah-satuan/HASIL.md), lalu berhenti karena batas pemakaiannya habis sebelum mengisi bagian ini dan HANDOFF. Semua angka di bawah berasal dari berkas Codex.

Pemeriksaan dari root, tanpa menulis arsip:

```powershell
node drafts/simulasi-ekonomi/kemah-satuan/periksa.mjs
```

- **Dugaan terjawab sebagian.** Dengan uang dikalikan 100, paket isi 5 seharga 158–194 lolos 54/54 untuk rencana 5 laga dan 54/54 untuk 15 laga, dengan batas biaya 15% pada pembayaran penuh. Resep menghasilkan 70 kemah untuk 14 pesanan.
- **Pembanding** dengan hasil resep 65 kemah dan penyelamatan 4,5% lolos 35/54.
- **Penjualan satuan gagal**, juga tanpa potongan. Pemain menerima harga rendah paling tinggi 32, sedangkan Builder memerlukan sedikitnya 41 bila ada 20 pemesan. Paket isi 2, 3, 4, 6, 7 dan 8 tidak memiliki harga yang memenuhi kedua sisi.
- **Titik gagal.** Harga 157 tidak menutup biaya. Harga 195 dengan peluang cap terendah ditolak sebagian pemain. Peluang cap 10,8% terlalu kecil pada harga 194, dan 12,8% terlalu besar pada harga 158.

## Tinjauan Claude (2026-12-31)

Diterima sebagai eksplorasi. `periksa.mjs` dijalankan ulang dan lulus.

- Rancangan ini kokoh terhadap harga, bonus, selera dan lama bermain. Masalah pembayaran di muka dari TASK-054 hilang.
- Rancangan ini belum kokoh terhadap jumlah pembeli. Di titik tengah untuk 5 laga, kemah terjual di 0 dari 40 pasar pada minat 5%, 20 dari 40 pada minat 20%, dan 40 dari 40 pada minat 50%.
- Syarat "terjual" pada minat sedang hanya menuntut lebih dari nol. Kombinasi terlemah menjual 28 paket di seluruh 40 pasar, jadi 54/54 tidak berarti selalu ramai.
- Penyebabnya adalah 14 pesanan dalam satu pekan. Jumlah pemain sungguhan baru diketahui setelah rilis, jadi penalaan berhenti sampai Phase 7.
- Skala uang 100 hanya alat uji. Satuan uang permainan tetap menjadi keputusan Phase 7.
