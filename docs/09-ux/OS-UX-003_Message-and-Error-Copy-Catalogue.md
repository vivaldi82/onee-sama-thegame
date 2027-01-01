| Field | Nilai |
|---|---|
| Document ID | OS-UX-003 |
| Title | Message & Error Copy Catalogue |
| Version | 0.10 |
| Status | Draft |
| Owner | Vivaldi (Product Owner) |
| Created | 2026-12-31 |
| Last Updated | 2027-01-01 |
| Approved By | Belum ada |
| Related ADR | Belum ada |
| Related CR | CR-016, CR-017, CR-018 dan CR-021 sampai CR-025. CR-019 belum ditulis |
| Supersedes | Tidak ada |

# Katalog pesan rilis pertama

## 1. Suara Onee-sama

Dasar: OQ-020 dan [catatan gaya bicara](../01-product/onee-sama-voice-notes.md). Product Owner sudah memilih gaya A untuk sehari-hari dan gaya C untuk pelanggaran berat.

| Keadaan | Gaya | Contoh |
|---|---|---|
| Sambutan, hasil dan ujian | A, anggun dan tenang | Tempaanmu rapi. Aku senang melihatnya. |
| Penolakan biasa | A, langsung ke langkah berikutnya | Belum cukup. Siapkan bahannya, lalu temui aku lagi. |
| Dugaan yang masih diperiksa | A yang tegas, tanpa tuduhan | Aku sedang memeriksa ini. Untuk sementara, transaksimu berhenti. |
| Pelanggaran berat yang terbukti | C, dingin dan tajam | Kecurangan ini ceroboh dan merugikan semua orang yang bermain jujur. Jangan harap aku melupakannya. |

Aturan penulisan. Product Owner menyetujui nomor 4 sampai 6 lewat OQ-133.

1. Onee-sama menyebut dirinya aku dan pemain kamu.
2. Informasi tidak bergantung pada kalimatnya. Pemain tetap paham bila kalimat itu dihapus.
3. Penolakan memuat sebab dan langkah berikutnya, tanpa kode teknis.
4. Gaya C hanya muncul setelah pelanggaran terbukti.
5. Ia memarahi perbuatan, bukan orangnya. Ia tidak memakai sebutan yang merendahkan dan tidak menyinggung tubuh, keluarga atau kehidupan pribadi pemain.
6. Formulir, harga dan peringatan permanen memakai kalimat netral supaya tidak salah dibaca.

Teks Inggris ditulis setelah Product Owner menyetujui nada bahasa Indonesia. Setiap kunci nantinya memiliki kedua bahasa (OQ-020).

## 2. Cara membaca tabel

- Kunci menjadi pengenal tetap untuk kode. Hubungan dengan kode kesalahan **menunggu Phase 8**.
- `{nama}` diisi sistem. `{uang}`, `{bersih}` dan harga memuat angka beserta nama uang, misalnya 1.250 Rosa Coins (OQ-132). Angka itu hanya contoh penulisan. Kalimat biasa boleh memakai kata uang.
- `{waktu}` memakai penanda waktu Discord atau zona waktu peramban.
- Tanda / memisahkan dua tombol.
- Pesan yang sama dipakai di Discord dan situs. Tombol yang membuka command di Discord membuka halaman yang setara di situs.
- Penolakan yang menyangkut pemain lain tidak pernah menyebut keadaan akun orang itu.

## 3. Umum

| Kunci | Teks | Tombol | Sumber |
|---|---|---|---|
| `umum.bukan_pemilik` | Tombol ini milik {pemain}. Pakai command yang sama untuk membuka milikmu. | | OS-UX-001 bagian 5 |
| `umum.tombol_kedaluwarsa` | Pilihan ini sudah tidak berlaku. | Buka lagi | OS-UX-001 bagian 5 |
| `umum.batal` | Dibatalkan. Tidak ada uang, barang atau energi yang terpakai. | | FR terkait |
| `umum.sudah_diproses` | Permintaan ini sudah selesai sebelumnya. Hasilnya tetap satu. | Lihat hasil | FR terkait |
| `umum.terlalu_cepat` | Pelan-pelan. Command berikutnya bisa dipakai {waktu}. | | SEC-009 |
| `situs.terlalu_cepat` | Terlalu banyak perubahan dalam waktu singkat. Kamu bisa mengubah lagi {waktu}, di sini maupun di Discord. Halaman tetap bisa dibaca. | | SEC-009 |
| `admin.terlalu_cepat` | Terlalu banyak perubahan dari aplikasi Owner. Perubahan berikutnya diterima {waktu}. Data tetap bisa dibaca. | | SEC-009 |
| `umum.gangguan` | Ada gangguan di pihak kami. Periksa keadaanmu sebelum mencoba lagi. | Lihat keadaanku | NFR-004 |
| `umum.maintenance` | Permainan sedang dirawat. Sisa waktu pasar, permintaan dan cerita berhenti sampai perawatan selesai. Jeda kerja tetap berjalan. Keluhan dan banding masih bisa dikirim. | Kirim keluhan | FR-150 |
| `umum.fitur_mati` | {fitur} sedang ditutup sementara. Fitur lain tetap berjalan. | | FR-153 |
| `umum.fitur_mati_tarik` | {fitur} sedang ditutup sementara. Milikmu tetap aman, dan sisa waktunya {sisa} berhenti sampai dibuka lagi. Kamu boleh menariknya sekarang. | Lihat milikku | FR-153 |
| `umum.akun_dibekukan` | Akunmu sedang dibatasi, jadi tindakan ini belum bisa dilakukan. Uang dan barangmu tetap tersimpan. | Kirim keluhan | FR-115, FR-118 |
| `umum.saldo_kurang` | Uangmu kurang {uang}. Bekerja atau jual barang dahulu. | | FR-018 |
| `umum.energi_kurang` | Tenagamu belum cukup. Perlu {butuh}, tersisa {sisa} dari jatah {periode}. Jatah itu terisi lagi {waktu}. | Buka pasar | FR-058, FR-059, FR-062 |
| `umum.jeda` | Istirahat sebentar. Kamu bisa bekerja lagi {waktu}. Pasar tetap terbuka. | Buka pasar | FR-060, FR-061 |
| `umum.belum_berprofesi` | Pilih profesi dahulu. Pilihan pertamamu gratis. | Pilih profesi | FR-011 |
| `umum.sudah_berprofesi` | Kamu sudah memilih {profesi}. Lanjutkan dari sana. | Lihat langkahku | FR-011 |
| `umum.profesi_berganti` | Pekerjaan ini milik {profesi_lama}, sedangkan profesimu sekarang {profesi}. Tidak ada yang terpakai. | Lihat pekerjaan | FR-012, FR-040 |
| `umum.jumlah_tidak_sah` | Isi jumlah dengan angka bulat mulai dari 1. | Ubah jumlah | FR-023, FR-024 |
| `umum.harga_tidak_sah` | Isi harga dengan angka bulat, tanpa koma. | Ubah harga | FR-018 |
| `umum.stok_kurang` | Stok bebasmu tinggal {bebas}. Sisanya sedang disisihkan, terkunci atau terikat. | Lihat tas | FR-023, FR-024 |
| `umum.barang_tidak_ada` | {barang} sudah tidak ada di tasmu. | Lihat tas | FR-023, FR-034 |
| `umum.data_berubah` | {hal} berubah sebelum kamu menyetujui. Tidak ada yang terpakai. Periksa yang terbaru dahulu. | Lihat yang terbaru | FR-003, FR-078 |

