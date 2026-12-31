| Field | Nilai |
|---|---|
| Document ID | OS-UX-003 |
| Title | Message & Error Copy Catalogue |
| Version | 0.1 |
| Status | Draft |
| Owner | Vivaldi (Product Owner) |
| Created | 2026-12-31 |
| Last Updated | 2026-12-31 |
| Approved By | Belum ada |
| Related ADR | Belum ada |
| Related CR | Tidak ada |
| Supersedes | Tidak ada |

# Katalog pesan rilis pertama

## 1. Suara Onee-sama

Dasar: OQ-020 dan [catatan gaya bicara](../01-product/onee-sama-voice-notes.md). Product Owner sudah memilih gaya A untuk sehari-hari dan gaya C untuk pelanggaran berat.

| Keadaan | Gaya | Contoh |
|---|---|---|
| Sambutan, hasil dan ujian | A, anggun dan tenang | Tempaanmu rapi. Aku senang melihatnya. |
| Penolakan biasa | A, langsung ke langkah berikutnya | Belum cukup. Siapkan bahannya, lalu temui aku lagi. |
| Dugaan yang masih diperiksa | A yang tegas, tanpa tuduhan | Aku sedang memeriksa ini. Untuk sementara, transaksimu berhenti. |
| Pelanggaran berat yang terbukti | C, dingin dan tajam | Bodoh. Kalau mau curang, setidaknya jangan sepayah ini. |

Aturan penulisan. Baris bertanda USULAN belum dinilai Product Owner.

1. Onee-sama menyebut dirinya aku dan pemain kamu.
2. Informasi tidak bergantung pada kalimatnya. Pemain tetap paham bila kalimat itu dihapus.
3. Penolakan memuat sebab dan langkah berikutnya, tanpa kode teknis.
4. Gaya C hanya muncul setelah pelanggaran terbukti (USULAN).
5. Ia memarahi perbuatan, bukan tubuh, keluarga atau kehidupan pribadi pemain (USULAN).
6. Formulir, harga dan peringatan permanen memakai kalimat netral supaya tidak salah dibaca (USULAN).

Teks Inggris ditulis setelah Product Owner menyetujui nada bahasa Indonesia. Setiap kunci nantinya memiliki kedua bahasa (OQ-020).

## 2. Cara membaca tabel

- Kunci menjadi pengenal tetap untuk kode. Hubungan dengan kode kesalahan **menunggu Phase 8**.
- `{nama}` diisi sistem. `{uang}` memuat angka dan nama uang, yang masih menjadi pertanyaan di OS-UX-001.
- `{waktu}` memakai penanda waktu Discord atau zona waktu peramban.
- Tanda / memisahkan dua tombol.

## 3. Umum

