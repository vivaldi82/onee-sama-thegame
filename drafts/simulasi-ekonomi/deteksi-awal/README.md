# Hitungan awal deteksi akun ganda

PO meminta pendeteksian akun ganda didahulukan (2027-01-01 14:26). Contohnya empat akun dummy memasok satu akun.

**Pola yang diuji:** dalam 28 hari, sedikitnya dua akun mengirim sedikitnya separuh belanjanya, setelah dikurangi uang yang kembali, kepada satu pemain yang sama. Akun dengan belanja di bawah 100 RC tidak dinilai.

| Jumlah pemain | Dua dummy atau lebih, tertangkap | Satu dummy, tertangkap | Pemain biasa, salah ditandai |
|---|---:|---:|---:|
| 50 | 100 dari 100 | 0 dari 80 | 0 dari 4.515 |
| 100 | 276 dari 276 | 0 dari 23 | 1 dari 9.020 |

Jalankan `node uji.mjs`, sekitar lima detik. Model dan angkanya dari TASK-077 dengan 20 benih, minat praktik 25% dan jendela 28 hari.

Batas uji:

- Dummy di model hanya `work`, lalu menyerahkan seluruh uangnya kepada akun utama lewat satu pembelian mahal per pekan. Dummy yang menyamar belum ada.
- Pembeli lain memilih barang tanpa mengenal penjualnya. Teman yang setia membeli dari satu orang belum ada, sehingga salah tanda pada permainan nyata pasti lebih tinggi.
- Satu dummy saja tidak tertangkap.

[TASK-078](../../../docs/ai/tasks/TASK-078-uji-deteksi-akun-ganda.md) menguji ketiganya.
