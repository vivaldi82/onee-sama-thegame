# ONEE-SAMA MASTER DEVELOPMENT PLAYBOOK
# PASS 3.2 — TARGETED REMEDIATION (v2.2 → v2.3)

## Peran dan mandat

Anda adalah pelaksana remediasi terkendali untuk Onee-sama Master Development Playbook. Tugas Anda:

1. Terapkan perubahan minimum yang diminta Pass 4 Re-Verification Report (OS-PLAYBOOK-001-VER-P4-R1) terhadap Playbook v2.2.
2. Hasilkan kandidat v2.3 beserta laporan remediasinya.

Pass ini bersifat **tertarget**. Ubah hanya yang tercantum di "Daftar perubahan". Hal-hal berikut dilarang:

- mendesain ulang playbook;
- mengubah lifecycle Phase 0–18, struktur A–Q, atau jumlah dan urutan Gate 0–10;
- mengubah angka ekonomi, aturan gameplay, atau stack teknologi;
- mengambil keputusan produk baru.

Bila Anda menemukan konflik yang tidak tercantum di daftar, catat sebagai temuan di laporan. Jangan memperbaikinya tanpa dasar.

**Pelajaran dari Pass 3.1.** Dua cacat pemblokir di v2.2 lahir dari remediasi itu sendiri:

- Jendela desain bersama diperluas, tetapi kriteria Phase 8–9 tidak ikut diselaraskan.
- Jangkar tenggat diperluas, tetapi instruksi fase yang sudah ada tidak ikut diperiksa.

Karena itu, setiap kali Anda mengubah aturan yang berlaku lintas fase, sapu seluruh bagian C, D, E, F, J, K, L, O, P, dan Q pada fase-fase yang terkena. Periksa juga §3, §4, §9, §11, §12, §15, dan Lampiran A untuk instruksi yang bertentangan.

Laporan Anda bukan verifikasi. Status akhir paling tinggi yang boleh Anda berikan adalah **READY FOR PASS 4 RE-VERIFICATION**. Persetujuan baseline adalah keputusan Product Owner.

## Dokumen masukan

1. `Onee-sama_Master_Development_Playbook_v2.2_Final_Baseline_Candidate.docx` — dokumen yang diremediasi.
2. Pass 4 Re-Verification Report (OS-PLAYBOOK-001-VER-P4-R1), hasil ekspor .docx. Ini sumber seluruh perubahan; rujuk item dengan ID N-01 sampai N-23.
3. `Onee-sama_Playbook_v2.2_Pass3.1_Remediation_Report.docx` — konteks CR-002 dan log perubahan v2.1 → v2.2.
4. `Onee-sama_Playbook_v2.1_Pass3_Remediation_Report.docx` — konteks CR-001 dan child CR-001.01–.15.
5. Pass 4 Baseline Verification Report (OS-PLAYBOOK-001-VER-P4) — penilaian parsial atas child CR-001 (tabel 3.2).

## Keputusan Product Owner yang berlaku (final, jangan dibuka ulang)

| ID | Keputusan | Tanggal |
| --- | --- | --- |
| PD-01 | Gambling Post-MVP; angka boleh ditunda di Gate 5 melalui GO WITH CONDITIONS (OQ-006). | 2026-09-24 |
| PD-02 / OQ-007 | Web admin masuk MVP dengan cakupan fitur sesuai Catatan Keputusan OQ-007, termasuk interpretasi dan empat "Batasan"-nya. | 2026-09-24, dikonfirmasi 2026-09-25 |
| Q1 | Jangkar netral: angka gambling "wajib final sebelum pekerjaan desain atau implementasi gambling dimulai, di fase mana pun". Pola yang sama berlaku untuk sistem Post-MVP lain di GWC Gate 5. | 2026-09-25 |
| Q2 | Versi Final Baseline Candidate menjadi acuan kerja; v2.0 tetap catatan baseline terakhir yang disetujui. | 2026-09-25 |
| Q3 | PD-01, PD-02, dan OQ-007 sesuai Pass 3 Remediation Report §5. | 2026-09-25 |
| Q4 | Opsi B: jendela desain bersama diperpanjang sampai Gate 6; baseline 1.0 dinyatakan bersama saat Gate 6 ditutup. | 2026-09-25 |
| Q5 | **Opsi (a).** "Pekerjaan desain gambling" tidak mencakup bab GDD berlabel draf Post-MVP, maupun desain teknis/UX yang menyebut gambling di Phase 6, 7, dan 10. Jangkar berlaku saat gambling masuk ruang lingkup kerja. Ketentuan yang sama berlaku untuk housing. | 2026-09-25 |
| Q6 | **Opsi (a).** Seluruh deliverable Phase 8–9 tetap di dalam jendela desain bersama, dan semuanya naik ke Approved 1.0 bersama saat Gate 6 ditutup. | 2026-09-25 |