| Kunci | Teks | Tombol | Sumber |
|---|---|---|---|
| `umum.bukan_pemilik` | Tombol ini milik {pemain}. Pakai command yang sama untuk membuka milikmu. | | OS-UX-001 bagian 5 |
| `umum.tombol_kedaluwarsa` | Pilihan ini sudah tidak berlaku. Tidak ada yang berubah. | Buka lagi | OS-UX-001 bagian 5 |
| `umum.batal` | Dibatalkan. Tidak ada uang, barang atau energi yang terpakai. | | FR terkait |
| `umum.sudah_diproses` | Permintaan ini sudah selesai sebelumnya. Hasilnya tetap satu. | Lihat hasil | FR terkait |
| `umum.terlalu_cepat` | Pelan-pelan. Command berikutnya bisa dipakai {waktu}. | | SEC-009 |
| `umum.gangguan` | Ada gangguan di pihak kami. Periksa keadaanmu sebelum mencoba lagi. | Lihat keadaanku | NFR-004 |
| `umum.maintenance` | Permainan sedang dirawat. Sisa waktu pasar, permintaan dan cerita berhenti sampai perawatan selesai. Jeda kerja tetap berjalan. | | FR-150 |
| `umum.fitur_mati` | {fitur} sedang ditutup sementara. Fitur lain tetap berjalan. | | FR-153 |
| `umum.fitur_mati_tarik` | {fitur} sedang ditutup sementara. Milikmu tetap aman dan boleh kamu tarik. | Lihat milikku | FR-153 |
| `umum.akun_dibekukan` | Akunmu sedang dibatasi, jadi tindakan ini belum bisa dilakukan. Uang dan barangmu tetap tersimpan. | Kirim keluhan | FR-115, FR-118 |
| `umum.saldo_kurang` | Uangmu kurang {uang}. Bekerja atau jual barang dahulu. | | FR-018 |
| `umum.energi_kurang` | Tenagamu belum cukup. Perlu {butuh}, tersisa {sisa}. Jatah berikutnya masuk {waktu}. | Buka pasar | FR-058, FR-062 |
| `umum.jeda` | Istirahat sebentar. Kamu bisa bekerja lagi {waktu}. Pasar tetap terbuka. | Buka pasar | FR-060, FR-061 |
| `umum.belum_berprofesi` | Pilih profesi dahulu. Pilihan pertamamu gratis. | Pilih profesi | FR-011 |

`umum.gangguan` tidak menyatakan bahwa transaksi gagal, sebab hasilnya mungkin sudah tersimpan.

## 4. Memulai

| Kunci | Teks | Tombol | Sumber |
|---|---|---|---|
| `mulai.sambutan` | Selamat datang. Duduklah dulu, perjalananmu masih panjang. Di sini setiap profesi membutuhkan hasil kerja profesi lain. Pilih satu untuk memulai. | Lihat profesi | FR-011 |
| `mulai.rincian_profesi` | {profesi} mengerjakan {cabang_1} dan {cabang_2}. Hasilnya dicari {konsumen_1} dan {konsumen_2}. | Pilih {profesi} / Lihat yang lain | FR-011 |
| `mulai.profesi_sepi` | Profesi ini sedang sepi. Pekerjaan dasar pertamamu memberi tambahan EXP profesi. | | FR-041 |
| `mulai.terpilih` | {profesi}. Pilihan yang baik. {uang} pertamamu sudah masuk. Sekarang kerjakan satu barang untukku. | {cabang_1} / {cabang_2} | FR-016 |
| `mulai.selesai` | Hasil pertamamu sudah di tas, dan {uang} sisanya sudah masuk. Pekerjaan lintas profesi kini terbuka. | Jual hasil / Ambil hadiah hari pertama | FR-016, FR-102 |
| `mulai.lanjut` | Kamu sudah pernah duduk di sini. Langkah berikutnya: {langkah}. | {tombol_langkah} | FR-013 |

## 5. Bekerja dan cerita

| Kunci | Teks | Tombol | Sumber |
|---|---|---|---|
| `work.berhasil` | Kerja selesai. Kamu menerima {uang}, {exp_pemain} EXP pemain dan {exp_profesi} EXP {profesi}. | Kerja lagi | FR-017 |
| `cerita.pembuka_work` | Upahmu sudah diterima. Sekarang ada satu keputusan. | | FR-007 |
| `cerita.pembuka_graf` | Barangmu sudah masuk tas. Sekarang ada satu keputusan. | | FR-046 |
| `cerita.pilihan` | Aman memberi {bonus_aman}. Berisiko memberi {bonus_risiko}, dengan peluang {peluang}. Jika gagal, kamu tidak mendapat bonus. | Aman / Berisiko | FR-007, FR-046 |
| `cerita.kit` | Dengan kit, peluangnya {peluang_kit} dan kamu juga mendapat {bahan} jika berhasil. Satu kit habis, berhasil atau tidak. | Berisiko dengan kit | FR-007 |
| `cerita.kit_builder` | Pilih bahan yang kamu inginkan jika berhasil. Bahan ini terikat padamu. | Pemotongan kristal / Peracikan pengikat | FR-007 |
| `cerita.aman` | Hati-hati juga bagian dari keahlian. Kamu menerima {bonus}. | | FR-007, FR-046 |
| `cerita.sukses` | Berani, dan kali ini tepat. Kamu menerima {bonus}. | | FR-007, FR-046 |
| `cerita.gagal` | Kali ini tidak berhasil. Hasil kerjamu tetap utuh. | | FR-007, FR-046 |
| `cerita.habis_waktu` | Waktu memilih sudah habis, jadi kamu mengambil jalan aman. Bonusnya {bonus}. | | GAME-235 |
| `cerita.ditahan` | Waktu memilih sudah habis. Bonus amanmu disimpan sampai pembatasan akun berakhir. | | FR-007 |

