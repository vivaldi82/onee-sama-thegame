# Deteksi akun ganda dalam 28 hari

**Kedua syarat uji sintetis terpenuhi.** Pola polos dan harga wajar masing-masing menghasilkan 120/120 dugaan kuat dengan ≥2 dummy. Setiap kombinasi 50 atau 100 pemain dan 2, 4 atau 8 dummy mencapai 20/20 (batas 90%). Tidak ada pemain jujur dalam dugaan kuat (batas 1% per kelompok). **Separuh peniru teman lolos** dengan keuntungan rata-rata 102,9 RC per pekan.

## Apa yang dilihat Owner

1. Hitung harga bruto dari pembeli ke penjual. Khusus harga satuan ≤½ median, balik arah dan hitung selisih harga sebagai bantuan barang. Gunakan median bawah jenis, tahap dan mutu yang sama jika ada ≥10 penjualan dari ≥3 penjual.
2. Pilih pemasok dengan arus keluar ≥80 RC dan arus bersih ke satu penerima ≥25% arus keluar. Lanjutkan bila para pemasok menyumbang ≥5% arus masuk penerima.
3. **Perlu dilihat Owner** bila ada pemasok yang hampir hanya bekerja (≥12 aksi berenergi, ≥85% `work`, titipan atau belanja pribadi ≤4 hari) atau memberi harga menyimpang (≥½ nilai hubungan pada harga ≤½ atau ≥2 kali median).
4. **Kuat dugaan akun ganda** bila ≥2 pemasok hampir hanya bekerja dan masing-masing menunjukkan harga menyimpang atau pembelian cepat (≤15 detik, ≥2 kali dan ≥½ transaksi pasangan). Sisanya tanpa petunjuk cukup **tampak bermain bersama**, termasuk akun yang datanya sedikit.

## Hasil per pola

Setiap baris mencakup 160 akun utama, masing-masing 40 dengan 1, 2, 4 dan 8 dummy. Jujur menghitung tinjauan dari 11.240 akun lain per baris. RC menunjukkan keuntungan rata-rata per pekan.

| Pola | Kuat | Tinjau | Lolos | Jujur | RC | RC lolos |
|---|---:|---:|---:|---:|---:|---:|
| Polos | 120 | 40 | 0 | 0 | 894,0 | – |
| Harga wajar | 120 | 40 | 0 | 0 | 118,2 | – |
| Belanja di luar 30% | 120 | 40 | 0 | 0 | 595,6 | – |
| Belanja di luar 50% | 120 | 40 | 0 | 0 | 411,9 | – |
| Belanja di luar 70% | 120 | 40 | 0 | 3 | 227,9 | – |
| Berantai | 0 | 160 | 0 | 0 | 776,4 | – |
| Bergilir | 119 | 40 | 1 | 0 | 643,1 | 0,0 |
| Barang murah | 106 | 30 | 24 | 0 | 54,0 | 19,8 |
| Meniru teman | 0 | 80 | 80 | 1 | 114,6 | 102,9 |

Keuntungan = (selisih saldo akhir + selisih belanja pilihan) ÷ 4 terhadap pasar berbenih sama tanpa pembelian terarah. Stok tersisa tidak dinilai. Sebanyak 17/24 pelaku barang murah dan 65/80 peniru yang lolos melampaui batas kecil 10 RC per pekan (satu `work` pemula). Satu dummy memakai jalur langsung. Semua 120 rantai dengan perantara masuk tinjauan.

## Risiko bagi pemain jujur

Dari 104.360 pengamatan akun selama 28 hari, Owner perlu melihat 51. Pemain umum menyumbang 10/103.480, keluarga 24/240, teman 17/400, penjual tunggal 0/40 dan pasar kecil 0/200. Semua tinjauan keluarga berasal dari bantuan kakak (24/80). Pasangan biasa dan pengguna perangkat bergantian masing-masing 0/80. Di kelompok teman, hasilnya 6/200 pada belanja 50% dan 11/200 pada 80%.

Setiap petunjuk diuji sendiri setelah penyaringan pada 1.440 pelaku dan 104.360 pengamatan jujur.

| Petunjuk | Pelaku | Jujur | Manfaat atau risiko |
|---|---:|---:|---|
| Hampir hanya bekerja | 1.285 | 33 | Menangkap pembelian harga wajar |
| Bantuan searah tanpa pemakaian | 1.414 | 165 | Teman juga menyimpan stok |
| Harga | 1.095 | 20 | Menambah 50 kasus di luar pola kerja |
| Jeda | 1.084 | 0 | Menguatkan 120 kasus harga wajar |
| Bermain bergiliran | 1.392 | 133 | Juga terjadi pada keluarga |
| Urutan dan jam serupa | 919 | 120 | Teman bermain serentak |
| Umur berdekatan | 1.401 | 80 | Teman mendaftar bersama |

Gabungan tujuh petunjuk menemukan 1.415 pelaku tetapi memberi tanda kuat pada 80 teman. Aturan terpilih menemukan 1.335. Syarat lebih ketat yang mewajibkan pola kerja disertai harga atau jeda hanya menemukan 1.205 dan menyisakan dua tinjauan jujur.

## Bukti sebelum menindak

Cocokkan harga dengan penjualan sejenis, pembayaran dengan ledger, lalu telusuri pemakaian atau penjualan kembali barang. Pada rantai dan rotasi, ikuti urutan transfer sampai penerima akhir. Periksa juga bantuan balik, produksi sendiri dan hak yang diduga diambil berulang. **Owner memutuskan setelah memeriksa kesengajaan dan manfaat.** Tanda tidak menjatuhkan sanksi (FR-115, GAME-814).

Dalam 80 pasar TASK-077, transfer menambah jarak saldo 165,01 RC. Tanpa transfer, akun utama tertinggal 17,94 RC. Hasil bersihnya 147,07 RC (416 lawan 269 setelah pembulatan).

Jam dan minat belanja merupakan asumsi. Peniru bermain serentak, menunggu 5–60 menit dan membeli koleksi satu atau dua hari per pekan. Hasil tidak membuktikan kendali akun. [Rincian](hasil.json), [aturan beku](beku.json), [metode dan waktu SQL](../../../docs/ai/tasks/TASK-078-uji-deteksi-akun-ganda.md#hasil-diisi-pelaksana).
