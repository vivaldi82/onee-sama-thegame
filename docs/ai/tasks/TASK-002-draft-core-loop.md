# TASK-002: Draft Core Loop Document dan Job Ecosystem Map

- Dibuat oleh: Claude
- Tanggal: 2026-12-21
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Status: Done

## Fase dan batas
Fase aktif: Phase 1 (Gate 0 GO WITH CONDITIONS 2026-12-21). Batas (RULEBOOK §3, Playbook Phase 1 §Batas): dilarang menetapkan angka final, merancang item spesifik, membuat tabel basis data, atau menulis kode. Resource hanya pada tingkat kategori.

## Tujuan
Menyusun draft 0.1 dua deliverable Phase 1 (Playbook Phase 1 §L) supaya PO bisa memutuskan Game Pillars dan Session Model, lalu meninjau dokumen untuk dinaikkan ke 1.0 menjelang Gate 1. Dokumen harus membuktikan butir Phase 1 §K dan §O yang bisa dibuktikan oleh analisis (loop tertutup, setiap profesi punya konsumen, tidak ada jalur bypass, lifecycle lima tahap), dan menyiapkan pilihan untuk butir yang menjadi wewenang PO (§H).

## Dokumen input (baca, jangan diringkas ulang)
- `docs/00-project/OS-PLAYBOOK-001_v2.3.md` bagian "PHASE 1 — GAME CONCEPT & CORE GAMEPLAY" (§A–§Q, termasuk prompt §J sebagai kerangka tugas) dan §6.1 (header metadata)
- `docs/01-product/OS-VIS-001_Product-Vision.md` (Approved 1.0): Design Philosophy, Core Gameplay Concept, Batas visi
- `docs/00-project/OS-CHT-001_Project-Charter.md` (Approved 1.0): Non-Goals, Lingkup ekonomi dan produk, Success Criteria
- `docs/01-product/phase1-exploration-notes.md`: arah PO atas lima keputusan §F. Sejak Gate 0 GO, ini input yang dipakai; perlakukan sebagai arah PO, bukan usulan AI.
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md`: OQ-002, OQ-003, OQ-004, OQ-006, OQ-012, OQ-013, OQ-016, OQ-019, OQ-021
- `docs/00-project/OS-RSK-001_Risk-Register.md`: RSK-002, RSK-005, RSK-006, RSK-015, RSK-017

## Batasan
- Ikuti RULEBOOK. Hal yang tidak ada di dokumen ditulis sebagai blok OPEN QUESTION (format RULEBOOK §4) dengan ID sementara `OQ-NEW-1`, `OQ-NEW-2`, dst. Claude yang memberi ID final dan memindahkannya ke register.
- Profesi tetap lima: Miner, Blacksmith, Jewelcraft, Alchemy, Builder. Sistem yang direncanakan: leveling, gambling, marriage, housing (dengan pencurian), marketplace, quest, achievement, event (Playbook Phase 1 §D), ditambah keputusan PO: situs pemain dengan profil/store/lelang (OQ-013, OQ-021), penyeimbang profesi sepi (OQ-016), energi harian+mingguan. Jangan menambah profesi atau sistem lain.
- Tanpa angka: tidak ada besaran energi, durasi cooldown, jeda pindah profesi, besaran bonus, harga, atau peluang. Pengecualian satu-satunya: alternatif Session Model wajib dinyatakan kuantitatif (sesi per hari, menit per sesi, aksi bermakna per sesi) sesuai §K, dan ditandai sebagai USULAN untuk dipilih PO.
- Game Pillars adalah wewenang PO (§H). Tulis 3–4 kandidat pilar sebagai USULAN, masing-masing dengan alasan dari Vision/Charter, lalu petakan setiap sistem terhadap kandidat itu. Jangan menyatakan pilar sudah ditetapkan.
- Arah PO yang wajib tercermin: satu profesi aktif, progres profesi lain tersimpan tetapi tidak bisa dipakai, pindah berjeda beberapa hari; berganti profesi terus-menerus untuk mengambil bonus profesi sepi tidak boleh menguntungkan (catatan Claude no. 2 di exploration notes); pencurian opt-in, pemain baru terlindungi, rentang target menurut level dan upgrade rumah; gambling hiburan sampingan (posisi ekonomi tetap OQ-003, jangan diputuskan); endgame: maksimalkan profesi lain, lalu gengsi, koleksi achievement, kompetisi, event musiman.
- Ekonomi global lintas server (OQ-001). Sasaran minimal 2 pemain per profesi per server (OQ-019).
- Bahasa Indonesia baku, ringkas, tanpa kalimat pengisi. Kedalaman proporsional (RULEBOOK §7): Core Loop 1–4 halaman setara, Job Ecosystem cukup diagram + tabel + analisis bypass.

## Output yang diharapkan
- `docs/01-product/OS-LOOP-001_Core-Loop-Document.md` (header §6.1, Version 0.1, Status Draft, Owner Vivaldi): Core Gameplay Loop (kalimat + diagram Mermaid siklus tertutup), Reward Loop, Progression Loop (hari-1 vs hari-30 di luar angka), Resource Ecosystem tingkat kategori, Social Interaction, kandidat Game Pillars + pemetaan semua sistem (tandai sistem yang tidak mendukung pilar mana pun sebagai kandidat Post-MVP/ditolak), Player Lifecycle lima tahap (tabel: tahap, tujuan pemain, sistem yang dipakai), tiga alternatif Session Model (kuantitatif, dengan konsekuensi untuk ritme energi harian/mingguan, beban sistem, rasa permainan) dengan satu rekomendasi, Long-Term Engagement, uji terhadap Design Philosophy dan Non-Goals (tabel konflik), risiko desain (toksisitas pencurian, dominasi gambling, farming bonus lewat pindah profesi).
- `docs/01-product/OS-LOOP-002_Job-Ecosystem-Map.md` (header §6.1, Version 0.1, Status Draft): diagram Mermaid graf input-output lima profesi + sink; tabel per profesi (output kategori, konsumen, input lintas profesi); penelusuran tiap output sampai sink; daftar titik di mana sirkulasi bisa terputus atau di-bypass (termasuk lewat marketplace global, NPC/sistem, pindah profesi, akun ganda) beserta mitigasi konsep.
- Bagian "Hasil" di brief ini: ringkasan, daftar OQ-NEW, usulan risiko baru untuk OS-RSK-001 (jangan ubah register sendiri), asumsi.

## Kriteria selesai
- [x] Setiap profesi punya minimal satu konsumen untuk outputnya (ditunjukkan di tabel OS-LOOP-002)
- [x] Tidak ada jalur ke endgame tanpa profesi lain atau pemain lain, atau celahnya tercatat sebagai OPEN QUESTION
- [x] Lifecycle lima tahap dengan tujuan berbeda
- [x] Tiga alternatif Session Model kuantitatif
- [x] 3–4 kandidat pilar, semua sistem terpetakan
- [x] Tidak ada angka di luar Session Model; tidak ada item spesifik
- [x] HANDOFF diperbarui (Instruksi: brief TASK-002 dari Claude)

---

## Hasil (diisi Codex)
- Ringkasan: OS-LOOP-001 dan OS-LOOP-002 Draft 0.1 siap direview. Core Loop memuat siklus, reward, progresi, lima tahap lifecycle, empat kandidat pilar dan tiga model sesi. Rekomendasi Bersambung memberi teman waktu membalas antarsesi. Graf usulan menghubungkan semua profesi, tetapi belum membuktikan bahwa mitra harus orang lain.
- Berkas berubah: `docs/01-product/OS-LOOP-001_Core-Loop-Document.md`, `docs/01-product/OS-LOOP-002_Job-Ecosystem-Map.md`, `docs/ai/tasks/TASK-002-draft-core-loop.md`, `docs/ai/HANDOFF.md`.
- OPEN QUESTION untuk Claude (ID sementara): OS-LOOP-001 memuat OQ-NEW-1 (EXP dan hadiah sampingan) dan OQ-NEW-2 (batas tekanan sosial). OS-LOOP-002 memuat OQ-NEW-3 (kategori, masukan wajib dan pasar awal), OQ-NEW-4 (sink barang tahan lama), OQ-NEW-5 (kontribusi lintas pemain untuk endgame) dan OQ-NEW-6 (independensi akun). OQ-002, OQ-003, OQ-004, OQ-012, OQ-021 dan OQ-022 tetap terbuka.
- Usulan risiko baru untuk OS-RSK-001: rantai produksi macet saat pasar kosong atau pemasok absen (uji urutan mulai dan hilangkan tiap pemasok bergantian); permintaan Blacksmith dan Builder berhenti setelah pemain maksimal (uji penggantian tanpa pertumbuhan pemain); stok lintas masa aktif memungkinkan produksi mandiri tanpa akun ganda (uji perpindahan profesi dengan stok lama). Toksisitas, gambling dan eksploitasi bonus sudah tercakup dalam RSK-005, RSK-006 dan RSK-017.
- Asumsi: untuk uji graf saja, Miner dapat memulai pekerjaan dasar, masukan lanjutan wajib berasal dari profesi yang ditunjuk, struktur berguna tanpa housing, dan penggantian mengeluarkan barang lama. Pemicu EXP serta pola kehadiran pemain merupakan hipotesis, bukan keputusan PO. Tidak ada angka ekonomi baru.
- Bukti: pemeriksaan PowerShell atas Markdown mengonfirmasi metadata, tautan lokal, kolom tabel, lima tahap, tiga model kuantitatif dan enam blok OQ. Penelusuran panah produksi dari setiap profesi mencapai semua profesi lain dan sesuai dengan kolom masukan serta konsumen. Diagram diperiksa sebagai teks, tidak dirender (`mmdc` tidak tersedia).
- Hal yang belum selesai / risiko: Claude mereview dan memindahkan OQ serta usulan risiko ke register. PO memilih pilar dan model sesi, mengonfirmasi arah profesi serta batas sosial, dan menilai syarat ketergantungan. Ketertutupan ekonomi dan pencegahan bypass belum terbukti. Tidak ada perubahan register atau persetujuan gate.
