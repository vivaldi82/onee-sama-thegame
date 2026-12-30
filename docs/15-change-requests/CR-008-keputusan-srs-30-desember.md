# CR-008 · Keputusan dari penyusunan SRS

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-008 |
| Tanggal Diajukan | 2026-12-30 |
| Pengaju | Claude, menurut keputusan PO atas OQ-078, OQ-079, OQ-080, OQ-083, OQ-085 dan OQ-086 |
| Kelas | Major. Perubahan ini menentukan biaya, bonus dan syarat ujian. |
| Requested Change | Tulis enam keputusan PO ke GDD menurut teks di bawah. |
| Reason | TASK-040 dan TASK-041 menemukan bahwa GDD belum menjawab enam hal ini. |
| Affected Systems | Profil, jual beli langsung, perbaikan mandiri, cerita pekerjaan, ujian dan EXP profesi. |
| Affected Documents | OS-GDD-001 dan OS-GDD-002 1.3 → 1.4, Bab 01, 02, 05, 06, 12 dan 18. SRS dan RTM setelahnya. |
| Affected Requirements | GAME-018, GAME-059, GAME-178, GAME-233, GAME-234, GAME-458, GAME-686 |
| Database Impact | EXP profesi di atas ambang level 100 dan kemajuan ujian level 50 harus tersimpan. Rancangannya menunggu Phase 6. |
| Economy Impact | Tidak ada parameter baru. Bonus cerita graf memakai `PELUANG_TANPA_KIT` yang sudah ada. Pasokan bahan dasar dari cerita graf perlu masuk pemeriksaan Phase 7. |
| Security Impact | Uji ujian level 50 agar satu pekerjaan tidak dihitung dua kali. |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Belum ada rilis. |
| Decision | Approved |
| Decision Date | 2026-12-30 |
| Decision Rationale | PO memutuskan arah keenamnya, lalu menyetujui CR ini pada 21:06 UTC+9: "Saya setuju dengan CR-008". |
| Related ADR | — |
| Implemented In | Dokumen pada 2026-12-30: GDD dan Rule Index 1.4. SRS dan RTM diselaraskan lewat TASK-044. Belum ada implementasi bot. |

## Teks yang disetujui

| Aturan | Perubahan |
|---|---|
| GAME-018 | "hanya dapat diganti sekali setahun" menjadi "hanya dapat diganti lagi setelah setahun sejak perubahan terakhir" |
| GAME-059 | Tambahkan: "Penjual menanggung `BIAYA_TRANSFER` pada jual beli langsung." |
| GAME-178 | Tambahkan: "Perbaikan mandiri tidak memulihkan daya tahan sampai penuh." |
| GAME-233 | Tambahkan: "Pada cerita pekerjaan graf, peluang berhasil pilihan berisiko adalah `PELUANG_TANPA_KIT` dan kit tidak dapat dipakai." |
| GAME-234 | Tambahkan: "Jenis dan cabang bonus graf sama dengan hasil pekerjaan asal. Bila hasilnya perlengkapan atau struktur, bonus berupa bahan dasar dari jalur pertama resepnya di Bab 09." |
| GAME-458 | Tambahkan: "Setelah lulus gerbang 100, level tetap di `LEVEL_MAKSIMUM` dan seluruh EXP profesi berikutnya tetap dihitung dan disimpan. Kelebihan itu belum memiliki kegunaan." |
| GAME-686 | Tambahkan: "Dua pekerjaan ujian level 50 boleh diselesaikan terpisah dan kemajuannya tersimpan. Hasil lanjutan pada ujian level 100 berjumlah satu unit dari tiap profesi, pada tingkat lanjutan mana pun, dan diserahkan bersama pekerjaan ujian. Bahan dan barang habis pakai habis. Alat aus satu pemakaian." |

## Catatan

- Bonus untuk hasil alat memakai jalur pertama resep. Akibatnya Blacksmith menerima bahan Tambang logam dan Builder menerima bahan Pemotongan kristal. Rincian ini ditunjukkan kepada PO sebelum disetujui.
- Masa tunggu ulang tahun tetap `MASA_TUNGGU_ULTAH`. Satuan hitungnya belum diputuskan.
- Keterangan parameter `PELUANG_TANPA_KIT` di Bab 06 ikut menyebut pekerjaan graf.

## Pemeriksaan benturan

- OQ-086: GAME-445 membatasi level, bukan EXP. GAME-450 hanya menahan EXP sebelum lulus. Keduanya tidak berbenturan dengan EXP yang terus disimpan.
- GAME-239 hanya mengizinkan latihan sebelum Legendary. Pemain Legendary tetap memperoleh EXP dari `work`, pekerjaan, quest dan sumber profesi lain, tetapi tidak dari latihan. Aturan ini tidak diubah.
- OQ-080: batas jumlah perbaikan mandiri sudah ada di GAME-177. Perbaikan oleh profesi mengembalikan jatah itu menurut GAME-179. Rusak total tetap mengikuti GAME-182.
