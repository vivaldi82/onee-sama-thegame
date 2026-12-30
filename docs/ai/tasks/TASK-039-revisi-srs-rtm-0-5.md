# TASK-039: Revisi SRS dan RTM ke 0.5

- Dibuat oleh: Claude
- Tanggal: 2026-12-30
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: medium
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Done

## Fase dan batas
Fase aktif: Phase 3. Batas yang berlaku: jangan menambah fitur di luar GDD, jangan menetapkan angka ekonomi atau ambang NFR, jangan menulis kode.

## Tujuan
Tutup 15 celah kriteria penerimaan yang ditemukan Claude di FR-003 s.d. FR-008, supaya setiap perilaku salah yang disebut dalam temuan gagal pada sedikitnya satu kriteria.

## Dokumen input (baca, jangan diringkas ulang)
- `docs/ai/tasks/TASK-037-review-simulasi-cr-006.md` bagian Hasil, R1–R7
- `docs/ai/tasks/TASK-038-review-penerapan-cr-006.md` bagian Hasil, P1–P8
- `docs/15-change-requests/CR-007-bonus-cerita-saat-pembekuan.md`
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md` baris OQ-076
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md` dan `docs/03-requirements/OS-RTM-001_Requirement-Traceability-Matrix.md`
- Teks lengkap aturan GAME yang dirujuk temuan, di `docs/02-gdd/`

## Batasan
- Ikuti RULEBOOK. Hal yang tidak ada di dokumen ditulis sebagai OPEN QUESTION.
- Periksa setiap temuan terhadap teks GDD sebelum menerapkannya. Bila sebuah temuan keliru, jangan terapkan. Tulis alasannya di Hasil.
- Untuk P6, uji jawaban saat akun beku menurut GAME-807. Hasil pada tenggat mengikuti keputusan OQ-076. CR-007 masih Proposed, jadi tandai kriteria tenggat itu sebagai menunggu CR-007.
- Tambahkan aturan ke baris Sumber hanya bila kriteria FR itu benar-benar mengujinya.
- Jangan mengubah FR-001 dan FR-002, GDD, Rule Index, Loop, inventaris, CR, register atau hasil simulasi. Jangan menjalankan Git atau simulasi.
- Jangan membagi tugas ini lagi (RULEBOOK §10.1).

## Output yang diharapkan
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md`: versi 0.5, kriteria FR-003 s.d. FR-008 diperbarui.
- `docs/03-requirements/OS-RTM-001_Requirement-Traceability-Matrix.md`: versi 0.5, tautan dan hitungan cakupan diperbarui.
- Bagian Hasil di brief ini: satu baris per temuan dengan lokasi kriteria yang menutupnya atau alasan penolakan.

## Kriteria selesai
- [x] R1–R7 dan P1–P8 masing-masing ditutup oleh kriteria yang dapat ditunjuk, atau ditolak dengan alasan dari GDD.
- [x] Relasi sumber dan FR cocok dua arah antara SRS dan RTM. Hitungan cakupan dihitung ulang dari berkas.
- [x] 543 ID di RTM tetap lengkap dan unik.
- [x] FR-001 dan FR-002 tidak berubah.
- [x] HANDOFF diperbarui

---

## Hasil
- Ringkasan: 15 temuan dipetakan ke kriteria. Nomor blok menghitung baris GIVEN dari awal setiap FR. Blok tenggat saat akun dibatasi masih bersyarat.

| Temuan | Lokasi dan pemeriksaan |
|---|---|
| R1 | FR-006 blok 8 membatasi total dua koreksi sebagian serentak dan berurutan, termasuk bagian berbeda. |
| R2 | FR-005 blok 5 menguji pengelola event dan pemain biasa secara terpisah. |
| R3 | FR-006 blok 9–10 menolak akses yang dicabut antarlangkah serta perubahan jumlah atau sasaran setelah persetujuan. |
| R4 | FR-004 blok 7–8 menguji kedua urutan praktik melawan pembelian biasa dan penarikan. |
| R5 | FR-003 blok 6 dan FR-004 blok 9 menguji tarif pekan penyelesaian dalam kedua arah. |
| R6 | FR-004 blok 6 mengisolasi persaingan hitungan dengan jeda uji nol. |
| R7 | Sumber FR-003–006 dan RTM menautkan tarif, kewenangan, ledger dan koreksi. GAME-812 tetap Belum karena kriteria tidak menguji atribut barang hasil koreksi atau penerbitan hak baru. |
| P1 | FR-007 blok 10 memeriksa ikatan logam yang dikembalikan Alchemy setelah Tempa. |
| P2 | FR-007 blok 9 dan 11–13 menguji tiap larangan, termasuk pemisahan unit terikat dan bebas. |
| P3 | FR-008 blok 5 membandingkan hasil dan konsumsi empat resep dengan dan tanpa Alchemy. |
| P4 | FR-008 blok 6 menolak produksi massal menurut GAME-344. GAME-465 mengatur produksi massal yang diizinkan sehingga tidak ditambahkan sebagai sumber. |
| P5 | FR-008 blok 7–8 menguji pengiriman ulang, klik ganda dan persaingan atas bahan satu resep. |
| P6 | FR-007 blok 14 menguji penolakan jawaban menurut GAME-807. Blok 15 menguji penahanan dan pemberian sekali sesuai OQ-076, menunggu CR-007. |
| P7 | FR-007 blok 16 menguji `work` tanpa cerita menurut GAME-232. |
| P8 | FR-008 blok 2 menguji keausan barang quest, boss dan event pada tiap resep. |

Pemeriksaan berkas menunjukkan 62 blok (2/6/6/9/5/10/16/8). Teks FR-001–002 identik dengan salinan sebelum revisi. Himpunan 543 ID unik RTM sama dengan 25 bab GDD dan Rule Index. Dari 532 ID yang dapat ditelaah, 51 berstatus Awal dan 481 Belum. Dua ID DEPRECATED dan sembilan Draf Post-MVP dihitung terpisah. Seluruh 71 pasangan GAME–FR dan dua relasi web admin OQ-005/OQ-007 cocok dua arah.

- Berkas berubah: OS-SRS-001, OS-RTM-001, TASK-039 dan `docs/ai/HANDOFF.md`.
- OPEN QUESTION: tidak ada yang baru.
- Asumsi: jeda nol hanya kondisi uji. Untuk dua koreksi sebagian, batas total mengikuti selisih terbukti tanpa menetapkan cara menangani kelebihan.
- Hal yang belum selesai / risiko: CR-007 masih Proposed. Claude belum meninjau revisi ini. Pemeriksaan hanya mencakup dokumen.

## Tinjauan Claude

Ditinjau pada 2026-12-30 terhadap teks GDD. Ke-15 temuan tertutup. Teks FR-001 dan FR-002 tetap. Himpunan 543 ID dan relasi dua arah cocok saat dihitung ulang dengan skrip terpisah.

- Alasan Codex untuk tidak menautkan GAME-812 (R7) dan GAME-465 (P4) diterima.
- Koreksi oleh Claude: FR-004 blok 7–8 menguji GAME-534, tetapi aturan itu belum ditautkan. Claude menambahkannya ke SRS dan RTM. Hitungan akhir menjadi 52 Awal, 480 Belum dan 72 pasangan GAME dan FR. Angka 51, 481 dan 71 di Hasil adalah keadaan sebelum koreksi ini.
- FR-007 blok 15 menunggu CR-007 saat ditinjau. PO menyetujui CR-007 sesudahnya, sehingga tanda tunggu di SRS dan RTM dihapus.
