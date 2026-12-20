# ONEE-SAMA MASTER DEVELOPMENT PLAYBOOK
# PASS 4-R3 — TARGETED RE-VERIFICATION ATAS v2.4

> Prompt ini dijalankan **sesudah Pass 3.3 selesai**. Yang diverifikasi adalah v2.4 hasil Pass 3.3, bukan v2.3.

## Peran dan tujuan

Bertindak sebagai verifier independen dengan keahlian SDLC governance, technical documentation control, dan configuration management.

Verifikasi secara **tertarget** bahwa **OS-PLAYBOOK-001 v2.4 Final Baseline Candidate** menutup temuan **VER-P4-R2 (R2-01 sampai R2-10)** sesuai keputusan Product Owner, tanpa membuka ulang temuan yang sudah tertutup. Tujuannya adalah memberi rekomendasi akhir kepada Product Owner tentang persetujuan baseline.

Pass ini **bukan** audit dari nol, **bukan** remediasi, dan **bukan** persetujuan baseline. Jangan mengubah playbook.

## Independensi

Pass 3.1, VER-P4-R1, Pass 3.2, VER-P4-R2, dan pemeriksa internalnya dijalankan oleh asisten AI dari keluarga model yang sama. Bila memungkinkan, pass ini dijalankan oleh manusia atau model dari keluarga lain (§10.5). Nyatakan identitas pelaksana. Jangan memakai kesimpulan REM-P3.3 sebagai bukti; setiap klaimnya harus dicocokkan ke teks v2.4.

## Dokumen masukan

Wajib:
1. Playbook v2.4 Final Baseline Candidate. MD5-nya sama dengan yang tercatat di REM-P3.3, atau sama dengan MD5 pada entri serah-terima arsip CR-004 bila PO menyimpan ulang berkas di Word.
2. Pass 3.3 Remediation Report (REM-P3.3).
3. Isian keputusan Product Owner yang dipakai Pass 3.3 (bagian "Keputusan Product Owner" pada prompt Pass 3.3), lengkap dengan tanggal.
4. Arsip CR: OS-PLAYBOOK-001-CR-001.md sampai CR-004.md.
5. VER-P4-R2 — MD5 `87d94cb7b82c6469d85cf3a18805f999`.
6. Playbook v2.3 yang menjadi dasar Pass 3.3 (MD5 sesuai jawaban PO no. 1), sebagai pembanding diff.

Opsional: REM-P3.2, Playbook v2.2, VER-P4-R1, REM-P3, GDD proyek nyata.

Cocokkan MD5 setiap berkas. Berkas kandidat yang MD5-nya tidak tercatat di REM-P3.3 maupun di entri serah-terima adalah temuan pemblokir.

## Aturan konvergensi

Siklus remediasi dan verifikasi sudah berjalan tiga kali. Agar siklus ini berakhir:

- **Cakupan uji utama** terdiri dari R2-01 sampai R2-10, jawaban PO, perubahan CR-004, dan regresi di lokasi yang disentuh CR-004.
- **Di luar cakupan itu**, lakukan sapuan otomatis. Temuan baru hanya boleh diklasifikasikan **Pemblokir** bila memenuhi salah satu kriteria berikut:
  - sebuah gate tidak dapat dijalankan seperti tertulis;
  - ada keputusan yang dipakai tanpa bukti PO;
  - ada perubahan tanpa traceability.
- **Temuan lain dicatat sebagai residual P2/P3** dan diusulkan menjadi Change Request biasa sesudah baseline. Temuan residual tidak membuat keputusan menjadi CONDITIONAL.

## Prinsip verifikasi

- Bedakan keputusan PO yang terdokumentasi, usulan verifier sebelumnya, interpretasi pelaksana remediasi, dan penilaian Anda sendiri. Isian keputusan PO bertanggal pada prompt Pass 3.3 diperlakukan sebagai bukti primer.
- Jangan menetapkan angka ekonomi, kewajiban hukum, atau keputusan produk baru. Jangan menyatakan OQ terbuka sebagai selesai.
- Pakai skema lokasi yang sama dengan VER-P4-R2 ([Pn] dan [Tn.rm]) disertai kutipan teks pendek. Bila penomoran bergeser karena penyimpanan ulang Word, jelaskan koreksinya.
- Jangan menulis "baseline approved".

## Pekerjaan wajib

