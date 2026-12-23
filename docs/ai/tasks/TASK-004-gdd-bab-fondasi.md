# TASK-004: Draf GDD bab fondasi (01–06, 10, 14, 15)

- Dibuat oleh: Claude
- Tanggal: 2026-12-22
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: medium (RULEBOOK §10.4, drafting aturan per sistem)
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Draf selesai, menunggu review Claude

## Fase dan batas
Fase aktif: Phase 2. Batas (RULEBOOK §3): dilarang menetapkan angka final, mengunci skema, dan menulis angka ekonomi di kode. Tidak ada kode, tabel basis data, atau teks pesan pemain.

## Tujuan
Menulis draf 0.1 sembilan bab GDD yang menjadi dasar bab lain: Player, Currency, Inventory, Item, Equipment, Job, Cooldown dan energi, Marketplace, Trading. Bab sisanya dikerjakan setelah PO menjawab OQ-025, OQ-035, OQ-036, dan OQ-037.

## Dokumen input (baca, jangan diringkas ulang)
- `docs/02-gdd/OS-GDD-001_Game-Design-Document.md`: aturan penulisan, nama berkas, rentang ID
- `docs/01-product/OS-LOOP-001_Core-Loop-Document.md` dan `docs/01-product/OS-LOOP-002_Job-Ecosystem-Map.md` (Approved 1.0, jangan diubah)
- `docs/01-product/phase1-exploration-notes.md`: arahan PO verbatim
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md`
- `docs/00-project/OS-RSK-001_Risk-Register.md`: RSK-002, RSK-003, RSK-015, RSK-017 s.d. RSK-022
- `docs/00-project/OS-PLAYBOOK-001_v2.3.md` PHASE 2 §E, §F, §J, §K, §N (cari judulnya, jangan muat seluruh playbook)

## Batasan
- Ikuti "Aturan penulisan" di OS-GDD-001. Tidak ada angka baru. Pakai nama parameter dan daftarkan di "Parameter terbuka" beserta satuan dan sumber penurunannya. Angka yang sudah diputuskan PO (misalnya dua sub-profesi, Session Model) boleh dirujuk.
- Mata uang bilangan bulat pada satuan terkecil (Playbook Phase 2 §J).
- Interaksi hanya lewat slash command Discord. Transaksi lewat situs masih OQ-021; jangan mengandaikannya.
- Jangan menjawab OQ-025, OQ-035, OQ-036, OQ-037, OQ-012, OQ-021, OQ-030. Bila sebuah aturan bergantung padanya, tulis aturan yang berlaku pada semua pilihan dan rujuk ID-nya.
- Keputusan rasa atau sosial yang belum ada (misalnya barang apa yang boleh diperdagangkan, akibat keluar dari server) ditulis sebagai OPEN QUESTION format RULEBOOK §4 dengan ID sementara `OQ-NEW-11` dan seterusnya, disertai satu usulan. Gabungkan yang serupa; hanya yang mengubah aturan.
- Barang harus menyimpan pembuat aslinya, karena OQ-029 menilai asal dari pembuat. Tulis akibatnya pada penumpukan barang (stack) di bab Item dan Inventory.
- Bedakan pekerjaan dasar, produksi lintas profesi, dan pekerjaan lanjutan sesuai OS-LOOP-002 §Uji pasar kosong.
- Jangan menamai item spesifik di luar contoh PO. Pakai kategori hasil dari OS-LOOP-002.
- Setiap bab membahas klik ganda, aksi bersamaan, akun ganda, dan penyalahgunaan hadiah berulang sejauh relevan dengan sistemnya. Tulis hasil yang harus terlihat, bukan mekanisme basis datanya.
- Bahasa Indonesia baku, ringkas. Bab tanpa kasus tertentu cukup menulis "Tidak berlaku" dengan alasannya.

## Output yang diharapkan
- `docs/02-gdd/01-player.md`, `02-currency.md`, `03-inventory.md`, `04-item.md`, `05-equipment.md`, `06-job.md`, `10-cooldown.md`, `14-marketplace.md`, `15-trading.md`
- Kolom Status di tabel bab OS-GDD-001 untuk sembilan bab itu menjadi "Draf 0.1"
- Bagian "Hasil" di brief ini, termasuk daftar OQ-NEW dan konflik antarbab yang ditemukan

## Kriteria selesai
- [x] Sembilan bab memuat semua bagian pada "Aturan penulisan"
- [x] Setiap ID unik dan berada dalam rentang babnya (periksa dengan perintah pencarian)
- [x] Tidak ada angka permainan tanpa sumber keputusan PO
- [x] Setiap parameter yang dipakai terdaftar di "Parameter terbuka"
- [x] Aturan pindah profesi menutup pengambilan bonus berulang (OQ-002, OQ-016)
- [x] Register, OS-LOOP-001, dan OS-LOOP-002 tidak diubah
- [x] HANDOFF diperbarui (Instruksi: brief TASK-004 dari Claude)

---

## Hasil (diisi Codex)
- Ringkasan: Bab 01–06, 10, 14 dan 15 berstatus Draf 0.1. Pencarian PowerShell dengan Select-String dan pemeriksaan rentang menemukan 143 ID unik dalam rentang masing-masing. Setiap bab memiliki sepuluh bagian. Seluruh 19 parameter tercantum beserta satuan dan dasar penurunan. GAME-217, GAME-218 dan GAME-222 menutup pengulangan bonus awal.
- Berkas berubah: sembilan berkas bab sesuai daftar keluaran, induk OS-GDD-001, brief ini dan docs/ai/HANDOFF.md. Register dan kedua baseline loop tetap utuh.
- OPEN QUESTION sementara untuk ditinjau Claude dan PO:
  - Bab 01 memuat OQ-NEW-11 (keluar dari server terakhir) dan OQ-NEW-12 (akhir perlindungan pemain baru).
  - Bab 02 dan 03 memuat OQ-NEW-13 (plafon saldo) dan OQ-NEW-14 (kapasitas, tumpukan dan kelebihan hasil).
  - Bab 04 memuat OQ-NEW-15 (barang yang dapat ditumpuk atau diperdagangkan) dan OQ-NEW-16 (kelangkaan).
  - Bab 05 dan 06 memuat OQ-NEW-17 (siklus perbaikan) dan OQ-NEW-18 (pengukuran profesi sepi dan bentuk bonus).
  - Bab 10 memuat OQ-NEW-19 (cakupan jeda dan biaya energi) dan OQ-NEW-20 (pergantian periode).
  - Bab 14 dan 15 memuat OQ-NEW-21 (harga, biaya, batas dan masa penawaran) dan OQ-NEW-22 (bentuk dan batas perdagangan langsung).
- Konflik antarbab: tidak ditemukan pertentangan tersisa pada aturan bersama. Bab 03–06 memisahkan pembuat dari pemilik dan pelaksana perbaikan agar tumpukan atau penjualan kembali tidak meloloskan stok sendiri. Bab 14–15 mencegah penyerahan ganda atas stok yang sama. Bab 10 membedakan jeda kerja dari jeda pindah Bab 06. Biaya kedua jalur masih perlu dibandingkan agar perdagangan langsung tidak menghindari biaya pasar.
- Asumsi: batas kapasitas dan saldo serta perdagangan langsung bersifat bersyarat. Angka Bersambung mengikuti OS-LOOP-001. Usulan dalam OQ sementara belum menjadi keputusan PO.
- Hal yang belum selesai / risiko: OQ-025 (sisa), OQ-035, OQ-036 dan OQ-037 menunggu PO. OQ-012, OQ-021 dan OQ-030 tetap terbuka. Daya beli awal, independensi akun dan keseimbangan nilai belum terbukti. Peninjauan Claude dan pemindahan OQ sementara ke register berada di luar brief.
- Tinjauan Claude 2026-12-22: diterima sebagai Draf 0.1. OQ-NEW-11 s.d. OQ-NEW-22 menjadi OQ-038 s.d. OQ-049. Bab 01, 02, 04, 06 dan 10 ditambah aturan dari keputusan PO yang datang saat brief berjalan (GAME-016, 055–058, 137–139, 223–225, 377–378). Usulan batas hari diubah dari UTC ke WIB.