`umum.gangguan` tidak menyatakan bahwa transaksi gagal, sebab hasilnya mungkin sudah tersimpan. `umum.tombol_kedaluwarsa` juga tidak menyatakan bahwa tidak ada yang berubah. Bila aksinya sudah tersimpan, bot memakai `umum.sudah_diproses`.

`{periode}` berisi harian atau mingguan, sesuai jatah yang membatasi. Pada akhir pekan hanya jatah mingguan yang ditampilkan.

## 4. Memulai

| Kunci | Teks | Tombol | Sumber |
|---|---|---|---|
| `mulai.sambutan` | Selamat datang. Duduklah dulu, perjalananmu masih panjang. Di sini setiap profesi membutuhkan hasil kerja profesi lain. Pilih satu untuk memulai. | Lihat profesi | FR-011 |
| `mulai.rincian_profesi` | {profesi} mengerjakan {cabang_1} dan {cabang_2}. Hasilnya dicari {konsumen_1} dan {konsumen_2}. | Pilih {profesi} / Lihat yang lain | FR-011 |
| `mulai.profesi_sepi` | Profesi ini sedang sepi. Kalau kamu memilihnya sekarang, pekerjaan dasar pertamamu di sini memberi tambahan EXP profesi. | | FR-041 |
| `mulai.terpilih` | {profesi}. Pilihan yang baik. {uang} pertamamu sudah masuk. Sekarang kerjakan satu barang untukku. | {cabang_1} / {cabang_2} | FR-016 |
| `mulai.selesai` | Hasil pertamamu sudah di tas. {uang} sisanya dan {exp} EXP pemain dari quest pemula sudah masuk. Pekerjaan lintas profesi kini terbuka. | Jual hasil / Ambil hadiah hari pertama | FR-016, FR-068, FR-102 |
| `mulai.lanjut` | Kamu sudah pernah duduk di sini. Langkah berikutnya: {langkah}. | {tombol_langkah} | FR-013 |

Tombol Ambil hadiah hari pertama hanya tampil bila haknya masih ada. Tambahan EXP profesi sepi tetap milik profesi pertama, walaupun pemain sempat berpindah.

## 5. Bekerja dan cerita

| Kunci | Teks | Tombol | Sumber |
|---|---|---|---|
| `work.berhasil` | Kerja selesai. Kamu menerima {uang}, {exp_pemain} EXP pemain dan {exp_profesi} EXP {profesi}. | Kerja lagi | FR-017 |
| `cerita.pembuka_work` | {isi_cerita} Upahmu sudah diterima, jadi pilihlah dengan tenang. | Jawab cerita | FR-007 |
| `cerita.pembuka_graf` | {isi_cerita} Barangmu sudah masuk tas, jadi pilihlah dengan tenang. | Jawab cerita | FR-046 |
| `cerita.pilihan` | {pilihan_aman}: kamu pasti mendapat sedikit {jenis_bonus}. {pilihan_berisiko}: kamu bisa mendapat lebih banyak {jenis_bonus}, tetapi pilihan ini {peluang}. Kalau gagal, tidak ada bonus. | {pilihan_aman} / {pilihan_berisiko} | FR-007, FR-046 |
| `cerita.kit` | {kalimat_kit} Kalau berhasil, kamu juga mendapat {bahan} yang terikat padamu dan tidak bisa dijual. Satu kit habis, berhasil atau tidak. | {pilihan_berisiko}, pakai kit | FR-007 |
| `cerita.kit_builder` | Pilih bahan yang kamu terima kalau berhasil. Bahan itu terikat padamu dan tidak bisa dijual. Kitmu baru terpakai setelah kamu memilih. | Kristal potong / Pengikat | FR-007 |
| `cerita.kit_belum_pilih` | Pilih bahannya dahulu. Kitmu belum terpakai. | Kristal potong / Pengikat | FR-007 |
| `cerita.kit_habis` | Kitmu sudah tidak ada. Pilihan yang lain masih berlaku. | {pilihan_aman} / {pilihan_berisiko} | FR-007 |
| `cerita.kit_tidak_berlaku` | Kit hanya berlaku untuk cerita dari /work. Kitmu tidak terpakai. | {pilihan_aman} / {pilihan_berisiko} | FR-046 |
| `cerita.aman` | {hasil_aman} Kamu menerima {bonus}. | | FR-007, FR-046 |
| `cerita.sukses` | {hasil_berhasil} Kamu menerima {bonus}. | | FR-007, FR-046 |
| `cerita.sukses_kit` | Kitmu berguna: {bahan} masuk ke tasmu dan terikat padamu. Satu kit terpakai. | | FR-007 |
| `cerita.gagal` | {hasil_gagal} Tidak ada bonus kali ini. Hasil kerjamu tetap utuh. | | FR-007, FR-046 |
| `cerita.gagal_kit` | Satu kit terpakai dalam percobaan ini. | | FR-007 |
| `cerita.habis_waktu` | Waktu memilih sudah habis, jadi kamu mengambil jalan aman. {hasil_aman} Kamu menerima {bonus}. | | GAME-235 |
| `cerita.ditahan` | Waktu memilih sudah habis, jadi jalan aman yang berlaku. Bonusmu, {bonus}, masih ditahan. Kamu menerimanya setelah semua pembatasan akunmu berakhir. | | FR-007 |
| `cerita.ditahan_cair` | Pembatasan akunmu sudah berakhir. {hasil_aman} Kamu menerima {bonus}. | | FR-007 |

Tempat tampilnya:

| Terlihat semua orang | Hanya terlihat pemain |
|---|---|
| Kedua pembuka, `cerita.aman`, `cerita.sukses`, `cerita.gagal` | `cerita.pilihan`, `cerita.habis_waktu`, `cerita.ditahan`, `cerita.ditahan_cair` dan semua kunci yang menyebut kit |

`{jenis_bonus}`, `{bahan}` dan `{kalimat_kit}` diisi menurut OS-UX-006 bagian 2 dan 3. Jumlah bonus baru tampil setelah hasil keluar (OQ-148). Bonus yang masih ditahan tidak pernah ditulis sebagai sudah diterima.

Pesan umum tidak berubah menurut kepemilikan atau pemakaian kit. Isi cerita, kalimat peluang dan aturan penulisannya ada di OS-UX-006. OQ-135 dan OQ-136 sudah diputuskan: petunjuk memakai kalimat tanpa angka, dan rilis pertama memakai 45 cerita.

## 6. Produksi dan ujian

