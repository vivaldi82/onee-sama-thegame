# CR-023 · Penutupan celah uang dan harga acuan

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-023 |
| Tanggal Diajukan | 2027-01-01 |
| Pengaju | Claude, berdasarkan telaah Codex pada [TASK-071](../ai/tasks/TASK-071-celah-uang-dan-harga-acuan.md) |
| Kelas | Major. Mengubah aturan permainan dan cara menghitung hadiah terendah. |
| Requested Change | Terapkan teks di bawah pada Bab 04, 12, 14 dan 18 serta SRS. |
| Reason | TASK-071 tidak menemukan celah yang menghasilkan uang tanpa batas. Empat aturan masih memberi keuntungan yang tidak dimaksudkan atau belum tegas. |
| Affected Systems | Permintaan Onee-sama, Toko dan tampilan asal barang di pasar. |
| Affected Documents | OS-GDD-001, OS-GDD-002, Bab 04, 12, 14 dan 18, OS-SRS-001, OS-RTM-001, OS-OQ-001, OS-ECO-001, OS-ECO-002. Menyusul di pekerjaannya masing-masing: `docs/05-database/` dan `docs/09-ux/`. |
| Affected Requirements | GAME-155, GAME-466, GAME-522, GAME-553, GAME-554, GAME-715. FR-074, FR-077, FR-085, FR-087, FR-160. Tidak ada aturan atau FR baru. |
| Database Impact | Harga satuan dihitung dari `trade`, tanpa tabel baru. Phase 6 perlu mencatat permintaan yang menerima hitungan sebuah pekerjaan. |
| Economy Impact | Tidak ada angka permainan yang berubah. Hadiah terendah tidak lagi ikut naik oleh satu sampai sembilan pembelian mahal dalam uji. Anggaran pekan tetap membatasi seluruh hadiah uang. |
| Security Impact | Mempersempit ECO-104. Dua akun milik satu orang masih dapat menggeser acuan dengan sepuluh pembelian mahal, sehingga Owner melihat jumlah penjual dan pembelinya. |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Syarat alat baru dan hitungan pekerjaan ditulis pada permintaan. Barang Toko diberi label di pasar. |
| Decision | Approved oleh PO, bersama OQ-162 pilihan 30%. Label jual ulang barang Toko sudah diputuskan PO pada 2027-01-01 09:33 UTC+9 |
| Decision Date | 2027-01-01, 17:30 UTC+9 |
| Related ADR | — |
| Implemented In | GDD 1.12, Rule Index 1.11, SRS 1.9, RTM 1.9, OS-SRS-002 1.7, OS-MVP-001 1.5, OS-ECO-001 0.8.5, OS-ECO-002 0.7, OS-ECO-004 0.5. `docs/05-database/` dan `docs/09-ux/` menyusul. |

## Yang berubah

| Sekarang | Menjadi |
|---|---|
| Hadiah terendah permintaan Onee-sama memakai harga rata-rata, sehingga satu pembelian mahal ikut menaikkannya | Memakai harga tengah dari 20 penjualan terakhir |
| Alat yang hampir habis boleh diserahkan dengan hadiah penuh | Hanya alat yang belum terpakai |
| Satu pekerjaan dapat dihitung untuk dua permintaan Onee-sama sekaligus | Dihitung untuk satu permintaan saja |
| Hiasan profil tidak disebut terikat | Terikat pada akun |
| Hak menjual ulang barang Toko belum tertulis | Boleh, dengan label Toko (sudah diputuskan PO) |

## Teks usulan GDD

GAME-155 Ditambah: "Barang yang dibeli dari Toko boleh dijual lagi di pasar dengan label Toko (PO 2027-01-01 09:33, CR-023)."

GAME-466 Ditambah: "Pekerjaan itu dihitung untuk satu permintaan Onee-sama saja, menurut GAME-553 (USULAN, CR-023)."

GAME-522 Ditambah: "Barang yang berasal dari Toko diberi label Toko (PO 2027-01-01 09:33, CR-023)."

GAME-553 Ditambah: "Alat yang sudah terpakai ditolak. Satu pekerjaan hanya dihitung untuk satu permintaan. Bila beberapa permintaan cocok, pekerjaan dihitung untuk permintaan yang berakhir paling dulu, kecuali pemain memilih permintaan lain sebelum bekerja (USULAN, CR-023)."

