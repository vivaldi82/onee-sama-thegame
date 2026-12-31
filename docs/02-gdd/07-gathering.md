# Bab 07 · Gathering

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Miner memasok bahan mentah bagi Blacksmith dan Jewelcraft, termasuk ketika pasar masih kosong.

## Aturan inti

GAME-241 Miner aktif dapat memulai atau memulihkan pasokan melalui pekerjaan dasar tanpa barang, perlengkapan atau struktur (OQ-027).

GAME-242 Tambang logam memasok Blacksmith dan Tambang kristal memasok Jewelcraft. Hasil kedua cabang tidak saling menggantikan (OQ-027).

GAME-243 Pada kedua cabang, penambangan lintas profesi mengonsumsi hasil Peracikan ekstraktan dan mengauskan struktur Konstruksi tambang. Keduanya boleh berupa hasil dasar (GAME-207).

GAME-244 Untuk penambangan lanjutan, setiap unit dari kedua jalur harus berasal dari produksi lintas profesi atau lanjutan pemain lain (OQ-029).

## Aturan tepi

GAME-245 Miner dapat memakai struktur tambang tanpa memiliki rumah (OQ-027).

GAME-246 Pemakaian terakhir struktur tetap menghasilkan bahan. Pemakaian berikutnya memerlukan perbaikan atau penggantian sesuai Bab 05 (OQ-028).

## Kondisi kegagalan

GAME-247 Jika Miner memilih hasil Peracikan pengikat atau Konstruksi bengkel, penambangan lintas profesi dan lanjutan gagal tanpa konsumsi atau keausan.

GAME-248 Jika hasil tidak muat setelah konsumsi, sistem menolak aksi sebelum memotong energi atau mengubah stok (USULAN, OQ-041).

## Interaksi dengan sistem lain

GAME-249 Bab 09 menentukan jumlah dan tahap hasil. Bab 12 menghitung EXP pelaksana tanpa menunggu pembeli (GAME-214–215).

GAME-250 Penambangan menghasilkan bahan tanpa upah langsung. Pada Miner, `work` hanya memberi uang dan EXP. Bahan hanya mungkin dari cerita dengan kit menurut GAME-236 (OQ-037, CR-002, GAME-224, USULAN, CR-005, CR-011).

GAME-251 Beralih cabang atau menjalankan `work` tetap memakai sisa energi dan jeda kerja yang sama (USULAN, OQ-046, CR-002).

## Anti-exploit

GAME-252 Jika dua penambangan memerlukan ekstraktan terakhir, hanya penambangan yang memperolehnya dapat mengauskan struktur dan memberi hasil.

GAME-253 Pengulangan permintaan yang sama dari server lain tidak menambah bahan atau EXP lagi (GAME-002, GAME-372).

GAME-254 Struktur buatan Miner sewaktu menjadi Builder tetap gagal untuk penambangan lanjutan setelah diperbaiki pemain lain (GAME-123, OQ-029).

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Bahan mentah | Penambangan sesuai cabang | Penempaan atau pengolahan sesuai Bab 09 |
| Ekstraktan dan struktur | Alchemy dan Builder | Ekstraktan habis saat dipakai. Struktur keluar saat rusak total |

## Balancing assumption

Uji pemulihan pasar dengan hasil dasar kedua pemasok. Hilangkan hanya Konstruksi tambang dan periksa apakah Miner masih bisa memasok bahan dasar tetapi kehilangan produksi lintas profesi (RSK-018).

## Parameter terbuka

Jumlah mengikuti Bab 09, keausan Bab 05, energi dan jeda Bab 10. Tidak ada parameter tambahan.

## OPEN QUESTION

OPEN QUESTION: Nilai parameter mengikuti bab rujukan. OQ-041 dan OQ-046 sudah menentukan akibat stok penuh dan biaya aksi, dan OQ-052 menentukan perbedaan antarprofesi (GAME-231).
