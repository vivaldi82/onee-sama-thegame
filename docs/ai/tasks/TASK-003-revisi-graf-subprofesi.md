# TASK-003: Revisi Job Ecosystem dengan sub-profesi dan ketergantungan setara

- Dibuat oleh: Claude
- Tanggal: 2026-12-21
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Status: Done

## Fase dan batas
Fase aktif: Phase 1. Batas (RULEBOOK §3): dilarang menetapkan angka final, merancang item spesifik, membuat tabel basis data, atau menulis kode. Sub-profesi dan hasil hanya pada tingkat konsep dan kategori.

## Tujuan
Merevisi OS-LOOP-002 dan bagian terkait OS-LOOP-001 (naik ke 0.2) mengikuti arahan PO 2026-12-21:
1. Struktur Builder dipakai Miner (sudah diputuskan, pertahankan).
2. Setiap profesi punya sub-profesi agar loop ekonomi berkelanjutan tanpa ujung.
3. Seluruh profesi saling bergantung dan **tidak ada profesi yang posisinya lebih tinggi** dari yang lain.

Graf 0.1 menjadikan Miner pusat (semua jalur berawal dan kembali ke Miner, Miner konsumen utama Blacksmith/Alchemy/Builder). Itu bertentangan dengan butir 3. Revisi harus membuat ketergantungan setara: setiap profesi memasok minimal dua profesi lain dan membutuhkan masukan dari minimal dua profesi lain, dan tidak ada satu profesi yang bila dihapus mematikan lebih banyak profesi daripada yang lain (uji hapus profesi harus simetris atau mendekati, dengan penjelasan bila tidak).

