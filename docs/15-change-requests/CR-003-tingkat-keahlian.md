# CR-003: Tingkat keahlian profesi dan ujian lisensi Onee-sama

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-003 |
| Tanggal Diajukan | 2026-12-23 |
| Pengaju | Vivaldi (PO), ditulis Claude |
| Kelas | Major (fitur baru dan aturan permainan) |
| Requested Change | (1) Setiap profesi memiliki tingkat keahlian Beginner, Intermediate, Advance, Master dan Legendary, dengan ujian lisensi Onee-sama di level profesi 25, 50, 75 dan 100. (2) Tanpa lulus ujian, level berhenti di gerbang dan EXP tertahan. Setelah lulus, EXP itu langsung dipakai. (3) Tingkat keahlian membuka bahan tingkat lanjut, dan Legendary membuka Mahakarya. (4) Waktu menuju tiap gerbang tumbuh menurut kuadrat level. (5) Quest harian dan mingguan ikut memberi EXP profesi. |
| Reason | PO 2026-12-23 17:49 (UTC+9) mengusulkan ujian setiap 25 level dengan EXP tertahan sebagai gerbang bahan tingkat lanjut, lalu 17:52: "saya rasa lebih tepat mengarah ke keahlian profesi (Beginner, Intermediate, Advance, Master, Legendary dan sebagainya)" dan "ujian dari onee-sama seperti ujian license keahlian". PO meminta rekomendasi rancangan. Butir 1 sampai 3 berasal dari PO. Pembagian isi tiap tingkat serta butir 4 dan 5 adalah usulan. |
| Affected Systems | Progression, Quest, Recipe, Boss, Mahakarya, Achievement |
| Affected Documents | OS-LOOP-001 1.1 §Progression Loop; OS-LOOP-002 1.1 §Uji pasar kosong (pekerjaan lanjutan kini bertingkat); OS-GDD-001 0.1 |
| Affected Requirements | GAME-444, GAME-447 s.d. GAME-463, GAME-685 s.d. GAME-687, GAME-722, GAME-953, GAME-967 |
| Database Impact | Tidak ada. Skema belum ada; kebutuhan data diteruskan ke Phase 6. |
| Economy Impact | Ada. Tingkat 2 dan 3 memakai masukan satu tingkat di bawahnya, sehingga pemain lama tetap membeli dari pemain yang lebih baru. Simulasi di Phase 7. |
| Security Impact | Ada. Akun ganda dapat memasok bahan ujian (OQ-030). |
| Migration Required | Tidak |
| Testing Required | Uji EXP tertahan yang melewati lebih dari satu gerbang, pindah profesi setelah lulus, serta pemain pertama yang belum menemukan pemasok tingkat 1 atau 2. |
| Player Communication | Tidak, permainan belum dirilis. |
| Decision | Approved |
| Decision Date | 2026-12-23 |
| Decision Rationale | PO memilih laju 16 minggu lewat kartu keputusan (17:56 UTC+9), yang juga memuat isi ujian dan pembagian tingkat. Butir 5 serta GAME-451, GAME-453, GAME-460, GAME-461 dan GAME-463 tidak tertera di kartu, sehingga tetap berlabel USULAN sampai PO menilai GDD 1.0. |
| Related ADR | — |
| Implemented In | OS-LOOP-001 1.2, OS-LOOP-002 1.2, OS-GDD-001 0.1 |

## Laju yang disetujui

Waktu dihitung untuk pemain dengan ritme Bersambung. Laju ini berlaku per profesi. Rumusnya: waktu menuju level L = `WAKTU_GERBANG` × (L ÷ 25)². Dengan `WAKTU_GERBANG` 7 hari:

| Gerbang | Lama dari gerbang sebelumnya | Total sejak mulai |
|---|---|---|
| 25 | 1 minggu | 1 minggu |
| 50 | 3 minggu | 4 minggu |
| 75 | 5 minggu | 9 minggu |
| 100 | 7 minggu | 16 minggu |

Dua gerbang pertama tercapai dalam masa uji 4 minggu (OQ-015), sehingga ujian dan pekerjaan lanjutan dapat diuji sebelum rilis dinilai. Nilai EXP diturunkan dari waktu ini di Phase 7.
