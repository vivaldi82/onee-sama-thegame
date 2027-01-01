# CR-022 · Deteksi dan sanksi akun ganda

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-022 |
| Tanggal Diajukan | 2027-01-01 |
| Pengaju | Claude, atas arahan PO 2027-01-01 14:26 dan 14:29 UTC+9 |
| Kelas | Major. Menambah aturan sanksi dan satu fungsi pada lingkup rilis pertama yang sudah dibekukan. |
| Requested Change | Terapkan teks di bawah pada Bab 21 dan Bab 22, SRS, katalog use case dan lingkup rilis pertama. |
| Reason | PO ingin sistem membaca pemusatan transaksi, membedakan akun ganda dari keluarga atau teman dekat dengan seluruh aksi yang tercatat, lalu memblokir pelakunya. Aturan sekarang melarang akun ganda yang mengambil hak berulang, tetapi belum menyebut akun yang memasok akun lain. |
| Affected Systems | Moderasi, halaman kasus di aplikasi Owner, banding dan pesan sanksi. |
| Affected Documents | OS-GDD-001, OS-GDD-002, Bab 21 dan 22, OS-SRS-001, OS-RTM-001, OS-SRS-002, OS-MVP-001, OS-OQ-001, OS-ECO-004. Menyusul di pekerjaannya masing-masing: `docs/05-database/` dan `docs/09-ux/`. |
| Affected Requirements | GAME-801, GAME-805, GAME-814, GAME-819, GAME-822. Aturan baru: GAME-825 sampai GAME-831. FR-115 sampai FR-118 dan FR-158 disesuaikan. FR baru: FR-161. |
| Database Impact | Tidak ada data pemain baru. Riwayat 35 hari harus tetap dapat dibaca tanpa membongkar arsip. Kasus dugaan memakai tabel kasus yang sudah ada dan menyimpan golongan, daftar pemasok serta buktinya saat diperiksa. Bentuknya diputuskan di Phase 6. |
| Economy Impact | Tidak ada angka permainan yang berubah. Uji sintetis: akun utama dengan pelaku polos memperoleh rata-rata 889 RC per pekan dari pemasoknya ([TASK-080](../ai/tasks/TASK-080-uji-ulang-deteksi-keluarga.md)). |
| Security Impact | Menjawab OQ-030 dan mengurangi RSK-015. Daftar dugaan hanya tersedia di aplikasi Owner (SEC-010). Alamat IP, perangkat dan data pribadi lain tidak dikumpulkan. |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Larangannya ditulis di aturan permainan sebelum uji pemain, termasuk bahwa keluarga dan teman boleh bermain bersama. Cara sistem mengenali pelaku tidak diumumkan. |
| Decision | Approved oleh PO, pilihan A |
| Decision Date | 2027-01-01, 17:28 UTC+9 |
| Related ADR | — |
| Implemented In | GDD 1.11, Rule Index 1.10, SRS 1.8, RTM 1.8, OS-SRS-002 1.6, OS-MVP-001 1.4, OS-ECO-004 0.4. `docs/05-database/` dan `docs/09-ux/` menyusul. |

## Cara kerjanya

1. Sekali sehari sistem membaca jual beli dan aksi 28 hari terakhir. Akun yang menerima banyak nilai dari sedikit pemasok masuk pemeriksaan.
2. Sistem melihat setiap pemasok: apakah akunnya hampir hanya bekerja, apakah harganya janggal, dan apakah bantuannya pernah berbalik.
3. Owner menerima daftar berisi dua golongan, **kuat dugaan akun ganda** dan **perlu dilihat**, masing-masing dengan alasan dan transaksinya.
4. Owner memeriksa lalu memutuskan. Sistem tidak pernah membekukan atau memblokir sendiri.

## Teks usulan GDD

### Bab 21, aturan yang berubah

GAME-801 Kalimat pelanggaran ditambah "memasok akun lain menurut GAME-825".

GAME-805 Ditambah: "Sanksi akun pemasok mengikuti GAME-829."

