# CR-012 · Penyesuaian aturan untuk rilis pertama

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-012 |
| Tanggal Diajukan | 2026-12-31 |
| Pengaju | Claude, menurut pembahasan rilis pertama dengan PO dan analisis TASK-052 |
| Kelas | Major. Perubahan ini menyentuh umur alat, cakupan panel admin, situs pemain dan hak akses. |
| Requested Change | Terapkan bagian A sampai D di bawah. |
| Reason | Rilis pertama menunda beberapa sistem yang masih diandalkan aturan lain. PO juga meminta fungsi panel dan undangan yang belum ada di OQ-007 atau SRS. |
| Affected Systems | Alat, ujian, barang tambahan Builder, situs pemain, panel admin dan undangan bot. |
| Affected Documents | OS-CHT-001, OS-GDD-001, OS-GDD-003, OS-SRS-001, OS-RTM-001, OS-SRS-002, OS-OQ-001 dan OS-MVP-001. |
| Affected Requirements | Lihat kolom acuan pada tiap bagian. Lima FR baru pada bagian D. |
| Database Impact | Menambah daftar server yang disetujui, status aktif tiap fitur dan status kunci barang. Rancangannya menunggu Phase 6. |
| Economy Impact | Uang tidak lagi keluar lewat perbaikan, dan bahan perbaikan tidak lagi dibeli. Umur alat wajib disimulasikan di Phase 7. Tidak ada angka yang ditetapkan di sini. |
| Security Impact | Persetujuan server, tombol fitur dan quest pemilik memerlukan izin, alasan, dua konfirmasi dan catatan audit. |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Belum ada rilis. |
| Decision | Approved |
| Decision Date | 2026-12-31 |
| Decision Rationale | PO menjawab enam pertanyaan lingkup pada 2026-12-31 15:50 UTC+9: "[...] untuk hal lainnya saya oke saja". Pertanyaan itu menyebut bahwa persetujuan atas semuanya juga mengesahkan CR ini. |
| Related ADR | — |
| Implemented In | Dokumen pada 2026-12-31: Charter 1.1, GDD 1.8, OS-GDD-003 1.3, SRS dan RTM 1.2, OS-SRS-002 1.1, register dan OS-MVP-001. Rule Index tetap 1.7 karena teks aturan tidak berubah. Diperjelas setelah tinjauan Codex (TASK-055). Belum ada implementasi bot. |

Aturan jangka panjang di GDD tidak dihapus. Bagian A dan B dimasukkan ke OS-GDD-001 sebagai bab pendek "Pengecualian rilis pertama" dan gugur satu per satu saat sistemnya dibuka.

## A. Umur alat tanpa perbaikan

Acuan: GAME-163 s.d. GAME-182, GAME-246, GAME-548, FR-036, FR-037, FR-038.

1. Perbaikan mandiri, perbaikan oleh profesi dan permintaan jasa tidak tersedia.
2. Daya tahan alat baru ditetapkan supaya jumlah pemakaiannya tidak lebih sedikit daripada alat yang sama setelah semua perbaikan yang sah. Perbandingan dihitung untuk tiap jenis alat dan mutu.
3. `AUS_PER_PAKAI` tidak dinaikkan untuk rilis pertama. Urutan keawetan menurut mutu tetap.
4. Alat keluar permanen ketika daya tahannya habis. Pemakaian terakhir tetap menghasilkan barang.
5. Tempat kerja tetap permanen dan tidak ikut keluar.

Alternatif: pertahankan perbaikan pada rilis pertama. Pilihan ini menambah pekerjaan FR-037, FR-038 dan jasa di papan permintaan.

## B. Batas isi rilis pertama

| Hal | Pengecualian | Acuan |
|---|---|---|
| Ujian | Hanya ujian level 25. Ujian 50, 75 dan 100 belum dibuka, termasuk pencatatan buktinya. Kelebihan EXP di level 50 disimpan per profesi. | GAME-450, GAME-458, GAME-685 s.d. 687, FR-070, FR-071 |
| Barang graf | Dasar, lintas profesi dan lanjutan tingkat 1. Papan dan pasar tidak menerima tingkat yang belum dapat dibuat. | GAME-448, GAME-460, FR-077, FR-082 |
| Barang tambahan Builder | Kit, peningkatan bengkel dan paket perawatan. Perabot menunggu rumah. | GAME-157, GAME-344, GAME-659, FR-008, FR-034 |

