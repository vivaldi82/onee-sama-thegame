# Kesulitan boss setelah rilis pertama

**Uji petunjuk sebelum pemain mengeluarkan bekal.** Dalam simulasi solo, pemain yang membaca dan membawa barang bagus menghabiskan sekitar sepertiga lebih sedikit bekal sampai menang. Kemah paling berguna bagi pemain yang menebak. Begitu semua jawaban tersebar, manfaatnya hilang.

## Tiga pemain menghadapi boss yang sama

| Persiapan | Menang pada laga pertama | Laga sampai menang | Biaya terpakai | Belanja dari nol |
|---|---:|---:|---:|---:|
| Minimal, mutu rendah dan menebak | 40% | 2,21 | 29,53 | 43,66 |
| Baik, mutu bagus dan 80% tepat per babak | 70% | 1,39 | 20,26 | 52,33 |
| Sangat baik, mutu tinggi, selalu tepat dan membawa kemah | 90% | 1,11 | 20,30 | 87,50 |

Biaya rata-rata mencakup bahan habis, bagian alat yang aus dan kemah jika dibawa. Pemain yang membeli semuanya dari nol perlu uang lebih banyak untuk mutu bagus. Sisa alat masih bisa dipakai. Harga alat uji masing-masing 1, 2 dan 4 kali harga acuan dengan umur 10, 12 dan 15 pemakaian.

**Usulan rumus.** Peluang awal 30% bertambah sebesar rata-rata nilai mutu perlengkapan dan struktur (0, 16 atau 30 poin persentase), 10 poin per jawaban tepat dalam tiga babak dan 5 poin per kekalahan beruntun. Party memakai rata-rata mutu dan bonus kalah seluruh anggota serta mendapat 1 poin per anggota tambahan, dengan batas akhir 95% untuk solo maupun party.

Setiap babak menawarkan tiga pilihan. Satu kemah menutupi satu kesalahan bersama dan habis sesudah laga. Pada laga pertama, manfaat rata-ratanya 9,63 poin untuk penebak, 4,88 untuk pembaca dan 0 jika semua tepat. Peluang tidak pernah turun saat mutu naik, jawaban membaik atau kemah ditambah. Di batas atas, hasil bisa sama.

**Keberuntungan lebih berpengaruh dalam satu laga.** Dengan ketiga profil sama banyak, persiapan menjelaskan 19% variasi hasil satu laga dan 70,7% variasi jumlah kemenangan dalam sepuluh laga. Bila chat membocorkan semua jawaban mingguan, angka kedua turun menjadi 47,7%. Peluang awal menurut mutu tetap berbeda, masing-masing 60%, 76% dan 90%.

**Setelah kalah**, bonus berlaku sampai menang lalu kembali nol. Risiko penebak kalah lima kali sejak awal turun dari 7,78% menjadi 2,97%. Sengaja menjawab salah dengan bekal murah lalu bersiap baik bila kalah memakan 26,67, lebih mahal daripada langsung bersiap baik.

## Solo dan party

Jika semua membaca dan menjawab secara mandiri, peluang awal solo 70%. Untuk party berisi 2, 3, 4 dan 5 orang, peluangnya 71%, 75,36%, 77,03% dan 78,84%. Dalam party terbesar, satu anggota bermutu rendah menurunkannya menjadi 75,64%, atau 74,16% bila ia juga menebak.

Hitung suara terbanyak selama 30 detik. Undi hanya pilihan yang seri di urutan teratas. Abaikan suara yang tidak masuk. Babak tanpa suara tidak memberi poin dan kemah tidak menolong. Jika peluang tiap anggota merespons per babak 90%, peluang pasangan menang menjadi 70,76%.

## Kemah dan penjualan Builder

Dari 40 pasar TASK-050, simulasi mengandaikan 600 peserta solo sudah mencapai Advance. Mereka membeli hanya jika perkiraan penghematan melebihi harga 2 dan kas cukup. Penjualan awal Builder sebesar 27.764 unit mencakup semua produk lama.

| Laga per peserta dalam lima pekan | Kemah laku | Total unit Builder | Hasil bersih kemah |
|---:|---:|---:|---:|
| 1 | 200 | 27.964 | −132,11 |
| 5 | 990 | 28.754 | +169,65 |
| 15 | 1.644 | 29.408 | +511,57 |

Hanya penebak membeli. Pada frekuensi tengah, satu jawaban bocor menyisakan 659 penjualan. Semua jawaban bocor atau harga naik ke 3 membuat penjualan nol. Produksi per 12 unit merugikan Builder saat peminat sedikit. Model menahan penjualan lama tetap dan mengasumsikan pasokan tambahan. Pemain nyata, perebutan bahan dan perubahan harga belum teruji.

## Tiga usulan untuk PO

1. Uji rumus dan tampilkan contoh petunjuk pada pengumuman boss mingguan sebelum pemain membayar bekal.
2. Uji pemungutan suara dengan undian saat seri. Periksa lagi hadiah per anggota ketika peluang mencapai batas.
3. Tunda penetapan resep kemah sampai ada bukti minat. Pertahankan struktur wajib.

Perubahan memerlukan CR untuk alur boss dan suara (GAME-932–934, 945–950), serta kemah (GAME-157–158, 344). Semua angka masih eksperimen. [Metode dan pemeriksaan](../../../docs/ai/tasks/TASK-051-simulasi-kesulitan-boss.md#hasil).