### Contoh isi cerita

Contoh ini memeriksa nada, bukan daftar final. Tidak satu pun menambah hadiah atau aturan.

| Asal | Cerita | Aman | Berisiko |
|---|---|---|---|
| `work` Miner | Lorong bercabang dua. Yang kiri terang, yang kanan berkilau di ujungnya. | Lewat kiri | Lewat kanan |
| `work` Blacksmith | Bara mendadak terlalu panas. Tempaan pelangganmu masih di dalam. | Angkat sekarang | Tempa selagi panas |
| `work` Jewelcraft | Ada retak halus di batu milik tamu. Potongan berikutnya bisa merapikannya. | Potong tipis | Ikuti retakannya |
| `work` Alchemy | Ramuan berubah warna lebih cepat dari catatanmu. | Kecilkan api | Tambah satu tetes lagi |
| `work` Builder | Papan terakhir tidak pas. Matahari hampir tenggelam. | Ukur ulang besok | Paskan malam ini |
| Tambang logam | Setelah urat logamnya habis, dinding di belakangnya terdengar kosong. | Kumpulkan sisa di lantai | Ketuk dindingnya |
| Peracikan pengikat | Masih ada endapan di dasar kuali. | Saring perlahan | Panaskan sekali lagi |

```
OPEN QUESTION: Berapa banyak cerita yang diperlukan pada rilis pertama?
Context : Lima profesi untuk work dan sepuluh cabang untuk pekerjaan graf.
Blocking: Tidak
Options : (a) tiga per profesi dan satu per cabang, total 25; (b) lima per profesi dan dua per cabang, total 45
Impact  : Terlalu sedikit membuat cerita cepat berulang. Lebih banyak menambah penulisan dan terjemahan.
```

## 6. Produksi dan ujian