## Dokumen input (baca, jangan diringkas ulang)
- `docs/01-product/OS-LOOP-001_Core-Loop-Document.md` (0.1, Game Pillars dan Session Model sudah ditetapkan PO; jangan diubah)
- `docs/01-product/OS-LOOP-002_Job-Ecosystem-Map.md` (0.1)
- `docs/01-product/phase1-exploration-notes.md` bagian "Arahan PO setelah Gate 0"
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md`: OQ-002 (diputuskan), OQ-025, OQ-026 (diputuskan), OQ-027, OQ-028, OQ-029
- `docs/00-project/OS-PLAYBOOK-001_v2.3.md` PHASE 1 §E, §K, §N
- `docs/01-product/OS-VIS-001_Product-Vision.md` Design Philosophy no. 5

## Batasan
- Lima profesi tetap. Sub-profesi adalah spesialisasi di dalam profesi, bukan profesi baru. Jangan menamai item spesifik. Nama sub-profesi boleh berupa label kerja sementara, ditandai USULAN.
- Pertimbangkan dan tulis sebagai OPEN QUESTION (ID sementara `OQ-NEW-7` dst.) hal yang hanya PO bisa jawab, minimal: berapa sub-profesi per profesi; apakah pemain memilih satu sub-profesi atau bisa memakai semua sub-profesi profesi aktifnya; aturan pindah sub-profesi dibanding pindah profesi (OQ-002); apakah sub-profesi masuk MVP atau sebagian Post-MVP (keputusan lingkup di Phase 4, cukup tandai dampaknya pada beban MVP dan RSK-001).
- Usulkan jawaban konsep untuk OQ-028 (sink barang tahan lama setelah progresi maksimal) dan OQ-029 (kontribusi pemain lain yang wajib menuju endgame) memanfaatkan sub-profesi; tandai USULAN untuk disetujui PO. OQ-025 (EXP) boleh diusulkan bila terkait langsung.
- Pertahankan arah PO lain: satu profesi aktif, pindah berjeda, pencurian/kompetisi boleh untung materi dengan batas (OQ-026).
- Tanpa angka. Bahasa Indonesia baku, ringkas.

## Output yang diharapkan
- `docs/01-product/OS-LOOP-002_Job-Ecosystem-Map.md` versi 0.2: diagram Mermaid baru (profesi dan sub-profesi, tanpa pusat tunggal), tabel per profesi/sub-profesi (masukan dari profesi mana, hasil kategori, konsumen), uji pasar kosong, uji hapus profesi simetris, tabel titik putus diperbarui, usulan OQ-028/OQ-029.
- `docs/01-product/OS-LOOP-001_Core-Loop-Document.md` versi 0.2: hanya bagian yang terdampak (contoh core loop yang kini berpusat Miner, Progression Loop, Long-Term Engagement, Resource Ecosystem). Bagian Game Pillars dan Session Model tidak diubah isinya.
- Bagian "Hasil" di brief ini.

## Kriteria selesai
- [x] Tidak ada profesi pusat: tiap profesi memasok ≥2 dan membutuhkan ≥2 profesi lain, dibuktikan dengan tabel
- [x] Uji hapus profesi menunjukkan dampak setara antarprofesi
- [x] Loop berkelanjutan: setiap kategori hasil berakhir di sink nyata, termasuk setelah progresi maksimal
- [x] Builder → Miner tetap ada
- [x] Tidak ada angka atau item spesifik
- [x] HANDOFF diperbarui (Instruksi: brief TASK-003 dari Claude)

---

## Hasil (diisi Codex)
- Ringkasan: OS-LOOP-001 dan OS-LOOP-002 Draft 0.2 siap ditinjau Claude. Setiap profesi memasok dan membutuhkan dua profesi lain. Penghapusan profesi mana pun menghentikan produksi lintas profesi kedua konsumen langsung dan menghambat pekerjaan lanjutan seluruh profesi yang tersisa. Builder tetap memasok Miner tanpa housing.
- Berkas berubah: `docs/01-product/OS-LOOP-001_Core-Loop-Document.md`, `docs/01-product/OS-LOOP-002_Job-Ecosystem-Map.md`, `docs/ai/tasks/TASK-003-revisi-graf-subprofesi.md`, `docs/ai/HANDOFF.md`.
- OPEN QUESTION: OQ-NEW-7 (jumlah spesialisasi), OQ-NEW-8 (akses), OQ-NEW-9 (perpindahan) dan OQ-NEW-10 (cakupan MVP di Phase 4, RSK-001) menunggu ID dari Claude. OQ-027 masih sebagian. Keausan akibat pemakaian (OQ-028) dan penggunaan wajib hasil pemain lain (OQ-029, terkait OQ-025) adalah usulan untuk PO.
- Usulan risiko baru: profesi yang tampak cukup ramai dapat kekurangan pemasok pada spesialisasi tertentu. Perluas uji RSK-018 dengan menghilangkan satu cabang saat profesi induknya tetap tersedia.
- Asumsi: setiap spesialisasi terwakili, hasil dasar bisa dibuat mandiri dan dipertukarkan, seluruh masukan pada tiap baris wajib untuk produksi lintas profesi. Uji hapus mengandaikan stok terkait habis dan tidak ada pengganti. Sink berlaku selama barang dipakai, termasuk setelah level maksimal.
- Bukti: pemeriksaan teks Mermaid mencocokkan seluruh panah dengan tabel spesialisasi, kategori masukan dan sink. Penelusuran dari tiap profesi menjangkau semua profesi dan hasil penghapusan cocok dengan setiap baris uji. Struktur tabel, blok OQ, tautan lokal dan LF lulus pemeriksaan. Hash Game Pillars, Session Model dan Social Interaction identik dengan versi awal. Tidak ada angka permainan baru atau item spesifik.
- Hal yang belum selesai / risiko: diagram diperiksa sebagai teks karena `mmdc` tidak tersedia. Daya beli awal, keseimbangan permintaan dan independensi akun (OQ-030) belum terbukti. Claude meninjau draf dan menyinkronkan register. Tidak ada keputusan gate atau perubahan register.
