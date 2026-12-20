# ONEE-SAMA MASTER DEVELOPMENT PLAYBOOK
# PASS 3.3 — TARGETED REMEDIATION AFTER PASS 4 RE-VERIFICATION v2.3 (VER-P4-R2)

## Peran dan tujuan

Bertindak sebagai SDLC governance lead, technical documentation controller, dan configuration management reviewer.

Lakukan remediasi tertarget terhadap **OS-PLAYBOOK-001 v2.3 Final Baseline Candidate** berdasarkan **Pass 4 Re-Verification Report atas v2.3 (OS-PLAYBOOK-001-VER-P4-R2)** dan **keputusan Product Owner pada bagian "Keputusan Product Owner" di bawah**.

Hasilnya adalah **v2.4 Final Baseline Candidate** dan laporan remediasi yang dapat diverifikasi secara tertarget oleh Pass 4-R3. Ini bukan persetujuan baseline, bukan audit baru, dan bukan kesempatan untuk memperbaiki hal di luar R2-01 sampai R2-10.

## Dokumen masukan

Wajib:
1. Playbook v2.3 Final Baseline Candidate — berkas sesuai jawaban PO no. 1:
   - berkas asli Pass 3.2, MD5 `ddffb910c5cb366946b11e072e213cfe`, atau
   - berkas simpan-ulang Word, MD5 `894d1c27338886392ad797426421568f`.
2. Pass 4 Re-Verification Report atas v2.3 (VER-P4-R2) — MD5 `87d94cb7b82c6469d85cf3a18805f999`
3. Pass 3.2 Remediation Report (REM-P3.2) — MD5 `387cc5a2eaf92f087e00f1d4f9272654`
4. Instruksi Pass 3.2 yang dinyatakan berlaku oleh PO (jawaban no. 2). Berkas yang dipakai pelaksana Pass 3.2 ber-MD5 `ca4d8b5f1eda12ea8d3355b6b5e96b17`.

Opsional: Playbook v2.2 (MD5 `6f06ebfa950b235e9082d0533a87321d`), REM-P3 (formulir asli CR-001), REM-P3.1, VER-P4-R1, dan GDD proyek nyata.

Cocokkan MD5 semua berkas. Bila ada yang berbeda dari daftar ini, catat dan jangan lanjutkan dengan berkas itu sebelum PO memilih.

## Keputusan Product Owner (diisi PO sebelum pass dijalankan)

Tanggal keputusan: ____________  Nama PO: Vivaldi Raditya Putra

Isian ini menjadi **bukti primer** keputusan PO untuk Pass 3.3 dan dicatat di arsip CR. Untuk setiap nomor, centang satu opsi atau tulis jawaban sendiri. Opsi diambil dari VER-P4-R2 bagian 11.

| No | Pertanyaan | Jawaban PO |
|---|---|---|
| 1 | Berkas kandidat v2.3 yang menjadi dasar Pass 3.3 (R2-01) | ☐ (a) asli `ddffb910…` ☐ (b) simpan-ulang Word `894d1c27…` |
| 2 | Konfirmasi Q5 opsi (a) dan Q6 opsi (a) tanggal 2026-09-25, serta instruksi Pass 3.2 yang berlaku (R2-03) | ☐ (a) Konfirmasi Q5(a) dan Q6(a); instruksi yang berlaku `ca4d8b5f…` ☐ (b) Konfirmasi Q5(a) dan Q6(a); instruksi yang berlaku `7b168246…` ☐ (c) Ubah jawaban Q5/Q6: ________ |
| 3 | Perlakuan angka housing bila MVP Scope Baseline menempatkannya di Post-MVP (I-3, R2-02) | ☐ (a) CR ke GDD saat Gate 3 memberi label draf Post-MVP ☐ (b) Titik lain, tetap lewat CR: ______ ☐ (c) Terima [P3112](4) dengan pengecualian eksplisit di §6/[P124] |
| 4 | Cakupan "desain rinci gambling sebagai fitur" (I-1, R2-05, D-8) | ☐ (a) Tiga titik masuk termasuk Phase 18 §Q; draf di fase lain tercakup Q5(a) ☐ (b) Hanya dua titik masuk; §Q tunduk pada §9 ☐ (c) Harfiah Phase 6, 7, 10 saja |
| 5 | Persetujuan kenaikan dokumen jendela ke 1.0 saat G6 ditutup (I-4, R2-06, N-06) | ☐ (a) Pemilik setiap dokumen, dengan veto atas penutupan G6 ☐ (b) Approver G6 saja ☐ (c) Tambahkan Game Designer sebagai approver G6 bila dokumen Phase 7 berubah |
| 6 | Tenggat OQ-011 (I-7, R2-04) | ☐ (a) Sebelum Gate 3 ☐ (b) Tetap Sebelum Gate 7; perluasan sesudah G3 lewat CR ☐ (c) Diputuskan sekarang: ______ |
| 7 | Interpretasi I-2, I-6, I-8 (S-01), I-9 (S-02), I-11 | ☐ (a) Terima semua ☐ (b) Tolak: ______ |
| 8 | Kelas §4.3 untuk OS-SEC-006 (D-1) | ☐ (a) Kelas Security ☐ (b) Kelas Runbook, dengan penanganan: ______ |
| 9 | Pencatatan status CR-001, CR-002, CR-003, dan CR baru saat keputusan baseline | ☐ (a) Diputuskan bersama persetujuan baseline, dicatat per CR ☐ (b) Diputuskan per child |
| 10 | GDD proyek nyata (Versi 1.0, 14 Sep 2026) | ☐ (a) Ditangani di register OS-OQ proyek saat Phase 2; playbook tidak diubah ☐ (b) Biarkan sampai Phase 2 dimulai |

