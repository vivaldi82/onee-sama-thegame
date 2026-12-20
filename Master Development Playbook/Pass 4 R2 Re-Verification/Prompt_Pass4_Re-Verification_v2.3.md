# ONEE-SAMA MASTER DEVELOPMENT PLAYBOOK
# PASS 4 — INDEPENDENT RE-VERIFICATION ATAS v2.3

## Peran dan tujuan

Bertindak sebagai verifier independen dengan keahlian SDLC governance, software architecture, game systems design, technical documentation control, dan configuration management.

Verifikasi ulang **OS-PLAYBOOK-001 v2.3 Final Baseline Candidate** terhadap temuan **Pass 4 Re-Verification atas v2.2 (OS-PLAYBOOK-001-VER-P4-R1)** dan klaim **Pass 3.2 Remediation Report (OS-PLAYBOOK-001-REM-P3.2)**. Tujuannya adalah menilai apakah v2.3 layak direkomendasikan kepada Product Owner untuk persetujuan baseline.

Pass ini **bukan** remediasi, **bukan** audit baru dari nol, dan **bukan** persetujuan baseline. Jangan mengubah playbook. Persetujuan baseline tetap wewenang Product Owner.

## Independensi

REM-P3.2 dan pemeriksa internalnya berasal dari asisten AI dengan keluarga model yang sama dengan pelaksana Pass 3.1 dan VER-P4-R1. Bila memungkinkan, pass ini dijalankan oleh manusia atau model dari keluarga lain (§10.5). Nyatakan identitas pelaksana di laporan. Bila pelaksana berasal dari keluarga model yang sama, tulis hal itu sebagai batas pemeriksaan, dan jangan memakai kesimpulan REM-P3.2 sebagai bukti.

## Dokumen masukan

Wajib:
1. Playbook v2.3 Final Baseline Candidate — MD5 `ddffb910c5cb366946b11e072e213cfe`
2. Pass 3.2 Remediation Report (REM-P3.2) — MD5 `387cc5a2eaf92f087e00f1d4f9272654`
3. Playbook v2.2 Final Baseline Candidate — MD5 `6f06ebfa950b235e9082d0533a87321d` (pembanding diff)
4. Pass 4 Re-Verification Report v2.2 (VER-P4-R1) — MD5 `cfa23c35e03cafc922c4dc39d2fd3625`
5. Pass 3.1 Remediation Report (REM-P3.1) — MD5 `e9d255bdfe6d5642dedbd12084ce8599`
6. Pass 4 Baseline Verification Report v2.1 (VER-P4) — MD5 `02abc7a689e5d117932677d7be729747`

Opsional (bila tersedia): Playbook v2.0 dan v2.1, Pass 3 Report (REM-P3), Pass 2 Critical Audit (AUDIT-P2), serta artefak proyek nyata (GDD, register OS-OQ, skema Drizzle, docs/15-change-requests/).

Cocokkan MD5 setiap berkas dengan daftar di atas. Bila ada yang berbeda, laporkan sebagai temuan dan periksa apakah ada suntingan manual.

## Prinsip verifikasi

- Nilai dari **teks v2.3**, bukan dari kolom status REM-P3.2. Setiap klaim REM-P3.2 diperlakukan sebagai klaim yang harus dibuktikan.
- Bedakan dengan tegas: (a) keputusan Product Owner yang terdokumentasi, (b) usulan verifier sebelumnya, (c) interpretasi Pass 3.2 (I-1 sampai I-11), dan (d) penilaian Anda sendiri. Jangan memperlakukan (b), (c), atau (d) sebagai keputusan produk.
- Bila bukti keputusan hanya sekunder, tandai batas kepastiannya. Jangan menciptakan persetujuan baru.
- Kutip lokasi dengan skema yang sama dengan VER-P4-R1 dan REM-P3.2: [Pn] menghitung setiap paragraf badan, termasuk paragraf Daftar Isi dan isi kotak satu sel; [Tn.rm] menunjuk baris tabel, dengan kotak dihitung sebagai tabel. Sertakan kutipan teks pendek agar lokasi dapat dicari di Word.
- Jangan menetapkan angka ekonomi, kewajiban hukum, atau keputusan produk baru. Jangan menyatakan OQ yang masih terbuka sebagai selesai.
- Jangan menulis "baseline approved".

## Pekerjaan wajib

### 1. Status N-01 sampai N-23

Untuk setiap ID, beri tepat satu status: **VERIFIED CLOSED / PARTIALLY CLOSED / OPEN / UNVERIFIABLE**, dengan bukti teks v2.3 dan sisa masalah bila ada.

- **N-01 dan N-03** wajib diuji dengan skenario Anda sendiri, tidak hanya mengulang skenario REM-P3.2.
- **N-06, N-12, N-19** (remediasi sebagian): nilai apakah bagian yang ditunda meninggalkan kontradiksi normatif atau celah untuk meloloskan gate.
- **N-15**: periksa catatan REM-P3.2 bahwa klaim VER-P4-R1 "hanya benar sebagian".