## Aturan kerja

- **Baca konteks.** Baca seluruh bagian terdampak beserta konteks sebelum dan sesudahnya sebelum mengubah.
- **Pertahankan format asli:** gaya paragraf, format inline, tabel, kotak, dan indentasi butir. Paragraf baru dikloning dari paragraf sejenis.
- **Satu log untuk semuanya.** Catat setiap perubahan dari log yang sama dengan yang menerapkannya: lokasi, teks sebelum, teks sesudah (verbatim), ID N, dan ID CR. Isi kolom jenis dengan tepat: ubah, sisip, hapus, atau format. Perubahan yang hanya menyentuh format dicatat sebagai "format".
- **Di luar badan dokumen.** Catat juga perubahan pada header/footer, Daftar Isi, dan properti dokumen (docProps/core.xml).
- **CR baru.** Semua perubahan berada di bawah satu CR baru: **OS-PLAYBOOK-001/CR-003 — Pass 3.2 Targeted Remediation**. Beri satu child untuk setiap item N (CR-003.01 dan seterusnya). Nilai Decision: Proposed.
- **Teks keputusan PO.** Jangan mengubah teks keputusan PO yang sudah tercatat. Klarifikasi ditambahkan sebagai catatan bertanggal di bawahnya.
- **Teks bertanda kutip** dipakai apa adanya. Bila hanya arah perubahan yang diberikan, tulis kalimat seminimal mungkin dan jelaskan di laporan.
- **Temuan di luar daftar.** Jangan memperbaiki temuan yang tidak ada di daftar ini. Catat saja.

## Daftar perubahan

### P1 — wajib (pemblokir baseline)

**N-01 — Lingkaran status 1.0 di Gate 6 (Q6 opsi a)**

1. **Phase 8 §L.** Kolom "Status Minimal untuk Lolos Gate" pada OS-API-001, OS-API-003, OS-API-004, dan OS-API-005 menjadi "Review 0.9 saat Gate 6 dinilai; Approved 1.0 saat Gate 6 ditutup (§3.2)". Untuk OS-API-002: "Valid; Review 0.9 saat Gate 6 dinilai; Approved 1.0 saat Gate 6 ditutup (§3.2)".
2. **Phase 9 §L.** Kolom yang sama pada OS-SEC-001 s.d. OS-SEC-006 menjadi "Review 0.9 saat Gate 6 dinilai; Approved 1.0 saat Gate 6 ditutup (§3.2)".
3. **Phase 8 §O**, butir "API Specification dan OpenAPI berstatus Approved 1.0.", menjadi "API Specification dan OpenAPI lengkap, valid, dan berstatus Review (0.9), siap dinyatakan Approved 1.0 bersamaan dengan penutupan Gate 6 (§3.2)."
4. **Phase 9 §O**, butir "Security Architecture dan Threat Model berstatus Approved 1.0.", menjadi "Security Architecture dan Threat Model lengkap dan berstatus Review (0.9), siap dinyatakan Approved 1.0 bersamaan dengan penutupan Gate 6 (§3.2)."
5. **§12 tabel gate, baris G6, kolom Required Deliverables:** "API Specification, OpenAPI, Threat Model, Permission Matrix, Audit Spec (status 0.9 saat dinilai); seluruh dokumen jendela §3.2 dinaikkan ke Approved 1.0 saat G6 ditutup".
6. **Sapuan wajib.** Periksa seluruh A–Q Phase 6–9, §3.2, §4.3, §6, dan baris G5–G6. Tidak boleh ada kriteria yang menuntut Approved 1.0 atau "baseline" sebelum Gate 6 ditutup untuk dokumen dalam jendela. Bila menemukan kalimat lain, catat sebagai temuan dan laporkan. Kalimat itu tidak boleh diubah tanpa dasar di daftar ini.

**N-02 — Rebalancing Procedure**