| Kunci | Teks | Tombol | Sumber |
|---|---|---|---|
| `produksi.pratinjau` | Buat {barang}? Pekerjaan ini memakai {bahan} dan {energi} energi. | Buat {barang} / Batal | FR-049 |
| `produksi.pemakaian_terakhir` | Ini pemakaian terakhir {alat}. Alat akan hilang setelah pekerjaan selesai. | | FR-036, CR-012 |
| `produksi.berhasil` | {barang} ×{jumlah} selesai. Pekerjaanmu rapi. | Buat lagi / Jual hasil | FR-043 |
| `produksi.tambahan_bengkel` | Bengkelmu memberi tambahan {jumlah} {barang}. | | FR-054, FR-055 |
| `produksi.bahan_kurang` | Bahanmu belum lengkap. Kurang {jumlah} {barang}, buatan {profesi}. | Cari di pasar / Pasang permintaan | FR-042, FR-052 |
| `produksi.alat_kurang` | Pekerjaan ini memerlukan {alat} yang masih bisa dipakai. | Cari di pasar / Pasang permintaan | FR-035 |
| `produksi.mutu_alat_kurang` | Mutu {alat} belum cukup untuk pekerjaan lanjutan. Perlu mutu {mutu} atau lebih. | Cari di pasar | FR-035 |
| `produksi.asal_tidak_sah` | {barang} ini {sebab}. Pekerjaan lanjutan memerlukan hasil lintas profesi atau lanjutan buatan pemain lain. | Cari di pasar | FR-027, FR-028 |
| `produksi.tahap_terkunci` | Pekerjaan ini belum terbuka. Syaratnya: {syarat}. | Lihat langkahku | FR-052 |
| `produksi.level_kurang` | Level {profesi} belum cukup. Perlu level {level}. | | FR-052 |
| `produksi.massal_tidak_sah` | Jumlah ini belum bisa dibuat sekaligus. Batasmu untuk {barang} adalah {batas}. | | FR-073 |
| `ujian.pembuka` | Buat satu {barang} di hadapanku. Semua bahannya harus buatan pemain lain. | Mulai ujian / Batal | FR-070 |
| `ujian.belum_level` | Belum waktunya. Temui aku saat {profesi} mencapai level 25. | | FR-070 |
| `ujian.belum_cukup` | Belum cukup. Siapkan {kekurangan}, lalu temui aku lagi. Tidak ada bahan yang terpakai. | Cari di pasar | FR-070 |
| `ujian.lulus` | Bagus. Mulai hari ini kamu Intermediate. Pekerjaan lanjutan tingkat 1 sudah terbuka. | Lihat pekerjaan | FR-070 |
| `ujian.exp_tersimpan` | {exp} EXP yang tertahan sudah masuk. | | FR-071 |
| `level.penuh_sementara` | Level {profesi} berhenti di {level}. EXP berikutnya disimpan sampai ujianmu selesai. | Lihat ujian | FR-071 |
| `level.batas_rilis` | Level {profesi} sudah 50. EXP berikutnya disimpan sampai ujian berikutnya dibuka. | | CR-012 |

`{sebab}` diisi salah satu frasa berikut: buatanmu sendiri, tidak memiliki pembuat pemain, masih hasil dasar, atau terikat dari kit.

## 7. Pasar, permintaan dan Toko

