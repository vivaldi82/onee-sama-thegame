| Field | Nilai |
|---|---|
| Document ID | OS-GDD-001 |
| Title | Onee-sama Game Design Document |
| Version | 1.16 |
| Status | Amended (disetujui PO lewat CR) |
| Owner | Vivaldi |
| Created | 2026-12-22 |
| Last Updated | 2027-01-02 |
| Approved By | Vivaldi (Product Owner), CR-018, CR-021, CR-022, CR-023, CR-024, CR-025 dan CR-019 |
| Approval Date | 2027-01-02 |
| Related ADR | — |
| Related CR | CR-001, CR-002, CR-003, CR-004, CR-005, CR-006, CR-007, CR-008, CR-009, CR-010, CR-011, CR-012, CR-018, CR-019, CR-021, CR-022, CR-023, CR-024, CR-025 |
| Supersedes | OS-GDD-001 1.1 |

# Game Design Document

Berkas ini adalah induk GDD. Isi aturan ada di berkas per bab di direktori yang sama. Header metadata ini berlaku untuk semua bab; berkas bab hanya mencantumkan nomor bab dan tautan ke sini.

Dasar: [Core Loop](../01-product/OS-LOOP-001_Core-Loop-Document.md), [Job Ecosystem Map](../01-product/OS-LOOP-002_Job-Ecosystem-Map.md), [Vision](../01-product/OS-VIS-001_Product-Vision.md), [Charter](../00-project/OS-CHT-001_Project-Charter.md), [Open Questions Register](../00-project/OS-OQ-001_Open-Questions-Register.md).

[CR-006](../15-change-requests/CR-006-bonus-kit-exp-builder.md) memperjelas syarat bahan terikat pada cerita `work` (GAME-236) dan pengecualian bonus EXP barang event pada resep tambahan Builder (GAME-153). [CR-007](../15-change-requests/CR-007-bonus-cerita-saat-pembekuan.md) menahan bonus cerita selama akun dibekukan atau ditangguhkan (GAME-235). [CR-008](../15-change-requests/CR-008-keputusan-srs-30-desember.md) menuliskan enam keputusan dari penyusunan SRS (GAME-018, GAME-059, GAME-178, GAME-233, GAME-234, GAME-458 dan GAME-686). [CR-009](../15-change-requests/CR-009-keputusan-srs-kedua.md) menuliskan keputusan kedua dari penyusunan SRS, termasuk aturan baru GAME-580 tentang harga terendah jual beli langsung. Versi bab lain tetap. [CR-010](../15-change-requests/CR-010-alat-gabungan-dan-blokir-penawar.md) menetapkan biaya acuan barang hasil penggabungan pada GAME-580 dan nasib lelang saat penawar tertinggi diblokir permanen pada GAME-821. [CR-011](../15-change-requests/CR-011-perlengkapan-kerja-lima-profesi.md) memperluas pemakai kit cerita `work` ke kelima profesi (GAME-236, GAME-237 dan GAME-250).

[CR-012](../15-change-requests/CR-012-penyesuaian-rilis-pertama.md) menambahkan bagian Pengecualian rilis pertama tanpa mengubah teks aturan di bab. [CR-018](../15-change-requests/CR-018-peluang-dan-urutan-cerita.md) menetapkan peluang cerita 10% dan urutan cerita yang diacak per pemain (GAME-232). [CR-021](../15-change-requests/CR-021-titipan-harian-dan-upah-menyesuaikan.md) menetapkan potongan pasar yang sama setiap pekan (GAME-063 dan GAME-064) serta menambah titipan harian dan Toko Onee-sama (GAME-706 sampai GAME-715). [CR-022](../15-change-requests/CR-022-deteksi-dan-sanksi-akun-ganda.md) melarang akun ganda yang memasok akun lain, menambah daftar dugaan bagi Owner dan menetapkan sanksinya (GAME-825 sampai GAME-831). Rujukan OQ-030 di bab lain dijawab GAME-830. [CR-023](../15-change-requests/CR-023-penutupan-celah-uang.md) menutup celah uang kecil pada permintaan Onee-sama dan Toko (GAME-155, GAME-466, GAME-522, GAME-553, GAME-554 dan GAME-715). [CR-024](../15-change-requests/CR-024-ukuran-quest-toko-dan-koleksi.md) menetapkan ukuran quest sebagai jalur utama, harga Toko dan pilihan saat koleksi penuh (GAME-442, GAME-539, GAME-709 dan GAME-712). CR-024 juga memberi ukuran kesetaraan pendapatan antarprofesi (GAME-231). [CR-025](../15-change-requests/CR-025-pilihan-permintaan-dan-koleksi-penuh.md) menetapkan masa berlaku pilihan permintaan (GAME-553) serta benda set lama dan koleksi penuh (GAME-709). [CR-019](../15-change-requests/CR-019-hadiah-tujuh-hari-di-dua-kanal.md) menegaskan tempat klaim hadiah tujuh hari (GAME-700).

