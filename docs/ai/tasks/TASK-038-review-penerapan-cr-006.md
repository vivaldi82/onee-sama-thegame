# TASK-038 · Tinjauan penerapan CR-006 dan FR-007–008

- Dibuat oleh: Codex
- Tanggal: 2026-12-30
- Dikerjakan oleh: Claude
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Done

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

- [x] Cocokkan dua kutipan CR dengan GAME-153 dan GAME-236, label asal, rujukan dan versi. Periksa konsistensi dengan GAME-344, inventaris dan kedua Loop.
- [x] Periksa FR-007 termasuk profesi asal, penolakan sebelum undian, jawaban pada tenggat, dua pemakai kesempatan yang sama, hasil pekerjaan asal dan ikatan bahan.
- [x] Periksa FR-008 untuk empat resep, keausan, kegagalan, EXP tertahan, kombinasi Jewelcraft dan pembanding pekerjaan graf.
- [x] Hitung ulang ID pada 25 bab, Rule Index, RTM, serta kriteria dan relasi dua arah FR-007–008. Cari sumber hilang atau tautan yang terlalu luas.
- [x] Isi Hasil dan tambahkan entri di HANDOFF dengan menyebut sesi tinjauan terpisah.

---

## Hasil

Ditinjau oleh Claude (Opus 5.6) pada 2026-12-30, di sesi yang terpisah dari penulisan dan tanpa simulasi.

**Kesimpulan.** Penerapan CR-006 di GDD benar dan konsisten. FR-007 dan FR-008 menguji inti kedua keputusan PO, tetapi masih meloloskan beberapa perilaku yang dilarang GDD. Satu keadaan belum diatur GDD dan didaftarkan sebagai OQ-076.

### Penerapan CR-006

| Yang diperiksa | Hasil |
|---|---|
| Kutipan T1 | Ada utuh di GAME-236. |
| Kutipan T2 | Ada utuh di GAME-153. Satu-satunya perbedaan ialah label asal yang ditambahkan sebelum titik terakhir. |
| Label dan rujukan | GAME-153 memuat PO 2026-12-29 dan CR-006. GAME-236 memuat CR-005 dan CR-006. Rule Index sesuai. |
| Versi | GDD dan Rule Index 1.2 Amended. Playbook §6 memakai status itu untuk perubahan yang tidak mengubah keputusan pokok. Inventaris 1.1 dan kedua Loop 1.4 tidak perlu berubah. |
| Konsistensi | GAME-344 tetap tanpa EXP. GAME-224, GAME-234 dan GAME-238, inventaris serta kedua Loop sama-sama mengaitkan bahan dengan keberhasilan memakai kit. Tidak ada pertentangan. |

### Temuan kriteria