Aturan:
- Bila sebuah nomor tidak diisi, jangan memutuskan atas nama PO. Biarkan teks terkait tidak berubah, catat butir itu sebagai "menunggu keputusan PO", dan nilai dampaknya terhadap kesiapan.
- Nomor 1 dan 2 wajib diisi. Tanpa keduanya, keputusan akhir pass ini adalah NOT READY.

## Batas perubahan

- Pertahankan lifecycle 19 fase, struktur A–Q, Gate 0–10, Source of Truth (§4.1), keputusan PD-01/PD-02 dan OQ-005/006/007, serta tenggat OQ-008, OQ-009a/b, dan OQ-010.
- Jangan menetapkan angka ekonomi, kewajiban hukum, atau keputusan produk baru. Jangan menyatakan OQ terbuka sebagai selesai, kecuali PO menutupnya pada isian di atas.
- Ubah teks **hanya** untuk R2-01 sampai R2-10 dan untuk menerapkan jawaban PO. Perbaikan lain yang ditemukan dicatat sebagai residual di laporan, bukan diterapkan. Pelajaran dari Pass 3.1 dan 3.2: setiap perluasan cakupan berisiko melahirkan cacat baru.
- Gunakan CR baru **OS-PLAYBOOK-001/CR-004**, terpisah dari CR-001 sampai CR-003. Seluruh CR tetap **Proposed** sampai PO memutuskan baseline.
- v2.0 tetap baseline terakhir yang disetujui. Hasil pass ini tetap **Final Baseline Candidate**. Jangan menulis "baseline approved".

## Pekerjaan wajib

1. **R2-01 — identitas artefak (pemblokir).**
   - Pakai berkas sesuai jawaban no. 1 sebagai dasar v2.4.
   - Catat di log setiap perubahan, termasuk yang di luar teks badan: Daftar Isi, header, core.xml, app.xml, dan anggota paket.
   - Laporan wajib mencantumkan MD5 berkas v2.4 final.
   - Tulis aturan serah-terima di laporan: bila PO membuka v2.4 di Word dan menyimpannya (misalnya untuk memperbarui Daftar Isi), PO mencatat entri serah-terima di arsip CR-004 sebelum Pass 4-R3. Entri itu memuat tanggal, alasan, dan MD5 baru. Sediakan templat entri tersebut.

2. **R2-02 — housing.** Terapkan jawaban no. 3. Pastikan tidak ada isi dokumen berstatus 1.0 yang berubah status tanpa CR. Bila langkah pembuka tetap berlaku untuk housing, sebutkan isinya secara eksplisit (menurunkan angka, simulasi, dan mencatat penutupan kondisi angka Gate 5).

3. **R2-03 — bukti keputusan.**
   - Catat konfirmasi PO (jawaban no. 2 dan no. 7) di arsip OS-PLAYBOOK-001-CR-003.md, lengkap dengan tanggal dan MD5 instruksi yang berlaku.
   - Ubah teks playbook hanya bila ada keputusan atau interpretasi yang ditolak.
   - Bila jawaban no. 2 adalah (b) atau (c), daftar setiap butir v2.3 yang menyimpang dari instruksi atau keputusan yang berlaku, lalu selaraskan.