## Aturan penulisan

- Setiap aturan satu baris, diawali `GAME-###`, dan dapat dijawab benar atau salah oleh sebuah uji.
- ID diambil dari rentang bab pada tabel di bawah. ID yang dihapus ditandai DEPRECATED dan tidak dipakai ulang.
- Angka yang belum diputuskan ditulis sebagai nama parameter, misalnya `MARKET_FEE`, dan didaftarkan di bagian "Parameter terbuka" pada bab itu. Angka ditetapkan PO, lalu diuji di Phase 7.
- Label USULAN menandai rincian yang disusun AI. Untuk GDD 1.0, pokok rancangannya disetujui PO 2026-12-23, dan rinciannya disetujui bersama GDD 1.0 pada 2026-12-28. Label dipertahankan agar asal rincian tetap terlihat. Setelah 1.0, isi GDD hanya berubah lewat CR.
- Setiap bab berisi: tujuan, aturan inti, aturan tepi, kondisi kegagalan, interaksi dengan sistem lain, anti-exploit, source dan sink, balancing assumption, parameter terbuka, OPEN QUESTION.

## Bab dan rentang ID

| Bab | Berkas | Rentang ID | Status |
|---|---|---|---|
| 01 Player | `01-player.md` | GAME-001 s.d. 040 | 1.5 |
| 02 Currency | `02-currency.md` | GAME-041 s.d. 080 | 1.10 |
| 03 Inventory | `03-inventory.md` | GAME-081 s.d. 120 | 1.1 |
| 04 Item | `04-item.md` | GAME-121 s.d. 160 | 1.12 |
| 05 Equipment | `05-equipment.md` | GAME-161 s.d. 200 | 1.4 |
| 06 Job | `06-job.md` | GAME-201 s.d. 240 | 1.14 |
| 07 Gathering | `07-gathering.md` | GAME-241 s.d. 280 | 1.7 |
| 08 Crafting | `08-crafting.md` | GAME-281 s.d. 320 | 1.0 |
| 09 Recipe | `09-recipe.md` | GAME-321 s.d. 360 | 1.1 |
| 10 Cooldown dan energi | `10-cooldown.md` | GAME-361 s.d. 400 | 1.1 |
| 11 Buff/Debuff | `11-buff-debuff.md` | GAME-401 s.d. 440 | 1.1 |
| 12 Progression | `12-progression.md` | GAME-441 s.d. 480 | 1.13 |
| 13 Gambling (draf Post-MVP) | `13-gambling.md` | GAME-481 s.d. 520 | Draf Post-MVP |
| 14 Marketplace | `14-marketplace.md` | GAME-521 s.d. 560 | 1.15 |
| 15 Trading | `15-trading.md` | GAME-561 s.d. 600 | 1.6 |
| 16 Marriage | `16-marriage.md` | GAME-601 s.d. 640 | 1.5 |
| 17 Housing | `17-housing.md` | GAME-641 s.d. 680 | 1.1 |
| 18 Quest | `18-quest.md` | GAME-681 s.d. 720 | 1.16 |
| 19 Achievement | `19-achievement.md` | GAME-721 s.d. 760 | 1.0 |
| 20 Event | `20-event.md` | GAME-761 s.d. 800 | 1.1 |
| 21 Moderation | `21-moderation.md` | GAME-801 s.d. 840 | 1.11 |
| 22 Anti-Exploit Rules | `22-anti-exploit.md` | GAME-841 s.d. 900 | 1.11 |
| 23 Temuan server (CR-002) | `23-temuan.md` | GAME-901 s.d. 930 | 1.5 |
| 24 Boss (CR-002) | `24-boss.md` | GAME-931 s.d. 965 | 1.5 |
| 25 Mahakarya (CR-002) | `25-mahakarya.md` | GAME-966 s.d. 999 | 1.5 |

