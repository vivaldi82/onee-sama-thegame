| Field | Nilai |
|---|---|
| Document ID | OS-MVP-001 |
| Title | MVP Scope Baseline |
| Version | 1.8 |
| Status | Amended (disetujui PO lewat CR) |
| Owner | Vivaldi (Product Owner) |
| Created | 2026-12-31 |
| Last Updated | 2027-01-01 |
| Approved By | Vivaldi (Product Owner), CR-014, CR-015, CR-016, CR-017, CR-020, CR-021, CR-022, CR-023, CR-024 dan CR-025 |
| Approval Date | 2027-01-01 |
| Related ADR | Tidak ada |
| Related CR | CR-005 sampai CR-017, CR-020, CR-021, CR-022, CR-023, CR-024, CR-025 |
| Supersedes | Tidak ada |
| Scope freeze | 2026-12-31 |

# Lingkup rilis pertama

## Ringkasan untuk Product Owner

**Kelima profesi bisa mencapai pekerjaan lanjutan tingkat 1 dengan saling membeli hasil produksi.** Setiap profesi memerlukan dua pemasok. Jika satu cabang hilang, satu konsumen kehilangan masukan wajib. Karena itu kesepuluh cabang dipertahankan, dan kedalaman permainan dibatasi pada satu ujian per profesi.

**Pilihan PO pada 31 Desember.** Pemain mulai di Discord, berdagang lewat pasar dan papan permintaan, lulus ujian 25, lalu melanjutkan profesi sampai level 50. Kelebihan EXP tetap tersimpan. Builder menjual kit untuk kelima profesi tanpa lapak dagang. Situs pemain dan aplikasi Owner tetap masuk. Selama uji, hanya pemilik server yang disetujui PO boleh mengundang bot.

**Pelengkap yang disetujui PO (15:50).** Cerita kerja, hadiah tujuh hari, quest harian, pencapaian dan gelar ujian, praktik, produksi massal terbatas, peningkatan bengkel dan perawatan masuk. Temuan beserta potret, galeri, penggabungan mutu, jual beli langsung, hadiah ulang tahun, event, musim, latihan dan pameran menyusul. Temuan disesuaikan nanti menurut reaksi pemain, dan pemain santai yang bermain sendirian tidak boleh merasa tertinggal. Titipan harian dan Toko Onee-sama ditambahkan pada 2027-01-01 lewat [CR-021](../15-change-requests/CR-021-titipan-harian-dan-upah-menyesuaikan.md). Daftar dugaan akun ganda ditambahkan pada hari yang sama lewat [CR-022](../15-change-requests/CR-022-deteksi-dan-sanksi-akun-ganda.md). Dari 161 FR, rilis pertama memakai 36 secara utuh dan 67 sebagian. Sebanyak 56 menyusul dan 2 menunggu kondisi lain.

**Status pembekuan.** Perubahan aturan yang diperlukan sudah disahkan lewat CR-011, [CR-012](../15-change-requests/CR-012-penyesuaian-rilis-pertama.md) dan CR-013. Tidak ada pertanyaan pemblokir Gate 3 yang tersisa. Dampak umur alat tanpa perbaikan pada ekonomi belum disimulasikan dan diuji di Phase 7. PO membekukan lingkup pada 2026-12-31 lewat Gate 3 ([Gate Log](../00-project/OS-GATE-001_Gate-Log.md)). Tidak ada fitur kandidat yang tersisa. Bonus di server PO ditunda (OQ-012).

**Ukuran keberhasilan saat ini** tetap nol bug terbuka pada akhir uji empat minggu, termasuk salah ketik. Usulan menilai sesudah uji ulang memerlukan perubahan Charter.

## 1. Kriteria seleksi sebelum klasifikasi

1. Untuk permainan, pertahankan tindakan yang menguji pilar OS-LOOP-001 dan menutup putaran terkecil dari pekerjaan mandiri sampai masukan untuk pekerjaan berikutnya. Bantuan yang bisa dibalas perlu pasar dan mitra. Setiap profesi harus dibutuhkan oleh profesi lain. Pekerjaan berlanjut antarsesi bila hasil dan kemajuan tersimpan. Gengsi yang tetap memberi ruang bagi bantuan dapat diuji lewat hasil karya tanpa kompetisi musiman.
2. Pertahankan kewajiban yang sudah disahkan, perlindungan nilai dan data, serta sarana PO menangani gangguan. Berlakukan pengamanan yang sama di seluruh jalur yang dibuka. Catat tambahan pilihan PO secara terpisah bila melampaui acuan.
3. Uji keterjangkauan selama empat minggu. Pisahkan cabang yang memerlukan barang, tingkat atau penerima yang belum ada. Jangan mengganti pemasok dengan bot atau menurunkan syarat diam-diam.
4. Bila manfaatnya sama, pilih jalur yang lebih sedikit menambah pekerjaan dan pengujian. Charter membatasi satu pengembang dengan bantuan AI, sekitar 16–18 jam pada minggu biasa dan 6–8 jam pada minggu tersibuk. Prioritas SRS memberi masukan, tanpa menentukan rilis.

### Acuan dan keputusan

[Charter 1.3](../00-project/OS-CHT-001_Project-Charter.md), [Core Loop](OS-LOOP-001_Core-Loop-Document.md) dan [graf 1.5](OS-LOOP-002_Job-Ecosystem-Map.md), [GDD 1.16](../02-gdd/OS-GDD-001_Game-Design-Document.md), [SRS 1.13](../03-requirements/OS-SRS-001_Software-Requirements-Specification.md), [RTM 1.12](../03-requirements/OS-RTM-001_Requirement-Traceability-Matrix.md) dan [register OQ](../00-project/OS-OQ-001_Open-Questions-Register.md) tetap berlaku. G2 mengizinkan Phase 4 dengan kondisi OQ-003 dan OQ-022. [Catatan 31 Desember](phase4-exploration-notes.md) menggantikan daftar 23 Desember bila berbeda sebagai arahan penyusunan draf.

| Keputusan | Isi yang masih berlaku |
|---|---|
| OQ-005 | Fungsi admin masuk MVP dengan batas OQ-007, di aplikasi Owner (CR-016). |
| OQ-006 | Gambling masuk Post-MVP. Angka boleh belum final di G5 lewat GO WITH CONDITIONS. Sebelum desain rinci atau implementasi di fase mana pun, tutup OQ-003, turunkan dan uji angka sampai final, catat di Gate Log dan ikuti CR menurut klarifikasi Playbook §15. Bab 13 tetap draf. |
| OQ-007 | MVP mencakup dashboard dan kesehatan ekonomi, konfigurasi, koreksi saldo dan persediaan, peran dan kewenangan staf, log staf dan Owner, statistik pemain, maintenance, pencarian dan profil pemain, ledger per pemain hanya baca, pembekuan dan penangguhan. Perubahan nilai atau hak perlu alasan dan dua konfirmasi. Koreksi melalui entri kompensasi, angka ekonomi hanya melalui CR, peran mengikuti Permission Matrix dan sesi admin wajib aman. Status teknis bot dan penanganan permintaan data pemain ditunda sampai ada CR. [CR-012](../15-change-requests/CR-012-penyesuaian-rilis-pertama.md) mengubah rilis pertama: hanya peran Owner, dan penghentian per fitur, quest pemilik, keluhan dan sanksi serta persetujuan server masuk. |
| OQ-013, OQ-021 | Situs MVP memuat profil sendiri dan orang lain serta Toko. Fungsi Owner berada di aplikasi Windows terpisah ([CR-016](../15-change-requests/CR-016-aplikasi-owner-terpisah.md)). Pasar, papan permintaan barang, Toko, sebagian kosmetik dan klaim quest tersedia di situs dan Discord. Lelang dan pengumuman umum bot menyusul ([CR-012](../15-change-requests/CR-012-penyesuaian-rilis-pertama.md)). |
| OQ-016 | Sistem menilai profesi sepi secara otomatis untuk bonus pilihan pertama. |
| OQ-034, OQ-051, OQ-054 | Kesepuluh cabang masuk. Boss dan temuan menyusul. |

Pengecualian perubahan langsung `JEDA_EVENT` tercantum di GAME-823 dan FR-144. Pengecualian itu menyusul bersama peran pengelola event.

## 2. Klasifikasi rilis

