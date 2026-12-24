# CR-004: Papan permintaan, syarat alat, kejadian saat bekerja dan hadiah tujuh hari

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-004 |
| Tanggal Diajukan | 2026-12-24 |
| Pengaju | Vivaldi (PO), ditulis Claude |
| Kelas | Major (fitur baru dan aturan permainan) |
| Requested Change | (1) Papan permintaan barang dan jasa, termasuk permintaan pemilik bot atas nama Onee-sama dengan anggaran mingguan. (2) Mutu lebih tinggi lebih awet, dan alat bermutu cukup menjadi syarat pekerjaan lanjutan. (3) Barang gabungan boleh dipakai untuk pekerjaan lanjutan bila pemakainya bukan pembuat barang asal. (4) Kejadian saat bekerja dengan pilihan aman atau berisiko. (5) Hadiah tujuh hari pemain baru yang memuat alat sederhana. (6) Temuan server memberi barang biasa yang boleh dijual dan peluang sangat kecil untuk potret Onee-sama, bukan lagi bahan langka. |
| Reason | PO 2026-12-24 18:51 (UTC+9): "Saya setuju Poin A" untuk papan permintaan, dengan tambahan quest buatan pemilik bot. PO 18:54: "Saya setuju A, Selain lebih awet mungkin tools tingkat atas juga dijadikan requirement untuk membuat material atau barang dengan kualitas lebih tinggi". PO memilih "Tulis semuanya sekarang" untuk ide rilis pertama. PO 18:56: "Saya sepakat dengan anggaran". |
| Affected Systems | Marketplace, Equipment, Job, Crafting, Recipe, Quest, Temuan, Currency |
| Affected Documents | OS-LOOP-001 1.2 §Reward Loop dan §Social Interaction; OS-LOOP-002 1.2 §Uji pasar kosong (syarat alat dan barang gabungan); OS-GDD-001 0.1 |
| Affected Requirements | GAME-181, GAME-183, GAME-228, GAME-232 s.d. GAME-235, GAME-290, GAME-296, GAME-333, GAME-547 s.d. GAME-560, GAME-699 s.d. GAME-704, GAME-773, GAME-907, GAME-918, GAME-919 |
| Database Impact | Tidak ada. Skema belum ada; kebutuhan data diteruskan ke Phase 6. |
| Economy Impact | Ada. Dua sumber uang baru (GAME-552, GAME-699) dan tiga sumber barang setara hasil dasar. Barang awet mengurangi permintaan pengganti. Simulasi di Phase 7. |
| Security Impact | Ada. Akun ganda dapat mengumpulkan hadiah tujuh hari (RSK-015), dan pemilik bot dapat menerbitkan uang sampai batas anggaran (GAME-560). |
| Migration Required | Tidak |
| Testing Required | Uji alat pertama yang memenuhi `MUTU_ALAT_LANJUTAN` tanpa pekerjaan lanjutan, barang gabungan dengan pembuat campuran, pembatalan permintaan, serta hadiah tujuh hari setelah pindah profesi. |
| Player Communication | Tidak, permainan belum dirilis. |
| Decision | Approved |
| Decision Date | 2026-12-24 |
| Decision Rationale | PO 2026-12-24 19:01 (UTC+9): "Saya setuju dengan CR-004". Rincian aturan yang tidak tertera di dokumen ini, misalnya batas mutu GAME-296, tetap berlabel USULAN sampai PO menilai GDD 1.0. |
| Related ADR | — |
| Implemented In | OS-LOOP-001 1.3, OS-LOOP-002 1.3, OS-GDD-001 0.1 |