| Kunci | Teks | Tombol | Sumber |
|---|---|---|---|
| `pasar.kosong` | Belum ada penawaran yang cocok. | Pasang permintaan | FR-077 |
| `pasar.konfirmasi_beli` | Beli {barang} ×{jumlah} seharga {uang}? Paket ini dibeli utuh. | Beli paket ini / Batal | FR-078 |
| `pasar.terbeli` | {barang} ×{jumlah} sudah masuk tas. | Lihat tas | FR-018 |
| `pasar.konfirmasi_jual` | Jual {barang} ×{jumlah} seharga {uang}? Dengan potongan minggu ini, kamu menerima {bersih}. Jika laku pekan depan, potongannya mengikuti pekan itu. | Pasang penawaran / Batal | FR-020, FR-077 |
| `pasar.terpasang` | Penawaranmu sudah tampil sampai {waktu}. Barangnya disisihkan sampai laku atau kamu tarik. | Lihat jualanku | FR-077 |
| `pasar.ditarik` | Penawaran ditarik. {barang} ×{jumlah} kembali ke tas. | | FR-078 |
| `pasar.berubah` | Penawaran ini berubah sebelum kamu membeli. Uangmu tetap. | Lihat yang terbaru | FR-078 |
| `pasar.habis` | Paket ini sudah tidak tersedia. Uangmu tetap. | Cari yang serupa | FR-078 |
| `pasar.milik_sendiri` | Ini penawaranmu sendiri. Tarik dahulu bila kamu ingin memakainya. | Lihat jualanku | FR-078 |
| `pasar.harga_rendah` | Harga harus lebih dari biaya pasar, yaitu {uang}. | Ubah harga | FR-020 |
| `pasar.batas` | Semua tempat penawaranmu terpakai. Tarik satu penawaran atau tunggu yang lain laku. | Lihat jualanku | FR-077 |
| `barang.terkunci` | {barang} masih kamu kunci. Buka kuncinya dahulu. | Buka kunci | FR-156 |
| `barang.terikat` | {barang} terikat padamu dan tidak bisa dijual atau diserahkan. | | FR-032 |
| `barang.ditawarkan` | {barang} sedang disisihkan untuk penawaran. Tarik penawarannya dahulu. | Lihat jualanku | FR-023, FR-156 |
| `minta.konfirmasi` | Minta {barang} ×{jumlah} dengan bayaran {uang}? Bayaran disisihkan sekarang dan kembali bila permintaan ditarik atau berakhir. | Pasang permintaan / Batal | FR-082 |
| `minta.terpasang` | Permintaanmu tampil sampai {waktu}. | Lihat permintaanku | FR-082 |
| `minta.konfirmasi_penuhi` | Serahkan {barang} ×{jumlah}? Kamu menerima {bersih} setelah potongan. | Serahkan barang / Batal | FR-083 |
| `minta.terpenuhi` | Barang sudah diserahkan. {bersih} masuk ke saldomu. | | FR-083 |
| `minta.tidak_cocok` | Barangmu belum memenuhi permintaan ini. Yang belum cocok: {syarat}. | | FR-083 |
| `minta.ditarik` | Permintaan ditarik. {uang} kembali ke saldomu. | | FR-082 |
| `minta.milik_sendiri` | Ini permintaanmu sendiri, jadi pemain lain yang harus memenuhinya. | Lihat permintaanku | FR-083 |
| `minta.batas` | Semua tempat permintaanmu terpakai. Tarik satu permintaan dahulu. | Lihat permintaanku | FR-082 |
| `minta.onee_berhasil` | Tepat seperti yang kuminta. Terima {hadiah}. | | FR-087 |
| `minta.onee_penuh` | Permintaanku sudah terpenuhi. Barangmu tetap di tas. | Lihat permintaan lain | FR-087 |
| `minta.onee_sudah` | Kamu sudah membantu permintaan ini. Sisakan tempat untuk yang lain. | Lihat permintaan lain | FR-087 |
| `toko.konfirmasi` | Beli {barang} ×{jumlah} seharga {uang}? Sisa jatah hari ini {jatah}. | Beli barang / Batal | FR-079 |
| `toko.keterangan` | Barang Toko setara hasil dasar dan tidak bisa dipakai untuk pekerjaan lanjutan, ujian atau permintaanku. | | FR-079 |
| `toko.jatah_habis` | Jatahmu hari ini sudah habis. Jatah baru dibuka {waktu}. | Cari di pasar | FR-079 |
| `kabar.laku` | {barang} ×{jumlah} laku. {bersih} masuk ke saldomu. | Lihat jualanku / Matikan kabar | FR-084 |
| `kabar.permintaan` | Permintaan {barang} ×{jumlah} sudah dipenuhi. | Lihat tas / Matikan kabar | FR-084 |

## 8. Hadiah, profesi, bengkel dan praktik