Satu baris memakai judul dan ID SRS. **MVP** memakai seluruh perilaku pada kondisi yang tersedia. **MVP sebagian** memakai bagian yang disebut beserta blok lain yang tidak dikecualikan. **Post-MVP** menunda seluruh blok. **Future** menunggu kondisi yang belum dijadwalkan. B1 berarti butir pertama yang dimulai dengan GIVEN dalam ID itu, sesuai urutan SRS 1.4. B2,4 berarti blok kedua dan keempat. Jika didahului ID lain, nomor blok merujuk ID tersebut. Bila satu blok mencampur beberapa jalur, hanya contoh atau syarat yang dikecualikan yang ditunda. Penggantian perilaku mengikuti [Pengecualian rilis pertama](../02-gdd/OS-GDD-001_Game-Design-Document.md#pengecualian-rilis-pertama) di GDD.

Baca seluruh baris dengan batas yang sama. Semua profesi dan resep yang disebut hanya mencakup tahap terbuka. Uji bersyarat plafon dan kapasitas menunggu plafon atau kapasitas diberlakukan sesuai OQ-040/041. Rilis pertama memakai Owner sebagai satu-satunya pelaksana berwenang. Tetap uji izin terbatas, hilangnya kewenangan dalam sesi dan penolakan akses langsung. Tidak ada pembebasan pengamanan karena suatu contoh ditunda. Semua kriteria lintas fitur SRS §4, §6–8 tetap berlaku untuk aksi aktif. Label USULAN asal tidak berubah.

| Kelompok | MVP | MVP sebagian | Post-MVP | Future | Jumlah |
|---|---:|---:|---:|---:|---:|
| FR | 36 | 67 | 56 | 2 | 161 |
| NFR | 11 | 0 | 0 | 1 | 12 |
| SEC | 7 | 4 | 0 | 0 | 11 |

### Akun, uang, persediaan dan alat

| ID | Requirement | Klasifikasi | Alasan, dependensi dan batas blok |
|---|---|---|---|
| FR-001 | Profil lintas server | MVP | Akun yang sama membawa saldo dan progres ke server lain. Identitas Discord dan SEC-001. |
| FR-002 | Hitungan kerja | MVP | Praktik memerlukan hitungan dari `work` yang berhasil. FR-004 dan FR-075 menjaga sisa lintas pekan. |
| FR-003 | Perubahan penawaran praktik | MVP | Pembeli harus menyetujui ulang perubahan biaya praktik. Periksa penawaran FR-077 dan stok FR-075. |
| FR-004 | Permintaan praktik serentak | MVP | Satu unit hanya membiayai satu praktik. Satukan pembayaran FR-018, potongan FR-020, ikatan FR-026 dan biaya FR-058. |
| FR-005 | Riwayat ledger | MVP sebagian | Ledger hanya baca bagi Owner. Tunda skenario cabut peran B3. Tetap uji izin terkini. B5 tetap menolak pemain, tanpa contoh pengelola event. OQ-007 dan SEC-003. |
| FR-006 | Pengaman perubahan administratif | MVP sebagian | Alasan, dua konfirmasi dan persetujuan Owner tetap wajib. Tunda B5,9 tentang moderator. Uji pencabutan izin sebelum konfirmasi akhir lewat SEC-003. B2 tetap menolak pihak tanpa hak dan koreksi tanpa persetujuan. SEC-004. |
| FR-007 | Hadiah cerita `work` | MVP sebagian | Pertahankan cerita, ikatan dan penahanan bonus. B3–4 berlaku untuk lima profesi menurut CR-011, B5 tanpa kasus kapasitas. Tunda B10 dan bagian jasa, hadiah antarpemain, gabungan, boss, Mahakarya, galeri dan pameran B11–12. FR-047. |
| FR-008 | EXP dan keausan pada resep tambahan Builder | MVP sebagian | Produksi tunggal kit, peningkatan dan perawatan tanpa EXP. Keluarkan perabot dari semua blok, tunda B2,4–5 serta keausan barang terpasang B7–8. FR-034. |
| FR-009 | Akses pemain melalui situs dan Discord | MVP sebagian | Pasar, permintaan barang, tas, profil dan quest di kedua kanal. B2–5 tanpa jasa, quest mingguan, temuan, boss, pasangan, sketsa, galeri dan perabot. Kerja, praktik dan pemasangan bengkel tetap di Discord. OQ-021. |
| FR-010 | Profil publik dan ruang belajar | MVP sebagian | Bahasa, profil dan ruang belajar pribadi untuk praktik. B2 tanpa galeri, poin dan perabot. FR-026. |
| FR-011 | Pendaftaran dan pilihan profesi pertama | MVP | Pemain mulai tanpa modal. Pilihan pertama dan bonus otomatis mengikuti FR-016 dan FR-041. |
| FR-012 | Profesi aktif dan pemisahan progres | MVP sebagian | Pisahkan EXP dan profesi aktif. B2 untuk pencapaian ujian 25, B4 uji batas 50 per profesi, tanpa maksimum Legendary. FR-071 dan FR-108. |
| FR-013 | Hak setelah keluar dan masuk kembali | MVP | Keluar server tidak membatalkan pesanan atau memulihkan hadiah. FR-077, FR-082 dan FR-106. |
| FR-014 | Perlindungan pemain dan akses endgame | Post-MVP | Perlindungan pencurian, kompetisi dan akses Legendary belum punya sasaran. Isolasi aset tetap di FR-023. |
| FR-015 | Tanggal ulang tahun dan kelayakan hadiah | Post-MVP | Tanggal pribadi hanya diperlukan untuk hadiah FR-090 yang ditunda. |
| FR-016 | Pencairan uang pemula dan klaim berulang | MVP | Dua langkah memberi modal tanpa pembelian. Cegah pembayaran ganda termasuk FR-106. |
| FR-017 | Upah menurut energi dan lisensi | MVP sebagian | Upah menurut energi. B2 tanpa latihan, B3,5 hanya Beginner dan Intermediate karena ujian berikutnya ditunda. FR-070. |
| FR-018 | Pelunasan dan penyerahan barang | MVP sebagian | Pembayaran dan barang pasar harus berpindah bersama. Tunda B3,6 dan bagian jual beli langsung serta ulang tahun B4–5,7. FR-078. |
| FR-019 | Saldo yang diperebutkan dan batas penerimaan | MVP sebagian | Jaga saldo bebas dan cegah uang berputar menciptakan hak. B1 hanya pasar, tunda B5 tentang plafon dan cadangan rumah. FR-082. |
| FR-020 | Potongan tetap dan penyelesaian transaksi | MVP sebagian | Persentase yang sama setiap pekan. B5 tanpa jasa, B7 tanpa lelang dan jual langsung. FR-082 (CR-021). |
| FR-021 | Uang yang keluar dari ekonomi | MVP sebagian | Pertahankan Toko, pindah profesi, hadiah Owner dan kerusakan tanpa debit. Tunda B2–3,6 serta perbaikan B5,7. FR-040 dan FR-087. |
| FR-022 | Batas pengaruh tampilan profil | MVP sebagian | Kosmetik profil tanpa manfaat kerja. B2 hanya tampilan aktif, B3 hanya harga, tanpa poin galeri, perabot, rumah atau lawan. FR-109. |
| FR-023 | Kepemilikan dan perebutan unit | MVP sebagian | Lindungi stok dan perpindahan pasar. B2 tanpa perbaikan, B3 tanpa jual beli langsung, tunda B4. Uji perebutan stok lewat FR-077–078. |
| FR-024 | Pemecahan, penyatuan dan asal tumpukan | MVP sebagian | Asal dan ikatan harus bertahan saat tumpukan berubah. B5 tanpa riwayat perbaikan, B7–8 untuk hadiah yang tersedia. FR-007 dan FR-107. |
| FR-025 | Persediaan kosong dan ruang penerimaan | MVP sebagian | B1–2 menjamin awal dari stok kosong. B3–7 bersyarat kapasitas, belum berlaku menurut OQ-041. FR-057 tetap membatalkan bila biaya kurang. |
| FR-026 | Konfirmasi dan pengikatan permanen | MVP sebagian | Praktik mengikat alat dengan persetujuan. Tunda B1–2,4,9 tentang galeri. B3,5,7–8 hanya praktik, tanpa gabungan, musim, perbaikan atau pajangan. FR-004. |
| FR-027 | Pemeriksaan pembuat tiap masukan lanjutan | MVP sebagian | Cek setiap pembuat termasuk setelah dijual kembali. Tunda B4 untuk alat gabungan. FR-028. |
| FR-028 | Asal hasil dan kelayakan resep | MVP sebagian | Lacak asal dan mutu. B1 hanya sampai tingkat 1, B4 tanpa hadiah langka, tunda B5 untuk tingkat 2–3. FR-030 dan FR-051. |
| FR-029 | Pembuatan, penjualan dan aktivasi spesialti | Post-MVP | Produk khas perlu resep dan efek Bab 11. Diskon Builder memerlukan perbaikan mandiri. |
| FR-030 | Mutu dan urutan nomor seri | MVP sebagian | Pertahankan mutu dan seri alat. B1 tanpa Mahakarya dan penggabungan, B5 hanya produksi lanjutan dan hadiah alat Owner, B6 tanpa bonus boss. GAME-296. |
| FR-031 | Penggabungan barang bermutu | Post-MVP | Kenaikan mutu melalui gabungan menambah pewarisan kondisi. Alat ujian sudah dapat dibuat lewat FR-030. |
| FR-032 | Perdagangan dan ikatan hadiah | MVP sebagian | Jual barang sah melalui pasar, cegah penjualan ulang barang habis. B1 tanpa jalur langsung atau perabot. Tunda B3–6 untuk barang langka. Ikatan tetap di FR-007 dan FR-107. |
| FR-033 | Pemasangan dan efek barang langka | Post-MVP | Sumber barang terpasang memerlukan mingguan, musim atau boss. Perbaikannya juga ditunda. |
| FR-034 | Kegunaan barang tambahan Builder | MVP sebagian | Kit, bengkel dan paket perawatan punya pemakai. B1,5 tanpa perabot, spesialti, bahan langka dan jatah perbaikan, tunda B4 bersama rumah. FR-054–055. |
| FR-035 | Alat wajib dan tempat kerja permanen | MVP sebagian | Tempat kerja tetap saat alat diganti. B2 tanpa contoh rumah, tetap tolak peningkatan sebagai struktur. FR-036. |
| FR-036 | Keausan, pemakaian terakhir dan kerusakan total | MVP sebagian | Pertahankan aus per mutu dan pemakaian terakhir. B1,3,6–7 tanpa jatah maupun pemulihan. Uji unit keluar saat habis. B5 hanya massal yang terbuka. GAME-182 dan §3. |
| FR-037 | Perbaikan mandiri | Post-MVP | Pemulihan mandiri ditunda PO. Biaya dan kesempatan per siklus ikut ditunda. |
| FR-038 | Perbaikan oleh profesi dan perpindahan alat | Post-MVP | Perbaikan profesi dan permintaan jasanya ditunda PO. Pembuat tetap terlacak lewat FR-028. |
| FR-039 | Alat sukarela untuk latihan dan pameran | Post-MVP | Latihan dan detail pameran membutuhkan alat tingkat 3. FR-070 berhenti di tingkat 1. |

### Profesi, produksi, waktu dan kemajuan

| ID | Requirement | Klasifikasi | Alasan, dependensi dan batas blok |
|---|---|---|---|
| FR-040 | Perpindahan antarprofesi | MVP | Pemain dapat menanggapi kekurangan pasokan dengan pindah profesi. Jeda dan biaya mengikuti GAME-204, 226. |
| FR-041 | Penilaian profesi sepi dan pemakaian hak awal | MVP | Penyeimbang otomatis OQ-016 menilai profesi sebelum pilihan. FR-011 membatasi bonus awal. |
| FR-042 | Pergantian cabang saat pasokan terputus | MVP | Kedua cabang menjaga jalur produksi dasar ketika stok kosong. FR-051 dan OQ-034. |
| FR-043 | EXP pekerjaan dan bukti kemajuan | MVP sebagian | Bukti pekerjaan wajib. B2 tanpa hadiah mingguan dan B3 tanpa perdagangan langsung. Pembelian di pasar tetap gagal mengganti ujian FR-070. |
| FR-044 | Perbandingan pendapatan profesi | MVP sebagian | Bandingkan pendapatan per energi. B1 tanpa jasa perbaikan dan perabot. GAME-231 perlu penyesuaian. Selisih paling banyak 30% dari pendapatan rata-rata (OQ-082, CR-024). |
| FR-045 | Pemicu cerita dan latihan | MVP sebagian | Pertahankan cerita pekerjaan biasa. B2 hanya ujian, produk tambahan dan praktik. Tunda B3–4 untuk pasangan dan latihan. FR-007 dan FR-046. |
| FR-046 | Penyelesaian cerita pekerjaan graf | MVP | Bonus graf terpisah dari hasil kerja. Pilihan dan tenggat mengikuti GAME-232–235 serta FR-007. |
| FR-047 | Hasil tambang dan pemakaian oleh konsumen | MVP sebagian | Kedua tambang memasok dua konsumen. B4 mengikuti CR-011. Hasil langsung `work` tetap sama. |
| FR-048 | Pasokan dan perebutan ekstraktan | MVP sebagian | Lindungi stok ekstraktan dan struktur. Tunda B3 tentang riwayat perbaikan, tetap tolak penyangga sendiri menurut FR-027. |
| FR-049 | Penyelesaian resep dan mutu terendah | MVP | Resep sah selalu menghasilkan barang, mutu terendah tetap sah. FR-030 dan FR-051. |
| FR-050 | Riwayat gabungan dan bukti ujian | Post-MVP | Riwayat gabungan dan seri pengganti menunggu FR-031 dan Mahakarya. Ujian biasa memakai FR-070. |
| FR-051 | Pasangan pemasok dan konsumen sepuluh resep | MVP sebagian | Sepuluh jalur menjaga pemasok. B3 tanpa tambahan Alchemy, bandingkan tambahan bengkel dan cerita. FR-054 dan FR-046. |
| FR-052 | Pembukaan resep dan persaingan atas bahan | MVP | Periksa akses resep dan bahan sebelum produksi. B4 membuka pengecualian ujian 25 sesuai FR-070. |
| FR-053 | Pemisahan resep khusus dan ujian | MVP sebagian | Tunda B1 untuk spesialti dan perbaikan. B2–4 hanya tiga resep tambahan Builder, tanpa perabot atau bukti ujian. FR-008. |
| FR-054 | Penghitung bengkel pribadi | MVP sebagian | Hitung peningkatan per kelompok. B3 tanpa Alchemy, B4 sampai tingkat 1, B6 tanpa spesialti dan gabungan. FR-034. |
| FR-055 | Kesiapan perawatan per kelompok | MVP | Kesiapan perawatan menunggu resep tanpa bonus biasa. Periksa kebuntuan B6 di Phase 7 memakai FR-054. |
| FR-056 | Asal dan dampak unit tambahan | MVP sebagian | Tambahan mewarisi produksi asal. B2 tanpa bonus boss, B3 tanpa Alchemy. FR-030 dan FR-054. |
| FR-057 | Urutan bengkel pada produksi massal | MVP | Jalankan bengkel berurutan dan batalkan seluruh aksi bila syarat gagal. Bergantung pada FR-073 dan FR-055. |
| FR-058 | Jatah harian dan mingguan | MVP sebagian | Pertahankan energi kerja dan praktik. B1–4 tanpa perbaikan, jasa rumah, spesialti, perabot atau sketsa. FR-057 dan FR-060. |
| FR-059 | Pergantian periode global | MVP sebagian | Periode global mencegah isi ulang ganda. B5 tanpa hadiah mingguan, jatah energi mingguan tetap berlaku. FR-058. |
| FR-060 | Jeda bersama dan waktu pengulangan | MVP sebagian | Jeda bersama untuk kegiatan FR-058 dan ujian 25. B1–2 tanpa pasangan aksi tertunda, tunda B5 untuk boss. |
| FR-061 | Aksi bebas energi dan batas sesi | MVP sebagian | Aksi ringan tetap bebas energi. B1–2,5 tanpa perdagangan langsung, gabungan, perabot dan galeri. Tunda B3. Praktik tetap berbiaya menurut FR-004. |
| FR-062 | Persaingan atas sisa energi | MVP | Dua aksi tidak dapat menghabiskan energi terakhir yang sama. FR-058 dan FR-060. |
| FR-063 | Masa berlaku spesialti | Post-MVP | Durasi efek menunggu produk khas FR-029. |
| FR-064 | Jeda pendek antarproduksi | Post-MVP | Jeda pendek memerlukan efek Miner. Jeda biasa tetap di FR-060. |
| FR-065 | Tambahan dan pengembalian Alchemy | Post-MVP | Hasil tambahan dan pengembalian bahan memerlukan spesialti Alchemy. |
| FR-066 | Batas manfaat spesialti | Post-MVP | Perbandingan bonus memerlukan spesialti, sebagian juga perlu barang event dan perbaikan. |
| FR-067 | Tumpang tindih dengan debuff | Future | Belum ada sumber debuff. Uji bila sumber dan interaksi efek disahkan. |
| FR-068 | Penerima EXP menurut sumber | MVP sebagian | Pisahkan EXP akun dan profesi. B1 tanpa latihan, B3 harian saja, B4 ujian 25, tunda B5 dan sumber tertunda B6. FR-108. |
| FR-069 | Level akun dan kemajuan awal | MVP sebagian | Pertahankan level akun dan pembukaan lintas profesi. B2–3 tanpa maksimum profesi 100, tunda B7 pencocokan pencurian. FR-071. |
| FR-070 | Ujian lisensi dan tingkat produksi | MVP sebagian | Ujian 25 membuka Intermediate. B1,8 hanya gerbang itu, B6 tanpa gabungan, B9 tanpa Mahakarya. Tunda B2–5,7,10 dan seluruh bukti gerbang lain. Pembatasan GAME-685 mengikuti CR-012. |
| FR-071 | Penahanan EXP dan kelulusan serentak | MVP sebagian | Simpan kelebihan per profesi. B1 hanya 25 dan 50, B2–4 hanya kelulusan 25 hingga batas 50. Tunda B5–6 Legendary. FR-070. |
| FR-072 | Kurva waktu dan EXP per energi | MVP sebagian | Uji kurva waktu dan EXP per energi. B1–2 sampai 50 dan tingkat 1, tanpa sasaran 75 dan 100. B3 berlaku penuh (CR-024). GAME-442 dan GAME-462–463. |
| FR-073 | Hak dan biaya produksi massal | MVP sebagian | Intermediate dapat mengulang resep dasar dan lintas profesi. B1–2 hanya dua lisensi awal, tanpa massal lanjutan. B3–5 tetap menguji biaya dan penolakan. FR-057. |
| FR-074 | Efek per resep dan sasaran per aksi massal | MVP sebagian | Hitung sekali per aksi. Tunda B1–2 untuk efek. B7–8 berlaku penuh (CR-023, CR-025). B3–6 hanya target harian, permintaan Owner dan cerita, tanpa mingguan, musim atau pameran. FR-103 dan FR-087. |
| FR-075 | Kelayakan dan imbalan praktik | MVP sebagian | B1 hanya dasar, lintas dan lanjutan 1, tanpa tingkat 2–3. Praktik tetap memerlukan penawaran satuan dan hitungan FR-002. |
| FR-076 | Sketsa pribadi dan koleksi profil | Post-MVP | Sketsa dan galeri menambah tempat pajangan dan penarikan stok. Praktik sudah menguji permintaan sukarela. |

### Pasar dan hubungan antarpemain

| ID | Requirement | Klasifikasi | Alasan, dependensi dan batas blok |
|---|---|---|---|
| FR-077 | Paket dan batas penawaran global | MVP sebagian | Paket global dan batas penawaran tetap. B2 hanya sampai tingkat 1, tanpa tingkat 2–3. B6 label Toko berlaku penuh (CR-023). FR-028 dan FR-078. |
| FR-078 | Persetujuan dan akhir penjualan | MVP sebagian | Pembelian, penarikan, kedaluwarsa dan pembekuan melindungi stok. B5 tanpa penjualan langsung. FR-018 dan FR-115. |
| FR-079 | Jatah barang umum | MVP sebagian | Jatah Toko membantu memulai pasokan. B3 tanpa boss dan Mahakarya, tetap tolak barang bot untuk ujian serta permintaan Owner. GAME-538. |
| FR-080 | Penawaran lelang dan dana tertahan | Post-MVP | Penawaran dan penahanan dana lelang ditunda PO. Sumber barang FR-032 B3 juga ditunda. |
| FR-081 | Penutupan lelang | Post-MVP | Pelunasan dan penundaan saat beku mengikuti lelang FR-080. |
| FR-082 | Pemasangan dan pengembalian bayaran | MVP sebagian | Sisihkan dana hanya untuk permintaan barang sampai tingkat 1 (B1). B4 perlu kasus penarikan barang dan kedaluwarsa seperti FR-020 B8. Tunda jasa. Tunda B5. |
| FR-083 | Pemenuhan permintaan pemain | MVP sebagian | Pemasok pertama yang memenuhi seluruh syarat menerima bayaran. B4 tanpa jasa, tunda B5 yang memerlukan perbaikan atau rumah. FR-082. |
| FR-084 | Pemberitahuan transaksi | MVP | Penjual dan peminta perlu tahu hasil transaksi saat kembali. Ikuti pilihan pemberitahuan pada FR-078 dan FR-083. |
| FR-085 | Batas bawah hadiah uang Onee-sama | MVP sebagian | Jaga batas hadiah Owner saat pemasangan. B2 tanpa contoh lelang dan jual beli langsung. Praktik tetap masuk sampel. B7–8 berlaku penuh (CR-023). GAME-554. |
| FR-086 | Kewenangan dan anggaran permintaan Onee-sama | MVP sebagian | Anggaran Owner, larangan mengedit dan persetujuan mencegah hadiah tak terkendali. Tunda B3,5–7 dan sisi pengelola B4. FR-006 dan OQ-007. |
| FR-087 | Kuota dan akhir permintaan Onee-sama | MVP sebagian | Kuota dan tenggat membatasi hadiah. B1–2 hanya barang pemain dan kerja graf yang terbuka, B3 uji Owner tanpa staf tambahan. B6–8 pertahankan hadiah sah dan tolak hadiah terlarang menurut §3. B9 menolak alat terpakai (CR-023). FR-086. |
| FR-088 | Persetujuan kedua pihak | Post-MVP | Persetujuan bilateral dan harga minimum GAME-580 menambah jalur kedua di luar pasar. |
| FR-089 | Batas harian dan asal barang | Post-MVP | Batas transfer harian dipakai perdagangan langsung dan hadiah ulang tahun. Asal barang tetap di FR-027. |
| FR-090 | Hadiah dari beberapa pemberi | Post-MVP | Hadiah beberapa pemberi menunggu tanggal ulang tahun dan batas pengirim FR-015 dan FR-089. |
| FR-091 | Persetujuan pernikahan lintas sesi | Post-MVP | PO menunda pernikahan. Persetujuan lintas sesi baru perlu saat pasangan tersedia. |
| FR-092 | Profil dan hak pasangan | Post-MVP | Profil dan hak bersama memerlukan pasangan FR-091. |
| FR-093 | Kontribusi harian dan tier pernikahan | Post-MVP | Kontribusi harian dan tier bergantung pada pernikahan. Perintah `work` tetap mandiri. |
| FR-094 | Perceraian dan pernikahan berikutnya | Post-MVP | Perceraian dan pengulangan ikatan mengikuti FR-091. |
| FR-095 | Rumah dasar dan pajangan permanen | Post-MVP | Rumah dan pajangan permanen ditunda PO. Perabot ikut ditunda. |
| FR-096 | Persetujuan biaya dan pekerjaan Builder | Post-MVP | Jasa Builder untuk rumah belum punya pemesan. Peningkatan bengkel terpisah di FR-034. |
| FR-097 | Dampak peningkatan rumah | Post-MVP | Manfaat peningkatan menunggu rumah FR-095. |
| FR-098 | Keikutsertaan dan saldo bebas | Post-MVP | Cadangan dan persetujuan pencurian menunggu rumah. Dana permintaan tetap di FR-082. |
| FR-099 | Kelayakan kedua peserta | Post-MVP | Pencocokan lawan butuh peserta pencurian dan tingkat rumah. |
| FR-100 | Pembagian cadangan dan jatah penyerang | Post-MVP | Pembagian cadangan memerlukan FR-098 dan serangan sah. |
| FR-101 | Perlindungan sasaran dan penarikan serentak | Post-MVP | Perlindungan sasaran dan perebutan penarikan baru berlaku saat pencurian tersedia. |

### Quest, koleksi, moderasi dan kegiatan lanjutan

| ID | Requirement | Klasifikasi | Alasan, dependensi dan batas blok |
|---|---|---|---|
| FR-102 | Langkah dan ujian lintas periode | MVP | Langkah awal dan ujian yang terbuka tetap tersedia lintas periode. FR-016 dan FR-070. |
| FR-103 | Pekerjaan untuk target berkala | MVP sebagian | Hitung pekerjaan graf harian. B1,3,5–7 tanpa hitungan mingguan. Tunda B4 untuk syarat mitra mingguan. FR-027 tetap berlaku. |
| FR-104 | Pencairan hak harian dan mingguan | MVP sebagian | B1,3 untuk klaim EXP harian termasuk hak lama, tanpa mingguan atau Legendary. Tunda B2,4–5 beserta barang langka. FR-068. |
| FR-105 | Ruang untuk hadiah quest | Future | B1 bergantung pada plafon saldo, B2 pada kapasitas dan quest mingguan. OQ-040/041 belum memberlakukan batas. |
| FR-106 | Urutan hadiah tujuh hari | MVP | Modal tujuh hari tetap dapat dikejar setelah absen, sekali per akun. FR-016 dan FR-107. |
| FR-107 | Isi hadiah pertama menurut profesi | MVP | Alat awal atau bahan Builder membantu produksi awal. Alat terikat dan tidak meluluskan ujian. FR-036 dan FR-070. |
| FR-108 | Pencapaian per ujian dan profesi | MVP sebagian | Beri pencapaian dan EXP akun per profesi untuk ujian 25. B2 tanpa tingkat berikutnya, tunda B3. B4–5 tanpa musim, seri dan Mahakarya. FR-012. |
| FR-109 | Gelar pilihan pada profil | MVP | Gelar ujian dan permintaan Owner dapat dipilih tanpa kompetisi. FR-108 dan FR-087, level akun tetap terpisah. |
| FR-110 | Jendela pekerjaan musiman | Post-MVP | Jendela musim ditunda PO. Hitungan harian terpisah di FR-103. |
| FR-111 | Paket penyelesaian musim | Post-MVP | Paket event memerlukan musim dan memberi bahan Mahakarya yang belum terpakai. |
| FR-112 | Penyerahan paket tertunda | Post-MVP | Penahanan hak paket menunggu FR-111. Penahanan cerita tetap di FR-007. |
| FR-113 | Kesempatan pameran per pekerjaan | Post-MVP | Kesempatan pameran mengikuti musim. Sketsa pribadi tidak membuka kesempatan ini. |
| FR-114 | Penyerahan bahan dan penutupan pameran | Post-MVP | Penyerahan memerlukan bahan tingkat 3 dan musim. Alat sukarela juga tingkat 3. |
| FR-115 | Pemeriksaan dugaan dan pembekuan sementara | MVP sebagian | Periksa bukti dan bekukan lintas server. B1–2 tanpa pemantauan voice, temuan atau batas transfer. Tunda B4–5 untuk jalur langsung dan lelang. Urutan pasar di FR-078. |
| FR-116 | Urutan sanksi dan eskalasi | MVP sebagian | Sanksi terbukti dan eskalasi tetap. B3,5 perlu penilaian langsung Owner tanpa penerusan staf. B6 tanpa moderator, dugaan saja tetap tidak cukup. B7 berlaku penuh (CR-022). FR-152. |
| FR-117 | Dampak blokir permanen pada pasar | MVP sebagian | Tarik penawaran dan permintaan terbuka, termasuk milik akun pemasok yang terbukti (CR-022), pertahankan transaksi lunas. Tunda B2–3,5–6 tentang lelang. GAME-821. |
| FR-118 | Keluhan kehilangan dan banding | MVP sebagian | Keluhan dan banding langsung ke Owner lewat B2,5–7, termasuk satu banding atas blokir permanen (CR-022). Tunda B1,3–4 tentang moderator. GAME-818 dan GAME-822. |
| FR-119 | Batas kewenangan staf | MVP sebagian | Untuk Owner, B1,4–5 menjaga izin dan larangan mengubah log atau menambah nilai langsung. Tunda B2–3 untuk moderator dan pengelola. SEC-003. |
| FR-120 | Pemulihan saat aset berpindah atau akun dibekukan | MVP | Koreksi hanya sebesar selisih terbukti, termasuk saat akun beku. Pulihkan identitas barang melalui FR-006 dan FR-146. |
| FR-121 | Perubahan jeda permintaan pengelola event | Post-MVP | Pengecualian jeda hanya berguna bagi permintaan pengelola event. Tunda dengan FR-086 B3,5–7. |
| FR-122 | Ikatan hadiah dalam penggabungan | Post-MVP | Pengujian penggabungan terikat menunggu FR-031. Larangan perpindahan hadiah tetap berlaku. |
| FR-123 | Koreksi atas klaim dan transfer melingkar | MVP sebagian | Koreksi tidak mengulang hak. B1 tanpa temuan, tunda B3 tentang pencurian. Hitung selisih bersih dari riwayat FR-120. |
| FR-124 | Pembekuan kegiatan dan hak lintas server | Post-MVP | Kedua blok khusus latihan, pameran, sketsa atau galeri. Pembekuan praktik dan bengkel tetap wajib menurut GAME-849. |
| FR-125 | Penghitungan keramaian per server | Post-MVP | Pengukuran chat dan voice hanya diperlukan untuk temuan. Larangan menyimpan isi tetap di SEC-005. |
| FR-126 | Perbandingan dengan riwayat setempat | Post-MVP | Riwayat keramaian setempat baru diperlukan bersama FR-125. |
| FR-127 | Kemunculan dan kedaluwarsa temuan | Post-MVP | Kemunculan dan jatah server mengikuti keputusan temuan OQ-054. |
| FR-128 | Perebutan dan batas pengambilan | Post-MVP | Perebutan dan kuota pemain menunggu kemunculan FR-127. |
| FR-129 | Barang temuan dan potret | Post-MVP | Bahan temuan menambah pasokan dasar dan potret perlu pajangan. Tunda keduanya bersama FR-127. |
| FR-130 | Keikutsertaan solo dan party | Post-MVP | Solo dan party perlu Advance sesudah ujian 50 yang ditunda. |
| FR-131 | Pasokan peserta dan pembuat asal | Post-MVP | Bekal peserta dan pemeriksaan asal khusus boss menunggu FR-130. |
| FR-132 | Biaya pertarungan dan kelayakan terakhir | Post-MVP | Biaya laga dan pemakaian terakhir saat bertarung menunggu boss. |
| FR-133 | Peluang menang dan kekalahan beruntun | Post-MVP | Peluang dan rentetan kalah hanya diuji dalam pertarungan. |
| FR-134 | Hadiah dan batas kemajuan dari boss | Post-MVP | Hadiah boss menunggu laga dan jalur barang langka. |
| FR-135 | Perebutan biaya dan pengulangan pertarungan | Post-MVP | Persaingan atas biaya laga memerlukan FR-132. Pengaman umum tetap berlaku. |
| FR-136 | Perbandingan kesulitan dan hadiah boss | Post-MVP | Perbandingan party dan solo baru relevan saat keduanya terbuka. |
| FR-137 | Jenis Mahakarya dan jalur cabang | Post-MVP | Jalur Mahakarya memerlukan Legendary dan ujian 100. |
| FR-138 | Asal pasokan Mahakarya | Post-MVP | Asal pasokan karya baru dinilai ketika FR-137 terbuka. |
| FR-139 | Jalur quest tanpa kompetisi | Post-MVP | Jalur bahan langka mandiri membutuhkan quest mingguan dan Mahakarya. |
| FR-140 | Pembuatan, pengakuan dan penggunaan terakhir bahan | Post-MVP | Pengakuan dan pemakaian terakhir bahan menunggu FR-137 dan FR-138. |
| FR-141 | Profil dan batas pemakaian Mahakarya | Post-MVP | Tampilan dan batas penggunaan perlu karya yang sudah diakui. |
| FR-142 | Seri pengganti Mahakarya | Post-MVP | Seri pengganti memerlukan karya dan penggabungan yang ditunda. |

### Aplikasi Owner

| ID | Requirement | Klasifikasi | Alasan, dependensi dan batas blok |
|---|---|---|---|
| FR-143 | Dashboard dan kesehatan ekonomi | MVP sebagian | Panel Owner memantau ekonomi. B10 tanpa lelang dan jual beli langsung. Harga hanya dari pembelian penawaran. Termasuk perputaran antarpemain, barang buatan yang laku dan uang di 10% pemain teratas (CR-020), tanpa jual langsung. OQ-122/123. |
| FR-144 | Konfigurasi yang diizinkan | MVP sebagian | Tampilkan pengaturan dan tolak perubahan angka. Tunda B2–3 dan contoh batas event B4 tanpa pengelola, tetap uji akses ilegal. OQ-110 dan FR-121. |
| FR-145 | Koreksi saldo pemain | MVP | Koreksi uang hanya lewat kompensasi yang disetujui. FR-005, FR-006 dan FR-120. |
| FR-146 | Koreksi persediaan pemain | MVP | Koreksi unit dan jumlah harus cocok dengan bukti. FR-006 dan FR-120. |
| FR-147 | Peran dan kewenangan staf | MVP sebagian | Peran Owner saja. Tunda B1–2 pemberian dan pencabutan peran staf. B3 perlu uji pengganti yang menolak pemberian hak oleh akun tanpa izin. Menurut CR-012. |
| FR-148 | Log aktivitas staf dan pemilik | MVP sebagian | Tampilkan hasil nyata setiap percobaan. B1 hanya Owner tanpa staf tambahan. B3 uji izin yang sudah tidak berlaku tanpa menu peran. SEC-005. |
| FR-149 | Statistik pemain | MVP | Statistik sepanjang waktu termasuk perintah ditolak membantu peninjauan. SEC-005 dan SEC-009. |
| FR-150 | Mode maintenance | MVP sebagian | Maintenance global tetap. B5 hanya permintaan pemain dan Owner, tanpa lelang, party dan temuan. B6 hanya cerita dan penawaran, tanpa spesialti atau musim. B7 sesuai OQ-125. B8–14 tentang layanan terputus serta keluhan dan banding saat maintenance mengikuti CR-017, dengan batas B5–6 yang sama. |
| FR-151 | Pencarian dan profil pemain | MVP | Pencarian dan rincian akun sesuai izin diperlukan untuk penyelidikan. Pisahkan dari profil publik FR-010. |
| FR-152 | Pembekuan dan penangguhan melalui panel | MVP | Owner membatasi akun yang tepat tanpa menimpa pembatasan lain. FR-006 dan FR-115–116. |
| FR-153 | Mematikan dan menyalakan satu fitur | MVP | Owner menangani gangguan tanpa menghentikan seluruh permainan. FR-006 dan FR-150. Daftar tombol menunggu OQ-126. |
| FR-154 | Persetujuan server selama masa uji | MVP | Bot tetap di kelompok penguji. FR-006. |
| FR-155 | Quest Onee-sama melalui panel | MVP | Owner memasang permintaan tanpa akses langsung ke data. FR-085–087 menurut batas barisnya. |
| FR-156 | Kunci barang oleh pemain | MVP | Mencegah barang terjual atau terpakai tanpa sengaja. FR-023 dan FR-078. |
| FR-157 | Pencarian profil publik | MVP | Pemain menemukan mitra di situs. FR-010. |
| FR-158 | Keluhan dan sanksi melalui panel | MVP | Owner memutus kasus tanpa akses langsung ke data. FR-006 dan FR-116–118 menurut batas barisnya. Tanpa lelang pada FR-117. |
| FR-159 | Titipan harian Onee-sama | MVP | Hasil kerja pemain lain tetap terpakai setiap hari. FR-018 dan FR-078 (CR-021). |
| FR-160 | Toko Onee-sama | MVP | Uang keluar lewat belanja pilihan, tanpa menurunkan upah. Koleksi perlu gambar baru setiap bulan (CR-021). |
| FR-161 | Daftar dugaan akun ganda | MVP | Owner melihat bukti dan memutus. Tanpa sanksi otomatis, alamat IP atau data perangkat. FR-115–118 dan FR-158 (CR-022). |

### Mutu layanan

| ID | Requirement | Klasifikasi | Alasan, dependensi dan batas blok |
|---|---|---|---|
| NFR-001 | Performa, respons awal | MVP | Respons awal perlu terukur saat pemain bekerja serentak. Ikuti beban OQ-124. |
| NFR-002 | Performa, hasil akhir | MVP | Hasil akhir termasuk yang terlambat menentukan waktu tunggu nyata. Gunakan sampel NFR-001. |
| NFR-003 | Skalabilitas | MVP | Pastikan kedua sasaran respons tercapai pada beban yang sama. NFR-001–002. |
| NFR-004 | Keandalan | MVP | Ulangi setelah layanan berhenti mendadak tanpa kehilangan atau menggandakan nilai. SEC-007. |
| NFR-005 | Observability | MVP | Gangguan bot dan situs harus terdeteksi meski halaman status teknis ditunda. |
| NFR-006 | Maintainability | MVP | Telusuri dan jalankan uji seluruh FR Must pada versi yang diuji, termasuk bagian aktif. SRS §5 dan RTM. |
| NFR-007 | Ketersediaan | Future | Berlaku setelah pindah ke AWS. Selama operasi lokal tidak ada sasaran ketersediaan bulanan. |
| NFR-008 | Ukuran dan keutuhan log (OQ-077) | MVP | Pulihkan seluruh catatan dan periksa ukuran rata-rata. SRS §6.3, termasuk percobaan ditolak. |
| NFR-009 | Memori | MVP | Program ringan di laptop PO. CR-014 dan CR-016. |
| NFR-010 | Ukuran halaman | MVP | Halaman pemain ringan pada kunjungan pertama. CR-014. |
| NFR-011 | Waktu buka halaman | MVP | Situs terbuka lancar dari ponsel. CR-014. |
| NFR-012 | Ukuran aplikasi Owner | MVP | Permintaan PO di bawah 10 MB. CR-016. |

### Keamanan

| ID | Requirement | Klasifikasi | Alasan, dependensi dan batas blok |
|---|---|---|---|
| SEC-001 | Identitas pemain | MVP | Cocokkan identitas di kedua kanal agar akun lain tidak dapat bertindak. FR-001 dan FR-009. |
| SEC-002 | Sesi situs dan panel | MVP | Sesi harus sah sampai tindakan selesai, termasuk konfirmasi. FR-006. |
| SEC-003 | Izin per tindakan | MVP sebagian | Pertahankan pemeriksaan izin per tindakan dan sasaran, termasuk setelah pencabutan. B1–2 tanpa operasi pengelolaan staf FR-147 B1–2. Uji izin terbatas sebagai kondisi uji. |
| SEC-004 | Cakupan konfirmasi | MVP sebagian | Pertahankan kecocokan pelaku, perubahan dan sasaran. B2 tanpa contoh penggantian peran staf. FR-006. |
| SEC-005 | Riwayat aktivitas | MVP sebagian | Catat seluruh percobaan sejak login, termasuk baca dan gagal. B3 tanpa ajakan atau penolakan pemain yang hanya ada pada jalur tertunda. B4 tetap melarang isi chat dan suara. OQ-075. |
| SEC-006 | Keterlacakan nilai | MVP | Satu nomor bersama dan riwayat yang hanya bertambah melindungi kedua pihak. FR-005 dan FR-018. |
| SEC-007 | Kesatuan perubahan dan bukti | MVP | Nilai dan bukti harus berubah bersama atau seluruhnya batal. NFR-004. |
| SEC-008 | Persaingan lintas kanal | MVP sebagian | Cegah pembelanjaan ganda lintas kanal dan periksa pembekuan. Tunda B3 khusus lelang. FR-078. |
| SEC-009 | Batas permintaan | MVP | Satukan jatah pemain lintas kanal dan pisahkan hitungan admin. B10 memakai akun pembanding dalam uji isolasi tanpa membuka pengelolaan staf. OQ-116 dan OQ-121. |
| SEC-010 | Fungsi Owner tertutup dari internet | MVP | Layanan admin hanya dapat dicapai dari laptop atau jaringan pribadi. CR-016. |
| SEC-011 | PIN aplikasi Owner | MVP | Lapisan kedua setelah login Discord. CR-016, angka dikunci di Phase 9. |

## 3. Ketergantungan yang menentukan laju permainan

### Alat yang mencapai nol

[Equipment](../02-gdd/05-equipment.md) membedakan habis dan rusak total. Selama masih ada jatah perbaikan, GAME-182 belum mengeluarkan alat. Bila hanya menutup perintah perbaikan, pemilik menyimpan alat yang tidak dapat dipakai lagi. Bila langsung membuangnya pada akhir daya tahan awal, pemain kehilangan seluruh pemakaian yang biasanya didapat dari pemulihan.

**Aturan rilis pertama (CR-012).** Untuk setiap kategori dan mutu, bandingkan jumlah pekerjaan yang bisa diselesaikan dari kondisi baru sampai rusak total dengan seluruh pemulihan sah, termasuk pemulihan mandiri yang hanya sebagian dan jatah yang kembali setelah perbaikan profesi. Uji setiap siklus sampai pemakaian terakhir dengan sisa positif. Sediakan daya tahan tanpa perbaikan yang menampung sekurangnya jumlah pemakaian itu. Jangan menaikkan keausan per pemakaian. Pertahankan urutan keawetan menurut mutu. Phase 7 perlu membuktikan kesetaraan ini, termasuk pada alat awal, sebelum menetapkan angka.

- Selama sisa positif, pemakaian terakhir tetap menghasilkan barang sekali. Bila dua pekerjaan berebut sisa itu, hanya satu yang berhasil. Tolak seluruh produksi massal bila ada pelaksanaan yang akan dimulai saat sisa sudah nol.
- Tepat saat habis, keluarkan unit permanen dari stok tersedia. Larang penjualan, pemakaian dan pemulihan. Pertahankan riwayat seri serta pembuat. Penjualan sebelum habis tidak menyegarkan kondisi. Alat praktik terikat tidak ikut aus.
- Pemilik membeli pengganti sejalur atau kembali membuat hasil dasar tanpa alat. Tambang dan bengkel tetap ada. Pengganti dasar hanya cukup untuk produksi lintas profesi. Untuk ujian atau lanjutan, periksa lagi asal, tahap dan mutu.
- Hapus jasa dan penguncian untuk perbaikan dari papan, beserta diskon, biaya mandiri dan kebutuhan bahan jasa. Uji ulang pendapatan Blacksmith dan Builder, penjualan bahan Miner, Jewelcraft dan Alchemy, serta uang yang kini tidak keluar untuk perbaikan. TASK-050 tidak membuktikan kesetaraan umur pakai.

### Batas profesi dan barang yang dapat beredar

| Pemeriksaan | Batas rilis pertama | Dampak bila diabaikan |
|---|---|---|
| Level dan lisensi | Beginner sampai lulus ujian 25. Intermediate tetap berlaku saat mencapai 50. Tahan semua kelebihan per profesi saat di gerbang. Saat lulus 25, lepaskan hanya sampai 50 dan simpan sisanya. Pertahankan saat pindah. Level akun terpisah (GAME-441, 450–451, 458). | Jika mencapai 50 langsung memberi Advance, boss dan tingkat 2 ikut terbuka. Jika 50 dianggap akhir permanen, EXP bisa hilang. |
| Bukti ujian | Hanya satu kerja tingkat 1 pada salah satu cabang profesi yang diuji. Jangan membuka atau menyimpan cicilan dua cabang ujian 50 meski barangnya sudah ada. Tunda bukti dua pembuat pada 75 dan set lima profesi pada 100 (GAME-685–687). | Pemain bisa melewati batas melalui resep ujian yang mendahului akses biasa. |
| Resep dan pasar | Jaga agar syarat level produksi lintas profesi bisa dicapai sebelum ujian, resep ujian tersedia di 25 dan resep biasa tingkat 1 dapat dipakai setelah lulus dan memenuhi level sampai 50. Periksa syarat ini untuk sepuluh jalur di Phase 7. Batasi pilihan resep, paket, permintaan, praktik, penghitung bengkel dan harga acuan pada tahap yang tersedia. | Tidak ada satu pun sumber sah untuk tingkat 2–3. Jangan menerima pesanan yang mustahil dibuat atau menganggap mutu tinggi sama dengan tingkat tinggi. |
| Latihan dan pameran | Tunda latihan GAME-239 beserta EXP dan aus sukarela. Tunda sketsa musim GAME-775 dan penyerahan GAME-776. Bahan tingkat 3 wajib untuk penyerahan, alat tingkat 3 opsional untuk detail. Latihan sendiri memerlukan alat tingkat 3 (GAME-184). | Menurunkan syarat ke tingkat 1 mengubah biaya, permintaan dan progres. |
| Barang Builder | Pakai kit, peningkatan pribadi dan paket perawatan. Tunda pembuatan, penjualan, permintaan dan pemasangan perabot bersama rumah GAME-659. Ketiga resep tersisa memakai hasil Pemotongan kristal dan Peracikan pengikat. Hasil dagang tanpa EXP ini tidak mengganti pasokan graf atau bukti ujian. | Perabot tanpa rumah tidak bisa dipakai. Peningkatan tidak dapat mengganti tungku atau penyangga. |
| Quest dan hadiah | Pertahankan pemula, harian, tujuh hari, kelulusan 25 dan pencapaian terkait. Saat target harian tercapai, ingat profesinya sampai klaim. Tunda target dan paket mingguan, musim dan boss berikut bahan Mahakarya, barang berefek dan gelarnya. | Tanpa sumber aktif, jangan menawarkan pemasangan barang langka, lelang atau hadiah yang menyebut pekerjaan yang ditunda. |

**Kit pilihan PO.** [CR-011](../15-change-requests/CR-011-perlengkapan-kerja-lima-profesi.md) disetujui PO pada 2026-12-31. Miner mendapat ekstraktan, Blacksmith logam, Jewelcraft kristal dan Alchemy hasil Pemurnian mineral. Builder memilih hasil Pemotongan kristal atau pengikat sebelum undian. Profesi saat `work` menentukan jenis bahan. Kit habis juga saat gagal. Hanya keberhasilan berisiko dengan kit memberi bahan. Bahan terikat hanya untuk produksi lintas profesi pemilik, tanpa resep tambahan Builder. Cerita graf tidak memakai kit.

### Pembayaran, permintaan dan hak yang tertahan

| Jalur | Cara menjaga putaran tanpa fitur tertunda |
|---|---|
| Pasar dan potongan | Penjual menyisihkan paket, peminta menyisihkan bayaran. Harga keduanya harus melampaui potongannya. Persentasenya sama setiap pekan dan tampil sebelum persetujuan. Potong sekali saat selesai dan pertahankan saat diulang. Penarikan atau kedaluwarsa mengembalikan stok atau dana utuh (GAME-063–064, 522–524, 549–550). |
| Praktik | Sesudah quest pemula, pembeli memilih satu unit graf profesi lain dari pemain lain di Discord. Periksa asal, kelayakan, stok global sejenis termasuk unit terpilih, harga dan biaya hitungan saat konfirmasi serta penyelesaian. Bila berubah, batalkan tanpa biaya. Satu transaksi meliputi uang, potongan, unit, hitungan kerja, energi, jeda dan EXP akun. Bahan habis, alat utuh terikat permanen di ruang belajar. Pembelian biasa tidak memberi EXP. Tidak perlu latihan, galeri atau kegagalan produksi (GAME-468–471, 474). |
| Bengkel | Peningkatan pribadi dan perawatan tetap tersedia lintas profesi tanpa rumah. Pisahkan hitungan per jenis, cabang, tahap dan tingkat. Hanya hasil biasa resep graf masuk hitungan. Pada bengkel maksimal, perawatan yang siap menunggu resep kelompok itu tanpa tambahan biasa. Bila setiap resep selalu memberi tambahan, paket tidak pernah terpakai. Uji T3 pada tiap kelompok di Phase 7 sebelum menetapkan parameter (GAME-345–349). |
| Pekerjaan massal | Hanya Intermediate untuk resep dasar dan lintas. Jumlah pelaksanaan menentukan biaya, aus, EXP, undian mutu dan urutan bengkel. Satu aksi hanya memakai satu jeda dan satu kesempatan cerita serta menambah satu hitungan per target yang sesuai. Tolak seluruhnya bila tidak cukup. Jangan membuka produksi massal tingkat 1, ujian atau resep tambahan (GAME-344, 464–467). |
| Permintaan Owner | Tafsir quest pemilik mengikuti GAME-552–557, 559–560. Minta barang buatan pemain yang bisa dibuat atau pekerjaan graf terbuka. Larang pemenuhan oleh Owner, barang Toko dan pemenuhan ganda. Periksa kuota, tenggat, pembatalan serta anggaran penuh saat pemasangan. Untuk barang, hitung batas bawah uang dari penjualan paket termasuk praktik sebelum potongan dan acuan pengganti saat sampel kurang. Tidak ada jatah pengelola. |
| Hadiah Owner | Pertahankan uang, barang setara dasar, alat bermutu tinggi, gelar dan kosmetik khusus yang dapat diterima di profil sederhana. Catat hadiah barang per jenis per pekan. Jangan tawarkan gelar musim, hadiah pasangan, perabot, kelulusan, EXP profesi, bahan langka atau barang berefek. Hadiah tanpa pembuat tidak bisa menjadi bukti ujian. Batas hadiah uang memakai nilai tengah (OQ-120, CR-023). |

**Pembekuan dan sanksi.** Terapkan lintas server dan kanal. Bila pembekuan berlaku lebih dahulu, hentikan perubahan nilai pemain untuk kedua pihak, termasuk penawaran lama, praktik, penggunaan kit dan bengkel. Bila pelunasan lebih dahulu, pertahankan hasil untuk pemeriksaan. Profil tetap terbaca. Keluhan dan banding memakai jalur tanpa moderator. Koreksi sah oleh Owner tetap mungkin tanpa membuka hak belanja. Jangan melepas pembatasan lain saat satu sanksi berakhir. Blokir permanen menarik penawaran dan permintaan terbuka. Tidak ada penawar lelang yang perlu diproses (GAME-804–808, 815, 818–822, 849).

**Waktu.** Pada tenggat cerita saat akun masih dibatasi, selesaikan aman tanpa kit dan tahan bonus sampai seluruh pembatasan itu berakhir, lalu serahkan sekali. Maintenance global berbeda. Selesaikan aksi berjalan, tolak aksi pemain baru dan pertahankan akses panel sesuai izin. Hentikan waktu permintaan pemain dan Owner, cerita serta penawaran. Lanjutkan dari sisa waktu semula. Jeda, sanksi serta pergantian hari dan pekan tetap berjalan (FR-150). Efek spesialti dan musim mengikuti OQ-125 saat tersedia kelak. Satu fitur yang dimatikan mengikuti FR-153.

## 4. Bukti satu putaran dari pasar kosong

**Asumsi uji graf.** Semua profesi aktif, tiap pembuat adalah pemain berbeda dari pemakai, ada cukup pekerjaan berulang untuk menyediakan setiap unit yang dibutuhkan, dan pemain mau memasang serta membeli paket yang terjangkau. Energi, jeda dan waktu mencari mutu yang sesuai dapat dipenuhi lintas sesi. Bukti ini menguji urutan yang mungkin. Daya beli, jumlah sesi dan peluang menemukan mitra masih perlu diukur.

1. Pemain mendaftar, memilih satu profesi secara gratis dan menerima pembayaran langkah pertama. Pekerjaan dasar pertama tanpa masukan menyelesaikan quest pemula, memberi sisa uang dan membuka produksi lintas profesi. Ulangi kedua cabang untuk membangun stok. `work` setelah memilih profesi dapat menambah uang dan EXP saat pasar sepi (GAME-055–058, 206, 681–683, 692).
2. Setiap pemasok menawarkan hasil dasar melalui FR-077. Pembeli melunasi lewat FR-018. Baca setiap baris berikut dari kiri ke kanan. Masukan pada satu baris dipakai untuk masing-masing resep keluar, dengan jumlah sesuai resep. Siapkan stok terpisah untuk bahan yang habis dan sisa pakai yang cukup untuk alat.

| Pelaksana | Dua masukan dari mitra | Hasil pertama dan pembelinya | Hasil kedua dan pembelinya | Aturan |
|---|---|---|---|---|
| Miner | Ekstraktan Alchemy dan penyangga Builder | Tambang logam ke Blacksmith | Tambang kristal ke Jewelcraft | GAME-322–323 |
| Blacksmith | Logam Miner dan tungku Builder | Tempa presisi ke Jewelcraft | Tempa industri ke Alchemy | GAME-324–325 |
| Jewelcraft | Kristal Miner dan Tempa presisi Blacksmith | Pemurnian mineral ke Alchemy | Pemotongan kristal ke Builder | GAME-326–327 |
| Alchemy | Tempa industri Blacksmith dan hasil Pemurnian mineral Jewelcraft | Peracikan pengikat ke Builder | Peracikan ekstraktan ke Miner | GAME-328–329 |
| Builder | Hasil Pemotongan kristal Jewelcraft dan pengikat Alchemy | Konstruksi tambang ke Miner | Konstruksi bengkel ke Blacksmith | GAME-330–331 |

3. Setelah membeli hasil dasar dari kedua pemasok, tiap profesi menjalankan resep lintas profesi untuk kedua cabang. Kelima profesi kini dapat menjual hasil lintas profesi. Blacksmith dan Builder dapat mencapai mutu minimum alat lanjutan pada tahap ini (GAME-296). Bila mutu kurang, ulangi produksi. Alat dasar bermutu cukup tetap gagal syarat tahap. Tidak ada yang perlu menunggu pemasok lulus ujian terlebih dahulu.
4. Kumpulkan EXP dari kerja dan quest sampai 25. Untuk ujian, setiap pelaksana memakai kedua masukan **lintas profesi** pada barisnya dari mitra. Contohnya Miner memakai ekstraktan dan penyangga untuk logam, Blacksmith memakai logam dan tungku untuk Tempa presisi, Jewelcraft memakai kristal dan Tempa presisi untuk Pemurnian mineral, Alchemy memakai Tempa industri dan hasil pemurnian untuk pengikat, Builder memakai hasil pemotongan dan pengikat untuk penyangga. Setiap pekerjaan tingkat 1 yang diujikan sah sebelum akses biasa. Tolak bila satu masukan wajib buatan sendiri, hasil dasar atau tanpa pembuat. Membeli barang jadi tidak meluluskan ujian.
5. Sesudah lulus, ulangi kedua cabang pada tingkat 1 sesuai level resep. Pasarkan hasil ke pembeli dalam tabel. Misalnya penyangga tingkat 1 Builder dan ekstraktan tingkat 1 Alchemy kembali memasok Miner. Logam yang ditambang memasok Blacksmith, alatnya memasok Jewelcraft dan Alchemy, lalu keduanya memasok Builder. GAME-208 dan 340 mengizinkan pasokan lintas atau lanjutan untuk tingkat 1. Konsumsi bahan dan penggantian alat mengulangi permintaan tanpa ujian 50, perbaikan, hadiah tambahan, kit atau pembelian dari bot.

Jika satu pemasok menghilang, pekerjaan dasar dan `work` masih tersedia. Toko hanya menjual bahan mentah, olahan dan barang habis pakai setara dasar dengan jatah harian (OQ-069). Toko, alat awal dan bahan kit tidak bisa mengganti pembuat mitra untuk ujian. Tanpa penawaran pemain, putaran tidak terbukti berjalan secara ekonomi.

### Dua alternatif dibandingkan dengan pilihan PO

| Komposisi | Yang diuji dan akibat | Beban relatif |
|---|---|---|
| Paling minimal, pembanding | Lima profesi, sepuluh cabang, quest pemula, kerja, pasar paket, satu ujian dan penggantian alat. Pertahankan situs dan pengawasan wajib sesuai acuan, penyeimbang serta perlindungan nilai. Tanpa papan permintaan, praktik dan pengayaan bengkel, pemasok masih dapat menjual lewat paket. Kebutuhan yang belum terpenuhi tidak terlihat dan permintaan sukarela berkurang. Perlu meninjau ulang arahan PO dan jalur penggunaan hitungan kerja. | Paling kecil untuk permainan. OQ-007 dan OQ-013 tetap mengikat bila tidak diubah. |
| Paling seimbang, dipilih PO | Tambahkan papan, pemberitahuan, praktik, cerita dengan kit, hadiah awal, harian, massal terbatas, bengkel dan gelar ujian. Gunakan situs dan panel pilihan PO. Pasokan dan minat belanja dapat diamati sebelum kegiatan musiman. Lebih banyak pengujian lintas kanal, biaya dan hak. | Lebih besar, terutama transaksi dan dukungan Owner. |
| Tambahan PO 31 Desember | Kunci barang, kendali per fitur dan persetujuan server masuk lewat CR-012 di atas komposisi seimbang. | Sedikit lebih besar daripada komposisi seimbang, terutama pengujian FR-153. |

## 5. OQ-034 dan uji pemangkasan cabang

Graf OS-LOOP-002 terdiri atas dua lintasan yang masing-masing kembali ke awal. Lintasan pertama ialah Miner → Blacksmith → Jewelcraft → Alchemy → Builder → Miner. Lintasan kedua ialah Miner → Jewelcraft → Builder → Blacksmith → Alchemy → Miner. Setiap profesi memerlukan **kedua** masukan pada barisnya.

| Pilihan | Hasil setelah stok lama habis |
|---|---|
| Sepuluh cabang | Setiap masukan punya pemasok dan setiap keluaran punya pembeli potensial. Satu pemain dapat mengerjakan kedua cabang profesi aktif (OQ-031/032). |
| Potong satu, misalnya Tempa industri | Alchemy kehilangan alat untuk kedua resep. Setelah pasokan lintas lama habis, Miner dan Builder kehilangan pasokan lanjutan Alchemy. Pekerjaan dasar tetap mungkin, sehingga dampak ke seluruh profesi tidak selalu seketika. Setiap cabang lain juga punya konsumen tunggal yang tidak menerima pengganti (GAME-124). |
| Satu cabang per profesi, misalnya lintasan pertama | Masing-masing kehilangan pemasok dari lintasan kedua. Bahkan susunan lain dengan lima cabang hanya menyediakan lima dari sepuluh hubungan wajib. Mengurangi masukan memerlukan perubahan graf dan pengujian ulang. |
| Hanya Miner dan Blacksmith seperti contoh Playbook §F | Miner kehilangan Alchemy dan Builder. Blacksmith kehilangan tungku Builder. Pertukaran logam saja tidak menutup putaran. |

PO mempertahankan kesepuluh cabang (OQ-034, 2026-12-31). Kurangi tingkat produksi sesuai arahan PO. Dua pemain per profesi per server (OQ-019) memberi pilihan mitra tambahan, tanpa menjamin seseorang menyediakan setiap cabang.

## 6. Fitur pelengkap

PO menyetujui seluruh baris berikut pada 2026-12-31 15:50, kecuali baris bonus server PO yang diputuskan pada 20:05. Keputusan lama tentang aturan tetap berlaku. Tanggal pembahasan fitur tidak otomatis menentukan tanggal rilisnya.

| Fitur | Keputusan | Alasan dan konsekuensi |
|---|---|---|
| Cerita kerja dan hadiah tujuh hari | Masuk | Pertahankan arah 23 Desember dan GAME-232–238, 699–704. Pemain perlu bekerja dan mengeklaim pada hari yang sama. Absen menunda urutan. Uji dampak pasokan awal dan akun ganda. |
| Quest harian | Masuk | Saat pasar kosong pemain tetap dapat maju lewat pekerjaan dasar. EXP tidak meluluskan ujian. Tanpa mingguan, quest harian dan titipan memberi sedikitnya 40% EXP profesi sampai level 25 (CR-024). |
| Pencapaian dan gelar | Masuk sebagian | Catat kelulusan 25 per profesi, EXP akun satu kali serta gelar ujian dan hadiah Owner. Profil sederhana cukup untuk menampilkan satu gelar pilihan. Tidak ada pengakuan Mahakarya atau musim. |
| Praktik | Masuk | Memberi pembeli alasan memakai stok mitra. Dalam [tinjauan TASK-050](../ai/tasks/TASK-050-simulasi-lapak-dan-perlengkapan.md#hasil), volume Builder bergantung pada minat praktik. Kenaikan volume tidak menjamin kenaikan omzet. Ukur minat setelah profesi mencapai batas. |
| Peningkatan bengkel dan paket perawatan | Masuk bersama | Menambah kegunaan hasil Builder tanpa rumah. Uji dampak pasokan tambahan dan risiko paket yang terus menunggu di §3. |
| Produksi massal | Masuk sebagian | Memungkinkan Intermediate mengisi stok tahap bawah. Uji apakah pemasok baru tetap laku dan setiap resep tetap membayar biaya penuh. |
| Penggabungan mutu | Menyusul | GAME-296 memungkinkan mutu ujian tanpa gabungan. Pemain mungkin harus mengulang produksi lebih sering. Penyatuan tumpukan biasa tetap tersedia. |
| Sketsa dan galeri | Menyusul | Profil lebih sederhana. Hilang satu alasan mengumpulkan barang mitra. Pisahkan dampaknya saat membandingkan minat praktik. |
| Temuan dan potret | Menyusul bersama (OQ-054), disesuaikan menurut reaksi pemain | Potret pernah dipilih pada 23 Desember. Arah terbaru menunda pajangan langka. GAME-907 sekarang memberi bahan setara dasar yang dapat dijual, GAME-919 memberi peluang potret terikat. Penundaan mengurangi kejutan sosial dan pasokan tambahan, sekaligus menunda penghitungan keramaian. |
| Event, musim dan pameran | Menyusul | Musim sudah ditunda. Paket event memberi bahan Mahakarya dan potensi barang berefek. Pameran belum dapat diselesaikan. Quest Owner tetap terpisah. |
| Ulang tahun dan jual beli langsung | Menyusul | Penawaran serta permintaan cukup untuk pengadaan. Pemain belum dapat memilih mitra transaksi privat atau memberi hadiah ulang tahun. Tunda data tanggal lahir, batas transfer dan uji margin jalur langsung bersama. |
| Moderasi Onee-sama | Masuk untuk penanganan oleh Owner | Terapkan pemeriksaan bukti, keluhan, banding, pembekuan, penangguhan, blokir dan koreksi Bab 21–22. PO menanggung seluruh kasus. Tidak ada dasar untuk membuat Onee-sama menjatuhkan hukuman otomatis. |
| Pengumuman bot tentang situs | Menyusul | FR-084 sudah memberi tahu pihak transaksi. Pengumuman umum menyusul (OQ-021). |
| Bonus kecil di server PO (OQ-012) | Menyusul | PO menunda bonus agar angkanya ditentukan dari data uji. Aksi di Discord tetap mencatat ID server. |
| Titipan dan Toko Onee-sama (OQ-163, OQ-165) | Masuk | Hasil kerja terpakai dan uang keluar tanpa menurunkan upah (CR-021). Set koleksi bulanan berbeda dari kosmetik musiman, yang tetap menyusul. |
| Deteksi akun ganda (OQ-030) | Masuk | Akun ganda dapat memasok akun utama terus-menerus (CR-022). |

## 7. Technical Scope

| Komponen | Lingkup rilis pertama | Ditunda atau menunggu keputusan |
|---|---|---|
| Bot Discord dan aturan permainan di game-core | Akun global, profesi, resep, kerja, progres, pasar, quest, pemberitahuan dan layanan pemain sesuai §2. | Sistem dalam [OS-MVP-002](OS-MVP-002_Out-of-Scope-Register.md), sharding dan API publik. |
| Data dan operasi | PostgreSQL untuk keadaan dan riwayat nilai, antrian serta batas permintaan, tanpa Redis dan BullMQ ([CR-015](../15-change-requests/CR-015-tanpa-bullmq-dan-redis.md)). Sertakan audit, pengujian pemulihan, cadangan, pemantauan bot dan situs. Operasi awal lokal. | Redis bila bot mulai lambat. Perpindahan AWS dan pengukuran NFR-007 sesudah pindah. Halaman status teknis bot tetap ditunda. |
| Situs pemain | Pilihan PO meliputi sambutan, cara bermain, undangan, login Discord, beranda energi, hadiah dan barang laku, pasar dan permintaan barang, tas untuk melihat dan menjual, profil sederhana, pencarian pemain dan Toko barang umum serta sebagian kosmetik. Transaksi serta klaim quest aktif tersedia di kedua kanal (OQ-021). | Kunci barang dan pencarian mengikuti FR-156 dan FR-157. Saring undangan masa uji berdasarkan pemilik server dan persetujuan PO di panel. Bila gagal, bot memberi pesan lalu keluar (FR-154). Tunda lelang dan fitur sosial lanjutan. |
| Aplikasi Owner untuk Windows, terpisah dari situs (CR-016) | Fungsi OQ-007 menurut CR-012, hanya untuk Owner: ringkasan ekonomi, data pemain, log aktivitas, statistik, ledger, pengaturan, maintenance, koreksi uang dan barang, keluhan, sanksi, pembekuan, quest Onee-sama, persetujuan server dan penghentian per fitur. | Panel staf di situs, halaman peran staf, moderator, pengelola event, status teknis bot dan penanganan permintaan data. |
| Keamanan bot dan situs | Identitas, sesi, izin per tindakan di server, alasan dan konfirmasi, riwayat yang hanya bertambah, penelusuran transaksi serta batas permintaan mengikuti SEC-001–011. | Rincian kebijakan data menunggu OQ-009a, pembukaan publik menunggu OQ-009b. Penundaan menu permintaan data tidak meniadakan kewajiban data. |

Selama pengujian, persetujuan server tidak memberi akses di luar kelompok penguji. Batas Phase 9, 14–15 dan 16–17 tetap berlaku. Batas komponen ini hanya untuk penilaian lingkup. Arsitektur tetap mencatat server asal setiap aksi di Discord, sehingga bonus dapat ditambahkan nanti.

## 8. Bukti selama empat minggu

| Ukuran | Bukti yang dicatat | Cara menilai |
|---|---|---|
| Keberhasilan MVP, Charter dan OQ-015 | Untuk setiap fitur dan blok aktif, tautkan hasil uji dan temuan ke Defect Log. Rekap mingguan temuan baru, ditutup, dibuka kembali dan tersisa per tingkat, termasuk salah ketik. | Pada akhir minggu keempat hitung semua bug MVP terbuka. Syaratnya nol untuk seluruh fitur. Laporkan juga semua bug yang pernah muncul dan bagian yang belum diuji. Tanpa cakupan penuh, angka nol saja belum membuktikan keberhasilan. |
| Komposisi uji, OQ-019 | Catat per server jumlah pemain aktif berbeda untuk tiap profesi setiap minggu. Sebagai usulan pengamatan pakai pekerjaan selama tujuh hari menurut FR-143 dan laporkan perpindahan secara terpisah. | Sasaran minimal dua per profesi dan sepuluh pemain aktif berbeda per server. Jangan memakai hitungan global atau menghitung seorang pemain dua kali untuk memenuhi jumlah orang. Tandai minggu yang kurang terwakili. |
| Putaran profesi, usulan observasi | Rekap tiap jalur §4 dari pembuat, pembelian hingga pemakaian oleh mitra. Pisahkan dasar, lintas dan tingkat 1, transaksi praktik, kegagalan karena stok atau mutu, ujian 25 dan pemain yang tertahan di 50. | Tunjukkan jalur yang benar-benar berulang pada sesi berikutnya serta yang belum teramati. Periksa saldo, unit dan riwayat terhadap transaksi selesai. Catat ketidakcocokan sebagai bug. Tidak ada ambang baru untuk jumlah transaksi. |
| Keberhasilan produk, OQ-015/022 | Catat hasil FR-143 setiap pekan uji: nilai dan jumlah perpindahan antarpemain, nilai semua perpindahan dan persentasenya. | Bandingkan dengan sasaran minimal 10% pada setiap pekan. Laporkan keempat pekan apa adanya. |
| Kelanjutan proyek, OQ-015 | Periksa tanggal fitur terakhir yang selesai utuh dan lolos uji di Change Log atau RTM. | Enam bulan berturut-turut tanpa progres berarti proyek dihentikan. Empat minggu sendiri tidak membuktikan itu. |

**OQ-023 masih terbuka sebelum Test Strategy Phase 15.** Arah PO 23 Desember ialah mencatat bug biasa selama empat minggu dan memperbaikinya setelah periode itu. Tangani segera penggandaan atau kehilangan uang atau barang dan permainan yang tidak dapat dijalankan. Sesudah perbaikan, uji ulang dua minggu. Bug berat baru memulai lagi dua minggu setelah diperbaiki. Bug ringan cukup diperbaiki dan diverifikasi. Saran saya tetap menerbitkan hasil minggu keempat menurut Charter, lalu hasil uji ulang terpisah. Memindahkan penilaian resmi ke akhir uji ulang memerlukan CR.

## 9. Perubahan resmi

| Perubahan | Status |
|---|---|
| Kit lima profesi | Disahkan dan diterapkan lewat [CR-011](../15-change-requests/CR-011-perlengkapan-kerja-lima-profesi.md). Penggantian pembelian dari pemasok dan pilihan bebas bahan Builder diuji di Phase 7. |
| Umur alat tanpa perbaikan, satu ujian, tahap barang, tiga barang tambahan Builder, sumber EXP dan peran Owner | Disahkan lewat [CR-012](../15-change-requests/CR-012-penyesuaian-rilis-pertama.md) dan ditulis di [Pengecualian rilis pertama](../02-gdd/OS-GDD-001_Game-Design-Document.md#pengecualian-rilis-pertama). Simulasi umur alat wajib di Phase 7, termasuk pendapatan Blacksmith dan Builder, penjualan bahan perbaikan serta uang yang tidak lagi keluar. |
| Situs, panel, undangan, kunci barang dan pencarian | Disahkan lewat CR-012. FR-153 sampai FR-157 memuat kriterianya. |
| Batas ringan, tanpa Redis, aplikasi Owner terpisah dan waktu saat layanan terputus | Disahkan di Gate 4 lewat CR-014 sampai CR-017. Tidak ada fitur permainan baru. |
| Halaman keluhan dan sanksi | Fungsinya disahkan lewat CR-012. [CR-013](../15-change-requests/CR-013-halaman-keluhan-dan-sanksi.md) menambahkan kriterianya sebagai FR-158. |
| Potongan tetap, titipan harian dan Toko Onee-sama | Disahkan PO pada 2027-01-01 14:26 lewat [CR-021](../15-change-requests/CR-021-titipan-harian-dan-upah-menyesuaikan.md) sebagai tambahan pada lingkup yang dibekukan. Jadwal dan gambar koleksi bulanan belum ditinjau. |
| Deteksi dan sanksi akun ganda | Disahkan PO pada 2027-01-01 17:28 lewat [CR-022](../15-change-requests/CR-022-deteksi-dan-sanksi-akun-ganda.md) sebagai tambahan pada lingkup yang dibekukan. Tambahan waktu pengerjaannya belum ditinjau. |
| Hak membaca seluruh log (OQ-011) dan daftar tombol fitur (OQ-126) | Terbuka, jatuh tempo sebelum Gate 7. Keduanya tidak memblokir Gate 3. |
| Penilaian uji (OQ-023) | Terbuka, jatuh tempo sebelum Test Strategy Phase 15. Bila penilaian resmi dipindah ke akhir uji ulang, Charter §Success Criteria diubah lewat CR. |

Penanda lingkup resmi ada di SRS (baris Rilis) dan RTM (kolom Rilis). Bila berbeda, §2 dokumen ini yang berlaku. Penambahan fitur MVP memerlukan CR Major dan peninjauan jadwal. Ide baru masuk [Idea Backlog](../00-project/OS-IDEA-001_Idea-Backlog.md).

## 10. Pemeriksaan Playbook Phase 4 §K

| Butir | Hasil | Bukti atau kekurangan |
|---|---|---|
| Setiap FR memiliki klasifikasi | Terpenuhi | §2 mencakup 161 FR, 12 NFR dan 11 SEC. MVP sebagian merinci bagian aktif dan sisanya. |
| Tidak ada ketergantungan MVP ke luar MVP | Terpenuhi pada tingkat dokumen | §2–3 memisahkan jalur, dan GDD memuat pengecualian untuk perbaikan, ujian, barang tambahan dan peran staf. Kesetaraan umur alat dibuktikan di Phase 7. |
| Putaran tertutup dapat dimainkan | Terpenuhi pada tingkat graf | §4 menunjukkan urutan dari stok kosong sampai pengulangan tingkat 1, dengan asumsi eksplisit. Kecukupan ekonomi dan uji pemain belum terbukti. |
| Out of Scope beralasan | Terpenuhi | [OS-MVP-002](OS-MVP-002_Out-of-Scope-Register.md) memuat alasan dan syarat membuka kembali. |
| Komponen masuk dan tertunda | Terpenuhi | §7 membedakan komponen, batas fase dan permintaan tanpa FR. |
| OQ-005/006/007 tercermin apa adanya | Terpenuhi | §1 memuat keputusan yang berlaku beserta perubahan CR-012. |
| Ukuran MVP dapat diamati | Terpenuhi | §8 memakai Defect Log akhir minggu keempat. OQ-022 menyangkut produk, OQ-023 menyangkut uji ulang. |
| Definition of Done fitur dan rilis tersedia | Terpenuhi | [OS-DOD-001](OS-DOD-001_Definition-of-Done.md) disetujui PO pada 2026-12-31. |
| Tanggal pembekuan tercatat | Terpenuhi | 2026-12-31, di kepala dokumen dan Gate Log. |

PO mengesahkan keempat dokumen Phase 4 lewat Gate 3 pada 2026-12-31. Rincian penilaian ada di [tinjauan akhir Phase 4](phase4-exit-review.md).