Kegiatan yang disetujui PO untuk menyusul dicantumkan bersama tabel ini di OS-GDD-001.

## C. Perubahan keputusan OQ-007, OQ-013 dan OQ-021

| Keputusan | Sekarang | Usulan untuk rilis pertama |
|---|---|---|
| OQ-013 dan Charter §Scope, situs pemain | Situs memuat lelang | Lelang dan halamannya menyusul bersama. Profil sendiri, profil pemain lain dan Toko tetap. |
| OQ-021, transaksi | Pembagian rilis terbuka | Pasar, papan permintaan barang, Toko, sebagian kosmetik dan klaim quest tersedia di situs dan Discord. Pengumuman umum dari situs menyusul. |
| OQ-007, peran staf | Peran dan kewenangan staf masuk MVP | Hanya Owner. Halaman peran, moderator dan pengelola event menyusul. Keluhan dan banding langsung ke Owner. Pemeriksaan izin di server tetap wajib. |
| OQ-007, kill switch per fitur | Ditunda | Masuk, menurut D1 |
| OQ-007, fungsi yang belum disebut | — | Quest dari pemilik, keluhan dan sanksi, serta persetujuan server masuk |

Status teknis bot dan penanganan permintaan data pemain tetap ditunda. Konfigurasi angka ekonomi tetap hanya lewat CR.

## D. Kebutuhan baru

**D1. Mematikan satu fitur.** Owner dapat mematikan dan menyalakan kembali satu fitur dari panel.
- Aksi baru pada fitur itu ditolak dengan pemberitahuan. Aksi yang sedang berjalan diselesaikan.
- Barang dan uang yang sedang disisihkan tetap aman. Pemilik tetap dapat menarik penawaran atau permintaannya, kecuali akunnya dibatasi atau maintenance global berlangsung.
- Tenggat dan masa klaim fitur itu berhenti, lalu berlanjut dari sisa waktunya saat dinyalakan.
- Fitur lain tetap berjalan. Bila fitur lain bergantung padanya, panel menyebutkannya sebelum konfirmasi.

**D2. Persetujuan server.** Selama masa uji, bot hanya tinggal di server yang disetujui Owner dan diundang oleh pemilik server itu. Bila salah satu syarat gagal, bot memberi pesan lalu keluar tanpa membuat data permainan. Persetujuan dapat dicabut. Pencabutan tidak menghapus data pemain.

**D3. Quest pemilik lewat panel.** Owner memasang dan membatalkan quest Onee-sama menurut GAME-552 s.d. GAME-557 serta GAME-559 dan GAME-560. Tidak ada aturan hadiah baru.

**D4. Kunci barang.** Pemain dapat mengunci dan membuka kunci barang di tasnya. Barang terkunci tidak dapat dijual, diserahkan atau dipakai sampai kuncinya dibuka. Kunci ini terpisah dari ikatan permanen, dan barang yang sedang ditawarkan tidak dapat dikunci.

**D5. Pencarian pemain di situs.** Pemain mencari pemain lain dengan nama dan hanya melihat profil publik menurut GAME-003. Data yang tersedia bagi admin tidak tampil.

## Risiko

- Tanpa perbaikan, penjualan bahan untuk jasa hilang. Blacksmith dan Builder juga kehilangan upah jasa. Dampaknya belum disimulasikan.
- Owner menanggung semua keluhan dan sanksi selama masa uji.
- D1 memerlukan pengujian pada setiap fitur yang memegang uang atau barang.

## Penerapan setelah disetujui

1. Tulis FR baru untuk D1 s.d. D5 beserta kriteria uji, lalu perbarui RTM dan OS-MVP-001 §2.
2. Selaraskan register, Charter dan dokumen lain yang disebut di atas.
3. Masukkan simulasi umur alat ke pekerjaan Phase 7.
