| Field | Nilai |
|---|---|
| Document ID | OS-VIS-001 |
| Title | Onee-sama Product Vision |
| Version | 1.0 |
| Status | Approved (Baseline) |
| Owner | Vivaldi (Product Owner) |
| Created | 2026-12-20 |
| Last Updated | 2026-12-21 |
| Approved By | Vivaldi (Product Owner), Gate 0 |
| Approval Date | 2026-12-21 |
| Related ADR | — |
| Related CR | — |
| Supersedes | — |

# Product Vision

## Product Vision

Onee-sama adalah permainan Discord tempat teman-teman saling membutuhkan lewat profesi yang mereka pilih. Bantuan kecil hari ini memberi mereka cerita untuk dibahas dan alasan untuk bermain bersama lagi besok.

Seorang pemain bisa memulai obrolan dengan menanyakan siapa yang dapat membantunya. Temannya ikut bermain karena hasil kerjanya berguna bagi orang lain. Keduanya bisa bersaing sambil tetap mengandalkan satu sama lain. Saat bertemu lagi, mereka punya alasan untuk menanyakan kelanjutan pekerjaan yang mereka mulai bersama.

## Target User

Sasaran awalnya adalah kelompok teman yang bermain di server Discord dan menikmati interaksi sosial, terutama pemain yang senang bekerja sama sambil sesekali bersaing. PO memperkirakan sekitar **5 server pada tahun pertama**. Angka ini menghitung server, bukan jumlah anggota atau pemain aktif. **OPEN QUESTION OQ-019** menyangkut ukuran kelompok di tiap server.

## Product Identity

**Onee-sama** hadir sebagai kakak perempuan yang anggun dan elegan, sekaligus administrator permainan. Ia membimbing pemain dengan lembut dan menegur dengan tegas ketika mereka melanggar aturan. Untuk pelanggaran berat, nadanya boleh tajam dalam batas "kakak perempuan galak yang memarahi kebodohan adiknya". Bahasa utama Indonesia; pemain dapat memilih bahasa Inggris lewat pengaturan pribadi (OQ-020, diputuskan PO 2026-12-20).

## Design Philosophy

1. Utamakan interaksi yang memberi teman kesempatan untuk menanggapi atau ikut membantu.
2. Pertahankan alasan untuk bekerja sama ketika kemudahan bermain sendiri mengurangi kebutuhan akan profesi lain.
3. Nilai kegunaan setiap profesi dari apa yang bisa dilakukan pemain lain berkat kontribusinya.
4. Pertahankan ruang untuk bersaing selama pemain masih diuntungkan ketika membantu satu sama lain.
5. Jaga keseimbangan antarprofesi: tidak ada pemain yang dirugikan karena profesinya, dan tidak ada profesi yang dianggap tidak berguna (Q9).

## Core Gameplay Concept

Seorang pemain ingin melanjutkan pekerjaannya dan mencari teman yang memiliki keahlian berbeda. Lewat perintah interaktif di Discord, mereka bisa saling membantu dan melihat bagaimana hasil kerja masing-masing dipakai. Miner, Blacksmith, Jewelcraft, Alchemy, dan Builder berbagi satu ekonomi lintas server. Ketika para pemain kembali, mereka bisa mencari tahu apa yang terjadi dengan hasil kerja kemarin dan siapa yang kini membutuhkan bantuan mereka.

## Batas visi

Jika suatu profesi sepi, teman yang membutuhkan hasil kerjanya bisa ikut terhambat. Karena itu sistem mengenali profesi yang sepi secara otomatis dan memberi bonus kepada pemain baru yang memilihnya (OQ-016, diputuskan PO; algoritma dan besaran belum ditetapkan). Bonus server PO perlu ditimbang terhadap keadilan lintas server (OQ-012). Situs pemain masuk MVP (OQ-013) dan menambah beban bagi satu pengembang yang mengejar rilis cepat.

Dasar visi ini adalah [jawaban PO Q1–6 dan Q9–10](../00-project/phase0-po-input.md) dan [Playbook §1.4](../00-project/OS-PLAYBOOK-001_v2.3.md). Lihat [Project Charter](../00-project/OS-CHT-001_Project-Charter.md) untuk batas proyek, [OS-OQ-001](../00-project/OS-OQ-001_Open-Questions-Register.md) untuk pertanyaan terdaftar (OQ-019, OQ-020).