1. **Phase 7 §L**, baris "Rebalancing Procedure || bagian dari OS-ECO-001 || Approved": kolom status menjadi "Review 0.9 di Gate 5 (bagian OS-ECO-001); Approved 1.0 saat Gate 6 ditutup (§3.2)".

**N-03 — Cakupan "pekerjaan desain gambling" (Q5 opsi a)**

1. **§15**, di bawah "Catatan Klarifikasi OQ-006", tambahkan paragraf baru dengan format yang sama:
   > "Catatan Klarifikasi OQ-003/OQ-006 — klarifikasi 2026-09-25 (PO, Pass 4 re-verification Q5): 'Pekerjaan desain atau implementasi gambling' dimulai ketika gambling masuk ruang lingkup kerja, yaitu saat sebuah Change Request memasukkannya ke MVP Scope Baseline, atau saat gambling memasuki tahap 2 Feature Development Workflow (§9). Bab gambling di GDD yang ditandai draf Post-MVP, serta batas transaksi, klasifikasi skema (OQ-008), dan pola UX yang menyebut gambling pada Phase 6, 7, dan 10, tidak memicu tenggat ini. Angka di dalam draf berstatus acuan, bukan aturan, dan tidak dihitung dalam total faucet/sink MVP. Penutupan kondisi — keputusan OQ-003, penurunan angka, dan simulasi, dicatat melalui Change Request ke Economy Design Document — adalah langkah pembuka sebelum tahap 2 dan tidak dihitung sebagai pekerjaan yang dipicu tenggat. Ketentuan yang sama berlaku untuk housing dan sistem Post-MVP lain yang tercatat sebagai kondisi Gate 5."
2. **OQ-003, kolom Decision Deadline:** tambahkan di akhir "; lihat Catatan Klarifikasi OQ-003/OQ-006".
3. **Phase 1 §O**, butir "Posisi gambling dan mekanik pencurian di dalam loop sudah diputuskan.", menjadi "Peran gambling dan mekanik pencurian di dalam loop sudah diputuskan (posisi gambling dalam ekonomi: OQ-003)."
4. **Kotak Phase 2** ("Desain dengan peluang menang 35% …"): tambahkan satu kalimat di akhir: "Selama gambling berstatus Post-MVP (OQ-006), bab ini ditulis sebagai draf Post-MVP: tujuan ditulis sebagai kandidat dengan penanda OPEN QUESTION OQ-003, dan angka berstatus acuan (lihat Catatan Klarifikasi OQ-003/OQ-006)."
5. **Phase 7 §K**, butir "Posisi gambling dalam ekonomi ditetapkan secara eksplisit …": tambahkan sebelum "(OQ-006)" frasa ", dengan tenggat sebelum pekerjaan desain atau implementasi gambling dimulai, di fase mana pun". Pastikan kalimat tetap gramatikal dan catat bunyi akhirnya.
6. **Jangan ubah** Phase 6 §E.8 dan §J, Phase 10 §E dan §H, Phase 2 §E, maupun teks keputusan OQ-006. Catatan pada butir 1 yang mengaturnya.

**N-04 — Aturan GDD-only untuk requirement web admin**

1. **Phase 3 §K**, butir "Setiap FR merujuk kembali ke aturan GDD asalnya.", menjadi "Setiap FR merujuk kembali ke aturan GDD asalnya (untuk requirement web admin: ke keputusan OQ-005/OQ-007)."
2. **§11.1 Definition of Ready — Requirement**, butir "Aturan GDD asal tersedia dan berstatus baseline.", menjadi "Aturan GDD asal tersedia dan berstatus baseline (untuk requirement web admin: keputusan OQ-005/OQ-007 sudah ditutup)."
3. **Phase 3 §J OUTPUT FORMAT**, frasa "dan rujukan GAME-###", menjadi "dan rujukan GAME-### (requirement web admin: keputusan OQ-005/OQ-007)". Pertahankan pemenggalan baris prompt.
4. **Sapuan wajib.** Setiap butir §K, §O, DoR, dan DoD yang berlaku untuk "setiap FR" harus memuat pengecualian yang sama.

**N-05 — Status CR-001 dan arsip CR playbook**