Gambling tetap Post-MVP (OQ-006); babnya hanya draf berlabel, tidak ikut disetujui sebagai baseline, dan tidak menutup OQ-003. Bab itu dilengkapi lewat CR sebelum gambling dikerjakan.

## Pengecualian rilis pertama

Bagian ini hanya berlaku untuk rilis pertama dan menang atas aturan yang disebut di kolom acuan ([CR-012](../15-change-requests/CR-012-penyesuaian-rilis-pertama.md)). Aturan asal tetap menjadi rancangan jangka panjang. Tiap baris gugur saat sistemnya dibuka. Rincian per requirement ada di [OS-MVP-001](../01-product/OS-MVP-001_MVP-Scope-Baseline.md).

| Hal | Berlaku pada rilis pertama | Acuan |
|---|---|---|
| Umur alat | Perbaikan mandiri, perbaikan oleh profesi dan permintaan jasa tidak tersedia. Jumlah pemakaian alat baru tidak lebih sedikit daripada alat sejenis dan semutu yang sudah menjalani seluruh perbaikan sah. `AUS_PER_PAKAI` tidak dinaikkan, dan urutan keawetan menurut mutu tetap. | GAME-163 s.d. GAME-182, GAME-246, GAME-548, GAME-558 |
| Perbandingan profesi | Upah perbaikan tidak dihitung. | GAME-231 |
| Akhir alat | Alat keluar permanen ketika daya tahannya habis. Pemakaian terakhir tetap menghasilkan barang. Tempat kerja tetap permanen. | GAME-182 |
| Ujian | Hanya ujian level 25 yang dibuka. Bukti untuk ujian 50, 75 dan 100 tidak dicatat. Kelebihan EXP di level 50 disimpan per profesi, dan lisensi tetap Intermediate. | GAME-446 s.d. GAME-458, GAME-685 s.d. GAME-687 |
| Barang graf | Dasar, lintas profesi dan lanjutan tingkat 1. Penawaran, permintaan dan praktik menolak tingkat yang belum dapat dibuat. | GAME-448, GAME-460, GAME-468, GAME-522, GAME-547 |
| Barang tambahan Builder | Kit, peningkatan bengkel dan paket perawatan. Perabot menunggu rumah. | GAME-157, GAME-344, GAME-659 |
| Sumber EXP dan pencapaian | Hanya kegiatan yang sudah dibuka. Imbalan kegiatan yang ditunda tidak diganti. | GAME-442 s.d. GAME-445, GAME-684, GAME-722 |
| Staf | Hanya Owner. Keluhan dan banding langsung ke Owner. `JEDA_EVENT` tidak dapat diubah langsung karena event belum dibuka. | GAME-802, GAME-816 s.d. GAME-820, GAME-822, GAME-823 |
| Kegiatan yang menyusul | Boss, Mahakarya, pernikahan, rumah, pencurian, lelang, spesialti, quest mingguan, temuan, galeri, penggabungan mutu, jual beli langsung, hadiah ulang tahun, musim, event, latihan dan pameran. | OS-MVP-002 |

Dokumen pendamping: [Rule Index](OS-GDD-002_Rule-Index.md) dan [Source & Sink Inventory](OS-GDD-003_Source-Sink-Inventory.md).
