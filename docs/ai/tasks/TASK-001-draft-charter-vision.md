# TASK-001: Draft Project Charter dan Product Vision

- Dibuat oleh: Claude
- Tanggal: 2026-12-20
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: medium
- Status: Done

## Fase dan batas
Fase aktif: Phase 0. Batas: dilarang menulis bab GDD rinci, merancang tabel, memilih pustaka baru, atau menulis kode fitur (RULEBOOK §3). Tidak ada kode pada fase ini.

## Tujuan
Menyusun draft Project Charter (OS-CHT-001) dan Product Vision (OS-VIS-001) versi 0.1 dari jawaban PO, sesuai Phase 0 §E. Draft ini bahan review PO menuju Approved 1.0; AI tidak menyetujui apa pun.

## Dokumen input (baca, jangan diringkas ulang)
- `docs/00-project/OS-PLAYBOOK-001_v2.3.md` §1.4, §6.1, Phase 0 (§A–§Q)
- `docs/00-project/phase0-po-input.md` (jawaban PO; dibuat Claude setelah PO menjawab)
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md`
- `docs/00-project/OS-RSK-001_Risk-Register.md`

## Batasan
- Ikuti RULEBOOK. Informasi yang tidak ada di jawaban PO ditulis sebagai OPEN QUESTION (format RULEBOOK §4), bukan asumsi.
- Kode lama di Playbook §1.5 diabaikan (start fresh).
- Visi ditulis sebagai pengalaman pemain, bukan daftar fitur.
- Setiap success criteria punya cara ukur. Setiap non-goal punya alasan. Constraint dalam angka.
- Tandai eksplisit bagian visi yang bertentangan dengan constraint.
- OQ-001 sudah diputuskan PO (global + bonus server PO). OQ-012 s.d. OQ-016 terbuka: rujuk ID-nya di dokumen, jangan menjawabnya.
- Non-Goals ditulis sebagai usulan berlabel "USULAN — menunggu persetujuan PO", diturunkan dari jawaban PO (misalnya prioritas ship MVP), bukan dari selera AI.
- Jawaban PO Q1 sudah menyebut tujuan (topik obrolan, command interaktif antar pemain). Turunkan Problem Statement darinya; bila tetap kabur, ajukan 2–3 rumusan alternatif untuk dipilih PO.

## Output yang diharapkan
- `docs/00-project/OS-CHT-001_Project-Charter.md`: header §6.1, Problem Statement, Project Objectives (produk vs pembelajaran), Non-Goals (≥5 + alasan), Success Criteria (MVP / produk / kondisi berhenti), Initial Constraints, keputusan scope ekonomi (OQ-001) beserta alasan, ringkasan risiko teratas (rujuk OS-RSK-001).
- `docs/01-product/OS-VIS-001_Product-Vision.md`: header §6.1, Product Vision (satu paragraf + 3–5 kalimat penjelas), Target User, Product Identity, Design Philosophy (3–5 prinsip), Core Gameplay Concept.
- OPEN QUESTION baru: daftar di bagian Hasil; Claude memindahkannya ke OS-OQ-001.

## Kriteria selesai
- [x] Semua butir Phase 0 §K yang bisa dibuktikan dari dokumen tertulis terpenuhi atau ditandai OPEN QUESTION
- [x] Tidak ada fakta proyek yang dikarang
- [x] HANDOFF diperbarui

---

## Hasil (diisi Codex)
- Ringkasan: OS-CHT-001 dan OS-VIS-001 versi 0.1 Draft siap ditinjau Claude. Q1 dan Q9 cukup untuk merumuskan masalah berupa interaksi yang memicu percakapan berkelanjutan.
- Berkas berubah: `docs/00-project/OS-CHT-001_Project-Charter.md`, `docs/01-product/OS-VIS-001_Product-Vision.md`, `docs/ai/tasks/TASK-001-draft-charter-vision.md`, `docs/ai/HANDOFF.md`.
- Pemeriksaan Phase 0 §K: visi satu paragraf dengan empat kalimat penjelas, enam non-goal beralasan, tiga tingkat kriteria dengan usulan cara ukur, keputusan dan alasan OQ-001 tertulis. OS-RSK-001 berisi 15 risiko dalam 10 kategori. Anggaran dan waktu masih terbuka (C1, OQ-014). Pemahaman pembaca perlu diuji pada sesi peninjauan terpisah.
- OPEN QUESTION: OQ-012 s.d. OQ-016 tetap terbuka. Empat pertanyaan baru di bawah memakai penanda lokal sampai Claude memindahkannya ke OS-OQ-001. Status blocking di bawah adalah usulan berdasarkan Phase 0 §E, §K dan §O.
- Asumsi: tidak ada asumsi tambahan tentang aturan atau angka. Contoh interaksi, prinsip desain, non-goal dan cara ukur merupakan rumusan untuk ditinjau PO.
- Hal yang belum selesai / risiko: posisi situs dalam Charter (OQ-013), kapasitas (OQ-014), ukuran sukses dan kondisi berhenti (OQ-015), serta C1 dan C2 perlu diselesaikan sebelum G0. PO belum menyetujui dokumen atau meninjau OS-RSK-001 ke 0.5. TASK-001 selesai sebatas penyusunan draft.

### C1 — Biaya

```text
OPEN QUESTION: Berapa plafon biaya operasi per bulan dan dalam mata uang apa selama tahap lokal? Bagaimana mencatat anggaran AWS yang ditunda?
Context : Q8 menunda anggaran AWS. Phase 0 §K dan §O meminta batas biaya numerik.
Blocking: Ya (sebelum G0)
Options : Tetapkan batas lokal sekarang dan batas AWS sebelum perpindahan, atau tetapkan keduanya sekarang.
Impact  : Tanpa batas, PO tidak dapat menilai apakah biaya operasi masih terjangkau.
```

### C2 — Keterampilan dan pembelajaran

```text
OPEN QUESTION: Bagaimana PO ingin mengukur kemampuan JavaScript saat ini dan apakah pembelajaran JavaScript serta operasi AWS tetap dinilai?
Context : Q7–8 mendahulukan MVP dan mengesampingkan level JavaScript. Phase 0 §O meminta ukuran keterampilan kuantitatif.
Blocking: Ya (sebelum G0)
Options : Catat jumlah tugas yang dapat dilakukan mandiri sebagai gambaran kapasitas saja, atau gunakan juga sebagai dasar menilai kemajuan belajar.
Impact  : Perkiraan kapasitas dapat keliru atau target belajar dapat menunda rilis.
```

### V1 — Ukuran komunitas

```text
OPEN QUESTION: Berapa kisaran anggota dan pemain aktif per server yang dibayangkan untuk tahun pertama?
Context : Q2 memperkirakan 5 server. Phase 0 §E juga meminta ukuran server.
Blocking: Tidak
Options : Beri kisaran untuk kelompok teman yang dituju atau ukur saat uji kelompok pertama.
Impact  : Jumlah server saja tidak menunjukkan apakah tiap profesi berpeluang memiliki pemain.
```

### V2 — Batas persona

```text
OPEN QUESTION: Bahasa apa yang dipakai Onee-sama, apakah ia berperan sebagai administrator, dan ucapan apa yang dilarang bahkan untuk pelanggaran berat?
Context : Q4 mengizinkan nada tajam pada pelanggaran berat tanpa merinci batas atau bahasa.
Blocking: Tidak
Options : Pertahankan teguran formal pada semua tingkat atau bedakan nada untuk pelanggaran berat dengan batas eksplisit dari PO. PO menentukan bahasa dan peran.
Impact  : Teguran berisiko bertentangan dengan sosok yang mengayomi atau menyiratkan kewenangan yang belum disepakati.
```

## Review Claude (2026-12-20)
- C1, C2, V1, V2 dipindahkan ke OS-OQ-001 sebagai OQ-017, OQ-018, OQ-019, OQ-020; rujukan di kedua draft diganti.
- Ditambahkan prinsip Design Philosophy ke-5 dari jawaban PO Q9 (keseimbangan antarprofesi, tidak ada profesi "ampas"), yang terlewat di draft.
- Diperiksa: tidak ada angka ekonomi, tabel, atau kode; non-goal berlabel usulan; OQ-001 tertulis dengan alasan; konflik visi dengan batas ditandai. Belum terbukti: pemahaman pembaca dan seluruh kriteria subjektif §K (dinilai PO pada sesi terpisah).