GAME-814 Ditambah: "Golongan dugaan menurut GAME-827 juga belum membuktikan pelanggaran."

GAME-819 Ditambah: "Akun pemasok yang terbukti menurut GAME-825 juga dapat diblokir permanen sejak pelanggaran pertama (GAME-829)."

GAME-822 Ditambah: "Pemain yang diblokir permanen dapat mengajukan satu banding lewat perintah yang sama. Banding yang dikabulkan membuka blokirnya. Penawaran yang sudah ditarik tidak dipasang kembali."

### Bab 21, aturan baru

GAME-825 Memakai akun lain yang dikendalikan orang yang sama untuk memasok uang atau barang kepada satu akun adalah pelanggaran, termasuk lewat perantara dan berapa pun jumlah akunnya. Memiliki akun kedua saja belum melanggar. Keluarga dan teman yang masing-masing memainkan akunnya sendiri boleh saling membeli dan membantu (arahan PO 2027-01-01, rincian USULAN, CR-022).

GAME-826 Setelah hari berganti, sistem memeriksa transaksi dan aksi selama `JENDELA_DUGAAN`. Akun diperiksa bila pemasoknya mengirimkan sebagian besar nilai ke akun itu dan kiriman mereka berarti bagi pemasukannya. Pemeriksaan hanya memakai data permainan (USULAN, CR-022).

GAME-827 Akun penerima masuk golongan "perlu dilihat" bila ada pemasok yang hampir hanya bekerja atau yang harganya jauh dari penjualan sejenis. Akun masuk golongan "kuat dugaan" bila sedikitnya dua pemasok masing-masing hampir hanya bekerja, memakai harga janggal dan hampir tidak menerima balasan. Pembelian yang sangat cepat, jam bermain dan umur akun hanya ditampilkan sebagai bukti (USULAN, CR-022).

GAME-828 Golongan dugaan hanya memberi tahu Owner. Golongan itu tidak membekukan akun, tidak mengirim pesan kepada pemain dan tidak menambah hitungan pelanggaran. Owner menutup kasus, membekukan perubahan nilai selama pemeriksaan menurut GAME-804, atau menyatakan pelanggaran terbukti dengan alasan. Kasus yang ditutup hanya muncul lagi bila golongannya naik atau ada pemasok baru (USULAN, CR-022).

GAME-829 Setelah Owner menyatakan pelanggaran GAME-825 terbukti, akun pemasok diblokir permanen. Akun utama menerima sanksi menurut urutan GAME-805: 1, 7 lalu 30 hari, kemudian GAME-824. Satu kasus dihitung satu pelanggaran bagi akun utama, berapa pun jumlah pemasoknya. Nilai yang terbukti diterima dari pemasok dikoreksi menurut GAME-805 dan GAME-810 (USULAN, CR-022).

GAME-830 Transaksi antarakun dianggap kerja sama antara pemain yang berbeda sampai Owner menyatakan pelanggaran GAME-825 terbukti (USULAN, OQ-030, CR-022).

GAME-831 Ambang dan cara pemeriksaan tidak ditampilkan kepada pemain. Pesan sanksi menyebut pelanggarannya tanpa menyebut ambang (USULAN, CR-022).

### Parameter Bab 21

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `JENDELA_DUGAAN` | Hari riwayat yang diperiksa | 28 hari, uji TASK-078 dan TASK-080 |
| `AMBANG_DUGAAN` | Kumpulan ambang GAME-826 dan GAME-827 | Kandidat uji TASK-080. Nilai yang dipakai saat rilis disimpan di konfigurasi layanan, di luar repositori |

Bab 22, baris "Akun ganda" dan "Hadiah pemain baru", merujuk GAME-825 sampai GAME-830.

## Pilihan sanksi

PO memilih A pada 2027-01-01 17:28 UTC+9, sesuai GAME-829 di atas. Pilihan lain dicatat sebagai pembanding.

