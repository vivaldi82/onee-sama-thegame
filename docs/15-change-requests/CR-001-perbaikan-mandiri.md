# CR-001: Perbaikan barang oleh pemilik hingga batas tertentu

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-001 |
| Tanggal Diajukan | 2026-12-22 |
| Pengaju | Vivaldi (PO), ditulis Claude |
| Kelas | Major (aturan permainan) |
| Requested Change | Pemilik barang, apa pun profesinya, dapat memperbaiki barangnya sendiri hingga batas tertentu. Setelah batas itu habis, perbaikan memerlukan pemain dengan profesi pembuat kategori barang yang aktif. |
| Reason | PO 2026-12-22 21:56 (UTC+9): "Saya setuju A, dengan catatan barang bisa diperbaiki sendiri oleh player hingga batas tertentu sebelum akhirnya dia harus minta bantuan player dengan profesi terkait." |
| Affected Systems | Equipment, Currency, Job |
| Affected Documents | OS-LOOP-002 1.0 §Permintaan setelah progresi maksimal (OQ-028: barang diperbaiki profesi pembuatnya); OS-LOOP-001 1.0 §Progression Loop (kalimat perbaikan atau penggantian oleh spesialisasi pemasok) |
| Affected Requirements | GAME-164, GAME-165, GAME-167, GAME-176 s.d. GAME-179 |
| Database Impact | Tidak ada. Skema belum ada; barang perlu mencatat sisa perbaikan mandiri (Phase 6). |
| Economy Impact | Ada. Permintaan perbaikan ke Blacksmith dan Builder berkurang (RSK-019). Biaya perbaikan mandiri menjadi sink uang bila disetujui. Simulasi di Phase 7. |
| Security Impact | Tidak ada ancaman baru di luar klik ganda dan aksi bersamaan yang sudah diatur GAME-172 dan GAME-173. |
| Migration Required | Tidak |
| Testing Required | Uji batas perbaikan mandiri, penolakan setelah batas, dan pergantian pemilik di tengah siklus. |
| Player Communication | Tidak, permainan belum dirilis. |
| Decision | Approved |
| Decision Date | 2026-12-22 |
| Decision Rationale | PO menyetujui lewat kartu keputusan (22:32 UTC+9). Besaran diuji di Phase 7. |
| Related ADR | — |
| Implemented In | OS-LOOP-001 1.1, OS-LOOP-002 1.1, OS-GDD-001 0.1 |
