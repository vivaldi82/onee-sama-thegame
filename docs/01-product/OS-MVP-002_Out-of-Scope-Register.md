| Field | Nilai |
|---|---|
| Document ID | OS-MVP-002 |
| Title | Out of Scope Register |
| Version | 1.2 |
| Status | Amended (disetujui PO lewat CR) |
| Owner | Vivaldi (Product Owner) |
| Created | 2026-12-31 |
| Last Updated | 2027-01-01 |
| Approved By | Vivaldi (Product Owner), CR-016 dan CR-020 |
| Approval Date | 2027-01-01 |
| Related ADR | Tidak ada |
| Related CR | CR-005 sampai CR-012, CR-016, CR-020 |
| Supersedes | Tidak ada |

# Fitur di luar rilis pertama

[OS-MVP-001 §2](OS-MVP-001_MVP-Scope-Baseline.md) memetakan blok SRS. Pilihan PO mengikuti [catatan 31 Desember](phase4-exploration-notes.md). PO menyetujui seluruh penundaan pada 2026-12-31 15:50. Syarat di bawah menunjukkan kapan suatu fitur layak dibahas kembali, tanpa menjanjikan jadwal. Fitur yang sudah diatur tetap memiliki aturan asal. Usulan baru dicatat di [OS-IDEA-001](../00-project/OS-IDEA-001_Idea-Backlog.md).

## Pilihan PO dan konsekuensinya

