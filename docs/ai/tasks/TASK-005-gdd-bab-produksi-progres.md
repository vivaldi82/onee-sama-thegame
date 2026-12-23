# TASK-005: Draf GDD bab produksi, progres dan Mahakarya (07, 08, 09, 11, 12, 18, 19, 25)

- Dibuat oleh: Claude
- Tanggal: 2026-12-22
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: medium
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Draf selesai, menunggu review Claude

## Fase dan batas
Fase aktif: Phase 2. Batas (RULEBOOK §3): dilarang menetapkan angka final, mengunci skema, dan menulis angka ekonomi di kode. Tidak ada kode, tabel basis data, atau teks pesan pemain.

## Tujuan
Menulis draf 0.1 delapan bab yang membentuk alur kerja dan tujuan pemain: Gathering, Crafting, Recipe, Buff/Debuff, Progression, Quest, Achievement, Mahakarya.

## Dokumen input (baca, jangan diringkas ulang)
- `docs/02-gdd/OS-GDD-001_Game-Design-Document.md`: aturan penulisan, nama berkas, rentang ID
- Bab GDD yang sudah ada di `docs/02-gdd/`; ikuti format dan istilahnya
- `docs/01-product/OS-LOOP-001_Core-Loop-Document.md`, `docs/01-product/OS-LOOP-002_Job-Ecosystem-Map.md` (Approved 1.0, jangan diubah)
- `docs/15-change-requests/CR-001-perbaikan-mandiri.md`, `docs/15-change-requests/CR-002-mahakarya-kelangkaan-temuan-boss.md`
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md`: OQ-002, OQ-012, OQ-016, OQ-025 s.d. OQ-030, OQ-035 s.d. OQ-054
- `docs/00-project/OS-RSK-001_Risk-Register.md`: RSK-002, RSK-005, RSK-006, RSK-015, RSK-017 s.d. RSK-022
- `docs/00-project/OS-PLAYBOOK-001_v2.3.md` PHASE 2 §E, §F, §K (cari judulnya, jangan muat seluruh playbook)

## Batasan
- Ikuti "Aturan penulisan" di OS-GDD-001 dan struktur sepuluh bagian pada bab yang ada. Tidak ada angka baru; pakai nama parameter. Pakai ulang parameter yang sudah ada bila maknanya sama.
- Keputusan PO ditulis sebagai aturan dengan rujukan OQ. Rancangan yang belum diputuskan diberi label (USULAN). Aturan yang bergantung pada CR-001 atau CR-002 menyebut CR itu.
- Pertanyaan baru yang mengubah aturan memakai ID sementara `OQ-NEW-23` dan seterusnya (TASK-006 melanjutkan nomor TASK-005), disertai satu usulan. Jangan mengulang pertanyaan yang sudah ada di register.
- Jangan menamai item spesifik di luar contoh PO. Jangan menulis teks pesan pemain.
- Bila bab yang sudah ada bertentangan dengan bab baru, jangan ubah bab lama; catat konfliknya di "Hasil".
- Bahasa Indonesia baku, ringkas.

## Isi khusus per bab
- **07 Gathering:** pekerjaan dasar Miner dan penambangan lintas profesi menurut OS-LOOP-002. Bedakan dari `work`.
- **08 Crafting:** produksi empat profesi lain, penentuan mutu dan nomor seri (GAME-141 s.d. GAME-146), penggabungan. Akibat kegagalan produksi adalah keputusan PO: tulis sebagai OQ-NEW dengan usulan.
- **09 Recipe:** model resep per sub-profesi (kategori masukan, tahap hasil, syarat level, produk spesialti dari kedua pemasok, bahan perbaikan). Tanpa item spesifik dan jumlah final.
- **11 Buff/Debuff:** efek spesialti (GAME-140), durasi, penumpukan, prioritas, kedaluwarsa. Cegah efek menumpuk menjadi sumber uang tersembunyi (RSK-022). Periksa tabrakan dengan jeda Bab 10.
- **12 Progression:** level pemain dan level profesi, sumber EXP (`work`, quest, pekerjaan, achievement, event; OQ-025), tahap dan syarat OQ-029. Tetapkan sebagai USULAN mulai tahap mana syarat itu berlaku, karena OS-LOOP memakai "tahap lanjut" dan "endgame" bergantian. Usulan yang sudah ada: EXP achievement dan event masuk ke level pemain.
- **18 Quest:** quest pemula (sumber uang pertama, cair per langkah), quest harian, dan ujian Onee-sama yang membuka tahap berikutnya dengan memakai bahan buatan pemain lain. Quest adalah jalur progres utama (PO).
- **19 Achievement:** koleksi, gelar, EXP satu kali per achievement.
- **25 Mahakarya:** satu karya puncak per profesi yang diakui Onee-sama. Usulan yang perlu dirinci: memakai bahan langka dan hasil kerja kelima profesi buatan pemain lain, tampil di profil bersama nama pembuat dan pemasok, memiliki nomor seri. Tentukan sebagai USULAN apakah Mahakarya dapat dijual, aus, atau dibuat lebih dari sekali.

## Output yang diharapkan
- `docs/02-gdd/07-gathering.md`, `08-crafting.md`, `09-recipe.md`, `11-buff-debuff.md`, `12-progression.md`, `18-quest.md`, `19-achievement.md`, `25-mahakarya.md`
- Kolom Status bab terkait di OS-GDD-001 menjadi "Draf 0.1"
- Bagian "Hasil" di brief ini, termasuk daftar OQ-NEW dan konflik antarbab

## Kriteria selesai
- [x] Setiap bab memuat sepuluh bagian
- [x] Setiap ID unik di seluruh `docs/02-gdd/` dan berada dalam rentang babnya (periksa dengan perintah pencarian)
- [x] Tidak ada angka permainan tanpa sumber keputusan PO; setiap parameter terdaftar
- [x] Tidak ada jalur EXP, quest atau hadiah yang meloloskan tahap lanjut atau Mahakarya tanpa bahan buatan pemain lain
- [x] Setiap sub-profesi OS-LOOP-002 memiliki model resep
- [x] Register, CR, OS-LOOP-001, OS-LOOP-002 dan bab lama tidak diubah
- [x] HANDOFF diperbarui (Instruksi: brief TASK-005 dari Claude)

---

## Hasil (diisi Codex)
- Ringkasan: Delapan bab Draf 0.1 memuat 128 aturan baru. PowerShell (`Select-String` dengan pola `^GAME-(\d{3}) ` dan pemeriksaan rentang induk) menemukan 296 ID unik dalam rentang di 17 bab. Setiap bab baru memiliki sepuluh bagian. Semua 24 nama parameter berbeda terdaftar pada bab pemakainya (29 entri). Pencocokan cabang dan konsumen dengan OS-LOOP-002 menemukan seluruh sepuluh jalur di GAME-322–331. Kedua masukan per jalur diperiksa terhadap tabel graf.
- Berkas berubah: `docs/02-gdd/` (07-gathering, 08-crafting, 09-recipe, 11-buff-debuff, 12-progression, 18-quest, 19-achievement, 25-mahakarya dan kolom status OS-GDD-001), brief ini dan `docs/ai/HANDOFF.md`. Register, CR, kedua loop dan bab lama tidak disunting.
- OPEN QUESTION: OQ-NEW-23 akibat kegagalan produksi, 24 kelayakan hasil gabungan, 25 bahan perbaikan, 26 prioritas efek dan jeda, 27 manfaat Builder tanpa batas stok, 28 tahap wajib ujian, 29 urutan hadiah awal dan `work`, 30 identitas achievement. Nomor berikutnya untuk TASK-006 adalah OQ-NEW-31. Rincian Mahakarya tetap di OQ-050.
- Asumsi: Semua rancangan berlabel USULAN menunggu PO. Produksi sah selalu berhasil. Ujian terpisah berlaku saat memasuki late game dan endgame. EXP achievement dan event masuk ke pemain. Mahakarya dapat dibuat ulang, terikat pada pembuat dan tidak aus. Pasokan kelima profesi harus berasal dari pemain lain, termasuk profesi pembuat sendiri.
- Hal yang belum selesai / risiko: CR-001 dan CR-002 masih Proposed. Independensi akun tetap OQ-030. Simulasi Phase 7 perlu menguji ketersediaan rekan seprofesi, daya beli awal dan dampak bonus. Pemeriksaan ini menilai aturan tertulis, tanpa simulasi ekonomi atau persetujuan Gate 1.
- Tinjauan Claude 2026-12-22: diterima sebagai Draf 0.1. OQ-NEW-23 s.d. OQ-NEW-30 menjadi OQ-055 s.d. OQ-062. Ditambahkan GAME-226–227 (biaya pindah profesi), GAME-416 dan GAME-697–698 (quest mingguan, sebelumnya tidak ada sumber jelas untuk bahan langka dari quest).

### Pemeriksaan antarbab

| Kasus | Hasil penelusuran |
|---|---|
| EXP maksimum dari pekerjaan dasar, `work`, quest harian, achievement atau event | GAME-448–450 dan GAME-685–687 tetap menuntut pekerjaan baru per ujian. Resep ujian tersedia sebelum tahap tujuan agar syarat tidak melingkar (GAME-336). |
| Barang jadi, stok sendiri lewat perantara, satu unit dasar atau hadiah tanpa pembuat | GAME-208, GAME-342 dan GAME-690 menolak masukan yang tidak sah. GAME-968–969 dan GAME-978 memisahkan bahan langka tambahan dari seluruh pasokan wajib Mahakarya. |
| GAME-141 dan GAME-146 | Undian mutu umum bertabrakan dengan kenaikan pasti saat penggabungan. GAME-283 dan GAME-285 memakai aturan khusus penggabungan. Usulan GAME-290 menutup penyamaran asal melalui pembuat baru. |
| GAME-140 dan GAME-361, GAME-378 | Jeda bersama dapat mempercepat `work`. GAME-403, GAME-408 dan GAME-411 mengusulkan potongan hanya antarpekerjaan barang selama efek yang sama masih aktif. Jeda penuh berlaku untuk `work`. |
| GAME-140 dan OQ-041 | Tanpa batas stok, bonus Builder tidak berguna. GAME-406 menolak pemakaian sia-sia. Alternatif OQ-NEW-27 bergantung pada biaya perbaikan mandiri yang juga belum disetujui. |
| GAME-055 dan GAME-223 | Profesi aktif memungkinkan `work` sebelum pembayaran quest bila langkah pertama ditunda. GAME-682 dan GAME-692 mengusulkan pembayaran saat pemilihan pertama. |
| GAME-139 dan OQ-043 | Bahan langka yang habis saat pembuatan perlu dibedakan dari barang langka yang diusulkan aus dan bisa diperbaiki. PO perlu menegaskan kategori ini. |