| Kunci | Teks | Tombol | Sumber |
|---|---|---|---|
| `quest.harian_belum` | {selesai} dari {target} pekerjaan selesai hari ini. | | FR-103 |
| `quest.harian_siap` | Target hari ini tercapai. EXP profesinya masuk ke {profesi}. | Ambil hadiah harian | FR-104 |
| `quest.diambil` | Hadiah sudah diterima: {hadiah}. | | FR-104, FR-106 |
| `quest.tujuh_belum` | Bekerja atau buat satu barang hari ini, lalu ambil hadiah hari ke-{n}. Hari yang terlewat tidak menghapus hadiahmu. | | FR-106 |
| `quest.tujuh_siap` | Hadiah hari ke-{n} sudah siap: {hadiah}. | Ambil hadiah hari ke-{n} | FR-106, FR-107 |
| `profesi.konfirmasi_pindah` | Pindah ke {profesi} dengan biaya {uang}? Progres {profesi_lama} tetap tersimpan. Setelah itu, kamu baru bisa pindah lagi {waktu}. | Pindah ke {profesi} / Batal | FR-012, FR-040 |
| `profesi.jeda_pindah` | Kamu baru bisa pindah profesi {waktu}. | | FR-040 |
| `profesi.berpindah` | {profesi} sudah aktif. Tunjukkan ketekunan yang sama. | Lihat pekerjaan | FR-040 |
| `bengkel.konfirmasi_pasang` | Pasang satu peningkatan bengkel? Barang ini habis dan bengkelmu naik ke tingkat {tingkat}. | Pasang peningkatan / Batal | FR-034 |
| `bengkel.maksimal` | Bengkelmu sudah di tingkat tertinggi. Peningkatanmu tidak terpakai. | | FR-034 |
| `bengkel.konfirmasi_rawat` | Pakai satu paket perawatan untuk {kelompok}? | Pakai paket / Batal | FR-055 |
| `bengkel.belum_ambang` | {kelompok} belum perlu dirawat. Hitungannya {nilai} dari {ambang}. | | FR-055 |
| `bengkel.belum_maksimal` | Perawatan baru bisa dipakai saat bengkel mencapai tingkat tertinggi. | | FR-055 |
| `bengkel.sudah_siap` | {kelompok} sudah siap. Pakai manfaatnya dahulu. | | FR-055 |
| `praktik.konfirmasi_habis` | Belajar dari {barang}? Kamu membayar {uang}, {hitungan} hitungan kerja dan {energi} energi. Barang ini habis. | Mulai praktik / Batal | FR-004 |
| `praktik.konfirmasi_ikat` | Belajar dari {barang}? Kamu membayar {uang}, {hitungan} hitungan kerja dan {energi} energi. Alat ini terikat permanen di ruang belajarmu dan tidak bisa dipakai atau dijual lagi. | Ikat dan mulai / Batal | FR-026 |
| `praktik.berhasil` | Kamu mempelajari {barang}. {exp} EXP pemain diterima. | | FR-075 |
| `praktik.hitungan_kurang` | Praktik ini perlu {butuh} hitungan kerja. Kamu punya {punya}. | Pakai work | FR-002, FR-075 |
| `praktik.berubah` | Penawaran ini berubah sebelum praktik dimulai. Tidak ada yang terpakai. | Lihat yang terbaru | FR-003 |

## 9. Akun, sanksi dan server

| Kunci | Teks | Gaya | Sumber |
|---|---|---|---|
| `akun.diperiksa` | Aku sudah melihat semuanya. Sekarang tunggu pemeriksaanku. Selama itu, transaksimu berhenti. Uang dan barangmu tetap tersimpan. | A tegas | FR-115 |
| `akun.pemeriksaan_selesai` | Pemeriksaan selesai dan akunmu bisa dipakai lagi. Terima kasih sudah menunggu. | A | FR-115 |
| `akun.ditangguhkan` | Pelanggaranmu terbukti: {pelanggaran}. Akunmu ditangguhkan sampai {waktu}. Kamu boleh mengajukan banding. | A tegas | FR-116, FR-118 |
| `akun.ditangguhkan_berat` | Bodoh. Kalau mau curang, setidaknya jangan sepayah ini. Akunmu ditangguhkan sampai {waktu} karena {pelanggaran}. Kamu boleh mengajukan banding. | C | FR-116, FR-118 |
| `akun.diblokir` | Aku sudah cukup melihat. Akunmu diblokir permanen karena {pelanggaran}. | C | FR-116, FR-117 |
| `akun.keluhan_diterima` | Ceritamu sudah kuterima dan akan ditinjau. Belum ada keputusan sampai peninjauan selesai. | A | FR-118 |
| `akun.keluhan_dikabulkan` | Keluhanmu diterima. {penggantian} sudah dikembalikan. | A | FR-158 |
| `akun.keluhan_ditolak` | Keluhanmu sudah ditinjau, tetapi penggantian tidak diberikan. Alasannya: {alasan}. | A | FR-158 |
| `akun.banding_dikabulkan` | Bandingmu diterima. Penangguhan ini berakhir. | A | FR-118 |
| `akun.banding_ditolak` | Bandingmu ditolak. Penangguhan tetap berakhir {waktu}. Alasannya: {alasan}. | A tegas | FR-118 |
| `server.belum_disetujui` | Server ini belum disetujui untuk masa uji, jadi aku pamit. Pemilik server dapat menghubungi pengelola permainan. | A | FR-154 |
| `server.bukan_pemilik` | Hanya pemilik server yang dapat mengundangku selama masa uji. Aku pamit dahulu. | A | FR-154 |
| `server.izin_dicabut` | Izin server ini telah berakhir. Akun, uang dan barang pemain tetap aman. | A | FR-154 |