| Kunci | Teks | Tombol | Sumber |
|---|---|---|---|
| `produksi.pratinjau` | Buat {barang}? Pekerjaan ini memakai {bahan} dan {energi} energi. | Buat {barang} / Batal | FR-049 |
| `produksi.pratinjau_massal` | Kerjakan {barang} {n} kali? Hasilnya {unit} unit. Seluruhnya memakai {bahan}, {energi} energi dan {pakai} pemakaian {alat}. Jedanya satu kali, kesempatan cerita satu kali, dan target harian bertambah satu. | Kerjakan {n} kali / Batal | FR-073, FR-074 |
| `produksi.tambahan_builder` | Resep ini tidak memberi EXP atau cerita dan tidak menambah target. | | FR-008, FR-045, FR-053 |
| `produksi.pemakaian_terakhir` | Ini pemakaian terakhir {alat}. Alat akan hilang setelah pekerjaan selesai. | | FR-036, CR-012 |
| `produksi.berhasil` | {barang} ×{jumlah} selesai. Pekerjaanmu rapi. | Buat lagi / Jual hasil | FR-043 |
| `produksi.tambahan_bengkel` | Bengkelmu memberi tambahan {jumlah} {barang}. | | FR-054, FR-055 |
| `produksi.bahan_kurang` | Bahanmu belum lengkap. Kurang {jumlah} {barang}, buatan {profesi}. | Cari di pasar / Pasang permintaan | FR-042, FR-052 |
| `produksi.alat_kurang` | Pekerjaan ini memerlukan {alat} yang masih bisa dipakai. | Cari di pasar / Pasang permintaan | FR-035 |
| `produksi.mutu_alat_kurang` | Mutu {alat} belum cukup untuk pekerjaan lanjutan. Perlu mutu {mutu} atau lebih. Syarat ini hanya untuk alat, bukan bahan. | Cari di pasar | FR-035 |
| `produksi.asal_tidak_sah` | {barang} tidak bisa dipakai karena {sebab}. Yang diperlukan: {syarat}. | Cari di pasar | FR-027, FR-028, FR-048 |
| `produksi.tahap_terkunci` | Pekerjaan ini belum terbuka. Syaratnya: {syarat}. | Lihat langkahku | FR-052 |
| `produksi.level_kurang` | Level {profesi} belum cukup. Perlu level {level}. | | FR-052 |
| `produksi.massal_tidak_sah` | Jumlah ini belum bisa dibuat sekaligus. Batasmu untuk {barang} adalah {batas}. | | FR-073 |
| `produksi.massal_tidak_berlaku` | {barang} hanya bisa dibuat satu per satu. | Buat satu | FR-008, FR-073 |
| `produksi.pakai_tidak_cukup` | {alat} tinggal {sisa} kali pakai, sedangkan pekerjaan ini perlu {perlu}. Kurangi jumlahnya atau pakai alat lain. Tidak ada bahan yang terpakai. | Ubah jumlah / Cari di pasar | FR-036, FR-057 |
| `ujian.pembuka` | Buat satu {barang} di hadapanku. Semua bahannya harus buatan pemain lain. | Mulai ujian / Batal | FR-070 |
| `ujian.belum_level` | Belum waktunya. Temui aku saat {profesi} mencapai level 25. | | FR-070 |
| `ujian.belum_cukup` | Belum cukup. Siapkan {kekurangan}, lalu temui aku lagi. Tidak ada bahan yang terpakai. | Cari di pasar | FR-070 |
| `ujian.barang_jadi` | Barang jadi tidak bisa menggantikan ujian. Buatlah di hadapanku. | Mulai ujian | FR-043, FR-070 |
| `ujian.lulus` | Bagus. Mulai hari ini kamu Intermediate. Pekerjaan lanjutan tingkat 1 terbuka bertahap sesuai level {profesi}. Pencapaian ini tersimpan di profilmu. | Lihat pekerjaan | FR-070, FR-108 |
| `ujian.exp` | Dari ujian: {exp_profesi} EXP {profesi}. Dari pencapaian: {exp_pemain} EXP pemain. | | FR-068, FR-108 |
| `ujian.exp_tersimpan` | {exp} EXP {profesi} yang tertahan sudah masuk. | | FR-071 |
| `ujian.exp_sisa` | {profesi} mencapai level 50. {exp} EXP sisanya tetap disimpan. | | FR-071, CR-012 |
| `level.penuh_sementara` | Level {profesi} berhenti di {level}. EXP berikutnya disimpan sampai ujianmu selesai. | Lihat ujian | FR-071 |
| `level.batas_rilis` | Level {profesi} sudah 50. EXP berikutnya disimpan sampai ujian berikutnya dibuka. | | CR-012 |

`{sebab}` diisi salah satu frasa berikut: ini buatanmu sendiri, pembuatnya bukan pemain, masih hasil dasar, cabangnya tidak cocok, tahap atau asalnya tidak terbukti, terikat dari kit, atau barang tambahan Builder tidak berlaku sebagai bahan. `{syarat}` mengikuti resep yang sedang dibuat, karena syarat lintas profesi, lanjutan dan resep tambahan berbeda.

Mutu hanya disebut untuk alat dan struktur. Mutu setiap unit hasil tampil di `produksi.berhasil` beserta nomor serinya.

## 7. Pasar, permintaan dan Toko

