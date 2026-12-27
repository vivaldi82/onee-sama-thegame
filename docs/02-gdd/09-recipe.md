# Bab 09 · Recipe

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Resep menentukan masukan dan hasil setiap cabang. Pemetaan mengikuti [OS-LOOP-002](../01-product/OS-LOOP-002_Job-Ecosystem-Map.md#masukan-hasil-dan-konsumen) (OQ-027).

## Aturan inti

GAME-321 Setiap resep dasar menghasilkan kategori untuk konsumen yang sama dengan cabangnya tanpa masukan barang. Resep lintas profesi dan lanjutan memakai kedua jalur yang ditentukan di bawah (OQ-027).

GAME-322 Tambang logam memakai barang habis pakai Peracikan ekstraktan dan struktur Konstruksi tambang untuk menghasilkan bahan mentah bagi Blacksmith.

GAME-323 Tambang kristal memakai barang habis pakai Peracikan ekstraktan dan struktur Konstruksi tambang untuk menghasilkan bahan mentah bagi Jewelcraft.

GAME-324 Tempa presisi memakai bahan mentah Tambang logam dan struktur Konstruksi bengkel untuk menghasilkan perlengkapan bagi Jewelcraft.

GAME-325 Tempa industri memakai bahan mentah Tambang logam dan struktur Konstruksi bengkel untuk menghasilkan perlengkapan bagi Alchemy.

GAME-326 Pemurnian mineral memakai bahan mentah Tambang kristal dan perlengkapan Tempa presisi untuk menghasilkan bahan olahan bagi Alchemy.

GAME-327 Pemotongan kristal memakai bahan mentah Tambang kristal dan perlengkapan Tempa presisi untuk menghasilkan bahan olahan bagi Builder.

GAME-328 Peracikan pengikat memakai perlengkapan Tempa industri dan bahan olahan Pemurnian mineral untuk menghasilkan barang habis pakai bagi Builder.

GAME-329 Peracikan ekstraktan memakai perlengkapan Tempa industri dan bahan olahan Pemurnian mineral untuk menghasilkan barang habis pakai bagi Miner.

GAME-330 Konstruksi tambang memakai bahan olahan Pemotongan kristal dan barang habis pakai Peracikan pengikat untuk menghasilkan struktur bagi Miner.

GAME-331 Konstruksi bengkel memakai bahan olahan Pemotongan kristal dan barang habis pakai Peracikan pengikat untuk menghasilkan struktur bagi Blacksmith.

GAME-332 Tahap hasil mengikuti pekerjaan yang diselesaikan. Memakai masukan lanjutan pada resep lintas profesi tetap menghasilkan tahap lintas profesi (GAME-121, GAME-126–127).

GAME-333 Resep memerlukan `JUMLAH_MASUKAN` per jalur dan menghasilkan `JUMLAH_HASIL` sesuai cabang. Tambahan di luar jumlah itu hanya berasal dari efek Alchemy GAME-402 dan bonus kejadian GAME-232. Barang tahan lama hanya aus sesuai Bab 05 (USULAN, OQ-055).

GAME-334 Setiap profesi membuat spesialti dengan kedua pemasoknya (OQ-036). Resep memakai pasangan masukan lintas profesi di atas dan menghasilkan spesialti sebagai satu-satunya jenis keluaran (USULAN).

GAME-335 Perbaikan oleh profesi menghabiskan bahan profesi lain (OQ-035). Untuk kedua jenis perlengkapan, Blacksmith memakai bahan mentah Tambang logam. Untuk kedua struktur, Builder memakai bahan olahan Pemotongan kristal dan barang habis pakai Peracikan pengikat (pilihan bahan USULAN).

## Aturan tepi

GAME-336 Level profesi tepat pada `LEVEL_RESEP` memenuhi syarat level. Resep dasar tersedia sejak pemilihan profesi dan resep ujian tersedia sebelum tahap yang diujikan terbuka (USULAN, Bab 12).

GAME-337 Perbaikan mandiri mengikuti batas Bab 05 tanpa memakai resep perbaikan profesi (USULAN, CR-001).

## Kondisi kegagalan

GAME-338 Kekurangan pada satu jalur menggagalkan resep meskipun jalur lain berlebih (GAME-213).

GAME-339 Level di bawah syarat atau tahap yang belum terbuka menggagalkan resep biasa tanpa perubahan stok (USULAN).

## Interaksi dengan sistem lain

GAME-340 Hasil dasar dapat memasok resep lintas profesi. Resep lanjutan memerlukan setiap unit dari tahap lintas profesi atau lanjutan buatan pemain lain (OQ-027, OQ-029).

GAME-341 Spesialti, perbaikan dan penggabungan tidak menghasilkan bukti kerja ujian Bab 18 (USULAN).

## Anti-exploit

GAME-342 Pemeriksaan pembuat mencakup setiap bagian tumpukan. Satu unit buatan pelaksana menggagalkan seluruh resep lanjutan (GAME-090, OQ-029).

GAME-343 Dua resep yang bersaing atas masukan terakhir tidak dapat sama-sama menghabiskannya (GAME-093).

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Bahan mentah dan olahan | Miner dan Jewelcraft | Resep konsumen dan perbaikan oleh profesi |
| Barang habis pakai | Alchemy | Penambangan, pembangunan dan usulan perbaikan struktur |
| Perlengkapan dan struktur | Blacksmith dan Builder | Kerusakan total atau penggabungan |
| Spesialti | Resep kedua pemasok tiap profesi | Aktivasi di Bab 11 (USULAN) |

## Balancing assumption

Uji urutan dasar, lintas profesi dan lanjutan mulai dari pasar kosong. Bandingkan kebutuhan pengganti dengan bahan perbaikan setelah level maksimal (RSK-018, RSK-019).

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `JUMLAH_MASUKAN` | Unit per jalur per resep | Frekuensi konsumsi dan penggunaan berulang per sesi |
| `JUMLAH_HASIL` | Unit per produksi | Permintaan konsumen dan pasokan pengganti di Phase 7 |
| `LEVEL_RESEP` | Level profesi per resep | Urutan pembukaan tahap dan akses ujian Bab 12 |

## OPEN QUESTION

OPEN QUESTION: Jumlah dan level belum ditetapkan. Keberhasilan mengikuti OQ-055. OQ-044 mengatur pemulihan daya tahan.

```text
DIPUTUSKAN PO 2026-12-23: OQ-057 Bahan apa yang dihabiskan tiap resep perbaikan oleh profesi?
Context : OQ-035 menetapkan asal lintas profesi tanpa menentukan cabang.
Blocking: Selesai.
Putusan : Gunakan masukan yang habis saat produksi barang tersebut sesuai GAME-335.
Impact  : Permintaan perbaikan dapat melampaui pasokan untuk produksi baru.
```