| Fitur dan rujukan | Alasan keluar | Syarat pembahasan kembali |
|---|---|---|
| Ujian 50, 75, 100, tingkat 2–3 dan produksi massal lanjutan (FR-070–074) | PO membatasi profesi di 50. Ujian 50 sendiri masih menggunakan tingkat 1, sehingga harus ditutup secara eksplisit. | PO membuka gerbang berikutnya. Uji pelepasan EXP tertahan, syarat cabang, resep dan bukti ujian berurutan. |
| Boss solo dan party (OQ-051, FR-130–136) | Advance memerlukan lulus ujian 50. [TASK-051](../ai/tasks/TASK-051-simulasi-kesulitan-boss.md#hasil) memakai peserta sintetis dengan asumsi sudah Advance. Simulasi itu tidak membuktikan kelayakan pemain versi pertama. | Setelah akses Advance tersedia, periksa pasokan alat dan keseimbangan hadiah. Pisahkan aturan Bab 24 dari ide babak, rotasi dan kemah yang masih perlu CR. |
| Mahakarya, pengakuan dan seri pengganti (FR-137–142) | Memerlukan Legendary, pasokan lanjutan dan bahan langka. | Sesudah ujian 100 tersedia dan jalur bahan tanpa kompetisi dapat ditempuh. |
| Pernikahan, kontribusi, perceraian (FR-091–094) | PO menunda sistem pasangan. Ujian dan pasokan tidak memerlukannya. | Tinjau persetujuan kedua pihak, hak profil dan pemisahan aset. Usulan momen dan upacara perlu CR tersendiri bila dipilih. |
| Rumah, peningkatan, perabot dan pencurian (FR-014, 034, 095–101) | Tanpa rumah, perabot tidak memiliki tempat, jasa tidak punya objek dan peserta tidak punya cadangan rumah. | Buka rumah sesuai langkah Playbook §15 dan CR. Tinjau kembali penerima perabot, jasa, cadangan dan persetujuan pencurian secara terpisah. |
| Perbaikan mandiri dan profesi, permintaan jasa (FR-037–038, 082–083) | PO menunda perbaikan dan menolak keausan lebih cepat. Kedua jenis jasa GAME-548 tertunda. | Umur alat rilis pertama mengikuti CR-012. Saat kembali, uji kondisi alat yang beredar, pemulihan, jatah, biaya, kepemilikan selama jasa dan dampak pendapatan. |
| Spesialti, aktivasi dan efek (FR-029, 063–066) | PO menunda produk khas. Diskon Builder juga memerlukan perbaikan mandiri. | Buka setelah semua manfaat punya sasaran dan dampak ekonomi serta durasinya saat maintenance diuji. |
| Quest mingguan dan hadiah langka (FR-032–033, 103–105) | Bahan Mahakarya belum terpakai. Barang khas quest memerlukan efek, keausan dan jalur perdagangan lelang. | Uji kelayakan paket, klaim tertunda dan kegunaan sumber langka. Pertahankan jalur tanpa kompetisi saat Mahakarya dibuka. |
| Lelang dan halaman lelang (FR-080–081, 117, SEC-008) | PO menunda lelang. Quest mingguan dan boss belum memasok barang yang dapat dilelang. Halamannya ikut menyusul (CR-012). | Setelah sumber barang sah ada, tinjau ulang dana tertahan, penutupan, sanksi, pengembalian dan CR-010. |
| Latihan dan pameran (FR-039, 045, 113–114, 124) | Alat latihan dan bahan penyerahan pameran membutuhkan tingkat 3. Pameran juga terikat musim. | Tinjau saat produksi tingkat 3 tersedia, atau lewat CR dan simulasi bila syarat diturunkan. |
| Papan peringkat, musim, kosmetik musiman, tema dan banner | PO memilih profil dan Toko sederhana. Musim menambah sasaran dan imbalan yang belum bisa dipakai. | Setelah aturan musim dan paket event dapat diuji. Untuk tampilan tanpa aturan, ikuti jalur ide. |
| Dinding aktivitas, pertemanan, pajangan barang langka | PO menunda interaksi sosial situs di luar profil sederhana. | Tinjau kebutuhan pemain, batas data profil dan sumber barang sebelum memasukkannya. |
| Halaman hak akses staf (FR-147) | PO menunda halaman. Rilis pertama hanya memakai peran Owner (CR-012). | Pastikan keputusan peran, tindakan yang boleh dilakukan dan pengujian pencabutan sebelum ada staf operasional. |
| Bonus di server PO (OQ-012) | PO menunggu data uji supaya bonusnya adil. | CR Major dengan simulasi dan pencegahan pindah server demi bonus (RSK-017). |

## Penundaan yang disetujui kemudian

| Fitur | Akibat dan alasan | Syarat pembahasan kembali |
|---|---|---|
| Temuan chat dan voice, potret (FR-125–129) | Kehilangan kejutan sosial dan sumber bahan. Potret pilihan 23 Desember belum punya tempat jika semua pajangan langka ditunda. | Lihat reaksi pemain rilis pertama lebih dahulu. Syarat PO: pemain santai yang bermain sendirian tidak boleh merasa tertinggal. Uji jatah lintas server, ketiadaan rekaman isi, dampak pasokan dan tempat potret terikat. |
| Penggabungan mutu (FR-031, 050, 122) | Mutu ujian sudah dapat dibuat. Penggabungan membawa persoalan asal, seri dan sisa daya tahan. | Uji kebutuhan pemain, kondisi terendah, asal beberapa generasi dan larangan membebaskan ikatan. |
| Sketsa dan galeri (FR-026, 076) | Pengikatan untuk pajangan menambah kebutuhan profil. Ruang belajar praktik tetap pribadi. | Ukur minat koleksi dan dampak penarikan stok sebelum membuka keduanya. |
| Jual beli langsung, ulang tahun dan hadiah pribadi (FR-015, 088–090) | Pasar memenuhi kebutuhan barang. Tanpa jalur langsung, tidak ada persetujuan privat dan batas pengiriman hadiah. | Tinjau OQ-120, syarat harga GAME-580, persetujuan, kuota serta data tanggal lahir OQ-009a. |
| Event berhadiah dan paket tertunda (FR-110–112) | Menambah sumber EXP dan barang khas musim termasuk bahan yang belum punya pemakai. | Saat musim masuk, periksa tenggat, saldo hak saat beku, penyerahan utuh dan penggunaan hadiah. |
| Moderator, pengelola event, jatah terpisah dan perubahan jeda (FR-086, 118–119, 121, 144, 147) | Rilis pertama memakai jalur keluhan langsung ke Owner. Seluruh beban pemeriksaan jatuh pada Owner. Panel staf di situs dibuat bersama peran ini (CR-016). | Penundaan disahkan lewat CR-012. Sebelum membukanya, periksa pemisahan pengusul, pemberi persetujuan, peninjau banding dan anggaran pengelola. |
| Pengumuman umum bot untuk aktivitas situs | PO menunda pengumuman umum (OQ-021). Pemberitahuan transaksi pribadi FR-084 tetap tersedia. | PO menetapkan peristiwa, penerima dan batas data yang boleh diumumkan. |

## Batas lain dan penolakan

| Status dan fitur | Alasan | Syarat pembahasan kembali |
|---|---|---|
| Post-MVP, gambling (OQ-003/006) | Tujuan ekonomi belum diputuskan. Bab 13 belum memenuhi syarat sebagai sumber requirement. | Tutup OQ-003, tetapkan angka lewat metode Phase 7 dan simulasi, catat di Gate Log dan ikuti CR sebelum desain rinci atau implementasi. |
| Ditunda OQ-007, status teknis bot serta penanganan permintaan data di panel | Di luar daftar admin. Deteksi gangguan dan kewajiban data tetap berlaku. | CR perlu menetapkan akses dan cakupan. Selesaikan ketentuan OQ-009a/b sesuai tenggat masing-masing. |
| Future, debuff (FR-067), plafon dan kapasitas (FR-105, 019, 025) | Belum ada sumber debuff. OQ-040/041 memulai uji tanpa batas permainan. | Ada sumber sah atau hasil uji ekonomi mengharuskan batas. Tinjau penolakan dan hadiah yang tidak muat. |
| Future, AWS dan NFR-007. Sharding dan API publik ditunda | Operasi pertama lokal dan skala komunitas kecil. | Tinjau kebutuhan kapasitas, anggaran perpindahan dan pengguna API. Ukur NFR-007 setelah perpindahan. |
| Ditolak untuk versi pertama, lapak dagang | PO memilih kit saja. [TASK-050](../ai/tasks/TASK-050-simulasi-lapak-dan-perlengkapan.md#hasil) tidak menunjukkan perlunya lapak untuk mencapai sasaran penjualan Builder. | Butuh bukti bahwa batas penawaran benar-benar menghambat pasar sesudah memperhitungkan penjualan paket, lalu simulasi dan CR. |
| Ditolak, mempercepat aus alat | Bertentangan dengan arahan PO. Menghapus perbaikan tanpa menjaga umur juga mengurangi jumlah pemakaian. | Hanya atas perubahan arahan PO dengan perbandingan umur per mutu dan dampak ekonomi. |
| Di luar sasaran awal, monetisasi dan mengejar jumlah server | Charter mengutamakan komunitas kecil dan kerja sama. | Tinjau sasaran produk melalui perubahan Charter sebelum mengubah lingkup. |
