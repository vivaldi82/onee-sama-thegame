# CR-011 · Perlengkapan kerja untuk kelima profesi

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-011 |
| Tanggal Diajukan | 2026-12-31 |
| Pengaju | Claude, menurut keputusan PO atas hasil TASK-050 |
| Kelas | Major. Perubahan ini menambah penerima bahan terikat dan pembeli barang Builder. |
| Requested Change | Terapkan teks di bawah pada GAME-236, GAME-237 dan GAME-250. Sesuaikan catatan parameter `BAHAN_KIT`. |
| Reason | Kit saat ini hanya dapat dipakai Blacksmith dan Jewelcraft. PO ingin Builder menjual barang yang dibutuhkan semua profesi. |
| Affected Systems | Cerita `work`, barang tambahan Builder dan produksi lintas profesi. |
| Affected Documents | OS-GDD-001 dan OS-GDD-002 1.6 → 1.7, OS-GDD-003 1.1 → 1.2, Bab 06 dan 07. OS-LOOP-001 dan OS-LOOP-002 1.4 → 1.5. OS-SRS-001 (FR-007, FR-047) dan OS-RTM-001 1.0 → 1.1. |
| Affected Requirements | GAME-236, GAME-237, GAME-250. Tidak ada aturan baru. |
| Database Impact | Tidak ada jenis data baru. Bahan terikat kini mencakup enam jenis hasil dasar. Rancangannya menunggu Phase 6. |
| Economy Impact | Lihat Hasil simulasi dan Risiko. Tidak ada angka permainan yang ditetapkan. |
| Security Impact | Bahan tetap terikat pada akun. Resep barang tambahan Builder tidak boleh memakainya, supaya kit tidak ikut membiayai pembuatan kit. |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Belum ada rilis. |
| Decision | Approved |
| Decision Date | 2026-12-31 |
| Decision Rationale | PO menyetujui arahnya pada 2026-12-31 15:20 UTC+9: "terkait perlengkapan kerja bisa dilanjut, lapak dagang kalau memang tidak efektif, tidak perlu di implementasikan". Teks di bawah disetujui pada 15:33: "CR-011 saya setuju, [...]". |
| Related ADR | — |
| Implemented In | Dokumen pada 2026-12-31: GDD dan Rule Index 1.7, OS-GDD-003 1.2, kedua Loop 1.5, SRS dan RTM 1.1. Belum ada implementasi bot. |

## Perubahan teks

| Aturan | Sekarang | Usulan |
|---|---|---|
| GAME-236, pemakai kit | "Blacksmith atau Jewelcraft boleh menghabiskan satu kit" | "Pemain dari setiap profesi boleh menghabiskan satu kit" |
| GAME-236, jenis bahan | "Blacksmith mendapat Tambang logam dan Jewelcraft mendapat Tambang kristal." | "Jenis bahannya mengikuti profesi saat pekerjaan asal: Miner mendapat Peracikan ekstraktan, Blacksmith Tambang logam, Jewelcraft Tambang kristal dan Alchemy Pemurnian mineral. Builder memilih Pemotongan kristal atau Peracikan pengikat sebelum undian." |
| GAME-236, kalimat akhir | "Profesi lain serta pemain tanpa kit tetap mendapat kedua pilihan biasa" | "Pemain tanpa kit tetap mendapat kedua pilihan biasa" |
| GAME-237 | — | Tambahan: "Bahan ini tidak dapat dipakai pada resep barang tambahan Builder GAME-344." |
| GAME-250 | "Pada Miner, `work` dan ceritanya hanya memberi uang dan EXP secara keseluruhan, tanpa bahan atau kit" | "Pada Miner, `work` hanya memberi uang dan EXP. Bahan hanya mungkin dari cerita dengan kit menurut GAME-236" |
| `BAHAN_KIT`, dasar penurunan | "Uji penggantian penjualan Miner" | "Uji penggantian penjualan pemasok tiap jenis bahan" |

Ketentuan lain tetap: kit habis walaupun gagal, bahan tidak dapat dijual atau diserahkan, dan bahan hanya untuk produksi lintas profesi pemiliknya. Kit tetap tidak berlaku pada cerita pekerjaan graf.

## Hasil simulasi

Sumber: [TASK-050](../ai/tasks/TASK-050-simulasi-lapak-dan-perlengkapan.md), skenario K (kit lima profesi tanpa lapak dan tanpa batas penawaran), 40 pasar berisi 50 dan 100 pemain selama lima pekan. Pembandingnya versi pertama tanpa perubahan ini.

| Ukuran | Hasil |
|---|---|
| Pasar sehat | 40/40, sama dengan pembanding |
| Profesi yang membeli kit | Kelima profesi di 40/40 pasar |
| Kit laku | 98% |
| Untung pembeli per kit, tanpa menilai EXP | Rata-rata +1,24 dengan harga 2, positif di 40/40 pasar |
| Barang terjual per Builder | 35,0 menjadi 46,4. Omzetnya tetap |
| Barang terjual per Jewelcraft | 60,9 menjadi 57,9 (turun sekitar 5%) |
| Barang terjual per Alchemy | 61,5 menjadi 59,3 (turun sekitar 3%) |
| Miner dan Blacksmith | Hampir tidak berubah |

## Risiko

- Jewelcraft dan Alchemy kehilangan sebagian penjualan karena bahan kit menggantikan pembelian. Besarnya bergantung pada `BAHAN_KIT`, `PELUANG_KEJADIAN` dan harga kit, yang ditetapkan di Phase 7.
- Simulasi memberi Builder kedua jenis bahan bergantian. Pilihan bebas pada usulan ini belum diuji.
- Simulasi juga mengubah harga dan jumlah kit per resep. Keuntungan pembeli bukan hanya akibat perluasan ke lima profesi.
- Pada pasar 10 pemain, hasilnya tidak stabil. PO sudah menerima batas ini.
