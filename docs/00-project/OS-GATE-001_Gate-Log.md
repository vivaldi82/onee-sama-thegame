| Field | Nilai |
|---|---|
| Document ID | OS-GATE-001 |
| Title | Onee-sama Gate Log |
| Version | Aktif (log hidup) |
| Status | Aktif |
| Owner | Vivaldi (Product Owner) |
| Created | 2026-12-21 |
| Last Updated | 2026-12-31 |
| Approved By | — |
| Related ADR | — |
| Related CR | — |
| Supersedes | — |

# Gate Log

Format mengikuti OS-PLAYBOOK-001 v2.3 §12.1. Entri hanya ditambah, terbaru di paling atas.

## G3: penutupan Phase 4

| Field | Nilai |
|---|---|
| Gate | G3 |
| Tanggal | 2026-12-31 |
| Fase Tercakup | Phase 4 |
| Status | GO WITH CONDITIONS |
| Deliverables | OS-MVP-001 1.0 (dibekukan 2026-12-31), OS-MVP-002 1.0, OS-DOD-001 1.0, OS-IDEA-001 1.0 |
| Conditions | OQ-012 (bonus di server PO, satu fitur kandidat): PO, sebelum Gate 5. OQ-022 (dasar ukuran kriteria 10%): PO, sebelum Gate 5. OQ-003 (tujuan gambling): PO, sebelum desain rinci atau implementasi gambling dimulai |
| Open Questions | blocking jatuh tempo: 0 / blocking terjadwal: 5 (OQ-003, OQ-009a, OQ-009b, OQ-010, OQ-012) / non-blocking: 15 (OQ-011, OQ-022, OQ-023, OQ-024, OQ-030, OQ-081, OQ-082, OQ-084, OQ-087, OQ-097, OQ-098, OQ-114, OQ-115, OQ-120, OQ-126) |
| Jeda Tinjau | revisi terakhir dan tinjau 2026-12-31. Jeda satu hari §12.2 tidak dipenuhi, karena PO meminta penilaian pada hari yang sama (15:54) |
| Approved By | Vivaldi (Product Owner), 2026-12-31 16:16 (UTC+9) |

Catatan:
- Klasifikasi: skrip mencocokkan 158 FR, 8 NFR dan 9 SEC di OS-MVP-001 §2 dengan SRS. Penanda Rilis ditambahkan ke SRS dan RTM.
- Ketergantungan: Claude tidak menemukan fitur rilis pertama yang bergantung pada fitur tertunda. Codex meninjau FR-153 sampai FR-157 dan CR-012 (TASK-055), dan temuannya sudah diperbaiki.
- PO mengesahkan CR-013 dan menegaskan bahwa temuan di chat menyusul setelah rilis pertama.
- Dampak umur alat tanpa perbaikan pada ekonomi belum disimulasikan. Pengujiannya wajib di Phase 7.
- Rincian: `docs/01-product/phase4-exit-review.md`. Pemeriksaan AI adalah masukan; keputusan oleh PO.

## G2: penutupan Phase 3

| Field | Nilai |
|---|---|
| Gate | G2 |
| Tanggal | 2026-12-31 |
| Fase Tercakup | Phase 3 |
| Status | GO WITH CONDITIONS |
| Deliverables | OS-SRS-001 1.0, OS-RTM-001 1.0, OS-SRS-002 1.0 (Approved). System Constraints ada di SRS §8 |
| Conditions | OQ-003 (tujuan gambling): PO, sebelum desain rinci atau implementasi gambling dimulai. OQ-022 (dasar ukuran kriteria 10%): PO, sebelum Gate 5. Keduanya terbawa dari G1 |
| Open Questions | blocking jatuh tempo: 0 / blocking terjadwal: 7 (OQ-003, OQ-009a, OQ-009b, OQ-010, OQ-012, OQ-021, OQ-051 lingkup MVP) / non-blocking: 15 (OQ-011, OQ-022, OQ-023, OQ-024, OQ-030, OQ-034, OQ-081, OQ-082, OQ-084, OQ-087, OQ-097, OQ-098, OQ-114, OQ-115, OQ-120) |
| Jeda Tinjau | revisi terakhir dan tinjau 2026-12-31. Jeda satu hari §12.2 tidak dipenuhi, karena PO meminta pengesahan dipercepat |
| Approved By | Vivaldi (Product Owner), 2026-12-31 15:20 (UTC+9) |