4. **R2-04, R2-05, R2-06, D-1.** Terapkan jawaban no. 6, 4, 5, dan 8. Untuk R2-06 dengan jawaban (a), tambahkan pada kalimat penolakan [P122]: "; dokumen tetap berstatus Review dan revisinya berlanjut sebagai 0.9.n".

5. **R2-07 dan arsip CR.**
   - Buat berkas arsip OS-PLAYBOOK-001-CR-001.md sampai CR-004.md sesuai §5.1 [P159]. Setiap berkas memuat ke-20 field §7.3 dan status per child.
   - Lengkapi field CR-001 yang tidak ada di formulir asli: Affected Systems "Tidak ada (dokumen proses)" dan Decision Rationale "—", serta tambahkan awalan ID.
   - Catat cara pencatatan keputusan sesuai jawaban no. 9. Decision tetap Proposed.

6. **R2-08, R2-09, R2-10.** Terapkan perubahan minimum VER-P4-R2:
   - R2-08: "revisi 0.9.n" menjadi "revisi 0.x dan 0.9.n" di [P1417] dan [P3131]–[P3132].
   - R2-09: [P578] menjadi "… sebagai sumber penurunan requirement permainan (requirement web admin: keputusan OQ-005/OQ-007 atau CR yang disetujui)".
   - R2-10: [P1903] menjadi "… dan keputusan OQ-010 (bila sudah ditutup; bila belum, ditutup di fase ini sebelum Gate 7)".

7. **Jawaban no. 10.** Jangan mengubah playbook kecuali PO memintanya. Catat tindak lanjutnya di laporan.

8. **Metadata v2.4.** Perbarui sampul, Document Control (Version, Status, Last Updated, Related CR, Related Audit menambahkan VER-P4-R2 dan REM-P3.3), Riwayat Revisi (baris 2.3 "digantikan oleh 2.4"), Cara Mengutip, kotak Status penggunaan, header, dan core.xml.

## Verifikasi internal wajib (tertarget)

1. **Identitas artefak:** MD5 berkas dasar, MD5 v2.4 final, daftar anggota paket, dan perubahan di luar badan.
2. **Diff dua arah v2.3 → v2.4:** cocok dengan log, termasuk Daftar Isi, header, metadata, paragraf kosong, dan format. Perubahan di luar log adalah cacat.
3. **Uji ulang setiap R2-xx** sesuai kolom "Uji ulang" VER-P4-R2. Hasilnya tepat satu baris per ID.
4. **Simulasi terdampak:**
   - langkah 6 §3.2 dengan penolakan pemilik (bila R2-06 berubah);
   - G3 dengan housing Post-MVP dan OQ-004 terbuka;
   - titik masuk gambling sesuai jawaban no. 4;
   - G2, G3, dan G7 dengan OQ-011 terbuka dan tertutup;
   - G7 dengan OQ-010 ditutup di Phase 12.
5. **Sapuan pola:** "sumber tunggal", "0.x", "0.9.n", "keputusan OQ-010", "acuan", "housing", "langkah pembuka", ditambah setiap istilah baru CR-004.
6. **Regresi:** pastikan N-01 sampai N-23 dan P4-01 sampai P4-13 yang sudah VERIFIED CLOSED di VER-P4-R2 tidak terbuka kembali di lokasi yang disentuh CR-004.

## Keluaran

A. **OS-PLAYBOOK-001 v2.4 — Final Baseline Candidate** dalam DOCX, dengan MD5 tercatat.

B. **Pass 3.3 Targeted Remediation Report (OS-PLAYBOOK-001-REM-P3.3)** dalam DOCX, memuat:
- tabel keputusan PO yang dipakai, dikutip dari isian di atas dengan tanggal;
- matriks R2-01 sampai R2-10, tepat satu baris status dan bukti per ID;
- formulir CR-004 lengkap sesuai §7.3 dan status setiap child;
- daftar perubahan bernomor dengan lokasi v2.3/v2.4, child CR, dan alasan;
- hasil keenam verifikasi di atas;
- templat entri serah-terima (aturan R2-01);
- residual yang dicatat tetapi tidak diperbaiki;
- risiko residual yang spesifik.

C. **Arsip CR**: OS-PLAYBOOK-001-CR-001.md sampai CR-004.md, siap disimpan di docs/15-change-requests/playbook/.

Akhiri dengan tepat satu keputusan: **READY FOR TARGETED PASS 4 RE-VERIFICATION (R3)** atau **NOT READY**. Pilih NOT READY bila jawaban no. 1 atau no. 2 kosong, bila masih ada konflik gate, atau bila ada perubahan tanpa traceability.