| Kunci | Teks | Tombol | Sumber |
|---|---|---|---|
| `pasar.kosong` | Belum ada penawaran yang cocok. | Pasang permintaan | FR-077 |
| `pasar.konfirmasi_beli` | Beli {barang} ×{jumlah} seharga {uang}? {rincian_barang} Paket ini dibeli utuh. Potongan pasar {tarif}, yaitu {potongan}, ditanggung penjual. Penjual menerima {bersih}. | Beli paket ini / Batal | FR-020, FR-078 |
| `pasar.terbeli` | {barang} ×{jumlah} sudah masuk tas. | Lihat tas | FR-018 |
| `pasar.konfirmasi_jual` | Jual {barang} ×{jumlah} seharga {uang}? Potongan pasarnya {tarif}, yaitu {potongan}. Jika laku, kamu menerima {bersih}. | Pasang penawaran / Batal | FR-020, FR-077 |
| `pasar.terpasang` | Penawaranmu sudah tampil sampai {waktu}. Barangnya disisihkan sampai laku atau kamu tarik. | Lihat jualanku | FR-077 |
| `pasar.ditarik` | Penawaran ditarik. {barang} ×{jumlah} kembali ke tas. | | FR-078 |
| `pasar.berubah` | Penawaran ini berubah sebelum kamu membeli. Uangmu tetap. | Lihat yang terbaru | FR-078 |
| `pasar.habis` | Paket ini sudah tidak tersedia. Uangmu tetap. | Cari yang serupa | FR-078 |
| `pasar.tidak_selesai` | Transaksi ini tidak dapat diselesaikan sekarang. Uang dan barangmu tetap. | Lihat yang terbaru | FR-004, FR-078 |
| `pasar.sudah_laku` | Penawaran ini sudah laku sebelum sempat ditarik. | Lihat hasil | FR-078 |
| `pasar.paket_utuh` | Paket ini tidak bisa dibeli sebagian. | Beli paket ini / Cari yang lain | FR-078 |
| `pasar.tingkat_terkunci` | Kamu bisa menjual hasil ini setelah pekerjaannya terbuka. Syaratnya: {syarat}. | Lihat langkahku | FR-077 |
| `pasar.milik_sendiri` | Ini penawaranmu sendiri. Tarik dahulu bila kamu ingin memakainya. | Lihat jualanku | FR-078 |
| `pasar.harga_rendah` | Harga harus lebih besar daripada potongannya. Paling sedikit {uang} untuk paket ini. | Ubah harga | FR-020 |
| `pasar.batas` | Semua tempat penawaranmu terpakai. Tarik satu penawaran atau tunggu yang lain laku. | Lihat jualanku | FR-077 |
| `barang.terkunci` | {barang} masih kamu kunci. Buka kuncinya dahulu. | Buka kunci | FR-156 |
| `barang.terikat` | {barang} terikat padamu dan tidak bisa dijual atau diserahkan. | | FR-032 |
| `barang.ditawarkan` | {barang} sedang disisihkan untuk penawaran. Tarik penawarannya dahulu. | Lihat jualanku | FR-023, FR-156 |
| `barang.tidak_cocok_satu` | Kedua tumpukan ini tidak bisa disatukan karena {beda} berbeda. | Lihat tas | FR-024 |
| `barang.disatukan` | Tumpukan disatukan. Sekarang ada {barang} ×{jumlah}. | | FR-024 |
| `barang.ruang_belajar` | {barang} sudah menjadi milik ruang belajarmu, jadi tidak bisa dipakai lagi. | Lihat ruang belajar | FR-026 |
| `barang.kunci_dibuka` | Kunci {barang} dibuka. Ikatannya tidak berubah. | | FR-156 |
| `minta.konfirmasi` | Minta {barang} ×{jumlah} dengan bayaran {uang}? {rincian_barang} Bayaran disisihkan sekarang dan kembali bila permintaan ditarik atau berakhir. Potongan pasar {tarif}, yaitu {potongan}, ditanggung pemain yang menyerahkan barang. Pemain itu menerima {bersih}. | Pasang permintaan / Batal | FR-020, FR-082 |
| `minta.mutu_wajib` | Pilih mutu minimal untuk {barang}. | Pilih mutu | GAME-547 |
| `minta.mutu_tidak_berlaku` | {barang} tidak memiliki mutu, jadi syarat itu tidak diperlukan. | Lanjut tanpa mutu | GAME-283, GAME-547 |
| `minta.bayaran_rendah` | Bayaran harus lebih besar daripada potongannya. Paling sedikit {uang} untuk permintaan ini. | Ubah bayaran | FR-020, FR-082 |
| `minta.terpasang` | Permintaanmu tampil sampai {waktu}. | Lihat permintaanku | FR-082 |
| `minta.konfirmasi_penuhi` | Serahkan {barang} ×{jumlah}? {rincian_barang} Potongan pasarnya {tarif}, yaitu {potongan}. Kamu menerima {bersih}. | Serahkan barang / Batal | FR-020, FR-083 |
| `minta.terpenuhi` | Barang sudah diserahkan. {bersih} masuk ke saldomu. | | FR-083 |
| `minta.tidak_cocok` | Barangmu belum memenuhi permintaan ini. Yang belum cocok: {syarat}. | | FR-083 |
| `minta.sudah_tutup` | Permintaan ini sudah selesai atau ditutup. Barangmu tetap di tas. | Lihat permintaan lain | FR-083 |
| `minta.ditarik` | Permintaan ditarik. {uang} kembali ke saldomu. | | FR-082 |
| `minta.milik_sendiri` | Ini permintaanmu sendiri, jadi pemain lain yang harus memenuhinya. | Lihat permintaanku | FR-083 |
| `minta.batas` | Semua tempat permintaanmu terpakai. Tarik satu permintaan dahulu. | Lihat permintaanku | FR-082 |
| `minta.onee_konfirmasi` | Serahkan {barang} ×{jumlah} untukku? Kamu menerima {hadiah}, utuh tanpa potongan. | Serahkan barang / Batal | FR-021, FR-087 |
| `minta.onee_kerja` | Untuk permintaanku, {selesai} dari {target} pekerjaan sudah selesai. Pekerjaan dari /work tidak dihitung. | Lihat pekerjaan | FR-087 |
| `minta.onee_pilih_hitungan` | Pekerjaan berikutnya kuhitung untuk permintaan {permintaan}. Yang sudah terhitung tetap di tempatnya. | Lihat permintaan lain | FR-074 |
| `minta.onee_terhitung` | Pekerjaan ini masuk ke permintaan {permintaan}: {selesai} dari {target}. | Ganti permintaan | FR-074, FR-087 |
| `minta.onee_terpakai` | {barang} ini sudah pernah dipakai. Aku meminta yang belum dipakai. Barangnya tetap milikmu. | Pilih barang lain / Cari di pasar | FR-087 |
| `minta.onee_berhasil` | Tepat seperti yang kuminta. Terima {hadiah}. | | FR-087 |
| `minta.onee_tutup` | Permintaanku sudah berakhir. Barangmu tetap di tas. | Lihat permintaan lain | FR-087 |
| `minta.onee_bukan_pemain` | Aku hanya menerima hasil kerja pemain. {barang} ini tidak punya pembuat pemain. | Cari di pasar | FR-079, FR-087 |
| `minta.onee_pengelola` | Pengelola permainan tidak dapat ikut memenuhi permintaan ini. | | FR-087 |
| `minta.onee_penuh` | Permintaanku sudah terpenuhi. Barangmu tetap di tas. | Lihat permintaan lain | FR-087 |
| `minta.onee_sudah` | Kamu sudah membantu permintaan ini. Sisakan tempat untuk yang lain. | Lihat permintaan lain | FR-087 |
| `toko.konfirmasi` | Beli {barang} ×{jumlah} seharga {uang}? Sisa jatah hari ini {jatah}. | Beli barang / Batal | FR-079 |
| `toko.keterangan` | Barang Toko setara hasil dasar dan tidak bisa dipakai untuk pekerjaan lanjutan, ujian, permintaan atau titipanku. | | FR-079 |
| `toko.jatah_habis` | Jatahmu hari ini sudah habis. Jatah baru dibuka {waktu}. | Cari di pasar | FR-079 |
| `toko.jatah_kurang` | Sisa jatahmu hari ini {jatah}. Kurangi jumlahnya. | Ubah jumlah | FR-079 |
| `toko.sudah_dimiliki` | {kosmetik} sudah kamu miliki. Tidak ada uang yang terpakai. | Pakai di profil | FR-022, UC-027 |
| `toko.bekal_konfirmasi` | Beli bekal belajar seharga {uang}? {exp} EXP langsung masuk ke {profesi}. | Beli bekal belajar / Batal | FR-160 |
| `toko.bekal_terbeli` | Selamat belajar. {exp} EXP masuk ke {profesi}. Saldomu sekarang {saldo}. | | FR-160 |
| `toko.bekal_disimpan` | {profesi} sudah di level 50. {exp} EXP disimpan untuk ujian yang belum dibuka. | | FR-069, FR-160 |
| `toko.bekal_habis` | Cukup satu bekal untuk hari ini. Yang berikutnya tersedia {waktu}. | | FR-160 |
| `toko.koleksi_keterangan` | Set {set} tersedia sampai {waktu}. Pilih sendiri bendanya. Benda yang sama naik satu tingkat setiap kali dibeli, hanya tampil di profil dan tidak bisa dijual. | | FR-160 |
| `toko.koleksi_konfirmasi` | Beli {n} tingkat {benda} seharga {uang}? Tingkatnya dari {tingkat_lama} menjadi {tingkat}. Sisa jatah hari ini {jatah}. | Beli koleksi / Batal | FR-160 |
| `toko.koleksi_terbeli` | {benda} sekarang tingkat {tingkat}. Saldomu sekarang {saldo}. | Lihat profilku | FR-160 |
| `toko.koleksi_jatah` | Jatah koleksimu hari ini sudah habis. Jatah baru dibuka {waktu}. | | FR-160 |
| `toko.koleksi_jatah_titipan` | Jatah koleksimu hari ini sudah habis. Jatah baru dibuka {waktu}. Titipan hari ini masih bisa menambah satu tingkat. | Lihat titipan | FR-159, FR-160 |
| `toko.koleksi_penuh` | {benda} sudah di tingkat tertinggi. Tidak ada uang yang terpakai. | Pilih benda lain | FR-160 |
| `toko.koleksi_set_penuh` | Keenam benda set ini sudah di tingkat tertinggi. Titipan harian sekarang menaikkan benda dari set lama. | Lihat titipan | FR-159, FR-160 |
| `toko.koleksi_semua_penuh` | Semua benda koleksimu sudah di tingkat tertinggi. Set berikutnya datang {tanggal}. | | FR-160, CR-025 |
| `toko.koleksi_lewat_tingkat` | {benda} tinggal {sisa} tingkat lagi sampai tingkat tertinggi. Tidak ada uang yang terpakai. | Ubah jumlah | FR-160 |
| `toko.set_berganti` | Set {set} sudah berganti. Tidak ada uang yang terpakai. Benda yang kamu miliki tetap tampil di profil. | Lihat set baru | FR-160 |
| `toko.hiasan_konfirmasi` | Beli {kosmetik} seharga {uang}? Hiasan ini terikat pada akunmu dan hanya mengubah tampilan profil. | Beli hiasan / Batal | FR-022, FR-160 |
| `toko.hiasan_terbeli` | {kosmetik} sekarang milikmu. Saldomu sekarang {saldo}. | Pasang di profil | FR-022, FR-160 |
| `toko.tidak_membeli` | Toko tidak membeli barang pemain. Tawarkan di pasar. | Buka pasar | FR-079 |
| `toko.tidak_dijual` | Hadiah ini hanya diberikan lewat permintaanku dan tidak dijual. | Lihat permintaan | FR-087 |
| `kabar.laku` | {barang} ×{jumlah} laku. {bersih} masuk ke saldomu. | Lihat jualanku / Matikan kabar | FR-084 |
| `kabar.permintaan` | Permintaan {barang} ×{jumlah} sudah dipenuhi. | Lihat tas / Matikan kabar | FR-084 |