`akun.ditangguhkan_berat` hanya dipakai bila Owner memilih pelanggaran paling parah yang terbukti. Tombol banding menyertai kedua pesan penangguhan. GAME-822 hanya menyebut banding bagi pemain yang ditangguhkan, sehingga pesan blokir permanen tidak menjanjikannya.

## 10. Panel dan situs

| Kunci | Teks | Tombol | Sumber |
|---|---|---|---|
| `situs.belum_masuk` | Masuk dengan Discord untuk melihat bagian ini. | Masuk dengan Discord | FR-157 |
| `situs.belum_punya_profil` | Akunmu belum memilih profesi. Mulailah lewat Discord. | Lihat cara memulai | FR-011 |
| `situs.sesi_berakhir` | Sesimu berakhir. Perubahan terakhir belum tentu tersimpan, jadi periksa lagi setelah masuk. | Masuk lagi | Phase 9 |
| `situs.gagal_muat` | Data belum berhasil dimuat. | Muat ulang | OS-UX-004 bagian 3 |
| `situs.cari_kosong` | Tidak ada pemain dengan nama itu. | | FR-157 |
| `situs.tas_kosong` | Tasmu masih kosong. Buat barang pertamamu lewat Discord. | | FR-025 |
| `admin.langkah_satu` | Periksa perubahan ini. Belum ada yang berlaku. | Lanjut ke konfirmasi / Batal | FR-006 |
| `admin.langkah_dua` | {tindakan} untuk {sasaran}: {sebelum} menjadi {sesudah}. | {tindakan} sekarang / Batal | FR-006 |
| `admin.data_berubah` | Data sasaran berubah sejak langkah pertama. Tidak ada perubahan yang diterapkan. | Periksa ulang | FR-006 |
| `admin.alasan_wajib` | Tulis alasan sebelum melanjutkan. | | FR-006 |
| `admin.tidak_berwenang` | Akunmu tidak memiliki izin untuk tindakan ini. Percobaan ini dicatat. | | FR-006, FR-148 |
| `admin.belum_ada_data` | belum ada data | | FR-143 |

## 11. Pertanyaan terbuka

Nama uang, tempat pemberitahuan dan bentuk peluang dicatat di OS-UX-001 bagian 13. Jumlah cerita dicatat di bagian 5.

```
OPEN QUESTION: Apakah batas nada pada bagian 1 nomor 4 sampai 6 disetujui?
Context : Catatan gaya bicara mencatatnya sebagai usulan Claude. OQ-020 sudah menetapkan nada kakak yang memarahi kebodohan adiknya.
Blocking: Ya, sebelum OS-UX-003 disetujui
Options : (a) disetujui; (b) Product Owner mengubah salah satu
Impact  : Tanpa batas ini, pemain yang keliru dituduh dapat menerima hinaan.
```