| Pilihan | Akun pemasok | Akun utama | Akibat |
|---|---|---|---|
| A, disarankan | Blokir permanen | 1, 7, 30 hari, lalu keputusan Owner | Pasokan berhenti. Pemain yang salah langkah masih dapat kembali |
| B | Blokir permanen | Blokir permanen | Paling tegas. Salah menilai keluarga berarti semua akunnya hilang sampai banding dikabulkan. GAME-805 tidak berlaku untuk akun ganda |
| C | 1, 7, 30 hari | 1, 7, 30 hari | Tidak ada pengecualian. Akun pemasok dapat bekerja lagi setelah satu hari |

## Teks usulan SRS

### FR-161 · Daftar dugaan akun ganda

Aplikasi Owner harus menampilkan akun yang diduga menerima pasokan dari akun ganda beserta buktinya. FR-115 menguji pemeriksaan, FR-116 dan FR-117 akibat sanksi, FR-158 keputusan kasus.

- Sumber: GAME-814, GAME-825 sampai GAME-831, OQ-030, CR-022
- Prioritas usulan: Must
- Rilis: MVP
- Memuat USULAN: GAME-814, GAME-825 sampai GAME-831
- GIVEN dua akun yang hampir hanya bekerja membeli barang satu akun dengan harga jauh di atas penjualan sejenis, tanpa balasan WHEN pemeriksaan harian selesai THEN akun penerima tampil sekali sebagai kuat dugaan bersama kedua pemasoknya.
- GIVEN keadaan yang sama dengan hanya satu pemasok, atau dengan harga wajar WHEN pemeriksaan selesai THEN akun penerima tampil sebagai perlu dilihat.
- GIVEN keluarga berisi tiga sampai lima orang saling membeli, atau teman yang santai membeli dengan cepat pada harga wajar WHEN pemeriksaan selesai THEN tidak ada yang tampil sebagai kuat dugaan. Gunakan kelompok uji TASK-080.
- GIVEN dua pemasok memiliki seluruh ciri kecuali balasan WHEN nilai balasannya tepat pada ambang lalu sedikit di atasnya THEN golongannya kuat dugaan lalu perlu dilihat.
- GIVEN akun masuk salah satu golongan WHEN pemeriksaan selesai dan diulang THEN akun tetap dapat bertransaksi, tidak menerima pesan, hitungan pelanggarannya tidak berubah dan kasusnya tidak berganda.
- GIVEN Owner membuka satu kasus WHEN rincian tampil THEN setiap pemasok menunjukkan nilai yang diberikan dan dibalas, harga dibanding penjualan sejenis, bagian kerja dan produksi, jumlah hari belanja pribadi, jeda pembelian, jam bermain dan daftar transaksinya. Jumlahnya cocok dengan ledger.
- GIVEN beberapa kasus dengan golongan dan nilai berbeda WHEN Owner membuka daftar THEN kuat dugaan tampil lebih dahulu. Dalam tiap golongan, urutannya menurut nilai bersih yang diterima.
- GIVEN Owner menutup kasus dengan alasan WHEN pemeriksaan berikutnya menemukan pemasok dan golongan yang sama THEN kasus tetap tertutup. Bila golongannya naik atau ada pemasok baru, kasus muncul lagi dengan catatan penutupan sebelumnya.
- GIVEN Owner menyatakan pelanggaran terbukti WHEN sanksi disahkan dan dikirim ulang THEN akibatnya mengikuti GAME-829 tepat sekali bagi setiap akun yang dipilih Owner. Pemasok yang tidak dipilih tidak terkena sanksi.
- GIVEN akun yang diblokir mengajukan banding WHEN Owner mengabulkannya THEN akun dapat bermain lagi dengan saldo dan barang yang tersisa, dan pelanggarannya keluar dari hitungan. Banding kedua atas keputusan yang sama ditolak.
- GIVEN pemain atau staf tanpa kewenangan WHEN ia meminta daftar atau ambang dugaan, termasuk lewat permintaan langsung THEN tidak ada isi yang terkirim dan percobaan tercatat.
- GIVEN 1.000 akun dengan riwayat 28 hari WHEN pemeriksaan berjalan saat pemain bertransaksi THEN batas waktu respons pada NFR tetap terpenuhi.