1. **§5.1**, setelah kalimat tentang awalan OS-PLAYBOOK-001/CR-###, tambahkan: "Isi lengkap CR playbook beserta status per child dicatat pada laporan remediasi pass yang mengajukannya; Riwayat Revisi merujuk laporan tersebut."
2. **Di laporan Pass 3.2** (bukan di playbook), sertakan tabel status CR-001.01–.15 dan CR-002.01–.15.
   - Setiap baris memuat: child, finding/item asal, nilai Decision sesuai §7.3 (Proposed), tanggal, dan kolom "dilengkapi oleh".
   - Untuk child CR-001 yang dinilai parsial oleh Pass 4 (tabel 3.2 VER-P4), isi kolom "dilengkapi oleh" dengan child CR-002 dan/atau CR-003 yang melengkapinya. Child tersebut adalah CR-001.01, .03, .04, .05, .06, .08, .09, .10, dan .15.
   - Untuk child CR-002 yang dilengkapi di pass ini, isi kolom yang sama dengan child CR-003 yang melengkapinya. Child tersebut adalah CR-002.01, .03, .04, .05, dan .10.

### P2 — disarankan dalam pass yang sama

Terapkan item P2 hanya bila perubahannya tidak menimbulkan konflik baru pada sapuan P1. Item yang tidak diterapkan diberi status NOT APPLIED beserta alasan.

- **N-06:**
  - §3.2 langkah 4: tambahkan "Dokumen Phase 6–7 yang berubah sesudah Gate 5 diperiksa ulang terhadap Exit Criteria fasenya, termasuk simulasi bila angka berubah, dan hasilnya dicatat di Gate Log Gate 6."
  - §12 baris G6, kolom Required Approvals: "Architect; Game Designer bila dokumen Phase 7 berubah sesudah Gate 5". Bagian ini adalah usulan proses; tandai di laporan bahwa ia menunggu persetujuan PO bersama baseline.
- **N-07:** §3.2 langkah 2: revisi sesudah 0.9 diberi nomor 0.9.n dan tetap berstatus Review. Langkah 3: jeda §12.2 untuk Gate 5 dihitung dari revisi 0.9.n terakhir. Langkah 6: Gate Log mencatat versi 0.9.n yang dinilai dan versi 1.0 yang isinya identik.
- **N-08:** kotak §3.2, tambahkan: "Di dalam jendela, kata 'disetujui' pada bagian H, O, dan P Phase 6–9 berarti persetujuan desain atas versi 0.9; status Approved 1.0 hanya diberikan pada langkah 5."
- **N-09:**
  - Phase 8 §M, kalimat "Perubahan yang merusak kompatibilitas memerlukan Change Request …": awali dengan "Sesudah baseline (§3.2 langkah 5), …".
  - Aturan Kerja Onee-sama butir 5 di Lampiran A: tambahkan "kecuali revisi 0.x dalam jendela desain bersama (§3.2)". Pertahankan pemenggalan baris.
- **N-10:** kotak §3.2 langkah 2: tambahkan "Phase 8 ↔ 9 sebelum Gate 6; pasangan yang melibatkan UX (Phase 10) sebelum Gate 7, dan perubahan dokumen jendela yang dipicunya sesudah Gate 6 melalui Change Request." Selaraskan kalimat pembuka §3.2 ("… sebelum Gate 6 ditutup") agar tidak mencakup Phase 10.
- **N-11:**
  - §9 tahap 1 (Feature Proposal), kolom Aktivitas Inti: tambahkan "Untuk sistem dengan kondisi Gate tertunda atau OQ blocking terkait, kondisi itu ditutup sebelum tahap 2 (lihat Catatan Klarifikasi OQ-003/OQ-006)."
  - Phase 18 §K: tambahkan butir yang setara.
  - §12: tambahkan "Sesudah Gate 10, kondisi yang lewat tenggat dicatat pada catatan siklus Phase 18."
- **N-12:**
  - Phase 17 "Batas" ("Boleh dilakukan setelah fase ini selesai: Membuka Onee-sama untuk komunitas …"): tambahkan "bila butir rilis publik §11.5 terpenuhi".
  - Phase 18 §P: rujuk Definition of Ready rilis §11.5 di samping Definition of Done rilis.
