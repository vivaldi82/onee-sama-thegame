# TASK-038 · Tinjauan penerapan CR-006 dan FR-007–008

- Dibuat oleh: Codex
- Tanggal: 2026-12-30
- Dikerjakan oleh: Claude
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Open

## Fase dan batas

Phase 3, sesi terpisah di worktree `simulasi-ekonomi`. RULEBOOK §3 melarang menulis kode fitur gameplay dalam bentuk apa pun sebelum Phase 12 (G7) selesai. Jangan menetapkan angka atau lingkup rilis.

## Tujuan

Cari ketidaksesuaian antara dua keputusan PO dalam CR-006, teks yang berlaku dan kriteria penerimaan. Periksa apakah perilaku yang salah masih dapat lolos.

## Dokumen input

- `RULEBOOK.md`, `docs/ai/HANDOFF.md`, `docs/00-project/OS-PLAYBOOK-001_v2.3.md` §5–7 dan Phase 3
- `docs/ai/tasks/TASK-034-review-cr-005.md` dan `docs/ai/tasks/TASK-036-review-fr-cr-006.md`, bagian Hasil
- `docs/15-change-requests/CR-006-bonus-kit-exp-builder.md`
- `docs/02-gdd/OS-GDD-001_Game-Design-Document.md`, bab sumber FR-007–008, `docs/02-gdd/OS-GDD-002_Rule-Index.md` dan `docs/02-gdd/OS-GDD-003_Source-Sink-Inventory.md`
- `docs/01-product/OS-LOOP-001_Core-Loop-Document.md` dan `docs/01-product/OS-LOOP-002_Job-Ecosystem-Map.md`
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md` dan `docs/03-requirements/OS-RTM-001_Requirement-Traceability-Matrix.md` 0.4

## Batasan

Jangan menyunting input, menjalankan Git atau mengubah keputusan PO. Tulis OPEN QUESTION untuk hal yang belum diputuskan. TASK-037 menangani simulasi dan FR-001–006. Tidak perlu mengulangi simulasi.

## Output yang diharapkan

Catat di Hasil satu baris per temuan dengan ID, bukti, contoh yang bisa lolos, dampak dan saran. Untuk bagian tanpa temuan, nyatakan apa yang diperiksa. Cantumkan hitungan yang diperoleh dari sumber dan batas pemeriksaan.

## Kriteria selesai

- [ ] Cocokkan dua kutipan CR dengan GAME-153 dan GAME-236, label asal, rujukan dan versi. Periksa konsistensi dengan GAME-344, inventaris dan kedua Loop.
- [ ] Periksa FR-007 termasuk profesi asal, penolakan sebelum undian, jawaban pada tenggat, dua pemakai kesempatan yang sama, hasil pekerjaan asal dan ikatan bahan.
- [ ] Periksa FR-008 untuk empat resep, keausan, kegagalan, EXP tertahan, kombinasi Jewelcraft dan pembanding pekerjaan graf.
- [ ] Hitung ulang ID pada 25 bab, Rule Index, RTM, serta kriteria dan relasi dua arah FR-007–008. Cari sumber hilang atau tautan yang terlalu luas.
- [ ] Isi Hasil dan tambahkan entri di HANDOFF dengan menyebut sesi tinjauan terpisah.

---

## Hasil (diisi pelaksana)

- Ringkasan:
- Berkas berubah:
- OPEN QUESTION:
- Asumsi:
- Hal yang belum selesai / risiko:
