# TASK-036 · Tinjauan revisi FR-001–006 dan usulan CR-006

- Dibuat oleh: Codex
- Tanggal: 2026-12-29
- Dikerjakan oleh: Codex (dialihkan PO dari Claude pada 2026-12-29)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Done (pemeriksaan dokumen, batas sesi dicatat di Hasil)

## Fase dan batas
Phase 3. Tinjau pada sesi terpisah di worktree simulasi-ekonomi. Tanpa Git, simulasi, kode fitur atau perubahan baseline.

## Tujuan
Uji apakah revisi menutup setiap temuan TASK-035 dan apakah T1 serta T2 tetap terbatas pada dua kasus TASK-034.

## Dokumen input
- RULEBOOK.md, docs/ai/HANDOFF.md dan docs/00-project/OS-PLAYBOOK-001_v2.3.md §5, §7, Phase 3
- docs/ai/tasks/TASK-034-review-cr-005.md dan docs/ai/tasks/TASK-035-review-srs-rtm.md bagian Hasil
- docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md dan docs/03-requirements/OS-RTM-001_Requirement-Traceability-Matrix.md versi 0.2
- docs/00-project/OS-OQ-001_Open-Questions-Register.md OQ-005/007/071–073
- docs/02-gdd/OS-GDD-001_Game-Design-Document.md dan bab sumber FR serta T1–T2
- docs/15-change-requests/CR-005-ekonomi-s0.md dan docs/15-change-requests/CR-006-bonus-kit-exp-builder.md

## Batasan
Tinjau saja. Jangan mengubah SRS, RTM, CR atau mengambil keputusan PO.

## Output yang diharapkan
Isi Hasil dengan bukti per FR dan per usulan, contoh perilaku salah yang masih dapat lolos, serta saran bila ada. Catat hasil pada HANDOFF.

## Kriteria selesai
- [x] Periksa kecocokan dua arah RTM, kontrol positif dan negatif serta konflik antaraturan.
- [x] Uji penalaran atas stok sementara, satu hak untuk dua pembelian, izin, kompensasi dan log.
- [x] Periksa batas bonus, biaya kegagalan dan keausan pada kedua usulan.
- [x] HANDOFF diperbarui.

## Hasil

PO menyetujui T1 dan T2 dalam CR-006 dan mengalihkan TASK-036 dari Claude ke Codex pada 2026-12-29. Pemeriksaan dokumen selesai. Codex memeriksa sumber lokal ulang dalam percakapan yang juga dipakai untuk menyusun draf. Syarat sesi terpisah menurut RULEBOOK §8 masih terbuka. Claude tidak ikut meninjau.

**Kesimpulan.** Revisi 0.2 menanggapi keenam temuan TASK-035. T1 dan T2 menyelesaikan ambiguitas yang dimaksud dalam TASK-034. Tidak ditemukan pertentangan baru yang mengharuskan perubahan keputusan PO. Dua pemeriksaan tambahan paling penting menyangkut pemakaian hitungan terakhir dan koreksi ganda. Semua contoh di bawah merupakan uji penalaran atas teks, bukan kegagalan yang diamati pada perangkat lunak.

### Kriteria dan contoh pembeda

| ID dan bukti SRS 0.2 | Hasil terhadap TASK-035 | Perilaku salah yang masih bisa lolos dan saran |
|---|---|---|
| FR-001, baris 59–60, GAME-002 | Kedua arah perubahan dan isolasi akun sudah diuji pada empat kelompok data. | Pemeriksaan yang hanya mengubah X tidak mendeteksi bila perubahan oleh Y ikut menimpa X. Ulangi dengan peran akun ditukar dan gunakan aksi yang tidak melibatkan akun pembanding. |
| FR-002, baris 68–72, GAME-240/372/469/471/849 | Kedua biaya, batas n terhadap k, kegagalan, pengulangan dan perpindahan terpisah sudah tercakup. | Pengulangan dapat membebankan uang atau energi lagi meski hitungan tetap benar. Pada pengulangan praktik bandingkan seluruh efek pada tabel FR-004, termasuk ketika dikirim ulang setelah ganti pekan (GAME-051/064). |
| FR-003, baris 81–85, GAME-469/471/529 | Harga atau unit berubah serta biaya akhir berbeda memicu penolakan. Perubahan sementara stok lain dengan unit, harga dan biaya akhir tetap tidak membatalkan praktik. | Uji yang hanya mengubah stok di sisi ambang yang sama tidak mendeteksi pembatalan keliru saat biaya sempat berubah. Bila ambang memungkinkan, mulai tepat pada ambang, tarik satu unit lain, pulihkan sebelum penyelesaian. Harus berhasil. Ulangi tanpa pemulihan dan harapkan penolakan. Pastikan penawaran sendiri, kedaluwarsa atau tak sah tidak bisa menggantikan unit yang ditarik. |
| FR-004, baris 94–104, GAME-096/240/469–471/524/807/849 | Dua pembeli untuk satu unit, satu akun untuk dua unit, pengikatan, konsumsi dan pembekuan lebih dulu sudah dibedakan. | GAME-379 memulai jeda bersama. Penolakan kedua karena jeda saja dapat membuat uji lulus walau sisa hitungan tidak dicek ulang. Setelah jeda berakhir, coba penawaran yang tersisa tanpa work baru, dengan syarat lain tetap sah dan n = 0. Harus gagal tanpa efek. Pulihkan tepat k dengan work sah, tunggu jeda dan ulangi sebagai kontrol positif. Untuk bukti konkurensi, periksa juga bahwa kedua permintaan tidak dapat membelanjakan hitungan yang sama ketika keduanya sudah melewati pemeriksaan awal. |
| FR-005, baris 112–115, OQ-005/007, GAME-802/811/817 | Uji mencakup kelengkapan, isolasi, upaya tulis, kompensasi dan penolakan baca. | Menyembunyikan tombol dapat memenuhi frasa “tidak tersedia” walau operasi tulis masih diterima. Di SEC uji penolakan pada sisi layanan untuk jalur yang tersedia dan baca ulang entri. Uji juga akun yang hak bacanya dicabut setelah membuka riwayat. |
| FR-006, baris 124–129, OQ-005/007, GAME-802/803/809–813/816–818 | Lima kombinasi tidak lengkap dan satu kombinasi lengkap membedakan penolakan menyeluruh dari aksi sah. Persetujuan pemilik, izin, pelaku dalam log dan pengulangan konfirmasi tercakup. | Dua permintaan berbeda untuk selisih yang sama bisa lolos pengaman pengulangan satu konfirmasi. Uji dua koreksi penuh serentak atas satu selisih terbukti. Total pemulihan tidak boleh melebihi selisih, entri lama tetap dan log keberhasilan sesuai tindakan aktual. Pisahkan pengajuan moderator dari persetujuan pemilik. Tambahkan kasus koreksi tanpa bukti dan stok tidak cukup agar koreksi sebagian terdeteksi. |