1. **Identitas artefak (R2-01).** MD5 kandidat cocok dengan catatan. Perubahan di luar teks badan (Daftar Isi, header, core.xml, app.xml, paket) tercatat di log REM-P3.3 atau di entri serah-terima.
2. **Status R2-01 sampai R2-10.** Beri tepat satu status per ID: **VERIFIED CLOSED / PARTIALLY CLOSED / OPEN / UNVERIFIABLE**, dengan bukti teks v2.4 dan hasil "Uji ulang" sesuai VER-P4-R2.
3. **Keputusan PO.** Untuk setiap jawaban no. 1–10, periksa bahwa v2.4 dan arsip CR menerapkannya persis. Penerapan yang melampaui jawaban PO dicatat sebagai temuan. Butir yang belum diputuskan PO tidak boleh tampil sebagai keputusan.
4. **CR-004 dan arsip.**
   - Formulir CR-004 memuat seluruh field §7.3, dan jumlah entri per child cocok dengan log.
   - Berkas CR-001 sampai CR-004 lengkap 20 field, dengan status per child.
   - Seluruh CR tetap Proposed, atau sesuai keputusan PO bila PO sudah memutuskan.
   - Jalur arsip konsisten dengan §5.1 dan Lampiran B.
5. **Regresi.** N-01 sampai N-23 dan P4-01 sampai P4-13 serta AUD-SOT-002 yang sudah VERIFIED CLOSED di VER-P4-R2 tetap tertutup. Fokuskan pemeriksaan pada lokasi yang disentuh CR-004.

## Verifikasi independen (tertarget)

1. **Diff dua arah v2.3 → v2.4.** Setiap perubahan cocok dengan log REM-P3.3, termasuk tabel, header, metadata, Daftar Isi, paragraf kosong, format, dan anggota paket. Perubahan di luar log adalah cacat.
2. **Walk-through Gate 5–6, langkah 5–7.** Termasuk skenario pemilik menolak pada langkah 6 dan kelas OS-SEC-006 sesuai jawaban PO no. 8. Tidak boleh ada 1.0 yang diwajibkan sebelum proses yang memberikannya.
3. **Simulasi OQ terdampak:**
   - G3 dengan housing Post-MVP dan OQ-004 terbuka;
   - titik masuk gambling sesuai jawaban no. 4, termasuk pekerjaan tanpa langkah pembuka sebelum dan sesudah G10;
   - G2, G3, dan G7 dengan OQ-011 terbuka dan tertutup;
   - G7 dengan OQ-010 ditutup di Phase 12.

   Tidak boleh ada konflik dengan PD-01.
4. **Sapuan pola:** "sumber tunggal", "0.x", "0.9.n", "keputusan OQ-010", "acuan", "housing", "langkah pembuka", "titik masuk", setiap istilah baru CR-004, serta "35%"/"5%" dan "baseline approved".
5. **Batas yang wajib dipertahankan:** 19 fase, A–Q, Gate 0–10, §4.1, PD-01/PD-02, OQ-005/006/007, tenggat OQ-008/009a/009b/010, dan v2.0 sebagai baseline terakhir yang disetujui.
6. **Kualitas dokumen:** metadata konsisten dengan v2.4. Bila Microsoft Word tersedia, periksa Daftar Isi dan pagination; bila tidak, tulis UNVERIFIABLE beserta alat yang dipakai.

## Keluaran

**Pass 4 Re-Verification Report atas v2.4 (OS-PLAYBOOK-001-VER-P4-R3)** dalam DOCX, memuat:
- identitas, pelaksana, dan tabel MD5;
- keputusan dan alasannya;
- status R2-01 sampai R2-10, satu baris per ID;
- tabel penerapan keputusan PO no. 1–10;
- hasil pemeriksaan CR-004 dan arsip CR;
- hasil regresi;
- hasil keenam verifikasi di atas;
- temuan baru (ID R3-xx) dengan kelas, Sisi A/Sisi B, akibat, perubahan minimum, dan uji ulang;
- klaim REM-P3.3 yang terbantah;
- **daftar residual yang diusulkan menjadi CR sesudah baseline**;
- pertanyaan untuk PO, bila masih ada;
- batas pemeriksaan.

Akhiri dengan tepat satu keputusan yang didukung bukti:
- **RECOMMENDED FOR BASELINE APPROVAL** — tidak ada pemblokir dan tidak ada butir wajib yang terbuka; residual tercatat sebagai usulan CR sesudah baseline. Persetujuan tetap wewenang Product Owner.
- **CONDITIONAL — TARGETED REMEDIATION REQUIRED** — masih ada pemblokir atau butir wajib yang dapat ditutup dengan perubahan teks terbatas. Sebutkan butirnya secara persis.
- **NO-GO** — masalahnya menuntut perubahan struktural atau keputusan produk baru.

Tegaskan bahwa pass ini tidak mengubah playbook dan tidak memberikan persetujuan baseline: v2.0 tetap baseline terakhir yang disetujui sampai Product Owner memutuskan.
