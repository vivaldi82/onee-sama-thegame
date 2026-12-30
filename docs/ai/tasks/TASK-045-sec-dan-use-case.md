# TASK-045: Security requirements, audit, aturan bisnis dan katalog use case

- Dibuat oleh: Claude
- Tanggal: 2026-12-30
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Open

## Instruksi PO (2026-12-30 20:26)
"Gambarnya nanti dulu, kita lanjutkan yang lain, jangan bahas gambar hingga saya mention". Claude menafsirkannya sebagai melanjutkan langkah berikutnya di HANDOFF, yaitu melengkapi SRS.

## Fase dan batas
Fase aktif: Phase 3. SRS menyatakan apa yang harus dilakukan sistem. Jangan menyebut solusi teknis, menetapkan ambang baru, menentukan lingkup MVP, menambah fitur atau menulis kode. Threat model dan Permission Matrix baru dikerjakan di Phase 9.

## Tujuan
Melengkapi deliverable Phase 3 yang belum ada: SEC, kebutuhan audit, aturan bisnis lintas fitur, dan OS-SRS-002.

## Dokumen input
- Playbook `docs/00-project/OS-PLAYBOOK-001_v2.3.md` Phase 3 (baris 572–681)
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md` dan `OS-RTM-001_Requirement-Traceability-Matrix.md`
- `docs/02-gdd/21-moderation.md`, `22-anti-exploit.md`, dan aturan bab lain yang dirujuk FR
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md` baris OQ-005, OQ-007, OQ-009a, OQ-011, OQ-013, OQ-021, OQ-030, dan OQ-074 s.d. OQ-115, beserta Catatan Keputusan OQ-007

## Batasan
- SRS §6: tulis SEC-### mulai SEC-001 untuk autentikasi dan sesi, otorisasi, audit, integritas transaksi, dan pembatasan laju. Setiap SEC memuat sumber, prioritas usulan dan blok GIVEN–WHEN–THEN untuk keberhasilan dan penolakan. Bila FR sudah menguji suatu perilaku, rujuk FR itu dan tulis hanya kontrol yang belum tercakup.
- Pembatasan laju memerlukan ambang yang belum diputuskan. Pakai nama parameter dan tulis OPEN QUESTION di Hasil beserta usulan angka dan alasannya. Jangan memasukkan angka itu ke SRS.
- Kebutuhan audit: satu tabel berisi peristiwa, atribut yang disimpan dan masa simpan, sesuai OQ-075 dan GAME-902.
- SRS §7: kumpulkan aturan bisnis yang berlaku di beberapa modul, masing-masing dengan sumber dan FR terkait. Jangan menyalin seluruh GDD.
- OS-SRS-002: berkas baru `docs/03-requirements/OS-SRS-002_Use-Case-User-Story-Catalogue.md` versi 0.9 dengan header metadata lengkap. Pilih alur pemain yang lebih dari satu langkah, sedikitnya produksi, pasar, lelang, jual beli langsung, pernikahan, ujian, boss dan Mahakarya, serta satu use case untuk tiap fungsi admin OQ-007. Tiap use case memuat user story, aktor, prasyarat, alur utama, alternatif, kegagalan, hasil dan FR terkait. Tulis ringkas.
- RTM: tambahkan tautan SEC dan use case bila formatnya memungkinkan tanpa mengubah tautan FR.
- Teks FR-001 s.d. FR-152, §5 dan §8 tidak diubah. Claude mengerjakan §8. Bila FR keliru atau bertentangan, catat di Hasil. SRS dan RTM menjadi 0.9.1.
- Saran di register yang belum bertanda DIPUTUSKAN bukan keputusan PO. Tandai bagian yang bergantung padanya dengan ID OQ.
- Jangan mengubah GDD, Rule Index, Loop, CR atau register. Jangan menjalankan Git atau simulasi. Jangan menyentuh `drafts/` dan brief TASK-007 s.d. TASK-020. Jangan membagi tugas ini lagi.
- Simpan setelah setiap bagian selesai, supaya hasilnya tetap ada bila batas pemakaian habis.

## Output yang diharapkan
- SRS 0.9.1 dengan §6 dan §7 lengkap, RTM 0.9.1, dan OS-SRS-002 0.9.
- Bagian Hasil: jumlah SEC per kategori, jumlah use case, daftar konflik atau duplikasi antar-FR yang ditemukan, OPEN QUESTION, dan keadaan setiap butir checklist Phase 3 §K dan §O.

## Kriteria selesai
- [ ] Lima kategori SEC masing-masing memiliki kriteria yang dapat diuji.
- [ ] Kedua belas fungsi admin memiliki use case.
- [ ] Setiap rujukan FR, SEC dan GAME menunjuk ID yang ada.
- [ ] FR-001 s.d. FR-152 dan §5 identik dengan versi 0.9, dan §8 tetap seperti yang ditulis Claude.
- [ ] HANDOFF diperbarui.

---

## Catatan kelanjutan (Claude, 2026-12-30)

Jalan pertama berhenti karena batas pemakaian setelah menulis sebagian SRS §6. Periksa bagian yang sudah tertulis, lalu lanjutkan sampai seluruh keluaran selesai. Claude sudah memperbarui §8 dengan batas Discord, jadi pertahankan §8 yang sekarang. GDD sudah menjadi 1.5 lewat CR-009 dan OQ-077, OQ-088 s.d. OQ-096 serta OQ-099 s.d. OQ-113 sudah diputuskan. Keputusan itu boleh dipakai di §6, §7 dan OS-SRS-002. Penyelarasan FR dan GAME-580 dikerjakan di TASK-046, bukan di sini.

## Hasil

(diisi pelaksana)