### CR-006 yang disetujui PO

- **T1, GAME-233–238/240, OQ-071.** Hanya sukses setelah konsumsi kit memberikan bahan terikat tanpa pembuat. Blacksmith menerima logam dan Jewelcraft kristal menurut profesi saat work asal. Sukses tanpa kit hanya memberi bonus EXP pemain. Kegagalan setelah undian menghabiskan kit yang dipakai. Penolakan sebelum undian tidak menghabiskannya. Pilihan aman dan kedaluwarsa tidak memakai kit. Ini sejalan dengan OS-GDD-003 dan pemetaan CR-005. Saat menyiapkan uji, batasi baris “Kit tidak tersedia” pada permintaan **dengan kit** agar jalur biasa tetap terbuka. Bandingkan juga upah, energi, EXP pekerjaan dan satu hitungan asal setelah dua jawaban bersaing tepat di batas waktu. Tidak ada perubahan hadiah cerita graf.
- **T2, GAME-149/153/157/163/288/344/379/405/416.** Pengecualian menyebut hanya resep GAME-344. Kit, peningkatan bengkel, perawatan dan perabot tetap tanpa EXP pemain, profesi dan tertahan. Sukses tetap memakai energi, memulai jeda dan mengauskan barang event terpasang sekali. Kegagalan resep tidak menghabiskan bahan, energi atau daya tahan dan tidak memulai jeda. Mencegah bonus dengan menonaktifkan seluruh efek akan salah. Uji pekerjaan graf pemberi EXP dengan barang event yang sama sebagai pembanding serta ulangi resep tambahan dengan spesialti Jewelcraft aktif untuk mendeteksi bonus yang muncul kembali. Efek quest dan boss tetap di luar perubahan.
- **Batas penerapan.** CR-006 masih memuat Proposed karena brief melarang penyuntingan CR. Persetujuan PO tercatat di sini dan di HANDOFF. Belum ada perubahan baseline. Perbandingan pasokan, konsumsi kit, penjualan Miner/Builder, EXP dan waktu gerbang yang diminta CR-006 belum dijalankan. TASK-036 melarang simulasi. Angka S0 terdahulu tidak membuktikan dampak kedua perubahan.

### Bukti pemeriksaan lokal

Pemeriksaan Python dari berkas bab, Rule Index, RTM dan SRS menghitung ulang 543 ID unik pada 25 bab sesuai bab masing-masing. Ada 11 ID dengan tautan awal, 521 belum, 9 draf Post-MVP dan 2 DEPRECATED. Dua dari 12 baris admin bertaut ke FR. Seluruh 19 pasangan cocok dua arah tanpa duplikasi, terdiri atas 17 relasi GAME dan 2 relasi OQ. Keenam FR memiliki 21 blok GIVEN–WHEN–THEN dengan sebaran 2/5/3/3/4/4. GAME-153/236/344 belum mempunyai FR langsung. GAME-379 dan GAME-063/064 masih perlu ditelusuri saat merinci jeda dan peralihan tarif. Sumber web admin tetap OQ-005/007.

- Berkas berubah: TASK-036 dan HANDOFF.
- OPEN QUESTION: tidak ada yang baru. OQ-074/075 tetap terbuka.
- Asumsi: contoh pembeda mempertahankan syarat lain tetap sah dan mengisolasi satu sebab kegagalan. Tidak ada angka ekonomi yang ditetapkan.
- Batas tinjauan: belum ada tinjauan sesi terpisah, simulasi atau uji implementasi. Tidak ada operasi Git.