Catatan:
- Kelengkapan: skrip mencocokkan 544 ID GDD dengan Rule Index dan 869 pasangan GAME dan FR dua arah. Setiap dari 152 FR punya sumber dan kriteria.
- Pertentangan: Claude membaca seluruh FR dan alur terhadap GDD 1.6 di sesi terpisah dari penulisan dan tidak menemukan pertentangan.
- PO memutuskan OQ-124 dan OQ-125 bersama gate ini. Blok kriteria OQ-125 ditulis sesudah keputusan PO.
- Persetujuan 1.0 mencakup aturan berlabel USULAN sebagai sumber dan usulan metode uji NFR. Prioritas Must belum menetapkan rilis. Lingkup rilis ditentukan di Phase 4.
- Rincian: `docs/03-requirements/phase3-exit-review.md`. Pemeriksaan AI adalah masukan; keputusan oleh PO.

## G1: penutupan (Phase 1 dan Phase 2)

| Field | Nilai |
|---|---|
| Gate | G1 |
| Tanggal | 2026-12-28 |
| Fase Tercakup | Phase 1 dan Phase 2 |
| Status | GO WITH CONDITIONS |
| Deliverables | OS-GDD-001 1.0, OS-GDD-002 1.0, OS-GDD-003 1.0 (Approved), OS-LOOP-001 1.3, OS-LOOP-002 1.3 |
| Conditions | OQ-003 (tujuan gambling): PO, sebelum desain rinci atau implementasi gambling dimulai. Bab 13 dilengkapi lewat CR. Kondisi G0 OQ-022 tetap terbuka: PO, sebelum Gate 5 |
| Open Questions | blocking jatuh tempo: 0 / blocking terjadwal: 7 (OQ-003, OQ-009a, OQ-009b, OQ-010, OQ-012, OQ-021, OQ-051 lingkup MVP) / non-blocking: 6 (OQ-011, OQ-022, OQ-023, OQ-024, OQ-030, OQ-034) |
| Jeda Tinjau | revisi W-01 s.d. W-13 2026-12-27 / tinjau 2026-12-28 (§12.2). GAME-554 diperjelas 2026-12-28 dan disahkan pada hari yang sama atas keputusan PO; jeda satu hari tidak dipenuhi untuk aturan ini |
| Approved By | Vivaldi (Product Owner), 2026-12-28 20:09 (UTC+9) |

Catatan:
- Konflik aturan: Astra memeriksa ulang ketiga belas perbaikan. Dua belas bersih, dan W-07 dapat memberi dua hasil karena cara pembulatan. Kalimatnya sudah diperjelas di GAME-554.
- Kelengkapan: skrip memeriksa 512 aturan dan tidak menemukan ID ganda, rujukan putus, atau selisih dengan Rule Index.
- Persetujuan 1.0 mencakup 234 aturan yang rinciannya berlabel USULAN. Bab 13 tetap draf Post-MVP.
- OQ-004 ditutup oleh GAME-648 dan GAME-655.
- Rincian: `docs/02-gdd/phase2-gate1-check-2026-12-28.md`. Pemeriksaan AI adalah masukan; keputusan oleh PO.

## G1 — bagian pertama: Phase 1 (Gate 1 belum ditutup)

| Field | Nilai |
|---|---|
| Gate | G1, bagian pertama |
| Tanggal | 2026-12-22 |
| Fase Tercakup | Phase 1 (Phase 2 belum dinilai) |
| Status | GO untuk Phase 1; Gate 1 tetap terbuka sampai Phase 2 selesai |
| Deliverables | OS-LOOP-001 1.0 (Approved; memuat Game Pillars, Player Lifecycle, Session Model), OS-LOOP-002 1.0 (Approved) |
| Conditions | — (kondisi G0 OQ-022 tetap terbuka, PO, sebelum Gate 5) |
| Open Questions | blocking jatuh tempo: 0 / blocking terjadwal: 8 (OQ-003, OQ-009a, OQ-009b, OQ-010, OQ-012, OQ-021, OQ-025, OQ-037) / non-blocking: 9 (OQ-004, OQ-011, OQ-022, OQ-023, OQ-024, OQ-030, OQ-034, OQ-035, OQ-036) |
| Jeda Tinjau | revisi isi terakhir 2026-12-21 / tinjau 2026-12-22 (§12.2) |
| Approved By | Vivaldi (Product Owner), 2026-12-22 |