`{rincian_barang}` memuat cabang, tahap dan asal. Barang yang dibeli dari Toko selalu memakai label "Barang Toko", juga setelah dijual lagi (OQ-151). Hasil lanjutan menambahkan tingkatnya, sedangkan alat dan struktur menambahkan mutu dan sisa pemakaian. `{tarif}` memuat persentase potongan pasar yang sama setiap pekan dan `{potongan}` memuat jumlahnya setelah dibulatkan ke atas untuk setiap paket. `{bersih}` adalah harga dikurangi potongan itu. Barang laku dan permintaan terpenuhi tetap tampil di Beranda walaupun kabar DM dimatikan.

`pasar.tidak_selesai` dipakai bila hambatannya ada pada pihak lain. Pesannya tidak menyebut sebab itu.

## 8. Hadiah, profesi, bengkel dan praktik

| Kunci | Teks | Tombol | Sumber |
|---|---|---|---|
| `quest.harian_belum` | {selesai} dari {target} pekerjaan selesai hari ini. Yang dihitung hanya pembuatan barang profesimu, bukan /work. | Lihat pekerjaan | FR-103 |
| `quest.harian_siap` | Hadiah harian {tanggal} siap diambil. EXP profesinya masuk ke {profesi}. | Ambil hadiah {tanggal} | FR-104 |
| `quest.harian_beberapa` | Ada {n} hadiah harian yang siap. Pilih yang ingin kamu ambil dahulu. Hadiah ini tidak hangus. | Pilih hadiah | FR-104 |
| `quest.tidak_dihitung` | Pekerjaan ini tidak menambah target harian. | | FR-103 |
| `quest.diambil` | Hadiah sudah diterima: {hadiah}. | | FR-104, FR-106 |
| `quest.tujuh_belum` | Selesaikan satu pekerjaan profesi atau /work hari ini, lalu ambil hadiah hari ke-{n} sebelum hari berganti. Hari yang terlewat tidak menghapus hadiahmu. | | FR-106 |
| `quest.tujuh_siap` | Hadiah hari ke-{n} siap diambil sampai {waktu}: {hadiah}. | Ambil hadiah hari ke-{n} | FR-106, FR-107 |
| `quest.tujuh_hari_berganti` | Hari sudah berganti. Selesaikan satu pekerjaan lagi hari ini, dan hadiah hari ke-{n} tetap menunggumu. | | FR-106 |
| `quest.tujuh_selesai` | Ketujuh hadiahmu sudah diterima. | | FR-106 |
| `titipan.isi` | Hari ini bawakan aku {jumlah} {barang_a} atau {jumlah} {barang_b}, tahap {tahap}, buatan {profesi} lain. Kamu menerima {exp} EXP dan satu tingkat benda koleksi pilihanmu. Aku menunggu sampai {waktu}. | Pilih barang / Cari di pasar | FR-159 |
| `titipan.tahap_lain` | Tahap {tahap} sedang tidak dijual dalam jumlah cukup. Tahap lain juga kuterima. | | FR-159 |
| `titipan.tanpa_penawaran` | Belum ada pemain yang menjual barang buatan {profesi}. Kamu boleh menggantinya tanpa biaya. | Ganti ke {profesi_lain} | FR-159 |
| `titipan.ganti_ditolak` | Barang buatan {profesi} sudah dijual lagi di pasar, jadi titipannya tetap. | Cari di pasar | FR-159 |
| `titipan.pilih_koleksi` | Kamu menyerahkan {barang} ×{jumlah}. Pilih satu benda yang naik satu tingkat. | Nama tiap benda | FR-159 |
| `titipan.pilih_set_lama` | Kamu menyerahkan {barang} ×{jumlah}. Keenam benda set {set} sudah penuh, jadi pilih satu benda dari set lama. | Nama tiap benda, menurut set | FR-159 |
| `titipan.semua_penuh` | Semua benda koleksimu sudah di tingkat tertinggi. Titipan ini tetap memberi {exp} EXP, tetapi tidak menaikkan koleksi. Barangmu belum diserahkan. | Serahkan / Nanti saja | FR-159, CR-025 |
| `titipan.set_lama_belum` | Masih ada benda set {set} yang bisa naik. Pilih dari set itu dahulu. Barang titipanmu tetap di tas. | Pilih benda | FR-159 |
| `titipan.konfirmasi` | Serahkan {barang} ×{jumlah} untukku? {rincian_barang} Kamu menerima {exp} EXP, dan {profesi_aktif} juga menerima {exp} EXP. {benda} naik menjadi tingkat {tingkat}. Tidak ada Rosa Coins untuk titipan. Barangnya tidak bisa diminta kembali. | Serahkan titipan / Batal | FR-159 |
| `titipan.diterima` | Tepat seperti yang kuminta. {exp} EXP masuk untukmu dan untuk {profesi_aktif}. {benda} sekarang tingkat {tingkat}. | | FR-159 |
| `titipan.barang_tidak_sah` | {barang} ini {sebab}, jadi tidak bisa kuterima. Barangnya tetap milikmu. | Pilih barang lain | FR-159 |
| `titipan.jumlah_kurang` | Aku memerlukan {jumlah} {barang} sejenis dan setahap. Yang cocok di tasmu baru {punya}. | Cari di pasar | FR-159 |
| `titipan.campuran` | {jumlah} barang itu harus sejenis dan setahap. Semuanya tetap milikmu. | Pilih barang lain | FR-159 |
| `titipan.tahap_salah` | Yang kuminta tahap {tahap}, sedangkan {barang} ini tahap {tahap_barang}. Barangnya tetap milikmu. | Cari di pasar | FR-159 |
| `titipan.koleksi_penuh` | {benda} sudah di tingkat tertinggi. Barang titipanmu tetap di tas. | Pilih benda lain | FR-159, FR-160 |
| `titipan.sudah_diisi` | Titipan hari ini sudah kuterima. Barang yang baru kamu pilih tetap di tasmu. Titipan baru datang {waktu}. | | FR-159 |
| `titipan.hari_berganti` | Hari sudah berganti, dan titipannya ikut berganti. Barangmu tetap di tas. | Lihat titipan baru | FR-159 |
| `profesi.konfirmasi_pindah` | Pindah ke {profesi} dengan biaya {uang}? Progres {profesi_lama} tetap tersimpan. Setelah itu, kamu baru bisa pindah lagi {waktu}. | Pindah ke {profesi} / Batal | FR-012, FR-040 |
| `profesi.jeda_pindah` | Kamu baru bisa pindah profesi {waktu}. | | FR-040 |
| `profesi.berpindah` | {profesi} sudah aktif. Tunjukkan ketekunan yang sama. | Lihat pekerjaan | FR-040 |
| `profesi.sudah_aktif` | {profesi} memang profesimu sekarang. Tidak ada biaya atau jeda. | Lihat pekerjaan | FR-040, OQ-146 |
| `bengkel.konfirmasi_pasang` | Pasang satu peningkatan bengkel? Barang ini habis dan bengkelmu naik ke tingkat {tingkat}. | Pasang peningkatan / Batal | FR-034 |
| `bengkel.maksimal` | Bengkelmu sudah di tingkat tertinggi. Peningkatanmu tidak terpakai. | | FR-034 |
| `bengkel.konfirmasi_rawat` | Pakai satu paket perawatan untuk {kelompok}? | Pakai paket / Batal | FR-055 |
| `bengkel.belum_ambang` | {kelompok} belum perlu dirawat. Hitungannya {nilai} dari {ambang}. | | FR-055 |
| `bengkel.belum_maksimal` | Perawatan baru bisa dipakai saat bengkel mencapai tingkat tertinggi. | | FR-055 |
| `bengkel.sudah_siap` | {kelompok} sudah siap. Pakai manfaatnya dahulu. | | FR-055 |
| `bengkel.dirawat` | Paket perawatan dipakai untuk {kelompok}. Pekerjaan berikutnya yang tidak mendapat tambahan biasa akan menghasilkan satu unit tambahan. | | FR-055 |
| `bengkel.tambahan_rawat` | Perawatan {kelompok} memberi tambahan satu {barang}. Hitungan perawatannya mulai lagi dari nol. | | FR-055 |
| `praktik.konfirmasi_habis` | Belajar dari {barang}? Kamu membayar {uang}, {hitungan} hitungan kerja dan {energi} energi. Barang ini habis. Potongan pasar {tarif}, yaitu {potongan}, ditanggung penjual. Penjual menerima {bersih}. | Mulai praktik / Batal | FR-003, FR-004 |
| `praktik.konfirmasi_ikat` | Belajar dari {barang}? Kamu membayar {uang}, {hitungan} hitungan kerja dan {energi} energi. Alat ini terikat permanen di ruang belajarmu dan tidak bisa dipakai atau dijual lagi. Potongan pasar {tarif}, yaitu {potongan}, ditanggung penjual. Penjual menerima {bersih}. | Ikat dan mulai / Batal | FR-003, FR-026 |
| `praktik.berhasil` | Kamu mempelajari {barang}. {exp} EXP pemain diterima. | | FR-075 |
| `praktik.hitungan_kurang` | Praktik ini perlu {butuh} hitungan kerja. Kamu punya {punya}. | Kerja sekarang | FR-002, FR-075 |
| `praktik.berubah` | {hal} berubah sebelum praktik dimulai. Tidak ada yang terpakai. | Lihat yang terbaru | FR-003 |
| `praktik.belum_terbuka` | Praktik terbuka setelah quest pemulamu selesai. | Lihat langkahku | FR-026 |
| `praktik.tidak_layak` | {barang} ini tidak bisa dipakai untuk praktik karena {sebab_praktik}. | Lihat barang lain | FR-026, FR-075 |