| ID | Bukti | Perilaku salah yang masih lolos | Saran |
|---|---|---|---|
| P1 · Tinggi · FR-007 | GAME-237, GAME-402 | Ikatan bahan yang dikembalikan tidak diuji. Bila bonus Alchemy mengembalikan bahan kit tanpa ikatan, pemain dapat menjual bahan yang seharusnya terikat. | Produksi Tempa dengan bahan kit dan spesialti Alchemy aktif. Unit yang kembali tetap terikat. |
| P2 · Tinggi · FR-007 | GAME-237, GAME-155 | Blok terakhir hanya menguji penyerahan, profesi tidak aktif dan ujian. Penggabungan untuk menghapus asal, penawaran di pasar, serta pemakaian untuk praktik, galeri, pameran, boss dan Mahakarya tidak diuji. Tumpukan yang mencampur unit terikat dan bebas juga dapat menghapus ikatan. | Uji setiap larangan GAME-237 terpisah. Tambahkan kasus pemain memegang unit terikat dan bebas dari jenis yang sama. |
| P3 · Sedang · FR-008 | GAME-344, GAME-402 | Persilangan hanya memakai Jewelcraft. Bonus hasil Alchemy pada resep tambahan tidak akan tertangkap. | Ulangi keempat resep dengan spesialti Alchemy aktif. Jumlah hasil dan bahan terpakai tidak berubah. |
| P4 · Sedang · FR-008 | GAME-344, GAME-465 | Larangan produksi massal tidak diuji. Sistem dapat membuat banyak kit dengan satu jeda. | Minta lebih dari satu resep dalam satu aksi. Permintaan ditolak tanpa konsumsi. |
| P5 · Sedang · FR-008 | GAME-372, RULEBOOK §5 butir 5 dan 14 | Pengiriman ulang dan dua permintaan serentak tidak diuji. Satu klik ganda dapat menghasilkan dua barang. | Kirim ulang permintaan yang sama, lalu uji dua permintaan dengan bahan untuk satu resep. Tambahkan GAME-372 ke Sumber. |
| P6 · Sedang · FR-007 | GAME-807, GAME-849 | Pembekuan akun tidak diuji. Jawaban dengan kit sesudah akun dibekukan dapat tetap memberi bahan. | Uji pembekuan yang berlaku sebelum jawaban: tidak ada konsumsi, undian atau bonus. Akibat pada tenggat menunggu OQ-076. |
| P7 · Rendah · FR-007 | GAME-232 | Aturan yang memunculkan cerita tidak tercantum sebagai sumber dan `work` tanpa cerita tidak diuji. | Tambahkan GAME-232 dan satu kasus `work` tanpa cerita. |
| P8 · Rendah · FR-008 | GAME-149 | Deskripsi menyebut semua barang langka terpasang aus, tetapi pengujian hanya memakai barang event. | Uji keausan dengan barang quest dan boss. |

Bagian lain FR-007 tidak memiliki temuan: profesi asal, penolakan sebelum undian, jawaban pada tenggat, dua permintaan untuk satu cerita, dua cerita untuk satu kit, serta keutuhan upah dan hitungan kerja. Pada FR-008, bahan kurang, EXP tertahan, kombinasi Jewelcraft dan pembanding pekerjaan graf sudah membedakan perilaku benar dari salah.

### Hitungan

25 bab, Rule Index dan RTM masing-masing memuat 543 ID unik dengan himpunan yang sama. FR-007 memiliki 9 blok dan 13 relasi, FR-008 memiliki 4 blok dan 12 relasi. Seluruh 25 relasi cocok dua arah dengan RTM. Tidak ada tautan yang terlalu luas. Sumber yang kurang ialah GAME-372 (P5), GAME-807 (P6) dan GAME-232 (P7).

- Ringkasan: penerapan CR-006 benar. Delapan celah kriteria perlu ditutup pada revisi SRS berikutnya.
- Berkas berubah: TASK-038, `docs/00-project/OS-OQ-001_Open-Questions-Register.md` (OQ-076) dan `docs/ai/HANDOFF.md`.
- OPEN QUESTION: OQ-076. Apa yang terjadi pada cerita yang belum dijawab bila akun dibekukan sampai tenggatnya lewat?
  - Context: GAME-235 menyelesaikan cerita sebagai pilihan aman pada tenggat. GAME-807 menggagalkan perubahan nilai selama pembekuan. GAME-845 menahan hak untuk paket event, tetapi tidak menyebut cerita.
  - Blocking: Ya, untuk melengkapi FR-007 sebelum Gate 2.
  - Options: (a) bonus aman hangus, (b) bonus aman ditahan dan diberikan sesudah pembekuan dicabut, seperti GAME-845, (c) tenggat berhenti selama pembekuan.
  - Impact: bonus dapat terbit pada akun beku, atau pemain yang terbukti tidak bersalah kehilangan haknya.
- Asumsi: larangan GAME-237 berlaku untuk setiap unit, termasuk yang berada dalam tumpukan.
- Hal yang belum selesai / risiko: P1–P8 menunggu revisi SRS dan RTM. Tidak ada uji implementasi.