Catatan:
- Sirkulasi tertutup: OS-LOOP-002 dibaca ulang dan grafnya diuji dengan skrip. Diagram sama dengan tabel, dan menghapus satu profesi menghentikan pekerjaan lanjutan di semua profesi lain. Bukti ini berlaku untuk barang; asal mata uang pertama menjadi OQ-037.
- Endgame tanpa pemain lain: aturan OQ-029 (versi revisi) menutup jalur ini. PO menyetujui tafsir ketat: setiap masukan wajib harus buatan pemain lain. Akun ganda masih OQ-030.
- OQ-025 dan OQ-037 wajib dijawab sebelum Gate 1 ditutup; OQ-035 dan OQ-036 bertenggat sama.
- Sebelum persetujuan, teks usang diselaraskan tanpa mengubah keputusan PO. Rincian: `docs/01-product/phase1-exit-review.md`. Review oleh Claude sebagai masukan; keputusan oleh PO.

## G0 — penutupan kondisi (2026-12-21)

| Field | Nilai |
|---|---|
| Gate | G0 |
| Tanggal | 2026-12-21 |
| Status kondisi | OQ-019 DITUTUP 2026-12-21; OQ-022 tetap terbuka (pemilik PO, tenggat sebelum Gate 5) |

Catatan:
- OQ-019: target masa percobaan minimal 2 pemain per profesi di tiap server (turunan: minimal 10 pemain aktif per server). Sumber: jawaban PO 2026-12-21 19:34 (UTC+9).
- OQ-022: jawaban sementara, yang dihitung adalah jual beli resource antarpemain di market. Basis ukur (jumlah vs nilai, total pembanding, jendela waktu) belum di-breakdown.

## G0 — Vision Approved

| Field | Nilai |
|---|---|
| Gate | G0 |
| Tanggal | 2026-12-21 |
| Fase Tercakup | Phase 0 |
| Status | GO WITH CONDITIONS |
| Deliverables | OS-CHT-001 1.0 (Approved), OS-VIS-001 1.0 (Approved), OS-RSK-001 0.5 (Working Draft), OS-OQ-001 (Aktif) |
| Conditions | OQ-019 (kisaran anggota dan pemain aktif per server) — PO — sebelum Gate 1; OQ-022 (basis ukur kriteria produk 10%) — PO — sebelum Gate 5 |
| Open Questions | blocking jatuh tempo: 0 / blocking terjadwal: 7 (OQ-002, OQ-003, OQ-009a, OQ-009b, OQ-010, OQ-012, OQ-021) / non-blocking: 6 (OQ-004, OQ-011, OQ-019, OQ-022, OQ-023, OQ-024) |
| Jeda Tinjau | revisi isi terakhir 2026-12-20 / tinjau 2026-12-21 (§12.2) |
| Approved By | Vivaldi (Product Owner), 2026-12-21 |

Catatan:
- Vision dapat dipahami tanpa penjelasan: OS-VIS-001 dibaca ulang; paragraf visi menyebut apa (permainan Discord), siapa (kelompok teman), dan alasan kembali (saling membutuhkan antarprofesi) tanpa merujuk playbook, dan berupa pengalaman pemain, bukan daftar fitur.
- Success criteria terukur: tiga tingkat di OS-CHT-001 punya angka dan sumber data (Defect Log, telemetry, Change Log/RTM); basis hitung 10% menjadi kondisi OQ-022.
- OQ blocking jatuh tempo: OS-OQ-001 dibaca ulang; OQ-001, OQ-014, OQ-015, OQ-017, OQ-018 sudah diputuskan, tidak ada blocking bertenggat Gate 0 yang terbuka.
- Sebelum persetujuan, 6 ketidaksinkronan non-substantif diperbaiki dan OQ-023, OQ-024 didaftarkan (rincian: `phase0-gate0-prep.md`). Review oleh Claude sebagai masukan; keputusan oleh PO.
