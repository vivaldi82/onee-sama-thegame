# Batas 5% dan penjualan langsung

**Dalam simulasi, lebih banyak barang laku lewat pasar. Belum terlihat penumpukan stok yang konsisten.** Risiko terbesar muncul ketika satu pembelian mahal mengubah harga acuan bahan.

Model S0 menjalankan 40 pasar selama lima pekan. Tiap benih mencakup 50 dan 100 pemain dengan minat latihan dan pameran 25% dan 65%. Rentang di bawah menunjukkan hasil terendah dan tertinggi dari sepuluh benih, masing-masing menggabungkan empat pasar. Semua angka bersifat eksperimental.

## Ke mana barang yang ditolak pergi?

Saat membeli masukan produksi, pemain punya peluang 50% untuk menghubungi pemasok. Mereka menawarkan sekitar 70% harga pasar. Dalam skenario utama, setelah penolakan, peluang membeli unit yang sama di pasar dengan harga semula adalah 50%.

| Batas langsung | Usulan | Ditolak | Beralih saat itu | Batal saat itu | Stok akhir |
| --- | ---: | ---: | ---: | ---: | ---: |
| Tanpa batas untung | 37.865 | 0 | 0 | 0 | 7.837 |
| Biaya acuan saja | 39.332 | 5.311 | 2.666 | 2.645 | 7.784 |
| Biaya + 5% | 40.181 | 8.045 | 3.987 | 4.058 | 7.863 |

Dengan batas 5%, **20,0% usulan ditolak** (18,4–22,1%). Ada unit yang berulang kali gagal dibeli. Dari 3.360 unit berbeda yang sempat batal, 3.281 kemudian laku di pasar, 47 laku langsung dan 32 masih tersedia. Pembeli berikutnya bisa berbeda.

Dibandingkan tanpa batas untung, pasar menjual rata-rata 138,4 unit lebih banyak per pasar (99,8 hingga 218,8). Penjualan seluruh jalur berubah −4,9 unit (−64,5 hingga +92,3) dan stok akhir +0,7 unit (−13,5 hingga +18). Keduanya berubah arah antarbenih.

Jika semua pembeli beralih, 6.687 usulan ditolak dan semuanya laku di pasar. Jika seluruh pembeli batal saat itu, dari 6.716 unit berbeda yang sempat batal, 69 tersisa. Saat mitra menawarkan harga pasar penuh dengan peluang beralih 50%, hanya 545 dari 37.238 usulan ditolak (1,5%).

## Berapa bagian yang berasal dari tambahan 5%?

Jalannya produksi berubah setelah transaksi, sehingga jumlah usulan berbeda. Saat menguji ulang **37.865 usulan yang sama** dari skenario tanpa batas, biaya acuan saja menolak 4.960 usulan. Tambahan 5% menjadikan jumlahnya 7.369, naik 6,36 poin persentase (5,63–7,12).

## Penerimaan penjual per akun per pekan

Angka mencakup penjualan barang setelah potongan. Pembelian bahan dan biaya lain belum dikurangi. Kolom terakhir membandingkan skenario utama dengan tanpa batas untung.

| Profesi | Tanpa batas | Biaya + 5% | Rentang selisih |
| --- | ---: | ---: | ---: |
| Miner | 133,09 | 139,55 | +3,71 hingga +9,49 |
| Blacksmith | 103,65 | 107,00 | +0,19 hingga +6,81 |
| Jewelcraft | 136,00 | 140,08 | −1,89 hingga +7,77 |
| Alchemy | 118,81 | 123,64 | −0,69 hingga +8,67 |
| Builder | 110,38 | 113,90 | −0,15 hingga +9,38 |

Hanya Miner dan Blacksmith menerima lebih banyak di seluruh benih. Jika pembandingnya biaya acuan saja, selisih berganti tanda pada kelima profesi. Belum ada bukti konsisten bahwa tambahan 5% sendiri menaikkan penerimaan.

## Saat harga bahan melonjak

Uji terpisah memakai 22.688 usulan dengan riwayat lengkap. Dengan lima penjualan terakhir, saat semua harga bahan menjadi tiga kali lipat, penolakan naik dari 30,4% ke 99,8%. Harga tawaran tetap.

Untuk menguji pembelian antarakun, satu akun membeli satu unit bahan pertama dari akun terkait seharga sepuluh kali harga terakhir. Pembandingnya satu pembelian pada harga terakhir. Keduanya menggantikan satu transaksi tertua.

| Riwayat | Rerata acuan bahan, biasa → mahal | Usulan ditolak, biasa → mahal |
| --- | ---: | ---: |
| 5 penjualan | 5,19 → 14,56 | 30,8% → 99,5% |
| 20 penjualan | 5,26 → 7,60 | 30,3% → 77,5% |

Riwayat lebih panjang meredam lonjakan, tetapi 75,4–79,9% usulan masih ditolak pada 20 penjualan. Uji ini mengukur perubahan harga minimum sesaat. Frekuensi manipulasi dan kesediaan pemain membayar harga pasar belum diketahui. Keduanya perlu diuji di Phase 7.

[Metode, asumsi dan cara mengulang](../../../docs/ai/tasks/TASK-047-simulasi-untung-minimal.md#hasil) · [Data per pasar](pasar.jsonl)