`{sebab}` pada `titipan.barang_tidak_sah` berisi salah satu dari: berasal dari Toko, terikat pada akunmu, buatanmu sendiri, sudah pernah dipakai, masih terkunci, atau bukan buatan {profesi}. `titipan.tahap_salah` hanya dipakai selama tahap yang diminta masih dijual dalam jumlah cukup, tanpa melihat saldo pemain. Titipan yang dilewatkan tidak memiliki pesan, karena tidak ada hukuman (GAME-710). `{waktu}` pada titipan dan jatah menyebut hari dan WIB, misalnya "besok pukul 00.00 WIB". `toko.koleksi_jatah_titipan` hanya dipakai bila titipan hari itu sudah terbuka bagi pemain dan belum diserahkan. Selain itu dipakai `toko.koleksi_jatah`. `toko.koleksi_set_penuh` hanya dipakai bila masih ada benda set lama yang dapat dinaikkan lewat titipan. Benda lama yang belum dimiliki ikut dihitung (CR-025). Bila tidak ada, dipakai `toko.koleksi_semua_penuh` dan `titipan.semua_penuh` (CR-025).

`{hal}` pada `praktik.berubah` berisi harga, barang atau biaya hitungan kerja. Perubahan stok yang tidak mengubah ketiganya tidak membatalkan praktik. `{sebab_praktik}` berisi salah satu dari: ini hasil profesimu sendiri, ini penawaranmu sendiri, dijual lebih dari satu unit, asalnya tidak sah, atau alatnya sudah tidak bisa dipakai.

## 9. Akun, sanksi dan server

