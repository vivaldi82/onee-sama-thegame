# TASK-080 · Deteksi akun ganda selama 28 hari

**Lulus pada 50 benih sintetis.** Dengan 2, 4 atau 8 dummy, 300/300 pelaku polos masuk dugaan kuat dan 300/300 pelaku harga wajar masuk tinjauan. Keduanya mencapai 50/50 pada tiap kombinasi jumlah dummy dan ukuran pasar (50 atau 100 pemain), melampaui syarat 90%.

Setelah [penyaringan TASK-078](../deteksi-akun/HASIL.md), Owner meninjau penerima bila ada pemasok yang hampir hanya bekerja atau memberi harga menyimpang. **Dugaan kuat** memerlukan sedikitnya dua pemasok yang masing-masing memenuhi kedua ciri itu dan menerima kembali paling banyak 10% dari nilai yang diberikan. Jeda pembelian hanya ditampilkan sebagai bukti.

| Sasaran | Jumlah | Kuat ringkas | Kuat dua | Kuat baru | Tinjau baru | RC/pekan |
|---|---:|---:|---:|---:|---:|---:|
| 1 · Saling membeli, wajar | 1.200 | 295 | 0 | 0 | 646 | |
| 2 · Membantu satu orang, wajar | 1.200 | 297 | 0 | 0 | 656 | |
| 3 · Searah 3×, produksi dan belanja pribadi | 300 | 0 | 0 | 0 | 300 | |
| 4 · Saling membeli 3× | 1.200 | 600 | 600 | 0 | 1.200 | |
| 5 · Searah 3×, santai, di luar syarat | 300 | 300 | 300 | 300 | 0 | |
| Teman, belanja 50% | 400 | 100 | 0 | 0 | 230 | |
| Teman, belanja 80% | 400 | 101 | 0 | 0 | 252 | |
| Pemain umum | 604.800 | 0 | 0 | 0 | 20 | |
| Polos | 400 | 300 | 300 | 300 | 100 | 889,3 |
| Harga wajar | 400 | 300 | 0 | 0 | 400 | 114,7 |
| Belanja di luar 30% | 400 | 300 | 300 | 300 | 100 | 589,6 |
| Belanja di luar 50% | 400 | 300 | 300 | 300 | 100 | 409,7 |
| Belanja di luar 70% | 400 | 300 | 300 | 299 | 101 | 223,5 |
| Berantai | 400 | 0 | 0 | 0 | 400 | 785,9 |
| Bergilir | 400 | 299 | 299 | 299 | 100 | 647,9 |
| Barang murah | 400 | 251 | 251 | 249 | 63 | 51,7 |
| Meniru teman | 400 | 0 | 0 | 0 | 200 | 113,5 |
| Polos, target balik 12% | 400 | 300 | 300 | 1 | 399 | 869,9 |

**Batas 1% lulus** dengan 0/100 dugaan kuat pada masing-masing dari 39 bentuk keluarga 1–4 dan 8 bentuk teman, serta 0/604.800 pemain umum. Nomor 1 dan 4 memakai golongan tertinggi dalam keluarga, sisanya menghitung penerima. Nomor 4 mengembalikan 37,5–50%. Semua 200 penjual teman santai yang dibeli cepat turun dari kuat ke tinjauan.

Per 1.000 pengamatan akun, Owner perlu meninjau 0,033 pemain umum, 179,6 anggota keluarga 1–4 dan 120,5 anggota kelompok teman. Proporsi keluarga nyata belum diketahui.

**Batas deteksi.** Pada nomor 5, menambah hari belanja pribadi dari empat menjadi lima menurunkan 300/300 penerima ke tinjauan. Pelaku yang menargetkan pengembalian 12% membayar balik 11,86% secara keseluruhan. Dengan ≥2 dummy, 299/300 turun ke tinjauan. Keuntungan dalam tabel mencakup 1, 2, 4 dan 8 dummy, masing-masing 100 penerima, berdasarkan selisih saldo dan belanja pilihan terhadap kontrol.

Owner perlu memeriksa aliran balik per pasangan, produksi sendiri dan pemakaian barang sebelum menindak. Riwayat searah yang identik tidak membuktikan siapa yang mengendalikan akun. [Rincian per bentuk](hasil.json) · [Metode dan bukti](../../../docs/ai/tasks/TASK-080-uji-ulang-deteksi-keluarga.md#hasil-diisi-pelaksana)
