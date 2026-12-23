# CR-002: Mahakarya, mutu barang, temuan server dan boss dalam core loop

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-002 |
| Tanggal Diajukan | 2026-12-22 |
| Pengaju | Vivaldi (PO), ditulis Claude |
| Kelas | Major (fitur baru dan aturan permainan) |
| Requested Change | (1) Mahakarya yang diakui Onee-sama menjadi tujuan akhir pemain. (2) Perlengkapan, struktur dan Mahakarya memiliki mutu serta nomor seri, dan dapat digabung. (3) Keramaian obrolan dan voice chat memunculkan temuan langka dengan jatah ketat. (4) Boss menjadi salah satu sumber barang langka. (5) Command `work` memberi uang, EXP pemain dan EXP profesi. |
| Reason | PO 2026-12-22 21:46, 21:51, 22:22, 22:26 dan 22:28 (UTC+9). PO menginginkan tujuan yang kuat bagi pemain, kejutan, dan pasar yang tetap ramai. Kutipan ada di HANDOFF. |
| Affected Systems | Item, Equipment, Crafting, Currency, Progression, Quest, Achievement, Event, Marketplace, ditambah tiga sistem baru: Temuan, Boss, Mahakarya |
| Affected Documents | OS-LOOP-001 1.0 §Core Gameplay Loop, §Reward Loop, §Progression Loop (Endgame), §Game Pillars; OS-GDD-001 0.1 |
| Affected Requirements | GAME-055 s.d. 058, GAME-138 s.d. 146, GAME-223 s.d. 225, GAME-377, GAME-378, rentang GAME-901 s.d. 999 |
| Database Impact | Tidak ada. Skema belum ada; kebutuhan data diteruskan ke Phase 6. |
| Economy Impact | Ada. Sumber uang baru (`work`, quest) dan sumber barang bermutu tinggi (temuan, boss). Penggabungan dan Mahakarya menjadi sink barang. Simulasi di Phase 7. |
| Security Impact | Ada. Spam obrolan, menetap di voice tanpa bermain, server buatan dan akun ganda untuk menuai temuan (Phase 9). |
| Migration Required | Tidak |
| Testing Required | Uji ulang graf OS-LOOP-002 agar barang dari temuan dan boss tidak memutus kebutuhan antarprofesi. |
| Player Communication | Tidak, permainan belum dirilis. |
| Decision | Approved |
| Decision Date | 2026-12-22 |
| Decision Rationale | PO menyetujui lewat kartu keputusan (22:32 UTC+9). Lingkup MVP di Phase 4, besaran di Phase 7. |
| Related ADR | — |
| Implemented In | OS-LOOP-001 1.1, OS-GDD-001 0.1 |

Lingkup MVP untuk setiap sistem baru diputuskan di Phase 4 (RSK-001). CR ini hanya memasukkannya ke rancangan permainan.

**Uji ulang graf (2026-12-22, telaah aturan tertulis, belum simulasi).** Barang dari temuan, boss, event dan quest tidak menggantikan masukan wajib mana pun (GAME-139, GAME-690, GAME-914, GAME-941, GAME-978). Uji hapus profesi di OS-LOOP-002 karena itu tetap berlaku tanpa perubahan. Boss dan Mahakarya menambah permintaan ke kelima profesi (GAME-933, GAME-968).