- **N-13:** §15 kalimat "Pertanyaan blocking wajib ditutup sebelum gate fase terkait dinyatakan GO." menjadi "Pertanyaan blocking wajib ditutup sebelum tenggatnya pada kolom Decision Deadline (lihat Arti kolom Blocking)." Contoh di §12.2 "seluruh Open Question blocking sudah ditutup" menjadi "seluruh Open Question blocking yang jatuh tempo sudah ditutup".
- **N-14:** §12, setelah kalimat tentang kondisi GWC: "Baris GO WITH CONDITIONS pada bagian P setiap fase adalah jenis kondisi yang diizinkan; pemilik dan tenggat diisi saat kondisi dicatat di Gate Log." Tambahkan "OQ-009a terbuka" ke Blocking Conditions G6.
- **N-15:**
  - Phase 16 §K: tambahkan "☐ Kredensial deploy mengikuti keputusan OQ-010."
  - Phase 12 §D: tambahkan Security Architecture (manajemen secrets Phase 9).
  - §4.2 baris Security Architecture: tambahkan 12 ke "Digunakan oleh Fase".
- **N-16:** §12: tambahkan "Entry Criteria 'Gate N berstatus GO' terpenuhi juga oleh GO WITH CONDITIONS yang kondisinya belum lewat tenggat."
- **N-17:**
  - Phase 3 §J tugas 6: "Buat tabel traceability GAME-### atau keputusan OQ-005/OQ-007 → FR-### → catatan."
  - Phase 3 §K: tambahkan "☐ Setiap fitur OQ-007 memiliki minimal satu FR, SEC, dan use case."
  - Perluas pengecualian web admin di §11.1 DoD dan Phase 3 §O menjadi "keputusan OQ-005/OQ-007 atau Change Request yang disetujui".
- **N-18:** Phase 10 §E, frasa "dan perubahan angka ekonomi — masing-masing wajib meminta alasan" diselaraskan dengan Batasan OQ-007: "dan penerapan perubahan angka ekonomi yang sudah disetujui melalui Change Request — masing-masing wajib meminta alasan, dan perubahan angka ekonomi mencantumkan ID CR-nya".
- **N-19:**
  - Contoh GWC Phase 10 "(editor resep, misalnya)" diganti contoh yang berada dalam cakupan OQ-007.
  - Phase 10 §F baris "Kedalaman web admin di MVP": tambahkan "Diputuskan: OQ-007."
  - "Jejak audit" di navigasi Phase 10 §E: tambahkan "(bagian dari log aktivitas staff/owner)".
  - Phase 10 §O: tambahkan butir konfirmasi dua langkah untuk aksi yang mengubah nilai atau hak akses.
- **N-20:** Phase 13: tambahkan baris §L "Fondasi web admin (sesi OAuth2, route admin, CSRF, audit) || Selesai dan teruji", serta butir §K yang setara.
- **N-21:**
  - Phase 14 §D dan §J serta P-19: tambahkan Web Admin UX Specification (OS-UX-004), OpenAPI, dan Permission Matrix untuk irisan web admin.
  - P-12: tambahkan `[ATTACH MVP SCOPE BASELINE]` dan larangan memasukkan sistem Post-MVP ke total faucet/sink MVP.
  - P-16: tambahkan konfirmasi dua langkah dan batas cakupan OQ-007.
  - Phase 7 §E, daftar faucet dan sink: tambahkan "sistem Post-MVP dicantumkan dan ditandai, di luar total MVP".

### P3 — kosmetik dan metadata

- **N-22:** §4.2 baris Test Strategy & Test Matrix: "Dibuat di Fase" menjadi "15". Kalimat [P146] menjadi "Kolom 'Digunakan oleh Fase' memuat sedikitnya setiap fase yang menyebut dokumen itu pada bagian C. Entry Criteria atau D. Inputs, dan diverifikasi pada setiap revisi playbook." Jangan memangkas sel lain.
- **N-23:**
  - Kotak Phase 11 "Sejak v2.1 (CR-001.01)" dan catatan di bawah tabel §15 "(CR-001)" diberi awalan OS-PLAYBOOK-001/.
  - Lampiran F butir "Tambahan", frasa "lima pertanyaan blocking", menjadi "lima pertanyaan awal (OQ-001–OQ-005; empat di antaranya blocking)".
  - Label kotak Phase 4 "(status per v2.1)" menjadi "(status per v2.2)".
  - Phase 0 §E: tambahkan aktivitas "Salin isi awal Open Questions Register dari §15 playbook ke register proyek (OS-OQ)."
