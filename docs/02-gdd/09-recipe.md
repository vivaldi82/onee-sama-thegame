# Bab 09 · Recipe

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Resep menentukan masukan dan hasil setiap cabang. Pemetaan mengikuti [OS-LOOP-002](../01-product/OS-LOOP-002_Job-Ecosystem-Map.md#masukan-hasil-dan-konsumen) (OQ-027).

## Aturan inti

GAME-321 Setiap resep dasar menghasilkan kategori untuk konsumen yang sama dengan cabangnya tanpa masukan barang. Resep lintas profesi dan lanjutan memakai kedua jalur cabangnya (OQ-027). Barang tambahan Builder hanya dibuat lewat resep tersendiri GAME-344 (USULAN, CR-005).

GAME-322 Tambang logam memakai barang habis pakai Peracikan ekstraktan dan struktur Konstruksi tambang untuk menghasilkan `JUMLAH_HASIL` unit bahan mentah bagi Blacksmith (USULAN, CR-005).

GAME-323 Tambang kristal memakai barang habis pakai Peracikan ekstraktan dan struktur Konstruksi tambang untuk menghasilkan `JUMLAH_HASIL` unit bahan mentah bagi Jewelcraft (USULAN, CR-005).

GAME-324 Tempa presisi memakai `JUMLAH_MASUKAN` unit bahan mentah Tambang logam dan struktur Konstruksi bengkel untuk menghasilkan perlengkapan bagi Jewelcraft (USULAN, CR-005).

GAME-325 Tempa industri memakai `JUMLAH_MASUKAN` unit bahan mentah Tambang logam dan struktur Konstruksi bengkel untuk menghasilkan perlengkapan bagi Alchemy (USULAN, CR-005).

GAME-326 Pemurnian mineral memakai `JUMLAH_MASUKAN` unit bahan mentah Tambang kristal dan perlengkapan Tempa presisi untuk menghasilkan bahan olahan bagi Alchemy (USULAN, CR-005).

GAME-327 Pemotongan kristal memakai `JUMLAH_MASUKAN` unit bahan mentah Tambang kristal dan perlengkapan Tempa presisi untuk menghasilkan bahan olahan bagi Builder (USULAN, CR-005).

GAME-328 Peracikan pengikat memakai perlengkapan Tempa industri dan bahan olahan Pemurnian mineral untuk menghasilkan barang habis pakai bagi Builder.

GAME-329 Peracikan ekstraktan memakai perlengkapan Tempa industri dan bahan olahan Pemurnian mineral untuk menghasilkan barang habis pakai bagi Miner.

GAME-330 Konstruksi tambang memakai bahan olahan Pemotongan kristal dan barang habis pakai Peracikan pengikat untuk menghasilkan struktur bagi Miner.

GAME-331 Konstruksi bengkel memakai bahan olahan Pemotongan kristal dan barang habis pakai Peracikan pengikat untuk menghasilkan struktur bagi Blacksmith.

GAME-332 Tahap hasil mengikuti pekerjaan yang diselesaikan. Memakai masukan lanjutan pada resep lintas profesi tetap menghasilkan tahap lintas profesi (GAME-121, GAME-126–127).

GAME-333 Tiap resep memakai `JUMLAH_MASUKAN` per jalur dan memberi `JUMLAH_HASIL` menurut resep dan tahap. GAME-322 dan GAME-323 mengatur hasil Miner, GAME-324 dan GAME-325 kebutuhan logam, GAME-326 dan GAME-327 kebutuhan kristal. GAME-328 sampai GAME-331 tetap memakai kedua jalur asal. Di luar hasil biasa hanya ada efek Alchemy GAME-402, bonus bengkel GAME-346 atau GAME-347 dan hadiah cerita GAME-232 yang dicatat terpisah. Barang tahan lama tetap mengikuti Bab 05 (OQ-055, USULAN, CR-005).

GAME-334 Setiap profesi membuat spesialti dengan kedua pemasoknya (OQ-036). Resep memakai pasangan masukan lintas profesi di atas dan menghasilkan spesialti sebagai satu-satunya jenis keluaran (USULAN).

GAME-335 Perbaikan oleh profesi menghabiskan bahan profesi lain (OQ-035). Untuk kedua jenis perlengkapan, Blacksmith memakai bahan mentah Tambang logam. Untuk kedua struktur, Builder memakai bahan olahan Pemotongan kristal dan barang habis pakai Peracikan pengikat (pilihan bahan USULAN).

GAME-344 Builder yang telah membuka produksi lintas profesi dapat memilih satu jenis barang GAME-157 per resep. Setiap resep memakai bahan Pemotongan kristal dan Peracikan pengikat sesuai GAME-330 dan GAME-331, termasuk bahan dasar yang sah. Hasilnya mencatat Builder pembuat dan tahap lintas profesi khusus perdagangan. Barang ini tidak memenuhi syarat masukan lanjutan GAME-127. Produksi ini terpisah dari pekerjaan graf, tanpa EXP, produksi massal, tambahan hasil atau hitungan target pekerjaan graf (USULAN, CR-005).

GAME-345 Pemain dari setiap profesi dapat memasang peningkatan bengkel pribadi hingga `BATAS_BENGKEL` per akun. Pemasangan tidak mensyaratkan rumah dan tidak menggantikan struktur GAME-183. Di batas maksimal, pemasangan berikutnya gagal tanpa konsumsi. Pergantian profesi atau server mempertahankan peningkatan, penghitung dan perawatan (USULAN, CR-005).

GAME-346 Sejak pemasangan, setiap resep graf biasa yang berhasil menambah penghitung jenis, cabang dan tahap hasil itu sebesar `JUMLAH_HASIL` biasa dikali tingkat peningkatan. Untuk setiap kelipatan `INTERVAL_BENGKEL`, terbitkan satu unit sejenis dan bawa sisa hitungan ke produksi berikutnya. Pisahkan tiap tingkat lanjutan. Abaikan hasil bonus, pembuatan spesialti, ujian, penggabungan dan resep GAME-344 saat menghitung (USULAN, CR-005).

GAME-347 Pada bengkel maksimal, hitung juga unit biasa seperti GAME-346 tanpa pengali untuk jenis, cabang dan tahap yang sama. Mulai `AMBANG_RAWAT`, pemilik boleh menghabiskan satu paket perawatan untuk menyiapkan satu tambahan pada resep berikutnya di kelompok itu. Jika GAME-346 memberi tambahan, perawatan tetap menunggu. Jika tidak, berikan satu unit, hapus kesiapan dan nolkan hitungan perawatan kelompok itu. Tolak aktivasi sebelum ambang atau selama masih siap (USULAN, CR-005).

GAME-348 Unit tambahan bengkel mengikuti jenis, tahap, tingkat dan pembuat hasil biasa. Untuk alat, terapkan mutu dan nomor seri per unit menurut GAME-141, GAME-142 dan GAME-296. Tambahan bukan pekerjaan baru dan tidak memberi EXP, undian kejadian, hitungan target, efek atau kemajuan penghitung lagi. Alchemy tetap dihitung sekali pada hasil biasa (USULAN, CR-005).

GAME-349 Produksi massal menerapkan GAME-346 sampai GAME-348 berurutan per resep seperti produksi tunggal. Periksa ruang untuk seluruh hasil setelah konsumsi. Jika tidak muat atau syarat lain gagal, batalkan seluruh aksi tanpa perubahan termasuk sisa penghitung, perawatan, daya tahan, bahan, energi dan nomor seri (USULAN, CR-005).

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
| Hasil tambahan | Bengkel pribadi dan perawatan | Pemakaian sama seperti hasil biasa, tanpa penggandaan penghitung |
| Barang tambahan Builder | Pemotongan kristal dan Peracikan pengikat | Kit, peningkatan, perawatan dan perabot mengikuti GAME-158 |

## Balancing assumption

Uji urutan dasar, lintas profesi dan lanjutan mulai dari pasar kosong. Bandingkan kebutuhan pengganti dengan bahan perbaikan setelah level maksimal (RSK-018, RSK-019).

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `JUMLAH_MASUKAN` | Unit per jalur per resep | Frekuensi konsumsi dan penggunaan berulang per sesi |
| `JUMLAH_HASIL` | Unit per produksi | Permintaan konsumen dan pasokan pengganti di Phase 7 |
| `BATAS_BENGKEL` | Tingkat per akun | Uji pendapatan Builder saat semua bengkel maksimal |
| `INTERVAL_BENGKEL` | Unit tertimbang per tambahan | Uji pasokan per tahap dan tingkat bengkel |
| `AMBANG_RAWAT` | Unit biasa sebelum perawatan | Uji frekuensi pembelian setelah maksimal |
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