### 2. Pemetaan P4-01–P4-13 dan AUD-SOT-002

Perbarui status setiap item. Untuk item yang sebelumnya VERIFIED CLOSED (P4-02, P4-06–P4-09, P4-13, AUD-SOT-002), lakukan uji regresi: pastikan perubahan CR-003 tidak membuka ulang masalahnya.

### 3. Keputusan Product Owner dan interpretasi Pass 3.2

- Periksa bukti Q5 dan Q6 (VER-P4-R1 §5.3 [T9.r1–r2]) dan cara v2.3 mencatatnya [P116], [P3111].
- Nilai apakah penerapan [P3112](1)–(5) masih berada dalam batas Q5(a), atau sudah menjadi keputusan produk baru.
- Nilai interpretasi **I-1 sampai I-11** satu per satu: *sesuai keputusan / melampaui keputusan tetapi dapat diterima / memerlukan keputusan PO / harus dicabut*. Beri perhatian khusus pada:
  - **I-1**: Phase 18 §Q sebagai titik masuk ketiga;
  - **I-3**: angka housing berstatus acuan sejak MVP Scope Baseline;
  - **I-4**: persetujuan 1.0 oleh pemilik dokumen, yang berfungsi seperti veto atas penutupan Gate 6;
  - **I-7**: OQ-011 dan tenggatnya;
  - **I-11**: tenggat "sebelum implementasi" untuk kondisi berstatus draf.

### 4. Perluasan cakupan dan butir yang ditunda

- Nilai **S-01** (kriteria G7 memakai Status Minimal bagian L) dan **S-02** (§9 tahap 1 untuk fitur web admin yang ditunda), serta seluruh tabel REM-P3.2 §10.1. Apakah masing-masing dapat diterima sebagai remediasi tertarget, atau melampaui mandat?
- Nilai **D-1 sampai D-8** (REM-P3.2 §10.2). Perhatian khusus:
  - **D-1**: kelas §4.3 untuk OS-SEC-006 dan risiko tidak dapat dinaikkan ke 1.0 saat Gate 6 ditutup;
  - **D-8**: endpoint Post-MVP berstatus draf di GWC Phase 8 [T89.r2] terhadap cakupan Q5, yang hanya menyebut Phase 6, 7, dan 10.

### 5. Change Request

- **CR-003**: semua field §7.3 terisi dan nilainya sah. Decision tetap Proposed. Jumlah entri per child cocok dengan Lampiran A (total 172 kaitan untuk 153 entri).
- **CR-001**: nilai §7.3 per child dan bukti tanggalnya. Nilai penjelasan REM-P3.2 tentang "tujuh child parsial": VER-P4 hanya melabeli enam sebagai Parsial, dan sembilan child ditautkan ke CR-002.
- **CR-002**: status per child tidak berubah.
- **Arsip**: §5.1 [P159] konsisten dengan Lampiran B [T212.r16], dan rujukan CR di seluruh dokumen memakai awalan OS-PLAYBOOK-001/.

## Verifikasi independen yang wajib dijalankan ulang

1. **Walk-through Gate 5–6.** Untuk setiap langkah, tampilkan versi dokumen saat dinilai, kriteria yang diperiksa, aktor yang memutuskan, kapan 1.0 berlaku, dan isi Gate Log. Simulasikan: GO, GO WITH CONDITIONS, NO-GO oleh approver G6, pemilik dokumen menolak pada langkah 6, dan G5 NO-GO. Daftar semua penyebutan "1.0" atau "baseline" untuk dokumen jendela di Phase 6–9, §4.3, §6, dan baris G5–G7. Tidak boleh ada 1.0 yang diwajibkan sebelum proses yang memberikannya.

2. **Simulasi Open Questions Register.** Jalankan G0–G10, rilis publik pertama, dan awal pekerjaan Post-MVP. Skenario wajib:
   - OQ-003 terbuka di Gate 1 dan Gate 5;
   - OQ-008 terbuka di Gate 5;
   - OQ-009a terbuka di Gate 6;
   - OQ-010 terbuka di Gate 7;
   - OQ-009b terbuka menjelang rilis publik;
   - pekerjaan gambling dimulai lewat masing-masing tiga titik masuk [P3112](1);
   - pekerjaan gambling dimulai **tanpa** langkah pembuka, sebelum dan sesudah G10;
   - housing ditempatkan di Post-MVP dengan OQ-004 terbuka.

   Tunjukkan hasil gate atau aktivitas untuk setiap skenario, dan pastikan tidak ada konflik dengan PD-01.

3. **Uji web admin.** Telusuri dari Phase 3 sampai DoR §11.1/§11.3, implementasi, dan Gate 8:
   - satu FR yang bersumber keputusan OQ-005/OQ-007;
   - satu fitur yang bersumber CR yang disetujui sebelum G8;
   - satu fitur yang bersumber CR sesudah G10 melalui §9 dan gate rilis Phase 18.

   Cari aturan yang masih memaksa GAME-### atau "aturan GDD" sebagai satu-satunya sumber.

