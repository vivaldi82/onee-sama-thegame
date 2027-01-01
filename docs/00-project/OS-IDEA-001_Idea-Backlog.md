| Field | Nilai |
|---|---|
| Document ID | OS-IDEA-001 |
| Title | Idea Backlog |
| Version | 1.1 |
| Status | Approved |
| Owner | Vivaldi (Product Owner) |
| Created | 2026-12-31 |
| Last Updated | 2026-12-31 |
| Approved By | Vivaldi (Product Owner) |
| Approval Date | 2026-12-31 |
| Related ADR | Tidak ada |
| Related CR | CR-005 sampai CR-013 |
| Supersedes | Tidak ada |

# Idea Backlog

Daftar ini menampung gagasan yang belum menjadi aturan. [OS-MVP-002](../01-product/OS-MVP-002_Out-of-Scope-Register.md) mencatat fitur yang sudah punya aturan tetapi tertunda serta alasan penolakan. Sumber utama ialah [catatan eksplorasi Phase 4](../01-product/phase4-exploration-notes.md). Dukungan PO atas arah sebuah ide tidak mengesahkan aturan atau memberi izin implementasi.

## Ide dan sumbernya

| Ide | Sumber | Hal yang perlu dinilai sebelum masuk pekerjaan |
|---|---|---|
| Momen berdua sekali sehari. Pasangan memilih tanpa melihat jawaban satu sama lain. Jawaban sama memberi lebih banyak EXP pernikahan, berbeda tetap mendapat sebagian. | Catatan 31 Desember, rancangan pernikahan | Kaitannya dengan kontribusi harian Bab 16 dan akibat bagi pasangan yang tidak hadir bersamaan. |
| Upacara di chat. Teman memberi restu lewat tombol dan nama pemberi tampil di halaman pernikahan, tanpa manfaat ekonomi. | Catatan 31 Desember, rancangan pernikahan | Persetujuan menampilkan nama dan kebutuhan halaman saat pernikahan dibuka. |
| Pertarungan boss tiga babak dengan petunjuk dan pergantian boss tiap minggu. Persiapan yang baik perlu memudahkan kemenangan. | Catatan 31 Desember, arahan PO 14:54 dan rancangan boss | Pisahkan tambahan ini dari aturan solo dan party Bab 24. Nilai dampak bocoran petunjuk dan cara anggota berpartisipasi ketika fitur dibuka kembali. |
| Kemah buatan Builder untuk boss. Saat menang ada peluang hasil tambahan, dan saat kalah sebagian bekal terselamatkan. | Arah disetujui PO 31 Desember 15:36, diuji di [TASK-053](../ai/tasks/TASK-053-simulasi-ulang-kemah.md) | Bonus tidak boleh terlalu kuat atau melukai penjualan profesi lain. Belum termasuk GAME-157 atau 344. |
| Kalender hadiah login 31 hari | PO 23 Desember 22:35–22:37 | Bedakan dari hadiah pemula GAME-699–704. Nasib tanggal terlewat dan dampak hadiah berulang belum diputuskan. |
| Kode pada gambar saat berebut temuan, potret bertingkat, bernomor atau beranimasi | Usulan Claude 23 Desember 22:20 dan tanggapan PO 22:31 | GAME-907 dan 919 sudah mengatur klaim dan potret terikat. Nilai tambahan visual serta akses pemain secara terpisah. Lelang potret bertentangan dengan aturan saat ini. |
| Rincian barang laku di beranda | Catatan 31 Desember, halaman pemain | Kunci barang dan pencarian profil sudah menjadi FR-156 dan FR-157. Tetapkan isi rincian penjualan di Phase 10. |
| Menghancurkan barang sendiri di tas, dengan konfirmasi | PO 24 Desember, [catatan situs](../01-product/website-layout-notes.md) | Belum ada aturan GAME. Barang yang dihancurkan keluar dari ekonomi, jadi periksa dampaknya dan larangan pada barang terkunci (FR-156). |
| Peringatan saat alat hampir habis | PO 24 Desember, [catatan situs](../01-product/website-layout-notes.md) | Alat keluar permanen pada rilis pertama (CR-012), sehingga peringatan makin berguna. Nilai saat menyusun tampilan tas di Phase 10. |
| Saringan profesi pada pencarian pemain | PO 24 Desember, [catatan situs](../01-product/website-layout-notes.md) | FR-157 baru memuat pencarian nama. Nilai bersama rancangan halaman di Phase 10. |
| Pemberitahuan umum dari aktivitas situs | [OQ-021](OS-OQ-001_Open-Questions-Register.md) | Tentukan penerima dan data yang boleh diumumkan. Pemberitahuan penjual dan peminta sudah ada pada GAME-551. |
| Notifikasi keluhan di web dan DM opsional untuk Owner | PO 24 Desember 18:59–19:03 | Pisahkan pemberitahuan dari jalur pengajuan dan persetujuan GAME-818. Nilai kebutuhan saat peran staf dibuka. |
| Dinding aktivitas, pertemanan, papan peringkat, tema dan banner | Catatan 31 Desember, halaman yang menyusul | Tinjau kebutuhan komunitas serta batas publikasi data sebelum merumuskan perilaku baru. |
| Press Your Luck: setelah pilihan berisiko berhasil, pemain pulang membawa bonus atau masuk lebih jauh, paling banyak tiga langkah | PO 31 Desember 21:10, [rancangan awal](../01-product/empat-mekanik-notes.md) bagian 1 | Rata-rata bonus tidak boleh naik. Aman menurut uji di [TASK-062](../ai/tasks/TASK-062-simulasi-press-your-luck.md), dengan angka pasar yang perlu diulang. Mengubah GAME-233 sampai GAME-236. |
| Pick One of Three: memilih satu dari tiga quest harian | PO 31 Desember 21:10, [rancangan awal](../01-product/empat-mekanik-notes.md) bagian 2 | Selalu ada pilihan untuk pemain solo. Cegah akun ganda pada quest yang melibatkan pemain lain. Mengubah GAME-684. |
| Race Your Ghost: membandingkan pekan ini dengan pekan terbaik sendiri | PO 31 Desember 21:10, [rancangan awal](../01-product/empat-mekanik-notes.md) bagian 3 | Tanpa hadiah ekonomi. Nilai tampilannya bersama profil dan beranda. |
| So Close: menunjukkan seberapa dekat pemain saat kalah dari boss | PO 31 Desember 21:10, [rancangan awal](../01-product/empat-mekanik-notes.md) bagian 4 | Menunggu boss. Jaraknya harus berasal dari undian yang sebenarnya. Mengubah cara GAME-945 ditulis. |
| Lapak dagang | PO 31 Desember 14:47 dan 15:20, [TASK-050](../ai/tasks/TASK-050-simulasi-lapak-dan-perlengkapan.md#hasil) | Ditolak untuk versi pertama. Buka hanya dengan bukti hambatan pasar sesuai OS-MVP-002. |

Tombol per fitur, persetujuan server, kunci barang dan pencarian profil sudah keluar dari daftar ini karena menjadi FR-153 sampai FR-157 lewat [CR-012](../15-change-requests/CR-012-penyesuaian-rilis-pertama.md).

## Cara ide masuk ke pekerjaan

1. Catat gagasan, sumber, kebutuhan pemain dan keputusan terdahulu di sini. Periksa apakah sudah ada aturan atau entri penolakan. Jangan mengubah rencana berjalan.
2. Saat peninjauan berkala, PO memilih untuk menyimpan, menolak dengan alasan atau meminta analisis. Periksa pilar, ketergantungan, risiko, biaya waktu dan dokumen yang terdampak. Selama di luar MVP, jangan merancang komponen atau mengimplementasikannya.
3. Bila ide mengubah baseline, ajukan CR sesuai Playbook §7 dengan analisis dampak. Sertakan simulasi untuk perubahan ekonomi. Setelah pembekuan, setiap penambahan MVP memerlukan CR Major dan tinjauan jadwal.
4. Sesudah PO menyetujui perubahan, tautkan keputusan, selaraskan sumber, SRS, kriteria penerimaan, RTM dan lingkup sesuai fase. Mulai pekerjaan hanya bila prasyarat fase, gate dan [Definition of Done bagian kesiapan](../01-product/OS-DOD-001_Definition-of-Done.md) terpenuhi.

## Change Log

- 1.1, 2026-12-31 (Minor): menambah empat ide atas permintaan PO. Tidak ada ide lama yang berubah.