| Kunci | Teks | Gaya | Sumber |
|---|---|---|---|
| `akun.diperiksa` | Aku sudah melihat semuanya. Sekarang tunggu pemeriksaanku. Selama itu, transaksimu berhenti. Uang dan barangmu tetap tersimpan. | A tegas | FR-115 |
| `akun.pemeriksaan_selesai` | Pemeriksaan selesai dan pembekuannya dicabut. {status_akses} | A | FR-115, FR-152 |
| `akun.ditangguhkan` | Pelanggaranmu terbukti: {pelanggaran}. Akunmu ditangguhkan sampai {waktu}. Kamu boleh mengajukan banding. | A tegas | FR-116, FR-118 |
| `akun.ditangguhkan_berat` | Kecurangan ini ceroboh dan merugikan semua orang yang bermain jujur. Akunmu ditangguhkan sampai {waktu} karena {pelanggaran}. Kamu boleh mengajukan banding. | C | FR-116, FR-118 |
| `akun.menunggu_owner` | Pelanggaranmu terbukti: {pelanggaran}. Akunmu tetap dibekukan sampai ada putusan akhir. | A tegas | FR-116 |
| `akun.penangguhan_berakhir` | Penangguhanmu sudah berakhir. {status_akses} | A | FR-116, FR-152 |
| `akun.diblokir` | Aku sudah cukup melihat. Akunmu diblokir permanen karena {pelanggaran}. Kamu boleh mengajukan banding satu kali atas keputusan ini. | C | FR-116, FR-117, FR-118 |
| `akun.keluhan_diterima` | Ceritamu sudah kuterima dan akan ditinjau. Belum ada keputusan sampai peninjauan selesai. | A | FR-118 |
| `akun.keluhan_diterima_maintenance` | Ceritamu sudah kuterima. Permainan sedang dirawat, jadi peninjauannya menunggu sampai perawatan selesai. | A | FR-150 |
| `akun.banding_diterima` | Bandingmu sudah kuterima dan akan ditinjau. Penangguhannya tetap berlaku sampai ada keputusan atau masanya berakhir. | A | FR-118 |
| `akun.banding_diterima_maintenance` | Bandingmu sudah kuterima. Keputusannya menunggu sampai perawatan selesai, dan masa penangguhanmu tetap berjalan. | A | FR-150 |
| `akun.diblokir_lagi` | Ada keputusan blokir baru atas akunmu karena {pelanggaran}. Keputusan sebelumnya tetap tercatat sendiri. Kamu boleh mengajukan banding satu kali atas keputusan baru ini. | C | FR-116, FR-118, OQ-169 |
| `akun.banding_blokir_pilih` | Akunmu diblokir oleh {n} keputusan. Tiap keputusan punya bandingnya sendiri. Pilih yang ingin kamu ajukan banding. {daftar_keputusan} | A | FR-118, OQ-169 |
| `akun.banding_blokir_konfirmasi` | Banding atas keputusan {waktu_keputusan} hanya bisa dikirim satu kali. Pastikan ceritamu sudah lengkap. | A | FR-118 |
| `akun.banding_blokir_diterima` | Bandingmu sudah kuterima dan akan ditinjau. Akunmu tetap diblokir sampai ada keputusan. | A | FR-118 |
| `akun.banding_blokir_maintenance` | Bandingmu sudah kuterima. Permainan sedang dirawat, jadi keputusannya menunggu sampai perawatan selesai. Akunmu tetap diblokir. | A | FR-118, FR-150 |
| `akun.banding_blokir_dikabulkan` | Bandingmu diterima. Blokirnya dicabut dan pelanggaran ini tidak lagi dihitung. Uang dan barang yang tersisa tetap milikmu. Penawaran yang sudah ditarik tidak dipasang lagi. {status_akses} | A | FR-118, FR-161 |
| `akun.banding_blokir_dikabulkan_sisa` | Bandingmu diterima dan keputusan {waktu_keputusan} dibatalkan. Akunmu tetap diblokir karena keputusan lain masih berlaku. {daftar_keputusan} | A | FR-118, OQ-169 |
| `akun.banding_blokir_ditolak` | Bandingmu ditolak. Akunmu tetap diblokir. Alasannya: {alasan}. Kamu tidak bisa mengajukan banding lagi atas keputusan ini. | A tegas | FR-118 |
| `akun.banding_blokir_sudah` | Kamu sudah pernah mengajukan banding atas keputusan {waktu_keputusan}. Tiap keputusan hanya bisa diajukan banding satu kali. {status_banding} | A | FR-118 |
| `akun.keluhan_dikabulkan` | Keluhanmu diterima. {penggantian} sudah masuk. | A | FR-158 |
| `akun.keluhan_menunggu_koreksi` | Keluhanmu diterima. Penggantiannya sedang diproses, dan aku akan mengabarimu lagi. | A | FR-158 |
| `akun.keluhan_ditolak` | Keluhanmu sudah ditinjau, tetapi penggantian tidak diberikan. Alasannya: {alasan}. | A | FR-158 |
| `akun.banding_dikabulkan` | Bandingmu diterima. Penangguhan ini berakhir dan tidak lagi dihitung sebagai pelanggaran. {status_akses} | A | FR-118 |
| `akun.banding_dikabulkan_akhir` | Bandingmu diterima. Masa penangguhannya memang sudah lewat, tetapi pelanggaran ini tidak lagi dihitung. | A | FR-118 |
| `akun.banding_ditolak` | Bandingmu ditolak. Penangguhan tetap berakhir {waktu}. Alasannya: {alasan}. | A tegas | FR-118 |
| `akun.banding_ditolak_akhir` | Bandingmu ditolak. Masa penangguhannya sudah selesai. Alasannya: {alasan}. | A | FR-118 |
| `akun.banding_tidak_ada` | Kamu tidak memiliki penangguhan atau blokir yang bisa diajukan banding. Untuk masalah lain, kirim keluhan. | A | FR-118 |
| `server.belum_disetujui` | Server ini belum disetujui untuk masa uji, jadi aku pamit. Pemilik server dapat menghubungi pengelola permainan. | A | FR-154 |
| `server.bukan_pemilik` | Hanya pemilik server yang dapat mengundangku selama masa uji. Aku pamit dahulu. | A | FR-154 |
| `server.izin_dicabut` | Izin server ini telah berakhir. Akun, uang dan barang pemain tetap aman. | A | FR-154 |

`{daftar_keputusan}` memuat satu baris untuk tiap keputusan blokir yang masih berlaku: waktu, sebab, lalu "belum diajukan banding", "banding sedang ditinjau" atau "banding ditolak". `akun.banding_blokir_pilih` hanya dipakai bila lebih dari satu keputusan berlaku dan sedikitnya satu belum diajukan banding. `akun.banding_blokir_dikabulkan` hanya dipakai bila tidak ada keputusan blokir lain yang berlaku. Selain itu dipakai `akun.banding_blokir_dikabulkan_sisa` (OQ-169).

`{status_akses}` berisi "Akunmu bisa dipakai lagi." bila tidak ada pembatasan lain. Bila masih ada, isinya "{pembatasan} masih berlaku sampai {waktu}." Pembekuan pemeriksaan tidak punya tanggal, sehingga isinya "Akunmu masih diperiksa."

`akun.keluhan_dikabulkan` baru dikirim setelah entri penggantiannya tersimpan dan cocok dengan buktinya. `akun.ditangguhkan_berat` hanya dipakai bila Owner memilih pelanggaran paling parah yang terbukti. Tombol banding menyertai kedua pesan penangguhan. Tombol banding pada `akun.diblokir` membuka `akun.banding_blokir_konfirmasi` lebih dahulu. Setelah banding masuk, tombol itu hilang (GAME-822, CR-022).

Untuk kasus akun ganda, `{pelanggaran}` berisi "akun ini memasok akun lain milikmu" bagi pemasok dan "akunmu menerima pasokan dari akunmu yang lain" bagi akun utama. Pesan tidak menyebut cara deteksi, ambang, golongan dugaan atau daftar bukti (GAME-831). Tidak ada pesan saat akun baru masuk daftar dugaan (GAME-828).

## 10. Situs dan aplikasi Owner