4. **Sapuan konflik.** Periksa §1–§15, Phase 0–18, tabel §4.2, Lampiran A/C/F, register OQ, semua §J/§K/§L/§O/§P, dan rujukan silang. Selain aturan lama yang masih bertentangan, cari juga **konflik baru yang lahir dari teks CR-003**, misalnya istilah "langkah pembuka", "titik masuk", "kondisi angka Gate 5", "0.9.n", dan "Status Minimal". Sertakan tabel pola, jumlah kemunculan, dan penilaiannya.

5. **Diff dua arah v2.2 → v2.3.** Cocokkan setiap perubahan dengan Lampiran A REM-P3.2 (153 entri), termasuk tabel, header, core.xml, Daftar Isi (33 dari 46 nomor halaman), entri format 99 (shading), paragraf kosong, dan anggota paket .docx. Uji sampel lokasi v2.2/v2.3 di Lampiran A. Perubahan di luar log adalah cacat.

6. **Klaim keputusan.** Kutip sumber, tanggal, dan lokasi bukti Q5/Q6 serta setiap keputusan lain yang dipakai v2.3. Tandai batas kepastiannya.

7. **Klaim REM-P3.2 yang terbantah.** Buat tabel "Klaim REM-P3.2 → Fakta di v2.3" untuk setiap klaim yang tidak sesuai teks, termasuk hasil verifikasi internal dan status "diklaim tertutup".

8. **Kualitas dokumen.** Periksa metadata (sampul, Document Control, Riwayat Revisi, Cara Mengutip, kotak Status penggunaan, header, core.xml). Bila Microsoft Word tersedia: perbarui field Daftar Isi, periksa pagination, dan lakukan pemeriksaan visual. Bila tidak tersedia, tulis UNVERIFIABLE untuk butir Word dan sebutkan alat yang dipakai.

9. **Batas yang wajib dipertahankan.** Pastikan tetap utuh: lifecycle 19 fase, struktur A–Q, Gate 0–10, Source of Truth (§4.1), keputusan PD-01/PD-02 dan OQ-005/006/007, tenggat OQ-008, OQ-009a/b, dan OQ-010, tidak ada angka ekonomi baru (jumlah "35%" dan "5%" tidak berubah), serta v2.0 tetap tercatat sebagai baseline terakhir yang disetujui.

## Klasifikasi temuan baru

Beri ID baru (misalnya **R2-01**, **R2-02**, …) dan kelas:
- **Pemblokir**: gate tidak dapat dijalankan seperti tertulis, ada keputusan yang belum terbukti, atau ada perubahan tanpa traceability;
- **Wajib sebelum persetujuan**;
- **Residual P2/P3**.

Untuk setiap temuan, tulis Sisi A dan Sisi B (teks yang bertentangan beserta lokasinya), akibatnya, perubahan minimum yang diusulkan, dan uji ulang. Perubahan minimum adalah usulan, bukan keputusan.

## Keluaran

**Pass 4 Re-Verification Report atas v2.3** (Document ID usulan: OS-PLAYBOOK-001-VER-P4-R2) dalam DOCX, memuat:
- identitas, pelaksana, dan tabel MD5 dokumen masukan;
- keputusan dan ringkasan alasannya;
- matriks N-01–N-23, tepat satu baris status dan bukti per ID;
- status P4-01–P4-13 dan AUD-SOT-002, termasuk hasil uji regresi;
- penilaian I-1–I-11, S-01, S-02, dan D-1–D-8;
- hasil pemeriksaan CR-001, CR-002, dan CR-003;
- hasil kesembilan verifikasi di atas;
- temuan baru R2-xx;
- tabel klaim REM-P3.2 yang terbantah;
- pertanyaan untuk Product Owner, masing-masing dengan opsi dan akibatnya, tanpa memilihkan jawaban;
- batas pemeriksaan: independensi, cakupan baca, alat render, Word, dan artefak proyek nyata.

Akhiri dengan tepat satu keputusan yang didukung bukti:
- **RECOMMENDED FOR BASELINE APPROVAL** — tidak ada pemblokir, tidak ada butir wajib sebelum persetujuan yang terbuka, dan sisa masalah hanya residual yang dapat diterima. Keputusan persetujuan tetap milik Product Owner.
- **CONDITIONAL — TARGETED REMEDIATION REQUIRED** — ada pemblokir atau butir wajib yang dapat diperbaiki dengan perubahan teks terbatas tanpa mengubah lifecycle, struktur A–Q, Gate 0–10, angka ekonomi, atau keputusan produk.
- **NO-GO** — masalahnya menuntut perubahan struktural atau keputusan produk baru.

Tegaskan di akhir laporan bahwa pass ini tidak mengubah playbook dan tidak memberikan persetujuan baseline: v2.0 tetap baseline terakhir yang disetujui, dan v2.3 tetap Final Baseline Candidate sampai Product Owner memutuskan.
