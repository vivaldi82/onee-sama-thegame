# Titipan yang tahan terhadap pembeli termurah

Hitungan ringan Claude setelah TASK-073. Hasilnya memilih satu calon bagi TASK-074 dan bukan validasi. Angkanya belum menjadi parameter permainan.

Model disalin dari `../titipan-senilai/`. Tanpa opsi baru, hasilnya sama persis pada dua pemeriksaan. Jalankan `node saring.mjs rancangan.json segar` di folder ini, sekitar 30 detik. Keluarannya ada di `hasil-segar.txt`. Setiap baris memakai 80 pasar dengan benih yang tidak dipakai saat memilih calon.

## Penyebab

Pemain yang selalu membeli barang termurah menyerahkan barang tahap dasar hampir setiap hari. Nilai jual beli turun, sehingga potongan pasar ikut turun dan uang kembali menumpuk.

## Perbaikan

1. **Onee-sama menyebut tahap barang yang diminta hari itu** (dasar, lintas profesi atau lanjutan tingkat 1, dengan peluang sama). Pemain bebas memilih jenisnya. Tahap lain diterima hanya bila tahap itu tidak ditawarkan.
2. **Potongan pasar naik dalam dua langkah:** 10% mulai 105% acuan uang dan 15% mulai 115%. Sebelumnya langsung 15% mulai 115%.

| Rancangan | Syarat lama | Gabungan saja | Usulan penuh | Hari 180/60 |
|---|---:|---:|---:|---:|
| TASK-073 | 28 | 50 | 72 | 1,11 |
| TASK-073, pembeli termurah | 16 | 38 | 23 | 1,33 |
| Tahap diminta | 25 | 49 | 69 | 1,12 |
| Tahap diminta, pembeli termurah | 29 | 55 | 73 | 1,11 |
| **Tahap diminta, potongan dua langkah** | 33 | 61 | 77 | 1,12 |
| Sama, pembeli termurah | 36 | 59 | 78 | 1,11 |
| Sama, praktik menurut keuntungan sendiri | 28 | 59 | 78 | 1,11 |
| Sama, termurah dan praktik menurut keuntungan | 37 | 65 | 74 | 1,10 |
| Sama, peluang mencoba 50% | 37 | 73 | 67 | 1,19 |
| Sama, peluang mencoba 50%, termurah | 40 | 73 | 59 | 1,21 |
| Sama, peluang mencoba 40%, termurah | 35 | 60 | 20 | 1,30 |
| Sama, tanpa Toko, kosmetik dan pindah | 57 | 78 | 77 | 1,14 |

Angka ialah pasar lulus dari 80, batasnya 72.

- **Syarat lama:** semua syarat dinilai di tiap pasar.
- **Gabungan saja:** bagian uang profesi dan waktu ke level 25 dinilai pada gabungan pasar.
- **Usulan penuh:** seperti gabungan, dan uang yang dibawa pemain berhenti dikembalikan ke hitungan kestabilan.

## Batas yang masih ada

- Syarat lama praktis tidak dapat mencapai 72. Bila label profesi dikocok sehingga semua setara, sekitar 31 dari 80 pasar tetap gagal pada bagian uang 10%.
- Pada gabungan saja, calon ini mencapai 61. Hampir semua sisanya gagal pada kestabilan per empat pekan.
- Peluang mencoba 50% tidak lagi lulus usulan penuh (67 dan 59). Potongan yang lebih lembut membutuhkan titipan yang lebih sering diisi daripada TASK-073. Batas amannya belum dicari.
- Bila praktik dipilih menurut keuntungan, saldo Blacksmith 0,74 kali rata-rata, sedikit di bawah batas 0,75.
- Saat melarang barang tahap dasar, selisih pendapatan antarprofesi terlalu besar. Cara itu ditolak. Potongan 17%, tangga upah lain dan potongan sampai 20% juga dicoba. Tidak ada yang lebih baik secara jelas dengan aturan sesederhana ini.