| Kunci | Teks | Tombol | Sumber |
|---|---|---|---|
| `situs.belum_masuk` | Masuk dengan Discord untuk melihat bagian ini. | Masuk dengan Discord | FR-157 |
| `situs.belum_punya_profil` | Akunmu belum memilih profesi. Mulailah lewat Discord. | Lihat cara memulai | FR-011 |
| `situs.sesi_berakhir` | Sesimu berakhir. Perubahan terakhir belum tentu tersimpan, jadi periksa lagi setelah masuk. | Masuk lagi | Phase 9 |
| `situs.gagal_muat` | Data belum berhasil dimuat. | Muat ulang | OS-UX-004 bagian 3 |
| `situs.cari_kosong` | Tidak ada pemain dengan nama itu. | | FR-157 |
| `situs.tas_kosong` | Tasmu masih kosong. Buat barang pertamamu lewat Discord. | | FR-025 |
| `situs.data_pribadi` | Bagian ini hanya bisa dilihat pemiliknya. | Lihat profil publik | FR-157, SEC-001 |
| `admin.langkah_satu` | Periksa perubahan ini. Belum ada yang berlaku. | Lanjut ke konfirmasi / Batal | FR-006 |
| `admin.langkah_dua` | {tindakan} untuk {sasaran}: {sebelum} menjadi {sesudah}. | {tindakan} sekarang / Batal | FR-006 |
| `admin.langkah_dua_pin` | {tindakan} untuk {sasaran}: {sebelum} menjadi {sesudah}. Masukkan PIN untuk menerapkannya. | {tindakan} sekarang / Batal | FR-006, SEC-011 |
| `admin.pin_diminta` | Masukkan PIN untuk membuka aplikasi. | Buka | SEC-011 |
| `admin.pin_tidak_aktif` | Aplikasi terkunci karena lama tidak dipakai. Masukkan PIN untuk melanjutkan. | Lanjutkan | SEC-011 |
| `admin.pin_salah` | PIN salah. Tidak ada perubahan yang diterapkan. Sisa percobaan: {sisa}. | Coba lagi | SEC-011 |
| `admin.pin_terkunci` | PIN salah terlalu sering. Aplikasi bisa dibuka lagi {waktu}. | | SEC-011 |
| `admin.dm_pin_terkunci` | PIN aplikasi Owner salah beberapa kali berturut-turut, jadi aplikasi terkunci sampai {waktu}. Bila bukan kamu yang mencoba, periksa laptopmu. | | SEC-011 |
| `admin.dm_pin_diatur_ulang` | PIN aplikasi Owner diatur ulang dari mesin server pada {waktu}. Semua sesi lama berakhir. | | SEC-011 |
| `admin.layanan_mati` | Layanan admin tidak menjawab. Pastikan server berjalan, lalu coba lagi. | Coba lagi | CR-016 |
| `admin.kasus_menunggu_maintenance` | Maintenance masih aktif. Kasus ini bisa dibaca, dan keputusannya baru bisa diambil setelah maintenance berakhir. | Buka halaman Fitur | FR-150 |
| `admin.data_berubah` | Data sasaran berubah sejak langkah pertama. Tidak ada perubahan yang diterapkan. | Periksa ulang | FR-006 |
| `admin.alasan_wajib` | Tulis alasan sebelum melanjutkan. | | FR-006 |
| `admin.tidak_berwenang` | Akunmu tidak memiliki izin untuk tindakan ini. Percobaan ini dicatat. | | FR-006, FR-148 |
| `admin.langkah_satu_belum` | Konfirmasi pertama belum ada atau sudah tidak berlaku. Mulai lagi dari pemeriksaan. | Periksa ulang | FR-006 |
| `admin.pelaku_berbeda` | Konfirmasi kedua harus dilakukan akun yang sama, untuk tindakan yang sama. | Periksa ulang | FR-006 |
| `admin.persetujuan_kurang` | Koreksi ini belum punya persetujuan Owner yang cocok. Yang berbeda: {beda}. | Buka persetujuan | FR-006, FR-146, SEC-004 |
| `admin.bukti_kurang` | Bukti kasus ini belum cukup untuk {tindakan}. Yang kurang: {syarat}. | Buka kasus | FR-115, FR-116, FR-158 |
| `admin.sudah_pulih` | Selisih ini sudah pulih. Tidak ada koreksi yang diperlukan. | Lihat riwayat | FR-123 |
| `admin.sumber_tidak_cukup` | {sumber} tinggal {ada}, sedangkan koreksi memerlukan {perlu}. Tidak ada yang ditarik sebagian. | Ubah koreksi | FR-120, FR-146 |
| `admin.quest_syarat` | Permintaan belum bisa dipasang. Yang belum memenuhi: {syarat}. Anggaran belum terpakai. | Ubah permintaan | FR-085, FR-086, FR-155 |
| `admin.quest_terpasang` | Permintaan yang sudah terpasang tidak bisa diubah. Batalkan, lalu pasang yang baru. | Lihat permintaan | FR-087 |
| `admin.blokir_belum_sah` | Blokir permanen hanya tersedia untuk pelanggaran terbukti keempat dan seterusnya, pelanggaran paling parah yang terbukti, atau akun pemasok yang terbukti. | Buka kasus | FR-116, FR-117 |
| `admin.dugaan_kosong` | Tidak ada dugaan akun ganda. Pemeriksaan terakhir {waktu}. | | FR-161 |
| `admin.dugaan_belum_diperiksa` | Pemeriksaan akun hari ini belum selesai. Daftar di bawah berasal dari {waktu}. | | FR-161 |
| `admin.dugaan_kembali` | Kasus ini pernah ditutup {waktu} dengan alasan: {alasan}. Muncul lagi karena {sebab}. | | FR-161 |
| `admin.dugaan_pilih_pemasok` | Centang sedikitnya satu akun yang terbukti memasok. | | FR-161 |
| `admin.dugaan_akibat` | {pemasok} diblokir permanen. Penawaran dan permintaannya ditarik. {akun_utama} {akibat_utama}. Akun yang tidak dicentang tidak terkena sanksi. {pembekuan} | Lanjut ke konfirmasi / Kembali | FR-116, FR-117, FR-161 |
| `admin.dugaan_bukti_berubah` | Bukti kasus ini diperbarui setelah kamu membukanya. Tidak ada perubahan yang diterapkan. Baca bukti terbaru, lalu putuskan lagi. | | FR-161 |
| `admin.dugaan_tutup` | Kasus ditutup. Kasus muncul lagi hanya bila golongannya naik atau ada pemasok baru. | | FR-161 |
| `admin.quest_acuan` | Harga acuan {uang} per unit, dari {n} penjualan terakhir oleh {penjual} penjual dan {pembeli} pembeli berbeda. | | FR-085 |
| `admin.quest_acuan_sistem` | Baru {n} dari {perlu} penjualan. Hadiah paling sedikit mengikuti {jenis_acuan}, {uang} per unit. | | FR-085 |
| `admin.quest_batal` | Batalkan {permintaan}? {n} pemain yang sudah memenuhi tetap menyimpan hadiahnya. Pemain lain tidak bisa memenuhinya lagi. Anggaran {uang} tetap terpakai pekan ini. | Batalkan permintaan / Kembali | FR-087, OQ-152 |
| `admin.quest_dibatalkan` | {permintaan} dibatalkan. | Lihat catatan log | FR-087 |
| `admin.belum_ada_data` | belum ada data | | FR-143 |

`{status_banding}` berisi "Banding pertamamu masih ditinjau." atau "Banding pertamamu sudah diputuskan." `{pembekuan}` menyebut pembekuan selama pemeriksaan yang dicabut atau tetap berlaku bagi tiap akun, dan kosong bila tidak ada. `{jenis_acuan}` berisi "harga sistem Toko" untuk barang Toko atau "harga acuan barang buatan pemain" untuk barang lain (GAME-554).

## 11. Pertanyaan terbuka

`profesi.sudah_aktif` memakai pegangan OQ-146, yang dicatat di [OS-UX-001 bagian 14](OS-UX-001_Discord-UX-Specification.md#14-keputusan-dan-pertanyaan-terbuka). Bila Product Owner memutuskan lain, hanya kunci itu yang berubah.
