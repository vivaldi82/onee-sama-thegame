# Praktik dengan alat

Hitungan ringan Claude setelah TASK-074. Semua angkanya kandidat uji.

Pada TASK-074, Blacksmith tertinggal bila pemain memilih praktik yang paling menguntungkan dirinya. Satu alat membutuhkan satu kali produksi penuh, sedangkan EXP praktiknya sama dengan satu bahan pada tahap yang sama. Praktik dengan alat karena itu menjadi pilihan termahal untuk EXP yang sama.

Calonnya: praktik dengan alat buatan Blacksmith memberi EXP pemain 1,5 kali barang lain pada tahap yang sama. EXP ini hanya menaikkan level pemain, bukan level profesi atau uang.

`node saring.mjs` memakai model dan calon TASK-074 dengan 20 benih lain, 80 pasar per baris. Batas lulus 72. Tiga angka pertama ialah pasar yang lulus menurut syarat lama, gabungan saja dan usulan penuh (OQ-164). Saldo ialah uang per akun dibanding rata-rata, batas 0,75.

| EXP alat | Cara memilih barang | Lama / gabungan / penuh | Saldo Blacksmith | Saldo terendah |
|---:|---|---:|---:|---:|
| 1 | Acak | 34 / 59 / 76 | 1,08 | 0,89 |
| 1 | Termurah | 35 / 61 / 76 | 1,14 | 0,91 |
| 1 | Praktik demi keuntungan sendiri | 23 / 55 / 74 | **0,67** | 0,67 |
| 1 | Praktik demi keuntungan sendiri dan termurah | 19 / 45 / 70 | **0,69** | 0,69 |
| 1,5 | Acak | 36 / 60 / 78 | 1,10 | 0,89 |
| 1,5 | Termurah | 32 / 59 / 77 | 1,16 | 0,91 |
| 1,5 | Praktik demi keuntungan sendiri | 33 / 55 / 75 | 1,12 | 0,89 |
| 1,5 | Praktik demi keuntungan sendiri dan termurah | 33 / 54 / 77 | 1,12 | 0,84 |

Pengali 1,25 juga memenuhi keempatnya, tetapi pembeli termurah tepat pada batas 72. [Hasil lengkap](hasil.txt).

Percobaan awal pada benih lain menunjukkan bahwa melarang praktik dari profesi yang sama dua kali berturut-turut tidak membantu Blacksmith (0,67). Memberi pengali yang sama pada struktur Builder membuat Builder terlalu unggul (1,31).

Keterbatasan: pengali dipilih dan diperiksa oleh Claude pada benih yang sama. TASK-075 memeriksanya dengan benih baru.