### FR yang disesuaikan

| FR | Perubahan |
|---|---|
| FR-115 | Blok pertama ditambah golongan dugaan GAME-827. Kalimat "Penilaian independensi akun menunggu OQ-030" diganti rujukan ke GAME-830 |
| FR-116 | Tambah blok: satu kasus GAME-825 menaikkan urutan akun utama sekali, berapa pun jumlah pemasoknya |
| FR-117 | Blok pertama ditambah akun pemasok yang terbukti menurut GAME-829 |
| FR-118 | Tambah blok: akun yang diblokir permanen dapat mengajukan satu banding |
| FR-158 | Pilihan blokir permanen tersedia juga untuk akun pemasok yang terbukti. Pada dugaan yang belum terbukti tetap ditolak |

FR-161 masuk OS-MVP-001 sebagai MVP. Use case baru UC-028 ialah memeriksa dugaan akun ganda.

## Hasil uji

Astra menguji aturan pada pasar tiruan selama 28 hari dengan 50 benih baru ([laporan](../../drafts/simulasi-ekonomi/deteksi-ulang/HASIL.md)).

| Kelompok | Kuat dugaan | Perlu dilihat | Lolos |
|---|---:|---:|---:|
| Pelaku polos, dua akun pemasok atau lebih | 300 dari 300 | 0 | 0 |
| Pelaku dengan harga wajar, dua atau lebih | 0 | 300 dari 300 | 0 |
| Pelaku yang membalas sekitar 12%, dua atau lebih | 1 dari 300 | 299 | 0 |
| Pelaku yang meniru teman, satu sampai delapan pemasok | 0 | 200 dari 400 | 200 |
| Keluarga dan teman, 47 bentuk | 0 dari 100 per bentuk | Sebagian | Sebagian |
| Pemain umum | 0 dari 604.800 | 20 | Sisanya |
| Keluarga yang hanya bekerja dan terus membantu searah dengan harga 3 kali lipat | 300 dari 300 | 0 | 0 |

## Batas yang perlu diketahui

1. **Keluarga yang membantu searah dengan harga janggal dapat masuk kuat dugaan.** Bila anggotanya hampir hanya bekerja, catatannya sama dengan akun ganda. Data permainan tidak dapat menunjukkan siapa yang memegang akun, jadi Owner perlu menilai dan dapat menanyakan langsung kepada pemainnya.
2. **Pelaku yang cerdik hanya masuk perlu dilihat, dan sebagian lolos.** Membalas sekitar 12% hanya mengurangi keuntungannya dari 1.103 menjadi 1.080 RC per pekan. Peniru teman lolos pada separuh kasus dengan keuntungan sekitar 111 RC per pekan. Golongan perlu dilihat tidak boleh dianggap ringan.
3. **Satu akun pemasok paling tinggi masuk perlu dilihat.**
4. **Repositori ini dapat dibaca umum** saat diperiksa pada 2027-01-01, sehingga ambang uji juga dapat dibaca. Karena itu nilai saat rilis disimpan di luar repositori.
5. Semua angka berasal dari pemain tiruan. Jumlah keluarga sungguhan, dan karena itu banyaknya kasus yang perlu dilihat Owner, baru diketahui saat uji pemain. Urutan daftar menurut nilai bersih belum diuji.
6. Nilai yang sudah dibelanjakan akun utama tidak ditarik bila saldonya tidak cukup (GAME-810).

## Yang tidak berubah

- Tidak ada blokir otomatis dan tidak ada pengumpulan alamat IP atau perangkat.
- Upah, potongan pasar dan aturan jual beli tetap sama.
- Masa pembekuan 1, 7 dan 30 hari serta kewenangan Owner atas blokir permanen tetap berlaku.