- **Daftar Isi dan metadata.**
  - Perbarui Daftar Isi.
  - docProps/core.xml: title v2.3, modified, lastModifiedBy, revision.
  - Header halaman v2.3.
  - Document Control: Version 2.3; Status "Final Baseline Candidate — menunggu Pass 4 re-verification"; Last Updated; Related Change Request ditambah OS-PLAYBOOK-001/CR-003; Related Audit ditambah OS-PLAYBOOK-001-VER-P4-R1 dan OS-PLAYBOOK-001-REM-P3.1.
  - Riwayat Revisi: baris 2.2 menjadi "(digantikan oleh 2.3)", dan tambahkan baris 2.3.
  - Kotak Status penggunaan, Approved By, Supersedes, Cara Mengutip, dan sampul menyebut v2.3.

## Keluaran

1. `Onee-sama_Master_Development_Playbook_v2.3_Final_Baseline_Candidate.docx`.
2. `Onee-sama_Playbook_v2.3_Pass3.2_Remediation_Report.docx` berisi:
   - Ringkasan dan keputusan PO yang dipakai (tabel di atas).
   - Matriks N-01 sampai N-23: lokasi yang diubah, ID child CR-003, dan status (APPLIED / PARTIALLY APPLIED / NOT APPLIED beserta alasan).
   - CR-003 lengkap mengikuti template §7.3, dengan status per child, ditambah tabel status CR-001 dan CR-002 (N-05).
   - Daftar diff lengkap v2.2 → v2.3 (teks verbatim sebelum dan sesudah), termasuk header, Daftar Isi, dan properti dokumen.
   - Hasil sapuan wajib N-01 dan N-04, serta daftar instruksi lintas fase yang diperiksa.
   - Temuan baru yang tidak diperbaiki.
   - Hasil pengecekan internal terhadap checklist di bawah. Untuk setiap butir sertakan lokasi dan petikan teks sebagai bukti. Butir tanpa petikan tidak boleh ditandai lulus.
   - Keputusan: READY FOR PASS 4 RE-VERIFICATION, atau NOT READY beserta alasannya.

## Checklist pengecekan internal

Jalankan butir 1–5 dengan pemeriksa terpisah bila tersedia (sesi atau model lain yang tidak melihat log perubahan). Nyatakan di laporan siapa yang memeriksa. Pengecekan ini tetap bukan verifikasi independen.

- [ ] **Walk-through Gate 5–6** (8 langkah: 0.x, cross-check, 0.9, Gate 5, Phase 8–9, Gate 6, 1.0, Gate Log). Tidak ada kriteria §L, §O, §P, atau baris gate yang menuntut Approved 1.0 atau baseline sebelum Gate 6 ditutup untuk dokumen jendela, termasuk dokumen Phase 8–9.
- [ ] **Skenario gambling.** OQ-003 terbuka dari Phase 1 sampai Gate 5 GO WITH CONDITIONS menghasilkan "blocking jatuh tempo: 0" di Gate 1 dan Gate 5. Kondisi GWC Gate 5 belum lewat tenggat saat dicatat. Pola yang sama berlaku untuk housing.
- [ ] **Skenario Post-MVP.** Gambling masuk §9: kondisi Gate 5 dan OQ-003 harus ditutup sebelum tahap 2. Implementasi ditahan DoR §11.3.
- [ ] **Requirement web admin.** Setiap butir §K, §O, DoR, dan DoD yang berlaku untuk FR memuat pengecualian OQ-005/OQ-007.
- [ ] **Simulasi register G0–G10.** Ditambah dua peristiwa: pekerjaan gambling dimulai dan rilis publik pertama. Tidak ada konflik dengan PD-01.
- [ ] Tabel status CR-001 dan CR-002 lengkap, dan setiap child parsial tertaut ke child yang melengkapinya.
- [ ] Diff independen v2.2 → v2.3 sama dengan daftar perubahan, termasuk header, paragraf kosong, format, dan properti dokumen.
- [ ] Sapuan ulang bagian C/D Phase 0–18 terhadap §4.2 menghasilkan 0 sel hilang.
- [ ] Daftar Isi cocok dengan hasil render. Sebutkan renderer yang dipakai.
- [ ] Tidak ada perubahan pada angka ekonomi, aturan gameplay, lifecycle, struktur A–Q, atau Gate 0–10 selain yang tercantum di daftar. Teks keputusan PO tidak berubah.