GAME-554 Kalimat hitungan batas diganti: "Batas itu adalah nilai tengah harga satuan dari `JUMLAH_ACUAN` penjualan terakhir barang yang sama di pasar, dikali jumlah unit yang wajib ia serahkan. Harga satuan satu penjualan adalah harga paketnya dibagi jumlah unitnya, dan satu paket dihitung sebagai satu penjualan. Bila `JUMLAH_ACUAN` genap, nilai tengahnya adalah rata-rata dua harga di tengah. Hasil akhirnya dibulatkan ke atas satu kali, dan harga satuan tidak dibulatkan lebih dulu (pembulatan: PO 2026-12-28. Nilai tengah: USULAN, CR-023)." Kalimat lain tetap. Ditambah: "Saat memasang permintaan, pembuatnya melihat jumlah penjual dan pembeli yang berbeda pada penjualan itu (USULAN, CR-023)."

GAME-715 Ditambah: "Hiasan terikat pada akun (USULAN, CR-023)."

## Teks usulan SRS

- FR-074: GIVEN dua permintaan pekerjaan Onee-sama cocok dengan satu aksi WHEN aksi itu berhasil THEN hanya permintaan yang berakhir paling dulu bertambah satu. Bila pemain memilih permintaan lain sebelum bekerja, hanya pilihan itu yang bertambah. Pengiriman ulang tidak menambah keduanya.
- FR-077: GIVEN penjual menawarkan barang yang dibeli dari Toko WHEN pembeli melihat penawaran THEN label Toko tampil, termasuk setelah tumpukannya dipecah atau berpindah pemilik.
- FR-085: blok pertama memakai nilai tengah harga satuan. Uji sampel genap dengan dua harga tengah berbeda, paket berisi beberapa unit dan pecahan yang memberi hasil berbeda bila dibulatkan dahulu. Blok baru: GIVEN 20 penjualan dengan harga satuan 20 WHEN satu penjualan terbaru berharga satuan 200 THEN batas untuk satu unit tetap 20. Blok baru: GIVEN penjualan acuan berasal dari beberapa pemain WHEN pembuat permintaan membuka pratinjau THEN jumlah penjual dan pembeli yang berbeda tampil.
- FR-087: GIVEN alat yang sudah terpakai sekali WHEN pemain menyerahkannya untuk permintaan Onee-sama THEN ditolak tanpa memakai alat, kuota atau hadiah. Alat sejenis yang belum terpakai diterima.
- FR-160: blok hiasan ditambah uji bahwa hiasan tidak dapat dijual atau diserahkan.

## Dampak yang diketahui

- Nilai tengah bergeser setelah sepuluh pembelian mahal, dari 20 menjadi 110 RC dalam uji. Dengan dua akun sendiri, biayanya 100 RC potongan. Hadiah tetap ditentukan Owner.
- Nilai tengah juga lebih lambat mengikuti kenaikan harga yang wajar.
- Barang Toko yang dijual ulang ikut menjadi penjualan acuan. Harganya lebih tinggi daripada barang pemain, tetapi jatah harian dan nilai tengah menahan pengaruhnya. Pengaruhnya belum diuji.
- GAME-580 memakai harga acuan yang sama hanya saat jual beli langsung dibuka setelah rilis pertama. Pengaruh nilai tengah di sana diuji sebelum fitur itu dibuka.

## Yang sengaja tidak diubah

- Menahan stok agar titipan lebih murah menghemat sekitar 30 RC per hari dan tidak menghasilkan uang. Pencegahannya akan menahan pemain jujur yang kehabisan stok.
- Modal 80 RC pertama pemain baru tetap langsung diberikan. Akun tambahan ditangani oleh [CR-022](CR-022-deteksi-dan-sanksi-akun-ganda.md).
- Syarat tiga penjual dan tiga pembeli tidak dipakai. Dalam uji, satu penjualan biasa dapat membuat acuan melompat dari 20 ke 40 RC.

## Jawaban register

OQ-120 dijawab untuk GAME-554 oleh CR ini. Bagian GAME-580 menunggu pengujian sebelum jual beli langsung dibuka.

## Change log

| Tanggal | Perubahan |
|---|---|
| 2027-01-01 | Draf diajukan |
| 2027-01-01 | Disetujui PO dan diterapkan. GAME-155 juga ditautkan ke FR-077, dan bagian FR-088 tentang harga acuan disamakan |
