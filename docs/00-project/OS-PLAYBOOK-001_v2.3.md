<!-- Salinan teks dari "Master Development Playbook/Pass 4 R3 - Final Book/Onee-sama_Master_Development_Playbook_v2.3_Final_Baseline_Candidate.docx", dikonversi otomatis ke Markdown pada 2026-12-20. Gambar dan Daftar Isi tidak ikut. Bila ada perbedaan, berkas .docx asli yang berlaku. Jangan diedit; perubahan playbook lewat OS-PLAYBOOK-001/CR-###. -->

ONEE-SAMA
MASTER DEVELOPMENT PLAYBOOK
SDLC, Game Design, Architecture & AI-Assisted Development Framework
Version 2.3     ·     Final Baseline Candidate     ·     Project Execution Manual
Discord Game Bot dengan ekonomi berbasis pemain dan profesi yang saling bergantung — Miner, Blacksmith, Jewelcraft, Alchemy, Builder.
Dokumen ini mengatur BAGAIMANA Onee-sama dikembangkan dengan benar, dari ide hingga live operations. Dokumen ini tidak berisi source code produksi.
# Document Control
| Document ID | OS-PLAYBOOK-001 |
| Title | Onee-sama Master Development Playbook |
| Version | 2.3 |
| Status | Final Baseline Candidate — menunggu Pass 4 re-verification independen atas v2.3 |
| Owner | Vivaldi Raditya Putra |
| Last Updated | 26 September 2026 |
| Approved By | Belum — persetujuan baseline v2.3 menjadi keputusan Product Owner berdasarkan hasil Pass 4 re-verification (v2.0 disetujui oleh Product Owner — Onee-sama) |
| Related ADR | ADR-001 s.d. ADR-008 (retroaktif, lihat Bab 8.4) |
| Related Change Request | OS-PLAYBOOK-001/CR-001 — Pass 3 Controlled Remediation (child CR-001.01 s.d. CR-001.15); OS-PLAYBOOK-001/CR-002 — Pass 3.1 Targeted Remediation (child CR-002.01 s.d. CR-002.15); OS-PLAYBOOK-001/CR-003 — Pass 3.2 Targeted Remediation (child CR-003.01 s.d. CR-003.15) |
| Related Audit | OS-PLAYBOOK-001-AUDIT-P2 (Pass 2 — Independent Critical Audit); OS-PLAYBOOK-001-REM-P3 (Pass 3 Remediation Report); OS-PLAYBOOK-001-VER-P4 (Pass 4 — Baseline Verification); OS-PLAYBOOK-001-REM-P3.1 (Pass 3.1 Remediation Report); OS-PLAYBOOK-001-VER-P4-R1 (Pass 4 Re-Verification atas v2.2); OS-PLAYBOOK-001-REM-P3.2 (Pass 3.2 Remediation Report) |
| Supersedes | OS-PLAYBOOK-001 v2.0 — berlaku setelah Product Owner menyetujui baseline v2.3 berdasarkan hasil Pass 4 re-verification |
### Riwayat Revisi
| Versi | Tanggal | Status | Ringkasan Perubahan |
| 1.x | — | Superseded | Versi awal berupa kerangka SDLC umum. |
| 2.0 | 24 Sep 2026 | Approved (baseline terakhir yang disetujui) | Penulisan ulang menyeluruh: struktur A–Q wajib per fase, Source of Truth governance, traceability, change management, ADR, AI governance, gate, register, prompt library, retro-documentation untuk keadaan proyek yang sudah berjalan. |
| 2.1 | 24 Sep 2026 | Final Baseline Candidate (digantikan oleh 2.2) | Controlled remediation following Pass 2 Independent Critical Audit. Remediasi terkendali atas 14 temuan Pass 2 (OS-PLAYBOOK-001-AUDIT-P2) melalui OS-PLAYBOOK-001/CR-001 (child CR-001.01 s.d. CR-001.15), termasuk keputusan Product Owner PD-01 (gambling Post-MVP, angka boleh ditunda pada Gate 5) dan PD-02 (web admin masuk MVP). Belum berstatus baseline; menunggu Pass 4 — Baseline Verification. Rincian: Pass 3 Remediation Report (OS-PLAYBOOK-001-REM-P3). |
| 2.2 | 25 Sep 2026 | Final Baseline Candidate (digantikan oleh 2.3) | Remediasi tertarget Pass 3.1 atas temuan Pass 4 (OS-PLAYBOOK-001-VER-P4) melalui OS-PLAYBOOK-001/CR-002 (child CR-002.01 s.d. CR-002.15), dengan keputusan Product Owner 25 Sep 2026: jangkar netral tenggat gambling, versi kandidat sebagai acuan kerja, dan jendela desain bersama Gate 5–6. Belum berstatus baseline; menunggu Pass 4 re-verification dan persetujuan Product Owner. Rincian: Pass 3.1 Remediation Report (OS-PLAYBOOK-001-REM-P3.1). |
| 2.3 | 26 Sep 2026 | Final Baseline Candidate | Remediasi tertarget Pass 3.2 atas temuan Pass 4 re-verification (OS-PLAYBOOK-001-VER-P4-R1) melalui OS-PLAYBOOK-001/CR-003 (child CR-003.01 s.d. CR-003.15), menerapkan keputusan Product Owner 25 Sep 2026: Q5 opsi (a) — lingkup pekerjaan desain gambling dan housing — dan Q6 opsi (a) — deliverable Phase 8–9 tetap dalam jendela desain bersama. Belum berstatus baseline; menunggu Pass 4 re-verification independen dan persetujuan Product Owner. Rincian: Pass 3.2 Remediation Report (OS-PLAYBOOK-001-REM-P3.2). |
### Cara Mengutip Dokumen Ini
Rujuk bagian dengan format Playbook v2.3 §<nomor> untuk bab umum, atau Playbook v2.3 Phase <n>.<huruf> untuk bagian fase — misalnya Phase 6.E untuk Activities pada Domain Model & Database Design.
| Status penggunaan Playbook ini adalah dokumen dengan otoritas proses tertinggi di proyek. Ia tidak mengalahkan Product Vision dalam soal apa yang dibangun, tetapi mengalahkan seluruh kebiasaan kerja dalam soal bagaimana membangunnya. Perubahan terhadap playbook ini mengikuti proses Change Management pada Bab 7. Versi 2.3 berstatus Final Baseline Candidate dan dipakai sebagai acuan kerja; bila isinya berbeda dengan v2.0, versi 2.3 yang berlaku. v2.0 tetap sebagai catatan baseline terakhir yang disetujui sampai Product Owner menyetujui baseline berdasarkan hasil Pass 4. |
Daftar Isi
# BAGIAN I — FONDASI PLAYBOOK
## 1. Tentang Playbook Ini
### 1.1 Tujuan Dokumen
Dokumen ini adalah Project Execution Manual untuk pengembangan Onee-sama, sebuah Discord Game Bot yang diperlakukan sebagai produk perangkat lunak jangka panjang, bukan skrip sekali jadi. Isinya bukan teori SDLC, melainkan instruksi kerja: apa yang dikerjakan pada setiap fase, dengan input apa, menghasilkan dokumen apa, divalidasi bagaimana, dan kapan boleh melangkah ke fase berikutnya.
Playbook ini dirancang untuk dipakai berulang. Setiap kali ada pekerjaan baru — fitur baru, perubahan ekonomi, insiden produksi — Anda tidak mulai dari nol, tetapi membuka bagian yang relevan dan mengikuti alurnya.
| Pernyataan inti Playbook ini menjawab pertanyaan HOW TO DEVELOP ONEE-SAMA CORRECTLY, bukan IMPLEMENT ONEE-SAMA NOW. Tidak ada source code produksi di dalam dokumen ini; potongan kode hanya muncul bila diperlukan untuk menjelaskan sebuah konsep. |
### 1.2 Untuk Siapa Dokumen Ini
Onee-sama saat ini dikembangkan oleh satu orang dengan bantuan AI. Kenyataan itu tidak membatalkan kebutuhan proses — justru sebaliknya. Pada tim besar, proses menahan miskomunikasi antar-orang; pada solo developer, proses menahan miskomunikasi antara Anda hari ini dan Anda tiga bulan lagi, serta menahan AI berimprovisasi di luar desain yang sudah disepakati.
Konsekuensi praktisnya: peran-peran formal di bawah ini dipegang oleh orang yang sama, tetapi tidak boleh dijalankan pada waktu yang sama. Anda berganti topi secara sadar, dan hasil setiap topi ditulis.
Karena seluruh approval dipegang satu orang, kriteria gate yang bersifat subjektif ditegakkan dengan aturan jeda-lalu-tinjau pada §12.2.
| Peran | Tanggung Jawab | Cara Menjalankannya Sebagai Solo Developer |
| Product Owner | Menentukan visi, prioritas, dan scope. Pemilik keputusan GO/NO-GO. | Sesi terpisah, tanpa membuka editor kode. Keputusan ditulis di Project Charter atau Change Request. |
| Game Designer | Menentukan aturan permainan, ekonomi, dan balancing. | Bekerja di GDD dan Economy Design Document. Dilarang mengubah aturan langsung di kode. |
| Architect | Menentukan struktur sistem, batas modul, dan teknologi. | Keputusan penting selalu dituangkan menjadi ADR sebelum diimplementasikan. |
| Engineer | Menulis dan mengintegrasikan kode. | Hanya bekerja dari requirement yang sudah punya ID dan acceptance criteria. |
| Reviewer / QA | Memverifikasi hasil terhadap requirement dan standar. | Review dilakukan pada sesi berbeda dari sesi menulis kode, idealnya beda hari. |
| Operator | Menjalankan deployment, monitoring, backup, dan incident response. | Mengikuti runbook. Bila runbook belum ada, runbook dibuat dulu. |
| AI Assistant | Akselerator: drafting, analisis, review, generasi test. | Selalu diberi dokumen Source of Truth. Tidak pernah menjadi satu-satunya approver. |
| Kedalaman dokumen untuk pengembang solo (panduan) Setiap deliverable tetap wajib ada dan memenuhi Exit Criteria fasenya, tetapi kedalamannya boleh proporsional terhadap risiko. Kedalaman penuh diprioritaskan untuk dokumen yang melindungi nilai dan data: Database Specification, Concurrency & Transaction Design, Economy Design Document, Security Architecture beserta Threat Model dan Abuse Scenario Catalogue, serta Deployment Runbook dan prosedur cadangan. Deliverable lain boleh ditulis ringkas — satu sampai dua halaman — selama setiap butir Exit Criteria dapat ditunjukkan buktinya. Ringkas berarti tidak bertele-tele, bukan melewati kriteria. Panduan ini tidak mengubah kriteria gate mana pun. |
### 1.3 Cara Membaca dan Menggunakan Playbook
Baca Bagian I sekali secara utuh untuk memahami prinsip, dependency, dan aturan Source of Truth.
Untuk pekerjaan harian, buka fase yang sedang berjalan di Bagian II dan kerjakan bagian E. Activities langkah demi langkah.
Gunakan J. AI Prompt sebagai titik awal sesi AI. Ganti placeholder [ATTACH ...] dengan dokumen nyata, jangan dengan ringkasan lisan.
Sebelum mengaku selesai, jalankan K. Validation Checklist dan O. Exit Criteria. Centang hanya yang benar-benar terbukti.
Catat status gate di P. Exit Gate. Status NO-GO adalah hasil yang sah dan sering kali hasil yang paling menghemat waktu.
Setiap kebingungan yang muncul dicatat ke Open Questions Register (Bagian IV), bukan diselesaikan dengan asumsi diam-diam.
### 1.4 Konteks Proyek Onee-sama
Playbook ini ditulis untuk proyek dengan karakteristik berikut. Bila salah satu berubah, tinjau ulang fase yang terdampak melalui proses Change Management.
| Aspek | Kondisi Proyek |
| Produk | Onee-sama — Discord Game Bot dengan ekonomi berbasis pemain dan profesi yang saling bergantung. |
| Tujuan sekunder | Pengembangan kompetensi JavaScript dan pengalaman operasional AWS. |
| Profesi inti | Miner, Blacksmith, Jewelcraft, Alchemy, Builder — dirancang saling mengunci sebagai satu sirkulasi ekonomi. |
| Sistem lain yang direncanakan | Leveling, gambling dan buff, marriage, housing dengan mekanik pencurian, marketplace, quest, achievement, event, moderation. |
| Runtime & bahasa | Node.js, JavaScript, discord.js v14 dengan slash command (bukan message content). |
| Data | PostgreSQL 16 sebagai source of truth transaksional, Drizzle ORM, Redis 7 untuk antrian dan cache. |
| Asynchronous processing | BullMQ di atas Redis untuk job queue dan scheduled task. |
| Web admin | Next.js, proses terpisah dari bot, berkomunikasi lewat antrian dan/atau API internal. |
| Struktur repo | Monorepo npm workspaces: apps/bot, apps/web, packages/db. |
| Lingkungan pengembangan | WSL2 Ubuntu, Docker Desktop, Docker Compose untuk PostgreSQL dan Redis. |
| Target produksi | Satu instance AWS EC2 arsitektur ARM/Graviton, tanpa managed database pada tahap awal. |
| Skala yang diantisipasi | Di bawah ambang sharding discord.js pada tahap MVP; desain tetap menyiapkan jalur ke ShardingManager. |
Gambar 1 — Sirkulasi ekonomi antar-profesi sebagai pembeda desain utama Onee-sama.
### 1.5 Posisi Proyek Saat Ini Terhadap Playbook
Sebagian pekerjaan teknis Onee-sama sudah berjalan sebelum playbook ini ada: skema Drizzle sudah dirancang dan tervalidasi, Docker Compose untuk PostgreSQL dan Redis sudah berjalan, dan scaffold monorepo sudah berdiri. Ini bukan masalah, tetapi harus ditangani secara eksplisit, karena playbook menuntut dokumen hulu ada sebelum keputusan hilir dikunci — sementara pada kenyataannya keputusan hilir sudah sebagian diambil.
Pendekatan yang dipakai adalah retro-documentation: fase hulu tetap dikerjakan, tetapi sebagian isinya adalah merekam keputusan yang sudah terjadi, lalu memeriksa apakah keputusan itu masih valid setelah ditulis lengkap.
| Fase | Status Saat Ini | Tindakan yang Diperlukan |
| Phase 0–4 (Vision → MVP Scope) | Ada dalam bentuk ide dan catatan, belum berupa dokumen baseline. | Kerjakan normal. Ini prioritas tertinggi; seluruh fase lain menggantung padanya. |
| Phase 5 (Architecture) | Keputusan besar sudah diambil (monorepo, dua proses, antrian Redis, EC2 tunggal). | Tulis ulang sebagai Architecture Document, lalu buat ADR retroaktif untuk tiap keputusan yang sudah terjadi. |
| Phase 6 (Database) | 15 tabel dalam 7 file domain sudah dirancang dan drizzle-kit generate berhasil. | Dokumentasikan ERD dan table specification dari skema yang ada, lalu uji skema terhadap GDD final, SRS, dan MVP Scope Baseline melalui Schema Gap Analysis (Phase 6 §E.15). Setiap selisih diklasifikasikan dan ditindaklanjuti sesuai kategorinya; konflik nyata menjadi Change Request. |
| Phase 7–10 (Economy, API, Security, UX) | Belum dikerjakan secara formal. | Kerjakan normal. Economy Design Document adalah yang paling mendesak karena mengunci angka di seluruh sistem. |
| Phase 11–12 (Standards, Environment) | Sebagian besar sudah berdiri; ada isu port 5432 yang belum tuntas. | Formalkan standar tertulis dan tutup isu lingkungan sebelum Gate 7 dinyatakan GO. |
| Phase 13 ke atas | Belum dimulai. | Jangan dimulai sebelum Gate 7. Menulis fitur di atas fondasi yang belum dibakukan adalah sumber utang teknis terbesar pada proyek seperti ini. |
| Aturan retro-documentation Dokumen retroaktif tidak otomatis menjadi baseline yang disetujui. Setelah ditulis, ia harus diuji terhadap dokumen hulu. Bila skema database yang sudah ada ternyata tidak mendukung aturan GDD final, yang berubah adalah skema — bukan GDD. Skema lebih mudah dimigrasi daripada desain permainan yang sudah menjanjikan sesuatu kepada pemain. |
## 2. Prinsip Utama Playbook
Dua puluh prinsip berikut adalah fondasi seluruh playbook. Setiap aturan operasional pada fase mana pun dapat ditelusuri kembali ke salah satu prinsip ini. Bila terjadi situasi yang tidak diatur secara eksplisit, prinsip inilah yang menjadi rujukan.
| # | Prinsip | Implikasi Operasional |
| 1 | Design before implementation | Tidak ada kode fitur sebelum aturan fitur tertulis dan punya ID requirement. |
| 2 | Documentation before irreversible decisions | Keputusan yang mahal dibatalkan (skema, ekonomi, model permission) wajib ditulis lebih dulu. |
| 3 | Source of Truth before coding | Yang benar adalah yang tertulis di dokumen authoritative, bukan yang terakhir dibicarakan di chat. |
| 4 | Architecture before feature implementation | Batas modul ditentukan sebelum fitur pertama, agar fitur tidak menciptakan batas secara kebetulan. |
| 5 | Database design before persistent game data | Sekali pemain memiliki saldo dan item, migrasi menjadi operasi berisiko tinggi. |
| 6 | Security by design | Permission, audit, dan anti-exploit dirancang di fase desain, bukan ditambal setelah insiden. |
| 7 | Testing by design | Acceptance criteria ditulis bersama requirement, sehingga test punya sumber kebenaran. |
| 8 | Economy must be modeled before balancing | Angka tidak ditebak. Source dan sink dimodelkan, lalu disimulasikan, baru disetel. |
| 9 | Separation of game logic from Discord interface | Semua aturan permainan hidup di game-core dan dapat diuji tanpa Discord. |
| 10 | AI tidak boleh menginvent requirement | Informasi yang hilang ditandai OPEN QUESTION, tidak diisi dengan tebakan yang terdengar masuk akal. |
| 11 | AI bekerja dari dokumen proyek | Prompt tanpa lampiran dokumen menghasilkan output yang tidak dapat divalidasi. |
| 12 | Setiap fase punya Entry dan Exit Criteria | Kemajuan diukur dari kriteria objektif, bukan dari perasaan sudah selesai. |
| 13 | Tidak lanjut sebelum exit requirement terpenuhi | Fase yang dilewati akan menagih biayanya di fase berikutnya, dengan bunga. |
| 14 | Perubahan setelah baseline lewat change management | Perubahan tetap boleh dan sering perlu — yang dilarang adalah perubahan diam-diam. |
| 15 | Semua keputusan arsitektur penting terdokumentasi | ADR membuat alasan keputusan bertahan lebih lama daripada ingatan. |
| 16 | Semua sistem ekonomi harus auditable | Setiap perubahan saldo memiliki jejak transaksi yang dapat direkonstruksi. |
| 17 | Operasi kritikal mempertimbangkan concurrency, idempotency, transaction safety | Discord mengirim event berulang; pemain menekan tombol dua kali; asumsi eksekusi tunggal adalah bug. |
| 18 | Production wajib punya rollback, monitoring, backup, recovery | Deployment tanpa jalan mundur bukan deployment, melainkan taruhan. |
| 19 | Dokumentasi berkembang bersama software | Dokumen yang tidak diperbarui lebih berbahaya daripada dokumen yang tidak ada. |
| 20 | AI-generated code wajib direview, diuji, divalidasi | Kode yang terlihat benar dan kode yang benar adalah dua hal berbeda. |
## 3. Peta Lifecycle dan Master Dependency Map
Onee-sama dikembangkan melalui 19 fase (Phase 0 sampai Phase 18). Fase disusun berdasarkan ketergantungan informasi, bukan berdasarkan kalender. Sebuah fase boleh dimulai ketika informasi yang dibutuhkannya sudah tersedia dan stabil, bukan ketika waktunya terasa sudah tiba.
Gambar 2 — Master Dependency Map. Panah menunjukkan arah ketergantungan informasi, bukan urutan waktu semata.
### 3.1 Ringkasan Seluruh Fase
| Fase | Nama | Output Utama | Gate |
| 0 | Project Initiation & Product Vision | Project Charter, Product Vision | Gate 0 |
| 1 | Game Concept & Core Gameplay | Core Loop Document, Game Pillars | Gate 1 |
| 2 | Game Design Document | GDD lengkap dengan aturan ber-ID | Gate 1 |
| 3 | Software Requirements Specification | SRS (FR, NFR, SEC), acceptance criteria | Gate 2 |
| 4 | MVP Definition & Scope Baseline | MVP Scope Baseline, Definition of Done | Gate 3 |
| 5 | System Architecture | Architecture Document, ADR awal | Gate 4 |
| 6 | Domain Model & Database Design | ERD, Database Specification, Migration Strategy | Gate 5 |
| 7 | Economy Architecture & Balancing | Economy Design Document, model simulasi | Gate 5 |
| 8 | API & Integration Design | API Specification (OpenAPI), kontrak internal | Gate 6 |
| 9 | Security Architecture | Threat Model, Permission Matrix, Security Architecture | Gate 6 |
| 10 | UX / Interaction Design | Discord UX Spec, Web Admin UX Spec | Gate 7 |
| 11 | Engineering Standards & Repository Foundation | Engineering Standards, struktur repositori | Gate 7 |
| 12 | Development Environment & CI/CD Foundation | Environment runbook, pipeline CI, Definition of Ready | Gate 7 |
| 13 | Core Platform Implementation | Fondasi teknis berjalan dan teruji | Gate 8 |
| 14 | Feature Implementation | Fitur MVP per vertical slice | Gate 8 |
| 15 | Verification, Validation & QA | Test Matrix, hasil simulasi ekonomi, laporan QA | Gate 9 |
| 16 | Deployment & Release Engineering | Deployment Runbook, release process, rollback plan | Gate 10 |
| 17 | Operations, Monitoring & Incident Management | Operations Runbook, dashboard, backup terverifikasi | Gate 10 |
| 18 | Continuous Improvement & Live Operations | Siklus patch, rebalancing, dan konten berkelanjutan | — |
### 3.2 Fase yang Boleh Dikerjakan Paralel
Phase 6 sampai Phase 10 dirancang paralel karena semuanya berangkat dari Architecture Document yang sama. Paralel di sini berarti dikerjakan dalam periode yang sama, bukan berarti saling bebas. Kelimanya saling mengunci dan harus di-cross-check: pasangan antar-dokumen Phase 6–9 sebelum Gate 6 ditutup (kotak di bawah), dan pasangan yang melibatkan UX (Phase 10) sebelum Gate 7. Perubahan dokumen jendela §3.2 yang timbul dari cross-check UX sesudah Gate 6 ditutup melalui Change Request.
| Pasangan | Titik Kunci yang Harus Cocok |
| Database ↔ Economy | Presisi dan tipe data mata uang, batas atas saldo, struktur tabel ledger, dan granularitas telemetry. |
| Database ↔ Security | Kolom audit, soft delete, kepemilikan baris, dan data yang tidak boleh dihapus permanen. |
| Economy ↔ Security | Setiap faucet adalah target eksploit. Setiap sink adalah target bypass. |
| API ↔ Security | Setiap endpoint harus memetakan ke satu permission granular, bukan ke flag admin. |
| UX ↔ API | Setiap interaksi Discord dan layar admin harus punya endpoint atau service call yang nyata. |
| UX ↔ Economy | Angka yang ditampilkan ke pemain harus punya sumber tunggal, agar tidak ada dua versi harga. |
| Jendela desain bersama Gate 5–6 (Phase 6–9) Phase 6 sampai Phase 9 dikerjakan paralel dan menutup Gate 5 (Phase 6–7) serta Gate 6 (Phase 8–9). Selama Gate 6 belum ditutup, dokumen berikut berada dalam satu jendela desain bersama: Domain Model, ERD, Database Specification, Concurrency & Transaction Design, dan Migration Strategy (Phase 6); Economy Design Document, Faucet & Sink Model, dan Telemetry & Metrics Specification (Phase 7); serta seluruh deliverable Phase 8 dan Phase 9 (keputusan Product Owner 2026-09-25, Q6 opsi (a)). Perubahan akibat cross-check di antara dokumen-dokumen ini — termasuk tabel tambahan yang dibutuhkan telemetry atau kolom yang dibutuhkan security — adalah konvergensi normal, bukan Change Request. Di dalam jendela, kata “disetujui” pada Exit Criteria Phase 6–9 berarti persetujuan desain atas versi Review yang dinilai; status Approved 1.0 hanya diberikan pada langkah 6. Urutannya: 1. Dokumen dalam jendela disusun sampai status Review (0.9). 2. Cross-check pasangan pada tabel di atas dilakukan: Phase 6 ↔ 7 sebelum Gate 5, serta Phase 6/7 ↔ 8/9 dan Phase 8 ↔ 9 sebelum Gate 6. Revisi atas dokumen yang sudah berstatus 0.9 diberi nomor 0.9.1, 0.9.2, dan seterusnya (§6), dicatat pada riwayat revisi dokumen terkait beserta sumbernya, tanpa formulir Change Request. 3. Gate 5 dinilai terhadap versi Review terakhir (0.9 atau 0.9.n) dokumen Phase 6–7 sebagai persetujuan desain Data & Economy. Jeda §12.2 dihitung dari revisi terakhir sebelum penilaian. Status dokumen tetap Review, dan versi yang dinilai dicatat di Gate Log. 4. Dokumen Phase 6–7 yang direvisi sesudah Gate 5 diperiksa ulang oleh pemiliknya (§4.3) terhadap Exit Criteria fasenya sebelum Gate 6 dinilai. Bila angka ekonomi berubah, simulasi dijalankan ulang. Hasil pemeriksaan dicatat pada kolom Catatan Gate Log Gate 6. 5. Setelah Gate 5 berstatus GO atau GO WITH CONDITIONS, Gate 6 dinilai terhadap versi Review terakhir seluruh dokumen jendela; jeda §12.2 dihitung dari revisi terakhir setiap dokumen. Kriteria yang berbunyi “Approved 1.0 saat Gate 6 ditutup” terpenuhi bila dokumen lengkap, berstatus Review, dan siap dinaikkan tanpa perubahan isi. Approver G6 (§12) lalu memutuskan GO, GO WITH CONDITIONS, atau NO-GO. 6. Bila keputusannya GO atau GO WITH CONDITIONS, pemilik setiap dokumen (§4.3) menyetujui kenaikannya ke Approved 1.0 dengan tanggal penutupan Gate 6, tanpa perubahan isi dari versi yang dinilai. Bila ada dokumen yang tidak disetujui pemiliknya, Gate 6 belum dapat ditutup; keputusannya dinilai ulang dan hasilnya dicatat di Gate Log. Bila NO-GO, dokumen tetap berstatus Review dan revisinya berlanjut sebagai 0.9.n sampai Gate 6 dinilai ulang. 7. Gate 6 dinyatakan ditutup setelah Gate Log Gate 6 mencatat, per dokumen, versi Review yang dinilai dan versi 1.0 yang identik isinya; tanggal entri itu adalah tanggal penutupan Gate 6 sekaligus tanggal Approved 1.0. Sejak tanggal itu, setiap perubahan wajib melalui Change Request sesuai §6 dan §7. Jendela ini tidak berlaku bagi dokumen yang sudah baseline sebelumnya (misalnya GDD, SRS, atau MVP Scope Baseline); perubahan terhadap dokumen tersebut tetap melalui Change Request. |
## 4. Project Source of Truth
Source of Truth adalah aturan yang menentukan: bila dua sumber informasi bertentangan, mana yang menang. Tanpa aturan ini, proyek yang dikembangkan dengan bantuan AI akan cepat memiliki beberapa versi kebenaran yang sama-sama terdengar meyakinkan.
### 4.1 Hierarki Otoritas
Urutan dari yang paling authoritative ke yang paling rendah:
Project Charter dan Product Vision — menentukan apakah sebuah pekerjaan layak dikerjakan sama sekali.
Game Design Document (GDD) — menentukan aturan permainan yang benar.
Software Requirements Specification (SRS) — menentukan apa yang harus dibangun perangkat lunaknya.
MVP Scope Baseline — menentukan apa yang dibangun sekarang.
Architecture Document dan ADR — menentukan bagaimana sistem disusun.
Database Specification, Economy Design Document, API Specification, Security Architecture — menentukan detail teknis pada domain masing-masing.
Engineering Standards — menentukan bagaimana kode ditulis.
Kode dan konfigurasi — implementasi, bukan sumber kebenaran desain.
Percakapan, catatan, dan output AI — bahan mentah, tidak authoritative sampai dituangkan ke salah satu dokumen di atas.
| Aturan konflik Dokumen dengan otoritas lebih tinggi selalu menang. Bila kode bertentangan dengan SRS, kode yang salah. Bila SRS bertentangan dengan GDD, SRS yang harus diperbaiki. Bila GDD bertentangan dengan Product Vision, itu bukan bug — itu Change Request tingkat strategis yang harus diputuskan secara sadar. |
| Status Lampiran (sejak v2.1) Lampiran A–F adalah bahan referensi dan pendukung. Lampiran bukan dokumen Source of Truth, tidak termasuk dalam hierarki di atas, dan tidak boleh mengalahkan badan playbook (Bagian I–IV) maupun dokumen Source of Truth proyek. Bila isi lampiran bertentangan dengan badan playbook, badan playbook yang berlaku dan konflik tersebut diperbaiki melalui Change Request. Sebuah lampiran hanya menjadi authoritative bila dipromosikan secara eksplisit melalui Change Request terhadap OS-PLAYBOOK-001. Untuk struktur repositori: Lampiran C adalah satu-satunya struktur referensi playbook dan menjadi input Phase 11. Authority atas struktur repositori proyek berada pada Repository Structure Specification (OS-ENG-002) setelah disetujui di Phase 11. |
### 4.2 Daftar Dokumen Source of Truth
| # | Dokumen | Purpose | Dibuat di Fase | Diperbarui di Fase | Digunakan oleh Fase | Authority |
| 1 | Project Charter | Menetapkan tujuan, batasan, dan kriteria sukses proyek | 0 | 0, 18 | Semua | Tertinggi |
| 2 | Product Vision | Arah produk jangka panjang dan identitas Onee-sama | 0 | 0, 18 | Semua | Tertinggi |
| 3 | Core Loop Document | Definisi gameplay loop dan game pillars | 1 | 1, 2, 18 | 2, 3, 4, 7, 10 | Tinggi |
| 4 | Game Design Document | Aturan lengkap seluruh sistem permainan | 2 | 2, 7, 18 | 3, 6, 7, 9, 10, 14, 15 | Tinggi |
| 5 | Software Requirements Specification | Terjemahan GDD menjadi requirement ber-ID | 3 | 3, 14, 18 | 4, 5, 6, 8, 9, 10, 14, 15, 17 | Tinggi |
| 6 | MVP Scope Baseline | Batas tegas apa yang dibangun sekarang | 4 | 4 (via CR) | 5, 6, 7, 10, 13, 14, 15, 16, 18 | Tinggi |
| 7 | Architecture Document | Struktur sistem, komponen, dan batasnya | 5 | 5, 13, 18 | 6, 8, 9, 11, 13, 14 | Tinggi |
| 8 | Architecture Decision Record | Alasan dan konsekuensi tiap keputusan besar | 5 | Semua | Semua teknis | Tinggi |
| 9 | Database Specification | Definisi tabel, kunci, indeks, dan constraint | 6 | 6, 14, 16 | 7, 8, 9, 11, 12, 13, 14, 15, 16, 17 | Tinggi |
| 10 | ERD | Representasi visual relasi entitas | 6 | 6, 14 | 8, 13, 14 | Sedang |
| 11 | Economy Design Document | Source, sink, kurva, harga, dan metrik ekonomi | 7 | 7, 15, 18 | 6, 9, 14, 15, 17, 18 | Tinggi |
| 12 | API Specification | Kontrak antar-komponen dan endpoint admin | 8 | 8, 14 | 9, 10, 11, 13, 14, 15 | Tinggi |
| 13 | Security Architecture | Model keamanan, RBAC, dan kontrol teknis | 9 | 9, 14, 17 | 8, 10, 11, 12, 13, 14, 15, 16, 17 | Tinggi |
| 14 | Threat Model | Daftar ancaman, dampak, dan mitigasinya | 9 | 9, 15, 18 | 13, 14, 15, 17 | Tinggi |
| 15 | UX Specification | Alur interaksi Discord dan Web Admin | 10 | 10, 14 | 13, 14, 15 | Sedang |
| 16 | Engineering Standards | Standar kode, penamaan, git, dan review | 11 | 11, 18 | 12, 13, 14, 16, 17 | Sedang |
| 17 | Test Strategy & Test Matrix | Pendekatan pengujian dan cakupannya | 15 | 15, 18 | 15, 16 | Sedang |
| 18 | Deployment Runbook | Prosedur rilis, migrasi, dan rollback | 16 | 16, 17, 18 | 16, 17, 18 | Tinggi |
| 19 | Operations Runbook | Prosedur monitoring, backup, dan incident | 17 | 17, 18 | 17, 18 | Tinggi |
| 20 | Change Log & Release Notes | Riwayat perubahan yang sampai ke pemain | 16 | 16, 18 | 18 | Sedang |
Kolom “Digunakan oleh Fase” diverifikasi satu arah terhadap bagian C. Entry Criteria dan D. Inputs seluruh fase pada setiap revisi playbook: setiap fase yang menyebut dokumen itu di C atau D wajib tercantum. Fase yang tercantum tanpa penyebutan di C atau D boleh tetap ada sebagai pemakai tidak langsung.
### 4.3 Aturan Kepemilikan dan Persetujuan
| Kelas Dokumen | Owner | Syarat Persetujuan | Versioning |
| Charter, Vision, GDD, MVP Scope | Product Owner | Persetujuan eksplisit tertulis, dengan tanggal. | Semantik dokumen (0.1 → 1.0 → 2.0) |
| Architecture, ADR, Security | Architect | Review mandiri pada sesi terpisah, minimal satu hari setelah penulisan. Dokumen Security dalam jendela §3.2 disetujui 1.0 oleh pemiliknya saat Gate 6 ditutup (§3.2 langkah 6). | ADR tidak pernah diedit setelah Accepted; diganti oleh ADR baru. |
| Database, Economy, API | Architect / Designer | Cross-check silang dengan dokumen paralel sebelum disetujui; persetujuan 1.0 oleh pemilik dokumen saat Gate 6 ditutup (§3.2 langkah 6). | Semantik dokumen + nomor migrasi |
| Engineering Standards, Test Strategy | Engineer | Cukup review mandiri; perubahan dicatat di Change Log. | Semantik dokumen |
| Runbook | Operator | Harus terbukti dengan satu kali eksekusi nyata (termasuk restore test). | Tanggal verifikasi terakhir |
## 5. Requirements Traceability
Traceability adalah kemampuan menjawab dua pertanyaan kapan pun: “aturan permainan ini berakhir di kode yang mana?” dan “kode ini ada karena aturan yang mana?”. Tanpa itu, pada fase berikutnya akan ada modul yang tidak ada yang berani hapus karena tidak ada yang tahu asal-usulnya.
Gambar 3 — Rantai traceability dari aturan permainan hingga test case.
### 5.1 Skema Penomoran ID
| Prefix | Untuk | Dibuat di Fase | Contoh |
| GAME-### | Aturan permainan dalam GDD | 2 | GAME-023 — Cooldown mining 300 detik |
| ECO-### | Aturan ekonomi (source, sink, harga, kurva) | 7 | ECO-011 — Marketplace fee 5% ke sink |
| FR-### | Functional requirement | 3 | FR-042 — Sistem menolak mining saat cooldown aktif |
| NFR-### | Non-functional requirement | 3 | NFR-007 — Respons command p95 di bawah 1,5 detik |
| SEC-### | Security requirement | 3, 9 | SEC-014 — Semua mutasi saldo tercatat di audit log |
| ADR-### | Architecture Decision Record | 5 dan seterusnya | ADR-004 — Redis sebagai distributed lock |
| TC-### | Test case | 15 | TC-102 — Mining ganda dalam satu detik hanya menghasilkan satu reward |
| CR-### | Change Request | Semua | CR-006 — Menurunkan win rate gambling |
| TD-### | Technical Debt | Semua | TD-003 — Validasi input command belum terpusat |
| OQ-### | Open Question | Semua | OQ-012 — Apakah pencurian rumah punya cooldown korban? |
| RSK-### | Risk Register | 0 dan seterusnya | RSK-002 — Inflasi mata uang tak terkendali |
ID tidak pernah digunakan ulang. Bila sebuah aturan dihapus, ID-nya ditandai DEPRECATED beserta alasan dan tanggal, bukan dikosongkan untuk diisi aturan lain.
Prefix untuk entitas basis data (DB-###) dan operasi API/command (EP-###) sengaja belum diadopsi untuk MVP; kolom Entitas DB dan Endpoint/Command pada Requirement Traceability Matrix memakai nama literal. Kedua prefix diadopsi melalui Change Request ketika salah satu kondisi berikut terjadi: pemeriksaan traceability otomatis (skrip yang membandingkan skema atau daftar command dengan matriks) mulai dibangun; sebuah penggantian nama tabel atau command pernah lolos tanpa pembaruan matriks; atau peninjauan siklus Phase 18 menilai matriks sudah terlalu besar untuk diperiksa manual. Pemilik pemicu adopsi: Architect, ditinjau pada setiap siklus Phase 18.
Change Request terhadap playbook ini ditulis dengan awalan dokumen, yaitu OS-PLAYBOOK-001/CR-###, agar terpisah dari Change Request proyek (CR-###) di docs/15-change-requests/. Arsip CR playbook disimpan di docs/15-change-requests/playbook/, satu berkas per CR (OS-PLAYBOOK-001-CR-###.md) yang memuat formulir §7.3 beserta status setiap child. Isi awalnya disalin dari laporan remediasi yang mengajukannya (REM-P3, REM-P3.1, REM-P3.2), dan setiap keputusan Product Owner atas CR playbook dicatat di berkas tersebut.
### 5.2 Contoh Requirement Traceability Matrix
| Sumber (Game Rule / Keputusan OQ / CR) | Requirement | Komponen | Entitas DB | Endpoint / Command | Test Case |
| GAME-023 Cooldown mining 300 detik | FR-042 Tolak mining saat cooldown | game-core / CooldownService | cooldowns | /mine | TC-102, TC-103 |
| GAME-031 Miner menghasilkan ore acak berbobot | FR-045 Roll loot deterministik dan auditable | game-core / LootService | inventory_items, audit_logs | /mine | TC-110 |
| ECO-011 Marketplace fee 5% | FR-078 Fee dipotong saat transaksi sukses | game-core / MarketService | wallet_transactions | /market buy | TC-204, TC-205 |
| GAME-055 Cincin syarat marriage | FR-091 Marriage menolak tanpa item cincin | game-core / MarriageService | marriages, inventory_items | /marry | TC-301 |
| SEC-014 Semua mutasi saldo teraudit | NFR-019 Audit log immutable | platform / AuditService | audit_logs | semua mutasi | TC-402 |
| OQ-007 Freeze/suspend pemain (keputusan PO) | FR-130 Admin berwenang membekukan pemain dengan alasan wajib dan konfirmasi dua langkah | game-core / PlayerService; platform / AuditService | players, audit_logs | web admin: aksi freeze pemain | TC-510 |
Matriks ini disimpan sebagai lembar terpisah (spreadsheet atau tabel Markdown di repositori dokumen) dan diperbarui pada setiap fase yang menambah baris baru — bukan ditulis sekali lalu ditinggalkan. Untuk requirement web admin, kolom Sumber berisi keputusan OQ-005/OQ-007 atau ID Change Request yang disetujui, bukan GAME-### (lihat baris terakhir contoh).
## 6. Standar Versioning Dokumen
Versioning dokumen berbeda dari versioning perangkat lunak. Dokumen punya status, bukan hanya nomor.
| Versi | Status | Arti | Boleh dipakai sebagai input fase berikutnya? |
| 0.1 – 0.4 | Draft | Sedang ditulis, struktur belum lengkap. | Tidak |
| 0.5 – 0.8 | Working Draft | Lengkap secara struktur, isi masih berubah. | Hanya untuk eksplorasi, tidak untuk keputusan |
| 0.9 dan 0.9.n | Review | Isi dianggap lengkap, sedang divalidasi. Revisi sesudah 0.9 diberi nomor 0.9.1, 0.9.2, dan seterusnya dengan status tetap Review; rujukan “0.9” atau “Review (0.9)” pada kriteria fase dan baris gate §12 mencakup 0.9.n. | Boleh, dengan catatan risiko |
| 1.0 | Approved / Baseline | Disetujui. Perubahan berikutnya butuh Change Request. | Ya |
| 1.x | Amended | Perubahan minor yang tidak mengubah keputusan pokok. | Ya |
| 2.0 | Major Revision | Keputusan pokok berubah. Dampak hilir wajib dianalisis. | Ya, setelah impact analysis selesai |
| 2.x (kandidat) | Final Baseline Candidate | Revisi dokumen proses yang sudah lengkap, menunggu verifikasi dan persetujuan Product Owner. | Boleh, sebagai acuan kerja bila dinyatakan pada Status penggunaan |
### 6.1 Header Wajib Setiap Dokumen
Setiap dokumen Source of Truth dimulai dengan blok metadata berikut:
| Document ID      : OS-GDD-001 Title            : Onee-sama Game Design Document Version          : 1.0 Status           : Approved Owner            : <nama> Created          : YYYY-MM-DD Last Updated     : YYYY-MM-DD Approved By      : <nama>            Approval Date : YYYY-MM-DD Related ADR      : ADR-002, ADR-005 Related CR       : CR-003 Supersedes       : OS-GDD-001 v0.9 |
Blok ini terlihat birokratis pada proyek satu orang, tetapi justru di proyek satu orang ia paling berguna: ia adalah cara Anda memberi tahu diri sendiri di masa depan bahwa sebuah angka bukan hasil improvisasi, melainkan keputusan yang pernah dipikirkan.
# BAGIAN II — FASE PENGEMBANGAN (PHASE 0–18)
Bagian ini berisi 19 fase. Setiap fase ditulis dengan struktur yang sama persis — tujuh belas bagian berlabel A sampai Q — agar dapat dibaca, dijalankan, dan diaudit dengan cara yang sama.
| Bagian | Isi | Dipakai Saat |
| A. Objective | Tujuan fase dalam satu paragraf. | Memulai fase |
| B. Mengapa Fase Ini Ada | Risiko bila fase dilewati. | Tergoda melewati fase |
| C. Entry Criteria | Syarat sebelum fase dimulai. | Memulai fase |
| D. Inputs | Dokumen dan informasi masukan. | Menyiapkan sesi kerja |
| E. Activities | Langkah kerja bernomor. | Selama fase berjalan |
| F. Decision Points | Keputusan penting beserta pilihannya. | Saat harus memutuskan |
| G. AI Role | Apa yang boleh dikerjakan AI. | Menyiapkan sesi AI |
| H. Human Role | Keputusan yang wajib divalidasi manusia. | Sebelum menyetujui hasil |
| I. Mode & Reasoning Level | Mode AI dan tingkat reasoning per aktivitas. | Memilih alat |
| J. AI Prompt | Prompt siap salin dengan placeholder. | Memulai sesi AI |
| K. Validation Checklist | Pemeriksaan kualitas hasil. | Sebelum mengaku selesai |
| L. Deliverables | Artefak yang dihasilkan beserta ID. | Menutup fase |
| M. Source of Truth Impact | Dokumen yang dibuat, diperbarui, dan pemegang otoritas. | Menutup fase |
| N. Risks / Anti-Patterns | Kesalahan umum dan cara menghindarinya. | Sepanjang fase |
| O. Exit Criteria | Checklist objektif penyelesaian. | Menutup fase |
| P. Exit Gate | Syarat GO / GO WITH CONDITIONS / NO-GO. | Menutup gate |
| Q. Next Phase Handoff | Apa yang diteruskan ke fase berikutnya. | Transisi fase |
| Aturan umum semua fase Yang boleh dilakukan setelah fase selesai adalah seluruh aktivitas fase berikutnya yang Entry Criteria-nya kini terpenuhi. Yang tidak boleh dilakukan sebelum fase selesai adalah mengunci keputusan apa pun yang bergantung pada deliverable fase ini — terutama menulis kode yang mengasumsikan hasilnya. Eksplorasi dan catatan boleh; keputusan dan implementasi tidak. |
## PHASE 0 — PROJECT INITIATION & PRODUCT VISION
Menetapkan mengapa Onee-sama dibangun, untuk siapa, dan apa yang dianggap berhasil.
### A. Objective
Menghasilkan dua dokumen fondasi — Project Charter dan Product Vision — yang menjadi rujukan tertinggi seluruh proyek. Fase ini menjawab pertanyaan strategis, bukan teknis: apa masalah yang diselesaikan Onee-sama, siapa pemainnya, identitas seperti apa yang dibawanya, dan pada kondisi apa proyek ini dinyatakan berhasil atau dihentikan.
### B. Mengapa Fase Ini Ada
Proyek hobi berskala besar jarang gagal karena kesulitan teknis. Ia gagal karena tidak pernah jelas kapan sesuatu dianggap cukup, sehingga scope tumbuh tanpa batas sampai momentum habis.
Tanpa success criteria, setiap ide baru terasa sama pentingnya dengan fitur inti, dan prioritas menjadi mustahil.
Tanpa non-goals tertulis, penolakan terhadap ide terasa seperti pilihan pribadi, bukan konsekuensi keputusan yang sudah diambil.
Tanpa target user yang jelas, desain ekonomi dan UX akan mencoba menyenangkan semua orang dan akhirnya tidak cocok untuk siapa pun.
Tanpa constraint eksplisit (biaya AWS, waktu luang, satu pengembang), arsitektur akan dirancang untuk skala yang tidak akan pernah terjadi.
### C. Entry Criteria
☐  Ada keinginan yang jelas untuk membangun Onee-sama sebagai produk jangka panjang, bukan eksperimen sesaat.
☐  Tersedia waktu untuk satu sesi terfokus tanpa membuka editor kode.
☐  Catatan ide, referensi bot sejenis, dan pengalaman versi Onee-sama sebelumnya (bila ada) sudah dikumpulkan di satu tempat.
### D. Inputs
Catatan ide dan daftar fitur yang pernah terpikir, dalam bentuk mentah apa pun.
Pengalaman dari iterasi Onee-sama sebelumnya: apa yang dulu bekerja, apa yang membuat proyek berhenti.
Batasan nyata: anggaran AWS bulanan yang sanggup ditanggung, jam kerja mingguan yang realistis, tingkat keterampilan JavaScript saat ini.
Tujuan pribadi yang menyertai proyek: peningkatan kompetensi JavaScript dan pengalaman operasional AWS.
### E. Activities
Tulis Problem Statement: masalah atau kekosongan apa yang diisi Onee-sama di server Discord yang menggunakannya. Hindari jawaban “supaya server ramai”; turunkan sampai ke perilaku konkret yang ingin dipicu.
Tulis Product Vision dalam satu paragraf yang bisa dibaca sekali napas, lalu turunkan menjadi tiga sampai lima kalimat penjelas.
Definisikan Target User: tipe server (komunitas kecil akrab, server gaming besar, server teman dekat), tipe pemain (kasual harian, grinder, sosial, kolektor), dan ukuran server yang dituju pada tahun pertama.
Tetapkan Product Identity: nama, persona, nada bahasa bot, dan batas persona tersebut. Persona adalah keputusan produk karena ia memengaruhi seluruh teks command, error message, dan embed.
Tulis Design Philosophy: tiga sampai lima kalimat prinsip yang akan dipakai memutuskan perdebatan desain di masa depan. Contoh arah: interdependensi antar-profesi lebih penting daripada kenyamanan pemain tunggal.
Rumuskan Core Gameplay Concept dalam satu paragraf. Bukan daftar fitur, melainkan deskripsi pengalaman: apa yang dilakukan pemain, mengapa ia kembali besok.
Tetapkan Project Objectives yang terukur, memisahkan tujuan produk dari tujuan pembelajaran pribadi.
Tulis Non-Goals secara eksplisit. Minimal lima butir. Non-goals adalah instrumen pertahanan paling murah terhadap feature creep.
Tetapkan Success Criteria pada tiga tingkat: MVP berhasil, produk berhasil, dan proyek gagal / perlu dihentikan.
Catat Initial Constraints: biaya, waktu, keterampilan, keterbatasan platform Discord, dan keterbatasan satu instance EC2.
Isi Risk Register awal minimal sepuluh risiko lintas kategori (produk, desain, ekonomi, arsitektur, keamanan, operasional, scope, dan risiko kode hasil AI).
Buka Open Questions Register (OS-OQ-001) dengan menyalin isi awal §15 — termasuk kolom Decision, Catatan Keputusan, dan Catatan Klarifikasi — sebagai benihnya (pembuka Bagian IV), lalu pindahkan setiap ketidakpastian yang muncul selama sesi ini ke sana.
### F. Decision Points
| Keputusan | Pilihan yang Perlu Ditimbang | Dampak Jika Salah |
| Skala target tahun pertama | Puluhan server kecil vs ratusan server vs ribuan server. | Menentukan apakah sharding, multi-instance, dan managed database perlu dipertimbangkan sejak arsitektur. |
| Posisi pembelajaran | Produk didahulukan vs pembelajaran didahulukan. | Menentukan apakah boleh memilih teknologi yang lebih sulit demi belajar, atau harus memilih yang paling cepat selesai. |
| Tingkat kompetisi antar-pemain | Kooperatif, kompetitif, atau campuran. | Mengunci desain mekanik pencurian rumah, marketplace, dan leaderboard. |
| Model monetisasi | Tidak ada, donasi, atau premium cosmetic. | Bila ada uang nyata, kebutuhan keamanan, audit, dan kepatuhan naik drastis sejak awal. |
| Kepemilikan data pemain | Per-guild terisolasi vs ekonomi global lintas server. | Keputusan ini mengubah hampir seluruh skema database dan tidak murah dibatalkan. |
| Keputusan yang paling mahal di fase ini Ekonomi global lintas server versus ekonomi terisolasi per server adalah keputusan tingkat charter, bukan tingkat implementasi. Ia menentukan apakah guild_id menjadi bagian dari kunci hampir setiap tabel, apakah marketplace punya satu harga atau banyak, dan apakah eksploit di satu server merusak seluruh ekonomi. Putuskan sekarang dan tulis alasannya. |
### G. AI Role
Menantang pernyataan visi yang terlalu umum dengan pertanyaan lanjutan sampai jawabannya konkret.
Menghasilkan daftar risiko awal lintas kategori yang biasanya terlewat oleh pengembang tunggal.
Menawarkan beberapa alternatif rumusan success criteria yang dapat diukur.
Menguji konsistensi: menandai bagian visi yang bertentangan dengan constraint yang disebutkan.
Merapikan hasil sesi menjadi struktur Project Charter yang rapi.
### H. Human Role
Menentukan visi dan identitas produk. Ini tidak dapat didelegasikan; AI tidak tahu apa yang Anda ingin bangun selama tiga tahun ke depan.
Menyetujui non-goals. Menghapus sebuah non-goal di kemudian hari harus terasa seperti keputusan, bukan kelalaian.
Menetapkan batas anggaran dan waktu secara jujur, termasuk skenario ketika pekerjaan kantor sedang padat.
Memutuskan apakah ekonomi bersifat global atau per-guild.
Menyatakan Gate 0 sebagai GO atau tidak.
### I. Mode & Reasoning Level yang Disarankan
| Aktivitas | Mode | Reasoning Level | Alasan |
| Brainstorm visi dan identitas | Chat interaktif — fast/general reasoning | Light–Medium | Butuh banyak putaran cepat, bukan jawaban panjang sekali jadi. |
| Menantang dan menajamkan visi | Chat — deep reasoning | Medium | Pertanyaan kritis lebih bernilai daripada volume teks. |
| Menyusun risk register awal | Chat — deep reasoning | Medium–High | Memerlukan cakupan lintas domain yang sistematis. |
| Merapikan menjadi Project Charter | Mode dokumen panjang | Light | Pekerjaan strukturisasi, bukan penalaran. |
Lingkungan coding agent tidak digunakan pada fase ini. Tidak ada kode yang boleh ditulis.
### J. AI Prompt
| PERAN Kamu adalah product strategist dan game producer berpengalaman untuk produk live-service berskala kecil. Kamu tidak menulis kode pada sesi ini.   OBJECTIVE Membantu saya menyusun Project Charter dan Product Vision untuk "Onee-sama", sebuah Discord Game Bot dengan ekonomi berbasis pemain dan profesi yang saling bergantung.   INPUT DOCUMENTS [ATTACH CATATAN IDE / FITUR] [ATTACH CATATAN ITERASI SEBELUMNYA, BILA ADA] [ATTACH DAFTAR CONSTRAINT: ANGGARAN, WAKTU, KETERAMPILAN]   CONSTRAINTS - Dikembangkan oleh satu orang dengan bantuan AI. - Target awal: satu instance AWS EC2 ARM/Graviton, tanpa managed database. - Stack sudah ditetapkan: Node.js, discord.js v14, PostgreSQL, Redis, Next.js. - Profesi inti: Miner, Blacksmith, Jewelcraft, Alchemy, Builder. - Jangan menyarankan perubahan stack pada fase ini.   TASKS 1. Ajukan maksimal 10 pertanyaan klarifikasi terlebih dahulu. Tunggu jawaban saya    sebelum melanjutkan. 2. Setelah saya menjawab, susun draft: Problem Statement, Product Vision, Target User,    Product Identity, Design Philosophy, Core Gameplay Concept, Project Objectives,    Non-Goals (minimal 5), Success Criteria (MVP / produk / kondisi gagal),    Initial Constraints. 3. Susun Risk Register awal minimal 10 risiko dengan kategori, probabilitas, dampak,    dan mitigasi. 4. Tandai setiap informasi yang tidak saya berikan sebagai "OPEN QUESTION: ...".   OUTPUT FORMAT Markdown terstruktur, siap disalin ke dokumen. Gunakan tabel untuk risk register.   VALIDATION REQUIREMENTS - Setiap success criteria harus dapat diukur atau diamati, bukan bersifat perasaan. - Setiap non-goal harus berpasangan dengan alasan singkat. - Tunjukkan secara eksplisit bila ada bagian visi yang bertentangan dengan constraint.   PROHIBITION Dilarang mengarang fakta tentang proyek ini. Bila sebuah informasi tidak ada dalam input, tulis sebagai OPEN QUESTION, bukan sebagai asumsi. |
### K. Validation Checklist
☐  Product Vision dapat dibaca orang lain tanpa penjelasan tambahan dan tetap dipahami.
☐  Setiap success criteria memiliki cara pengukuran yang disebutkan.
☐  Non-goals berjumlah minimal lima dan masing-masing punya alasan.
☐  Constraint anggaran dan waktu ditulis dalam angka, bukan kata sifat.
☐  Keputusan ekonomi global versus per-guild sudah diambil dan alasannya tertulis.
☐  Risk Register berisi minimal sepuluh risiko yang mencakup sedikitnya lima kategori berbeda.
☐  Semua ketidakpastian sudah masuk Open Questions Register, tidak ada yang mengendap sebagai asumsi.
### L. Deliverables
| Deliverable | Document ID | Status Minimal untuk Lolos Gate |
| Project Charter | OS-CHT-001 | Approved 1.0 |
| Product Vision | OS-VIS-001 | Approved 1.0 |
| Risk Register (versi awal) | OS-RSK-001 | Working Draft 0.5 |
| Open Questions Register (dibuka) | OS-OQ-001 | Aktif |
### M. Source of Truth Impact
Dibuat: Project Charter dan Product Vision menjadi dokumen dengan otoritas tertinggi di proyek.
Diperbarui: belum ada dokumen lain yang perlu diperbarui — ini adalah titik awal rantai.
Authoritative source: Product Owner. Setiap perubahan pada dua dokumen ini di kemudian hari selalu berstatus Major Revision dan menuntut peninjauan seluruh dokumen hilir.
### N. Risks / Anti-Patterns
| Anti-Pattern | Mengapa Berbahaya | Cara Menghindari |
| Visi berupa daftar fitur | Daftar fitur tidak membantu memutuskan apa yang ditolak. | Tulis visi sebagai pengalaman pemain, lalu simpan daftar fitur di tempat terpisah. |
| Success criteria tidak terukur | Proyek tidak pernah punya titik selesai. | Wajibkan angka atau peristiwa yang dapat diamati pada setiap kriteria. |
| Non-goals dikosongkan | Semua ide masuk, tidak ada yang selesai. | Minimal lima non-goal sebelum gate ditutup. |
| Constraint diperhalus | Arsitektur dirancang untuk waktu dan biaya yang tidak ada. | Tulis jam kerja mingguan pada minggu tersibuk, bukan minggu terbaik. |
| Langsung membahas tabel database | Fase ini bukan tempatnya; diskusi teknis akan mengubur pertanyaan produk. | Tunda ke Phase 6 dan catat sebagai Open Question bila perlu. |
### O. Exit Criteria
☐  Project Charter berstatus Approved 1.0 dengan tanggal persetujuan.
☐  Product Vision berstatus Approved 1.0.
☐  Target user terdefinisi pada tingkat tipe server dan tipe pemain.
☐  Non-goals minimal lima butir, tertulis dan disetujui.
☐  Success criteria tersedia untuk tiga tingkat: MVP, produk, dan kondisi berhenti.
☐  Constraint anggaran, waktu, dan keterampilan tertulis dalam bentuk kuantitatif.
☐  Keputusan scope ekonomi (global atau per-guild) tercatat beserta alasannya.
☐  Risk Register awal berisi minimal sepuluh entri.
☐  Open Questions Register aktif dan berisi seluruh ketidakpastian yang teridentifikasi.
### P. Exit Gate
Gate 0 — Vision Approved.
| Status | Syarat |
| GO | Seluruh Exit Criteria terpenuhi. Charter dan Vision berstatus Approved 1.0. |
| GO WITH CONDITIONS | Maksimal dua Open Question non-blocking masih terbuka, masing-masing punya pemilik dan tenggat keputusan. Blocking question yang jatuh tempo pada Gate 0 tidak boleh ada. |
| NO-GO | Visi masih berupa daftar fitur, success criteria tidak terukur, atau keputusan scope ekonomi belum diambil. |
### Q. Next Phase Handoff
Project Charter 1.0 dan Product Vision 1.0 diteruskan ke Phase 1 sebagai batasan desain gameplay.
Design Philosophy diteruskan sebagai alat pemutus perdebatan desain di Phase 1 dan 2.
Constraint teknis diteruskan langsung ke Phase 5 sebagai batasan arsitektur.
Risk Register diteruskan ke seluruh fase dan diperbarui secara berkelanjutan.
| Batas Fase 0 Boleh dilakukan setelah fase ini selesai: Memulai Phase 1: eksplorasi loop dan motivasi pemain. Tidak boleh dilakukan sebelum fase ini selesai: Menulis bab GDD rinci, merancang tabel, memilih pustaka baru, atau menulis kode fitur apa pun. |
## PHASE 1 — GAME CONCEPT & CORE GAMEPLAY
Menentukan mengapa pemain kembali besok, sebelum menentukan apa saja yang bisa mereka lakukan.
### A. Objective
Mendefinisikan core gameplay loop, motivasi pemain, dan struktur progresi Onee-sama pada tingkat konsep. Fase ini menghasilkan kerangka yang akan diisi detail aturannya di Phase 2. Fokusnya adalah ritme permainan, bukan angka.
### B. Mengapa Fase Ini Ada
Bot ekonomi Discord mudah dibuat dan mudah ditinggalkan. Yang membedakan keduanya hampir selalu adalah kualitas loop, bukan jumlah command.
Tanpa loop yang jelas, fitur akan ditambahkan satu per satu tanpa saling memperkuat, dan permainan terasa seperti kumpulan command acak.
Tanpa model motivasi, sistem reward akan dirancang berdasarkan tebakan, lalu diseimbangkan tanpa arah.
Tanpa player lifecycle, tidak ada cara mengetahui apakah pemain lama kehabisan tujuan.
Tanpa session model, cooldown akan ditentukan secara acak dan menghasilkan permainan yang membosankan atau melelahkan.
### C. Entry Criteria
☐  Gate 0 berstatus GO.
☐  Project Charter dan Product Vision tersedia dalam versi Approved 1.0.
☐  Design Philosophy sudah ditulis dan dapat dijadikan rujukan pemutus.
### D. Inputs
Project Charter 1.0 dan Product Vision 1.0.
Design Philosophy dan Non-Goals.
Daftar profesi yang direncanakan: Miner, Blacksmith, Jewelcraft, Alchemy, Builder.
Daftar sistem yang direncanakan: leveling, gambling, marriage, housing, marketplace, quest, achievement, event.
### E. Activities
Definisikan Core Gameplay Loop dalam satu siklus tertutup: aksi → hasil → penggunaan hasil → alasan mengulang. Tulis dalam kalimat, lalu gambarkan sebagai diagram.
Petakan Reward Loop: bentuk reward (mata uang, material, EXP, item, status sosial) dan pada momen apa masing-masing diberikan.
Petakan Progression Loop: apa yang membuat pemain hari ke-30 berbeda dari pemain hari ke-1, di luar sekadar angka yang lebih besar.
Rancang Job Ecosystem: tetapkan output tiap profesi dan input yang dibutuhkannya, lalu pastikan grafiknya membentuk sirkulasi, bukan lima jalur paralel yang tidak bertemu.
Rancang Resource Ecosystem pada tingkat kategori: bahan mentah, bahan olahan, consumable, equipment, struktur. Belum menentukan item spesifik.
Definisikan Social Interaction: titik-titik di mana pemain harus berinteraksi dengan pemain lain, termasuk marriage, marketplace, dan mekanik housing.
Tetapkan Game Pillars: tiga sampai empat pilar yang setiap fitur harus mendukung. Fitur yang tidak mendukung pilar mana pun adalah kandidat penolakan.
Definisikan Player Lifecycle: onboarding (lima menit pertama), early game, mid game, late game, dan endgame. Sebutkan apa tujuan pemain di tiap tahap.
Tetapkan Session Model: berapa kali sehari pemain diharapkan membuka Discord, berapa lama satu sesi, dan berapa aksi bermakna per sesi. Model inilah yang nantinya menurunkan rentang cooldown.
Rancang Long-Term Engagement: apa yang tersisa untuk dikejar setelah semua profesi dimaksimalkan.
Uji setiap keputusan di atas terhadap Design Philosophy dan Non-Goals; catat yang bertentangan.
### F. Decision Points
| Keputusan | Pilihan yang Perlu Ditimbang | Dampak Jika Salah |
| Jumlah profesi per pemain | Satu profesi eksklusif vs multi-profesi bebas. | Profesi eksklusif memaksa perdagangan dan memperkuat sirkulasi; multi-profesi membuat pemain mandiri dan mematikan marketplace. |
| Gaya cooldown | Cooldown pendek berulang vs energi harian vs hibrida. | Menentukan ritme sesi, beban antrian, dan apakah permainan terasa seperti pekerjaan. |
| Kedalaman mekanik pencurian | Tanpa pencurian, pencurian terbatas, atau pencurian penuh. | Pencurian meningkatkan interaksi sekaligus risiko toksisitas dan churn pemain kasual. |
| Peran gambling dalam loop | Hiburan sampingan vs jalur progresi utama. | Bila menjadi jalur utama, gambling akan mendominasi ekonomi dan mengecilkan nilai profesi. |
| Bentuk endgame | Prestise, koleksi, kompetisi sosial, atau konten musiman. | Tanpa endgame, pemain paling aktif akan berhenti lebih dulu — biasanya pemain yang paling berpengaruh di komunitas. |
### G. AI Role
Menguji apakah loop yang diajukan benar-benar tertutup, dengan menelusuri jalur bahan dari sumber ke sink.
Menunjukkan titik di mana pemain dapat melewati sebuah profesi sepenuhnya, sehingga sirkulasi terputus.
Menawarkan beberapa variasi session model dan konsekuensinya masing-masing.
Memberi contoh pola engagement dari genre sejenis, beserta kelemahan yang diketahui dari pola tersebut.
### H. Human Role
Menetapkan Game Pillars. Pilar adalah pernyataan selera dan prioritas; AI tidak berhak menentukannya.
Memutuskan tingkat toksisitas yang dapat diterima pada mekanik pencurian dan kompetisi.
Memutuskan apakah profesi bersifat eksklusif — ini menentukan seluruh bentuk ekonomi.
Menyetujui session model, karena ia merefleksikan ekspektasi terhadap komunitas yang nyata.
### I. Mode & Reasoning Level yang Disarankan
| Aktivitas | Mode | Reasoning Level | Alasan |
| Eksplorasi loop dan ide mekanik | Chat — fast/general reasoning | Light–Medium | Iterasi cepat lebih berguna daripada satu jawaban panjang. |
| Analisis ketertutupan loop dan celah bypass | Chat — deep reasoning | High | Memerlukan penelusuran graf ketergantungan yang cermat. |
| Perbandingan session model | Chat — deep reasoning | Medium | Trade-off perlu dibandingkan secara sistematis. |
| Penulisan Core Loop Document | Mode dokumen panjang | Light | Strukturisasi hasil yang sudah diputuskan. |
### J. AI Prompt
| PERAN Kamu adalah senior game designer yang berspesialisasi pada economy-driven live game berskala kecil. Kamu tidak menulis kode pada sesi ini.   OBJECTIVE Menyusun Core Loop Document untuk Onee-sama: core gameplay loop, reward loop, progression loop, job ecosystem, player lifecycle, session model, dan game pillars.   INPUT DOCUMENTS [ATTACH PROJECT CHARTER] [ATTACH PRODUCT VISION] [ATTACH DESIGN PHILOSOPHY DAN NON-GOALS]   CONSTRAINTS - Profesi inti: Miner, Blacksmith, Jewelcraft, Alchemy, Builder. - Prinsip desain utama: profesi harus saling bergantung; pemain tidak boleh mandiri penuh. - Sistem lain yang direncanakan: leveling, gambling, marriage, housing dengan pencurian,   marketplace, quest, achievement, event. - Interface adalah Discord slash command; tidak ada kontrol real-time. - Jangan menentukan angka spesifik pada fase ini; angka adalah pekerjaan Phase 2 dan 7.   TASKS 1. Rumuskan core gameplay loop sebagai siklus tertutup dan jelaskan mengapa pemain    mengulanginya. 2. Petakan job ecosystem sebagai graf input-output antar-profesi. Tunjukkan secara    eksplisit di mana sirkulasi dapat terputus atau di-bypass. 3. Usulkan 3 alternatif session model beserta konsekuensinya terhadap cooldown,    beban sistem, dan rasa permainan. 4. Definisikan player lifecycle dari onboarding hingga endgame, dengan tujuan pemain    di tiap tahap. 5. Usulkan 3–4 game pillars dan uji setiap sistem yang direncanakan terhadap pilar    tersebut. Tandai sistem yang tidak mendukung pilar mana pun. 6. Identifikasi risiko desain, khususnya toksisitas pada mekanik pencurian dan    dominasi gambling terhadap ekonomi.   OUTPUT FORMAT Markdown. Gunakan tabel untuk job ecosystem dan player lifecycle.   VALIDATION REQUIREMENTS - Tunjukkan bahwa setiap profesi punya konsumen untuk outputnya. - Tunjukkan bahwa tidak ada profesi yang dapat dilewati tanpa merusak progresi.   PROHIBITION Jangan menambah profesi atau sistem baru yang tidak ada dalam input. Kebutuhan yang tidak jelas ditulis sebagai OPEN QUESTION. |
### K. Validation Checklist
☐  Core loop dapat digambar sebagai siklus tertutup tanpa ujung yang menggantung.
☐  Setiap profesi memiliki minimal satu konsumen untuk outputnya di dalam sistem.
☐  Tidak ada jalur yang memungkinkan pemain mencapai endgame tanpa berinteraksi dengan profesi lain atau pemain lain.
☐  Session model dinyatakan dalam jumlah sesi per hari dan aksi bermakna per sesi.
☐  Player lifecycle mencakup lima tahap dengan tujuan pemain yang berbeda di tiap tahap.
☐  Game pillars berjumlah tiga sampai empat dan setiap sistem yang direncanakan dipetakan ke salah satunya.
☐  Sistem yang tidak mendukung pilar mana pun sudah ditandai sebagai kandidat Post-MVP atau ditolak.
### L. Deliverables
| Deliverable | Document ID | Status Minimal untuk Lolos Gate |
| Core Loop Document | OS-LOOP-001 | Approved 1.0 |
| Job Ecosystem Map (diagram + tabel) | OS-LOOP-002 | Approved 1.0 |
| Game Pillars | bagian dari OS-LOOP-001 | Approved |
| Player Lifecycle & Session Model | bagian dari OS-LOOP-001 | Approved |
### M. Source of Truth Impact
Dibuat: Core Loop Document menjadi authoritative untuk pertanyaan “mengapa sistem ini ada”.
Diperbarui: Risk Register bertambah risiko desain; Open Questions Register bertambah pertanyaan mekanik.
Authoritative source: Game Designer, dibatasi oleh Product Vision yang otoritasnya lebih tinggi.
### N. Risks / Anti-Patterns
| Anti-Pattern | Mengapa Berbahaya | Cara Menghindari |
| Loop terbuka | Sumber daya menumpuk tanpa penggunaan, ekonomi mengalami inflasi sejak hari pertama. | Telusuri setiap output sampai bertemu sink yang nyata. |
| Profesi paralel tanpa pertemuan | Marketplace menjadi sepi dan pembeda utama produk hilang. | Wajibkan minimal satu input lintas profesi pada setiap resep penting. |
| Menentukan angka terlalu dini | Angka mengunci desain sebelum strukturnya terbukti benar. | Tunda seluruh angka ke Phase 2 dan Phase 7. |
| Gambling sebagai jalur progresi utama | Profesi kehilangan makna dan ekonomi menjadi kasino. | Tetapkan peran gambling dalam loop secara eksplisit di pilar; posisinya dalam ekonomi mengikuti OQ-003. |
| Mengabaikan endgame | Pemain paling aktif berhenti lebih dulu. | Rancang minimal satu tujuan jangka panjang non-numerik. |
### O. Exit Criteria
☐  Core Loop Document berstatus Approved 1.0.
☐  Job ecosystem terbukti membentuk sirkulasi tertutup.
☐  Game pillars ditetapkan dan setiap sistem yang direncanakan dipetakan terhadapnya.
☐  Session model ditetapkan dalam bentuk kuantitatif.
☐  Player lifecycle lengkap dari onboarding hingga endgame.
☐  Keputusan profesi eksklusif atau multi-profesi sudah diambil.
☐  Peran gambling dan mekanik pencurian di dalam loop sudah diputuskan (§F); posisi gambling dalam ekonomi tetap menjadi pertanyaan OQ-003 dan tidak dinilai pada butir ini.
### P. Exit Gate
Gate 1 — Game Design Approved (bagian pertama). Gate 1 baru ditutup setelah Phase 2 selesai; Phase 1 menyumbang separuh syaratnya.
| Status | Syarat |
| GO | Seluruh Exit Criteria Phase 1 terpenuhi dan Core Loop Document disetujui. |
| GO WITH CONDITIONS | Satu mekanik sekunder (misalnya detail pencurian) masih terbuka, sudah terdaftar sebagai Open Question dengan tenggat, dan tidak memblokir penulisan GDD. |
| NO-GO | Loop belum tertutup, profesi masih paralel tanpa pertemuan, atau pilar belum ditetapkan. |
### Q. Next Phase Handoff
Core Loop Document dan Job Ecosystem Map diteruskan ke Phase 2 sebagai kerangka penulisan GDD.
Session model diteruskan ke Phase 2 sebagai dasar penentuan rentang cooldown, dan ke Phase 7 sebagai dasar laju perolehan mata uang.
Game Pillars diteruskan ke Phase 4 sebagai kriteria pemilihan scope MVP.
Risiko desain sosial (toksisitas pencurian) diteruskan ke Phase 9 sebagai masukan threat model perilaku.
| Batas Fase 1 Boleh dilakukan setelah fase ini selesai: Memulai penulisan GDD per sistem (Phase 2). Tidak boleh dilakukan sebelum fase ini selesai: Menetapkan angka final, merancang item spesifik, atau membuat tabel basis data. |
## PHASE 2 — GAME DESIGN DOCUMENT (GDD)
Menuliskan seluruh aturan permainan secara presisi sehingga tidak ada aturan yang lahir di dalam kode.
### A. Objective
Menghasilkan Game Design Document lengkap yang mendefinisikan setiap aturan Onee-sama secara cukup presisi untuk diterjemahkan menjadi requirement perangkat lunak. Setiap aturan mendapat ID GAME-### agar dapat ditelusuri sampai ke test case.
### B. Mengapa Fase Ini Ada
GDD adalah dokumen yang paling sering dilewati dan paling mahal ketika tidak ada. Ketika aturan tidak tertulis, aturan tetap ada — hanya saja ia tersimpan di dalam kode, dalam bentuk yang tidak bisa didiskusikan, tidak bisa direview, dan hanya diketahui setelah pemain menemukannya.
Tanpa GDD, AI akan mengarang aturan yang hilang setiap kali diminta mengimplementasikan fitur, dan aturan karangan itu akan menjadi kenyataan.
Tanpa aturan ber-ID, mustahil mengetahui fitur mana yang terdampak ketika satu aturan berubah.
Tanpa anti-exploit rules tertulis, eksploit baru ditemukan setelah ekonomi rusak.
Tanpa failure mechanics yang dirancang, kegagalan akan terasa seperti bug bagi pemain.
### C. Entry Criteria
☐  Core Loop Document berstatus Approved 1.0.
☐  Job ecosystem terbukti tertutup dan disetujui.
☐  Game pillars dan session model tersedia.
☐  Keputusan profesi eksklusif atau multi-profesi sudah final.
### D. Inputs
Core Loop Document dan Job Ecosystem Map.
Game Pillars, Player Lifecycle, dan Session Model.
Product Vision dan Non-Goals sebagai pembatas.
Open Questions Register untuk memastikan tidak ada aturan yang ditulis di atas pertanyaan yang belum terjawab.
### E. Activities
Susun kerangka GDD per sistem dan kunci urutannya: Player, Currency, Inventory, Item, Equipment, Job, Gathering, Crafting, Recipe, Cooldown, Buff/Debuff, Progression, Gambling, Marketplace, Trading, Marriage, Housing, Quest, Achievement, Event, Moderation.
Untuk setiap sistem, tulis: tujuan sistem, aturan inti, aturan tepi, kondisi kegagalan, interaksi dengan sistem lain, dan aturan anti-exploit.
Beri ID GAME-### pada setiap aturan yang dapat diuji. Aturan yang tidak dapat diuji berarti belum cukup presisi dan harus ditulis ulang.
Definisikan item taxonomy: kategori, rarity, stackability, durability (bila ada), dan atribut yang memengaruhi gameplay.
Definisikan recipe model: bahan, jumlah, syarat level, tingkat keberhasilan, dan hasil sampingan bila ada.
Definisikan cooldown model untuk setiap aksi, diturunkan dari session model Phase 1 — bukan dari angka yang terasa enak.
Definisikan buff/debuff model: sumber, durasi, aturan penumpukan, prioritas ketika bertabrakan, dan perilaku saat kedaluwarsa.
Definisikan progression model: kurva EXP, apa yang dibuka pada tiap level, dan apakah ada batas level.
Definisikan gambling model: jenis permainan, peluang menang, distribusi pembayaran, batas taruhan, dan pengaman terhadap pemain yang bermain berlebihan. Selama gambling berstatus Post-MVP (OQ-006), bab ini ditulis sebagai draf Post-MVP yang berlabel jelas; angkanya hanya acuan dan tidak memicu tenggat OQ-003 (Catatan Klarifikasi OQ-003/OQ-006, §15).
Definisikan marketplace dan trading: mekanisme penetapan harga, fee, batas listing, dan aturan pencegahan pencucian nilai antar-akun.
Definisikan marriage dan housing: syarat item, biaya, manfaat, dan aturan mekanik pencurian termasuk batas dan kompensasinya. Bila MVP Scope Baseline kelak menempatkan housing di Post-MVP, perlakuan draf Post-MVP pada butir gambling berlaku juga untuk housing (Catatan Klarifikasi OQ-003/OQ-006, §15).
Tulis daftar Resource Source dan Sink untuk setiap mata uang dan material. Daftar ini menjadi input langsung Phase 7.
Tulis Anti-Exploit Rules sebagai bab tersendiri, minimal mencakup: klik ganda, race condition, alt account, transfer melingkar, dan penyalahgunaan reward harian.
Tulis Balancing Assumptions: asumsi yang dipakai saat menentukan angka, agar nanti dapat diuji dan direvisi secara sadar.
Lakukan cross-check akhir: setiap item punya sumber dan penggunaan; setiap mata uang punya faucet dan sink; setiap profesi punya konsumen.
### F. Decision Points
| Keputusan | Pilihan yang Perlu Ditimbang | Dampak Jika Salah |
| Presisi mata uang | Bilangan bulat vs desimal. | Desimal mengundang galat pembulatan dan celah eksploit; bilangan bulat dengan satuan terkecil jauh lebih aman. |
| Kegagalan crafting | Selalu berhasil, gagal dengan kehilangan bahan, atau gagal dengan pengembalian sebagian. | Menentukan besar sink material dan tingkat frustrasi pemain. |
| Kepemilikan item | Terikat pemain vs dapat diperdagangkan bebas. | Item yang dapat diperdagangkan bebas selalu menjadi jalur pencucian nilai antar-akun. |
| Peluang menang gambling | Nilai saat ini yang dirancang di angka 35%. | Menentukan apakah gambling berfungsi sebagai sink atau justru menjadi faucet tersembunyi. Selama gambling berstatus Post-MVP, angka ini hanya acuan pada draf; keputusan finalnya mengikuti OQ-003 (§15). |
| Batas dan frekuensi pencurian | Bebas, terbatas per hari, atau dengan perlindungan pemain baru. | Menentukan tingkat churn pemain kasual dan beban moderasi. |
| Catatan khusus gambling Desain dengan peluang menang 35% menciptakan house edge yang besar. Itu tidak otomatis salah — sebagai sink, house edge besar justru berguna. Yang salah adalah memilih angka tanpa menyatakan tujuannya. Tujuan itu — sink utama, hiburan netral, atau faucet terkendali — adalah pertanyaan OQ-003. Selama gambling berstatus Post-MVP, bab GDD cukup mencatat pilihan tujuan beserta asumsinya sebagai draf; keputusannya diambil saat OQ-003 ditutup sebagai langkah pembuka (Catatan Klarifikasi OQ-003/OQ-006, §15). Angka mengikuti tujuan, bukan sebaliknya, dan angka final baru ditetapkan setelah simulasi di Phase 7. |
### G. AI Role
Menghasilkan draft aturan per sistem berdasarkan Core Loop Document, untuk kemudian dikoreksi.
Menemukan aturan yang saling bertentangan antar-sistem — misalnya buff yang memperpendek cooldown sementara cooldown dinyatakan tetap.
Menghasilkan daftar skenario eksploit untuk setiap sistem, termasuk yang jarang terpikir.
Memeriksa kelengkapan: aturan tepi yang belum dijawab, kondisi kegagalan yang belum didefinisikan.
Memberi ID dan menyusun indeks aturan.
### H. Human Role
Menetapkan seluruh angka desain awal. AI boleh mengusulkan, manusia yang memutuskan.
Memutuskan tingkat hukuman pada kegagalan — ini adalah keputusan rasa, bukan keputusan teknis.
Memutuskan aturan sosial yang sensitif: pencurian, perceraian, dan sanksi.
Menyatakan GDD sebagai baseline. Setelah baseline, setiap perubahan aturan menjadi Change Request.
### I. Mode & Reasoning Level yang Disarankan
| Aktivitas | Mode | Reasoning Level | Alasan |
| Drafting aturan per sistem | Mode dokumen panjang | Medium | Volume besar dengan struktur berulang. |
| Deteksi konflik antar-sistem | Chat — deep reasoning | High | Memerlukan pemeriksaan silang menyeluruh antar-bab. |
| Generasi skenario eksploit | Chat — deep reasoning | High | Memerlukan pemikiran adversarial yang sistematis. |
| Penomoran dan indeksasi aturan | Mode dokumen panjang | Light | Pekerjaan mekanis. |
| Review akhir GDD | Chat — deep reasoning | Extra High | Ini adalah dokumen dengan dampak hilir terbesar; biaya kesalahan paling tinggi di sini. |
### J. AI Prompt
| PERAN Kamu adalah senior game designer sekaligus reviewer desain ekonomi. Kamu tidak menulis kode pada sesi ini.   OBJECTIVE Menyusun bab "[NAMA SISTEM]" dari Game Design Document Onee-sama secara presisi, sehingga setiap aturan dapat diterjemahkan menjadi requirement dan test case.   INPUT DOCUMENTS [ATTACH CORE LOOP DOCUMENT] [ATTACH JOB ECOSYSTEM MAP] [ATTACH GAME PILLARS DAN SESSION MODEL] [ATTACH BAB GDD YANG SUDAH SELESAI]   CONSTRAINTS - Mata uang menggunakan bilangan bulat pada satuan terkecil. - Interface hanya Discord slash command; tidak ada interaksi real-time. - Setiap aturan harus dapat diuji secara objektif. - Jangan mengubah aturan pada bab yang sudah baseline; usulkan Change Request bila perlu.   TASKS 1. Tulis tujuan sistem dalam 2-3 kalimat. 2. Tulis aturan inti, masing-masing dengan ID GAME-###. 3. Tulis aturan tepi: nilai minimum, nilai maksimum, inventory penuh, saldo nol,    pemain baru, pemain yang keluar dari server, aksi bersamaan. 4. Tulis kondisi kegagalan dan apa yang terjadi pada pemain saat gagal. 5. Tulis interaksi dengan sistem lain, dan sebutkan bab mana yang terdampak. 6. Tulis aturan anti-exploit khusus sistem ini, minimal mencakup: klik ganda,    race condition, alt account, dan penyalahgunaan reward berulang. 7. Daftarkan source dan sink yang diperkenalkan sistem ini. 8. Daftarkan balancing assumption yang mendasari setiap angka.   OUTPUT FORMAT Markdown. Setiap aturan satu baris, diawali ID. Sertakan tabel source/sink.   VALIDATION REQUIREMENTS - Setiap aturan harus dapat dijawab benar/salah oleh sebuah test. - Tandai secara eksplisit setiap aturan yang bertentangan dengan bab lain.   PROHIBITION Jangan mengarang angka. Bila angka belum ditentukan, tulis "OPEN QUESTION: nilai X belum ditetapkan" dan lanjutkan. |
### K. Validation Checklist
☐  Setiap sistem yang tercantum di Core Loop Document punya bab GDD sendiri.
☐  Setiap aturan memiliki ID GAME-### yang unik dan tidak pernah digunakan ulang.
☐  Setiap aturan dapat diuji benar/salah tanpa interpretasi tambahan.
☐  Aturan tepi tersedia untuk setiap sistem, minimal mencakup nilai batas dan aksi bersamaan.
☐  Bab Anti-Exploit Rules tersedia dan mencakup minimal lima kelas eksploit.
☐  Setiap mata uang dan material memiliki daftar source dan sink yang lengkap.
☐  Balancing Assumptions tertulis untuk setiap kelompok angka.
☐  Tidak ada aturan yang bertentangan; hasil pemeriksaan konflik terdokumentasi.
☐  Setiap angka yang belum ditetapkan tercatat sebagai Open Question, bukan diisi tebakan.
### L. Deliverables
| Deliverable | Document ID | Status Minimal untuk Lolos Gate |
| Game Design Document (seluruh bab) | OS-GDD-001 | Approved 1.0 (baseline) |
| Rule Index (daftar seluruh GAME-###) | OS-GDD-002 | Approved 1.0 |
| Source & Sink Inventory | OS-GDD-003 | Approved 1.0 |
| Anti-Exploit Rules | bagian dari OS-GDD-001 | Approved |
### M. Source of Truth Impact
Dibuat: GDD menjadi authoritative untuk seluruh pertanyaan “apa aturan yang benar”.
Diperbarui: Core Loop Document diperbarui bila penulisan GDD mengungkap loop yang ternyata tidak tertutup. Risk Register bertambah risiko ekonomi.
Authoritative source: Game Designer. Setelah baseline, perubahan hanya melalui Change Request dengan analisis dampak ekonomi.
### N. Risks / Anti-Patterns
| Anti-Pattern | Mengapa Berbahaya | Cara Menghindari |
| Aturan ditulis samar | “Reward disesuaikan level” tidak dapat diuji dan akan diinterpretasikan bebas oleh AI. | Tulis rumus atau tabel, bukan deskripsi kualitatif. |
| Melewatkan aturan tepi | Bug paling mahal hampir selalu berada di batas, bukan di jalur utama. | Wajibkan bagian aturan tepi di setiap bab. |
| Anti-exploit ditunda ke fase implementasi | Eksploit lahir dari desain, bukan dari kode. | Tulis anti-exploit di bab yang sama dengan aturannya. |
| Angka ditetapkan tanpa asumsi | Saat balancing dibutuhkan, tidak ada yang tahu angka itu berasal dari mana. | Wajibkan balancing assumption untuk setiap kelompok angka. |
| GDD tidak pernah di-baseline | Aturan terus bergerak dan requirement tidak pernah stabil. | Tutup Gate 1 secara formal dengan tanggal. |
### O. Exit Criteria
☐  GDD berstatus Approved 1.0 dan dinyatakan sebagai baseline.
☐  Seluruh sistem dalam Core Loop Document memiliki bab GDD.
☐  Rule Index lengkap dan setiap ID unik.
☐  Source & Sink Inventory lengkap untuk seluruh mata uang dan material.
☐  Anti-Exploit Rules disetujui.
☐  Balancing Assumptions tertulis.
☐  Tidak ada konflik aturan yang tersisa; hasil pemeriksaan terdokumentasi.
☐  Seluruh Open Question blocking yang jatuh tempo pada gate ini sudah ditutup.
### P. Exit Gate
Gate 1 — Game Design Approved (ditutup di sini).
| Status | Syarat |
| GO | GDD baseline 1.0, Rule Index lengkap, Source & Sink Inventory lengkap, tidak ada konflik aturan tersisa. |
| GO WITH CONDITIONS | Sistem non-MVP (misalnya event musiman) masih berstatus draft, dinyatakan jelas sebagai di luar MVP, dan tidak memiliki dependensi dari sistem MVP. Untuk bab draf Post-MVP (Catatan Klarifikasi OQ-003/OQ-006, §15), kondisi dicatat di Gate Log dengan tenggat “sebelum implementasi sistem terkait dimulai” dan ditutup oleh Change Request yang menyelesaikan bab tersebut (DoR §11.3). |
| NO-GO | Ada aturan yang tidak dapat diuji, ada konflik aturan yang belum diselesaikan, atau anti-exploit rules belum ditulis. |
### Q. Next Phase Handoff
GDD 1.0 diteruskan ke Phase 3 sebagai sumber tunggal penurunan requirement.
Source & Sink Inventory diteruskan ke Phase 7 sebagai fondasi model ekonomi.
Item taxonomy, recipe model, dan progression model diteruskan ke Phase 6 sebagai dasar desain entitas.
Anti-Exploit Rules diteruskan ke Phase 9 sebagai masukan threat model tingkat permainan.
Aturan interaksi dan pesan kegagalan diteruskan ke Phase 10 sebagai bahan desain UX Discord.
| Batas Fase 2 Boleh dilakukan setelah fase ini selesai: Menurunkan requirement (Phase 3); Source & Sink Inventory boleh mulai dimodelkan secara kasar. Tidak boleh dilakukan sebelum fase ini selesai: Mengunci skema, menulis angka ekonomi di kode, atau mengimplementasikan aturan apa pun. |
## PHASE 3 — SOFTWARE REQUIREMENTS SPECIFICATION (SRS)
Menerjemahkan aturan permainan menjadi pernyataan yang dapat dibangun dan diuji oleh perangkat lunak.
### A. Objective
Mengubah GDD menjadi Software Requirements Specification: pernyataan tentang apa yang harus dilakukan sistem, bukan bagaimana permainan terasa. Setiap requirement mendapat ID, acceptance criteria, dan rujukan balik ke sumbernya: aturan GDD yang melahirkannya atau, untuk requirement web admin, keputusan OQ-005/OQ-007 atau Change Request yang disetujui.
### B. Mengapa Fase Ini Ada
GDD berbicara kepada perancang permainan; SRS berbicara kepada pembangun sistem. Keduanya tidak dapat saling menggantikan.
Aturan permainan “mining memiliki cooldown 300 detik” tidak menyebutkan apa yang terjadi ketika dua permintaan tiba bersamaan, ketika server restart, atau ketika jam sistem bergeser. SRS wajib menjawabnya.
Tanpa acceptance criteria, “selesai” menjadi penilaian subjektif dan test tidak punya rujukan.
Tanpa non-functional requirement, performa dan keandalan baru dipikirkan setelah pemain mengeluh.
Tanpa ID requirement, tidak mungkin menghitung cakupan test atau menelusuri dampak perubahan.
### C. Entry Criteria
☐  Gate 1 berstatus GO; GDD baseline 1.0 tersedia.
☐  Rule Index lengkap dan dapat dirujuk per ID.
☐  Source & Sink Inventory tersedia.
☐  Constraint teknis dari Project Charter tersedia.
### D. Inputs
Game Design Document 1.0 dan Rule Index.
Core Loop Document untuk memahami maksud di balik aturan.
Project Charter untuk constraint biaya, waktu, dan skala.
Anti-Exploit Rules sebagai sumber security requirement tingkat permainan.
Keputusan Product Owner di Open Questions Register (OQ-005, OQ-007) — sumber requirement web admin, karena web admin tidak berasal dari aturan GDD. Fitur web admin yang kelak ditambahkan melalui Change Request memakai CR yang disetujui sebagai sumber.
### E. Activities
Tetapkan struktur SRS: pendahuluan, ruang lingkup, definisi, functional requirement per modul, non-functional requirement, security requirement, business rules, constraint sistem, dan lampiran traceability.
Turunkan setiap aturan GDD menjadi satu atau lebih Functional Requirement ber-ID FR-###. Satu aturan bisa melahirkan beberapa requirement; ini normal dan harus terlihat pada matriks.
Tulis acceptance criteria untuk setiap FR menggunakan format kondisi-aksi-hasil yang dapat diotomasi.
Tulis Non-Functional Requirement ber-ID NFR-### yang mencakup performa, ketersediaan, keandalan, skalabilitas, maintainability, dan observability. Setiap NFR harus punya angka atau ambang.
Tulis Security Requirement ber-ID SEC-### yang mencakup autentikasi, otorisasi, audit, integritas transaksi, dan pembatasan laju.
Tulis Business Rules yang berlaku lintas fitur, misalnya larangan saldo negatif dan keharusan setiap mutasi saldo memiliki catatan transaksi.
Tulis User Stories dan Use Cases untuk alur yang melibatkan lebih dari satu langkah, misalnya crafting, transaksi marketplace, dan proses marriage.
Tulis FR, SEC, dan use case untuk setiap fitur web admin yang ditetapkan pada OQ-007. Rujukan sumbernya adalah keputusan OQ-005/OQ-007, bukan GAME-###, dan dicatat demikian pada Requirement Traceability Matrix. Fitur web admin yang kelak ditambahkan melalui Change Request, misalnya fitur yang ditunda pada OQ-007, memakai CR yang disetujui sebagai rujukan sumber.
Tetapkan System Constraints: batas Discord (jumlah slash command, ukuran embed, batas komponen interaksi, batas respons tiga detik), batas satu instance EC2, dan batas anggaran.
Tetapkan Audit Requirements: peristiwa apa yang wajib tercatat, atribut apa yang disimpan, dan berapa lama disimpan.
Bangun Requirement Traceability Matrix awal yang memetakan GAME-### ke FR-### — serta keputusan OQ-005/OQ-007 atau CR yang disetujui ke FR-### web admin — dan menandai aturan GDD atau fitur web admin OQ-007 yang belum punya requirement.
Lakukan review konsistensi: cari requirement yang saling bertentangan, duplikat, atau tidak dapat diuji.
### F. Decision Points
| Keputusan | Pilihan yang Perlu Ditimbang | Dampak Jika Salah |
| Target latensi command | Ketat (p95 < 1 detik) vs longgar (p95 < 3 detik). | Discord memberi batas awal tiga detik sebelum interaksi harus ditunda; target ini menentukan kapan deferReply wajib dipakai. |
| Tingkat ketersediaan | Best effort vs target uptime tertulis. | Menentukan kebutuhan health check, auto-restart, dan strategi rilis di Phase 16. |
| Kedalaman audit | Hanya mutasi saldo vs seluruh aksi permainan. | Audit menyeluruh memudahkan investigasi tetapi menambah beban tulis dan kebutuhan penyimpanan. |
| Sumber waktu | Waktu aplikasi vs waktu basis data. | Cooldown yang memakai waktu aplikasi akan tidak konsisten begitu ada lebih dari satu proses. |
| Kebijakan retensi data | Simpan selamanya vs arsip periodik. | Memengaruhi ukuran basis data, biaya, dan waktu pemulihan. |
### G. AI Role
Menurunkan draft FR dari setiap aturan GDD secara sistematis dan menandai aturan yang belum terkonversi.
Mengusulkan acceptance criteria dalam format yang dapat diotomasi.
Mendeteksi requirement yang saling bertentangan atau duplikat.
Mengusulkan NFR yang umum terlewat: observability, batas laju, dan perilaku saat dependensi gagal.
Membangun draft traceability matrix.
### H. Human Role
Menetapkan angka pada NFR. Target performa adalah janji, dan janji harus dapat ditepati dengan satu instance EC2.
Memutuskan kedalaman audit dan kebijakan retensi.
Memvalidasi bahwa FR benar-benar mencerminkan maksud aturan GDD, bukan tafsir yang masuk akal tetapi keliru.
Menyatakan SRS sebagai baseline pada Gate 2.
### I. Mode & Reasoning Level yang Disarankan
| Aktivitas | Mode | Reasoning Level | Alasan |
| Penurunan FR dari GDD | Mode dokumen panjang | Medium | Pekerjaan bervolume tinggi dengan pola berulang. |
| Penulisan acceptance criteria | Mode dokumen panjang | Medium | Memerlukan konsistensi format di seluruh dokumen. |
| Deteksi konflik dan duplikasi | Chat — deep reasoning | High | Memerlukan pemeriksaan silang menyeluruh. |
| Penyusunan NFR dan SEC | Chat — deep reasoning | High | Memerlukan pengetahuan lintas domain dan pemikiran adversarial. |
| Traceability matrix | Mode dokumen panjang | Light | Pekerjaan pemetaan mekanis. |
### J. AI Prompt
| PERAN Kamu adalah requirements engineer untuk sistem transaksional. Kamu tidak menulis kode pada sesi ini.   OBJECTIVE Menurunkan Software Requirements Specification untuk modul "[NAMA MODUL]" Onee-sama dari Game Design Document.   INPUT DOCUMENTS [ATTACH GDD BAB TERKAIT] [ATTACH RULE INDEX] [ATTACH PROJECT CHARTER — BAGIAN CONSTRAINT] [ATTACH SRS BAGIAN YANG SUDAH SELESAI] [ATTACH KEPUTUSAN OQ-005 DAN OQ-007 — SUMBER REQUIREMENT WEB ADMIN] [ATTACH CR WEB ADMIN YANG DISETUJUI, BILA ADA]   CONSTRAINTS - Platform: Discord slash command, batas respons awal 3 detik. - Runtime: Node.js proses tunggal pada tahap MVP, dengan rencana sharding di masa depan. - Basis data: PostgreSQL. Cache dan antrian: Redis. - Setiap mutasi saldo wajib atomik dan tercatat di audit log. - Jangan menetapkan solusi teknis; SRS menyatakan APA, bukan BAGAIMANA.   TASKS 1. Untuk setiap aturan GAME-### pada bab terlampir, turunkan satu atau lebih    functional requirement dengan ID FR-###. 2. Tulis acceptance criteria untuk setiap FR dalam format:    GIVEN <kondisi awal> WHEN <aksi> THEN <hasil yang dapat diverifikasi>. 3. Tulis non-functional requirement NFR-### yang relevan, masing-masing dengan angka    atau ambang yang terukur. 4. Tulis security requirement SEC-### berdasarkan anti-exploit rules pada GDD. 5. Tulis business rules lintas fitur yang muncul dari modul ini. 6. Buat tabel traceability sumber → FR-### → catatan. Sumber adalah GAME-###, atau    keputusan OQ-005/OQ-007 atau CR yang disetujui untuk requirement web admin. 7. Daftarkan aturan GDD yang TIDAK dapat diturunkan menjadi requirement dan jelaskan    informasi apa yang kurang. 8. Bila modul ini adalah web admin, turunkan FR, SEC, dan use case dari keputusan    OQ-005/OQ-007 atau dari CR yang disetujui, bukan dari GDD.   OUTPUT FORMAT Markdown. Satu requirement per blok, dengan ID, deskripsi, acceptance criteria, prioritas (Must/Should/Could), dan rujukan sumber: GAME-###, atau untuk web admin keputusan OQ-005/OQ-007 atau CR yang disetujui.   VALIDATION REQUIREMENTS - Setiap FR harus dapat diuji secara otomatis. - Setiap NFR harus memiliki angka. - Tidak boleh ada FR tanpa rujukan ke aturan GDD, kecuali requirement web admin yang   merujuk keputusan OQ-005/OQ-007 atau CR yang disetujui.   PROHIBITION Jangan menciptakan aturan permainan baru. Bila sebuah requirement membutuhkan aturan yang belum ada di GDD, tulis "OPEN QUESTION" dan hentikan penurunan untuk butir itu. |
### K. Validation Checklist
☐  Setiap aturan GAME-### yang masuk lingkup MVP sudah memiliki minimal satu FR.
☐  Setiap fitur web admin dalam cakupan OQ-007, atau yang ditambahkan melalui CR yang disetujui, sudah memiliki minimal satu FR.
☐  Setiap FR memiliki acceptance criteria yang dapat diotomasi.
☐  Setiap FR merujuk kembali ke sumbernya: aturan GDD asal (GAME-###) atau, untuk requirement web admin, keputusan OQ-005/OQ-007 atau CR yang disetujui.
☐  Setiap NFR memiliki angka atau ambang, bukan kata sifat.
☐  Security requirement mencakup autentikasi, otorisasi, audit, integritas transaksi, dan pembatasan laju.
☐  Business rules lintas fitur tertulis terpisah, tidak tersebar di dalam FR.
☐  Tidak ada requirement yang saling bertentangan; hasil pemeriksaan terdokumentasi.
☐  Traceability matrix terisi dan tidak ada aturan MVP maupun fitur web admin OQ-007 yang berstatus belum terkonversi.
### L. Deliverables
| Deliverable | Document ID | Status Minimal untuk Lolos Gate |
| Software Requirements Specification | OS-SRS-001 | Approved 1.0 (baseline) |
| Requirement Traceability Matrix | OS-RTM-001 | Approved 1.0 |
| Use Case & User Story Catalogue | OS-SRS-002 | Approved 1.0 |
| System Constraints Register | bagian dari OS-SRS-001 | Approved |
### M. Source of Truth Impact
Dibuat: SRS menjadi authoritative untuk pertanyaan “apa yang harus dibangun”. Requirement Traceability Matrix menjadi authoritative untuk pertanyaan “apa yang terdampak bila ini berubah”.
Diperbarui: GDD diperbarui bila proses penurunan requirement mengungkap aturan yang tidak lengkap. Perubahan ini melalui Change Request, bukan langsung.
Authoritative source: SRS berada di bawah GDD. Bila keduanya bertentangan, GDD menang dan SRS diperbaiki.
### N. Risks / Anti-Patterns
| Anti-Pattern | Mengapa Berbahaya | Cara Menghindari |
| SRS menjadi salinan GDD | Tidak menambah nilai dan aturan tepi teknis tetap hilang. | Wajibkan setiap FR menjawab perilaku sistem, bukan mengulang narasi aturan. |
| Requirement mengandung solusi teknis | Mengunci arsitektur sebelum Phase 5 dan menutup opsi yang lebih baik. | Larang penyebutan nama tabel, pustaka, atau struktur data di dalam SRS. |
| NFR berupa kata sifat | “Harus cepat” tidak dapat diuji dan tidak dapat dilanggar. | Wajibkan angka pada setiap NFR. |
| Acceptance criteria ditunda | Test akan ditulis dari tafsir, bukan dari kesepakatan. | Tulis acceptance criteria bersamaan dengan FR, bukan sesudahnya. |
| Traceability dikerjakan belakangan | Semakin lama ditunda, semakin mahal dan semakin tidak akurat. | Isi matriks pada saat requirement dibuat. |
### O. Exit Criteria
☐  SRS berstatus Approved 1.0 dan dinyatakan sebagai baseline.
☐  Seluruh FR memiliki ID unik, acceptance criteria, dan rujukan GAME-### (untuk requirement web admin: rujukan keputusan OQ-005/OQ-007 atau CR yang disetujui).
☐  Seluruh NFR memiliki ambang terukur.
☐  Security requirement lengkap dan konsisten dengan Anti-Exploit Rules.
☐  Requirement Traceability Matrix lengkap untuk lingkup MVP.
☐  System Constraints tertulis, termasuk batas platform Discord.
☐  Tidak ada requirement yang bertentangan.
☐  Seluruh Open Question blocking yang jatuh tempo pada gate ini sudah ditutup.
### P. Exit Gate
Gate 2 — Requirements Baseline.
| Status | Syarat |
| GO | SRS baseline 1.0 dengan traceability lengkap dan seluruh NFR terukur. |
| GO WITH CONDITIONS | Requirement untuk sistem non-MVP masih berstatus draft, asalkan ditandai jelas dan tidak menjadi dependensi sistem MVP. |
| NO-GO | Ada FR tanpa acceptance criteria, ada NFR tanpa angka, atau ada aturan MVP yang belum punya requirement. |
### Q. Next Phase Handoff
SRS 1.0 diteruskan ke Phase 4 sebagai bahan mentah pemilihan scope MVP.
NFR diteruskan ke Phase 5 sebagai batasan arsitektur — target latensi dan ketersediaan menentukan bentuk sistem.
Security requirement diteruskan ke Phase 9 untuk diperdalam menjadi threat model.
Acceptance criteria diteruskan ke Phase 15 sebagai dasar penulisan test case.
Business rules diteruskan ke Phase 6 sebagai kandidat constraint tingkat basis data.
| Batas Fase 3 Boleh dilakukan setelah fase ini selesai: Menyeleksi scope MVP (Phase 4). Tidak boleh dilakukan sebelum fase ini selesai: Merancang arsitektur rinci, menulis test case otomatis, atau berkomitmen pada scope. |
## PHASE 4 — MVP DEFINITION & SCOPE BASELINE
Memutuskan apa yang dibangun sekarang, dan mengikat keputusan itu agar tidak diam-diam berubah.
### A. Objective
Membagi seluruh requirement menjadi tiga kelompok — MVP, Post-MVP, dan Future — lalu membekukan kelompok MVP sebagai baseline. Fase ini juga menetapkan Definition of Done dan mekanisme pencegahan feature creep yang akan dipakai sepanjang proyek.
### B. Mengapa Fase Ini Ada
Pada proyek satu orang, feature creep tidak datang sebagai permintaan dari luar. Ia datang sebagai ide sendiri yang terasa menarik pada pukul sebelas malam. Satu-satunya pertahanan yang bekerja adalah baseline tertulis yang harus dilanggar secara sadar, bukan secara refleks.
Tanpa scope freeze, tanggal selesai tidak pernah mendekat karena definisi selesai terus bergerak.
Tanpa Definition of Done, fitur dianggap selesai saat berjalan sekali di lingkungan lokal.
Tanpa pemisahan MVP dan Post-MVP, arsitektur akan dirancang untuk fitur yang mungkin tidak pernah dibangun.
Tanpa daftar out of scope yang eksplisit, ide yang sudah ditolak akan kembali berulang kali.
### C. Entry Criteria
☐  Gate 2 berstatus GO; SRS baseline 1.0 tersedia.
☐  Requirement Traceability Matrix lengkap.
☐  Game Pillars tersedia sebagai kriteria seleksi.
☐  Constraint waktu dari Project Charter tersedia.
### D. Inputs
SRS 1.0 lengkap dengan prioritas Must/Should/Could.
Game Pillars dan Core Loop Document.
Project Charter — bagian success criteria dan constraint waktu.
Job Ecosystem Map, untuk memastikan MVP tetap memuat sirkulasi minimal.
Keputusan Product Owner yang sudah tercatat: OQ-005 dan OQ-007 (web admin masuk MVP beserta cakupan fiturnya) serta OQ-006 (gambling Post-MVP).
### E. Activities
Tetapkan kriteria seleksi MVP sebelum melihat daftar fitur, agar seleksi tidak didorong oleh ketertarikan sesaat. Kriteria yang disarankan: fitur harus mendukung minimal satu game pillar, dan harus merupakan bagian dari loop tertutup terkecil.
Tentukan loop tertutup terkecil Onee-sama: rangkaian minimum yang sudah membentuk permainan yang utuh. Untuk Onee-sama, kandidatnya adalah player → currency → inventory → dua profesi yang saling melengkapi → crafting → marketplace sederhana.
Klasifikasikan setiap FR ke dalam MVP, Post-MVP, atau Future, dengan alasan singkat untuk setiap penempatan.
Buat dependency analysis: pastikan tidak ada fitur MVP yang bergantung pada fitur Post-MVP. Bila ditemukan, salah satunya harus dipindahkan.
Tulis Out of Scope secara eksplisit, termasuk ide yang menarik tetapi ditolak, beserta alasannya. Daftar ini mencegah ide yang sama kembali dibahas dari nol.
Tetapkan Technical Scope MVP: komponen apa yang dibangun (bot, game-core, basis data) dan apa yang ditunda (sharding, API publik). Web admin termasuk Technical Scope MVP berdasarkan keputusan OQ-005; cakupan fiturnya mengikuti OQ-007.
Masukkan keputusan OQ-005, OQ-006, dan OQ-007 ke MVP Scope Baseline apa adanya. Keputusan tersebut hanya berubah melalui Change Request.
Tetapkan MVP Success Criteria yang dapat diamati, misalnya jumlah pemain aktif, jumlah transaksi crafting, atau tidak adanya inkonsistensi saldo selama periode tertentu.
Tulis Definition of Done pada tingkat fitur dan pada tingkat rilis.
Tetapkan mekanisme pencegahan feature creep: setiap ide baru masuk ke Idea Backlog, tidak langsung ke rencana kerja; perubahan scope wajib melalui Change Request dengan analisis dampak.
Bekukan scope dan catat tanggal pembekuan. Setelah tanggal ini, penambahan fitur MVP adalah Change Request Major.
### F. Decision Points
| Keputusan | Pilihan yang Perlu Ditimbang | Dampak Jika Salah |
| Jumlah profesi di MVP | Dua profesi yang saling melengkapi vs kelima profesi sekaligus. | Dua profesi sudah cukup membuktikan sirkulasi; lima profesi melipatgandakan pekerjaan desain item dan balancing sebelum konsepnya terbukti. |
| Marketplace di MVP | Perdagangan langsung antar-pemain vs listing penuh. | Marketplace penuh menuntut escrow, pembatalan, dan pencegahan pencucian nilai — pekerjaan besar yang mungkin belum perlu. |
| Web admin di MVP | Masuk MVP vs ditunda ke Post-MVP. | Menunda web admin memangkas banyak pekerjaan, tetapi menuntut alternatif untuk moderasi dan koreksi data. Diputuskan: OQ-005 — web admin masuk MVP, cakupan fitur di OQ-007. |
| Gambling di MVP | Masuk sebagai sink awal vs ditunda. | Gambling mudah dibangun tetapi sulit diseimbangkan; memasukkannya lebih awal mempercepat kebutuhan simulasi ekonomi. Diputuskan: OQ-006 — gambling Post-MVP. |
| Housing dan marriage di MVP | Masuk vs ditunda. | Keduanya adalah pembeda produk, tetapi bergantung pada Jewelcraft dan Builder yang mungkin belum ada di MVP. |
| Usulan scope MVP untuk Onee-sama (status per v2.3) Berdasarkan struktur proyek dan kenyataan bahwa pengembangan dilakukan satu orang, usulan MVP yang paling masuk akal adalah: identitas pemain, dompet dan ledger, inventory, dua profesi yang saling mengunci (Miner sebagai penghasil bahan dan Blacksmith sebagai pengolah), crafting dengan resep terbatas, cooldown, perdagangan langsung antar-pemain, serta audit log. Susunan ini sudah membuktikan hipotesis produk yang paling penting — bahwa interdependensi profesi membuat pemain berinteraksi — tanpa menuntut seluruh sistem selesai lebih dulu. Status: kotak ini adalah usulan, bukan keputusan. Keputusan Product Owner yang sudah tercatat: gambling ditempatkan di Post-MVP (OQ-006, diputuskan 2026-09-24) dan web admin masuk MVP dengan cakupan fitur sesuai OQ-007 (OQ-005, diputuskan 2026-09-24). Penempatan marriage, housing, quest, achievement, dan event tetap usulan Post-MVP dan diputuskan pada Gate 3 melalui MVP Scope Baseline. |
### G. AI Role
Menganalisis dependensi antar-requirement dan menemukan fitur MVP yang diam-diam bergantung pada fitur Post-MVP.
Mengusulkan beberapa opsi komposisi MVP beserta perkiraan kompleksitas relatifnya.
Menguji apakah komposisi MVP yang dipilih masih membentuk loop tertutup.
Membantu merumuskan Definition of Done yang tidak berlubang.
### H. Human Role
Memutuskan komposisi akhir MVP. Ini keputusan prioritas dan selera, bukan hasil perhitungan.
Memutuskan apa yang masuk Out of Scope dan menerima konsekuensinya.
Menetapkan tanggal scope freeze dan menghormatinya.
Menyatakan Gate 3 sebagai GO.
### I. Mode & Reasoning Level yang Disarankan
| Aktivitas | Mode | Reasoning Level | Alasan |
| Analisis dependensi antar-requirement | Chat — deep reasoning | High | Kesalahan di sini baru terasa saat implementasi dan mahal diperbaiki. |
| Penyusunan opsi komposisi MVP | Chat — deep reasoning | Medium–High | Memerlukan pertimbangan trade-off yang seimbang. |
| Klasifikasi requirement | Mode dokumen panjang | Light–Medium | Pekerjaan bervolume dengan aturan yang sudah jelas. |
| Penulisan Definition of Done | Chat — deep reasoning | Medium | Kelengkapan lebih penting daripada panjang. |
### J. AI Prompt
| PERAN Kamu adalah product manager teknis yang bertugas memangkas scope tanpa merusak hipotesis produk. Kamu tidak menulis kode pada sesi ini.   OBJECTIVE Menentukan MVP Scope Baseline untuk Onee-sama dari SRS, memisahkan MVP, Post-MVP, dan Future, serta memastikan MVP tetap membentuk loop permainan yang tertutup.   INPUT DOCUMENTS [ATTACH SRS] [ATTACH REQUIREMENT TRACEABILITY MATRIX] [ATTACH CORE LOOP DOCUMENT DAN GAME PILLARS] [ATTACH PROJECT CHARTER — CONSTRAINT WAKTU] [ATTACH KEPUTUSAN OQ-005, OQ-006, DAN OQ-007]   CONSTRAINTS - Pengembang: satu orang dengan bantuan AI, waktu terbatas. - Kriteria seleksi: fitur harus mendukung minimal satu game pillar DAN menjadi bagian   dari loop tertutup terkecil. - MVP tidak boleh bergantung pada fitur Post-MVP. - Target: MVP dapat dimainkan oleh komunitas kecil secara nyata. - Keputusan OQ-005/OQ-007 (web admin MVP) dan OQ-006 (gambling Post-MVP) adalah   batasan, bukan pilihan; perubahan hanya melalui Change Request.   TASKS 1. Identifikasi loop tertutup terkecil yang sudah membentuk permainan utuh. 2. Klasifikasikan setiap FR menjadi MVP / Post-MVP / Future dengan alasan singkat. 3. Lakukan dependency analysis dan tandai setiap fitur MVP yang bergantung pada    fitur non-MVP. 4. Usulkan 2 alternatif komposisi MVP: paling minimal dan paling seimbang.    Jelaskan konsekuensi masing-masing. 5. Susun daftar Out of Scope beserta alasan penolakannya. 6. Susun Definition of Done tingkat fitur dan tingkat rilis. 7. Usulkan MVP Success Criteria yang dapat diamati secara objektif.   OUTPUT FORMAT Markdown. Gunakan tabel klasifikasi dengan kolom: ID, requirement, klasifikasi, alasan, dependensi.   VALIDATION REQUIREMENTS - Buktikan bahwa komposisi MVP yang diusulkan masih membentuk loop tertutup. - Pastikan tidak ada dependensi MVP ke non-MVP yang tersisa.   PROHIBITION Jangan menambahkan fitur yang tidak ada dalam SRS. Jangan memindahkan fitur ke MVP hanya karena mudah dibangun. Informasi yang tidak tersedia pada dokumen terlampir ditulis sebagai OPEN QUESTION, bukan diasumsikan atau diisi dengan tebakan. |
### K. Validation Checklist
☐  Setiap FR dalam SRS memiliki klasifikasi MVP, Post-MVP, atau Future.
☐  Tidak ada fitur MVP yang bergantung pada fitur non-MVP.
☐  Komposisi MVP terbukti membentuk loop tertutup yang dapat dimainkan.
☐  Daftar Out of Scope tertulis dengan alasan untuk setiap butir.
☐  Technical Scope MVP menyebutkan komponen yang dibangun dan yang ditunda.
☐  Keputusan OQ-005, OQ-006, dan OQ-007 tercermin apa adanya di MVP Scope Baseline.
☐  MVP Success Criteria dapat diamati dan diukur.
☐  Definition of Done tersedia untuk tingkat fitur dan tingkat rilis.
☐  Tanggal scope freeze tercatat.
### L. Deliverables
| Deliverable | Document ID | Status Minimal untuk Lolos Gate |
| MVP Scope Baseline | OS-MVP-001 | Approved 1.0 (frozen) |
| Out of Scope Register | OS-MVP-002 | Approved 1.0 |
| Definition of Done (fitur & rilis) | OS-DOD-001 | Approved 1.0 |
| Idea Backlog (dibuka) | OS-IDEA-001 | Aktif |
### M. Source of Truth Impact
Dibuat: MVP Scope Baseline menjadi authoritative untuk pertanyaan “apakah ini dikerjakan sekarang”.
Diperbarui: SRS diberi penanda klasifikasi; Requirement Traceability Matrix bertambah kolom scope.
Authoritative source: Product Owner. Perubahan scope MVP setelah pembekuan selalu berstatus Change Request Major dan menuntut peninjauan jadwal.
### N. Risks / Anti-Patterns
| Anti-Pattern | Mengapa Berbahaya | Cara Menghindari |
| MVP berisi semua fitur favorit | Yang dihasilkan bukan MVP, melainkan versi 1.0 yang tidak pernah selesai. | Terapkan kriteria seleksi sebelum melihat daftar fitur. |
| MVP dipangkas sampai tidak membuktikan apa pun | Bot ekonomi tanpa interdependensi tidak menguji hipotesis produk. | Wajibkan MVP memuat minimal dua profesi yang saling mengunci. |
| Scope freeze tanpa tanggal | Pembekuan yang tidak bertanggal adalah pembekuan yang tidak pernah terjadi. | Catat tanggal dan perlakukan penambahan sebagai Change Request. |
| Ide baru langsung masuk rencana kerja | Rencana kerja berubah setiap minggu dan tidak pernah tuntas. | Semua ide masuk Idea Backlog lebih dulu, ditinjau berkala. |
| Definition of Done tanpa syarat dokumentasi | Dokumentasi tertinggal dan playbook kehilangan akurasi. | Masukkan pembaruan dokumen sebagai syarat DoD. |
### O. Exit Criteria
☐  MVP Scope Baseline berstatus Approved 1.0 dan dibekukan dengan tanggal.
☐  Seluruh requirement terklasifikasi.
☐  Dependency analysis selesai tanpa sisa dependensi MVP ke non-MVP.
☐  Out of Scope Register tertulis.
☐  Definition of Done disetujui untuk tingkat fitur dan rilis.
☐  MVP Success Criteria tertulis dan dapat diamati.
☐  Idea Backlog dibuka dan mekanisme pencegahan feature creep disepakati.
### P. Exit Gate
Gate 3 — MVP Scope Freeze.
| Status | Syarat |
| GO | MVP Scope Baseline dibekukan, dependency analysis bersih, Definition of Done disetujui. |
| GO WITH CONDITIONS | Satu fitur MVP masih berstatus kandidat dengan keputusan dijadwalkan sebelum Phase 13 dimulai. Arsitektur wajib menyediakan ruang untuk kedua kemungkinan. |
| NO-GO | Masih ada dependensi MVP ke non-MVP, scope belum dibekukan, atau Definition of Done belum ada. |
### Q. Next Phase Handoff
MVP Scope Baseline diteruskan ke Phase 5 sebagai batas ruang lingkup arsitektur — arsitektur dirancang untuk MVP, dengan jalur perluasan yang disadari.
Definition of Done diteruskan ke Phase 13, 14, dan 16 sebagai syarat penyelesaian pekerjaan.
MVP Success Criteria diteruskan ke Phase 15 dan 18 sebagai dasar evaluasi.
Out of Scope Register diteruskan ke seluruh fase sebagai pertahanan terhadap feature creep.
| Batas Fase 4 Boleh dilakukan setelah fase ini selesai: Merancang arsitektur untuk scope yang sudah dibekukan (Phase 5). Tidak boleh dilakukan sebelum fase ini selesai: Menambah fitur ke rencana kerja di luar Idea Backlog, atau merancang komponen untuk fitur Post-MVP. |
## PHASE 5 — SYSTEM ARCHITECTURE
Menetapkan batas antar-komponen sebelum fitur pertama menciptakan batasnya sendiri secara kebetulan.
### A. Objective
Menghasilkan Architecture Document yang mendefinisikan komponen Onee-sama, tanggung jawab masing-masing, dan cara mereka berkomunikasi — dengan pemisahan tegas antara lapisan presentasi Discord dan logika permainan. Fase ini juga menghasilkan ADR pertama, termasuk ADR retroaktif untuk keputusan yang sudah diambil sebelum playbook ini ada.
### B. Mengapa Fase Ini Ada
Arsitektur yang tidak dirancang tetap terbentuk — hanya saja bentuknya adalah akibat dari urutan fitur yang kebetulan dikerjakan lebih dulu.
Bila logika permainan ditulis di dalam command handler discord.js, aturan permainan tidak dapat diuji tanpa Discord, tidak dapat dipakai ulang oleh web admin, dan tidak dapat dipindahkan saat sharding diperlukan.
Tanpa batas modul, setiap fitur baru akan menyentuh semua bagian sistem dan setiap perubahan menjadi berisiko.
Tanpa ADR, alasan sebuah keputusan hilang dalam hitungan minggu, dan keputusan yang sama diperdebatkan ulang.
Tanpa arsitektur tertulis, AI akan menebak struktur yang berbeda pada setiap sesi, sehingga kode kehilangan konsistensi.
### C. Entry Criteria
☐  Gate 3 berstatus GO; MVP Scope Baseline dibekukan.
☐  SRS 1.0 tersedia, khususnya bagian NFR dan System Constraints.
☐  Constraint infrastruktur dari Project Charter tersedia (satu instance EC2 ARM, tanpa managed database).
### D. Inputs
MVP Scope Baseline dan Technical Scope.
SRS — NFR performa, ketersediaan, skalabilitas, observability, dan System Constraints.
Constraint biaya dan infrastruktur dari Project Charter.
Keputusan teknis yang sudah diambil sebelumnya: monorepo npm workspaces, discord.js v14, PostgreSQL, Redis, Drizzle ORM, Next.js, Docker Compose lokal, EC2 ARM tunggal.
### E. Activities
Buat Context Diagram: Onee-sama dan seluruh aktor serta sistem eksternal di sekitarnya (pemain, Discord API, administrator, layanan AWS).
Identifikasi komponen utama dan tanggung jawab masing-masing: Discord bot process, game-core, platform services, web admin, basis data, cache dan antrian, scheduler, worker, observability.
Tetapkan aturan ketergantungan antar-lapisan secara tegas: presentasi boleh memanggil domain; domain tidak boleh mengetahui keberadaan Discord. Aturan ini nantinya ditegakkan oleh lint rule di Phase 11.
Rancang command adapter: lapisan tipis yang menerjemahkan interaksi Discord menjadi pemanggilan service domain, menangani deferReply, dan memformat hasil menjadi embed.
Tentukan model komunikasi antar-proses: bot dan web admin berjalan terpisah; tetapkan apakah komunikasinya melalui basis data bersama, antrian Redis, API internal, atau kombinasi — dan tetapkan siapa pemilik tulis untuk tiap data.
Tentukan peran Redis secara eksplisit: antrian BullMQ, cache baca, dan distributed lock. Tuliskan batas pemakaian: Redis tidak boleh menjadi sumber kebenaran untuk saldo atau kepemilikan item.
Rancang scheduler dan worker: pekerjaan terjadwal seperti kedaluwarsa buff, reward harian, dan pemeliharaan; termasuk perilaku saat proses restart di tengah pekerjaan.
Evaluasi tiga opsi arsitektur — modular monolith, microservices, dan hybrid — terhadap constraint nyata proyek, lalu pilih satu dan tuliskan alasannya sebagai ADR.
Rancang strategi skalabilitas bertahap: jalur dari satu proses ke ShardingManager, dan titik mana dalam desain yang harus sudah siap agar transisi itu tidak menjadi penulisan ulang.
Tetapkan strategi konfigurasi dan secrets: satu berkas .env di akar repositori pada tahap pengembangan, dan mekanisme apa yang menggantikannya di produksi.
Tetapkan strategi observability: format log terstruktur, korelasi antar-permintaan, metrik apa yang dikumpulkan, dan health check.
Tulis ADR untuk setiap keputusan penting, termasuk ADR retroaktif untuk keputusan yang sudah diambil sebelum playbook ini ditulis.
Gambarkan diagram arsitektur dan pastikan setiap komponen pada diagram memiliki penjelasan tanggung jawab di dokumen.
### F. Decision Points
| Keputusan | Pilihan yang Perlu Ditimbang | Rekomendasi & Alasan |
| Gaya arsitektur | Modular monolith, microservices, hybrid. | Modular monolith. Satu instance EC2, satu pengembang, dan kebutuhan transaksi atomik lintas modul membuat microservices menambah biaya operasional tanpa manfaat nyata pada tahap ini. |
| Batas game-core | Satu paket besar vs beberapa paket domain. | Satu paket game-core dengan modul internal yang jelas. Pemecahan menjadi paket terpisah ditunda sampai ada alasan nyata. |
| Komunikasi bot ↔ web admin | Basis data bersama, antrian, atau API internal. | Basis data bersama untuk pembacaan, antrian untuk perintah yang memicu aksi di bot. Hindari dua penulis untuk data yang sama. |
| Sumber waktu | Waktu proses Node vs waktu PostgreSQL. | Waktu basis data untuk semua cooldown dan kedaluwarsa, agar tetap konsisten ketika nanti ada lebih dari satu proses. |
| Tempat logika permainan | Di command handler vs di game-core. | Seluruhnya di game-core. Command handler hanya melakukan parsing, otorisasi, pemanggilan, dan format keluaran. |
| Penempatan distributed lock | Redis vs row lock PostgreSQL. | Row lock PostgreSQL untuk transaksi ekonomi karena berada dalam batas transaksi yang sama; Redis lock hanya untuk koordinasi non-transaksional. |
### G. AI Role
Menyusun perbandingan terstruktur antara opsi arsitektur terhadap constraint nyata proyek.
Menemukan kebocoran lapisan pada desain yang diusulkan — tempat di mana Discord merembes ke domain.
Mengusulkan struktur modul di dalam game-core berdasarkan entitas dan use case di SRS.
Menyusun draft ADR dari keputusan yang sudah diambil, termasuk konsekuensi yang mungkin belum terpikir.
Mengidentifikasi titik dalam desain yang akan menjadi penghalang saat sharding diperlukan.
### H. Human Role
Memilih gaya arsitektur dan menerima konsekuensinya.
Menyetujui aturan ketergantungan antar-lapisan dan berkomitmen menegakkannya, termasuk ketika melanggarnya terasa lebih cepat.
Memutuskan batas pemakaian Redis dan menegaskan bahwa PostgreSQL adalah sumber kebenaran tunggal.
Menyetujui setiap ADR dan memberi status Accepted dengan tanggal.
### I. Mode & Reasoning Level yang Disarankan
| Aktivitas | Mode | Reasoning Level | Alasan |
| Perbandingan opsi arsitektur | Chat — deep reasoning | Extra High | Keputusan paling mahal untuk dibatalkan di seluruh proyek. |
| Desain batas modul game-core | Chat — deep reasoning | High | Memerlukan pemahaman menyeluruh terhadap seluruh use case. |
| Deteksi kebocoran lapisan | Chat — deep reasoning | High | Kebocoran bersifat halus dan tidak terlihat pada diagram. |
| Penulisan ADR | Mode dokumen panjang | Medium | Struktur sudah baku; yang penting kelengkapan konsekuensi. |
| Penyusunan Architecture Document | Mode dokumen panjang | Medium | Pekerjaan strukturisasi dari keputusan yang sudah diambil. |
Lingkungan coding agent belum digunakan. Scaffold repositori baru dikerjakan di Phase 11.
### J. AI Prompt
| PERAN Kamu adalah software architect untuk sistem transaksional berskala kecil hingga menengah. Kamu tidak menulis kode implementasi pada sesi ini; contoh struktur direktori diperbolehkan.   OBJECTIVE Menyusun Architecture Document untuk Onee-sama dan ADR untuk setiap keputusan penting.   INPUT DOCUMENTS [ATTACH MVP SCOPE BASELINE] [ATTACH SRS — BAGIAN NFR DAN SYSTEM CONSTRAINTS] [ATTACH PROJECT CHARTER — CONSTRAINT INFRASTRUKTUR] [ATTACH DAFTAR KEPUTUSAN TEKNIS YANG SUDAH DIAMBIL]   CONSTRAINTS - Node.js, discord.js v14, PostgreSQL, Redis, Drizzle ORM, Next.js. - Monorepo npm workspaces: apps/bot, apps/web, packages/db. - Produksi: satu instance AWS EC2 ARM/Graviton, tanpa managed database. - Pengembang tunggal; biaya operasional harus rendah. - Logika permainan WAJIB terpisah dari lapisan Discord. - PostgreSQL adalah satu-satunya sumber kebenaran untuk saldo dan kepemilikan item.   TASKS 1. Buat context diagram dan component diagram dalam bentuk teks terstruktur atau    Mermaid. 2. Definisikan setiap komponen: tanggung jawab, yang boleh dipanggil, yang tidak    boleh dipanggil. 3. Bandingkan modular monolith, microservices, dan hybrid terhadap constraint di atas.    Berikan rekomendasi dan alasan yang tegas. 4. Rancang batas modul di dalam game-core berdasarkan use case pada SRS. 5. Definisikan aturan ketergantungan antar-lapisan dan usulkan cara menegakkannya    secara otomatis. 6. Tetapkan peran Redis secara eksplisit, termasuk batas yang tidak boleh dilewati. 7. Rancang jalur evolusi menuju sharding dan sebutkan keputusan hari ini yang akan    mempersulitnya. 8. Tulis ADR untuk minimal 6 keputusan, format: Title, Status, Context, Options    Considered, Decision, Reasoning, Consequences, Risks, Revisit Condition.   OUTPUT FORMAT Markdown. ADR dipisahkan sebagai blok tersendiri dengan penomoran ADR-###.   VALIDATION REQUIREMENTS - Setiap komponen harus dapat dipetakan ke minimal satu requirement di SRS. - Tunjukkan bahwa tidak ada jalur di mana domain bergantung pada discord.js. - Setiap ADR harus menyebutkan konsekuensi negatif, bukan hanya manfaat.   PROHIBITION Jangan merekomendasikan teknologi di luar stack yang sudah ditetapkan kecuali disertai alasan kuat dan diajukan sebagai Change Request terpisah. Informasi yang tidak tersedia pada dokumen terlampir ditulis sebagai OPEN QUESTION, bukan diasumsikan atau diisi dengan tebakan. |
### K. Validation Checklist
☐  Setiap komponen pada diagram memiliki deskripsi tanggung jawab tertulis.
☐  Setiap komponen dapat dipetakan ke minimal satu requirement di SRS.
☐  Aturan ketergantungan antar-lapisan tertulis dan memiliki rencana penegakan otomatis.
☐  Tidak ada jalur di mana game-core mengimpor discord.js atau tipe data Discord.
☐  Peran dan batas Redis tertulis secara eksplisit.
☐  Keputusan sumber waktu (basis data) tertulis dan konsisten dengan desain cooldown.
☐  Minimal enam ADR ditulis, masing-masing menyebutkan konsekuensi negatif dan revisit condition.
☐  Jalur evolusi menuju sharding terdokumentasi.
### L. Deliverables
| Deliverable | Document ID | Status Minimal untuk Lolos Gate |
| Architecture Document | OS-ARC-001 | Approved 1.0 |
| Architecture Diagram (context & component) | OS-ARC-002 | Approved 1.0 |
| ADR-001 hingga ADR-00n | OS-ADR-### | Accepted |
| Layer Dependency Rules | bagian dari OS-ARC-001 | Approved |
Gambar 4 — Arsitektur referensi Onee-sama: modular monolith dengan pemisahan tegas antara lapisan presentasi dan domain.
### M. Source of Truth Impact
Dibuat: Architecture Document menjadi authoritative untuk pertanyaan “komponen ini boleh memanggil apa”. ADR menjadi authoritative untuk pertanyaan “mengapa keputusan ini diambil”.
Diperbarui: Risk Register bertambah risiko arsitektur; Open Questions Register bertambah pertanyaan integrasi.
Authoritative source: Architect. ADR yang sudah berstatus Accepted tidak pernah diedit; ia digantikan oleh ADR baru yang menyatakan superseded.
### N. Risks / Anti-Patterns
| Anti-Pattern | Mengapa Berbahaya | Cara Menghindari |
| Logika permainan di command handler | Aturan tidak dapat diuji tanpa Discord dan tidak dapat dipakai ulang web admin. | Tegakkan aturan lapisan dengan lint rule, bukan dengan niat baik. |
| Redis dijadikan sumber kebenaran | Redis dapat kehilangan data; saldo pemain tidak boleh bergantung padanya. | Tulis batas pemakaian Redis di Architecture Document. |
| Over-engineering ke microservices | Biaya operasional dan kompleksitas naik tanpa manfaat pada skala ini. | Putuskan berdasarkan constraint nyata, bukan berdasarkan praktik perusahaan besar. |
| Arsitektur dirancang untuk seluruh fitur masa depan | Abstraksi untuk fitur yang belum ada hampir selalu salah bentuk. | Rancang untuk MVP, catat jalur perluasan, jangan membangunnya sekarang. |
| ADR ditulis setelah implementasi | ADR berubah menjadi pembenaran, bukan keputusan. | Tulis ADR sebelum implementasi; untuk keputusan lama, tandai jelas sebagai retroaktif. |
### O. Exit Criteria
☐  Architecture Document berstatus Approved 1.0.
☐  Diagram context dan component tersedia dan konsisten dengan dokumen.
☐  Gaya arsitektur dipilih dan dituangkan dalam ADR.
☐  Aturan ketergantungan antar-lapisan tertulis beserta rencana penegakannya.
☐  Peran dan batas Redis tertulis.
☐  Minimal enam ADR berstatus Accepted.
☐  ADR retroaktif tersedia untuk seluruh keputusan teknis yang sudah diambil sebelumnya.
☐  Jalur evolusi skalabilitas terdokumentasi.
### P. Exit Gate
Gate 4 — Architecture Approved.
| Status | Syarat |
| GO | Architecture Document 1.0, diagram konsisten, ADR lengkap untuk seluruh keputusan besar. |
| GO WITH CONDITIONS | Satu keputusan integrasi (misalnya mekanisme perintah dari web admin ke bot) masih terbuka, tercatat sebagai Open Question, dan tidak menghalangi Phase 6 hingga 9. |
| NO-GO | Logika permainan belum terpisah dari lapisan Discord, atau gaya arsitektur belum diputuskan, atau tidak ada ADR. |
### Q. Next Phase Handoff
Architecture Document diteruskan ke Phase 6 sebagai batasan desain data, dan ke Phase 8 sebagai kerangka kontrak antar-komponen.
Aturan lapisan diteruskan ke Phase 11 untuk diterjemahkan menjadi struktur direktori dan lint rule.
Peran Redis dan strategi scheduler diteruskan ke Phase 13 sebagai bagian fondasi yang dibangun lebih dulu.
Strategi observability diteruskan ke Phase 17.
ADR diteruskan ke seluruh fase sebagai rujukan ketika sebuah keputusan dipertanyakan ulang.
| Batas Fase 5 Boleh dilakukan setelah fase ini selesai: Menjalankan Phase 6 sampai 10 secara paralel. Tidak boleh dilakukan sebelum fase ini selesai: Membuat paket baru, merombak struktur repositori, atau menambah teknologi di luar ADR. |
## PHASE 6 — DOMAIN MODEL & DATABASE DESIGN
Merancang data yang akan menjadi mahal untuk diubah begitu pemain memiliki saldo dan item.
### A. Objective
Menghasilkan domain model, ERD, dan Database Specification lengkap untuk Onee-sama, termasuk strategi transaksi, penguncian, indeks, audit, dan migrasi. Fase ini juga memvalidasi skema Drizzle yang sudah ada terhadap GDD final, SRS, dan MVP Scope Baseline melalui Schema Gap Analysis (§E.15).
### B. Mengapa Fase Ini Ada
Basis data adalah keputusan paling mahal untuk dibatalkan dalam proyek ini. Selama belum ada pemain, mengubah skema adalah pekerjaan lima menit. Setelah ada pemain dengan saldo dan item, setiap perubahan adalah migrasi dengan risiko kehilangan data.
Tanpa batas transaksi yang dirancang, mutasi saldo dan inventory dapat terpisah dan menghasilkan item yang muncul tanpa biaya.
Tanpa penanganan concurrency, dua klik pada tombol yang sama akan menghasilkan dua reward — eksploit paling umum pada bot ekonomi Discord.
Tanpa ledger, tidak mungkin menjawab pertanyaan “dari mana saldo ini berasal” ketika terjadi sengketa atau eksploit.
Tanpa strategi indeks, kueri leaderboard dan marketplace akan melambat tepat ketika komunitas mulai ramai.
### C. Entry Criteria
☐  Gate 4 berstatus GO; Architecture Document 1.0 tersedia.
☐  GDD 1.0 tersedia, khususnya item taxonomy, recipe model, dan progression model.
☐  SRS 1.0 tersedia, khususnya business rules dan audit requirements.
☐  Keputusan scope ekonomi (global atau per-guild) dari Phase 0 tersedia.
### D. Inputs
Architecture Document dan aturan lapisan.
GDD — seluruh bab yang menyebut data yang harus bertahan.
SRS — business rules, audit requirements, dan NFR performa.
MVP Scope Baseline — pembanding Schema Gap Analysis untuk membedakan tabel yang dibutuhkan MVP dari tabel sistem Post-MVP.
Skema Drizzle yang sudah ada: 15 tabel dalam 7 berkas domain.
### E. Activities
Bangun domain model terlebih dahulu dalam bahasa domain, bukan bahasa tabel: Player, Wallet, Item, InventorySlot, Job, Recipe, Cooldown, Buff, Marriage, House, MarketListing, AuditEntry.
Terjemahkan domain model menjadi ERD lengkap dengan kardinalitas dan kunci asing.
Tulis table specification untuk setiap tabel: nama kolom, tipe data, nullability, nilai bawaan, constraint, dan penjelasan singkat setiap kolom.
Tetapkan strategi kunci utama: gunakan pengenal buatan yang stabil, dan jangan menjadikan Discord snowflake ID sebagai kunci utama internal — simpan sebagai kolom unik terpisah agar identitas internal tidak bergantung pada platform.
Tetapkan strategi mata uang: simpan sebagai bilangan bulat pada satuan terkecil, dengan constraint CHECK yang melarang nilai negatif.
Rancang ledger transaksi: tabel wallet_transactions yang bersifat append-only, mencatat delta, saldo sesudah, jenis peristiwa, referensi, dan kunci idempotensi. Sediakan jenis peristiwa koreksi berupa entri kompensasi: koreksi saldo dicatat sebagai entri ledger baru, tidak pernah melalui UPDATE atau DELETE pada ledger. Perubahan inventory, termasuk koreksi oleh admin, wajib meninggalkan jejak audit per perubahan.
Rancang model inventory: tentukan apakah item bertumpuk dalam satu baris dengan kolom jumlah, atau satu baris per unit. Tentukan pula batas kapasitas dan perilaku saat penuh.
Tetapkan transaction boundaries untuk setiap operasi kritikal: crafting, pembelian marketplace, gambling, reward harian, dan pencurian rumah. Setiap operasi harus berada dalam satu transaksi basis data. Untuk operasi sistem Post-MVP (gambling; pencurian rumah bila housing berstatus Post-MVP), rancangan ini termasuk desain teknis yang tidak memicu tenggat OQ-003 atau kondisi Gate 5 (Catatan Klarifikasi OQ-003/OQ-006, §15).
Rancang penanganan concurrency: gunakan SELECT ... FOR UPDATE pada baris dompet, urutkan penguncian secara konsisten untuk menghindari deadlock, dan tetapkan kapan penguncian optimistik cukup.
Rancang idempotency: setiap operasi yang dipicu interaksi Discord membawa kunci idempotensi berbasis ID interaksi, dengan constraint unik yang menolak pemrosesan ganda. Operasi yang tidak berasal dari satu interaksi Discord — pekerjaan scheduler (misalnya reward terjadwal atau kedaluwarsa buff) dan konsumen antrian dari web admin — wajib memiliki sumber kunci idempotensi yang didefinisikan eksplisit di Concurrency & Transaction Design, misalnya kombinasi deterministik pengenal pemain, periode, dan jenis operasi, atau pengenal permintaan yang dibuat web admin.
Tetapkan strategi indeks berdasarkan kueri nyata: pencarian pemain per guild, daftar inventory, listing marketplace aktif, leaderboard, dan pencarian audit per periode.
Tetapkan audit fields standar pada seluruh tabel: created_at, updated_at, dan bila relevan created_by.
Tetapkan soft delete hanya untuk entitas yang memerlukan riwayat; hindari penerapan menyeluruh yang justru memperumit kueri.
Tetapkan strategi migrasi: penamaan, urutan, aturan bahwa migrasi tidak pernah diedit setelah diterapkan, dan prosedur migrasi yang membutuhkan pengisian data.
Lakukan Schema Gap Analysis: bandingkan skema yang sudah ada terhadap GDD final, SRS (business rules dan audit requirements), dan MVP Scope Baseline. Klasifikasikan setiap tabel dan selisih ke salah satu dari empat kategori. (a) Dibutuhkan MVP — dipertahankan dan dipetakan ke requirement MVP. (b) Sengaja disiapkan lebih awal untuk Post-MVP — boleh dipertahankan hanya bila ditandai eksplisit di Database Specification sebagai “disiapkan, tidak diaktifkan untuk MVP”, tidak ada command, operasi, atau pekerjaan MVP yang menulis ke tabel tersebut, dan keputusannya dicatat melalui Change Request. (c) Implementasi prematur yang tidak disengaja — dihapus atau ditunda melalui migrasi bernomor, atau dipromosikan ke kategori (b) melalui keputusan tertulis; tidak boleh dibiarkan ambigu. (d) Konflik skema sesungguhnya dengan GDD atau SRS — dicatat sebagai Change Request, dan dokumen berotoritas lebih tinggi menang sesuai §4.1. Tidak ada selisih yang diperbaiki diam-diam.
### F. Decision Points
| Keputusan | Pilihan yang Perlu Ditimbang | Rekomendasi & Alasan |
| Representasi mata uang | integer satuan terkecil vs numeric desimal. | Integer. Menghindari galat pembulatan dan menyederhanakan constraint non-negatif. |
| Penumpukan item | Satu baris per jenis dengan kolom jumlah vs satu baris per unit. | Satu baris per jenis untuk item bertumpuk; satu baris per unit hanya untuk item dengan atribut unik seperti equipment berdurabilitas. |
| Isolasi per guild | Ekonomi global vs terisolasi per guild. | Ikuti keputusan Phase 0. Bila terisolasi, guild_id menjadi bagian kunci unik hampir setiap tabel dan tidak dapat ditambahkan belakangan tanpa migrasi besar. |
| Sumber saldo | Kolom saldo pada dompet vs dihitung dari ledger. | Kolom saldo yang dijaga dalam transaksi yang sama dengan penulisan ledger; rekonsiliasi berkala memverifikasi keduanya tetap cocok. |
| Penguncian | Pesimistik row lock vs optimistik versi. | Pesimistik untuk dompet dan inventory; optimistik untuk data konfigurasi yang jarang berubah. |
| Retensi audit log | Selamanya vs arsip periodik. | Simpan penuh selama MVP; tetapkan ambang ukuran yang memicu strategi arsip sebelum menjadi masalah. |
### G. AI Role
Menghasilkan draft ERD dan table specification dari GDD dan domain model.
Menganalisis skenario race condition untuk setiap operasi kritikal dan mengusulkan batas transaksi serta strategi penguncian.
Mengusulkan indeks berdasarkan pola kueri yang diperkirakan, sekaligus memperingatkan indeks yang tidak akan terpakai.
Membandingkan skema Drizzle yang sudah ada dengan GDD final, SRS, dan MVP Scope Baseline, lalu mengusulkan kategori (a)–(d) untuk setiap selisih (§E.15).
Mengidentifikasi kolom yang berpotensi menyimpan data ganda dan menjadi sumber inkonsistensi.
### H. Human Role
Memutuskan model isolasi data per guild. Ini keputusan yang paling mahal dibatalkan di fase ini.
Menyetujui batas transaksi untuk setiap operasi ekonomi.
Memutuskan kategori dan tindak lanjut setiap selisih pada Schema Gap Analysis (§E.15), termasuk apakah ketidaksesuaian dengan GDD diselesaikan dengan mengubah skema atau mengajukan perubahan aturan.
Menyatakan Database Specification sebagai baseline pada penutupan Gate 6 (lihat §3.2).
### I. Mode & Reasoning Level yang Disarankan
| Aktivitas | Mode | Reasoning Level | Alasan |
| Penyusunan domain model dan ERD | Chat — deep reasoning | High | Kesalahan struktur di sini menyebar ke seluruh sistem. |
| Analisis race condition dan transaksi | Chat — deep reasoning | Extra High | Kelas bug paling mahal dan paling sulit direproduksi. |
| Table specification | Mode dokumen panjang | Medium | Volume tinggi dengan pola berulang. |
| Strategi indeks | Chat — deep reasoning | Medium–High | Memerlukan pemahaman pola kueri nyata. |
| Validasi skema existing vs GDD, SRS, dan MVP Scope Baseline | Chat — deep reasoning | High | Pekerjaan perbandingan menyeluruh yang mudah terlewat bila dikerjakan sambil lalu. |
### J. AI Prompt
| PERAN Kamu adalah database architect untuk sistem transaksional dengan kebutuhan konsistensi tinggi. Kamu boleh menulis DDL sebagai spesifikasi, bukan sebagai kode aplikasi.   OBJECTIVE Menyusun domain model, ERD, dan Database Specification untuk Onee-sama, termasuk strategi transaksi, penguncian, idempotensi, indeks, dan migrasi.   INPUT DOCUMENTS [ATTACH GDD] [ATTACH SRS — BUSINESS RULES DAN AUDIT REQUIREMENTS] [ATTACH ARCHITECTURE DOCUMENT] [ATTACH SKEMA DRIZZLE YANG SUDAH ADA] [ATTACH MVP SCOPE BASELINE]   CONSTRAINTS - PostgreSQL 16, akses melalui Drizzle ORM. - Mata uang berupa integer pada satuan terkecil; saldo negatif dilarang oleh constraint. - Setiap mutasi saldo wajib tercatat di ledger append-only dalam transaksi yang sama. - Setiap operasi yang dipicu interaksi Discord wajib idempoten. - Identitas internal tidak boleh bergantung pada Discord snowflake ID sebagai primary key.   TASKS 1. Susun domain model dalam bahasa domain, sebelum menyebut tabel. 2. Susun ERD dengan kardinalitas dan kunci asing. 3. Tulis table specification: kolom, tipe, nullability, default, constraint, penjelasan. 4. Untuk setiap operasi kritikal (crafting, pembelian marketplace, gambling, reward    harian, pencurian), tentukan: batas transaksi, baris yang dikunci, urutan penguncian,    dan mekanisme idempotensi. 5. Analisis race condition untuk setiap operasi tersebut dan jelaskan bagaimana desain    mencegahnya. 6. Usulkan indeks berdasarkan pola kueri yang diperkirakan; sebutkan pula indeks yang    TIDAK perlu dibuat dan alasannya. 7. Tetapkan strategi migrasi, penamaan, dan aturan perubahan skema. 8. Lakukan Schema Gap Analysis: bandingkan skema yang sudah ada dengan GDD, SRS, dan    MVP Scope Baseline terlampir; klasifikasikan setiap tabel dan selisih ke kategori    (a) dibutuhkan MVP, (b) disiapkan untuk Post-MVP, (c) implementasi prematur, atau    (d) konflik sesungguhnya; tandai keputusan yang masih menunggu OQ-008.   OUTPUT FORMAT Markdown. Gunakan tabel untuk table specification. ERD dalam Mermaid.   VALIDATION REQUIREMENTS - Tunjukkan bahwa tidak ada jalur yang memungkinkan saldo menjadi negatif. - Tunjukkan bahwa tidak ada jalur yang memungkinkan item bertambah tanpa catatan. - Setiap tabel harus dapat dipetakan ke minimal satu requirement.   PROHIBITION Jangan menambah entitas yang tidak berasal dari GDD atau SRS. Ketidakjelasan ditulis sebagai OPEN QUESTION. |
### K. Validation Checklist
☐  Setiap entitas pada domain model dapat dipetakan ke tabel, dan sebaliknya.
☐  Setiap tabel dapat dipetakan ke minimal satu requirement di SRS.
☐  Seluruh kolom mata uang bertipe integer dan memiliki constraint non-negatif.
☐  Setiap operasi ekonomi memiliki batas transaksi, strategi penguncian, dan mekanisme idempotensi yang tertulis.
☐  Urutan penguncian konsisten di seluruh operasi sehingga deadlock dapat dihindari.
☐  Ledger bersifat append-only dan memuat kunci idempotensi yang unik.
☐  Strategi indeks tertulis beserta pola kueri yang mendasarinya.
☐  Audit fields tersedia pada seluruh tabel yang relevan.
☐  Strategi migrasi tertulis, termasuk aturan bahwa migrasi yang sudah diterapkan tidak diedit.
☐  Hasil perbandingan dengan skema yang sudah ada terdokumentasi, dan setiap selisih punya keputusan serta salah satu dari empat kategori pada §E.15.
### L. Deliverables
| Deliverable | Document ID | Status Minimal untuk Lolos Gate |
| Domain Model | OS-DOM-001 | Review 0.9 di Gate 5; Approved 1.0 saat Gate 6 ditutup (§3.2) |
| Entity Relationship Diagram | OS-ERD-001 | Review 0.9 di Gate 5; Approved 1.0 saat Gate 6 ditutup (§3.2) |
| Database Specification | OS-DB-001 | Review 0.9 di Gate 5; Approved 1.0 saat Gate 6 ditutup (§3.2) |
| Concurrency & Transaction Design | OS-DB-002 | Review 0.9 di Gate 5; Approved 1.0 saat Gate 6 ditutup (§3.2) |
| Migration Strategy | OS-DB-003 | Review 0.9 di Gate 5; Approved 1.0 saat Gate 6 ditutup (§3.2) |
| Schema Gap Analysis (skema existing vs GDD, SRS, dan MVP Scope Baseline) | OS-DB-004 | Selesai, selisih berstatus keputusan |
### M. Source of Truth Impact
Dibuat: Database Specification menjadi authoritative untuk struktur data. Concurrency & Transaction Design menjadi authoritative untuk pertanyaan “operasi ini dikunci bagaimana”.
Diperbarui: SRS diperbarui bila ditemukan business rule yang belum tertulis; GDD diperbarui melalui Change Request bila ditemukan aturan yang tidak dapat direpresentasikan.
Authoritative source: Architect. Setelah baseline, setiap perubahan skema memerlukan migrasi bernomor dan pencatatan di Change Log.
### N. Risks / Anti-Patterns
| Anti-Pattern | Mengapa Berbahaya | Cara Menghindari |
| Mutasi saldo tanpa ledger | Sengketa dan eksploit tidak dapat diinvestigasi. | Jadikan penulisan ledger bagian dari transaksi yang sama, bukan langkah terpisah. |
| Membaca saldo lalu menulis tanpa penguncian | Dua permintaan bersamaan menghasilkan dua reward. | Gunakan SELECT ... FOR UPDATE dan idempotency key. |
| Discord ID sebagai primary key | Identitas internal terikat pada platform eksternal. | Gunakan kunci internal, simpan Discord ID sebagai kolom unik. |
| Soft delete di semua tabel | Setiap kueri harus mengingat filter tambahan; satu yang terlupa menjadi bug data. | Terapkan hanya pada entitas yang benar-benar memerlukan riwayat. |
| Migrasi diedit setelah diterapkan | Lingkungan menjadi tidak konsisten dan riwayat skema tidak dapat dipercaya. | Buat migrasi baru; jangan pernah mengedit yang lama. |
| Indeks ditambahkan hanya ketika lambat | Perlambatan terjadi tepat saat komunitas ramai. | Rancang indeks dari pola kueri sejak awal. |
### O. Exit Criteria
☐  Database Specification lengkap dan berstatus Review (0.9), siap dinyatakan Approved 1.0 (baseline) bersamaan dengan penutupan Gate 6 (lihat §3.2, jendela desain bersama Gate 5–6).
☐  ERD tersedia dan konsisten dengan table specification.
☐  Setiap operasi ekonomi memiliki desain transaksi, penguncian, dan idempotensi.
☐  Constraint pencegah saldo negatif tertulis.
☐  Strategi indeks dan audit fields tertulis.
☐  Migration Strategy disetujui.
☐  Schema Gap Analysis selesai dan setiap selisih memiliki keputusan tertulis.
☐  Tidak ada entitas yang tidak dapat ditelusuri ke requirement.
☐  OQ-008 ditutup dan hasilnya tercermin pada kategori (b)/(c) Schema Gap Analysis.
### P. Exit Gate
Gate 5 — Data & Economy Approved (bagian pertama). Gate 5 ditutup bersama Phase 7.
| Status | Syarat |
| GO | Database Specification lengkap (0.9) dan siap baseline di Gate 6, desain concurrency lengkap, gap analysis tuntas. |
| GO WITH CONDITIONS | Tabel untuk fitur Post-MVP masih berstatus draft, asalkan tidak memengaruhi tabel MVP dan penambahannya tidak menuntut perubahan kunci. Kondisi dicatat di Gate Log dengan tenggat “sebelum implementasi sistem terkait dimulai” dan ditutup oleh Change Request yang menyelesaikan tabel tersebut (DoR §11.3; Catatan Klarifikasi OQ-003/OQ-006, §15). |
| NO-GO | Ada operasi ekonomi tanpa desain transaksi, atau mata uang masih bertipe desimal, atau ledger belum dirancang. |
### Q. Next Phase Handoff
Database Specification diteruskan ke Phase 7 sebagai wadah bagi seluruh angka ekonomi dan telemetry.
Concurrency & Transaction Design diteruskan ke Phase 13 sebagai spesifikasi implementasi transaction service.
Audit fields dan tabel audit diteruskan ke Phase 9 sebagai fondasi kontrol keamanan.
Struktur entitas diteruskan ke Phase 8 sebagai dasar bentuk payload API.
Migration Strategy diteruskan ke Phase 16 sebagai bagian prosedur rilis.
| Batas Fase 6 Boleh dilakukan setelah fase ini selesai: Menulis migrasi resmi pada Phase 13; Phase 7 memakai skema sebagai wadah telemetry. Tidak boleh dilakukan sebelum fase ini selesai: Menjalankan migrasi terhadap data yang akan dipertahankan, atau membangun dompet dan inventory. |
## PHASE 7 — ECONOMY ARCHITECTURE & BALANCING FRAMEWORK
Memodelkan ekonomi sebelum menyetel angkanya, agar balancing menjadi perhitungan dan bukan tebakan.
### A. Objective
Menghasilkan Economy Design Document yang berdiri sendiri: daftar lengkap faucet dan sink, model matematis laju perolehan dan pengeluaran, kurva harga dan progresi, metrik yang dipantau, serta kerangka simulasi yang harus dijalankan sebelum angka masuk produksi.
### B. Mengapa Fase Ini Ada
Ekonomi adalah sistem inti Onee-sama, bukan fitur tambahan. Sebagian besar bot ekonomi Discord rusak dalam beberapa minggu karena mata uang masuk lebih cepat daripada keluar, dan kerusakan itu hampir tidak dapat diperbaiki tanpa reset yang menghukum pemain setia.
Tanpa daftar faucet dan sink yang lengkap, inflasi tidak terdeteksi sampai harga marketplace menjadi tidak masuk akal.
Tanpa model, setiap perubahan angka adalah eksperimen langsung pada pemain nyata.
Tanpa telemetry yang dirancang sejak awal, data untuk rebalancing tidak tersedia ketika dibutuhkan.
Tanpa kerangka simulasi, kesalahan balancing baru terlihat setelah ribuan transaksi.
### C. Entry Criteria
☐  GDD 1.0 dan Source & Sink Inventory tersedia.
☐  Database Specification tersedia, sehingga telemetry punya tempat penyimpanan.
☐  Session model dari Phase 1 tersedia sebagai dasar laju perolehan harian.
☐  Balancing Assumptions dari Phase 2 tersedia.
### D. Inputs
Source & Sink Inventory dari GDD.
Session Model: jumlah sesi per hari dan aksi bermakna per sesi.
Progression model, recipe model, dan item taxonomy.
Database Specification untuk struktur ledger dan telemetry.
Desain gambling, termasuk peluang menang yang saat ini dirancang di angka 35% — dipakai bila gambling termasuk MVP Scope Baseline; selama Post-MVP, mengikuti OQ-006.
MVP Scope Baseline — batas sistem ekonomi yang posisi dan angkanya wajib final pada Gate 5.
### E. Activities
Daftarkan seluruh Currency Source (faucet): hasil pekerjaan, quest, reward harian, event, penjualan, kemenangan gambling. Untuk setiap faucet, hitung perolehan maksimum per pemain per hari berdasarkan cooldown dan session model. Faucet dari sistem Post-MVP, misalnya kemenangan gambling (OQ-006), dicatat terpisah sebagai acuan dan tidak masuk total MVP.
Daftarkan seluruh Currency Sink: biaya crafting, peningkatan, fee marketplace, perbaikan, kekalahan gambling, pembelian, biaya marriage, biaya pembangunan rumah. Hitung pengeluaran yang diharapkan per pemain per hari. Sink dari sistem Post-MVP, misalnya kekalahan gambling, dicatat terpisah sebagai acuan dan tidak masuk total MVP.
Hitung rasio faucet terhadap sink untuk beberapa profil pemain: kasual (satu sesi per hari), reguler (tiga sesi), dan intensif (mengambil seluruh cooldown). Profil intensif adalah yang menentukan batas atas inflasi.
Modelkan kurva progresi: laju kenaikan EXP, kenaikan biaya, dan kenaikan hasil. Pastikan kenaikan biaya tidak tertinggal dari kenaikan hasil, karena selisihnya akan menumpuk menjadi inflasi.
Rancang model harga: harga dasar item ditentukan oleh biaya bahan dan waktu, bukan oleh angka yang terasa pas. Tetapkan pula apakah marketplace menggunakan harga bebas antar-pemain atau harga berpagar.
Analisis distribusi kekayaan: perkirakan sebaran saldo setelah 30, 90, dan 180 hari. Perhatikan jarak antara pemain teratas dan pemain baru, karena jarak yang terlalu jauh membuat pemain baru berhenti.
Analisis kelangkaan sumber daya: material mana yang menjadi hambatan sistemik dan apakah kelangkaan itu disengaja.
Tetapkan posisi gambling dalam ekonomi secara eksplisit: sink utama, hiburan netral, atau faucet terkendali. Turunkan peluang menang dan distribusi pembayaran dari posisi itu, lalu hitung nilai harapan per taruhan dan aliran bersih mata uang per hari. Selama gambling berstatus Post-MVP, aktivitas ini boleh diselesaikan setelah Gate 5 sebagai kondisi GO WITH CONDITIONS, dengan tenggat sebelum pekerjaan desain atau implementasi gambling dimulai, di fase mana pun (OQ-006). Aktivitas ini diselesaikan sebagai langkah pembuka sebelum tenggat itu tiba (Catatan Klarifikasi OQ-003/OQ-006, §15).
Tetapkan metrik balancing yang dipantau: total pasokan mata uang, mata uang masuk dan keluar per hari, saldo median dan persentil 90, rata-rata umur item, volume marketplace, dan persentase pemain yang mencapai setiap tahap progresi.
Rancang telemetry: peristiwa apa yang dicatat, di tabel mana, dan bagaimana agregasi hariannya dihitung tanpa membebani basis data.
Bangun kerangka simulasi: model sederhana berbasis skrip yang mensimulasikan populasi pemain selama periode tertentu menggunakan angka dari dokumen ini, lalu melaporkan pasokan mata uang, inflasi, dan distribusi. Simulasi dijalankan sebelum angka masuk produksi.
Tetapkan prosedur rebalancing: ambang yang memicu peninjauan, siapa yang memutuskan, dan bagaimana perubahan angka dikomunikasikan kepada pemain.
### F. Decision Points
| Keputusan | Pilihan yang Perlu Ditimbang | Dampak Jika Salah |
| Sink utama | Crafting, fee marketplace, perbaikan, atau gambling. Gambling hanya dipertimbangkan bila termasuk MVP Scope Baseline (OQ-006). | Bila sink utama bersifat opsional, pemain yang paling kaya justru paling sedikit membelanjakan, dan inflasi datang dari kelompok teratas. |
| Posisi gambling | Sink utama vs hiburan netral. | Menentukan peluang menang. House edge besar sebagai hiburan akan terasa tidak adil; house edge kecil sebagai sink tidak akan menyerap apa pun. Selama gambling berstatus Post-MVP, keputusan ini mengikuti tenggat OQ-003. |
| Harga marketplace | Bebas antar-pemain vs berpagar batas minimum dan maksimum. | Harga bebas mengundang pencucian nilai antar-akun; harga berpagar mengurangi dinamika pasar. |
| Reward harian | Ada vs tidak ada. | Reward harian adalah faucet tanpa usaha; ia mendorong retensi tetapi menambah pasokan bagi pemain yang tidak berkontribusi ke sirkulasi. |
| Kurva biaya peningkatan | Linear, eksponensial, atau bertahap. | Kurva linear akan tertinggal dari hasil pemain dan menciptakan kelebihan mata uang pada tahap akhir. |
| Aturan angka Tidak ada satu pun angka ekonomi yang boleh masuk ke kode sebelum dihitung pada dokumen ini dan diuji pada simulasi. Angka yang “terasa pas” adalah cara paling umum sebuah ekonomi permainan rusak, karena rasa tidak memperhitungkan akumulasi ratusan transaksi per pemain per minggu. |
### G. AI Role
Menghitung perolehan dan pengeluaran harian per profil pemain dari angka cooldown dan reward.
Menemukan faucet tersembunyi — jalur yang menghasilkan nilai tanpa mengonsumsi apa pun, termasuk melalui kombinasi lintas sistem.
Mengusulkan bentuk kurva progresi dan menunjukkan titik di mana biaya tertinggal dari hasil.
Merancang struktur skrip simulasi dan metrik keluarannya.
Bila gambling termasuk scope pekerjaan (OQ-006), menganalisis nilai harapan desain gambling dan dampaknya terhadap pasokan mata uang harian.
### H. Human Role
Menetapkan posisi gambling dalam ekonomi. Ini keputusan desain, bukan hasil perhitungan. Selama gambling berstatus Post-MVP, penetapan ini mengikuti tenggat OQ-003.
Menetapkan tingkat ketimpangan kekayaan yang dapat diterima.
Menyetujui angka akhir setelah melihat hasil simulasi, bukan sebelumnya.
Memutuskan apakah harga marketplace dibiarkan bebas atau dipagari.
### I. Mode & Reasoning Level yang Disarankan
| Aktivitas | Mode | Reasoning Level | Alasan |
| Perhitungan faucet dan sink | Chat — deep reasoning | High | Memerlukan aritmetika yang konsisten di seluruh sistem. |
| Deteksi faucet tersembunyi | Chat — deep reasoning | Extra High | Memerlukan pemikiran adversarial lintas sistem; kelas kesalahan paling mahal di fase ini. |
| Desain kurva dan model harga | Chat — deep reasoning | High | Kesalahan bentuk kurva baru terasa setelah berminggu-minggu. |
| Penulisan Economy Design Document | Mode dokumen panjang | Medium | Strukturisasi hasil perhitungan. |
| Skrip simulasi ekonomi | Lingkungan coding agent | Medium | Ini adalah kode alat bantu, bukan kode produk; boleh dikerjakan terpisah dari repositori utama. |
### J. AI Prompt
| PERAN Kamu adalah game economy designer dengan latar belakang pemodelan kuantitatif.   OBJECTIVE Menyusun Economy Design Document untuk Onee-sama: faucet, sink, kurva, model harga, metrik, telemetry, dan rencana simulasi.   INPUT DOCUMENTS [ATTACH GDD] [ATTACH SOURCE & SINK INVENTORY] [ATTACH SESSION MODEL] [ATTACH DATABASE SPECIFICATION] [ATTACH MVP SCOPE BASELINE]   CONSTRAINTS - Mata uang adalah integer pada satuan terkecil. - Profesi saling bergantung: Miner, Blacksmith, Jewelcraft, Alchemy, Builder. - Desain gambling saat ini menggunakan peluang menang 35%; posisi gambling dalam   ekonomi BELUM ditetapkan dan harus saya putuskan. - Gambling berstatus Post-MVP (OQ-006); jangan memasukkannya ke total faucet dan sink   MVP kecuali MVP Scope Baseline menyatakan lain. - Semua angka harus dapat diturunkan dari asumsi yang dinyatakan, bukan ditebak.   TASKS 1. Daftarkan seluruh faucet dengan perolehan maksimum per pemain per hari, dihitung    dari cooldown dan session model. 2. Daftarkan seluruh sink dengan pengeluaran yang diharapkan per pemain per hari. 3. Hitung rasio faucet terhadap sink untuk profil kasual, reguler, dan intensif. 4. Identifikasi faucet tersembunyi — jalur apa pun yang menghasilkan nilai tanpa    mengonsumsi sumber daya, termasuk kombinasi lintas sistem. 5. Usulkan kurva progresi dan model harga yang diturunkan dari biaya bahan dan waktu. 6. Bila gambling termasuk scope pekerjaan (lihat OQ-006), hitung nilai harapan desain    gambling dan dampaknya terhadap pasokan mata uang harian pada ketiga profil pemain. 7. Usulkan daftar metrik balancing dan rancangan telemetry, termasuk tabel penyimpanan    dan cara agregasi. 8. Rancang kerangka simulasi: parameter masukan, populasi pemain, durasi, dan metrik    keluaran. 9. Tandai setiap angka yang masih berupa asumsi saya, agar dapat diuji terpisah.   OUTPUT FORMAT Markdown. Gunakan tabel untuk faucet, sink, dan metrik. Tampilkan seluruh perhitungan secara eksplisit.   VALIDATION REQUIREMENTS - Tunjukkan perhitungan, bukan hanya kesimpulan. - Untuk setiap faucet, sebutkan sink yang menyerapnya. - Tandai secara tegas bila total faucet melebihi total sink pada profil mana pun.   PROHIBITION Jangan menetapkan angka final tanpa menyatakan asumsi yang mendasarinya. Informasi yang tidak tersedia pada dokumen terlampir ditulis sebagai OPEN QUESTION, bukan diasumsikan atau diisi dengan tebakan. |
### K. Validation Checklist
☐  Seluruh faucet terdaftar dengan perolehan harian terhitung, bukan diperkirakan.
☐  Seluruh sink terdaftar dengan pengeluaran harian terhitung.
☐  Rasio faucet terhadap sink dihitung untuk minimal tiga profil pemain.
☐  Tidak ada faucet yang tidak memiliki sink penyerap.
☐  Hasil analisis faucet tersembunyi terdokumentasi, termasuk yang dinyatakan tidak ada.
☐  Posisi gambling dalam ekonomi ditetapkan secara eksplisit, dan peluang menang diturunkan dari posisi itu. Selama gambling berstatus Post-MVP, butir ini boleh menjadi kondisi Gate 5 (OQ-006) dengan tenggat sebelum pekerjaan desain atau implementasi gambling dimulai, di fase mana pun (Catatan Klarifikasi OQ-003/OQ-006, §15).
☐  Kurva progresi dan model harga diturunkan dari asumsi yang dinyatakan.
☐  Metrik balancing ditetapkan dan setiap metrik punya sumber data di basis data.
☐  Kerangka simulasi tersedia dan telah dijalankan minimal satu kali dengan hasil terdokumentasi.
☐  Prosedur rebalancing tertulis, termasuk ambang pemicu.
### L. Deliverables
| Deliverable | Document ID | Status Minimal untuk Lolos Gate |
| Economy Design Document | OS-ECO-001 | Review 0.9 di Gate 5; Approved 1.0 saat Gate 6 ditutup (§3.2) |
| Faucet & Sink Model (perhitungan) | OS-ECO-002 | Review 0.9 di Gate 5; Approved 1.0 saat Gate 6 ditutup (§3.2) |
| Economy Simulation Framework & hasil awal | OS-ECO-003 | Dijalankan, hasil terdokumentasi |
| Telemetry & Metrics Specification | OS-ECO-004 | Review 0.9 di Gate 5; Approved 1.0 saat Gate 6 ditutup (§3.2) |
| Rebalancing Procedure | bagian dari OS-ECO-001 | Review 0.9 di Gate 5 (bagian OS-ECO-001); Approved 1.0 saat Gate 6 ditutup (§3.2) |
### M. Source of Truth Impact
Dibuat: Economy Design Document menjadi authoritative untuk seluruh angka ekonomi. Angka di dalam kode adalah salinan dari dokumen ini, bukan sebaliknya.
Diperbarui: GDD diperbarui melalui Change Request bila simulasi menunjukkan sebuah aturan tidak dapat diseimbangkan. Database Specification diperbarui bila telemetry membutuhkan tabel baru.
Authoritative source: Game Designer bersama Architect. Perubahan angka setelah rilis selalu melalui prosedur rebalancing sebagai Change Request (§7.2) dan dicatat di Change Log.
### N. Risks / Anti-Patterns
| Anti-Pattern | Mengapa Berbahaya | Cara Menghindari |
| Angka ditetapkan berdasarkan rasa | Akumulasi ratusan transaksi membuat kesalahan kecil menjadi besar. | Turunkan setiap angka dari asumsi tertulis dan uji dengan simulasi. |
| Sink bersifat opsional | Pemain terkaya paling sedikit membelanjakan. | Sediakan minimal satu sink yang bersifat wajib atau sangat menarik pada tahap akhir. |
| Gambling tanpa posisi yang ditetapkan | Menjadi faucet atau sink secara tidak sengaja. | Tetapkan posisi lebih dulu, angka mengikuti. |
| Telemetry ditambahkan setelah rilis | Data untuk rebalancing tidak tersedia justru ketika dibutuhkan. | Rancang telemetry bersamaan dengan fiturnya. |
| Simulasi dilewati | Pemain nyata menjadi subjek uji coba. | Jadikan simulasi sebagai syarat exit fase ini. |
| Rebalancing tanpa komunikasi | Pemain kehilangan kepercayaan lebih cepat daripada kehilangan saldo. | Cantumkan prosedur komunikasi dalam Rebalancing Procedure. |
### O. Exit Criteria
☐  Economy Design Document lengkap dan berstatus Review (0.9), siap dinyatakan Approved 1.0 bersamaan dengan penutupan Gate 6 (§3.2).
☐  Seluruh faucet dan sink terdaftar dengan perhitungan harian.
☐  Rasio faucet terhadap sink terhitung untuk tiga profil pemain dan hasilnya dapat diterima.
☐  Tidak ada faucet tanpa sink penyerap.
☐  Posisi dan angka setiap sistem ekonomi yang termasuk MVP Scope Baseline ditetapkan, termasuk nilai harapan untuk sistem berbasis peluang. Gambling berstatus Post-MVP (OQ-006): posisi dan angkanya boleh belum final pada Gate 5 melalui GO WITH CONDITIONS, tetapi wajib final (OQ-003 ditutup dan simulasi dijalankan) sebelum pekerjaan desain atau implementasi gambling dimulai, di fase mana pun (lingkup dan langkah pembuka: Catatan Klarifikasi OQ-003/OQ-006, §15).
☐  Simulasi telah dijalankan dan hasilnya terdokumentasi.
☐  Telemetry & Metrics Specification lengkap (0.9) dan memiliki tempat penyimpanan di skema.
☐  Prosedur rebalancing tertulis.
### P. Exit Gate
Gate 5 — Data & Economy Approved (ditutup di sini).
| Status | Syarat |
| GO | Economy Design Document lengkap (0.9) dan siap baseline di Gate 6, simulasi dijalankan dengan hasil yang dapat diterima, telemetry terdefinisi dan punya tempat di skema. |
| GO WITH CONDITIONS | Angka untuk sistem Post-MVP (misalnya housing dan gambling) belum final, asalkan tidak memengaruhi keseimbangan MVP dan ditandai jelas. Kondisi dicatat di Gate Log dengan pemilik Game Designer dan tenggat “sebelum pekerjaan desain atau implementasi sistem terkait dimulai, di fase mana pun” (lingkup dan langkah pembuka: Catatan Klarifikasi OQ-003/OQ-006, §15). |
| NO-GO | Total faucet melebihi total sink pada profil pemain mana pun tanpa mitigasi, atau simulasi belum pernah dijalankan. |
### Q. Next Phase Handoff
Economy Design Document diteruskan ke Phase 14 sebagai sumber tunggal seluruh angka yang masuk ke kode.
Telemetry Specification diteruskan ke Phase 6 (bila perlu tabel tambahan — sebelum Gate 6 ditutup sebagai revisi dalam jendela desain bersama §3.2, sesudahnya melalui Change Request) dan ke Phase 17 sebagai dasar dashboard ekonomi.
Kerangka simulasi diteruskan ke Phase 15 sebagai bagian dari pengujian ekonomi.
Daftar faucet dan sink diteruskan ke Phase 9 — setiap faucet adalah target eksploit yang harus masuk threat model.
Prosedur rebalancing diteruskan ke Phase 18 sebagai bagian live operations.
| Batas Fase 7 Boleh dilakukan setelah fase ini selesai: Memasukkan angka ekonomi ke konfigurasi pada Phase 14. Tidak boleh dilakukan sebelum fase ini selesai: Menulis angka ekonomi di kode atau konfigurasi, dan menjanjikan besaran reward kepada pemain. |
## PHASE 8 — API & INTEGRATION DESIGN
Menetapkan kontrak antar-komponen sehingga setiap bagian dapat berubah tanpa merusak yang lain.
### A. Objective
Mendefinisikan seluruh kontrak komunikasi Onee-sama: antarmuka service internal di dalam game-core, API yang dipakai web admin, dan protokol pesan antara web admin dan bot. Termasuk di dalamnya format error, validasi, paginasi, pembatasan laju, idempotensi, dan versioning.
### B. Mengapa Fase Ini Ada
Kontrak yang tidak ditulis akan tetap ada dalam bentuk kebiasaan pemanggilan, dan kebiasaan tidak dapat diuji atau diversikan.
Tanpa kontrak service internal, lapisan Discord akan memanggil fungsi domain dengan bentuk argumen yang berbeda-beda, dan aturan lapisan menjadi sulit ditegakkan.
Tanpa format error yang seragam, setiap command menangani kegagalan dengan caranya sendiri dan pesan ke pemain menjadi tidak konsisten.
Tanpa idempotensi pada tingkat kontrak, pengulangan pesan dari Discord atau dari antrian akan menghasilkan efek ganda.
Tanpa versioning, perubahan kontrak akan merusak web admin secara diam-diam.
### C. Entry Criteria
☐  Architecture Document 1.0 tersedia dan komponen sudah terdefinisi.
☐  Database Specification tersedia sehingga bentuk data sudah diketahui.
☐  SRS tersedia untuk daftar use case yang harus dilayani.
☐  Security requirement awal tersedia dari Phase 3.
### D. Inputs
Architecture Document — komponen, batas, dan aturan ketergantungan.
Database Specification dan Domain Model.
SRS — use case, business rules, dan NFR performa.
Rancangan permission granular awal dari Phase 3 dan Phase 9 (dikerjakan paralel).
### E. Activities
Definisikan internal service interface untuk setiap modul game-core: nama operasi, parameter, nilai kembali, dan kesalahan yang mungkin terjadi. Ini adalah kontrak utama proyek karena ia yang dipakai oleh Discord dan web admin.
Tetapkan bentuk hasil operasi yang seragam: keberhasilan membawa data, kegagalan membawa kode kesalahan dan pesan yang aman ditampilkan. Domain tidak melempar kesalahan yang mengandung teks siap tampil di Discord.
Definisikan katalog kode kesalahan: satu daftar terpusat dengan kode, arti, apakah dapat dicoba ulang, dan pesan bawaan untuk pemain. Katalog ini juga menjadi rujukan UX di Phase 10.
Rancang API web admin: sumber daya, metode, parameter, dan respons. Gunakan OpenAPI sebagai deliverable agar kontrak dapat diverifikasi secara otomatis.
Tetapkan autentikasi dan otorisasi API: alur Discord OAuth2 untuk masuk, mekanisme sesi, dan pemetaan setiap endpoint ke satu permission granular.
Tetapkan aturan validasi permintaan: validasi di tepi sistem, satu skema per operasi, dan penolakan yang jelas sebelum logika domain dijalankan.
Tetapkan paginasi untuk seluruh daftar yang dapat tumbuh: inventory, riwayat transaksi, listing marketplace, dan audit log. Gunakan paginasi berbasis kursor untuk daftar yang besar.
Tetapkan pembatasan laju: per pemain untuk command, per sesi untuk API admin, dan perilaku ketika batas terlampaui.
Tetapkan idempotensi: header atau parameter kunci idempotensi pada seluruh operasi yang mengubah keadaan, dan berapa lama kunci disimpan.
Rancang protokol pesan web admin ke bot melalui antrian: nama pekerjaan, muatan, jaminan pengiriman, penanganan kegagalan, dan batas percobaan ulang.
Tetapkan versioning: aturan perubahan yang bersifat kompatibel, aturan perubahan yang merusak, dan cara menandainya.
Petakan setiap use case di SRS ke minimal satu operasi kontrak, lalu tandai use case yang belum terlayani.
### F. Decision Points
| Keputusan | Pilihan yang Perlu Ditimbang | Rekomendasi & Alasan |
| Gaya API admin | REST vs RPC. | REST untuk sumber daya yang jelas (pemain, item, listing) dan RPC untuk aksi (menyesuaikan saldo, memblokir pemain). Campuran ini lebih jujur daripada memaksakan semuanya menjadi sumber daya. |
| Penanganan kesalahan domain | Melempar exception vs mengembalikan objek hasil. | Objek hasil untuk kegagalan yang diharapkan (saldo kurang, cooldown aktif); exception hanya untuk kondisi yang tidak diharapkan. |
| Bentuk paginasi | Offset vs kursor. | Kursor untuk audit log dan riwayat transaksi; offset boleh untuk daftar pendek yang stabil. |
| Tempat validasi | Di adapter vs di domain. | Validasi bentuk di adapter, validasi aturan bisnis di domain. Domain tidak boleh mempercayai pemanggilnya. |
| Jaminan antrian | At-most-once vs at-least-once. | At-least-once dengan konsumen idempoten. Kehilangan perintah admin lebih buruk daripada memprosesnya dua kali bila idempotensi sudah dijamin. |
### G. AI Role
Menurunkan daftar operasi service dari use case di SRS dan menandai use case yang belum terlayani.
Menghasilkan draft spesifikasi OpenAPI dari daftar sumber daya dan operasi.
Mengusulkan katalog kode kesalahan yang lengkap dan konsisten.
Menemukan operasi yang mengubah keadaan tetapi belum memiliki mekanisme idempotensi.
Memeriksa apakah ada endpoint yang belum dipetakan ke permission.
### H. Human Role
Memutuskan gaya API dan tingkat ketegasan kontrak.
Menyetujui katalog kode kesalahan, karena ia menentukan pengalaman pemain saat gagal.
Memutuskan kebijakan pembatasan laju yang seimbang antara perlindungan dan kenyamanan.
Menyetujui protokol antrian dan perilaku saat pekerjaan gagal berulang kali.
### I. Mode & Reasoning Level yang Disarankan
| Aktivitas | Mode | Reasoning Level | Alasan |
| Desain internal service interface | Chat — deep reasoning | High | Kontrak ini dipakai seluruh sistem; kesalahan bentuk menyebar luas. |
| Penyusunan OpenAPI | Mode dokumen panjang | Medium | Volume tinggi dengan struktur baku. |
| Katalog kode kesalahan | Chat — deep reasoning | Medium | Kelengkapan lebih penting daripada kedalaman. |
| Analisis idempotensi dan percobaan ulang | Chat — deep reasoning | High | Memerlukan penelusuran skenario kegagalan yang tidak kasatmata. |
| Validasi skema OpenAPI | Lingkungan coding agent | Light | Verifikasi otomatis lebih andal daripada pembacaan manual. |
### J. AI Prompt
| PERAN Kamu adalah API designer untuk sistem transaksional. Kamu boleh menulis spesifikasi OpenAPI, bukan kode implementasi.   OBJECTIVE Menyusun API Specification Onee-sama: internal service interface, API web admin, protokol antrian, katalog kode kesalahan, dan aturan lintas potong.   INPUT DOCUMENTS [ATTACH ARCHITECTURE DOCUMENT] [ATTACH DATABASE SPECIFICATION] [ATTACH SRS — USE CASE DAN BUSINESS RULES] [ATTACH DRAFT PERMISSION MATRIX]   CONSTRAINTS - game-core tidak boleh mengetahui Discord; kontraknya netral terhadap platform. - Setiap operasi yang mengubah keadaan wajib idempoten. - Setiap endpoint admin wajib memetakan ke satu permission granular, bukan flag admin. - Batas respons awal interaksi Discord adalah 3 detik.   TASKS 1. Turunkan daftar operasi internal service dari use case di SRS. Untuk setiap operasi:    nama, parameter, hasil, kesalahan yang mungkin, dan apakah mengubah keadaan. 2. Rancang bentuk hasil yang seragam untuk keberhasilan dan kegagalan. 3. Susun katalog kode kesalahan: kode, arti, dapat dicoba ulang atau tidak, pesan    bawaan untuk pemain. 4. Rancang API web admin dan tulis dalam OpenAPI 3.1. 5. Tetapkan aturan validasi, paginasi, pembatasan laju, idempotensi, dan versioning. 6. Rancang protokol pesan antrian dari web admin ke bot: nama pekerjaan, muatan,    penanganan kegagalan, batas percobaan ulang. 7. Buat tabel pemetaan use case SRS → operasi kontrak, dan tandai yang belum terlayani. 8. Tandai setiap operasi pengubah keadaan yang belum punya mekanisme idempotensi.   OUTPUT FORMAT Markdown untuk penjelasan; blok YAML terpisah untuk OpenAPI.   VALIDATION REQUIREMENTS - Setiap use case SRS harus terpetakan ke minimal satu operasi. - Setiap endpoint admin harus memiliki permission yang disebutkan. - Tidak boleh ada operasi pengubah keadaan tanpa idempotensi.   PROHIBITION Jangan menciptakan operasi yang tidak berasal dari use case di SRS. Informasi yang tidak tersedia pada dokumen terlampir ditulis sebagai OPEN QUESTION, bukan diasumsikan atau diisi dengan tebakan. |
### K. Validation Checklist
☐  Setiap use case di SRS terpetakan ke minimal satu operasi kontrak.
☐  Seluruh operasi internal service memiliki parameter, hasil, dan daftar kesalahan yang tertulis.
☐  Bentuk hasil keberhasilan dan kegagalan seragam di seluruh kontrak.
☐  Katalog kode kesalahan lengkap dan setiap kode memiliki pesan bawaan untuk pemain.
☐  Setiap endpoint admin memetakan ke satu permission granular.
☐  Seluruh daftar yang dapat tumbuh memiliki mekanisme paginasi.
☐  Setiap operasi pengubah keadaan memiliki mekanisme idempotensi.
☐  Spesifikasi OpenAPI valid secara sintaksis dan telah diverifikasi dengan alat validasi.
☐  Protokol antrian mendefinisikan penanganan kegagalan dan batas percobaan ulang.
### L. Deliverables
| Deliverable | Document ID | Status Minimal untuk Lolos Gate |
| API Specification (naratif) | OS-API-001 | Review 0.9 saat Gate 6 dinilai; Approved 1.0 saat Gate 6 ditutup (§3.2) |
| OpenAPI 3.1 Specification | OS-API-002 | Valid; Review 0.9 saat Gate 6 dinilai; Approved 1.0 saat Gate 6 ditutup (§3.2) |
| Internal Service Contract | OS-API-003 | Review 0.9 saat Gate 6 dinilai; Approved 1.0 saat Gate 6 ditutup (§3.2) |
| Error Code Catalogue | OS-API-004 | Review 0.9 saat Gate 6 dinilai; Approved 1.0 saat Gate 6 ditutup (§3.2) |
| Queue Protocol Specification | OS-API-005 | Review 0.9 saat Gate 6 dinilai; Approved 1.0 saat Gate 6 ditutup (§3.2) |
### M. Source of Truth Impact
Dibuat: API Specification menjadi authoritative untuk bentuk komunikasi antar-komponen. Error Code Catalogue menjadi authoritative untuk pesan kegagalan.
Diperbarui: Architecture Document diperbarui bila desain kontrak mengungkap komponen yang belum terdefinisi. SRS diperbarui bila ada use case yang ternyata belum tertulis.
Authoritative source: Architect. Perubahan yang merusak kompatibilitas memerlukan Change Request dan penandaan versi. Pengecualiannya adalah revisi 0.9.n di dalam jendela desain bersama §3.2 sebelum Gate 6 ditutup, yang dicatat pada riwayat revisi dokumen tanpa Change Request.
### N. Risks / Anti-Patterns
| Anti-Pattern | Mengapa Berbahaya | Cara Menghindari |
| Domain mengembalikan teks siap tampil | Aturan presentasi bocor ke domain dan sulit dilokalkan. | Domain mengembalikan kode; adapter yang menyusun teks. |
| Endpoint admin bergantung pada flag isAdmin | Tidak ada cara memberi akses terbatas; setiap kompromi menjadi kompromi penuh. | Petakan setiap endpoint ke permission granular sejak desain. |
| Idempotensi ditambahkan belakangan | Menuntut perubahan skema dan kontrak setelah data ada. | Sertakan kunci idempotensi dalam kontrak sejak awal. |
| Daftar tanpa paginasi | Berfungsi saat data sedikit, gagal justru saat komunitas tumbuh. | Wajibkan paginasi pada semua daftar yang dapat tumbuh. |
| OpenAPI ditulis setelah implementasi | Spesifikasi menjadi dokumentasi usang, bukan kontrak. | Tulis lebih dulu dan validasi implementasi terhadapnya. |
### O. Exit Criteria
☐  API Specification dan OpenAPI lengkap dan berstatus Review (0.9), siap dinyatakan Approved 1.0 bersamaan dengan penutupan Gate 6 (§3.2).
☐  Internal Service Contract lengkap untuk seluruh modul MVP.
☐  Error Code Catalogue disetujui.
☐  Seluruh endpoint admin terpetakan ke permission.
☐  Idempotensi terdefinisi untuk seluruh operasi pengubah keadaan.
☐  Paginasi, validasi, dan pembatasan laju tertulis.
☐  Protokol antrian disetujui termasuk penanganan kegagalan.
☐  Pemetaan use case ke operasi lengkap tanpa sisa.
### P. Exit Gate
Gate 6 — Security & API Approved (bagian pertama). Gate 6 ditutup bersama Phase 9.
| Status | Syarat |
| GO | Kontrak internal dan OpenAPI lengkap dan valid, seluruh operasi pengubah keadaan idempoten. |
| GO WITH CONDITIONS | Endpoint untuk fitur Post-MVP masih berstatus draft, asalkan tidak dibutuhkan oleh fitur MVP. |
| NO-GO | Ada use case MVP tanpa operasi, ada operasi pengubah keadaan tanpa idempotensi, atau OpenAPI tidak valid. |
### Q. Next Phase Handoff
Internal Service Contract diteruskan ke Phase 13 sebagai spesifikasi yang diimplementasikan lebih dulu.
Error Code Catalogue diteruskan ke Phase 10 sebagai sumber pesan kegagalan di Discord.
OpenAPI diteruskan ke Phase 10 untuk desain web admin dan ke Phase 15 untuk pengujian kontrak.
Protokol antrian diteruskan ke Phase 13 sebagai bagian fondasi worker.
Pemetaan endpoint ke permission diteruskan ke Phase 9 untuk diverifikasi terhadap permission matrix final.
| Batas Fase 8 Boleh dilakukan setelah fase ini selesai: Mengimplementasikan kontrak pada Phase 13. Tidak boleh dilakukan sebelum fase ini selesai: Menulis command handler atau route API yang bentuk masukan-keluarannya belum dikunci. |
## PHASE 9 — SECURITY ARCHITECTURE
Memodelkan ancaman sebelum ada yang mengeksploitasinya, termasuk ancaman yang datang dari dalam permainan.
### A. Objective
Menghasilkan Security Architecture dan Threat Model untuk seluruh Onee-sama, mencakup keamanan aplikasi, keamanan operasional, dan keamanan tingkat permainan. Fase ini menghasilkan permission model granular dan daftar kontrol yang wajib ada sebelum fitur dibangun.
### B. Mengapa Fase Ini Ada
Pada bot ekonomi, ancaman terbesar biasanya bukan penyerang eksternal, melainkan pemain yang menemukan bahwa sebuah urutan aksi menghasilkan nilai tanpa biaya. Kerusakan jenis ini tidak terlihat sebagai serangan; ia terlihat sebagai pemain yang tiba-tiba sangat kaya.
Tanpa threat model, kontrol keamanan dipilih berdasarkan kebiasaan, bukan berdasarkan ancaman yang nyata bagi sistem ini.
Tanpa permission granular, satu akun yang dikompromikan berarti kendali penuh atas ekonomi.
Tanpa audit log yang dirancang, eksploit tidak dapat direkonstruksi dan koreksi saldo menjadi tebakan.
Tanpa manajemen secrets, token bot dan kredensial basis data akan berakhir di repositori.
### C. Entry Criteria
☐  Architecture Document 1.0 tersedia.
☐  Database Specification tersedia, termasuk desain audit log.
☐  Anti-Exploit Rules dari GDD tersedia.
☐  Daftar faucet dan sink dari Phase 7 tersedia.
☐  Draft API Specification tersedia dari Phase 8.
### D. Inputs
Architecture Document, Database Specification, dan API Specification.
Anti-Exploit Rules dan Economy Design Document — setiap faucet adalah permukaan serangan.
SRS — security requirement dan audit requirement.
Constraint infrastruktur: satu instance EC2, Docker, berkas .env di akar repositori.
### E. Activities
Susun daftar aset: apa yang bernilai dan harus dilindungi — saldo pemain, kepemilikan item, token bot, kredensial basis data, cadangan, audit log, dan konfigurasi permainan.
Susun daftar aktor: pemain biasa, pemain yang mencari celah, moderator server, administrator Onee-sama, pemilik, dan penyerang eksternal.
Lakukan threat modeling per komponen menggunakan kerangka yang sistematis: pemalsuan identitas, perusakan data, penyangkalan aksi, kebocoran informasi, penolakan layanan, dan peningkatan hak akses.
Lakukan threat modeling tingkat permainan secara terpisah: klik ganda, race condition pada saldo, akun ganda, transfer melingkar antar-akun, penyalahgunaan reward harian, manipulasi harga marketplace, dan otomasi bermain.
Rancang model autentikasi: identitas pemain berasal dari Discord; web admin menggunakan Discord OAuth2 dengan sesi berumur pendek dan mekanisme pembaruan yang aman.
Rancang permission model granular dengan nama berbasis sumber daya dan aksi, bukan peran tunggal. Petakan peran ke kumpulan permission, bukan sebaliknya.
Tetapkan pemisahan peran: Owner, Admin, Moderator, Game Master, dan Viewer, masing-masing dengan kumpulan permission yang berbeda dan alasan yang tertulis.
Rancang audit logging: peristiwa apa yang wajib dicatat, atribut apa yang disimpan, sifat tidak dapat diubah, dan siapa yang boleh membacanya. Aksi administratif wajib tercatat tanpa kecuali.
Rancang manajemen secrets: pemisahan berkas konfigurasi dari repositori, penggunaan dua token bot yang berbeda untuk pengembangan dan produksi, serta prosedur rotasi bila token bocor. Cakupannya termasuk kredensial deploy pada pipeline CI/CD: pemisahan per lingkungan dan aturan rotasinya diputuskan melalui OQ-010.
Rancang kontrol pembatasan laju dan anti-abuse: batas per pemain per command, deteksi pola tidak manusiawi, dan tindakan otomatis yang boleh diambil sistem.
Rancang keamanan web admin: perlindungan terhadap pemalsuan permintaan lintas situs, penyuntingan skrip, pengendalian header keamanan, dan pembatasan asal permintaan.
Tetapkan keamanan basis data: pengguna basis data dengan hak minimum, akses jaringan yang terikat ke alamat lokal, enkripsi cadangan, dan larangan akses langsung dari luar instance.
Tetapkan keamanan dependensi: pemindaian kerentanan berkala, kebijakan pembaruan, dan aturan penambahan dependensi baru.
Tetapkan prosedur respons insiden keamanan: langkah saat token bocor, saat eksploit ekonomi ditemukan, dan saat data pemain rusak.
Petakan setiap ancaman ke kontrol, dan setiap kontrol ke requirement SEC-###. Ancaman tanpa kontrol harus dinyatakan sebagai risiko yang diterima secara sadar.
Rancang kebijakan retensi dan hak data pemain sebagai bagian wajib Security Architecture: kategori data pemain yang disimpan (pemetaan Discord ID, saldo, inventory, riwayat ledger, statistik, audit log, log aksi admin, log aplikasi, dan telemetri), masa simpan masing-masing, perlakuan ketika pemain meminta penghapusan data atau keluar permanen, perlakuan terhadap data di cadangan historis, dan siapa yang berwenang mengeksekusinya. Karena ledger ekonomi bersifat append-only dan menjadi dasar audit, entri ledger tidak dihapus; pendekatan yang konsisten dengan desain ini adalah pemutusan tautan identitas (pseudonimisasi). Pendekatan final dan batasnya diputuskan pada fase ini (OQ-009a). Selama fitur web admin “penanganan permintaan data pemain” ditunda (OQ-007), permintaan tersebut dijalankan melalui prosedur tertulis (runbook). Kewajiban hukum dan ketentuan platform Discord tidak diasumsikan: kebutuhan tersebut diverifikasi dari sumber resminya dan tetap tercatat sebagai Open Question (OQ-009b) sampai terverifikasi.
### F. Decision Points
| Keputusan | Pilihan yang Perlu Ditimbang | Rekomendasi & Alasan |
| Kebijakan akun ganda | Dilarang, dibatasi, atau diabaikan. | Batasi manfaatnya alih-alih mendeteksi akunnya. Pembatasan reward per perangkat atau per server lebih efektif daripada usaha mengenali pemilik akun. |
| Transfer antar-pemain | Bebas, dibatasi, atau dikenai biaya. | Kenakan biaya dan batas harian. Transfer bebas adalah jalur utama pencucian nilai dari akun ganda. |
| Kedalaman audit | Hanya aksi admin vs seluruh mutasi nilai. | Seluruh mutasi nilai, karena investigasi eksploit tanpa jejak lengkap hampir selalu gagal. |
| Penyimpanan secrets di produksi | Berkas .env di instance vs layanan pengelola rahasia. | Berkas terenkripsi dengan izin ketat pada tahap MVP; pindah ke layanan pengelola rahasia ketika biaya dan kebutuhan sudah sebanding. |
| Hak akses basis data aplikasi | Superuser vs pengguna dengan hak minimum. | Pengguna dengan hak minimum, tanpa hak mengubah skema di produksi. Migrasi dijalankan oleh pengguna terpisah. |
| Tindakan otomatis terhadap pemain mencurigakan | Pemblokiran otomatis vs penandaan untuk ditinjau. | Penandaan untuk ditinjau pada tahap MVP. Pemblokiran otomatis yang salah merusak kepercayaan komunitas lebih cepat daripada eksploit itu sendiri. |
### G. AI Role
Menghasilkan daftar ancaman per komponen secara sistematis, termasuk ancaman yang jarang terpikir pada bot Discord.
Menganalisis setiap faucet dari Economy Design Document sebagai permukaan serangan dan mengusulkan kontrolnya.
Mengusulkan struktur permission granular dari daftar endpoint dan command.
Memeriksa kelengkapan pemetaan ancaman ke kontrol dan menandai ancaman yang belum tertangani.
Menyusun skenario penyalahgunaan sebagai bahan pengujian di Phase 15.
### H. Human Role
Memutuskan kebijakan sosial: akun ganda, transfer, dan tindakan terhadap pemain yang dicurigai.
Menyetujui permission matrix dan pemisahan peran.
Menerima secara sadar risiko yang tidak dikontrol, dengan alasan tertulis.
Menyetujui prosedur respons insiden dan berkomitmen menjalankannya.
### I. Mode & Reasoning Level yang Disarankan
| Aktivitas | Mode | Reasoning Level | Alasan |
| Threat modeling teknis | Chat — deep reasoning | Extra High | Memerlukan pemikiran adversarial menyeluruh; celah yang terlewat adalah celah yang nanti dieksploitasi. |
| Threat modeling tingkat permainan | Chat — deep reasoning | Extra High | Kelas ancaman paling relevan untuk produk ini dan paling sering terlewat. |
| Penyusunan permission matrix | Mode dokumen panjang | Medium | Pekerjaan pemetaan bervolume. |
| Desain audit logging | Chat — deep reasoning | High | Keputusan ini sulit diubah setelah data terkumpul. |
| Penyusunan skenario penyalahgunaan | Chat — deep reasoning | High | Menjadi masukan langsung bagi pengujian keamanan. |
### J. AI Prompt
| PERAN Kamu adalah application security engineer sekaligus analis anti-fraud untuk ekonomi permainan. Kamu tidak menulis kode eksploit; kamu menulis model ancaman dan kontrol.   OBJECTIVE Menyusun Security Architecture dan Threat Model Onee-sama, termasuk permission model granular dan desain audit logging.   INPUT DOCUMENTS [ATTACH ARCHITECTURE DOCUMENT] [ATTACH DATABASE SPECIFICATION] [ATTACH API SPECIFICATION] [ATTACH ECONOMY DESIGN DOCUMENT — DAFTAR FAUCET DAN SINK] [ATTACH ANTI-EXPLOIT RULES DARI GDD]   CONSTRAINTS - Identitas pemain berasal dari Discord; web admin memakai Discord OAuth2. - Produksi berjalan pada satu instance EC2 dengan Docker. - Permission harus granular berbasis sumber daya dan aksi, bukan flag isAdmin. - Seluruh mutasi nilai wajib tercatat di audit log yang tidak dapat diubah.   TASKS 1. Susun daftar aset dan aktor. 2. Lakukan threat modeling per komponen menggunakan kategori: pemalsuan identitas,    perusakan data, penyangkalan aksi, kebocoran informasi, penolakan layanan,    peningkatan hak akses. 3. Lakukan threat modeling tingkat permainan secara terpisah. Untuk setiap faucet pada    Economy Design Document, jelaskan bagaimana ia dapat disalahgunakan. 4. Usulkan permission model granular lengkap dengan penamaan, dan petakan peran    Owner / Admin / Moderator / Game Master / Viewer ke kumpulan permission. 5. Rancang audit logging: peristiwa, atribut, sifat tidak dapat diubah, dan hak baca. 6. Rancang kontrol untuk setiap ancaman. Tandai ancaman yang tidak dikontrol sebagai    "RISIKO DITERIMA" dan jelaskan konsekuensinya. 7. Susun minimal 15 skenario penyalahgunaan yang dapat dijadikan test case di fase QA. 8. Rancang prosedur respons insiden untuk: token bocor, eksploit ekonomi ditemukan,    data pemain rusak. 9. Rancang kebijakan retensi dan hak data pemain (OQ-009a): kategori data, masa simpan,    penghapusan atau keluar permanen, pemutusan tautan identitas pada ledger, dan cadangan.    Kewajiban hukum/platform yang belum terverifikasi ditulis sebagai OPEN QUESTION (OQ-009b).   OUTPUT FORMAT Markdown. Gunakan tabel untuk threat register dengan kolom: ID, ancaman, komponen, dampak, kemungkinan, kontrol, requirement SEC-###.   VALIDATION REQUIREMENTS - Setiap faucet harus memiliki analisis penyalahgunaan. - Setiap endpoint dan command harus terpetakan ke permission. - Tidak boleh ada ancaman berdampak tinggi tanpa kontrol atau tanpa penerimaan risiko   yang eksplisit.   PROHIBITION Jangan menyarankan kontrol yang tidak dapat dijalankan pada satu instance EC2 dengan anggaran terbatas tanpa menyebutkan alternatif yang lebih sederhana. Informasi yang tidak tersedia pada dokumen terlampir ditulis sebagai OPEN QUESTION, bukan diasumsikan atau diisi dengan tebakan. |
### K. Validation Checklist
☐  Daftar aset dan aktor lengkap.
☐  Threat register mencakup seluruh komponen pada Architecture Document.
☐  Setiap faucet pada Economy Design Document memiliki analisis penyalahgunaan.
☐  Permission model granular tertulis dan setiap endpoint serta command terpetakan.
☐  Peran dipetakan ke kumpulan permission, bukan sebaliknya.
☐  Desain audit logging mencakup seluruh mutasi nilai dan seluruh aksi administratif.
☐  Aksi administratif yang mengubah nilai atau hak akses mensyaratkan konfirmasi dua langkah dan alasan wajib yang tercatat.
☐  Setiap ancaman berdampak tinggi memiliki kontrol atau penerimaan risiko yang tertulis.
☐  Manajemen secrets tertulis, termasuk pemisahan token pengembangan dan produksi.
☐  Minimal lima belas skenario penyalahgunaan tersedia untuk pengujian.
☐  Prosedur respons insiden tertulis untuk minimal tiga skenario.
### L. Deliverables
| Deliverable | Document ID | Status Minimal untuk Lolos Gate |
| Security Architecture | OS-SEC-001 | Review 0.9 saat Gate 6 dinilai; Approved 1.0 saat Gate 6 ditutup (§3.2) |
| Threat Model & Threat Register | OS-SEC-002 | Review 0.9 saat Gate 6 dinilai; Approved 1.0 saat Gate 6 ditutup (§3.2) |
| Permission Matrix | OS-SEC-003 | Review 0.9 saat Gate 6 dinilai; Approved 1.0 saat Gate 6 ditutup (§3.2) |
| Audit Logging Specification | OS-SEC-004 | Review 0.9 saat Gate 6 dinilai; Approved 1.0 saat Gate 6 ditutup (§3.2) |
| Abuse Scenario Catalogue | OS-SEC-005 | Review 0.9 saat Gate 6 dinilai; Approved 1.0 saat Gate 6 ditutup (§3.2) |
| Security Incident Response Procedure | OS-SEC-006 | Review 0.9 saat Gate 6 dinilai; Approved 1.0 saat Gate 6 ditutup (§3.2) |
### M. Source of Truth Impact
Dibuat: Security Architecture menjadi authoritative untuk kontrol keamanan. Permission Matrix menjadi authoritative untuk pertanyaan “siapa boleh melakukan apa”.
Diperbarui: API Specification diperbarui bila pemetaan permission mengungkap endpoint yang belum terlindungi. GDD diperbarui melalui Change Request bila sebuah aturan permainan tidak dapat diamankan.
Authoritative source: Architect dengan persetujuan Product Owner untuk kebijakan sosial.
### N. Risks / Anti-Patterns
| Anti-Pattern | Mengapa Berbahaya | Cara Menghindari |
| Keamanan hanya dipahami sebagai perlindungan dari luar | Ancaman terbesar pada bot ekonomi datang dari pemain yang sah. | Pisahkan threat model tingkat permainan sebagai bab tersendiri. |
| Model peran tunggal isAdmin | Tidak ada tingkatan akses; satu kompromi berarti kendali penuh. | Gunakan permission granular sejak awal; menambahkannya belakangan menuntut perubahan setiap endpoint. |
| Audit log dapat diubah | Jejak yang dapat diubah bukan jejak. | Jadikan tabel audit append-only dan cabut hak ubah dari pengguna aplikasi. |
| Token produksi dipakai saat pengembangan | Uji coba menyentuh data dan server nyata. | Dua token berbeda, dipisahkan sejak lingkungan pengembangan disiapkan. |
| Pemblokiran otomatis terlalu agresif | Pemain jujur terkena dan komunitas kehilangan kepercayaan. | Tandai untuk ditinjau, jangan langsung memblokir, pada tahap MVP. |
| Ancaman diterima tanpa dicatat | Risiko yang tidak tercatat tidak akan pernah ditinjau ulang. | Wajibkan pencatatan pada Risk Register dengan pemilik dan kondisi peninjauan. |
### O. Exit Criteria
☐  Security Architecture dan Threat Model lengkap dan berstatus Review (0.9), siap dinyatakan Approved 1.0 bersamaan dengan penutupan Gate 6 (§3.2).
☐  Threat register mencakup seluruh komponen dan seluruh faucet.
☐  Permission Matrix lengkap dan konsisten dengan API Specification.
☐  Audit Logging Specification disetujui.
☐  Seluruh ancaman berdampak tinggi memiliki kontrol atau penerimaan risiko tertulis.
☐  Manajemen secrets dan pemisahan token tertulis.
☐  Abuse Scenario Catalogue tersedia dengan minimal lima belas skenario.
☐  Prosedur respons insiden keamanan disetujui.
☐  Kebijakan retensi dan hak data pemain tertulis di Security Architecture, termasuk interaksinya dengan ledger append-only dan cadangan, dan OQ-009a sudah ditutup; kewajiban hukum/platform yang belum terverifikasi boleh tetap terbuka di OQ-009b.
### P. Exit Gate
Gate 6 — Security & API Approved (ditutup di sini).
| Status | Syarat |
| GO | Threat model lengkap, permission matrix konsisten dengan API, audit logging terdefinisi, tidak ada ancaman berdampak tinggi tanpa keputusan. |
| GO WITH CONDITIONS | Kontrol lanjutan (misalnya deteksi pola otomasi) ditunda ke Post-MVP, asalkan risikonya tercatat dan dipantau melalui metrik. |
| NO-GO | Masih ada endpoint tanpa permission, audit log dapat diubah, atau ancaman berdampak tinggi tanpa kontrol maupun penerimaan risiko. |
### Q. Next Phase Handoff
Permission Matrix diteruskan ke Phase 13 sebagai spesifikasi permission service yang dibangun lebih dulu.
Audit Logging Specification diteruskan ke Phase 13 dan Phase 17.
Abuse Scenario Catalogue diteruskan ke Phase 15 sebagai dasar pengujian keamanan dan eksploit.
Prosedur respons insiden diteruskan ke Phase 17 untuk digabungkan ke dalam Operations Runbook.
Kontrol yang ditunda diteruskan ke Phase 18 sebagai bagian rencana peningkatan berkelanjutan.
| Batas Fase 9 Boleh dilakukan setelah fase ini selesai: Membangun permission dan audit service pada Phase 13. Tidak boleh dilakukan sebelum fase ini selesai: Membuat endpoint admin, membuka bot ke server publik, atau menyimpan token produksi di mana pun. |
## PHASE 10 — UX / INTERACTION DESIGN
Merancang bagaimana aturan yang sudah benar itu terasa ketika dipakai.
### A. Objective
Merancang dua antarmuka Onee-sama: pengalaman pemain di Discord dan pengalaman administrator di web admin. Keluarannya adalah spesifikasi alur, struktur command, bentuk tampilan, dan perilaku saat gagal — cukup rinci untuk diimplementasikan tanpa keputusan desain tambahan saat menulis kode.
### B. Mengapa Fase Ini Ada
Discord adalah antarmuka yang sempit: tidak ada layar, tidak ada navigasi, dan setiap interaksi harus muat dalam satu pesan. Permainan yang aturannya bagus tetap akan ditinggalkan bila pemain tidak menemukan apa yang bisa dilakukan atau tidak mengerti mengapa aksinya gagal.
Tanpa struktur command yang dirancang, jumlah slash command akan tumbuh melewati batas platform dan menjadi tidak dapat ditemukan.
Tanpa desain respons kegagalan, pemain akan membaca pesan kesalahan teknis dan menganggapnya bug.
Tanpa alur konfirmasi, aksi yang merusak akan terjadi karena salah tekan.
Tanpa desain web admin, moderasi dan koreksi data akan dilakukan langsung di basis data — cara paling cepat untuk merusak konsistensi.
### C. Entry Criteria
☐  GDD 1.0 tersedia untuk seluruh aturan dan kondisi kegagalan.
☐  API Specification dan Error Code Catalogue tersedia.
☐  Permission Matrix tersedia sehingga tampilan admin dapat dibatasi per peran.
☐  MVP Scope Baseline tersedia sehingga hanya alur MVP yang dirancang detail.
### D. Inputs
GDD — aturan, kondisi kegagalan, dan interaksi antar-sistem.
Error Code Catalogue dari Phase 8.
Permission Matrix dari Phase 9.
System Constraints dari SRS: batas jumlah slash command, batas komponen interaksi, dan batas respons tiga detik.
Player Lifecycle dari Phase 1, khususnya lima menit pertama.
### E. Activities
Rancang struktur command menggunakan pengelompokan bertingkat, misalnya /job mine, /craft start, /market list. Pengelompokan menahan pertumbuhan jumlah command dan membuatnya dapat ditemukan.
Buat command catalogue: nama, deskripsi, parameter, permission, cooldown, dan operasi service yang dipanggil. Setiap command harus memetakan ke operasi pada Internal Service Contract.
Rancang alur onboarding: apa yang dilihat pemain pada lima menit pertama, dan bagaimana ia mengetahui langkah berikutnya tanpa membaca dokumentasi.
Rancang anatomi embed yang konsisten: judul, warna berdasarkan jenis hasil, susunan bidang, gambar kecil, dan catatan kaki. Konsistensi lebih penting daripada kemewahan.
Rancang respons kegagalan untuk setiap kode kesalahan pada katalog: pesan yang menjelaskan apa yang terjadi dan apa yang harus dilakukan pemain, bukan istilah teknis.
Rancang tampilan cooldown: sisa waktu dalam format yang mudah dibaca, dan pilihan apakah menampilkan waktu pasti atau perkiraan.
Rancang alur konfirmasi untuk aksi yang merusak atau mahal: penjualan massal, pembongkaran bangunan, taruhan besar, dan perceraian. Gunakan tombol dengan batas waktu dan penguncian pemilik interaksi. Alur untuk sistem Post-MVP, misalnya taruhan besar pada gambling, cukup berupa draf; hanya alur MVP yang dirancang rinci (§C; Catatan Klarifikasi OQ-003/OQ-006, §15).
Rancang penggunaan komponen interaktif: tombol untuk aksi berulang, menu pilihan untuk pemilihan item, dan modal untuk masukan bebas. Tetapkan aturan kedaluwarsa komponen.
Rancang perilaku operasi yang lambat: kapan menggunakan penundaan respons, dan bagaimana memberi tahu pemain bahwa pekerjaan sedang diproses.
Rancang sistem bantuan: /help bertingkat, deskripsi command yang berguna, dan petunjuk kontekstual saat pemain gagal.
Rancang navigasi web admin untuk fitur dalam cakupan OQ-007: dasbor (termasuk panel kesehatan ekonomi), pencarian dan profil pemain, koreksi saldo dan inventory, freeze/suspend pemain, riwayat ledger per pemain, statistik pemain, konfigurasi, role staff, log aktivitas staff/owner, jejak audit, dan switch maintenance. “Jejak audit” tidak tercantum harfiah pada Catatan Keputusan OQ-007; sampai Product Owner mengonfirmasi cakupannya (OQ-011), layar ini dibatasi pada “log aktivitas staff/owner” dan “riwayat ledger per pemain (read-only)”. Layar di luar OQ-007 (misalnya editor item dan resep, manajemen job, atau status teknis bot) hanya ditambahkan melalui Change Request.
Buat wireframe specification untuk setiap layar web admin: elemen, data yang ditampilkan, aksi, dan permission yang dibutuhkan. Wireframe berbentuk deskripsi terstruktur sudah memadai; tidak perlu berkas desain visual.
Rancang alur aksi administratif berisiko: penyesuaian saldo, pemblokiran pemain, dan perubahan angka ekonomi — masing-masing wajib meminta alasan yang akan tercatat di audit log. Perubahan angka ekonomi lewat web admin hanya menerapkan Change Request yang disetujui (Batasan OQ-007: angka ekonomi berubah hanya lewat CR, §7.2), dan alasannya memuat ID CR tersebut. Aksi yang mengubah nilai atau hak akses juga memakai konfirmasi dua langkah.
Uji setiap alur terhadap batas platform, khususnya batas respons tiga detik dan batas jumlah komponen per pesan.
### F. Decision Points
| Keputusan | Pilihan yang Perlu Ditimbang | Rekomendasi & Alasan |
| Granularitas command | Banyak command pendek vs sedikit command bertingkat. | Bertingkat. Batas platform pada jumlah command global membuat pendekatan datar tidak berkelanjutan. |
| Visibilitas respons | Publik di kanal vs hanya terlihat pemain. | Publik untuk hasil yang membanggakan dan mendorong interaksi; hanya terlihat pemain untuk kesalahan dan informasi pribadi. |
| Aksi berulang | Mengetik ulang command vs tombol ulangi. | Tombol ulangi dengan batas waktu. Mengurangi gesekan tanpa membuka jalan otomasi tak terbatas. |
| Penanganan operasi lambat | Menahan respons vs penundaan dengan pembaruan. | Penundaan untuk setiap operasi yang menyentuh basis data lebih dari sekali; batas tiga detik lebih mudah terlampaui daripada yang diperkirakan. |
| Kedalaman web admin di MVP | Hanya lihat vs dapat mengubah. | Lihat dan aksi administratif terbatas. Editor item dan resep dapat ditunda, tetapi kemampuan memblokir pemain dan mengoreksi saldo sebaiknya ada sejak awal. Diputuskan: OQ-007 — cakupan fitur web admin MVP; layar di luar OQ-007 hanya ditambahkan melalui Change Request (§E.11). |
### G. AI Role
Menghasilkan command catalogue dari daftar use case dan memeriksa apakah ada use case yang tidak terjangkau pemain.
Mengusulkan kalimat pesan kegagalan yang jelas dan tidak teknis untuk setiap kode kesalahan.
Menemukan alur yang berpotensi melampaui batas waktu respons Discord.
Menyusun wireframe specification web admin dari OpenAPI dan Permission Matrix.
Menandai aksi merusak yang belum memiliki alur konfirmasi.
### H. Human Role
Menentukan nada bahasa bot dan memastikannya konsisten dengan Product Identity.
Memutuskan tingkat informasi yang ditampilkan kepada pemain, termasuk apakah peluang gambling ditampilkan terbuka. Selama gambling berstatus Post-MVP, keputusan ini berstatus draf acuan dan tidak memicu tenggat OQ-003 (Catatan Klarifikasi OQ-003/OQ-006, §15).
Menyetujui alur onboarding, karena inilah yang menentukan apakah pemain baru bertahan.
Memutuskan rincian layar dan kedalaman web admin di MVP dalam batas cakupan fitur yang sudah diputuskan pada OQ-007.
### I. Mode & Reasoning Level yang Disarankan
| Aktivitas | Mode | Reasoning Level | Alasan |
| Struktur command dan katalog | Mode dokumen panjang | Medium | Volume tinggi dengan pola berulang. |
| Penulisan pesan kegagalan | Chat — fast/general reasoning | Light–Medium | Memerlukan banyak iterasi nada bahasa. |
| Analisis batas waktu dan batas platform | Chat — deep reasoning | Medium–High | Memerlukan penelusuran jumlah kueri per alur. |
| Wireframe specification web admin | Mode dokumen panjang | Medium | Strukturisasi dari kontrak yang sudah ada. |
| Prototipe tampilan embed | Lingkungan coding agent | Light | Melihat hasil nyata lebih cepat daripada membayangkannya. |
### J. AI Prompt
| PERAN Kamu adalah interaction designer untuk aplikasi berbasis Discord dan panel admin internal.   OBJECTIVE Menyusun UX Specification Onee-sama: struktur command Discord, katalog command, anatomi embed, respons kegagalan, alur konfirmasi, dan wireframe web admin.   INPUT DOCUMENTS [ATTACH GDD] [ATTACH ERROR CODE CATALOGUE] [ATTACH INTERNAL SERVICE CONTRACT DAN OPENAPI] [ATTACH PERMISSION MATRIX] [ATTACH MVP SCOPE BASELINE]   CONSTRAINTS - Hanya slash command; tidak memakai message content. - Batas respons awal interaksi 3 detik; operasi lebih lama wajib memakai penundaan. - Jumlah slash command global terbatas, gunakan pengelompokan bertingkat. - Nada bahasa bot: [ISI DARI PRODUCT IDENTITY]. - Setiap aksi administratif berisiko wajib meminta alasan yang tercatat di audit log. - Aksi yang mengubah nilai atau hak akses wajib konfirmasi dua langkah; layar admin   dibatasi pada cakupan fitur OQ-007 atau CR yang disetujui.   TASKS 1. Rancang struktur command bertingkat untuk seluruh fitur MVP. 2. Buat command catalogue: nama, deskripsi, parameter, permission, cooldown,    operasi service yang dipanggil, dan bentuk respons. 3. Rancang alur onboarding lima menit pertama. 4. Rancang anatomi embed yang konsisten untuk: sukses, gagal, informasi, dan konfirmasi. 5. Tulis pesan kegagalan untuk setiap kode pada Error Code Catalogue. Pesan harus    menjelaskan apa yang terjadi dan langkah berikutnya, tanpa istilah teknis. 6. Rancang alur konfirmasi untuk seluruh aksi merusak atau mahal. 7. Identifikasi alur yang berisiko melampaui batas 3 detik dan usulkan penanganannya. 8. Susun wireframe specification untuk setiap layar web admin: elemen, data, aksi,    dan permission.   OUTPUT FORMAT Markdown. Gunakan tabel untuk command catalogue dan daftar pesan kegagalan. Wireframe dalam bentuk deskripsi terstruktur.   VALIDATION REQUIREMENTS - Setiap use case MVP harus dapat dijangkau pemain melalui minimal satu command. - Setiap kode kesalahan harus punya pesan. - Setiap layar admin harus menyebutkan permission yang dibutuhkan.   PROHIBITION Jangan merancang alur yang membutuhkan fitur Discord di luar slash command, tombol, menu pilihan, modal, dan embed. Informasi yang tidak tersedia pada dokumen terlampir ditulis sebagai OPEN QUESTION, bukan diasumsikan atau diisi dengan tebakan. |
### K. Validation Checklist
☐  Setiap use case MVP dapat dijangkau pemain melalui minimal satu command.
☐  Command catalogue lengkap dan setiap command memetakan ke operasi service.
☐  Jumlah command global berada dalam batas platform dengan ruang untuk pertumbuhan.
☐  Setiap kode kesalahan memiliki pesan yang dapat dipahami pemain awam.
☐  Seluruh aksi merusak atau mahal memiliki alur konfirmasi dengan batas waktu.
☐  Alur yang berisiko melampaui batas tiga detik sudah diidentifikasi dan ditangani.
☐  Anatomi embed konsisten dan tertulis.
☐  Setiap layar web admin menyebutkan data, aksi, dan permission yang dibutuhkan.
☐  Aksi administratif berisiko mewajibkan alasan yang tercatat dan konfirmasi dua langkah.
☐  Perubahan angka ekonomi lewat web admin hanya menerapkan Change Request yang disetujui, dan ID CR tercatat pada alasannya.
☐  Alur onboarding tertulis dan diuji terhadap Player Lifecycle.
### L. Deliverables
| Deliverable | Document ID | Status Minimal untuk Lolos Gate |
| Discord UX Specification | OS-UX-001 | Approved 1.0 |
| Command Catalogue | OS-UX-002 | Approved 1.0 |
| Message & Error Copy Catalogue | OS-UX-003 | Approved 1.0 |
| Web Admin UX Specification & Wireframes | OS-UX-004 | Approved 1.0 |
| Navigation Hierarchy | bagian dari OS-UX-004 | Approved |
### M. Source of Truth Impact
Dibuat: UX Specification menjadi authoritative untuk bentuk interaksi dan teks yang dilihat pemain.
Diperbarui: Error Code Catalogue diperbarui bila desain UX mengungkap kondisi kegagalan yang belum punya kode. API Specification diperbarui bila sebuah layar membutuhkan data yang belum tersedia.
Authoritative source: Product Owner untuk nada bahasa dan alur; Architect untuk kesesuaian dengan kontrak.
### N. Risks / Anti-Patterns
| Anti-Pattern | Mengapa Berbahaya | Cara Menghindari |
| Command datar tanpa pengelompokan | Menabrak batas platform dan sulit ditemukan pemain. | Gunakan pengelompokan bertingkat sejak awal; mengubahnya nanti berarti mengubah kebiasaan pemain. |
| Pesan kesalahan teknis | Pemain menganggap aturan sebagai bug. | Tulis pesan dari sudut pandang pemain, sebutkan langkah berikutnya. |
| Aksi merusak tanpa konfirmasi | Kehilangan akibat salah tekan merusak kepercayaan. | Wajibkan konfirmasi pada setiap aksi yang tidak dapat dibatalkan. |
| Mengabaikan batas tiga detik | Interaksi gagal tanpa pesan apa pun dan terlihat seperti bot mati. | Telusuri jumlah kueri per alur dan tentukan penundaan sejak desain. |
| Web admin ditunda seluruhnya | Koreksi data dilakukan langsung di basis data, melewati validasi dan audit. | Sediakan minimal kemampuan koreksi dan pemblokiran dengan pencatatan alasan. |
| Teks ditulis saat implementasi | Nada bahasa menjadi tidak konsisten antar-fitur. | Kumpulkan seluruh teks dalam katalog terpusat. |
### O. Exit Criteria
☐  Discord UX Specification dan Web Admin UX Specification berstatus Approved 1.0.
☐  Command Catalogue lengkap dan terpetakan ke operasi service.
☐  Seluruh kode kesalahan memiliki teks.
☐  Alur konfirmasi tersedia untuk seluruh aksi merusak.
☐  Analisis batas waktu respons selesai.
☐  Wireframe tersedia untuk seluruh layar web admin dalam lingkup MVP.
☐  Aksi administratif berisiko mewajibkan pencatatan alasan, dan aksi yang mengubah nilai atau hak akses memakai konfirmasi dua langkah.
☐  Alur onboarding disetujui.
### P. Exit Gate
Gate 7 — Development Ready (bagian pertama). Gate 7 ditutup setelah Phase 11 dan 12.
| Status | Syarat |
| GO | UX Specification lengkap untuk lingkup MVP, seluruh pesan tersedia, alur konfirmasi dirancang. |
| GO WITH CONDITIONS | Layar web admin non-esensial dalam cakupan OQ-007 masih berupa sketsa, asalkan alur moderasi dan koreksi sudah final. |
| NO-GO | Ada use case MVP yang tidak dapat dijangkau pemain, atau aksi merusak tanpa konfirmasi, atau kode kesalahan tanpa teks. |
### Q. Next Phase Handoff
Command Catalogue diteruskan ke Phase 13 sebagai spesifikasi command framework dan ke Phase 14 sebagai daftar pekerjaan per fitur.
Message & Error Copy Catalogue diteruskan ke Phase 14 sebagai sumber teks; tidak ada teks yang ditulis langsung di dalam kode.
Wireframe web admin diteruskan ke Phase 14 untuk implementasi antarmuka administrasi.
Alur konfirmasi dan analisis batas waktu diteruskan ke Phase 15 sebagai skenario pengujian interaksi.
| Batas Fase 10 Boleh dilakukan setelah fase ini selesai: Membangun kerangka command dan menyusun teks dari katalog. Tidak boleh dilakukan sebelum fase ini selesai: Menulis teks pesan langsung di kode, atau mendaftarkan slash command ke Discord secara global. |
## PHASE 11 — ENGINEERING STANDARDS & REPOSITORY FOUNDATION
Menetapkan aturan menulis kode sebelum baris pertama ditulis, agar konsistensi tidak bergantung pada ingatan.
### A. Objective
Menetapkan standar rekayasa Onee-sama: struktur repositori, konvensi penamaan, standar kode, penanganan kesalahan, standar log, alur Git, dan kebijakan review. Struktur direktori yang dihasilkan harus merupakan cerminan langsung dari batas modul pada Architecture Document.
### B. Mengapa Fase Ini Ada
Proyek yang dikembangkan dengan bantuan AI sangat rentan terhadap ketidakkonsistenan gaya, karena setiap sesi dimulai tanpa ingatan sesi sebelumnya. Standar tertulis adalah satu-satunya cara membuat keluaran AI seragam lintas waktu.
Tanpa struktur direktori yang mencerminkan arsitektur, aturan lapisan akan dilanggar tanpa disadari.
Tanpa standar penanganan kesalahan, setiap modul menangani kegagalan dengan caranya sendiri dan kontrak Phase 8 menjadi sia-sia.
Tanpa standar log, investigasi insiden bergantung pada console.log yang kebetulan tersisa.
Tanpa konvensi commit dan aturan review, riwayat repositori tidak dapat dipakai untuk memahami perubahan.
### C. Entry Criteria
☐  Gate 4 berstatus GO; Architecture Document dan aturan lapisan tersedia.
☐  Internal Service Contract tersedia dari Phase 8.
☐  Database Specification tersedia sehingga letak modul akses data sudah jelas.
☐  Permission Matrix tersedia dari Phase 9.
### D. Inputs
Architecture Document — komponen dan aturan ketergantungan antar-lapisan.
Internal Service Contract dan Error Code Catalogue.
Struktur monorepo yang sudah berjalan: apps/bot, apps/web, packages/db.
Lampiran C — satu-satunya struktur repositori referensi playbook (§4.1, Status Lampiran).
Constraint lingkungan: WSL2 Ubuntu, Docker, Node.js, Drizzle ORM.
### E. Activities
Kunci technology stack secara tertulis beserta versi mayor: runtime, kerangka kerja, ORM, kerangka pengujian, dan target penyebaran. Perubahan stack setelah titik ini memerlukan ADR.
Rancang struktur repositori sebagai cerminan arsitektur. Tambahkan packages/game-core sebagai rumah seluruh logika permainan, terpisah dari apps/bot. Gunakan Lampiran C sebagai satu-satunya struktur referensi; setiap penyimpangan dari Lampiran C dicatat beserta alasannya di Repository Structure Specification (OS-ENG-002).
Tetapkan aturan ketergantungan antar-paket dan cara menegakkannya secara otomatis melalui aturan lint, sehingga pelanggaran gagal di tahap pemeriksaan, bukan di tahap review.
Tetapkan konvensi penamaan: berkas, direktori, fungsi, variabel, tabel, kolom, migrasi, pekerjaan antrian, dan kunci Redis. Penamaan kunci Redis penting karena ia satu-satunya ruang nama bersama antar-proses.
Tetapkan coding standards: gaya modul, penggunaan async, larangan efek samping di tingkat modul, batas panjang fungsi, dan aturan penggunaan tipe.
Tetapkan standar konfigurasi: seluruh konfigurasi dibaca satu kali saat mulai, divalidasi dengan skema, dan tidak diakses langsung dari process.env di dalam modul domain.
Tetapkan standar log: format terstruktur, tingkat log, bidang wajib (pengenal korelasi, pengenal pemain, nama operasi), dan larangan mencatat data sensitif seperti token.
Tetapkan model penanganan kesalahan: kelas kesalahan domain yang membawa kode dari Error Code Catalogue, pemisahan kegagalan yang diharapkan dari kondisi tak terduga, dan aturan bahwa kesalahan tak tertangani tidak boleh menjatuhkan proses tanpa pencatatan.
Tetapkan Git workflow: model cabang sederhana yang sesuai untuk satu pengembang — cabang utama yang selalu dapat dirilis, cabang fitur berumur pendek, tanpa proses yang lebih rumit daripada manfaatnya.
Tetapkan konvensi commit dan aturan pull request, termasuk kewajiban mencantumkan ID requirement pada deskripsi perubahan.
Susun review checklist yang dipakai untuk setiap perubahan, termasuk pemeriksaan khusus untuk kode yang dihasilkan AI.
Tetapkan kebijakan dependensi: kriteria penambahan pustaka baru, kewajiban mencatat alasan, dan larangan menambah dependensi tanpa persetujuan.
Tetapkan pemisahan lingkungan: pengembangan, pengujian, staging, dan produksi — termasuk penggunaan dua token bot Discord yang berbeda dan pemisahan basis data.
### F. Decision Points
| Keputusan | Pilihan yang Perlu Ditimbang | Rekomendasi & Alasan |
| Penempatan game-core | Di dalam apps/bot vs paket tersendiri. | Paket tersendiri packages/game-core. Ini satu-satunya cara memastikan web admin dan bot memakai aturan yang sama, dan membuat pengujian tanpa Discord menjadi mungkin. |
| Tingkat ketegasan tipe | JavaScript murni vs JSDoc bertipe vs TypeScript. | Tujuan pembelajaran adalah JavaScript, sehingga JavaScript dengan anotasi JSDoc dan pemeriksaan tipe adalah kompromi yang masuk akal: manfaat pemeriksaan tanpa meninggalkan bahasa yang sedang dipelajari. |
| Model cabang | Trunk-based vs Git Flow. | Trunk-based dengan cabang fitur pendek. Git Flow dirancang untuk rilis terjadwal oleh banyak tim dan menjadi beban murni pada proyek satu orang. |
| Kerangka pengujian | Satu kerangka untuk semua vs kombinasi. | Satu kerangka untuk unit dan integrasi. Mengurangi konfigurasi dan mempermudah menjalankan seluruh pengujian dalam satu perintah. |
| Letak berkas konfigurasi | Satu .env di akar vs per aplikasi. | Tetap satu di akar untuk pengembangan, dengan modul konfigurasi tervalidasi sebagai satu-satunya pintu baca; produksi memakai mekanisme berbeda sesuai Phase 9. |
| Struktur repositori referensi Sejak v2.1 (OS-PLAYBOOK-001/CR-001.01), playbook hanya memiliki satu struktur repositori referensi, yaitu Lampiran C. Kotak struktur yang sebelumnya tercantum di sini (v2.0) dihapus karena berbeda secara material dari Lampiran C dan dari monorepo yang sudah berjalan (packages/db, bukan db/ di akar). Struktur final proyek ditetapkan dan disetujui dalam Repository Structure Specification (OS-ENG-002) pada fase ini. |
### G. AI Role
Mengusulkan struktur direktori yang konsisten dengan batas modul pada Architecture Document.
Menyusun konfigurasi lint yang menegakkan aturan ketergantungan antar-paket.
Menyusun draft coding standards dan review checklist.
Memeriksa apakah struktur yang diusulkan memungkinkan pelanggaran lapisan secara tidak sengaja.
### H. Human Role
Memutuskan tingkat ketegasan tipe dan menerima konsekuensinya terhadap kecepatan belajar.
Menyetujui struktur repositori, karena mengubahnya setelah banyak kode ditulis adalah pekerjaan besar.
Menyetujui review checklist dan berkomitmen menjalankannya meski sedang bekerja sendirian.
Memutuskan kebijakan dependensi.
### I. Mode & Reasoning Level yang Disarankan
| Aktivitas | Mode | Reasoning Level | Alasan |
| Desain struktur repositori | Chat — deep reasoning | High | Struktur menentukan apakah aturan lapisan dapat bertahan. |
| Penyusunan coding standards | Mode dokumen panjang | Medium | Volume tinggi dengan struktur baku. |
| Konfigurasi lint dan aturan ketergantungan | Lingkungan coding agent | Medium | Perlu diuji langsung apakah aturan benar-benar menolak pelanggaran. |
| Review checklist | Chat — deep reasoning | Medium | Kelengkapan lebih penting daripada panjang. |
### J. AI Prompt
| PERAN Kamu adalah staff engineer yang menyiapkan fondasi repositori dan standar rekayasa.   OBJECTIVE Menyusun Engineering Standards Onee-sama dan struktur repositori yang menegakkan aturan lapisan secara otomatis.   INPUT DOCUMENTS [ATTACH ARCHITECTURE DOCUMENT — TERMASUK ATURAN LAPISAN] [ATTACH INTERNAL SERVICE CONTRACT DAN ERROR CODE CATALOGUE] [ATTACH DATABASE SPECIFICATION] [ATTACH STRUKTUR MONOREPO YANG SUDAH ADA] [ATTACH LAMPIRAN C — STRUKTUR REPOSITORI REFERENSI]   CONSTRAINTS - Monorepo npm workspaces; sudah ada apps/bot, apps/web, packages/db. - Logika permainan WAJIB berada di paket terpisah yang tidak mengenal discord.js. - Bahasa: JavaScript. Tujuan pembelajaran adalah JavaScript, bukan TypeScript. - Pengembang tunggal; proses tidak boleh lebih berat daripada manfaatnya.   TASKS 1. Usulkan struktur direktori lengkap berbasis Lampiran C beserta tanggung jawab setiap    direktori; catat setiap penyimpangan dari Lampiran C beserta alasannya. 2. Rancang aturan ketergantungan antar-paket dan tulis konfigurasi lint yang    menolak pelanggaran secara otomatis. 3. Susun konvensi penamaan untuk berkas, fungsi, tabel, kolom, migrasi,    pekerjaan antrian, dan kunci Redis. 4. Susun coding standards: gaya modul, aturan async, batas kompleksitas,    larangan efek samping tingkat modul. 5. Rancang standar konfigurasi: pembacaan terpusat, validasi skema, larangan akses    process.env dari modul domain. 6. Rancang standar log terstruktur: format, tingkat, bidang wajib, data terlarang. 7. Rancang model penanganan kesalahan yang selaras dengan Error Code Catalogue. 8. Susun Git workflow, konvensi commit, aturan pull request, dan review checklist.    Checklist wajib memuat bagian khusus untuk kode hasil AI. 9. Tetapkan kebijakan penambahan dependensi.   OUTPUT FORMAT Markdown. Sertakan contoh konfigurasi lint dan contoh struktur direktori sebagai blok kode.   VALIDATION REQUIREMENTS - Tunjukkan bagaimana struktur ini mencegah apps/bot mengekspor logika permainan. - Tunjukkan bagaimana lint menolak impor discord.js dari game-core.   PROHIBITION Jangan mengusulkan perpindahan bahasa atau kerangka kerja. Jangan menambahkan proses yang tidak memberi manfaat nyata bagi pengembang tunggal. Informasi yang tidak tersedia pada dokumen terlampir ditulis sebagai OPEN QUESTION, bukan diasumsikan atau diisi dengan tebakan. |
### K. Validation Checklist
☐  Struktur repositori mencerminkan batas modul pada Architecture Document.
☐  Setiap penyimpangan dari Lampiran C tercatat di OS-ENG-002.
☐  packages/game-core ada dan tidak memiliki ketergantungan pada discord.js.
☐  Aturan ketergantungan ditegakkan otomatis dan terbukti menolak pelanggaran saat diuji.
☐  Konvensi penamaan mencakup kunci Redis dan nama pekerjaan antrian.
☐  Standar log menyebutkan bidang wajib dan data yang dilarang dicatat.
☐  Model penanganan kesalahan selaras dengan Error Code Catalogue.
☐  Git workflow dan konvensi commit tertulis, termasuk kewajiban mencantumkan ID requirement.
☐  Review checklist memuat bagian khusus untuk kode hasil AI.
☐  Kebijakan dependensi tertulis.
☐  Pemisahan lingkungan tertulis, termasuk dua token bot yang berbeda.
### L. Deliverables
| Deliverable | Document ID | Status Minimal untuk Lolos Gate |
| Engineering Standards | OS-ENG-001 | Approved 1.0 |
| Repository Structure Specification | OS-ENG-002 | Approved 1.0 |
| Code Review Checklist | OS-ENG-003 | Approved 1.0 |
| Logging & Error Handling Standard | OS-ENG-004 | Approved 1.0 |
| Git Workflow & Commit Convention | OS-ENG-005 | Approved 1.0 |
### M. Source of Truth Impact
Dibuat: Engineering Standards menjadi authoritative untuk pertanyaan “kode ini ditulis dengan gaya apa dan diletakkan di mana”.
Diperbarui: Architecture Document diperbarui bila penyusunan struktur mengungkap modul yang belum terdefinisi.
Authoritative source: Engineer. Perubahan standar dicatat di Change Log dan berlaku untuk kode baru, bukan retroaktif tanpa rencana.
### N. Risks / Anti-Patterns
| Anti-Pattern | Mengapa Berbahaya | Cara Menghindari |
| Standar hanya berupa niat | Tanpa penegakan otomatis, standar dilanggar saat sedang terburu-buru. | Terjemahkan sebanyak mungkin standar menjadi aturan lint dan pemeriksaan otomatis. |
| game-core tetap di dalam apps/bot | Logika permainan terikat pada Discord dan tidak dapat diuji terpisah. | Pisahkan sejak awal, sebelum ada kode yang harus dipindahkan. |
| Membaca process.env di mana-mana | Konfigurasi tidak tervalidasi dan kegagalan muncul saat runtime. | Satu modul konfigurasi sebagai satu-satunya pintu baca. |
| Proses Git yang terlalu berat | Ditinggalkan dalam dua minggu dan menjadi standar yang dilanggar. | Pilih proses paling ringan yang tetap memberi riwayat yang berguna. |
| Review dilewati karena bekerja sendirian | Kode hasil AI masuk tanpa pemeriksaan. | Jadwalkan review pada sesi terpisah; checklist menggantikan mata kedua. |
### O. Exit Criteria
☐  Engineering Standards berstatus Approved 1.0.
☐  Struktur repositori disetujui dan packages/game-core sudah dibuat.
☐  Aturan lint penegak lapisan aktif dan terbukti menolak pelanggaran.
☐  Standar log dan penanganan kesalahan disetujui.
☐  Git workflow, konvensi commit, dan review checklist disetujui.
☐  Kebijakan dependensi tertulis.
☐  Pemisahan lingkungan tertulis.
### P. Exit Gate
Gate 7 — Development Ready (bagian kedua).
| Status | Syarat |
| GO | Standar tertulis, struktur repositori berdiri, aturan lapisan ditegakkan otomatis. |
| GO WITH CONDITIONS | Sebagian aturan lint masih berupa peringatan dan belum menggagalkan pemeriksaan, dengan tenggat untuk menaikkannya menjadi kesalahan. |
| NO-GO | game-core belum terpisah, atau tidak ada penegakan otomatis terhadap aturan lapisan. |
### Q. Next Phase Handoff
Struktur repositori diteruskan ke Phase 12 sebagai dasar penyiapan pipeline.
Review checklist diteruskan ke Phase 13 dan 14 sebagai syarat penyelesaian setiap perubahan.
Standar log diteruskan ke Phase 17 sebagai dasar observability.
Konvensi commit diteruskan ke Phase 16 sebagai bahan pembuatan release notes.
| Batas Fase 11 Boleh dilakukan setelah fase ini selesai: Menyiapkan lingkungan dan pipeline (Phase 12). Tidak boleh dilakukan sebelum fase ini selesai: Menulis kode game-core atau menambah dependensi di luar kebijakan. |
## PHASE 12 — DEVELOPMENT ENVIRONMENT & CI/CD FOUNDATION
Memastikan lingkungan kerja dapat dipercaya sebelum ada fitur yang bergantung padanya.
### A. Objective
Menyiapkan lingkungan pengembangan yang dapat direproduksi, data awal untuk pengujian, perangkat pemeriksaan otomatis, dan pipeline integrasi berkelanjutan. Fase ini juga menetapkan Definition of Ready yang menahan implementasi fitur dimulai sebelum fondasinya siap.
### B. Mengapa Fase Ini Ada
Lingkungan yang tidak dapat dipercaya menghasilkan jam-jam yang habis untuk mengejar masalah yang bukan masalah kode. Isu port 5432 yang saat ini belum tuntas — ketika PostgreSQL bawaan WSL2 bersaing dengan kontainer Docker dan mengarahkan koneksi secara diam-diam — adalah contoh persis dari kelas masalah ini.
Tanpa lingkungan yang dapat direproduksi, kegagalan tidak dapat dibedakan antara bug kode dan kesalahan konfigurasi.
Tanpa data awal, setiap pengujian dimulai dari basis data kosong dan skenario nyata sulit diuji.
Tanpa pipeline, pemeriksaan hanya berjalan bila diingat.
Tanpa Definition of Ready, fitur mulai dikerjakan dengan requirement setengah jadi dan berakhir sebagai pekerjaan ulang.
### C. Entry Criteria
☐  Engineering Standards dan struktur repositori tersedia.
☐  Database Specification dan Migration Strategy tersedia.
☐  Keputusan kerangka pengujian sudah diambil di Phase 11.
### D. Inputs
Engineering Standards dan Repository Structure Specification.
Database Specification dan Migration Strategy.
Docker Compose yang sudah berjalan dengan postgres:16-alpine dan redis:7-alpine.
Daftar isu lingkungan yang belum tuntas, termasuk konflik port 5432.
Security Architecture — manajemen secrets dan keputusan OQ-010 dari Phase 9.
### E. Activities
Tuntaskan isu lingkungan yang tersisa terlebih dahulu. Untuk konflik port, tentukan satu sumber tunggal: nonaktifkan layanan PostgreSQL bawaan sistem dan jadikan Docker satu-satunya penyedia, lalu verifikasi dengan pemeriksaan port sebelum melanjutkan.
Dokumentasikan prosedur penyiapan lingkungan dari nol: prasyarat, langkah, verifikasi, dan gejala kegagalan yang umum. Uji dokumen ini dengan menjalankannya dari awal.
Tetapkan konfigurasi lingkungan: berkas contoh yang lengkap, validasi saat proses mulai, dan pesan kegagalan yang menyebutkan variabel mana yang kurang.
Bakukan Docker Compose: pemeriksaan kesehatan, volume bernama, pengikatan porta ke alamat lokal, dan versi citra yang dikunci agar perilaku tidak berubah diam-diam.
Siapkan tooling migrasi: perintah untuk membuat, menjalankan, dan memeriksa status migrasi; serta prosedur mengembalikan basis data ke keadaan bersih.
Siapkan seed data: kumpulan data awal yang merepresentasikan skenario nyata — beberapa pemain, item, resep, dan riwayat transaksi. Seed harus dapat dijalankan berulang tanpa menggandakan data.
Siapkan linting dan pemformatan yang berjalan otomatis dan menggagalkan pemeriksaan bila dilanggar.
Siapkan kerangka pengujian unit beserta struktur direktori dan konvensi penamaan berkas uji.
Siapkan pengujian integrasi dengan basis data nyata dalam kontainer terpisah, termasuk mekanisme membersihkan keadaan antar-uji.
Bangun pipeline CI: pasang dependensi, lint, uji unit, uji integrasi, dan pemindaian dependensi. Pipeline harus berjalan pada setiap perubahan.
Siapkan pemindaian keamanan dependensi dan tetapkan tindakan bila ditemukan kerentanan.
Tetapkan Definition of Ready untuk fitur: syarat yang harus dipenuhi sebelum implementasi boleh dimulai.
Verifikasi bahwa pipeline benar-benar gagal ketika seharusnya gagal, dengan sengaja memasukkan pelanggaran sementara.
Terapkan aturan kredensial CI/CD dari manajemen secrets Phase 9 sesuai keputusan OQ-010: kredensial deploy disimpan sebagai rahasia pipeline dan tidak pernah berada di repositori; pemisahan per lingkungan dan aturan rotasinya mengikuti keputusan OQ-010.
### F. Decision Points
| Keputusan | Pilihan yang Perlu Ditimbang | Rekomendasi & Alasan |
| Penyedia PostgreSQL lokal | Instalasi bawaan WSL2 vs kontainer Docker. | Docker saja. Dua penyedia pada porta yang sama menghasilkan kegagalan yang tidak menimbulkan pesan kesalahan dan sangat sulit didiagnosis. |
| Basis data pengujian | Basis data yang sama dengan pengembangan vs terpisah. | Terpisah. Pengujian integrasi harus bebas menghapus data tanpa menghancurkan data percobaan manual. |
| Cakupan pipeline CI | Hanya lint vs lint dan seluruh pengujian. | Seluruh pengujian. Pipeline yang tidak menjalankan pengujian hanya memberi rasa aman yang keliru. |
| Penguncian versi citra | Tag latest vs versi tetap. | Versi tetap. Tag bergerak membuat lingkungan berubah tanpa ada perubahan kode. |
| Pengujian terhadap Discord | Memanggil Discord sungguhan vs lapisan tiruan. | Lapisan tiruan pada pengujian otomatis; verifikasi manual pada server pengembangan terpisah. |
| Penutupan isu port 5432 Verifikasi dianggap selesai hanya bila ketiga hal ini benar: pemeriksaan porta menunjukkan satu-satunya pendengar pada 5432 adalah proses Docker; layanan PostgreSQL bawaan sistem berstatus nonaktif dan tidak menyala otomatis setelah mesin dinyalakan ulang; dan koneksi dari aplikasi maupun dari peramban basis data menunjukkan skema yang sama persis. Selama salah satu belum terbukti, Gate 7 tidak boleh dinyatakan GO. |
### G. AI Role
Menyusun dokumen penyiapan lingkungan berdasarkan konfigurasi yang ada.
Menyusun konfigurasi pipeline dan skrip pemeriksaan.
Menyusun skrip seed data yang idempoten.
Mendiagnosis gejala kegagalan lingkungan dan mengusulkan langkah verifikasi, bukan hanya langkah perbaikan.
### H. Human Role
Menjalankan dan memverifikasi setiap langkah penyiapan secara nyata. Dokumen yang belum pernah dijalankan bukan dokumen yang terbukti.
Memutuskan cakupan pipeline dan menerima waktu tunggu yang ditimbulkannya.
Menyatakan isu lingkungan sebagai tertutup hanya setelah verifikasi, bukan setelah gejalanya hilang.
Menyetujui Definition of Ready.
### I. Mode & Reasoning Level yang Disarankan
| Aktivitas | Mode | Reasoning Level | Alasan |
| Penyiapan Docker, migrasi, dan seed | Lingkungan coding agent | Medium | Pekerjaan yang harus benar-benar dijalankan, bukan hanya dirancang. |
| Konfigurasi pipeline CI | Lingkungan coding agent | Medium | Memerlukan iterasi sampai pipeline benar-benar berjalan. |
| Diagnosis masalah lingkungan | Chat — deep reasoning | High | Gejala sering menyesatkan; memerlukan penalaran sebab-akibat. |
| Penulisan Definition of Ready | Chat — deep reasoning | Medium | Kelengkapan menentukan efektivitasnya. |
| Dokumen penyiapan lingkungan | Mode dokumen panjang | Light | Strukturisasi langkah yang sudah terbukti. |
### J. AI Prompt
| PERAN Kamu adalah developer experience engineer. Kamu boleh menulis konfigurasi, skrip bantu, dan berkas pipeline.   OBJECTIVE Menyiapkan lingkungan pengembangan yang dapat direproduksi dan pipeline CI untuk Onee-sama, serta menyusun Definition of Ready.   INPUT DOCUMENTS [ATTACH ENGINEERING STANDARDS DAN REPOSITORY STRUCTURE] [ATTACH DATABASE SPECIFICATION DAN MIGRATION STRATEGY] [ATTACH DOCKER COMPOSE YANG SUDAH ADA] [ATTACH DAFTAR ISU LINGKUNGAN YANG BELUM TUNTAS] [ATTACH SECURITY ARCHITECTURE — MANAJEMEN SECRETS DAN KEPUTUSAN OQ-010]   CONSTRAINTS - Lingkungan: WSL2 Ubuntu, Docker Desktop, Node.js, Drizzle ORM. - PostgreSQL dan Redis hanya boleh disediakan oleh Docker; instalasi bawaan sistem   harus dinonaktifkan. - Versi citra dikunci, tidak memakai tag bergerak. - Pengujian otomatis tidak boleh memanggil Discord sungguhan.   TASKS 1. Tulis prosedur penyiapan lingkungan dari nol, lengkap dengan langkah verifikasi    untuk setiap tahap dan gejala kegagalan yang umum. 2. Berikan langkah verifikasi khusus untuk memastikan hanya ada satu penyedia    PostgreSQL pada porta 5432, termasuk setelah mesin dinyalakan ulang. 3. Bakukan Docker Compose: pemeriksaan kesehatan, volume bernama, pengikatan porta    lokal, versi tetap. 4. Susun skrip seed data yang idempoten dan merepresentasikan skenario nyata. 5. Susun konfigurasi lint dan pemformat yang menggagalkan pemeriksaan bila dilanggar. 6. Susun struktur pengujian unit dan integrasi, termasuk mekanisme pembersihan    keadaan antar-uji. 7. Susun pipeline CI: pasang, lint, uji unit, uji integrasi, pindai dependensi. 8. Susun Definition of Ready untuk fitur. 9. Usulkan cara membuktikan bahwa pipeline benar-benar gagal ketika seharusnya gagal. 10. Terapkan aturan kredensial CI/CD sesuai keputusan OQ-010 dan manajemen secrets     Phase 9; kredensial tidak boleh berada di repositori.   OUTPUT FORMAT Markdown untuk prosedur; blok kode untuk konfigurasi dan perintah. Perintah terminal harus siap disalin dan dijalankan.   VALIDATION REQUIREMENTS - Setiap langkah penyiapan harus disertai cara memverifikasi keberhasilannya. - Pipeline harus dapat dijalankan pada mesin bersih.   PROHIBITION Jangan mengasumsikan keadaan mesin saya. Bila sebuah langkah bergantung pada kondisi yang tidak diketahui, sertakan perintah pemeriksaannya lebih dulu. Informasi yang tidak tersedia pada dokumen terlampir ditulis sebagai OPEN QUESTION, bukan diasumsikan atau diisi dengan tebakan. |
### K. Validation Checklist
☐  Prosedur penyiapan lingkungan telah dijalankan dari awal dan berhasil.
☐  Hanya ada satu penyedia PostgreSQL pada porta 5432, terverifikasi termasuk setelah mesin dinyalakan ulang.
☐  Docker Compose memakai versi citra tetap dan memiliki pemeriksaan kesehatan.
☐  Migrasi dapat dijalankan dari basis data kosong sampai keadaan terkini tanpa kesalahan.
☐  Seed data dapat dijalankan berulang tanpa menggandakan data.
☐  Lint dan pemformat menggagalkan pemeriksaan ketika aturan dilanggar.
☐  Pengujian unit dan integrasi dapat dijalankan dengan satu perintah.
☐  Pipeline CI berjalan pada setiap perubahan dan mencakup lint, uji, dan pemindaian dependensi.
☐  Pipeline terbukti gagal ketika sengaja dilanggar.
☐  Definition of Ready disetujui dan tertulis.
### L. Deliverables
| Deliverable | Document ID | Status Minimal untuk Lolos Gate |
| Environment Setup Runbook | OS-ENV-001 | Terbukti dijalankan dari nol |
| Docker & Migration Tooling Specification | OS-ENV-002 | Approved 1.0 |
| Seed Data Specification | OS-ENV-003 | Approved 1.0 |
| CI Pipeline Configuration | OS-CI-001 | Berjalan dan terbukti gagal saat dilanggar |
| Definition of Ready | OS-DOR-001 | Approved 1.0 |
### M. Source of Truth Impact
Dibuat: Environment Setup Runbook menjadi authoritative untuk penyiapan lingkungan. Definition of Ready menjadi authoritative untuk pertanyaan “fitur ini boleh mulai dikerjakan atau belum”.
Diperbarui: Engineering Standards diperbarui bila penyiapan mengungkap standar yang tidak dapat ditegakkan secara otomatis.
Authoritative source: Engineer.
### N. Risks / Anti-Patterns
| Anti-Pattern | Mengapa Berbahaya | Cara Menghindari |
| Dua penyedia basis data pada satu porta | Koneksi diarahkan diam-diam ke tempat yang salah tanpa pesan kesalahan. | Nonaktifkan yang bawaan sistem dan verifikasi dengan pemeriksaan porta. |
| Runbook yang belum pernah dijalankan | Ia akan gagal tepat ketika paling dibutuhkan. | Jalankan dari nol sebelum dinyatakan selesai. |
| Tag citra bergerak | Lingkungan berubah tanpa ada perubahan kode. | Kunci versi dan naikkan secara sadar. |
| CI tanpa pengujian | Memberi rasa aman tanpa memberi jaminan. | Sertakan uji unit dan integrasi sejak pipeline pertama. |
| Seed data tidak idempoten | Menjalankan dua kali merusak keadaan dan membuang waktu. | Rancang seed agar aman dijalankan berulang. |
| Fitur dimulai tanpa Definition of Ready | Pekerjaan ulang yang mahal karena requirement ternyata belum lengkap. | Jadikan DoR sebagai syarat formal sebelum implementasi. |
### O. Exit Criteria
☐  Seluruh isu lingkungan yang diketahui tertutup dan terverifikasi.
☐  Environment Setup Runbook terbukti dapat dijalankan dari nol.
☐  Docker Compose baku dengan versi tetap dan pemeriksaan kesehatan.
☐  Migrasi dan seed data berjalan andal.
☐  Lint, uji unit, dan uji integrasi berjalan dengan satu perintah.
☐  Pipeline CI aktif dan terbukti gagal saat aturan dilanggar.
☐  Pemindaian dependensi aktif.
☐  Definition of Ready disetujui.
☐  OQ-010 ditutup dan aturannya diterapkan pada pipeline.
### P. Exit Gate
Gate 7 — Development Ready (ditutup di sini). Ini adalah gate terakhir sebelum kode fitur boleh ditulis.
| Status | Syarat |
| GO | Lingkungan terverifikasi, pipeline berjalan dan terbukti efektif, Definition of Ready disetujui, dan seluruh deliverable Phase 5 hingga 11 mencapai Status Minimal pada bagian L fasenya (“Approved 1.0” pada bagian L berarti baseline). |
| GO WITH CONDITIONS | Pengujian integrasi masih terbatas pada satu modul, dengan rencana perluasan tertulis dan tenggat sebelum Phase 14 dimulai. |
| NO-GO | Isu lingkungan masih terbuka, pipeline tidak menjalankan pengujian, atau ada deliverable Phase 5 hingga 11 yang belum mencapai Status Minimal pada bagian L fasenya. |
### Q. Next Phase Handoff
Lingkungan yang terverifikasi diteruskan ke Phase 13 sebagai tempat implementasi fondasi.
Definition of Ready diteruskan ke Phase 14 sebagai penjaga gerbang setiap fitur.
Pipeline CI diteruskan ke Phase 15 dan 16 sebagai dasar otomasi pengujian dan rilis.
Seed data diteruskan ke Phase 15 sebagai bahan pengujian skenario.
| Batas Fase 12 Boleh dilakukan setelah fase ini selesai: Mengimplementasikan fondasi platform (Phase 13). Tidak boleh dilakukan sebelum fase ini selesai: Menulis kode fitur gameplay dalam bentuk apa pun. |
## PHASE 13 — CORE PLATFORM IMPLEMENTATION
Membangun fondasi yang akan dipakai setiap fitur, sebelum fitur pertama dibangun.
### A. Objective
Mengimplementasikan lapisan fondasi Onee-sama: konfigurasi, log, akses basis data, identitas pemain, dompet dan ledger, inventory, layanan transaksi, mesin cooldown, permission, audit logging, kerangka command Discord, dan kerangka worker. Belum ada gameplay yang dibangun di fase ini.
### B. Mengapa Fase Ini Ada
Bila fondasi dibangun bersamaan dengan fitur pertama, ia akan berbentuk sesuai kebutuhan fitur itu saja, dan fitur kedua akan memaksa penulisan ulang. Membangun fondasi lebih dulu juga membuat setiap fitur berikutnya jauh lebih cepat — sebagian besar pekerjaan fitur menjadi sekadar merangkai layanan yang sudah ada.
Layanan transaksi yang dibangun belakangan berarti fitur awal memiliki pola transaksi sendiri-sendiri, dan konsistensi ekonomi tidak dapat dijamin.
Audit logging yang ditambahkan belakangan berarti periode awal tidak memiliki jejak, tepat ketika eksploit paling mungkin ditemukan.
Permission yang ditambahkan belakangan menuntut perubahan pada setiap command yang sudah ada.
Mesin cooldown yang tersebar di tiap fitur akan memiliki perilaku berbeda-beda pada kasus tepi.
### C. Entry Criteria
☐  Gate 7 berstatus GO.
☐  Architecture Document, Database Specification, Internal Service Contract, Permission Matrix, dan Engineering Standards seluruhnya berstatus baseline.
☐  Lingkungan pengembangan terverifikasi dan pipeline CI berjalan.
☐  Definition of Ready dan Definition of Done disetujui.
### D. Inputs
Concurrency & Transaction Design dari Phase 6.
Internal Service Contract dan Error Code Catalogue dari Phase 8.
Permission Matrix dan Audit Logging Specification dari Phase 9.
Command Catalogue dari Phase 10 untuk bentuk kerangka command.
Engineering Standards dari Phase 11.
Security Architecture dan OpenAPI (OS-API-002) — untuk fondasi web admin (§E.16).
### E. Activities
Tetapkan urutan ketergantungan implementasi dan patuhi: konfigurasi → log → akses basis data → identitas pemain → audit → dompet dan ledger → layanan transaksi → inventory → cooldown → permission → kerangka command → kerangka worker.
Implementasikan modul konfigurasi: pembacaan sekali, validasi skema, kegagalan cepat dengan pesan yang menyebutkan variabel yang kurang.
Implementasikan log terstruktur sesuai standar Phase 11, termasuk pengenal korelasi yang mengikat seluruh catatan dari satu interaksi.
Implementasikan lapisan akses basis data: klien, pengelolaan koneksi, dan pembungkus transaksi yang menjadi satu-satunya cara membuka transaksi di seluruh sistem.
Implementasikan identitas pemain: pembuatan otomatis saat interaksi pertama, pemetaan Discord ID ke identitas internal, dan penanganan pemain yang keluar dari server.
Implementasikan audit service lebih dulu daripada dompet, sehingga tidak ada mutasi nilai yang sempat terjadi tanpa jejak.
Implementasikan dompet dan ledger: mutasi hanya melalui satu jalur, penulisan ledger dalam transaksi yang sama, constraint non-negatif ditegakkan basis data, dan kunci idempotensi diberlakukan.
Implementasikan transaction service: pembungkus yang menjamin batas transaksi, urutan penguncian yang konsisten, dan penanganan kegagalan sesuai desain Phase 6.
Implementasikan inventory service: penambahan, pengurangan, pemeriksaan kapasitas, dan penumpukan item sesuai keputusan Phase 6.
Implementasikan cooldown engine menggunakan waktu basis data sebagai sumber tunggal, dengan pemeriksaan dan penetapan dalam satu operasi atomik.
Implementasikan permission service berdasarkan Permission Matrix, dengan pemeriksaan yang dilakukan di adapter sebelum logika domain dipanggil.
Implementasikan kerangka command Discord: pendaftaran command, penguraian parameter, pemeriksaan permission, penanganan penundaan respons, pemanggilan service, pemformatan hasil, dan penanganan kesalahan terpusat yang menerjemahkan kode kesalahan menjadi pesan dari katalog.
Implementasikan kerangka worker dan scheduler: konsumen antrian yang idempoten, penanganan kegagalan, batas percobaan ulang, dan pemulihan setelah proses dimulai ulang, dengan sumber kunci idempotensi sesuai Concurrency & Transaction Design (Phase 6 §E.10).
Tulis pengujian unit dan integrasi untuk setiap komponen fondasi, dengan perhatian khusus pada pengujian bersamaan untuk dompet dan cooldown.
Lakukan uji beban ringan pada jalur mutasi saldo untuk membuktikan bahwa penguncian dan idempotensi bekerja di bawah permintaan bersamaan.
Implementasikan fondasi web admin sesuai OQ-005 dan OQ-007: autentikasi Discord OAuth2 dengan sesi berumur pendek, kerangka route admin yang memeriksa permission sebelum memanggil game-core, perlindungan CSRF dan header keamanan sesuai Security Architecture, serta pencatatan audit untuk setiap aksi admin.
### F. Decision Points
| Keputusan | Pilihan yang Perlu Ditimbang | Rekomendasi & Alasan |
| Cara membuka transaksi | Bebas di setiap service vs satu pembungkus terpusat. | Satu pembungkus terpusat. Ini satu-satunya cara memastikan setiap operasi ekonomi benar-benar berada dalam batas transaksi. |
| Tempat pemeriksaan permission | Di dalam domain vs di adapter. | Di adapter, sebelum domain dipanggil. Domain tetap memeriksa aturan bisnis, tetapi tidak perlu mengenal konsep peran. |
| Penyimpanan cooldown | Redis vs PostgreSQL. | PostgreSQL, karena cooldown adalah bagian dari keadaan permainan yang tidak boleh hilang. Redis boleh menjadi cache baca. |
| Idempotensi command | Berdasarkan ID interaksi Discord vs kunci yang dibuat sendiri. | ID interaksi Discord, karena ia unik secara alami dan tersedia tanpa koordinasi tambahan. |
| Penanganan kesalahan di command | Per command vs terpusat. | Terpusat. Penanganan per command menghasilkan pesan yang tidak konsisten dan kebocoran detail teknis. |
### G. AI Role
Menghasilkan implementasi komponen fondasi berdasarkan spesifikasi, mengikuti Engineering Standards.
Menghasilkan pengujian unit dan integrasi, termasuk pengujian bersamaan yang biasanya terlewat.
Menelaah kode hasil sendiri terhadap review checklist pada sesi terpisah.
Mengusulkan skenario kegagalan yang belum diuji.
### H. Human Role
Memverifikasi bahwa kode yang dihasilkan benar-benar sesuai spesifikasi, bukan sekadar berjalan.
Membaca dan memahami kode fondasi. Fondasi yang tidak dipahami akan menjadi kotak hitam yang menghambat seluruh fase berikutnya.
Menjalankan pengujian bersamaan secara nyata dan memeriksa hasilnya, bukan mempercayai laporan.
Menyatakan setiap komponen fondasi selesai berdasarkan Definition of Done.
### I. Mode & Reasoning Level yang Disarankan
| Aktivitas | Mode | Reasoning Level | Alasan |
| Implementasi komponen fondasi | Lingkungan coding agent | Medium–High | Pekerjaan lintas berkas yang perlu dijalankan dan diuji langsung. |
| Desain layanan transaksi dan penguncian | Chat — deep reasoning | Extra High | Kesalahan di sini merusak seluruh integritas ekonomi. |
| Penulisan pengujian bersamaan | Lingkungan coding agent | High | Memerlukan pemahaman mendalam tentang kondisi balapan. |
| Review kode fondasi | Chat — deep reasoning | High | Dilakukan pada sesi terpisah agar tidak membenarkan keputusan sendiri. |
| Uji beban ringan | Lingkungan coding agent | Medium | Bukti empiris lebih bernilai daripada argumen. |
### J. AI Prompt
| PERAN Kamu adalah backend engineer yang mengimplementasikan fondasi sistem transaksional.   OBJECTIVE Mengimplementasikan komponen fondasi "[NAMA KOMPONEN]" Onee-sama sesuai spesifikasi, beserta pengujiannya.   INPUT DOCUMENTS [ATTACH INTERNAL SERVICE CONTRACT — BAGIAN KOMPONEN INI] [ATTACH DATABASE SPECIFICATION DAN CONCURRENCY DESIGN] [ATTACH ENGINEERING STANDARDS] [ATTACH ERROR CODE CATALOGUE] [ATTACH KODE KOMPONEN YANG SUDAH ADA]   CONSTRAINTS - Ikuti struktur direktori dan coding standards yang terlampir; jangan membuat pola baru. - game-core tidak boleh mengimpor discord.js. - Seluruh mutasi saldo melalui pembungkus transaksi terpusat dan menulis ledger dalam   transaksi yang sama. - Gunakan waktu basis data untuk seluruh cooldown dan kedaluwarsa. - Jangan menambah dependensi baru tanpa menyebutkan alasan dan meminta persetujuan. - Jangan mengubah skema basis data; bila diperlukan, ajukan sebagai Change Request.   TASKS 1. Implementasikan komponen sesuai kontrak terlampir. 2. Tulis pengujian unit untuk seluruh jalur, termasuk jalur kegagalan. 3. Tulis pengujian integrasi terhadap basis data nyata. 4. Untuk komponen yang menyentuh saldo atau cooldown, tulis pengujian bersamaan yang    membuktikan bahwa dua permintaan simultan hanya menghasilkan satu efek. 5. Daftarkan setiap asumsi yang kamu buat selama implementasi. 6. Daftarkan bagian kontrak yang tidak jelas sebagai OPEN QUESTION, dan jangan    mengisinya dengan tebakan.   OUTPUT FORMAT Kode lengkap per berkas, disertai penjelasan singkat keputusan implementasi.   VALIDATION REQUIREMENTS - Seluruh pengujian harus lulus. - Tunjukkan bagaimana idempotensi dijamin. - Tunjukkan bagaimana kondisi balapan dicegah.   PROHIBITION Jangan mengubah aturan permainan. Jangan melewati pemeriksaan permission. Jangan menulis angka ekonomi yang tidak berasal dari Economy Design Document. |
### K. Validation Checklist
☐  Setiap komponen fondasi sesuai dengan Internal Service Contract.
☐  game-core tidak memiliki ketergantungan pada discord.js, dibuktikan oleh aturan lint.
☐  Seluruh mutasi saldo melalui satu jalur dan menulis ledger dalam transaksi yang sama.
☐  Pengujian bersamaan membuktikan dua permintaan simultan hanya menghasilkan satu efek.
☐  Cooldown memakai waktu basis data dan pemeriksaannya atomik.
☐  Permission diperiksa di adapter sebelum domain dipanggil.
☐  Fondasi web admin memeriksa permission sebelum memanggil game-core, menerapkan perlindungan CSRF dan header keamanan, dan mencatat audit untuk setiap aksi admin.
☐  Audit log tercatat untuk seluruh mutasi nilai.
☐  Penanganan kesalahan terpusat dan memakai kode dari Error Code Catalogue.
☐  Worker bersifat idempoten dan pulih dengan benar setelah proses dimulai ulang.
☐  Seluruh pengujian lulus di pipeline CI.
☐  Setiap komponen memenuhi Definition of Done, termasuk dokumentasinya.
### L. Deliverables
| Deliverable | Status Minimal untuk Lolos Gate |
| Modul konfigurasi tervalidasi | Selesai dan teruji |
| Log terstruktur dengan pengenal korelasi | Selesai dan teruji |
| Lapisan akses basis data dan pembungkus transaksi | Selesai, teruji, termasuk pengujian bersamaan |
| Player identity service | Selesai dan teruji |
| Audit service | Selesai dan teruji |
| Wallet, ledger, dan transaction service | Selesai, teruji, uji beban ringan lulus |
| Inventory service | Selesai dan teruji |
| Cooldown engine | Selesai, teruji, termasuk pengujian bersamaan |
| Permission service | Selesai dan teruji |
| Kerangka command Discord | Selesai, teruji dengan lapisan tiruan |
| Kerangka worker dan scheduler | Selesai dan teruji |
| Fondasi web admin (Discord OAuth2 dan sesi berumur pendek, route admin dengan pemeriksaan permission, CSRF dan header keamanan, audit setiap aksi admin) | Selesai dan teruji |
| Dokumentasi modul fondasi | Diperbarui sesuai kode |
### M. Source of Truth Impact
Dibuat: tidak ada dokumen Source of Truth baru; fase ini menghasilkan implementasi.
Diperbarui: Architecture Document diperbarui bila implementasi mengungkap komponen yang perlu dipecah. Database Specification diperbarui melalui migrasi bernomor bila ada perubahan. Technical Debt Register bertambah untuk setiap kompromi yang diambil.
Authoritative source: spesifikasi tetap authoritative terhadap kode. Bila kode menyimpang, kode yang diperbaiki — kecuali penyimpangan itu diajukan dan disetujui sebagai Change Request.
### N. Risks / Anti-Patterns
| Anti-Pattern | Mengapa Berbahaya | Cara Menghindari |
| Membangun fitur sambil membangun fondasi | Fondasi berbentuk sesuai satu fitur dan harus ditulis ulang untuk fitur kedua. | Patuhi urutan ketergantungan; fitur menunggu sampai Phase 14. |
| Menerima kode AI yang berjalan tanpa membacanya | Fondasi menjadi kotak hitam dan setiap masalah berikutnya sulit didiagnosis. | Baca dan pahami setiap komponen fondasi sebelum menyatakannya selesai. |
| Audit ditambahkan setelah dompet | Ada periode ketika mutasi terjadi tanpa jejak. | Bangun audit service lebih dulu. |
| Cooldown memakai waktu proses | Menjadi tidak konsisten begitu ada lebih dari satu proses. | Gunakan waktu basis data sejak awal. |
| Pengujian bersamaan dilewati | Kelas bug paling mahal tidak pernah terdeteksi sebelum produksi. | Jadikan pengujian bersamaan sebagai syarat exit untuk dompet dan cooldown. |
| Kompromi teknis tidak dicatat | Utang teknis menumpuk tanpa terlihat. | Catat setiap kompromi ke Technical Debt Register saat terjadi. |
### O. Exit Criteria
☐  Seluruh komponen fondasi selesai dan memenuhi Definition of Done.
☐  Pengujian unit dan integrasi lulus di pipeline CI.
☐  Pengujian bersamaan untuk dompet dan cooldown lulus.
☐  Uji beban ringan pada jalur mutasi saldo lulus.
☐  Aturan lapisan tidak dilanggar, dibuktikan oleh pemeriksaan otomatis.
☐  Audit log tercatat untuk seluruh mutasi nilai.
☐  Technical Debt Register diperbarui untuk setiap kompromi.
☐  Dokumentasi modul fondasi selaras dengan kode.
### P. Exit Gate
Gate 8 — MVP Feature Complete (bagian pertama). Gate 8 ditutup setelah Phase 14.
| Status | Syarat |
| GO | Seluruh komponen fondasi selesai, teruji, dan aturan lapisan terbukti tidak dilanggar. |
| GO WITH CONDITIONS | Kerangka worker masih minimal dan hanya mendukung satu jenis pekerjaan, dengan catatan utang teknis dan rencana perluasan sebelum fitur yang membutuhkannya dibangun. |
| NO-GO | Ada mutasi saldo di luar jalur terpusat, atau pengujian bersamaan belum ada, atau audit belum mencatat seluruh mutasi. |
### Q. Next Phase Handoff
Seluruh layanan fondasi diteruskan ke Phase 14 sebagai blok bangunan fitur.
Pola implementasi yang terbentuk diteruskan sebagai contoh rujukan agar fitur berikutnya konsisten.
Technical Debt Register diteruskan ke Phase 18.
Hasil uji beban diteruskan ke Phase 15 sebagai garis dasar perbandingan.
| Batas Fase 13 Boleh dilakukan setelah fase ini selesai: Membangun fitur sebagai irisan vertikal (Phase 14). Tidak boleh dilakukan sebelum fase ini selesai: Mengimplementasikan gameplay, termasuk versi percobaan yang “nanti dirapikan”. |
## PHASE 14 — FEATURE IMPLEMENTATION
Membangun gameplay satu irisan vertikal pada satu waktu, masing-masing lengkap sampai dapat dimainkan.
### A. Objective
Mengimplementasikan fitur MVP Onee-sama sebagai rangkaian irisan vertikal. Setiap irisan dibangun lengkap — dari command Discord sampai basis data, termasuk pengujian dan dokumentasi — sebelum irisan berikutnya dimulai.
### B. Mengapa Fase Ini Ada
Membangun secara horizontal — seluruh command dulu, lalu seluruh logika, lalu seluruh basis data — menunda pembuktian sampai akhir. Irisan vertikal membuat setiap pekerjaan berakhir pada sesuatu yang benar-benar dapat dimainkan dan diuji.
Irisan vertikal mengungkap kesalahan integrasi lebih awal, ketika perbaikannya masih murah.
Setiap irisan yang selesai menambah kepercayaan dan momentum, yang penting pada proyek jangka panjang satu orang.
Urutan irisan yang mengikuti ketergantungan mencegah pekerjaan menunggu fitur yang belum ada.
### C. Entry Criteria
☐  Seluruh komponen fondasi Phase 13 selesai dan teruji.
☐  Definition of Ready terpenuhi untuk irisan yang akan dikerjakan.
☐  Economy Design Document tersedia sebagai sumber seluruh angka.
☐  Command Catalogue dan Message Catalogue tersedia.
### D. Inputs
MVP Scope Baseline dan urutan irisan vertikal.
SRS — requirement dan acceptance criteria untuk irisan terkait.
Economy Design Document — seluruh angka.
Command Catalogue dan Message & Error Copy Catalogue.
Abuse Scenario Catalogue (OS-SEC-005) — sumber subset skenario eksploit per irisan.
Web Admin UX Specification (OS-UX-004), OpenAPI (OS-API-002), Permission Matrix (OS-SEC-003), serta keputusan OQ-005/OQ-007 atau CR yang disetujui sebagai sumber requirement — untuk irisan web admin.
Layanan fondasi dari Phase 13.
### E. Activities
Tetapkan urutan irisan vertikal berdasarkan ketergantungan dan MVP Scope Baseline. Urutan acuan untuk irisan permainan: Player → Currency → Inventory → Job → Gathering (Miner) → Crafting (Blacksmith) → Equipment → Trading. Irisan web admin (MVP per OQ-005 dan OQ-007) ditempatkan sesuai ketergantungannya pada layanan fondasi, permission, dan audit log. Marketplace penuh mengikuti keputusan MVP Scope Baseline (Phase 4 §F). Gambling berstatus Post-MVP (OQ-006) dan bukan irisan MVP; pekerjaan desain atau implementasinya, di fase mana pun, baru boleh dimulai setelah OQ-003 ditutup dan angkanya final (lingkup dan langkah pembuka: Catatan Klarifikasi OQ-003/OQ-006, §15); sistem lanjutan lainnya mengikuti MVP Scope Baseline.
Untuk setiap irisan, jalankan mini-lifecycle berikut secara berurutan dan jangan melompatinya: Requirement → Design → Implementation → Unit Test → Integration Test → Abuse Subset Test → Review → Documentation → Acceptance.
Requirement: kumpulkan seluruh FR yang membentuk irisan, verifikasi Definition of Ready, dan pastikan seluruh angka tersedia di Economy Design Document.
Design: tetapkan operasi service yang dibutuhkan, perubahan basis data bila ada, dan alur interaksi. Perubahan skema selalu berupa migrasi bernomor.
Implementation: bangun dari dalam ke luar — domain lebih dulu, lalu adapter. Dengan begitu logika permainan dapat diuji sebelum ada command yang memanggilnya.
Unit Test: uji seluruh aturan irisan terhadap acceptance criteria, termasuk jalur kegagalan dan nilai batas.
Integration Test: uji irisan dari command sampai basis data menggunakan lapisan tiruan Discord dan basis data nyata. Lanjutkan dengan Abuse Subset Test: jalankan subset skenario Abuse Scenario Catalogue (OS-SEC-005) yang menyentuh irisan ini atau berinteraksi dengan irisan yang sudah selesai, termasuk uji bersamaan pada dompet, inventory, atau cooldown yang disentuh; catat skenario yang dijalankan beserta hasilnya. Subset ini tidak menggantikan pengujian seluruh katalog di Phase 15.
Review: jalankan review checklist pada sesi terpisah, dengan perhatian khusus pada kode hasil AI, penanganan transaksi, dan pemeriksaan permission.
Documentation: perbarui dokumen yang terdampak dan Requirement Traceability Matrix. Fitur tanpa pembaruan dokumen belum selesai.
Acceptance: uji secara manual di server pengembangan, lalu nyatakan irisan selesai berdasarkan Definition of Done.
Catat setiap kompromi teknis ke Technical Debt Register pada saat terjadi, bukan belakangan.
Setelah setiap irisan yang menyentuh ekonomi, jalankan ulang simulasi ekonomi dengan angka nyata dari kode untuk memeriksa apakah asumsi masih berlaku.
Tahan diri dari menambahkan fitur kecil yang tidak ada dalam scope. Ide baru masuk ke Idea Backlog.
### F. Decision Points
| Keputusan | Pilihan yang Perlu Ditimbang | Rekomendasi & Alasan |
| Urutan irisan | Berdasarkan ketergantungan vs berdasarkan ketertarikan. | Berdasarkan ketergantungan. Irisan yang dibangun sebelum prasyaratnya akan membutuhkan kode sementara yang jarang dibersihkan. |
| Besar satu irisan | Satu command vs satu sistem utuh. | Satu sistem utuh yang dapat dimainkan. Irisan yang terlalu kecil tidak membuktikan integrasi; yang terlalu besar menunda umpan balik. |
| Menangani permintaan perubahan saat implementasi | Langsung ubah vs catat dan lanjutkan. | Catat dan lanjutkan, kecuali perubahan itu memblokir. Perubahan di tengah implementasi adalah sumber utama pekerjaan setengah jadi. |
| Angka di dalam kode | Konstanta langsung vs konfigurasi terpusat. | Konfigurasi terpusat yang merujuk Economy Design Document, agar rebalancing tidak menuntut perubahan di banyak berkas. |
| Fitur yang ternyata lebih rumit dari perkiraan | Paksakan selesai vs kembalikan ke desain. | Kembalikan ke desain. Implementasi yang dipaksakan di atas desain yang keliru menghasilkan utang yang mahal. |
### G. AI Role
Mengimplementasikan irisan berdasarkan requirement dan layanan fondasi yang sudah ada.
Menghasilkan pengujian dari acceptance criteria secara langsung.
Menelaah kode terhadap review checklist pada sesi terpisah.
Menandai bagian requirement yang tidak lengkap alih-alih mengisinya dengan asumsi.
Memeriksa apakah implementasi menyentuh dokumen yang perlu diperbarui.
### H. Human Role
Memverifikasi bahwa implementasi sesuai aturan permainan, bukan hanya lulus pengujian.
Melakukan uji terima manual di server pengembangan — rasa permainan tidak dapat diuji otomatis.
Menolak irisan yang belum memenuhi Definition of Done, termasuk bagian dokumentasinya.
Menjaga scope: ide baru masuk backlog, bukan masuk irisan yang sedang berjalan.
### I. Mode & Reasoning Level yang Disarankan
| Aktivitas | Mode | Reasoning Level | Alasan |
| Implementasi irisan | Lingkungan coding agent | Medium | Pekerjaan lintas berkas yang perlu dijalankan langsung. |
| Desain irisan yang kompleks | Chat — deep reasoning | High | Crafting dan marketplace menyentuh banyak invarian sekaligus. |
| Generasi pengujian dari acceptance criteria | Lingkungan coding agent | Medium | Pemetaan langsung dari kriteria ke kasus uji. |
| Review kode | Chat — deep reasoning | High | Sesi terpisah agar tidak membenarkan keputusan sendiri. |
| Pembaruan dokumen dan traceability | Mode dokumen panjang | Light | Pekerjaan strukturisasi. |
### J. AI Prompt
| PERAN Kamu adalah backend engineer yang mengimplementasikan satu irisan vertikal fitur.   OBJECTIVE Mengimplementasikan irisan "[NAMA IRISAN]" Onee-sama secara lengkap: domain, adapter Discord atau web admin, pengujian, dan pembaruan dokumen.   INPUT DOCUMENTS [ATTACH SRS — FR DAN ACCEPTANCE CRITERIA IRISAN INI] [ATTACH GDD — BAB TERKAIT (IRISAN PERMAINAN)] [ATTACH KEPUTUSAN OQ-005/OQ-007 ATAU CR YANG DISETUJUI (IRISAN WEB ADMIN)] [ATTACH OS-UX-004, OPENAPI, DAN PERMISSION MATRIX (IRISAN WEB ADMIN)] [ATTACH ECONOMY DESIGN DOCUMENT — ANGKA TERKAIT] [ATTACH COMMAND CATALOGUE DAN MESSAGE CATALOGUE] [ATTACH INTERNAL SERVICE CONTRACT] [ATTACH KODE FONDASI YANG SUDAH ADA] [ATTACH ABUSE SCENARIO CATALOGUE (OS-SEC-005)]   CONSTRAINTS - Gunakan layanan fondasi yang sudah ada; jangan membuat pola transaksi sendiri. - Seluruh angka harus berasal dari Economy Design Document; dilarang menebak angka. - Seluruh teks untuk pemain berasal dari Message Catalogue; dilarang menulis teks baru   langsung di kode. - Perubahan skema hanya melalui migrasi bernomor baru. - Ikuti Engineering Standards dan aturan lapisan.   TASKS 1. Ringkas requirement irisan ini dan konfirmasikan Definition of Ready terpenuhi.    Bila ada yang kurang, hentikan dan laporkan. 2. Rancang operasi domain yang dibutuhkan dan perubahan basis data bila ada. 3. Implementasikan domain terlebih dahulu, lalu adapter Discord atau web admin. 4. Tulis pengujian unit yang memetakan satu-satu ke acceptance criteria. 5. Tulis pengujian integrasi dari command sampai basis data. 6. Jalankan Abuse Subset Test: subset skenario OS-SEC-005 yang menyentuh irisan ini    atau berinteraksi dengan irisan yang sudah selesai; catat skenario dan hasilnya. 7. Jalankan review checklist terhadap hasilmu sendiri dan laporkan temuannya dengan jujur. 8. Daftarkan dokumen yang perlu diperbarui dan baris traceability matrix yang    perlu ditambahkan. 9. Daftarkan kompromi teknis yang kamu ambil, untuk dicatat sebagai utang teknis.   OUTPUT FORMAT Kode per berkas, lalu ringkasan: requirement yang dipenuhi, pengujian yang ditulis, dokumen yang perlu diperbarui, utang teknis yang muncul.   VALIDATION REQUIREMENTS - Setiap acceptance criteria harus memiliki pengujian yang memetakannya. - Seluruh pengujian harus lulus.   PROHIBITION Jangan menambah fitur di luar irisan ini. Jangan mengubah aturan permainan. Jangan menebak angka ekonomi. Informasi yang tidak tersedia pada dokumen terlampir ditulis sebagai OPEN QUESTION, bukan diasumsikan atau diisi dengan tebakan. |
### K. Validation Checklist
☐  Setiap acceptance criteria irisan memiliki pengujian yang memetakannya.
☐  Seluruh angka dalam kode dapat ditelusuri ke Economy Design Document.
☐  Seluruh teks untuk pemain berasal dari Message Catalogue.
☐  Seluruh mutasi nilai melalui layanan fondasi dan tercatat di audit log.
☐  Pemeriksaan permission ada pada setiap command atau route admin yang membutuhkannya.
☐  Pengujian unit dan integrasi lulus di pipeline CI.
☐  Abuse Subset Test untuk irisan ini telah dijalankan dan hasilnya tercatat.
☐  Review checklist dijalankan dan temuannya ditindaklanjuti.
☐  Dokumen terdampak dan Requirement Traceability Matrix diperbarui.
☐  Uji terima manual dilakukan dan hasilnya dicatat.
☐  Kompromi teknis tercatat di Technical Debt Register.
### L. Deliverables
| Deliverable per irisan | Status Minimal |
| Implementasi domain di game-core | Selesai dan teruji |
| Adapter Discord (command, komponen, format) | Selesai dan teruji |
| Adapter web admin (route, layar, permission) untuk irisan web admin | Selesai dan teruji |
| Migrasi basis data bila ada | Diterapkan dan dapat diulang dari nol |
| Pengujian unit dan integrasi | Lulus, terpetakan ke acceptance criteria |
| Catatan hasil Abuse Subset Test | Tercatat |
| Pembaruan dokumen terdampak | Selesai |
| Baris Requirement Traceability Matrix | Ditambahkan |
| Catatan uji terima manual | Tercatat |
| Entri Technical Debt bila ada | Tercatat |
### M. Source of Truth Impact
Dibuat: tidak ada dokumen Source of Truth baru.
Diperbarui: SRS diperbarui bila implementasi mengungkap requirement yang kurang; Database Specification diperbarui bersama migrasi; Economy Design Document diperbarui bila simulasi ulang menuntut penyesuaian angka; Requirement Traceability Matrix diperbarui pada setiap irisan.
Authoritative source: spesifikasi tetap di atas kode. Penyimpangan yang disengaja wajib melalui Change Request.
### N. Risks / Anti-Patterns
| Anti-Pattern | Mengapa Berbahaya | Cara Menghindari |
| Membangun horizontal | Integrasi baru diuji di akhir, ketika perbaikan paling mahal. | Selesaikan satu irisan sampai dapat dimainkan sebelum memulai berikutnya. |
| Angka ditulis langsung di kode | Rebalancing menuntut perubahan di banyak tempat dan dokumen menjadi tidak akurat. | Pusatkan angka dan rujuk Economy Design Document. |
| Menambah fitur kecil di tengah irisan | Irisan tidak pernah selesai dan scope bergerak diam-diam. | Catat ke Idea Backlog dan lanjutkan. |
| Dokumentasi ditunda sampai akhir | Tidak pernah dikerjakan, dan playbook kehilangan akurasinya. | Jadikan pembaruan dokumen bagian dari Definition of Done. |
| Menerima kode AI karena pengujian lulus | Pengujian yang ditulis AI bisa menguji perilaku yang salah dengan benar. | Verifikasi bahwa pengujian memetakan acceptance criteria, bukan sekadar lulus. |
| Simulasi ekonomi tidak dijalankan ulang | Angka nyata bergeser dari asumsi tanpa terdeteksi. | Jalankan ulang setelah setiap irisan yang menyentuh ekonomi. |
### O. Exit Criteria
☐  Seluruh irisan dalam MVP Scope Baseline selesai.
☐  Seluruh requirement MVP memiliki implementasi dan pengujian yang terpetakan.
☐  Seluruh pengujian lulus di pipeline CI.
☐  Requirement Traceability Matrix lengkap dari sumber requirement (aturan GDD, atau keputusan OQ-005/OQ-007 atau CR yang disetujui untuk web admin) sampai test case.
☐  Simulasi ekonomi dijalankan ulang dengan angka nyata dan hasilnya dapat diterima.
☐  Seluruh dokumen terdampak diperbarui.
☐  Technical Debt Register mutakhir.
☐  Uji terima manual selesai untuk seluruh irisan.
### P. Exit Gate
Gate 8 — MVP Feature Complete (ditutup di sini).
| Status | Syarat |
| GO | Seluruh irisan MVP selesai, pengujian lulus, traceability lengkap, dokumen mutakhir. |
| GO WITH CONDITIONS | Satu irisan non-kritis (misalnya achievement) ditunda ke Post-MVP melalui Change Request yang disetujui, tanpa memutus loop permainan. |
| NO-GO | Ada requirement MVP tanpa implementasi, pengujian gagal, atau traceability terputus. |
### Q. Next Phase Handoff
Seluruh fitur MVP diteruskan ke Phase 15 untuk verifikasi dan validasi menyeluruh.
Requirement Traceability Matrix diteruskan ke Phase 15 sebagai dasar penyusunan test matrix.
Technical Debt Register diteruskan ke Phase 18.
Hasil simulasi ekonomi terbaru diteruskan ke Phase 15 untuk validasi keseimbangan.
| Batas Fase 14 Boleh dilakukan setelah fase ini selesai: Menjalankan verifikasi dan validasi menyeluruh (Phase 15). Tidak boleh dilakukan sebelum fase ini selesai: Mengundang pemain di luar kelompok penguji, atau menyebarkan ke produksi. |
## PHASE 15 — VERIFICATION, VALIDATION, GAME BALANCING & QA
Membuktikan bahwa sistem membangun hal yang benar, dan membangunnya dengan benar.
### A. Objective
Memverifikasi bahwa implementasi sesuai spesifikasi dan memvalidasi bahwa hasilnya benar-benar merupakan permainan yang layak dimainkan. Fase ini mencakup pengujian fungsional, keamanan, beban, konkurensi, eksploit, simulasi ekonomi, dan uji terima pengguna.
### B. Mengapa Fase Ini Ada
Verifikasi menjawab “apakah dibangun dengan benar”; validasi menjawab “apakah yang dibangun benar”. Keduanya berbeda dan keduanya diperlukan. Sebuah ekonomi dapat lolos seluruh pengujian unit dan tetap tidak menyenangkan atau tetap dapat dieksploitasi.
Bug ekonomi yang lolos ke produksi tidak dapat diperbaiki hanya dengan memperbaiki kode — saldo yang sudah tercipta harus ditangani, dan setiap penanganan menyinggung pemain.
Eksploit hampir selalu ditemukan oleh pemain lebih cepat daripada oleh pengembang, kecuali dicari secara sengaja lebih dulu.
Masalah konkurensi hanya muncul di bawah beban; menemukannya setelah rilis berarti menemukannya bersama pemain.
Tanpa uji terima, permainan yang benar secara teknis bisa tetap membingungkan pada lima menit pertama.
### C. Entry Criteria
☐  Gate 8 berstatus GO; seluruh irisan MVP selesai.
☐  Requirement Traceability Matrix lengkap.
☐  Abuse Scenario Catalogue tersedia dari Phase 9.
☐  Kerangka simulasi ekonomi tersedia dari Phase 7.
### D. Inputs
SRS — seluruh acceptance criteria.
Requirement Traceability Matrix.
Abuse Scenario Catalogue dan Threat Register.
Economy Design Document dan kerangka simulasi.
UX Specification untuk pengujian alur interaksi.
### E. Activities
Susun Test Strategy: jenis pengujian, cakupan yang dituju, kriteria lulus, dan definisi cacat yang memblokir rilis.
Bangun Test Matrix yang memetakan setiap requirement ke test case, sehingga cakupan dapat diukur dan kekosongan terlihat.
Jalankan pengujian unit dan integrasi menyeluruh; perbaiki setiap kegagalan sebelum melanjutkan ke pengujian tingkat lebih tinggi.
Jalankan pengujian kontrak API terhadap OpenAPI untuk memastikan implementasi sesuai spesifikasi.
Jalankan pengujian interaksi Discord: setiap command, setiap tombol, setiap modal, termasuk komponen yang sudah kedaluwarsa dan interaksi yang dipicu pengguna lain.
Jalankan pengujian ujung ke ujung untuk alur lengkap: pemain baru sampai berhasil membuat barang pertama dan menjualnya.
Jalankan pengujian konkurensi: permintaan bersamaan pada dompet, cooldown, marketplace, dan crafting. Buktikan bahwa tidak ada efek ganda.
Jalankan pengujian eksploit berdasarkan Abuse Scenario Catalogue. Setiap skenario harus dibuktikan gagal, dan bukti kegagalannya dicatat. Pengujian ini mencakup seluruh katalog dan interaksi lintas-fitur skala penuh; subset yang sudah dijalankan per irisan di Phase 14 tidak menggantikannya.
Jalankan pengujian keamanan: otorisasi setiap endpoint, upaya peningkatan hak akses, pembatasan laju, dan kelengkapan audit log.
Jalankan pengujian beban pada tingkat yang realistis untuk target skala, lalu bandingkan dengan target NFR dari SRS.
Jalankan simulasi ekonomi dengan angka final dari kode, bukan dari dokumen, untuk periode setara 30, 90, dan 180 hari. Periksa pasokan mata uang, inflasi, dan distribusi kekayaan.
Jalankan pengujian regresi terhadap seluruh fitur setelah setiap perbaikan berdampak luas.
Jalankan uji terima pengguna dengan sekelompok kecil pemain nyata di server tertutup. Amati tempat mereka bingung, bukan hanya tempat mereka mengeluh.
Catat seluruh temuan dalam defect log dengan tingkat keparahan, dan tetapkan mana yang memblokir rilis.
### F. Decision Points
| Keputusan | Pilihan yang Perlu Ditimbang | Rekomendasi & Alasan |
| Kriteria cacat pemblokir | Semua cacat vs hanya yang menyentuh nilai dan keamanan. | Setiap cacat yang dapat menciptakan atau menghilangkan nilai secara keliru memblokir rilis tanpa pengecualian; cacat kosmetik tidak. |
| Target cakupan pengujian | Persentase baris kode vs cakupan requirement. | Cakupan requirement. Persentase baris dapat tinggi sementara aturan penting tidak teruji sama sekali. |
| Skala uji beban | Skala target vs beberapa kali lipatnya. | Beberapa kali lipat dari target, karena pertumbuhan komunitas jarang bertahap. |
| Jumlah penguji terima | Sendiri vs kelompok kecil. | Kelompok kecil. Pengembang tidak dapat mengalami kebingungan pemain baru karena sudah tahu jawabannya. |
| Menangani ketidakseimbangan ekonomi | Tunda rilis vs rilis dengan pemantauan ketat. | Tunda bila simulasi menunjukkan inflasi tak terkendali; angka yang salah jauh lebih sulit diperbaiki setelah pemain memilikinya. |
### G. AI Role
Menghasilkan test case dari acceptance criteria dan menandai requirement yang belum terjangkau pengujian.
Merancang skenario pengujian konkurensi dan beban.
Menjalankan skenario eksploit dari katalog dan melaporkan hasilnya secara jujur.
Menganalisis hasil simulasi ekonomi dan menunjukkan penyimpangan dari asumsi.
Menganalisis pola cacat untuk menemukan penyebab bersama, bukan hanya gejala.
### H. Human Role
Memutuskan cacat mana yang memblokir rilis.
Menjalankan dan mengamati uji terima pengguna. Kebingungan pemain adalah data yang tidak dapat dihasilkan AI.
Menilai apakah permainan terasa layak, bukan hanya benar.
Menyatakan Gate 9 sebagai GO.
### I. Mode & Reasoning Level yang Disarankan
| Aktivitas | Mode | Reasoning Level | Alasan |
| Penyusunan test matrix | Mode dokumen panjang | Medium | Pekerjaan pemetaan bervolume. |
| Desain pengujian konkurensi dan beban | Chat — deep reasoning | High | Memerlukan pemahaman mendalam tentang titik pertikaian. |
| Pengujian eksploit | Lingkungan coding agent | High | Harus benar-benar dijalankan, bukan dinalar. |
| Analisis hasil simulasi ekonomi | Chat — deep reasoning | High | Memerlukan interpretasi kuantitatif yang cermat. |
| Analisis akar penyebab cacat | Chat — deep reasoning | High | Memperbaiki gejala menghasilkan cacat yang sama dalam bentuk lain. |
### J. AI Prompt
| PERAN Kamu adalah QA engineer sekaligus penguji keamanan untuk sistem ekonomi permainan.   OBJECTIVE Menyusun dan menjalankan rencana verifikasi serta validasi Onee-sama untuk lingkup MVP.   INPUT DOCUMENTS [ATTACH SRS — ACCEPTANCE CRITERIA] [ATTACH REQUIREMENT TRACEABILITY MATRIX] [ATTACH ABUSE SCENARIO CATALOGUE DAN THREAT REGISTER] [ATTACH ECONOMY DESIGN DOCUMENT DAN SKRIP SIMULASI] [ATTACH KODE YANG SUDAH ADA]   CONSTRAINTS - Pengujian tidak boleh memanggil Discord sungguhan; gunakan lapisan tiruan. - Pengujian konkurensi harus berjalan terhadap basis data nyata. - Simulasi ekonomi harus memakai angka yang benar-benar ada di kode, bukan dari dokumen.   TASKS 1. Susun Test Matrix yang memetakan setiap requirement ke test case. Tandai    requirement yang belum terjangkau pengujian. 2. Rancang dan jalankan pengujian konkurensi untuk dompet, cooldown, crafting,    dan marketplace. Buktikan tidak ada efek ganda. 3. Jalankan setiap skenario pada Abuse Scenario Catalogue. Laporkan yang berhasil    dicegah dan yang tidak, apa adanya. 4. Rancang pengujian beban pada skala target dan beberapa kali lipatnya; bandingkan    hasilnya dengan NFR. 5. Jalankan simulasi ekonomi untuk periode 30, 90, dan 180 hari. Laporkan pasokan    mata uang, laju inflasi, dan distribusi kekayaan. 6. Susun defect log dengan tingkat keparahan dan usulkan mana yang memblokir rilis. 7. Lakukan analisis akar penyebab untuk cacat yang berulang.   OUTPUT FORMAT Markdown. Test Matrix dan defect log dalam bentuk tabel. Sertakan data hasil pengujian, bukan hanya kesimpulan.   VALIDATION REQUIREMENTS - Laporkan kegagalan apa adanya; jangan memperhalus hasil. - Setiap klaim keberhasilan harus disertai bukti berupa keluaran pengujian.   PROHIBITION Jangan mengubah kode produk untuk membuat pengujian lulus. Bila pengujian gagal, laporkan sebagai cacat. Informasi yang tidak tersedia pada dokumen terlampir ditulis sebagai OPEN QUESTION, bukan diasumsikan atau diisi dengan tebakan. |
### K. Validation Checklist
☐  Test Matrix lengkap dan tidak ada requirement MVP tanpa test case.
☐  Seluruh pengujian unit, integrasi, dan kontrak lulus.
☐  Pengujian konkurensi membuktikan tidak ada efek ganda pada dompet, cooldown, crafting, dan marketplace.
☐  Seluruh skenario pada Abuse Scenario Catalogue telah diuji dan hasilnya tercatat.
☐  Pengujian keamanan mencakup otorisasi setiap endpoint dan kelengkapan audit log.
☐  Hasil pengujian beban memenuhi NFR pada skala target.
☐  Simulasi ekonomi dijalankan dengan angka dari kode untuk tiga periode dan hasilnya dapat diterima.
☐  Uji terima pengguna dilakukan dan temuannya tercatat.
☐  Defect log lengkap dengan tingkat keparahan.
☐  Tidak ada cacat pemblokir yang tersisa.
### L. Deliverables
| Deliverable | Document ID | Status Minimal untuk Lolos Gate |
| Test Strategy | OS-QA-001 | Approved 1.0 |
| Test Matrix | OS-QA-002 | Lengkap untuk lingkup MVP |
| Concurrency & Load Test Report | OS-QA-003 | Selesai, memenuhi NFR |
| Exploit & Security Test Report | OS-QA-004 | Selesai, tanpa temuan pemblokir |
| Economy Simulation Report | OS-QA-005 | Selesai untuk 30/90/180 hari |
| User Acceptance Test Report | OS-QA-006 | Selesai |
| Defect Log | OS-QA-007 | Tanpa cacat pemblokir tersisa |
### M. Source of Truth Impact
Dibuat: Test Strategy dan Test Matrix menjadi authoritative untuk pertanyaan “fitur ini sudah diuji atau belum”.
Diperbarui: Economy Design Document diperbarui bila simulasi menuntut penyesuaian angka; Threat Register diperbarui dengan hasil pengujian; SRS diperbarui bila pengujian mengungkap requirement yang keliru.
Authoritative source: Reviewer/QA. Keputusan rilis tetap di tangan Product Owner.
### N. Risks / Anti-Patterns
| Anti-Pattern | Mengapa Berbahaya | Cara Menghindari |
| Mengukur cakupan dari baris kode | Angka tinggi tanpa jaminan aturan penting teruji. | Ukur cakupan requirement melalui Test Matrix. |
| Melewati pengujian eksploit | Pemain akan menemukannya lebih dulu. | Jadikan seluruh skenario katalog sebagai syarat exit. |
| Simulasi memakai angka dokumen | Yang diuji bukan sistem yang akan dirilis. | Ambil angka langsung dari kode atau konfigurasi. |
| Uji terima dilakukan sendiri | Kebingungan pemain baru tidak dapat dirasakan oleh pembuatnya. | Libatkan kelompok kecil pemain nyata. |
| Memperbaiki gejala cacat | Cacat yang sama muncul kembali dalam bentuk lain. | Lakukan analisis akar penyebab untuk cacat berulang. |
| Menurunkan standar karena ingin segera rilis | Cacat ekonomi yang lolos jauh lebih mahal daripada penundaan. | Tetapkan kriteria pemblokir sebelum pengujian dimulai, bukan sesudahnya. |
### O. Exit Criteria
☐  Test Matrix lengkap tanpa requirement yang tidak teruji.
☐  Seluruh pengujian otomatis lulus di pipeline CI.
☐  Laporan konkurensi dan beban memenuhi NFR.
☐  Seluruh skenario eksploit diuji dan tidak ada yang berhasil.
☐  Simulasi ekonomi menunjukkan hasil yang dapat diterima untuk tiga periode.
☐  Uji terima pengguna selesai dan temuan utama ditindaklanjuti.
☐  Tidak ada cacat pemblokir yang tersisa.
☐  Seluruh dokumen yang terdampak hasil pengujian sudah diperbarui.
### P. Exit Gate
Gate 9 — QA Approved.
| Status | Syarat |
| GO | Seluruh pengujian lulus, tidak ada eksploit yang berhasil, simulasi ekonomi dapat diterima, tidak ada cacat pemblokir. |
| GO WITH CONDITIONS | Cacat non-pemblokir tersisa dengan rencana perbaikan bertanggal, dan tidak satu pun menyentuh nilai atau keamanan. |
| NO-GO | Ada eksploit yang berhasil, ada cacat yang menyentuh nilai, atau simulasi menunjukkan inflasi tak terkendali. |
### Q. Next Phase Handoff
Laporan pengujian diteruskan ke Phase 16 sebagai bukti kesiapan rilis.
Hasil pengujian beban diteruskan ke Phase 17 sebagai dasar penetapan ambang peringatan.
Defect log yang tersisa diteruskan ke Phase 18 sebagai pekerjaan perbaikan berikutnya.
Hasil uji terima diteruskan ke Phase 18 sebagai masukan perbaikan pengalaman pemain.
| Batas Fase 15 Boleh dilakukan setelah fase ini selesai: Menyiapkan rilis produksi (Phase 16). Tidak boleh dilakukan sebelum fase ini selesai: Merilis ke produksi atau mengumumkan Onee-sama ke komunitas luas. |
## PHASE 16 — DEPLOYMENT & RELEASE ENGINEERING
Membuat rilis menjadi prosedur yang membosankan, bukan peristiwa yang menegangkan.
### A. Objective
Merancang dan membuktikan proses penyebaran Onee-sama ke produksi, termasuk penomoran versi, migrasi basis data, strategi meminimalkan waktu henti, prosedur pengembalian, dan catatan rilis. Keluaran utamanya adalah Deployment Runbook yang sudah terbukti dijalankan.
### B. Mengapa Fase Ini Ada
Rilis yang tidak memiliki prosedur akan dilakukan dengan cara yang sedikit berbeda setiap kali, dan perbedaan itulah yang menjadi sumber insiden. Pada sistem dengan uang permainan, rilis yang gagal di tengah migrasi dapat meninggalkan data dalam keadaan setengah jadi yang sulit dipulihkan.
Tanpa prosedur pengembalian, satu rilis yang bermasalah berarti waktu henti yang panjang di bawah tekanan.
Tanpa strategi migrasi yang aman, perubahan skema dapat mengunci tabel dan menghentikan permainan.
Tanpa penomoran versi, mustahil mengetahui versi mana yang sedang berjalan ketika terjadi masalah.
Tanpa catatan rilis, pemain tidak mengetahui apa yang berubah dan setiap perubahan terasa seperti bug.
### C. Entry Criteria
☐  Gate 9 berstatus GO.
☐  Migration Strategy dari Phase 6 tersedia.
☐  Manajemen secrets dari Phase 9 tersedia.
☐  Pipeline CI berjalan dan seluruh pengujian lulus.
### D. Inputs
Migration Strategy dan Database Specification.
Security Architecture — manajemen secrets dan pemisahan lingkungan.
Constraint infrastruktur: satu instance EC2 ARM/Graviton, Docker.
Konvensi commit dari Phase 11 sebagai bahan catatan rilis.
### E. Activities
Siapkan lingkungan produksi: instance EC2, Docker, jaringan, dan pembatasan akses. Pastikan citra kontainer kompatibel dengan arsitektur ARM — ini adalah sumber kegagalan yang umum ketika citra dibangun di mesin dengan arsitektur berbeda.
Siapkan lingkungan staging yang menyerupai produksi sedekat mungkin, meski dengan sumber daya lebih kecil. Staging yang terlalu berbeda dari produksi tidak membuktikan apa pun.
Tetapkan penomoran versi semantik dan mekanisme menyematkan versi ke dalam aplikasi sehingga dapat dibaca dari log dan pemeriksaan kesehatan.
Rancang proses rilis langkah demi langkah: pembekuan, pembuatan versi, pembangunan citra, penerapan migrasi, penyebaran, verifikasi, dan pengumuman.
Rancang strategi migrasi basis data yang aman: pisahkan perubahan yang menambah dari perubahan yang menghapus, terapkan perubahan penambahan lebih dulu, dan tunda penghapusan kolom sampai versi berikutnya. Pola ini menghilangkan sebagian besar kebutuhan waktu henti.
Rancang strategi waktu henti minimal: pemeriksaan kesehatan, pemulaian ulang yang tertib, dan pemberitahuan kepada pemain bila ada jeda.
Rancang prosedur pengembalian: cara mengembalikan versi aplikasi, cara menangani migrasi yang sudah diterapkan, dan batas waktu pengambilan keputusan untuk mengembalikan.
Rancang prosedur cadangan sebelum rilis: cadangan diambil dan diverifikasi sebelum migrasi apa pun dijalankan.
Tetapkan catatan rilis: format, sumber (konvensi commit dan Change Log), dan kanal pengumuman kepada pemain.
Pertimbangkan penanda fitur untuk fitur berisiko, sehingga fitur dapat dimatikan tanpa penyebaran ulang.
Lakukan gladi rilis di staging dari awal sampai akhir, termasuk satu kali latihan pengembalian. Runbook yang belum pernah diuji bukan runbook.
Tulis Deployment Runbook berdasarkan gladi yang benar-benar dijalankan, bukan berdasarkan rencana.
### F. Decision Points
| Keputusan | Pilihan yang Perlu Ditimbang | Rekomendasi & Alasan |
| Tempat membangun citra | Di mesin pengembangan vs di pipeline. | Di pipeline, dengan arsitektur target yang ditetapkan eksplisit. Membangun di mesin pengembangan berisiko menghasilkan citra dengan arsitektur yang salah. |
| Waktu penerapan migrasi | Bersamaan dengan penyebaran vs langkah terpisah sebelumnya. | Langkah terpisah sebelum penyebaran, dengan pola aditif lebih dulu. Memisahkan keduanya membuat kegagalan lebih mudah dikenali dan dipulihkan. |
| Pengembalian migrasi | Skrip pengembalian vs pemulihan dari cadangan. | Pola aditif membuat pengembalian aplikasi cukup tanpa mengembalikan skema. Pemulihan dari cadangan adalah pilihan terakhir karena data pemain sejak cadangan akan hilang. |
| Frekuensi rilis | Sering dan kecil vs jarang dan besar. | Sering dan kecil. Rilis besar menyulitkan penentuan penyebab ketika ada masalah. |
| Penanda fitur | Dipakai vs tidak. | Dipakai untuk fitur ekonomi berisiko. Kemampuan mematikan gambling tanpa menyebarkan ulang bernilai tinggi saat ada anomali. |
### G. AI Role
Menyusun skrip penyebaran dan konfigurasi pipeline rilis.
Menganalisis setiap migrasi untuk menemukan yang berpotensi mengunci tabel.
Menyusun draft Deployment Runbook dari langkah yang dijalankan saat gladi.
Menyusun catatan rilis dari riwayat commit.
### H. Human Role
Menjalankan gladi rilis secara nyata, termasuk latihan pengembalian.
Memutuskan jendela waktu rilis dan cara memberi tahu pemain.
Memutuskan batas waktu pengambilan keputusan untuk mengembalikan versi.
Menyatakan produksi siap.
### I. Mode & Reasoning Level yang Disarankan
| Aktivitas | Mode | Reasoning Level | Alasan |
| Penyiapan infrastruktur dan skrip rilis | Lingkungan coding agent | Medium | Harus dijalankan dan diverifikasi langsung. |
| Analisis risiko migrasi | Chat — deep reasoning | High | Migrasi yang mengunci tabel berakibat langsung pada pemain. |
| Desain prosedur pengembalian | Chat — deep reasoning | High | Harus benar pada saat paling tertekan. |
| Penulisan Deployment Runbook | Mode dokumen panjang | Medium | Strukturisasi langkah yang sudah terbukti. |
| Penyusunan catatan rilis | Chat — fast/general reasoning | Light | Ringkasan dari riwayat yang sudah ada. |
### J. AI Prompt
| PERAN Kamu adalah release engineer untuk aplikasi Node.js yang berjalan di Docker pada satu instance cloud.   OBJECTIVE Menyusun proses rilis Onee-sama dan Deployment Runbook, termasuk migrasi aman, waktu henti minimal, dan prosedur pengembalian.   INPUT DOCUMENTS [ATTACH MIGRATION STRATEGY DAN DATABASE SPECIFICATION] [ATTACH SECURITY ARCHITECTURE — MANAJEMEN SECRETS] [ATTACH DAFTAR MIGRASI YANG AKAN DITERAPKAN] [ATTACH KONFIGURASI DOCKER DAN PIPELINE YANG ADA]   CONSTRAINTS - Produksi: satu instance AWS EC2 ARM/Graviton dengan Docker. - Citra kontainer harus kompatibel dengan arsitektur ARM. - Tidak ada managed database; PostgreSQL dan Redis berjalan di instance yang sama. - Token bot produksi berbeda dari token pengembangan. - Cadangan wajib diambil dan diverifikasi sebelum migrasi apa pun.   TASKS 1. Rancang proses rilis langkah demi langkah dari pembekuan sampai verifikasi. 2. Analisis setiap migrasi terlampir: mana yang berpotensi mengunci tabel, dan    bagaimana mengubahnya menjadi pola aditif yang aman. 3. Rancang strategi waktu henti minimal termasuk pemeriksaan kesehatan dan    pemulaian ulang yang tertib. 4. Rancang prosedur pengembalian untuk aplikasi dan untuk skema, beserta batas waktu    pengambilan keputusan. 5. Rancang prosedur cadangan sebelum rilis dan cara memverifikasinya. 6. Tetapkan penomoran versi dan cara menyematkannya ke aplikasi. 7. Susun format catatan rilis dan cara menghasilkannya dari riwayat commit. 8. Susun skenario gladi rilis di staging, termasuk latihan pengembalian.   OUTPUT FORMAT Markdown untuk runbook; blok kode untuk perintah. Setiap langkah wajib disertai cara memverifikasi keberhasilannya dan tindakan bila gagal.   VALIDATION REQUIREMENTS - Setiap langkah harus dapat dijalankan oleh orang yang sedang panik pada pukul dua pagi. - Prosedur pengembalian harus dapat diselesaikan dalam batas waktu yang disebutkan.   PROHIBITION Jangan mengasumsikan adanya layanan terkelola atau anggaran tambahan. Informasi yang tidak tersedia pada dokumen terlampir ditulis sebagai OPEN QUESTION, bukan diasumsikan atau diisi dengan tebakan. |
### K. Validation Checklist
☐  Lingkungan produksi dan staging tersedia dan terpisah.
☐  Kredensial deploy produksi mengikuti keputusan OQ-010 dan manajemen secrets Phase 9, serta tidak berada di repositori.
☐  Citra kontainer terbukti berjalan pada arsitektur ARM.
☐  Proses rilis tertulis langkah demi langkah dengan verifikasi di setiap langkah.
☐  Seluruh migrasi mengikuti pola aditif atau memiliki analisis risiko tertulis.
☐  Prosedur cadangan sebelum rilis tertulis dan terbukti menghasilkan cadangan yang dapat dipulihkan.
☐  Prosedur pengembalian tertulis dan sudah dilatih minimal satu kali.
☐  Penomoran versi tersemat dan dapat dibaca dari pemeriksaan kesehatan.
☐  Format catatan rilis tertulis dan kanal pengumuman ditetapkan.
☐  Gladi rilis di staging berhasil dari awal sampai akhir.
☐  Deployment Runbook disusun dari gladi yang benar-benar dijalankan.
### L. Deliverables
| Deliverable | Document ID | Status Minimal untuk Lolos Gate |
| Deployment Runbook | OS-DEP-001 | Terbukti melalui gladi |
| Release Process & Versioning Standard | OS-DEP-002 | Approved 1.0 |
| Migration Safety Analysis | OS-DEP-003 | Selesai untuk seluruh migrasi |
| Rollback Procedure | OS-DEP-004 | Terbukti melalui latihan |
| Release Notes Template & Channel | OS-DEP-005 | Approved 1.0 |
### M. Source of Truth Impact
Dibuat: Deployment Runbook menjadi authoritative untuk prosedur rilis. Release Process menjadi authoritative untuk penomoran versi.
Diperbarui: Database Specification diperbarui bila analisis migrasi menuntut perubahan pendekatan; Security Architecture diperbarui bila penyiapan produksi mengungkap kebutuhan kontrol baru.
Authoritative source: Operator. Runbook diperbarui setiap kali sebuah rilis mengungkap langkah yang kurang.
### N. Risks / Anti-Patterns
| Anti-Pattern | Mengapa Berbahaya | Cara Menghindari |
| Rilis tanpa cadangan terverifikasi | Cadangan yang tidak pernah dipulihkan sering kali tidak dapat dipulihkan. | Verifikasi dengan pemulihan nyata, bukan dengan keberadaan berkas. |
| Migrasi destruktif bersamaan dengan penyebaran | Kegagalan di tengah meninggalkan data setengah jadi. | Gunakan pola aditif dan tunda penghapusan ke versi berikutnya. |
| Citra dibangun untuk arsitektur yang salah | Kontainer gagal berjalan di instance ARM saat rilis. | Bangun di pipeline dengan arsitektur target yang eksplisit. |
| Runbook yang belum pernah diuji | Akan gagal tepat saat dibutuhkan. | Lakukan gladi lengkap di staging termasuk pengembalian. |
| Tidak ada batas waktu keputusan pengembalian | Waktu habis untuk mencoba memperbaiki sambil pemain menunggu. | Tetapkan batas waktu sebelum rilis, bukan saat insiden. |
| Rilis besar dan jarang | Penyebab masalah sulit ditentukan. | Rilis kecil dan sering. |
### O. Exit Criteria
☐  Lingkungan produksi siap dan terverifikasi.
☐  Gladi rilis di staging berhasil, termasuk latihan pengembalian.
☐  Deployment Runbook selesai dan terbukti.
☐  Seluruh migrasi memiliki analisis keamanan.
☐  Prosedur cadangan terbukti menghasilkan pemulihan yang berhasil.
☐  Penomoran versi tersemat dan dapat diperiksa.
☐  Format dan kanal catatan rilis ditetapkan.
☐  Penanda fitur tersedia untuk fitur ekonomi berisiko.
### P. Exit Gate
Gate 10 — Production Ready (bagian pertama). Gate 10 ditutup bersama Phase 17.
| Status | Syarat |
| GO | Gladi rilis berhasil, runbook dan prosedur pengembalian terbukti, cadangan terverifikasi. |
| GO WITH CONDITIONS | Penanda fitur belum diterapkan pada seluruh fitur berisiko, asalkan fitur yang belum tercakup dapat dinonaktifkan melalui konfigurasi. |
| NO-GO | Runbook belum pernah diuji, cadangan belum pernah dipulihkan, atau citra belum terbukti berjalan di arsitektur target. |
### Q. Next Phase Handoff
Deployment Runbook diteruskan ke Phase 17 untuk digabungkan dengan Operations Runbook.
Prosedur pengembalian diteruskan ke Phase 17 sebagai bagian respons insiden.
Penomoran versi diteruskan ke Phase 18 sebagai dasar pencatatan perubahan.
Penanda fitur diteruskan ke Phase 18 sebagai alat pengendalian risiko saat merilis konten baru.
| Batas Fase 16 Boleh dilakukan setelah fase ini selesai: Menyiapkan kemampuan operasional (Phase 17). Tidak boleh dilakukan sebelum fase ini selesai: Menjalankan rilis publik pertama tanpa pemantauan dan cadangan yang terverifikasi. |
## PHASE 17 — OPERATIONS, MONITORING & INCIDENT MANAGEMENT
Mengetahui keadaan sistem sebelum pemain memberi tahu, dan tahu apa yang dilakukan ketika ada yang rusak.
### A. Objective
Menyiapkan kemampuan operasional Onee-sama: metrik, log, peringatan, dasbor, pemeriksaan kesehatan, pemantauan ekonomi dan penyalahgunaan, cadangan yang terbukti dapat dipulihkan, pemulihan bencana, dan prosedur respons insiden.
### B. Mengapa Fase Ini Ada
Pada sistem ekonomi, masalah paling mahal tidak menimbulkan kegagalan yang terlihat. Bot tetap berjalan, command tetap berhasil, dan hanya pasokan mata uang yang naik jauh lebih cepat dari seharusnya. Tanpa pemantauan ekonomi, masalah seperti ini baru diketahui setelah tidak dapat diperbaiki tanpa menyinggung pemain.
Tanpa peringatan, insiden diketahui dari keluhan pemain — biasanya beberapa jam setelah dimulai.
Tanpa cadangan yang pernah dipulihkan, tidak ada yang tahu apakah cadangan itu berguna.
Tanpa prosedur insiden, setiap kejadian ditangani dengan improvisasi di bawah tekanan.
Tanpa analisis pasca-insiden, kesalahan yang sama terjadi berulang.
### C. Entry Criteria
☐  Deployment Runbook tersedia dan terbukti.
☐  Telemetry & Metrics Specification dari Phase 7 tersedia.
☐  Audit Logging Specification dari Phase 9 tersedia.
☐  Hasil pengujian beban dari Phase 15 tersedia sebagai dasar ambang peringatan.
### D. Inputs
Telemetry & Metrics Specification dan Economy Design Document.
Audit Logging Specification dan Security Incident Response Procedure.
Standar log dari Phase 11.
Hasil pengujian beban dan NFR dari SRS.
### E. Activities
Tetapkan metrik teknis yang dipantau: kesehatan proses, penggunaan memori dan prosesor, jumlah koneksi basis data, kedalaman antrian, laju kesalahan, dan waktu respons command.
Tetapkan metrik ekonomi yang dipantau harian: mata uang masuk, mata uang keluar, total pasokan, saldo median dan persentil tinggi, volume marketplace, dan jumlah transaksi per jenis.
Tetapkan metrik penyalahgunaan: pemain dengan laju aksi tidak wajar, pola transfer melingkar, dan lonjakan perolehan yang menyimpang dari distribusi.
Bangun dasbor yang menampilkan ketiga kelompok metrik. Untuk satu instance, dasbor sederhana yang benar-benar dibaca lebih berguna daripada sistem pemantauan lengkap yang tidak pernah dibuka.
Tetapkan peringatan beserta ambangnya, diturunkan dari hasil pengujian beban dan model ekonomi. Setiap peringatan harus dapat ditindaklanjuti; peringatan yang tidak menuntut tindakan akan diabaikan dan melatih kebiasaan mengabaikan.
Terapkan pemeriksaan kesehatan: kesiapan proses, konektivitas basis data dan Redis, dan koneksi Discord yang aktif.
Terapkan pelacakan kesalahan: pengumpulan kesalahan tak tertangani dengan konteks yang cukup untuk investigasi, tanpa mencatat data sensitif.
Terapkan pemantauan basis data: ukuran, kueri lambat, pertikaian kunci, dan pertumbuhan tabel audit.
Terapkan cadangan otomatis: jadwal, retensi, penyimpanan di luar instance, dan enkripsi. Selaraskan retensi cadangan dengan kebijakan retensi data pemain (Phase 9), dan tetapkan bagaimana penghapusan atau pemutusan tautan identitas yang sudah dieksekusi diterapkan ulang bila cadangan lama dipulihkan.
Jalankan uji pemulihan secara nyata: pulihkan cadangan ke lingkungan terpisah dan verifikasi integritas data. Jadwalkan uji ini berulang, bukan sekali.
Susun rencana pemulihan bencana dengan target waktu pemulihan dan target titik pemulihan yang dinyatakan secara eksplisit dan realistis untuk satu instance.
Susun prosedur respons insiden: klasifikasi tingkat keparahan, langkah awal, cara menghentikan kerusakan ekonomi (termasuk mematikan fitur melalui penanda), cara berkomunikasi dengan pemain, dan kriteria pemulihan.
Susun prosedur koreksi ekonomi: langkah baku ketika eksploit menciptakan nilai yang tidak sah, termasuk cara menelusuri melalui ledger dan cara mengoreksi dengan jejak audit.
Tetapkan analisis pasca-insiden tanpa menyalahkan: format, tenggat penulisan, dan kewajiban menghasilkan tindakan perbaikan yang dapat dilacak.
### F. Decision Points
| Keputusan | Pilihan yang Perlu Ditimbang | Rekomendasi & Alasan |
| Kompleksitas pemantauan | Tumpukan lengkap vs dasbor sederhana. | Sederhana tetapi benar-benar dibaca. Pada satu instance dengan anggaran terbatas, pemantauan yang rumit sering berakhir tidak terpelihara. |
| Kanal peringatan | Surel vs kanal Discord khusus. | Kanal Discord khusus, karena itulah tempat yang sudah dibuka setiap hari. |
| Penyimpanan cadangan | Di instance yang sama vs di luar instance. | Di luar instance. Cadangan yang berada di mesin yang sama tidak melindungi dari kegagalan mesin itu. |
| Frekuensi uji pemulihan | Sekali saat penyiapan vs berkala. | Berkala. Cadangan dapat berhenti berfungsi secara diam-diam setelah perubahan skema. |
| Tindakan otomatis saat anomali ekonomi | Otomatis menghentikan fitur vs memberi peringatan. | Peringatan lebih dulu pada tahap awal; penghentian otomatis hanya untuk anomali yang ambangnya sudah terbukti andal. |
### G. AI Role
Mengusulkan daftar metrik dan ambang peringatan berdasarkan hasil pengujian beban dan model ekonomi.
Menyusun kueri agregasi untuk metrik ekonomi harian.
Menyusun draft prosedur respons insiden per skenario.
Membantu analisis pasca-insiden dengan menelusuri log dan menyusun urutan kejadian.
### H. Human Role
Menjalankan uji pemulihan secara nyata dan memverifikasi integritas data.
Memutuskan ambang peringatan dan menyetelnya ulang setelah beberapa minggu data nyata.
Memutuskan cara berkomunikasi dengan pemain saat insiden.
Memutuskan koreksi ekonomi setelah eksploit — ini keputusan yang menyangkut kepercayaan komunitas.
### I. Mode & Reasoning Level yang Disarankan
| Aktivitas | Mode | Reasoning Level | Alasan |
| Penetapan metrik dan ambang | Chat — deep reasoning | High | Ambang yang salah menghasilkan peringatan palsu atau kebutaan. |
| Implementasi dasbor dan pemeriksaan kesehatan | Lingkungan coding agent | Medium | Harus dijalankan dan diverifikasi. |
| Penyusunan prosedur insiden | Mode dokumen panjang | Medium | Kelengkapan dan kejelasan lebih penting daripada kedalaman. |
| Analisis pasca-insiden | Chat — deep reasoning | High | Memerlukan penelusuran sebab-akibat melalui banyak sumber. |
| Kueri agregasi metrik ekonomi | Lingkungan coding agent | Medium | Perlu diuji terhadap data nyata. |
### J. AI Prompt
| PERAN Kamu adalah site reliability engineer untuk layanan kecil dengan komponen ekonomi.   OBJECTIVE Menyusun kemampuan operasional Onee-sama: metrik, peringatan, dasbor, cadangan, pemulihan bencana, dan prosedur respons insiden.   INPUT DOCUMENTS [ATTACH TELEMETRY & METRICS SPECIFICATION] [ATTACH ECONOMY DESIGN DOCUMENT] [ATTACH AUDIT LOGGING SPECIFICATION] [ATTACH HASIL PENGUJIAN BEBAN DAN NFR] [ATTACH DEPLOYMENT RUNBOOK]   CONSTRAINTS - Satu instance EC2 ARM dengan Docker; anggaran terbatas. - Kanal peringatan adalah kanal Discord khusus. - Cadangan harus disimpan di luar instance dan terenkripsi. - Setiap peringatan harus dapat ditindaklanjuti.   TASKS 1. Usulkan daftar metrik teknis, ekonomi, dan penyalahgunaan beserta sumber datanya. 2. Tetapkan ambang peringatan, turunkan dari hasil pengujian beban dan model ekonomi.    Untuk setiap peringatan, sebutkan tindakan yang harus diambil. 3. Rancang dasbor sederhana yang menampilkan ketiga kelompok metrik. 4. Rancang pemeriksaan kesehatan yang mencakup basis data, Redis, dan koneksi Discord. 5. Rancang jadwal cadangan, retensi, enkripsi, dan prosedur uji pemulihan berkala. 6. Susun rencana pemulihan bencana dengan target waktu dan titik pemulihan yang    realistis untuk satu instance. 7. Susun prosedur respons insiden untuk minimal 5 skenario, termasuk eksploit ekonomi    yang sedang berlangsung. 8. Susun prosedur koreksi ekonomi berbasis ledger, lengkap dengan jejak audit. 9. Susun format analisis pasca-insiden tanpa menyalahkan.   OUTPUT FORMAT Markdown untuk prosedur; blok kode untuk kueri dan konfigurasi. Setiap prosedur harus dapat diikuti langkah demi langkah tanpa pengetahuan tambahan.   VALIDATION REQUIREMENTS - Setiap peringatan harus memiliki tindakan yang jelas. - Setiap metrik harus memiliki sumber data yang benar-benar ada.   PROHIBITION Jangan mengusulkan layanan berbayar yang tidak sebanding dengan skala ini tanpa menyertakan alternatif yang lebih sederhana. Informasi yang tidak tersedia pada dokumen terlampir ditulis sebagai OPEN QUESTION, bukan diasumsikan atau diisi dengan tebakan. |
### K. Validation Checklist
☐  Metrik teknis, ekonomi, dan penyalahgunaan terdefinisi dan memiliki sumber data nyata.
☐  Setiap peringatan memiliki ambang dan tindakan yang jelas.
☐  Dasbor tersedia dan benar-benar dapat diakses dengan mudah.
☐  Pemeriksaan kesehatan mencakup basis data, Redis, dan koneksi Discord.
☐  Cadangan otomatis berjalan, terenkripsi, dan disimpan di luar instance.
☐  Uji pemulihan telah dilakukan secara nyata dan integritas data terverifikasi.
☐  Uji pemulihan memverifikasi bahwa penghapusan atau pemutusan tautan identitas yang sudah dieksekusi diterapkan ulang setelah cadangan lama dipulihkan.
☐  Rencana pemulihan bencana menyebutkan target waktu dan titik pemulihan.
☐  Prosedur respons insiden tersedia untuk minimal lima skenario.
☐  Prosedur koreksi ekonomi berbasis ledger tersedia.
☐  Format analisis pasca-insiden tersedia beserta kewajiban tindakan perbaikan.
### L. Deliverables
| Deliverable | Document ID | Status Minimal untuk Lolos Gate |
| Operations Runbook | OS-OPS-001 | Approved 1.0 |
| Monitoring & Alerting Specification | OS-OPS-002 | Aktif dan terverifikasi |
| Backup & Restore Procedure | OS-OPS-003 | Terbukti melalui pemulihan nyata |
| Disaster Recovery Plan | OS-OPS-004 | Approved 1.0 |
| Incident Response Procedure | OS-OPS-005 | Approved 1.0 |
| Economy Correction Procedure | OS-OPS-006 | Approved 1.0 |
| Post-Mortem Template | OS-OPS-007 | Approved 1.0 |
### M. Source of Truth Impact
Dibuat: Operations Runbook menjadi authoritative untuk prosedur operasional. Monitoring Specification menjadi authoritative untuk ambang dan tindakan.
Diperbarui: Economy Design Document diperbarui bila pemantauan mengungkap penyimpangan dari model; Threat Register diperbarui setelah setiap insiden keamanan.
Authoritative source: Operator. Runbook diperbarui setelah setiap insiden.
### N. Risks / Anti-Patterns
| Anti-Pattern | Mengapa Berbahaya | Cara Menghindari |
| Memantau kesehatan teknis saja | Kerusakan ekonomi tidak menimbulkan gejala teknis. | Jadikan metrik ekonomi bagian utama pemantauan, bukan tambahan. |
| Peringatan yang tidak menuntut tindakan | Melatih kebiasaan mengabaikan peringatan. | Hapus atau setel ulang setiap peringatan yang tidak ditindaklanjuti. |
| Cadangan tanpa uji pemulihan | Ketiadaan cadangan baru diketahui saat dibutuhkan. | Jadwalkan uji pemulihan berkala, bukan sekali. |
| Cadangan di instance yang sama | Tidak melindungi dari kegagalan instance. | Simpan di luar instance dan terenkripsi. |
| Insiden ditangani dengan improvisasi | Keputusan buruk diambil di bawah tekanan. | Tulis prosedur sebelum insiden pertama. |
| Tidak ada analisis pasca-insiden | Kesalahan yang sama berulang. | Wajibkan analisis dengan tindakan perbaikan yang dapat dilacak. |
### O. Exit Criteria
☐  Pemantauan aktif untuk metrik teknis, ekonomi, dan penyalahgunaan.
☐  Peringatan aktif dengan ambang dan tindakan yang jelas.
☐  Pemeriksaan kesehatan berjalan.
☐  Cadangan otomatis berjalan dan uji pemulihan berhasil.
☐  Rencana pemulihan bencana disetujui.
☐  Prosedur respons insiden dan koreksi ekonomi disetujui.
☐  Format analisis pasca-insiden tersedia.
☐  Operations Runbook berstatus Approved 1.0.
### P. Exit Gate
Gate 10 — Production Ready (ditutup di sini).
| Status | Syarat |
| GO | Pemantauan dan peringatan aktif, cadangan terbukti dapat dipulihkan, seluruh prosedur operasional tertulis dan disetujui. |
| GO WITH CONDITIONS | Pemantauan penyalahgunaan masih manual melalui pemeriksaan berkala, dengan rencana otomasi bertanggal. |
| NO-GO | Cadangan belum pernah dipulihkan, tidak ada pemantauan ekonomi, atau tidak ada prosedur respons insiden. |
### Q. Next Phase Handoff
Operations Runbook diteruskan ke Phase 18 sebagai dasar operasi harian.
Data pemantauan diteruskan ke Phase 18 sebagai masukan rebalancing dan prioritas perbaikan.
Hasil analisis pasca-insiden diteruskan ke Technical Debt Register dan Risk Register.
Prosedur koreksi ekonomi diteruskan ke Phase 18 sebagai bagian kesiapan live operations.
| Batas Fase 17 Boleh dilakukan setelah fase ini selesai: Membuka Onee-sama untuk komunitas dan memulai live operations (Phase 18); pembukaan di luar kelompok uji hanya bila butir rilis publik DoR §11.5 terpenuhi (kebijakan data pemain Phase 9 diterapkan dan OQ-009b ditutup). Tidak boleh dilakukan sebelum fase ini selesai: Membuka bot untuk server publik sebelum pemantauan ekonomi dan prosedur insiden aktif. |
## PHASE 18 — CONTINUOUS IMPROVEMENT & LIVE OPERATIONS
Menjalankan produk yang hidup: mendengarkan, menyeimbangkan, menambah, dan membayar utang.
### A. Objective
Menetapkan siklus berulang pengelolaan Onee-sama setelah rilis: mengumpulkan umpan balik dan telemetri, menyeimbangkan ulang ekonomi, merilis konten dan fitur baru, membayar utang teknis, memperbarui dependensi, dan meninjau arsitektur secara berkala.
### B. Mengapa Fase Ini Ada
Rilis pertama bukan akhir proyek, melainkan awal fase terpanjangnya. Fase inilah yang menentukan apakah Onee-sama bertahan sebagai produk atau perlahan berhenti karena beban pemeliharaan melampaui energi yang tersedia.
Tanpa siklus tetap, perbaikan hanya terjadi ketika ada yang mengeluh cukup keras.
Tanpa pembayaran utang teknis yang terjadwal, kecepatan pengembangan menurun sampai fitur baru terasa mustahil.
Tanpa peninjauan arsitektur berkala, keputusan lama bertahan melewati masa berlakunya.
Tanpa pembaruan dependensi yang rutin, pembaruan menumpuk menjadi pekerjaan besar yang berisiko.
### C. Entry Criteria
☐  Gate 10 berstatus GO dan MVP berjalan di produksi.
☐  Pemantauan dan peringatan aktif.
☐  Idea Backlog, Technical Debt Register, dan Risk Register aktif.
☐  Proses Change Management dipahami dan siap dipakai.
### D. Inputs
Data telemetri dan metrik ekonomi dari produksi.
Umpan balik pemain dari kanal komunitas.
Idea Backlog, Technical Debt Register, Open Questions Register, dan Risk Register.
Defect log tersisa dari Phase 15.
MVP Success Criteria dari Phase 4 sebagai tolok ukur evaluasi.
### E. Activities
Tetapkan irama kerja berulang. Untuk pengembang tunggal, siklus dua mingguan biasanya realistis: satu sesi peninjauan data dan umpan balik, lalu pekerjaan yang mengalir dari sana.
Jalankan peninjauan metrik berkala: bandingkan pasokan mata uang, inflasi, distribusi kekayaan, dan retensi terhadap model di Economy Design Document. Penyimpangan yang melampaui ambang memicu prosedur rebalancing.
Jalankan pengumpulan umpan balik terstruktur: kanal saran, pengamatan langsung di server, dan pertanyaan berkala kepada pemain aktif. Perhatikan pemain yang berhenti, bukan hanya pemain yang bersuara.
Jalankan rebalancing ekonomi melalui prosedur Phase 7: hitung ulang, simulasikan, terapkan, umumkan, lalu pantau dampaknya.
Jalankan manajemen tambalan: perbaikan cacat diprioritaskan berdasarkan dampak terhadap nilai dan pengalaman, bukan berdasarkan kemudahan perbaikan.
Jalankan penambahan konten — profesi baru, resep baru, item baru — melalui Feature Development Workflow, bukan sebagai penambahan langsung.
Rancang event musiman sebagai konten berbatas waktu; setiap event wajib memiliki analisis dampak ekonomi sebelum dijalankan, karena event adalah faucet sementara yang sering merusak keseimbangan.
Jalankan pembayaran utang teknis secara terjadwal: alokasikan porsi tetap dari setiap siklus, misalnya seperempat waktu, khusus untuk mengurangi utang.
Jalankan pembaruan dependensi rutin dengan pengujian penuh, dan tangani kerentanan keamanan di luar jadwal bila mendesak.
Jalankan peninjauan arsitektur berkala, misalnya setiap kuartal: periksa ADR yang memiliki revisit condition dan nilai apakah kondisinya sudah terpenuhi.
Jalankan sinkronisasi dokumentasi: periksa apakah dokumen masih mencerminkan sistem yang berjalan. Dokumen yang menyimpang lebih berbahaya daripada dokumen yang tidak ada, karena ia dipercaya.
Evaluasi terhadap MVP Success Criteria dan putuskan langkah berikutnya: memperluas, memelihara, atau menghentikan. Ketiganya adalah keputusan yang sah bila diambil secara sadar.
Tinjau artifact SHOULD-HAVE yang ditunda sejak Pass 2 — Environment Matrix, Dependency Inventory, Event Catalog, Decision Log, dan Configuration Specification — dan putuskan melalui Change Request bila salah satunya dibutuhkan.
### F. Decision Points
| Keputusan | Pilihan yang Perlu Ditimbang | Rekomendasi & Alasan |
| Alokasi waktu untuk utang teknis | Saat sempat vs porsi tetap tiap siklus. | Porsi tetap. Utang teknis tidak pernah terasa mendesak sampai ia melumpuhkan kecepatan kerja. |
| Frekuensi rebalancing | Setiap ada keluhan vs terjadwal dan berbasis ambang. | Terjadwal dan berbasis ambang. Rebalancing reaktif mengikuti suara terkeras, bukan data. |
| Cara menanggapi permintaan fitur | Langsung bangun vs masuk backlog dan ditinjau. | Masuk backlog. Ini juga cara menghormati permintaan: ia dicatat, bukan dijanjikan lalu terlupakan. |
| Menangani pemain yang berhenti | Abaikan vs telusuri polanya. | Telusuri. Pemain yang berhenti diam-diam menyimpan informasi paling berharga tentang kelemahan permainan. |
| Event musiman | Spontan vs direncanakan dengan analisis ekonomi. | Direncanakan. Event adalah faucet sementara dan merupakan penyebab umum kerusakan keseimbangan. |
### G. AI Role
Menganalisis data telemetri dan menandai penyimpangan dari model ekonomi.
Meringkas umpan balik pemain menjadi tema, bukan sekadar daftar.
Melakukan analisis dampak untuk setiap Change Request.
Memeriksa kesesuaian dokumentasi dengan kode dan menandai bagian yang menyimpang.
Mengusulkan urutan pembayaran utang teknis berdasarkan dampak.
### H. Human Role
Memutuskan arah produk dan prioritas.
Memutuskan perubahan ekonomi dan cara mengomunikasikannya.
Menjaga irama kerja agar tetap berkelanjutan; proyek jangka panjang lebih sering berhenti karena kelelahan daripada karena kesulitan teknis.
Memutuskan kapan sebuah versi besar berikutnya dimulai, dan kapan proyek dianggap cukup.
### I. Mode & Reasoning Level yang Disarankan
| Aktivitas | Mode | Reasoning Level | Alasan |
| Analisis telemetri dan tren ekonomi | Chat — deep reasoning | High | Memerlukan interpretasi kuantitatif terhadap deret waktu. |
| Sintesis umpan balik pemain | Chat — deep reasoning | Medium | Menemukan tema lebih berguna daripada merangkum. |
| Analisis dampak Change Request | Chat — deep reasoning | High | Dampak tersembunyi adalah sumber regresi. |
| Implementasi tambalan dan konten | Lingkungan coding agent | Medium | Pekerjaan implementasi biasa mengikuti workflow fitur. |
| Sinkronisasi dokumentasi | Mode dokumen panjang | Light–Medium | Pekerjaan perbandingan dan penulisan ulang. |
| Peninjauan arsitektur berkala | Chat — deep reasoning | Extra High | Keputusan struktural kembali dievaluasi dengan data nyata. |
### J. AI Prompt
| PERAN Kamu adalah live operations analyst untuk permainan berbasis ekonomi.   OBJECTIVE Menjalankan peninjauan berkala Onee-sama: kesehatan ekonomi, umpan balik pemain, prioritas perbaikan, dan utang teknis.   INPUT DOCUMENTS [ATTACH DATA TELEMETRI PERIODE INI] [ATTACH ECONOMY DESIGN DOCUMENT] [ATTACH UMPAN BALIK PEMAIN] [ATTACH DEFECT LOG DAN TECHNICAL DEBT REGISTER] [ATTACH MVP SUCCESS CRITERIA]   CONSTRAINTS - Kapasitas kerja terbatas; usulkan pekerjaan yang muat dalam satu siklus dua mingguan. - Perubahan ekonomi wajib melalui simulasi sebelum diterapkan. - Perubahan fitur wajib melalui Feature Development Workflow.   TASKS 1. Bandingkan metrik ekonomi periode ini dengan model pada Economy Design Document.    Tandai penyimpangan yang melampaui ambang. 2. Sintesiskan umpan balik pemain menjadi tema, dan bedakan keluhan gejala dari    masalah struktural. 3. Bila ada penyimpangan ekonomi, usulkan penyesuaian beserta perhitungan dan    rencana simulasinya. 4. Usulkan prioritas perbaikan cacat berdasarkan dampak terhadap nilai dan pengalaman. 5. Usulkan utang teknis yang dibayar pada siklus ini beserta alasannya. 6. Periksa ADR yang memiliki revisit condition dan nilai apakah kondisinya terpenuhi. 7. Periksa dokumen yang menyimpang dari kode saat ini. 8. Evaluasi posisi produk terhadap MVP Success Criteria.   OUTPUT FORMAT Markdown. Tabel untuk metrik dan prioritas. Akhiri dengan rencana kerja satu siklus yang realistis.   VALIDATION REQUIREMENTS - Setiap usulan perubahan ekonomi harus disertai perhitungan. - Setiap prioritas harus disertai alasan berbasis dampak, bukan kemudahan.   PROHIBITION Jangan mengusulkan pekerjaan yang melampaui kapasitas satu siklus. Jangan mengubah angka ekonomi tanpa simulasi. Informasi yang tidak tersedia pada dokumen terlampir ditulis sebagai OPEN QUESTION, bukan diasumsikan atau diisi dengan tebakan. |
### K. Validation Checklist
☐  Peninjauan metrik dilakukan sesuai irama yang ditetapkan.
☐  Penyimpangan ekonomi yang melampaui ambang ditindaklanjuti melalui prosedur rebalancing.
☐  Umpan balik pemain tersintesis menjadi tema, bukan daftar mentah.
☐  Setiap perubahan fitur melalui Feature Development Workflow.
☐  Porsi tetap setiap siklus dialokasikan untuk utang teknis.
☐  Pembaruan dependensi dilakukan rutin dengan pengujian penuh.
☐  ADR dengan revisit condition ditinjau secara berkala.
☐  Dokumentasi diperiksa kesesuaiannya dengan sistem yang berjalan.
☐  Setiap event musiman memiliki analisis dampak ekonomi sebelum dijalankan.
☐  Evaluasi terhadap MVP Success Criteria dilakukan dan keputusannya tercatat.
☐  Sebelum pekerjaan sistem Post-MVP dimulai melalui Feature Development Workflow (§9) atau jalur kembali ke Phase 1–2 (§Q), OQ blocking dan kondisi angka Gate 5 yang dipicu sistem itu sudah ditutup melalui langkah pembuka dan tercatat di Gate Log; kondisi berstatus draf ditutup sebelum implementasi (DoR §11.3).
### L. Deliverables
| Deliverable (berulang tiap siklus) | Status Minimal |
| Periodic Metrics Review | Tercatat, dengan keputusan tindak lanjut |
| Player Feedback Synthesis | Tercatat sebagai tema |
| Rebalancing Decision Record (bila ada) | Disertai perhitungan dan hasil simulasi |
| Patch & Content Release Notes | Diterbitkan ke pemain |
| Technical Debt Burn-down | Diperbarui tiap siklus |
| Dependency Update Report | Diperbarui tiap siklus |
| Architecture Review (kuartalan) | Tercatat, ADR diperbarui bila perlu |
| Documentation Sync Report | Tercatat |
### M. Source of Truth Impact
Dibuat: Change Log dan Release Notes bertambah pada setiap rilis.
Diperbarui: seluruh dokumen Source of Truth dapat diperbarui di fase ini, selalu melalui Change Management. Economy Design Document paling sering berubah; Product Vision paling jarang.
Authoritative source: Product Owner untuk arah; pemilik masing-masing dokumen untuk isinya.
### N. Risks / Anti-Patterns
| Anti-Pattern | Mengapa Berbahaya | Cara Menghindari |
| Perubahan langsung ke produksi | Melewati pengujian dan dokumentasi; sumber insiden paling umum pada fase ini. | Setiap perubahan tetap melalui workflow yang sama, sekecil apa pun. |
| Rebalancing tanpa simulasi | Memperbaiki satu masalah sambil menciptakan yang lain. | Simulasikan sebelum menerapkan, selalu. |
| Utang teknis ditunda tanpa batas | Kecepatan pengembangan menurun sampai fitur baru terasa mustahil. | Alokasikan porsi tetap tiap siklus. |
| Mengikuti suara terkeras | Prioritas ditentukan oleh siapa yang paling vokal, bukan oleh dampak. | Prioritaskan dari data dan dampak. |
| Dokumentasi dibiarkan menyimpang | Dokumen yang salah lebih berbahaya daripada dokumen yang tidak ada. | Jadwalkan sinkronisasi dokumentasi sebagai bagian siklus. |
| Bekerja tanpa jeda | Proyek jangka panjang lebih sering berhenti karena kelelahan daripada kesulitan teknis. | Tetapkan irama yang berkelanjutan dan hormati batasnya. |
### O. Exit Criteria
Phase 18 tidak memiliki exit criteria dalam arti berakhir, karena ia adalah keadaan operasional yang berlangsung selama produk hidup. Yang ada adalah kriteria siklus sehat — bila kriteria ini tidak terpenuhi selama beberapa siklus berturut-turut, itu adalah tanda proses sedang rusak dan perlu ditinjau.
☐  Setiap siklus menghasilkan peninjauan metrik yang tercatat.
☐  Tidak ada perubahan produksi yang melewati workflow.
☐  Utang teknis berkurang atau setidaknya tidak bertambah selama tiga siklus berturut-turut.
☐  Dokumentasi tidak menyimpang lebih dari satu siklus dari kode.
☐  Setiap perubahan ekonomi disertai simulasi dan pengumuman.
☐  Kerentanan keamanan ditangani dalam tenggat yang ditetapkan.
☐  Irama kerja masih berkelanjutan dan tidak bergantung pada dorongan intensif yang tidak dapat diulang.
### P. Exit Gate
Tidak ada gate keluar. Yang ada adalah gate masuk untuk setiap rilis, yang memakai Definition of Ready rilis §11.5 (termasuk butir rilis publik), Definition of Done tingkat rilis dari Phase 4, dan Deployment Runbook dari Phase 16.
| Status | Syarat |
| GO | Siklus berjalan sehat menurut kriteria di atas; rilis berikutnya dapat dijalankan. |
| GO WITH CONDITIONS | Satu kriteria siklus tidak terpenuhi dengan alasan yang tercatat dan rencana perbaikan pada siklus berikutnya. |
| NO-GO | Perubahan produksi dilakukan di luar workflow, atau utang teknis bertambah terus selama beberapa siklus, atau dokumentasi sudah tidak dapat dipercaya. Rilis juga NO-GO bila memuat pekerjaan yang bergantung pada kondisi Gate yang lewat tenggat (§12). |
### Q. Next Phase Handoff
Phase 18 menyerahkan kembali ke dirinya sendiri setiap siklus. Bila sebuah perubahan cukup besar — profesi baru dengan ekonomi tersendiri, perubahan model data yang mendasar, atau perubahan arah produk — jalurnya bukan melalui siklus biasa, melainkan kembali ke fase yang sesuai:
Perubahan arah produk → kembali ke Phase 0, dan Product Vision naik ke versi mayor berikutnya.
Sistem permainan baru yang besar → kembali ke Phase 1 dan 2 untuk desain, lalu menyusuri rantai fase seperti semula. Sistem Post-MVP yang membawa kondisi Gate tertunda atau OQ blocking (misalnya gambling, OQ-003) menyelesaikan langkah pembuka lebih dulu (Catatan Klarifikasi OQ-003/OQ-006, §15).
Perubahan struktur data mendasar → kembali ke Phase 6 dengan analisis migrasi penuh.
Perubahan keseimbangan besar → kembali ke Phase 7 dengan simulasi ulang menyeluruh.
Perubahan arsitektur, misalnya penerapan sharding → kembali ke Phase 5 dengan ADR baru.
| Prinsip penutup lifecycle Playbook ini melingkar, bukan lurus. Fase akhir tidak mengakhiri proses — ia mengembalikan Anda ke titik yang sesuai dengan besar perubahan yang ingin dibuat. Yang membedakan proyek yang bertahan dari yang berhenti bukanlah kecepatan pada bulan pertama, melainkan kemampuan kembali ke fase yang benar ketika sesuatu perlu diubah. |
| Batas Fase 18 Boleh dilakukan setelah fase ini selesai: Menjalankan siklus berikutnya, atau kembali ke fase hulu sesuai besar perubahan. Tidak boleh dilakukan sebelum fase ini selesai: Mengubah produksi di luar Feature Development Workflow dan Change Management. |
# BAGIAN III — PROSES GOVERNANCE
Bagian ini berisi proses yang dipakai lintas fase: bagaimana perubahan dikelola, bagaimana keputusan arsitektur dicatat, bagaimana fitur baru masuk setelah platform berjalan, bagaimana AI diatur, dan kapan sebuah pekerjaan dianggap siap dimulai atau selesai.
## 7. Change Management
Setelah sebuah dokumen berstatus baseline, perubahan tetap diperbolehkan — bahkan sering diperlukan. Yang dilarang adalah perubahan diam-diam. Change Management memastikan setiap perubahan disadari dampaknya sebelum diterapkan, bukan sesudahnya.
### 7.1 Alur Change Control
| # | Langkah | Pertanyaan Kunci | Keluaran |
| 1 | Change Request | Apa yang ingin diubah dan mengapa? | Formulir CR terisi dengan ID |
| 2 | Impact Analysis | Dokumen, requirement, dan modul apa saja yang tersentuh? Gunakan Requirement Traceability Matrix. | Daftar artefak terdampak |
| 3 | Architecture Review | Apakah perubahan melanggar batas lapisan atau menuntut ADR baru? | Keputusan arsitektur, ADR bila perlu |
| 4 | Economy Impact | Apakah faucet atau sink berubah? Apakah simulasi perlu dijalankan ulang? | Hasil perhitungan dan simulasi |
| 5 | Security Impact | Apakah muncul permukaan serangan baru, permission baru, atau skenario penyalahgunaan baru? | Pembaruan threat register |
| 6 | Database Impact | Apakah skema berubah? Apakah migrasi aditif atau destruktif? Apakah data lama perlu diisi ulang? | Rencana migrasi |
| 7 | Testing Impact | Test case mana yang berubah, dan regresi apa yang harus dijalankan? | Daftar pengujian |
| 8 | Approval | Apakah manfaat sebanding dengan biaya dan risiko? | Keputusan: disetujui, ditolak, ditunda |
| 9 | Documentation Update | Dokumen Source of Truth diperbarui lebih dulu daripada kode. | Dokumen versi baru |
| 10 | Implementation | Implementasi mengikuti dokumen yang sudah diperbarui. | Kode dan migrasi |
| 11 | Regression Testing | Apakah perubahan merusak sesuatu yang sebelumnya berfungsi? | Laporan regresi |
### 7.2 Klasifikasi Perubahan
| Kelas | Definisi | Contoh Onee-sama | Proses Minimal |
| Minor | Tidak mengubah aturan, skema, kontrak, atau angka ekonomi. Tidak ada dampak lintas modul. | Memperbaiki teks pesan, memperbaiki salah ketik di embed. | Catat di Change Log; tidak perlu formulir penuh. |
| Major | Mengubah aturan, angka ekonomi, atau menambah fitur. Kompatibel dengan data dan kontrak yang ada. | Mengubah cooldown mining, menambah resep baru, menurunkan peluang gambling. | Formulir CR penuh, langkah 1–11, simulasi bila menyentuh ekonomi. |
| Breaking | Menuntut perubahan data pemain yang sudah ada, merusak kontrak, atau mengubah keputusan pada Product Vision. | Memisahkan ekonomi global menjadi per-guild, mengubah satuan mata uang, menghapus sebuah profesi. | Formulir CR penuh, ADR baru, rencana migrasi data, pengumuman ke pemain sebelum diterapkan. |
### 7.3 Template Change Request
| CHANGE REQUEST ID                   : CR-### Tanggal Diajukan     : YYYY-MM-DD Pengaju              : Kelas                : Minor / Major / Breaking   Requested Change     : Reason               : Affected Systems     : Affected Documents   : (Document ID + versi) Affected Requirements: (GAME-/FR-/NFR-/SEC-)   Database Impact      : Tidak ada / Aditif / Destruktif — uraian: Economy Impact       : Tidak ada / Ada — faucet/sink yang berubah, hasil simulasi: Security Impact      : Tidak ada / Ada — ancaman baru, permission baru: Migration Required   : Ya / Tidak — uraian: Testing Required     : Test case baru, test case berubah, regresi: Player Communication : Perlu / Tidak — isi dan waktu pengumuman:   Decision             : Proposed / Approved / Rejected / Deferred Decision Date        : Decision Rationale   : Related ADR          : Implemented In       : versi rilis |
## 8. Architecture Decision Record
ADR adalah catatan singkat tentang satu keputusan arsitektur: konteks saat keputusan diambil, pilihan yang ditimbang, dan konsekuensi yang diterima. ADR tidak menjelaskan cara kerja sistem — itu tugas Architecture Document. ADR menjelaskan mengapa sistem berbentuk demikian.
### 8.1 Kapan ADR Wajib Dibuat
Memilih atau mengganti teknologi inti: runtime, basis data, ORM, antrian, kerangka web.
Menetapkan atau mengubah batas modul, batas lapisan, atau pola komunikasi antar-proses.
Menetapkan pola konsistensi data: strategi transaksi, penguncian, idempotensi, sumber waktu.
Menetapkan model keamanan: autentikasi, model permission, penanganan secrets.
Menetapkan strategi penyebaran, infrastruktur, atau skalabilitas.
Menerima utang teknis yang disengaja dan berdampak lintas modul.
Setiap keputusan yang, bila dibatalkan, menuntut lebih dari satu hari kerja.
### 8.2 Siklus Hidup ADR
| Status | Arti |
| Proposed | Sedang ditimbang, belum boleh diimplementasikan. |
| Accepted | Disetujui. Sejak titik ini ADR tidak diedit isinya; hanya status yang boleh berubah. |
| Deprecated | Tidak lagi berlaku, tetapi tidak ada pengganti langsung. |
| Superseded by ADR-### | Digantikan oleh keputusan baru. ADR lama tetap disimpan sebagai sejarah. |
| Retroactive | Merekam keputusan yang sudah diambil sebelum playbook ini ada. Tetap harus ditinjau, bukan otomatis disetujui. |
### 8.3 Template ADR
| ADR-### Title             : Status            : Proposed / Accepted / Deprecated / Superseded by ADR-### / Retroactive Date              : YYYY-MM-DD   Context           : Situasi, batasan, dan kekuatan yang mendorong keputusan ini. Options Considered:   1. <opsi>  — kelebihan / kekurangan   2. <opsi>  — kelebihan / kekurangan   3. <opsi>  — kelebihan / kekurangan Decision          : Pilihan yang diambil, dinyatakan dalam satu kalimat tegas. Reasoning         : Mengapa opsi ini lebih baik dari opsi lain PADA KONTEKS INI. Consequences      : Positif dan NEGATIF. ADR tanpa konsekuensi negatif belum jujur. Risks             : Revisit Condition : Kondisi terukur yang memicu peninjauan ulang. Related           : Requirement, CR, dan ADR lain yang terkait. |
### 8.4 Daftar ADR Retroaktif yang Disarankan
Keputusan berikut sudah diambil sebelum playbook ini ada dan sebaiknya dicatat sebagai ADR retroaktif pada Phase 5:
| ADR | Keputusan | Revisit Condition yang Disarankan |
| ADR-001 | Slash command, bukan message content, untuk seluruh interaksi pemain. | Tidak ada; keputusan ini selaras dengan arah platform. |
| ADR-002 | Monorepo npm workspaces dengan aplikasi dan paket terpisah. | Bila jumlah paket melebihi yang dapat dikelola tanpa alat monorepo khusus. |
| ADR-003 | PostgreSQL sebagai sumber kebenaran; Redis hanya untuk antrian, cache, dan koordinasi. | Tidak ada untuk batas peran; tinjau ulang bila beban baca memerlukan replika. |
| ADR-004 | Drizzle ORM sebagai lapisan akses data dan alat migrasi. | Bila kebutuhan kueri kompleks tidak dapat dipenuhi tanpa melewati ORM secara rutin. |
| ADR-005 | Bot dan web admin sebagai proses terpisah yang berkomunikasi melalui basis data dan antrian. | Bila latensi perintah admin ke bot menjadi masalah nyata. |
| ADR-006 | Docker Compose untuk PostgreSQL dan Redis di pengembangan, tanpa instalasi bawaan sistem. | Tidak ada. |
| ADR-007 | Satu instance EC2 ARM tanpa managed database pada tahap awal. | Bila biaya waktu operasional basis data melampaui biaya layanan terkelola, atau bila ketersediaan menjadi requirement tertulis. |
| ADR-008 | Satu berkas konfigurasi di akar repositori untuk seluruh komponen pada pengembangan. | Saat penyiapan produksi (Phase 16). |
## 9. Feature Development Workflow
Setelah MVP berjalan di produksi, setiap fitur baru — sekecil apa pun — mengikuti alur berikut. Alur ini adalah versi ringkas dari seluruh lifecycle, dijalankan dalam skala satu fitur.
| # | Tahap | Aktivitas Inti | Artefak |
| 1 | Feature Proposal | Tulis masalah yang diselesaikan dan pilar yang didukung. Ide tanpa pilar ditolak di sini. Bila fitur menyangkut sistem dengan OQ blocking atau kondisi angka Gate 5 yang tenggatnya dipicu pekerjaan sistem itu (misalnya gambling: OQ-003), selesaikan langkah pembuka (Catatan Klarifikasi OQ-003/OQ-006, §15) dan catat penutupannya di Gate Log sebelum tahap 2; kondisi berstatus draf ditutup sebelum implementasi (DoR §11.3). Fitur web admin yang ditunda pada OQ-007 (menyusul lewat CR) dinilai terhadap daftar tunda pada Catatan Keputusan OQ-007, bukan terhadap pilar permainan; sumber requirement-nya tetap CR yang disetujui (tahap 2). | Entri Idea Backlog; entri Gate Log penutupan kondisi (bila ada) |
| 2 | Requirement | Tulis aturan GDD dan requirement dengan acceptance criteria. Untuk fitur web admin, sumbernya Change Request yang disetujui, bukan aturan GDD. | GAME-### (web admin: ID CR), FR-### |
| 3 | Impact Analysis | Telusuri dampak dengan traceability matrix. | Daftar artefak terdampak |
| 4 | Design | Rancang operasi domain, alur UX, dan angka ekonomi. | Pembaruan GDD, UX Spec, Economy Doc |
| 5 | API / Data Changes | Tetapkan perubahan kontrak dan migrasi. | Pembaruan API Spec, migrasi bernomor |
| 6 | Security Review | Analisis penyalahgunaan dan permission baru. | Pembaruan Threat Register |
| 7 | Implementation | Bangun sebagai irisan vertikal: domain lebih dulu, lalu adapter. | Kode |
| 8 | Testing | Unit, integrasi, konkurensi bila menyentuh nilai, eksploit bila menambah faucet. | Pengujian lulus |
| 9 | Code Review | Review checklist pada sesi terpisah. | Catatan review |
| 10 | Documentation | Perbarui seluruh dokumen terdampak dan traceability matrix. | Dokumen versi baru |
| 11 | Staging | Terapkan dan uji di staging, termasuk migrasi. | Verifikasi staging |
| 12 | Release | Ikuti Deployment Runbook; umumkan kepada pemain. | Rilis, Release Notes |
| 13 | Monitoring | Pantau metrik teknis dan ekonomi sesudah rilis. | Catatan pemantauan pasca-rilis |
| Jalur cepat untuk perubahan Minor Perubahan berkelas Minor (lihat 7.2) boleh melewati tahap 3–6 dan 11, tetapi tidak boleh melewati Testing, Code Review, dan Documentation. Bila di tengah jalan ternyata perubahan menyentuh angka, skema, atau permission, ia otomatis naik menjadi Major dan kembali ke tahap 3. |
## 10. AI-Assisted Development Governance
Onee-sama dikembangkan sebagian besar dengan bantuan AI. Bab ini mengatur bagaimana AI dipakai agar ia mempercepat pekerjaan tanpa menggantikan keputusan dan tanpa menciptakan kebenaran tandingan di luar Source of Truth.
### 10.1 Persiapan Konteks
Setiap sesi AI dimulai dengan melampirkan dokumen Source of Truth yang relevan, bukan ringkasan lisan dari ingatan. Ringkasan lisan selalu kehilangan detail yang justru penting.
Lampirkan versi dokumen yang berstatus baseline. Bila hanya ada draft, nyatakan bahwa itu draft.
Batasi konteks pada yang relevan. Melampirkan seluruh dokumen untuk tugas kecil membuat AI kehilangan fokus.
Untuk sesi implementasi, lampirkan juga kode yang sudah ada di sekitar area kerja, agar pola yang dihasilkan konsisten.
Nyatakan fase yang sedang dikerjakan, sehingga AI tahu apa yang boleh dan tidak boleh dilakukan pada fase itu.
### 10.2 Hierarki Konteks
Bila terjadi konflik antara sumber informasi di dalam sebuah sesi AI, urutan otoritasnya adalah:
Dokumen Source of Truth berstatus baseline.
Keputusan tertulis yang lebih baru (CR atau ADR yang sudah disetujui).
Instruksi eksplisit pada prompt saat ini.
Kode yang sudah ada.
Pengetahuan umum AI dan praktik terbaik secara umum.
Bila AI mengusulkan sesuatu yang bertentangan dengan butir di atasnya, usulan itu diperlakukan sebagai kandidat Change Request, bukan sebagai koreksi.
### 10.3 Larangan Menginvent Requirement
Ketika informasi yang dibutuhkan tidak ada dalam dokumen, AI wajib berhenti pada butir itu dan menuliskannya dalam format berikut, alih-alih mengisinya dengan asumsi yang terdengar masuk akal:
| OPEN QUESTION: <pertanyaan yang tidak dapat dijawab dari dokumen> Context     : <di mana kebutuhan ini muncul> Blocking    : Ya / Tidak Options     : <pilihan yang mungkin, bila ada> Impact      : <apa yang terjadi bila dijawab keliru> |
Setiap Open Question yang dihasilkan AI dipindahkan ke Open Questions Register (Bagian IV). Asumsi yang dibuat AI tanpa ditandai adalah salah satu penyebab utama keputusan desain yang tidak pernah benar-benar diambil siapa pun.
### 10.4 Aturan Code Generation
Kode yang dihasilkan AI wajib memenuhi seluruh aturan berikut sebelum boleh digabungkan:
☐  Mengikuti Architecture Document dan aturan lapisan; tidak ada impor discord.js di game-core.
☐  Mengikuti Engineering Standards untuk struktur, penamaan, log, dan penanganan kesalahan.
☐  Disertai pengujian yang memetakan acceptance criteria, bukan sekadar pengujian yang lulus.
☐  Tidak menambah dependensi baru tanpa alasan tertulis dan persetujuan.
☐  Tidak mengubah skema kecuali melalui migrasi bernomor yang disetujui.
☐  Tidak melewati pemeriksaan permission, validasi, atau audit.
☐  Tidak mengubah aturan permainan atau angka ekonomi; seluruh angka berasal dari Economy Design Document.
☐  Tidak menulis teks untuk pemain di luar Message Catalogue.
☐  Seluruh asumsi dinyatakan secara eksplisit dalam ringkasan keluaran.
### 10.5 AI Sebagai Reviewer
| Peran Review | Fokus | Batasan |
| Code reviewer | Kesesuaian dengan standar, keterbacaan, penanganan kesalahan. | Tidak menggantikan pemahaman manusia terhadap kode fondasi. |
| Architecture reviewer | Pelanggaran lapisan, ketergantungan tersembunyi, konsistensi dengan ADR. | Rekomendasi perubahan arsitektur tetap melalui ADR. |
| Security reviewer | Otorisasi, validasi, transaksi, idempotensi, kebocoran data. | Tidak menggantikan pengujian eksploit nyata. |
| Test generator | Kasus tepi, jalur kegagalan, skenario bersamaan. | Pengujian harus diverifikasi memetakan requirement. |
| Documentation reviewer | Penyimpangan antara dokumen dan kode, istilah yang tidak konsisten. | Keputusan dokumen mana yang benar tetap di tangan manusia. |
| Aturan approval Review AI adalah masukan, bukan persetujuan. Tidak ada perubahan yang dianggap disetujui hanya karena AI menyatakannya benar. Satu praktik yang sangat membantu: lakukan review pada sesi AI yang berbeda dari sesi yang menulis kode, karena AI cenderung membenarkan keputusan yang baru saja ia buat sendiri. |
Untuk keputusan dengan reasoning level Extra High (§10.6) — misalnya desain transaksi dan penguncian dompet, threat modeling, dan deteksi faucet tersembunyi — pemisahan sesi tidak menghilangkan kemungkinan blind spot yang konsisten pada model yang sama. Sebagai pelengkap opsional, gunakan salah satu: model AI yang berbeda sebagai reviewer kedua, atau checklist manual tanpa bantuan AI untuk item paling kritis. Ini anjuran, bukan syarat gate.
### 10.6 Panduan Pemilihan Mode dan Reasoning Level
Rekomendasi pada setiap fase memakai karakteristik, bukan nama produk, karena nama produk berubah cepat. Terjemahkan karakteristik ini ke alat yang tersedia saat itu.
| Karakteristik | Cocok Untuk | Hindari Untuk |
| Chat — fast/general reasoning | Eksplorasi ide, iterasi teks, pertanyaan singkat, ringkasan. | Keputusan arsitektur, analisis konkurensi, threat modeling. |
| Chat — deep reasoning | Analisis trade-off, deteksi konflik, pemikiran adversarial, review. | Pekerjaan mekanis bervolume tinggi. |
| Mode dokumen panjang | Menyusun dokumen terstruktur dari keputusan yang sudah diambil. | Mengambil keputusan desain. |
| Lingkungan coding agent | Implementasi lintas berkas, menjalankan pengujian, penyiapan lingkungan. | Desain awal dan keputusan yang belum ditulis. |
| Reasoning Level | Kapan Dipakai |
| Light | Strukturisasi, format, ringkasan, pekerjaan mekanis. |
| Medium | Drafting substantif, implementasi biasa, penyusunan checklist. |
| High | Analisis lintas dokumen, desain komponen, pengujian konkurensi, review. |
| Extra High | Hanya untuk keputusan yang paling mahal dibatalkan: gaya arsitektur, desain transaksi dan penguncian, threat modeling, deteksi faucet tersembunyi, review akhir GDD. |
## 11. Definition of Ready dan Definition of Done
Definition of Ready (DoR) menjawab “bolehkah pekerjaan ini dimulai?”. Definition of Done (DoD) menjawab “bolehkah pekerjaan ini dinyatakan selesai?”. Keduanya ditetapkan sebelum pekerjaan dimulai, bukan dinegosiasikan di tengah jalan.
### 11.1 Requirement
#### Definition of Ready
☐  Sumber requirement tersedia: aturan GDD asal berstatus baseline atau, untuk requirement web admin, keputusan OQ-005/OQ-007 yang sudah ditutup atau Change Request berstatus Approved. Bab GDD berlabel draf Post-MVP bukan sumber yang memenuhi butir ini (§15).
☐  Tidak ada Open Question blocking terkait yang jatuh tempo untuk pekerjaan ini (kolom Decision Deadline, §15).
☐  Angka yang dibutuhkan sudah tersedia di Economy Design Document.
#### Definition of Done
☐  Memiliki ID unik dan rujukan GAME-### (untuk requirement web admin: rujukan keputusan OQ-005/OQ-007 atau CR yang disetujui).
☐  Memiliki acceptance criteria dalam format GIVEN–WHEN–THEN.
☐  Dapat diuji secara otomatis.
☐  Tercatat di Requirement Traceability Matrix.
### 11.2 Architecture
#### Definition of Ready
☐  NFR dan System Constraints tersedia.
☐  Scope MVP sudah dibekukan.
☐  Opsi yang akan ditimbang sudah teridentifikasi.
#### Definition of Done
☐  Keputusan tertulis sebagai ADR berstatus Accepted.
☐  Konsekuensi negatif dan revisit condition tertulis.
☐  Architecture Document dan diagram diperbarui.
☐  Dampak terhadap dokumen lain sudah dianalisis.
### 11.3 Feature
#### Definition of Ready
☐  Requirement ID tersedia.
☐  Acceptance criteria tersedia.
☐  UI/UX tersedia di Command Catalogue dan Message Catalogue, atau untuk web admin di Web Admin UX Specification (OS-UX-004), bila diperlukan.
☐  Database impact dianalisis; migrasi dirancang bila perlu.
☐  Economy impact dianalisis; angka tersedia di Economy Design Document.
☐  Security impact dianalisis; permission tersedia di Permission Matrix.
☐  Test scenario tersedia.
☐  Dependency diketahui dan seluruh prasyarat sudah selesai.
☐  Kondisi Gate yang tertunda untuk sistem ini (tercatat di Gate Log) sudah ditutup.
#### Definition of Done
☐  Seluruh acceptance criteria terpenuhi dan diuji.
☐  Pengujian unit dan integrasi lulus di pipeline CI.
☐  Subset skenario Abuse Scenario Catalogue yang relevan dengan irisan telah dijalankan dan hasilnya tercatat.
☐  Pengujian konkurensi lulus bila fitur menyentuh saldo, inventory, atau cooldown.
☐  Review checklist dijalankan pada sesi terpisah.
☐  Seluruh mutasi nilai tercatat di audit log.
☐  Dokumen terdampak dan traceability matrix diperbarui.
☐  Uji terima manual di server pengembangan dilakukan.
☐  Kompromi teknis tercatat di Technical Debt Register.
### 11.4 Pull Request
#### Definition of Ready
☐  Perubahan terfokus pada satu tujuan.
☐  Deskripsi mencantumkan ID requirement atau CR.
☐  Pipeline CI lulus di cabang.
#### Definition of Done
☐  Review checklist lengkap, termasuk bagian kode hasil AI.
☐  Tidak ada pelanggaran aturan lapisan.
☐  Tidak ada dependensi baru tanpa alasan tertulis.
☐  Tidak ada rahasia, token, atau data sensitif dalam perubahan.
☐  Pesan commit mengikuti konvensi.
### 11.5 Release
#### Definition of Ready
☐  Seluruh fitur dalam rilis memenuhi Feature DoD.
☐  Tidak ada cacat pemblokir terbuka.
☐  Migrasi sudah dianalisis keamanannya.
☐  Catatan rilis sudah disusun.
☐  Bila rilis ini membuka bot di luar kelompok uji: kebijakan data pemain Phase 9 sudah diterapkan dan OQ-009b sudah ditutup.
#### Definition of Done
☐  Cadangan diambil dan diverifikasi sebelum migrasi.
☐  Rilis diterapkan sesuai Deployment Runbook.
☐  Pemeriksaan kesehatan dan versi terverifikasi di produksi.
☐  Metrik teknis dan ekonomi dipantau selama periode pasca-rilis.
☐  Catatan rilis diumumkan kepada pemain.
☐  Change Log diperbarui.
## 12. Master Project Gates
Gate adalah titik pemeriksaan formal antara kelompok fase. Status gate hanya satu dari tiga: GO, GO WITH CONDITIONS, atau NO-GO. Kondisi pada GO WITH CONDITIONS wajib memiliki pemilik dan tenggat; kondisi tanpa tenggat adalah NO-GO yang tidak diakui. Kondisi yang melewati tenggatnya tanpa ditutup berubah menjadi NO-GO untuk pekerjaan yang bergantung padanya, dan dicatat pada entri Gate Log berikutnya. Penutupan kondisi boleh dicatat kapan pun sebagai entri Gate Log tambahan yang merujuk gate asal kondisinya. Setelah G10 tidak ada gate berikutnya: kondisi yang lewat tenggat dicatat sebagai entri Gate Log tambahan pada siklus Phase 18 tempat hal itu terjadi, dan setiap entri tambahan ditinjau pada gate masuk rilis berikutnya (Phase 18 §P).
Baris GO WITH CONDITIONS pada bagian P setiap fase menyebut jenis kondisi yang diizinkan. Pemilik dan tenggat setiap kondisi diisi saat kondisi dicatat di Gate Log, kecuali baris itu sudah menetapkannya. Entry Criteria yang berbunyi “Gate N berstatus GO” juga terpenuhi oleh GO WITH CONDITIONS selama tidak ada kondisinya yang lewat tenggat; pekerjaan yang bergantung pada kondisi yang masih terbuka tetap tidak boleh dikunci sebelum kondisi itu ditutup.
Gambar 5 — Peta gate sepanjang lifecycle.
| Gate | Required Deliverables | Required Approvals | Blocking Conditions |
| G0 — Vision Approved | Project Charter 1.0, Product Vision 1.0, Risk Register awal | Product Owner | Success criteria tidak terukur; scope ekonomi belum diputuskan |
| G1 — Game Design Approved | Core Loop Document 1.0, GDD 1.0, Rule Index, Source & Sink Inventory | Product Owner, Game Designer | Loop tidak tertutup; aturan tidak dapat diuji; konflik aturan |
| G2 — Requirements Baseline | SRS 1.0, Requirement Traceability Matrix | Product Owner, Architect | FR tanpa acceptance criteria; NFR tanpa angka |
| G3 — MVP Scope Freeze | MVP Scope Baseline, Out of Scope Register, Definition of Done | Product Owner | Dependensi MVP ke non-MVP; scope tidak bertanggal |
| G4 — Architecture Approved | Architecture Document 1.0, diagram, ADR | Architect | Logika permainan belum terpisah dari Discord; tidak ada ADR |
| G5 — Data & Economy Approved | Database Specification, ERD, Concurrency Design, Economy Design Document, hasil simulasi (status 0.9; baseline di G6, §3.2) | Architect, Game Designer | Operasi ekonomi tanpa desain transaksi; faucet melebihi sink; OQ-008 terbuka |
| G6 — Security & API Approved | API Specification, OpenAPI, Threat Model, Permission Matrix, Audit Spec (status Review saat dinilai); seluruh dokumen jendela §3.2 dinaikkan ke 1.0 saat G6 ditutup | Architect | Endpoint tanpa permission; ancaman tinggi tanpa keputusan; OQ-009a terbuka |
| G7 — Development Ready | UX Specification, Engineering Standards, lingkungan terverifikasi, pipeline CI, DoR | Engineer, Architect | Isu lingkungan terbuka; aturan lapisan tidak ditegakkan; OQ-010 terbuka |
| G8 — MVP Feature Complete | Fondasi dan seluruh irisan MVP, traceability lengkap | Engineer, Product Owner | Requirement MVP tanpa implementasi; pengujian gagal |
| G9 — QA Approved | Test Matrix, laporan konkurensi, eksploit, simulasi, UAT | Reviewer/QA, Product Owner | Eksploit berhasil; cacat menyentuh nilai |
| G10 — Production Ready | Deployment Runbook, Operations Runbook, cadangan terverifikasi | Operator, Product Owner | Cadangan tidak pernah dipulihkan; tidak ada pemantauan ekonomi; rilis ke publik tanpa kebijakan data pemain Phase 9 yang diterapkan atau dengan OQ-009b terbuka |
### 12.1 Exit Checklist Gabungan per Gate
Setiap gate dinyatakan GO hanya bila seluruh Exit Criteria pada fase-fase yang menyumbangnya terpenuhi. Checklist rinci ada di bagian O. Exit Criteria masing-masing fase. Pada saat menutup gate, catat hal berikut dalam satu entri log gate:
| GATE LOG Gate            : G# Tanggal         : YYYY-MM-DD Fase Tercakup   : Phase #, Phase # Status          : GO / GO WITH CONDITIONS / NO-GO Deliverables    : Document ID + versi (seluruhnya)                   (G5/G6: versi Review yang dinilai; G6 juga versi 1.0, §3.2) Conditions      : (bila ada) kondisi — pemilik — tenggat Open Questions  : blocking jatuh tempo: 0 / blocking terjadwal: n (ID) / non-blocking: n Jeda Tinjau     : tgl dokumen selesai / tgl tinjau (min. +1 hari), §12.2 Approved By     : Catatan         : |
### 12.2 Aturan Jeda-lalu-Tinjau untuk Kriteria Subjektif
Kriteria yang dapat diperiksa mesin ditegakkan oleh alat (lint, CI, uji pemulihan). Untuk kriteria Exit yang hanya dapat dinilai lewat pembacaan manusia — misalnya “dapat dibaca orang lain tanpa penjelasan tambahan” atau “seluruh Open Question blocking yang jatuh tempo sudah ditutup” — berlaku aturan berikut:
Jeda. Kriteria subjektif hanya boleh dicentang pada sesi terpisah, minimal satu hari kalender setelah dokumen terkait dinyatakan selesai ditulis — aturan yang sama dengan ADR pada §4.3.
Bukti ringkas. Untuk setiap kriteria subjektif pada G0, G1, G3, G5, dan G9, tulis satu sampai tiga kalimat di kolom Catatan Gate Log: apa yang dibaca ulang dan apa yang ditemukan. Centang tanpa catatan dianggap belum diperiksa.
Hasil negatif dihormati. Bila peninjauan ulang menemukan masalah, gate berstatus NO-GO atau GO WITH CONDITIONS dengan pemilik dan tenggat, bukan dicentang dengan catatan “nanti diperbaiki”.
Opsional, bukan kewajiban: untuk gate berdampak tinggi, minta satu orang lain (teman atau pemain awal) membaca dokumen atau mendengarkan penjelasannya, lalu catat tanggapannya sebagai bukti tambahan. Aturan ini tidak membentuk komite atau approval pihak luar.
# BAGIAN IV — REGISTER PROYEK
Register adalah dokumen hidup yang diperbarui sepanjang lifecycle. Ketiganya disimpan di repositori dokumentasi (lihat Lampiran B) sebagai tabel Markdown atau spreadsheet, dan ditinjau pada setiap penutupan gate serta setiap siklus Phase 18. Isi register pada playbook ini adalah isi awal: saat Phase 0, isinya disalin ke register proyek di docs/00-project/ (Lampiran B), dan sejak itu register proyek yang berlaku.
## 13. Risk Register
Risk Register dibuka di Phase 0 dan diperbarui di setiap fase. Probabilitas dan dampak memakai skala Rendah / Sedang / Tinggi. Entri berikut adalah isi awal yang disarankan untuk Onee-sama — sesuaikan, jangan diterima begitu saja.
| Risk ID | Kategori | Description | P | I | Mitigation | Contingency | Owner | Status |
| RSK-001 | Scope | Feature creep dari ide pribadi membuat MVP tidak pernah selesai. | T | T | Scope freeze bertanggal, Idea Backlog, CR untuk perubahan. | Pangkas MVP ke loop tertutup terkecil. | PO | Open |
| RSK-002 | Economy | Inflasi mata uang karena faucet melebihi sink pada pemain intensif. | T | T | Model faucet/sink, simulasi sebelum rilis, telemetry harian. | Rebalancing dengan pengumuman; sink sementara melalui event. | GD | Open |
| RSK-003 | Database | Race condition menghasilkan reward atau item ganda. | S | T | Row lock, idempotency key, uji konkurensi. | Koreksi berbasis ledger sesuai prosedur. | ARC | Open |
| RSK-004 | Security | Token bot bocor melalui repositori atau log. | S | T | Secrets di luar repositori, larangan log data sensitif, dua token terpisah. | Rotasi token segera sesuai prosedur insiden. | OPS | Open |
| RSK-005 | Game design | Mekanik pencurian rumah memicu toksisitas dan churn pemain kasual. | S | S | Batas harian, perlindungan pemain baru, kompensasi. | Nonaktifkan melalui penanda fitur. | GD | Open |
| RSK-006 | Economy | Gambling menjadi faucet tersembunyi atau terasa tidak adil. | S | S | Tetapkan posisi, hitung nilai harapan, simulasi. | Sesuaikan peluang melalui CR. | GD | Open |
| RSK-007 | Architecture | Logika permainan bocor ke command handler. | T | S | Paket game-core terpisah, lint penegak lapisan. | Refaktor terjadwal sebagai utang teknis. | ARC | Open |
| RSK-008 | AI-generated code | Kode AI terlihat benar tetapi melanggar invarian transaksi. | T | T | Review sesi terpisah, pengujian konkurensi wajib, checklist AI. | Rollback dan perbaikan dengan uji regresi. | ENG | Open |
| RSK-009 | AI-generated code | AI mengarang aturan atau angka yang tidak ada di dokumen. | T | S | Larangan invent requirement, format OPEN QUESTION, lampiran dokumen. | Audit kode terhadap Economy Design Document. | ENG | Open |
| RSK-010 | Infrastructure | Kegagalan satu instance EC2 menghentikan seluruh layanan. | R | T | Cadangan di luar instance, runbook pemulihan teruji. | Pulihkan ke instance baru dari cadangan. | OPS | Open |
| RSK-011 | Infrastructure | Citra kontainer tidak kompatibel dengan arsitektur ARM. | S | S | Bangun di pipeline dengan arsitektur target eksplisit. | Rollback ke citra sebelumnya. | OPS | Open |
| RSK-012 | Operational | Biaya AWS melebihi anggaran. | S | S | Billing alert sejak hari pertama, satu instance, tanpa layanan terkelola. | Turunkan ukuran instance; tunda fitur berbiaya. | OPS | Open |
| RSK-013 | Product | Pengembangan berhenti karena kelelahan atau kesibukan kerja utama. Beban bertambah karena web admin masuk MVP (OQ-005, OQ-007). | T | T | Irama berkelanjutan, scope kecil, dokumentasi agar mudah dilanjutkan. Kedalaman dokumen proporsional risiko (§1.2); fitur web admin dibatasi pada cakupan OQ-007. | Mode pemeliharaan: hanya perbaikan keamanan. | PO | Open |
| RSK-014 | Operational | Lingkungan pengembangan tidak dapat dipercaya (konflik porta 5432). | T | S | Docker sebagai satu-satunya penyedia, verifikasi porta. | Runbook penyiapan ulang dari nol. | ENG | Open |
| RSK-015 | Security | Transfer antar-akun dipakai untuk mencuci nilai dari akun ganda. | S | S | Biaya dan batas transfer, pemantauan pola melingkar. | Pembekuan akun dan koreksi ledger. | ARC | Open |
Keterangan: P = Probability, I = Impact, dengan skala T (Tinggi), S (Sedang), R (Rendah). Owner: PO = Product Owner, GD = Game Designer, ARC = Architect, ENG = Engineer, OPS = Operator.
## 14. Technical Debt Register
Utang teknis adalah kompromi yang disengaja: memilih solusi lebih cepat hari ini dengan biaya di kemudian hari. Utang itu sendiri bukan masalah — utang yang tidak tercatat adalah masalahnya. Aturan register ini:
Setiap TODO, FIXME, atau solusi sementara di dalam kode wajib merujuk ID TD-###. Komentar TODO tanpa ID ditolak saat review.
Setiap entri memiliki prioritas dan fase target. Utang tanpa target adalah utang yang tidak akan pernah dibayar.
Pada Phase 18, porsi tetap setiap siklus dialokasikan untuk mengurangi register ini.
Utang yang berdampak lintas modul wajib juga dicatat sebagai ADR, karena ia adalah keputusan arsitektur.
| TD-ID | Description | Reason | Impact | Priority | Target Phase | Affected Component | Resolution |
| TD-001 | Validasi input command masih tersebar di tiap command. | Kerangka command belum selesai saat irisan pertama. | Inkonsistensi pesan kesalahan. | Sedang | Phase 14 | apps/bot | Pindahkan ke kerangka command terpusat. |
| TD-002 | Metrik ekonomi dihitung dengan kueri langsung, belum teragregasi. | Volume data masih kecil. | Beban basis data naik seiring pertumbuhan. | Rendah | Phase 18 | packages/db | Tabel agregat harian oleh worker. |
| TD-003 | Konfigurasi produksi masih berupa berkas di instance. | Menghindari biaya layanan pengelola rahasia di MVP. | Rotasi rahasia manual. | Sedang | Phase 18 | infrastructure | Evaluasi layanan pengelola rahasia saat skala naik. |
Tiga entri di atas adalah contoh format; isi nyata dicatat pada saat kompromi terjadi.
## 15. Open Questions Register
Register ini adalah tempat seluruh ketidakjelasan — baik yang ditemukan manusia maupun yang ditandai AI dengan format OPEN QUESTION. Tidak ada pertanyaan yang boleh dijawab dengan asumsi diam-diam. Pertanyaan blocking wajib ditutup sebelum gate atau aktivitas yang disebut pada kolom Decision Deadline-nya (lihat arti kolom Blocking di bawah).
Arti kolom Blocking: pertanyaan blocking memblokir gate atau aktivitas yang disebut pada kolom Decision Deadline. Saat sebuah gate dinilai, OQ blocking dihitung jatuh tempo bila tenggatnya adalah gate itu atau lebih awal; OQ blocking dengan tenggat sesudahnya dicatat sebagai blocking terjadwal dan tidak menghalangi gate tersebut. OQ jatuh tempo yang masih terbuka membuat gate berstatus NO-GO.
Entri di bawah ini adalah isi awal register (lihat pembuka Bagian IV). Sejak Phase 0, Open Questions Register proyek (OS-OQ) yang berlaku.
| OQ-ID | Question | Context | Blocking? | Owner | Decision Deadline | Decision | Related Documents |
| OQ-001 | Apakah ekonomi bersifat global lintas server atau terisolasi per guild? | Menentukan kunci hampir seluruh tabel. | Ya | PO | Sebelum Gate 0 | — | OS-CHT-001, OS-DB-001 |
| OQ-002 | Apakah pemain boleh memiliki lebih dari satu profesi? | Menentukan bentuk sirkulasi dan volume marketplace. | Ya | GD | Sebelum Gate 1 | — | OS-LOOP-001 |
| OQ-003 | Apa posisi gambling dalam ekonomi: sink, hiburan netral, atau faucet terkendali? | Peluang menang saat ini 35% tanpa tujuan tertulis. | Ya | GD | Sebelum pekerjaan desain atau implementasi gambling dimulai, di fase mana pun (lihat OQ-006 dan Catatan Klarifikasi OQ-003/OQ-006) | — | OS-GDD-001, OS-ECO-001 |
| OQ-004 | Apakah korban pencurian rumah mendapat periode perlindungan? | Risiko toksisitas (RSK-005). | Tidak | GD | Sebelum desain housing | — | OS-GDD-001 |
| OQ-005 | Apakah web admin masuk MVP atau Post-MVP? | Menentukan kebutuhan alternatif moderasi. | Ya | PO | Sebelum Gate 3 | DIPUTUSKAN 2026-09-24 (PO): web admin masuk MVP; cakupan fitur di OQ-007. Dikonfirmasi PO 2026-09-25; Pass 3 Report §5. | OS-MVP-001 |
| OQ-006 | Apakah posisi dan angka gambling wajib final sebelum Gate 5 GO, meski gambling berstatus Post-MVP? | AUD-ECO-001: Phase 4, Phase 7 §O, dan Gate 5 tidak selaras. | Ya | PO | Sebelum Gate 5 | DIPUTUSKAN 2026-09-24 (PO, PD-01 Opsi B): gambling Post-MVP; angkanya boleh belum final pada Gate 5 melalui GO WITH CONDITIONS, wajib final sebelum irisan gambling di Phase 14. Dikonfirmasi PO 2026-09-25; Pass 3 Report §5. Lihat Catatan Klarifikasi OQ-006. | OS-MVP-001, OS-ECO-001 |
| OQ-007 | Fitur web admin apa saja yang termasuk MVP? | Turunan OQ-005; mencegah “web admin MVP” diartikan sebagai seluruh fitur web admin. | Ya | PO | Sebelum Gate 3 | DIPUTUSKAN 2026-09-24 (PO): lihat Catatan Keputusan OQ-007 di bawah tabel. Dikonfirmasi PO 2026-09-25; Pass 3 Report §5. | OS-SRS-001, OS-MVP-001, OS-UX-004, OS-SEC-003, OS-API-001 |
| OQ-008 | Apakah entitas sistem Post-MVP yang sudah ada pada skema Drizzle dipertahankan sebagai “disiapkan, tidak diaktifkan”, atau dihapus/ditunda? | AUD-MVP-001: skema dibuat sebelum MVP Scope Baseline. | Ya | PO + Architect | Sebelum Gate 5 | — | OS-DB-001, OS-DB-004, OS-MVP-001 |
| OQ-009a | Bagaimana kebijakan data pemain dirancang: kategori data, masa simpan, penghapusan atau keluar permanen, pemutusan tautan identitas pada ledger append-only beserta batasnya, penerapan ulang setelah pemulihan cadangan, serta pelaksana dan mekanismenya? | AUD-SEC-001; Pass 4 P4-06: keputusan desain yang diambil di Phase 9. | Ya | PO + Architect | Sebelum Gate 6 | — | OS-SEC-001, OS-OPS-003 |
| OQ-009b | Kewajiban hukum dan ketentuan pengembang Discord apa yang berlaku atas data pemain, dan apakah pemutusan tautan identitas memadai? Diverifikasi dari sumber resmi. | AUD-SEC-001; Pass 4 P4-06: verifikasi eksternal sebelum bot dibuka ke publik. | Ya | PO | Sebelum rilis publik pertama | — | OS-SEC-001 |
| OQ-010 | Apakah kredensial deploy pada pipeline CI/CD tunduk pada aturan rotasi dan pemisahan yang sama dengan token bot dev/produksi? | Pass 2 §12/§18: Phase 12 tidak merujuk balik manajemen secrets Phase 9. | Ya | Architect | Sebelum Gate 7 | — | OS-SEC-001, OS-CI-001 |
| OQ-011 | Apakah “jejak audit” pada navigasi web admin (Phase 10 §E.11) dan konfigurasi angka ekonomi lewat web admin termasuk cakupan OQ-007? | VER-P4-R1 §7: kedua istilah tidak tercantum harfiah pada Catatan Keputusan OQ-007. Sampai diputuskan, berlaku batasan Phase 10 §E.11 dan §E.13. | Tidak | PO | Sebelum Gate 7 | — | OS-UX-004, OS-MVP-001 |
OQ-001 s.d. OQ-005 adalah isi awal register pada v2.0. OQ-006 s.d. OQ-010 ditambahkan pada v2.1 (OS-PLAYBOOK-001/CR-001) dari hasil Pass 2 dan keputusan Product Owner pada Pass 3. Entri dengan kolom Decision terisi sudah ditutup. Pada v2.2 (OS-PLAYBOOK-001/CR-002), OQ-009 dipecah menjadi OQ-009a dan OQ-009b. Pada v2.3 (OS-PLAYBOOK-001/CR-003), OQ-011 serta Catatan Klarifikasi OQ-003/OQ-006 beserta penerapannya ditambahkan.
Catatan Keputusan OQ-007 — diputuskan Product Owner pada 2026-09-24. Termasuk MVP: dashboard (termasuk panel kesehatan ekonomi); konfigurasi; koreksi saldo dan edit inventory pemain; role/kewenangan staff; log aktivitas staff/owner; statistik pemain; switch maintenance; pencarian dan profil pemain; riwayat ledger per pemain (read-only); freeze/suspend pemain; konfirmasi dua langkah dan alasan wajib untuk aksi yang mengubah nilai atau hak akses. Ditunda (menyusul lewat CR): kill switch per fitur, status teknis bot, penanganan permintaan data pemain. Batasan: koreksi berupa entri ledger kompensasi (aturan data: Phase 6 §E.6 dan Concurrency & Transaction Design; permission dan audit: Phase 9; alur: Phase 10; prosedur operasional: Phase 17), angka ekonomi berubah hanya lewat CR (§7.2), role dipetakan ke Permission Matrix, keamanan sesi admin tetap wajib (Phase 9).
Catatan Klarifikasi OQ-006 — klarifikasi 2026-09-25 (PO, Pass 4 Q1): “irisan gambling di Phase 14” dibaca sebagai “pekerjaan desain atau implementasi gambling, di fase mana pun”. Teks keputusan OQ-006 tidak berubah. Lingkup frasa tersebut dijelaskan pada Catatan Klarifikasi OQ-003/OQ-006 di bawah.
Catatan Klarifikasi OQ-003/OQ-006 — klarifikasi 2026-09-25 (PO, Pass 4 re-verification Q5, opsi (a); tercatat di OS-PLAYBOOK-001-VER-P4-R1 §5.3): jangkar tenggat “pekerjaan desain atau implementasi gambling” berlaku untuk desain rinci dan implementasi gambling sebagai fitur. Bab GDD berlabel draf Post-MVP (Phase 2), serta desain teknis atau UX yang menyebut gambling di Phase 6, 7, dan 10, tidak termasuk pekerjaan tersebut dan tidak memicu tenggat; angka di dalamnya hanya acuan. Ketentuan yang sama berlaku untuk housing. Teks keputusan OQ-006 dan pertanyaan OQ-003 tidak berubah; OQ-003 tetap terbuka dan blocking.
Penerapan Catatan Klarifikasi OQ-003/OQ-006 (OS-PLAYBOOK-001/CR-003.03): (1) Pekerjaan yang memicu tenggat dimulai saat sistem masuk ruang lingkup kerja, yaitu saat Change Request yang memasukkannya ke MVP Scope Baseline disetujui, saat tahap 2 Feature Development Workflow (§9) dimulai, atau saat Phase 18 §Q mengembalikan sistem itu ke Phase 1–2 — mana yang lebih dulu. (2) Langkah pembuka — menutup OQ-003, menurunkan angka dengan metode Phase 7, menjalankan simulasi, dan mencatat penutupan kondisi angka Gate 5 di Gate Log (§12) — diselesaikan sebelum titik masuk pada butir (1) tercapai, yaitu sebelum CR itu disetujui, sebelum tahap 2 §9 dimulai, atau sebelum kembali ke Phase 1–2; langkah pembuka bukan pekerjaan yang dipicu tenggat. (3) Draf dan angka acuan, termasuk requirement yang diturunkan darinya, tidak memenuhi DoR §11.1 dan §11.3, dan tidak menjadi aturan GDD atau angka Economy Design Document tanpa langkah pembuka dan Change Request. (4) Untuk housing, ketentuan ini berlaku bila MVP Scope Baseline menempatkannya di Post-MVP sehingga kondisi Gate 5 mencakupnya; sejak tanggal MVP Scope Baseline disetujui, angka pada bab housing di GDD berstatus acuan sampai langkah pembuka selesai dan Change Request disetujui, dan tenggat OQ-004 (“Sebelum desain housing”) dibaca dengan cara yang sama. (5) Kondisi Gate yang hanya menyatakan status draf — bab GDD pada Gate 1 atau tabel pada Gate 5 — bertenggat sebelum implementasi sistem terkait dan ditutup oleh Change Request yang menyelesaikannya (DoR §11.3).
# BAGIAN V — LAMPIRAN
## Lampiran A — ONEE-SAMA AI PROMPT LIBRARY
Pustaka ini berisi 28 prompt siap pakai. Prompt pada bagian J di setiap fase adalah versi lengkap untuk menjalankan fase tersebut; prompt di pustaka ini adalah versi ringkas yang dipakai berulang lintas fase. Bila keduanya berbeda, prompt pada bagian J yang berlaku.
### Cara Memakai Pustaka
Tempel Aturan Kerja Onee-sama di bawah ini pada awal setiap sesi AI, lalu ganti [PHASE #] dengan fase yang sedang berjalan.
Pilih prompt yang sesuai dan ganti setiap [ATTACH ...] dengan dokumen nyata.
Pindahkan setiap OPEN QUESTION pada keluaran AI ke Open Questions Register.
Perlakukan keluaran AI sebagai draft sampai divalidasi terhadap checklist fase terkait.
| ATURAN KERJA ONEE-SAMA (tempel di awal setiap sesi AI) 1. Dokumen terlampir adalah Source of Truth. Bila bertentangan dengan pengetahuan    umummu, dokumen yang menang. 2. Jangan mengarang requirement, aturan permainan, atau angka ekonomi.    Informasi yang tidak ada ditulis sebagai:    OPEN QUESTION: <pertanyaan> | Blocking: Ya/Tidak | Impact: <dampak> 3. game-core tidak boleh mengenal Discord. Logika permainan tidak boleh berada    di command handler. 4. Setiap mutasi nilai wajib atomik, idempoten, dan tercatat di audit log. 5. Jangan menambah dependensi, mengubah skema, atau mengubah aturan tanpa    menyatakannya sebagai usulan Change Request, kecuali revisi 0.9.n dokumen    dalam jendela desain bersama §3.2 sebelum Gate 6 ditutup (dicatat di riwayat revisi). 6. Nyatakan setiap asumsi secara eksplisit di akhir jawaban. 7. Laporkan kegagalan dan ketidakpastian apa adanya. Fase saat ini: [PHASE #] |
| Kode | Prompt | Kode | Prompt |
| P-01 | Product Vision Review | P-15 | Security Threat Modeling |
| P-02 | GDD Creation | P-16 | UX Planning |
| P-03 | GDD Review | P-17 | Coding Standard Creation |
| P-04 | SRS Generation | P-18 | Repository Scaffold Review |
| P-05 | Requirement Review | P-19 | Feature Implementation |
| P-06 | MVP Scope Analysis | P-20 | Code Review |
| P-07 | Architecture Design | P-21 | Security Code Review |
| P-08 | Architecture Review | P-22 | Test Generation |
| P-09 | ADR Creation | P-23 | Regression Analysis |
| P-10 | Database Design | P-24 | Bug Investigation |
| P-11 | ERD Review | P-25 | Deployment Review |
| P-12 | Economy Analysis | P-26 | Incident Analysis |
| P-13 | Economy Simulation Planning | P-27 | Change Request Analysis |
| P-14 | API Design | P-28 | Documentation Synchronization |
### P-01. Product Vision Review
Dipakai pada: Phase 0, sebelum Gate 0.
| PERAN      : Product strategist yang skeptis dan kritis. OBJECTIVE  : Menguji ketajaman, konsistensi, dan keterukuran Project Charter dan Product Vision.   INPUT DOCUMENTS   [ATTACH PROJECT CHARTER]   [ATTACH PRODUCT VISION]   TASKS   1. Tandai pernyataan visi yang terlalu umum untuk membantu memutuskan penolakan fitur.   2. Uji setiap success criteria: dapat diukur atau tidak.   3. Tandai kontradiksi antara visi, non-goals, dan constraint.   4. Identifikasi risiko strategis yang belum tercatat.   OUTPUT FORMAT : Tabel temuan: bagian, masalah, tingkat keparahan, usulan perbaikan.   VALIDATION   - Setiap temuan merujuk kalimat spesifik dalam dokumen.   - Tidak mengusulkan fitur baru.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-02. GDD Creation
Dipakai pada: Phase 2, per bab sistem.
| PERAN      : Senior game designer untuk ekonomi berbasis pemain. OBJECTIVE  : Menyusun satu bab GDD yang presisi dan dapat diuji.   INPUT DOCUMENTS   [ATTACH CORE LOOP DOCUMENT]   [ATTACH JOB ECOSYSTEM MAP]   [ATTACH BAB GDD YANG SUDAH SELESAI]   TASKS   1. Tulis tujuan sistem.   2. Tulis aturan inti ber-ID GAME-###.   3. Tulis aturan tepi: batas nilai, inventory penuh, saldo nol, aksi bersamaan.   4. Tulis kondisi kegagalan dan interaksi dengan sistem lain.   5. Tulis anti-exploit rules khusus sistem ini.   6. Daftarkan source, sink, dan balancing assumption.   OUTPUT FORMAT : Markdown, satu aturan per baris diawali ID.   VALIDATION   - Setiap aturan dapat dijawab benar/salah oleh sebuah test.   - Angka yang belum ditetapkan ditulis sebagai OPEN QUESTION.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-03. GDD Review
Dipakai pada: Phase 2, sebelum Gate 1.
| PERAN      : Reviewer desain permainan dan penguji eksploit. OBJECTIVE  : Menemukan konflik, celah, dan aturan yang tidak dapat diuji di seluruh GDD.   INPUT DOCUMENTS   [ATTACH GDD LENGKAP]   [ATTACH RULE INDEX]   [ATTACH SOURCE & SINK INVENTORY]   TASKS   1. Temukan aturan yang saling bertentangan antar-bab.   2. Temukan aturan yang tidak dapat diuji.   3. Temukan item tanpa sumber atau tanpa penggunaan.   4. Temukan faucet tanpa sink penyerap.   5. Susun skenario eksploit yang belum dicegah.   OUTPUT FORMAT : Tabel temuan dengan ID aturan terkait dan tingkat keparahan.   VALIDATION   - Setiap temuan merujuk ID GAME-###.   - Bedakan konflik nyata dari ambiguitas.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-04. SRS Generation
Dipakai pada: Phase 3, per modul.
| PERAN      : Requirements engineer untuk sistem transaksional. OBJECTIVE  : Menurunkan FR, NFR, dan SEC dari GDD untuk satu modul.   INPUT DOCUMENTS   [ATTACH GDD BAB TERKAIT]   [ATTACH RULE INDEX]   [ATTACH SYSTEM CONSTRAINTS]   [ATTACH KEPUTUSAN OQ-005 DAN OQ-007, SERTA CR WEB ADMIN YANG DISETUJUI]   TASKS   1. Turunkan FR-### dari setiap aturan GAME-###.   2. Tulis acceptance criteria GIVEN–WHEN–THEN.   3. Tulis NFR-### dengan angka terukur.   4. Tulis SEC-### dari anti-exploit rules.   5. Susun tabel traceability sumber → FR (GAME-###; web admin: OQ-005/OQ-007/CR).   6. Untuk web admin, turunkan FR dan SEC dari keputusan OQ-005/OQ-007 atau CR yang disetujui.   OUTPUT FORMAT : Markdown, satu requirement per blok.   VALIDATION   - Tidak ada FR tanpa rujukan GAME-### atau keputusan OQ-005/OQ-007/CR yang disetujui (web admin).   - Tidak ada NFR tanpa angka.   - Tidak menyebut solusi teknis.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-05. Requirement Review
Dipakai pada: Phase 3, sebelum Gate 2.
| PERAN      : QA analyst yang menilai kualitas requirement. OBJECTIVE  : Memastikan SRS lengkap, konsisten, dan dapat diuji.   INPUT DOCUMENTS   [ATTACH SRS]   [ATTACH REQUIREMENT TRACEABILITY MATRIX]   [ATTACH GDD]   [ATTACH KEPUTUSAN OQ-005 DAN OQ-007, SERTA CR WEB ADMIN YANG DISETUJUI]   TASKS   1. Temukan requirement ganda, bertentangan, atau tidak dapat diuji.   2. Temukan aturan GDD dan fitur web admin OQ-007 yang belum punya requirement.   3. Temukan requirement yang mengandung solusi teknis.   4. Periksa kelengkapan NFR dan SEC.   5. Temukan FR tanpa sumber sah: GAME-###, keputusan OQ-005/OQ-007, atau CR yang disetujui.   OUTPUT FORMAT : Tabel temuan per ID requirement.   VALIDATION   - Setiap temuan menyebut ID.   - Tidak menulis ulang requirement tanpa diminta.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-06. MVP Scope Analysis
Dipakai pada: Phase 4.
| PERAN      : Product manager teknis yang memangkas scope. OBJECTIVE  : Membagi requirement menjadi MVP, Post-MVP, dan Future tanpa memutus loop.   INPUT DOCUMENTS   [ATTACH SRS]   [ATTACH CORE LOOP DOCUMENT DAN GAME PILLARS]   [ATTACH CONSTRAINT WAKTU]   [ATTACH KEPUTUSAN OQ-005, OQ-006, DAN OQ-007 SEBAGAI BATASAN]   TASKS   1. Identifikasi loop tertutup terkecil.   2. Klasifikasikan setiap FR dengan alasan.   3. Temukan dependensi MVP ke non-MVP.   4. Usulkan dua komposisi MVP dan konsekuensinya.   5. Susun Out of Scope Register.   OUTPUT FORMAT : Tabel klasifikasi dengan kolom dependensi.   VALIDATION   - MVP terbukti membentuk loop tertutup.   - Tidak ada dependensi MVP ke non-MVP yang tersisa.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-07. Architecture Design
Dipakai pada: Phase 5.
| PERAN      : Software architect untuk sistem transaksional skala kecil. OBJECTIVE  : Menyusun Architecture Document dengan pemisahan tegas Discord dan domain.   INPUT DOCUMENTS   [ATTACH MVP SCOPE BASELINE]   [ATTACH SRS — NFR]   [ATTACH DAFTAR KEPUTUSAN TEKNIS YANG SUDAH DIAMBIL]   TASKS   1. Susun context dan component diagram.   2. Definisikan tanggung jawab dan batas tiap komponen.   3. Bandingkan modular monolith, microservices, hybrid.   4. Tetapkan aturan lapisan dan cara penegakannya.   5. Tetapkan peran Redis dan jalur menuju sharding.   OUTPUT FORMAT : Markdown dengan diagram Mermaid.   VALIDATION   - Tidak ada jalur domain → discord.js.   - Setiap komponen terpetakan ke requirement.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-08. Architecture Review
Dipakai pada: Phase 5 dan peninjauan kuartalan Phase 18.
| PERAN      : Architecture reviewer independen. OBJECTIVE  : Menguji Architecture Document terhadap requirement, constraint, dan ADR.   INPUT DOCUMENTS   [ATTACH ARCHITECTURE DOCUMENT]   [ATTACH ADR]   [ATTACH SRS — NFR DAN CONSTRAINT]   [ATTACH STRUKTUR KODE SAAT INI — BILA ADA]   TASKS   1. Temukan kebocoran lapisan.   2. Temukan over-engineering terhadap constraint nyata.   3. Temukan NFR yang tidak didukung arsitektur.   4. Periksa ADR dengan revisit condition yang sudah terpenuhi.   OUTPUT FORMAT : Tabel temuan dengan rekomendasi dan urgensi.   VALIDATION   - Rekomendasi perubahan diajukan sebagai kandidat ADR baru.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-09. ADR Creation
Dipakai pada: Setiap keputusan arsitektur.
| PERAN      : Architect yang mendokumentasikan keputusan. OBJECTIVE  : Menulis satu ADR lengkap dan jujur.   INPUT DOCUMENTS   [ATTACH KONTEKS KEPUTUSAN]   [ATTACH ARCHITECTURE DOCUMENT]   [ATTACH ADR TERKAIT]   TASKS   1. Tulis context.   2. Tulis minimal tiga opsi dengan kelebihan dan kekurangan.   3. Tulis decision dan reasoning.   4. Tulis konsekuensi positif dan negatif.   5. Tulis risks dan revisit condition terukur.   OUTPUT FORMAT : Format template ADR pada Bab 8.   VALIDATION   - Konsekuensi negatif wajib ada.   - Revisit condition harus terukur.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-10. Database Design
Dipakai pada: Phase 6.
| PERAN      : Database architect untuk konsistensi tinggi. OBJECTIVE  : Menyusun domain model, ERD, dan Database Specification.   INPUT DOCUMENTS   [ATTACH GDD]   [ATTACH SRS — BUSINESS RULES]   [ATTACH ARCHITECTURE DOCUMENT]   [ATTACH SKEMA DRIZZLE YANG ADA]   [ATTACH MVP SCOPE BASELINE]   TASKS   1. Susun domain model sebelum tabel.   2. Susun ERD dan table specification.   3. Rancang transaksi, penguncian, idempotensi per operasi ekonomi, termasuk sumber      kunci idempotensi untuk scheduler dan antrian web admin.   4. Rancang indeks dari pola kueri.   5. Bandingkan skema yang ada dengan GDD, SRS, dan MVP Scope Baseline; klasifikasikan      setiap selisih ke kategori (a)–(d) Phase 6 §E.15.   OUTPUT FORMAT : Markdown, tabel spesifikasi, ERD Mermaid.   VALIDATION   - Tidak ada jalur saldo negatif.   - Tidak ada item bertambah tanpa catatan.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-11. ERD Review
Dipakai pada: Phase 6, sebelum Gate 5.
| PERAN      : Reviewer desain data. OBJECTIVE  : Menguji ERD dan table specification terhadap GDD dan SRS.   INPUT DOCUMENTS   [ATTACH ERD]   [ATTACH DATABASE SPECIFICATION]   [ATTACH GDD]   [ATTACH SRS]   TASKS   1. Temukan entitas tanpa requirement.   2. Temukan requirement tanpa wadah data.   3. Temukan data ganda sumber inkonsistensi.   4. Temukan kunci atau constraint yang hilang.   5. Temukan indeks yang tidak perlu atau kurang.   OUTPUT FORMAT : Tabel temuan per tabel dan kolom.   VALIDATION   - Setiap temuan menyebut tabel dan kolom.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-12. Economy Analysis
Dipakai pada: Phase 7 dan setiap rebalancing.
| PERAN      : Game economy designer kuantitatif. OBJECTIVE  : Menghitung keseimbangan faucet dan sink per profil pemain.   INPUT DOCUMENTS   [ATTACH ECONOMY DESIGN DOCUMENT]   [ATTACH SOURCE & SINK INVENTORY]   [ATTACH SESSION MODEL]   [ATTACH MVP SCOPE BASELINE]   TASKS   1. Hitung perolehan harian per faucet.   2. Hitung pengeluaran harian per sink.   3. Hitung rasio untuk profil kasual, reguler, intensif.   4. Cari faucet tersembunyi lintas sistem.   5. Bila gambling termasuk scope pekerjaan (OQ-006), hitung nilai harapan gambling.   OUTPUT FORMAT : Tabel perhitungan dengan seluruh langkah ditampilkan.   VALIDATION   - Tampilkan perhitungan, bukan hanya kesimpulan.   - Tandai profil yang faucet-nya melebihi sink.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-13. Economy Simulation Planning
Dipakai pada: Phase 7, 14, 15, 18.
| PERAN      : Analis simulasi ekonomi. OBJECTIVE  : Merancang simulasi populasi pemain untuk menguji angka ekonomi.   INPUT DOCUMENTS   [ATTACH ECONOMY DESIGN DOCUMENT]   [ATTACH ANGKA DARI KODE ATAU KONFIGURASI]   [ATTACH TELEMETRY SPECIFICATION]   TASKS   1. Tetapkan parameter masukan dan sumbernya.   2. Tetapkan komposisi populasi pemain.   3. Tetapkan durasi 30/90/180 hari.   4. Tetapkan metrik keluaran dan ambang lulus.   5. Rancang struktur skrip simulasi.   OUTPUT FORMAT : Spesifikasi simulasi dan ambang lulus.   VALIDATION   - Angka diambil dari kode, bukan dokumen, bila menguji sistem nyata.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-14. API Design
Dipakai pada: Phase 8.
| PERAN      : API designer untuk sistem transaksional. OBJECTIVE  : Menyusun kontrak internal, OpenAPI, dan protokol antrian.   INPUT DOCUMENTS   [ATTACH ARCHITECTURE DOCUMENT]   [ATTACH DATABASE SPECIFICATION]   [ATTACH SRS — USE CASE]   [ATTACH PERMISSION MATRIX]   TASKS   1. Turunkan operasi service dari use case.   2. Rancang bentuk hasil seragam dan katalog kode kesalahan.   3. Tulis OpenAPI 3.1 untuk web admin.   4. Tetapkan validasi, paginasi, rate limit, idempotensi, versioning.   5. Rancang protokol antrian admin ke bot.   OUTPUT FORMAT : Markdown dan blok YAML OpenAPI.   VALIDATION   - Setiap endpoint punya permission.   - Setiap operasi pengubah keadaan idempoten.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-15. Security Threat Modeling
Dipakai pada: Phase 9 dan setiap fitur baru.
| PERAN      : Application security engineer dan analis anti-fraud permainan. OBJECTIVE  : Menyusun threat model teknis dan tingkat permainan.   INPUT DOCUMENTS   [ATTACH ARCHITECTURE DOCUMENT]   [ATTACH API SPECIFICATION]   [ATTACH ECONOMY DESIGN DOCUMENT]   [ATTACH ANTI-EXPLOIT RULES]   TASKS   1. Daftarkan aset dan aktor.   2. Modelkan ancaman per komponen.   3. Analisis penyalahgunaan setiap faucet.   4. Petakan ancaman ke kontrol dan SEC-###.   5. Susun skenario penyalahgunaan untuk QA.   6. Rancang kebijakan retensi dan hak data pemain (OQ-009a).   OUTPUT FORMAT : Threat register dalam tabel.   VALIDATION   - Tidak ada ancaman tinggi tanpa kontrol atau penerimaan risiko tertulis.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-16. UX Planning
Dipakai pada: Phase 10.
| PERAN      : Interaction designer Discord dan panel admin. OBJECTIVE  : Menyusun command catalogue, pesan, dan wireframe admin.   INPUT DOCUMENTS   [ATTACH GDD]   [ATTACH ERROR CODE CATALOGUE]   [ATTACH INTERNAL SERVICE CONTRACT]   [ATTACH PERMISSION MATRIX]   [ATTACH MVP SCOPE BASELINE]   TASKS   1. Rancang struktur command bertingkat.   2. Susun command catalogue.   3. Tulis pesan untuk setiap kode kesalahan.   4. Rancang alur konfirmasi aksi merusak.   5. Susun wireframe spesifikasi layar admin.   OUTPUT FORMAT : Tabel catalogue dan deskripsi wireframe terstruktur.   VALIDATION   - Setiap use case MVP dapat dijangkau pemain.   - Setiap alur menghormati batas respons 3 detik.   - Aksi admin yang mengubah nilai atau hak akses memakai alasan wajib dan     konfirmasi dua langkah; layar admin dibatasi pada cakupan OQ-007 atau CR yang disetujui.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-17. Coding Standard Creation
Dipakai pada: Phase 11.
| PERAN      : Staff engineer penyusun standar. OBJECTIVE  : Menyusun Engineering Standards yang dapat ditegakkan otomatis.   INPUT DOCUMENTS   [ATTACH ARCHITECTURE DOCUMENT]   [ATTACH ERROR CODE CATALOGUE]   [ATTACH STRUKTUR REPOSITORI]   [ATTACH LAMPIRAN C — STRUKTUR REPOSITORI REFERENSI]   TASKS   1. Susun konvensi penamaan termasuk kunci Redis dan nama job.   2. Susun standar kode, konfigurasi, log, dan kesalahan.   3. Susun Git workflow dan konvensi commit.   4. Susun review checklist dengan bagian khusus kode AI.   5. Tulis konfigurasi lint penegak lapisan.   OUTPUT FORMAT : Markdown dan blok konfigurasi.   VALIDATION   - Setiap standar yang dapat diotomasi punya aturan lint.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-18. Repository Scaffold Review
Dipakai pada: Phase 11–12.
| PERAN      : Reviewer struktur repositori. OBJECTIVE  : Memastikan struktur repositori mencerminkan arsitektur.   INPUT DOCUMENTS   [ATTACH HASIL `tree` REPOSITORI]   [ATTACH ARCHITECTURE DOCUMENT]   [ATTACH ENGINEERING STANDARDS]   [ATTACH package.json SELURUH WORKSPACE]   [ATTACH LAMPIRAN C DAN REPOSITORY STRUCTURE SPECIFICATION (OS-ENG-002)]   TASKS   1. Petakan direktori ke komponen arsitektur.   2. Temukan ketergantungan yang melanggar lapisan.   3. Temukan konfigurasi yang dibaca di luar modul konfigurasi.   4. Temukan dependensi yang tidak dibutuhkan.   5. Temukan penyimpangan dari Lampiran C yang belum tercatat di OS-ENG-002.   OUTPUT FORMAT : Tabel temuan dan usulan perbaikan.   VALIDATION   - Setiap temuan merujuk berkas atau paket spesifik.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-19. Feature Implementation
Dipakai pada: Phase 13–14 dan Phase 18.
| PERAN      : Backend engineer yang membangun irisan vertikal. OBJECTIVE  : Mengimplementasikan satu irisan lengkap dengan pengujian dan dokumentasi.   INPUT DOCUMENTS   [ATTACH SRS — FR DAN ACCEPTANCE CRITERIA]   [ATTACH ECONOMY DESIGN DOCUMENT — ANGKA]   [ATTACH COMMAND & MESSAGE CATALOGUE]   [ATTACH KODE FONDASI]   [ATTACH ABUSE SCENARIO CATALOGUE (OS-SEC-005)]   [ATTACH OS-UX-004, OPENAPI, DAN PERMISSION MATRIX — IRISAN WEB ADMIN]   [ATTACH KEPUTUSAN OQ-005/OQ-007 ATAU CR YANG DISETUJUI — IRISAN WEB ADMIN]   TASKS   1. Konfirmasi Definition of Ready; hentikan bila belum terpenuhi.   2. Implementasikan domain, lalu adapter.   3. Tulis pengujian unit dan integrasi dari acceptance criteria.   4. Jalankan Abuse Subset Test untuk irisan ini dan catat hasilnya.   5. Daftarkan dokumen yang perlu diperbarui.   6. Daftarkan utang teknis yang muncul.   OUTPUT FORMAT : Kode per berkas dan ringkasan.   VALIDATION   - Setiap acceptance criteria punya pengujian.   - Angka dan teks berasal dari dokumen.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-20. Code Review
Dipakai pada: Setiap perubahan, sesi terpisah.
| PERAN      : Code reviewer senior. OBJECTIVE  : Menilai perubahan terhadap standar, arsitektur, dan requirement.   INPUT DOCUMENTS   [ATTACH DIFF PERUBAHAN]   [ATTACH REQUIREMENT TERKAIT]   [ATTACH ENGINEERING STANDARDS DAN REVIEW CHECKLIST]   TASKS   1. Jalankan review checklist butir demi butir.   2. Periksa kesesuaian dengan requirement.   3. Periksa pelanggaran lapisan dan dependensi baru.   4. Periksa kualitas pengujian, bukan hanya keberadaannya.   OUTPUT FORMAT : Tabel temuan: berkas, baris, masalah, keparahan, usulan.   VALIDATION   - Bedakan temuan wajib dari saran.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-21. Security Code Review
Dipakai pada: Perubahan yang menyentuh nilai, permission, atau input.
| PERAN      : Security reviewer aplikasi. OBJECTIVE  : Menemukan celah keamanan dan integritas nilai pada perubahan.   INPUT DOCUMENTS   [ATTACH DIFF PERUBAHAN]   [ATTACH THREAT REGISTER]   [ATTACH PERMISSION MATRIX]   [ATTACH CONCURRENCY DESIGN]   TASKS   1. Periksa otorisasi setiap jalur.   2. Periksa validasi input.   3. Periksa batas transaksi, penguncian, dan idempotensi.   4. Periksa pencatatan audit.   5. Periksa kebocoran data sensitif di log.   OUTPUT FORMAT : Tabel temuan dengan rujukan ancaman.   VALIDATION   - Setiap temuan disertai skenario eksploit yang konkret.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-22. Test Generation
Dipakai pada: Phase 13–15.
| PERAN      : Test engineer. OBJECTIVE  : Menghasilkan pengujian yang memetakan requirement.   INPUT DOCUMENTS   [ATTACH ACCEPTANCE CRITERIA]   [ATTACH KODE YANG DIUJI]   [ATTACH ABUSE SCENARIO CATALOGUE]   TASKS   1. Tulis satu pengujian per acceptance criteria.   2. Tambahkan kasus tepi dan jalur kegagalan.   3. Tambahkan pengujian bersamaan untuk mutasi nilai.   4. Tambahkan pengujian penyalahgunaan yang relevan.   OUTPUT FORMAT : Kode pengujian dan tabel pemetaan criteria → test.   VALIDATION   - Tidak mengubah kode produk agar pengujian lulus.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-23. Regression Analysis
Dipakai pada: Setelah perubahan berdampak luas.
| PERAN      : QA analyst. OBJECTIVE  : Menentukan cakupan regresi dari sebuah perubahan.   INPUT DOCUMENTS   [ATTACH DIFF ATAU CHANGE REQUEST]   [ATTACH REQUIREMENT TRACEABILITY MATRIX]   [ATTACH TEST MATRIX]   TASKS   1. Telusuri modul dan requirement terdampak.   2. Tentukan test case yang wajib dijalankan ulang.   3. Tentukan area tanpa pengujian yang berisiko.   OUTPUT FORMAT : Daftar pengujian regresi dan area risiko.   VALIDATION   - Setiap pilihan pengujian disertai jalur traceability.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-24. Bug Investigation
Dipakai pada: Setiap cacat ditemukan.
| PERAN      : Debugging engineer yang metodis. OBJECTIVE  : Menemukan akar penyebab, bukan hanya gejala.   INPUT DOCUMENTS   [ATTACH DESKRIPSI GEJALA DAN LANGKAH REPRODUKSI]   [ATTACH LOG TERKAIT DENGAN CORRELATION ID]   [ATTACH KODE TERKAIT]   [ATTACH REQUIREMENT TERKAIT]   TASKS   1. Rumuskan hipotesis penyebab berdasarkan bukti.   2. Usulkan langkah verifikasi untuk tiap hipotesis.   3. Tentukan akar penyebab setelah terverifikasi.   4. Usulkan perbaikan dan pengujian pencegah regresi.   5. Periksa apakah ada data yang perlu dikoreksi.   OUTPUT FORMAT : Laporan investigasi berurutan.   VALIDATION   - Bedakan fakta terverifikasi dari dugaan.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-25. Deployment Review
Dipakai pada: Sebelum setiap rilis.
| PERAN      : Release engineer. OBJECTIVE  : Memeriksa kesiapan rilis dan risiko migrasi.   INPUT DOCUMENTS   [ATTACH DAFTAR PERUBAHAN RILIS]   [ATTACH MIGRASI]   [ATTACH DEPLOYMENT RUNBOOK]   [ATTACH RELEASE DoR]   TASKS   1. Periksa Release Definition of Ready.   2. Analisis risiko setiap migrasi.   3. Periksa kesiapan prosedur pengembalian.   4. Periksa kelengkapan catatan rilis.   OUTPUT FORMAT : Keputusan siap/tidak siap dengan alasan.   VALIDATION   - Rilis tanpa cadangan terverifikasi dinyatakan tidak siap.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-26. Incident Analysis
Dipakai pada: Setelah setiap insiden.
| PERAN      : SRE yang memimpin analisis pasca-insiden tanpa menyalahkan. OBJECTIVE  : Menyusun post-mortem dengan tindakan perbaikan.   INPUT DOCUMENTS   [ATTACH LINIMASA KEJADIAN]   [ATTACH LOG DAN METRIK SELAMA INSIDEN]   [ATTACH OPERATIONS RUNBOOK]   TASKS   1. Susun linimasa yang akurat.   2. Tentukan dampak terhadap pemain dan ekonomi.   3. Tentukan akar penyebab dan faktor penyumbang.   4. Nilai efektivitas deteksi dan respons.   5. Usulkan tindakan perbaikan yang dapat dilacak.   OUTPUT FORMAT : Post-mortem mengikuti template OS-OPS-007.   VALIDATION   - Tidak menyalahkan individu; fokus pada sistem dan proses.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-27. Change Request Analysis
Dipakai pada: Setiap CR.
| PERAN      : Change analyst lintas domain. OBJECTIVE  : Menyusun impact analysis lengkap untuk sebuah CR.   INPUT DOCUMENTS   [ATTACH CHANGE REQUEST]   [ATTACH REQUIREMENT TRACEABILITY MATRIX]   [ATTACH DOKUMEN TERDAMPAK]   TASKS   1. Klasifikasikan Minor, Major, atau Breaking.   2. Analisis dampak arsitektur, ekonomi, keamanan, basis data, dan pengujian.   3. Tentukan kebutuhan migrasi dan komunikasi pemain.   4. Rekomendasikan keputusan dengan alasan.   OUTPUT FORMAT : Template CR terisi lengkap.   VALIDATION   - Setiap klaim dampak merujuk artefak spesifik.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
### P-28. Documentation Synchronization
Dipakai pada: Akhir setiap irisan dan setiap siklus Phase 18.
| PERAN      : Technical writer yang teliti. OBJECTIVE  : Menemukan penyimpangan antara dokumen dan sistem yang berjalan.   INPUT DOCUMENTS   [ATTACH DOKUMEN SOURCE OF TRUTH TERKAIT]   [ATTACH KODE ATAU SKEMA SAAT INI]   [ATTACH CHANGE LOG]   TASKS   1. Bandingkan dokumen dengan kode per bagian.   2. Klasifikasikan penyimpangan: dokumen usang atau kode menyimpang.   3. Usulkan pembaruan dokumen atau CR untuk kode.   4. Periksa header metadata dan versi dokumen.   OUTPUT FORMAT : Tabel penyimpangan dan tindakan.   VALIDATION   - Jangan memutuskan sendiri mana yang benar bila berdampak pada aturan permainan.   PROHIBITION : Ikuti ATURAN KERJA ONEE-SAMA. Hal yang tidak ada di dokumen               ditulis sebagai OPEN QUESTION, bukan diasumsikan. |
## Lampiran B — Project Document Directory
Seluruh dokumen Source of Truth disimpan di dalam repositori, di direktori docs/, dalam format Markdown. Menyimpan dokumen di repositori yang sama dengan kode memastikan dokumen ikut ter-versi, ikut ter-review, dan dapat dilampirkan ke sesi AI tanpa menyalin dari tempat lain.
| Direktori | Isi | Document ID Utama |
| docs/00-project/ | Project Charter, Risk Register, Open Questions Register, Idea Backlog, Gate Log | OS-CHT, OS-RSK, OS-OQ, OS-IDEA |
| docs/01-product/ | Product Vision, Design Philosophy, Core Loop Document, Game Pillars | OS-VIS, OS-LOOP |
| docs/02-gdd/ | Game Design Document per bab, Rule Index, Source & Sink Inventory | OS-GDD |
| docs/03-requirements/ | SRS, Requirement Traceability Matrix, Use Case Catalogue, MVP Scope Baseline, DoR, DoD | OS-SRS, OS-RTM, OS-MVP, OS-DOR, OS-DOD |
| docs/04-architecture/ | Architecture Document, diagram, Layer Dependency Rules | OS-ARC |
| docs/05-database/ | Domain Model, ERD, Database Specification, Concurrency Design, Migration Strategy | OS-DOM, OS-ERD, OS-DB |
| docs/06-economy/ | Economy Design Document, perhitungan faucet/sink, hasil simulasi, Telemetry Spec | OS-ECO |
| docs/07-api/ | API Specification, OpenAPI YAML, Internal Service Contract, Error Code Catalogue, Queue Protocol | OS-API |
| docs/08-security/ | Security Architecture, Threat Model, Permission Matrix, Audit Spec, Abuse Scenarios | OS-SEC |
| docs/09-ux/ | Discord UX Spec, Command Catalogue, Message Catalogue, Web Admin UX Spec | OS-UX |
| docs/10-engineering/ | Engineering Standards, Review Checklist, Git Workflow, Environment Runbook, CI Spec | OS-ENG, OS-ENV, OS-CI |
| docs/11-testing/ | Test Strategy, Test Matrix, laporan pengujian, Defect Log | OS-QA |
| docs/12-deployment/ | Deployment Runbook, Release Process, Rollback Procedure | OS-DEP |
| docs/13-operations/ | Operations Runbook, Monitoring Spec, Backup & DR, Incident Procedure, Post-mortem | OS-OPS |
| docs/14-adr/ | Satu berkas per ADR: ADR-001-slash-commands.md | OS-ADR-### (ADR-###) |
| docs/15-change-requests/ | Satu berkas per CR: CR-001-gambling-odds.md. CR playbook disimpan di subdirektori playbook/ (§5.1). | CR-###; OS-PLAYBOOK-001/CR-### |
| docs/16-releases/ | Change Log dan Release Notes per versi | vX.Y.Z |
| docs/17-registers/ | Technical Debt Register dan arsip register yang sudah ditutup | TD-### |
Direktori 17-registers/ adalah tambahan terhadap struktur awal yang diusulkan, agar Technical Debt Register memiliki rumah tetap dan tidak tercampur dengan dokumen proyek fase awal.
## Lampiran C — Struktur Repositori yang Direkomendasikan
Status: referensi, non-authoritative (lihat §4.1, Status Lampiran). Sejak v2.1, lampiran ini adalah satu-satunya struktur repositori referensi playbook dan menjadi input Phase 11; authority atas struktur final ada pada Repository Structure Specification (OS-ENG-002). Struktur berikut adalah evaluasi terhadap usulan awal (kotak struktur Phase 11 pada v2.0, kini dihapus) dan terhadap monorepo yang sudah berjalan (apps/bot, apps/web, packages/db). Prinsipnya: modular monolith di dalam satu repositori, dengan satu paket logika permainan yang terpisah dari seluruh antarmuka.
| onee-sama/ ├── apps/ │   ├── bot/                   # adapter Discord (discord.js v14) │   │   └── src/ │   │       ├── commands/      # definisi slash command, dikelompokkan per domain │   │       ├── components/    # handler tombol, menu, modal │   │       ├── adapters/      # terjemahan interaksi → pemanggilan game-core │   │       ├── presenters/    # pembentuk embed dari hasil domain + Message Catalogue │   │       └── workers/       # konsumen antrian BullMQ yang berjalan di proses bot │   └── web/                   # Next.js web admin ├── packages/ │   ├── game-core/             # SELURUH aturan permainan — tidak mengenal Discord/Next │   │   └── src/ │   │       ├── player/  economy/  inventory/  jobs/  crafting/ │   │       ├── cooldown/  buffs/  gambling/  market/ │   │       └── errors/        # kelas kesalahan + kode Error Code Catalogue │   ├── db/                    # skema Drizzle, migrasi, klien, pembungkus transaksi │   ├── platform/              # audit, permission, log, antrian — dipakai lintas app │   ├── config/                # pembacaan & validasi konfigurasi, satu pintu │   └── shared/                # utilitas murni tanpa efek samping ├── docs/                      # Lampiran B ├── tests/ │   ├── integration/           # lintas paket, basis data nyata │   ├── concurrency/           # uji bersamaan dompet, cooldown, market │   └── e2e/                   # alur lengkap dengan lapisan tiruan Discord ├── infrastructure/ │   ├── docker/                # compose pengembangan, Dockerfile per app │   └── deploy/                # skrip dan konfigurasi produksi └── scripts/     ├── seed/                  # seed data idempoten     └── economy-sim/           # skrip simulasi ekonomi (alat bantu, bukan produk) |
| Perubahan dari Usulan Awal | Alasan |
| Tidak ada apps/api terpisah pada MVP | Web admin Next.js dapat menyediakan route API sendiri yang memanggil game-core. Proses API ketiga menambah biaya operasional di satu instance tanpa manfaat sampai ada konsumen API lain. |
| Menambah packages/platform | Audit, permission, log, dan antrian dipakai oleh bot maupun web. Menaruhnya di game-core akan mencampur aturan permainan dengan infrastruktur. |
| Menambah tests/concurrency/ | Pengujian bersamaan adalah kelas pengujian terpenting untuk produk ini dan layak mendapat tempat yang terlihat. |
| Menambah scripts/economy-sim/ | Simulasi ekonomi adalah syarat exit beberapa fase; ia perlu rumah tetap dan ter-versi. |
| apps/bot hanya berisi adapter | Ini adalah penerjemahan langsung dari aturan lapisan; apa pun yang berbentuk aturan permainan di sini adalah pelanggaran. |
| Kapan struktur ini perlu ditinjau Tinjau ulang melalui ADR bila: (1) sharding diperlukan dan proses bot harus berjalan lebih dari satu; (2) ada konsumen API selain web admin; atau (3) satu modul di game-core tumbuh sampai layak dipisah menjadi paket sendiri. Sebelum salah satu kondisi ini terjadi, pemecahan lebih lanjut adalah over-engineering. |
## Lampiran D — Onee-sama Development Commandments
Ringkasan satu halaman dari seluruh playbook. Bila hanya satu halaman yang dibaca sebelum mulai bekerja, bacalah halaman ini.
| # | Commandment |
| 1 | Jangan coding requirement yang belum jelas. Yang belum jelas adalah Open Question, bukan kesempatan berimprovisasi. |
| 2 | Jangan mengubah schema tanpa migration plan. Migrasi yang sudah diterapkan tidak pernah diedit. |
| 3 | Jangan mengubah economy tanpa impact analysis dan simulasi. |
| 4 | Jangan memasukkan game logic ke Discord command handler. game-core tidak mengenal Discord. |
| 5 | Jangan melakukan transaksi economy tanpa atomicity, penguncian, dan idempotency. |
| 6 | Jangan memberikan permission hanya berdasarkan UI. Otorisasi diperiksa di server, per permission granular. |
| 7 | Jangan deploy tanpa rollback dan tanpa cadangan yang terbukti dapat dipulihkan. |
| 8 | Jangan release tanpa testing, termasuk pengujian bersamaan untuk setiap mutasi nilai. |
| 9 | Jangan menganggap AI-generated code benar tanpa review pada sesi terpisah. |
| 10 | Dokumentasi adalah bagian dari produk. Fitur tanpa dokumen yang diperbarui belum selesai. |
| 11 | PostgreSQL adalah satu-satunya sumber kebenaran untuk nilai. Redis hanya membantu, tidak pernah memegang. |
| 12 | Setiap mutasi nilai meninggalkan jejak di ledger dan audit log, dalam transaksi yang sama. |
| 13 | Waktu berasal dari basis data, bukan dari proses. |
| 14 | Tidak ada angka ekonomi di kode yang tidak dapat ditelusuri ke Economy Design Document. |
| 15 | Tidak ada teks untuk pemain di kode yang tidak berasal dari Message Catalogue. |
| 16 | Setiap faucet adalah target eksploit. Rancang pencegahannya bersamaan dengan fiturnya. |
| 17 | Ide baru masuk Idea Backlog, bukan ke pekerjaan yang sedang berjalan. |
| 18 | Tidak ada TODO tanpa ID utang teknis. |
| 19 | Perubahan boleh dan sering perlu. Perubahan diam-diam yang dilarang. |
| 20 | Irama yang berkelanjutan mengalahkan dorongan intensif yang tidak dapat diulang. |
## Lampiran E — Glosarium
| Istilah | Penjelasan Singkat |
| Acceptance Criteria | Kondisi terukur yang harus dipenuhi agar sebuah requirement dinyatakan terpenuhi. |
| ADR | Architecture Decision Record — catatan satu keputusan arsitektur beserta alasan dan konsekuensinya. |
| Adapter | Lapisan tipis yang menerjemahkan antara antarmuka luar (Discord, web) dan logika domain. |
| Baseline | Versi dokumen yang sudah disetujui; perubahan selanjutnya memerlukan Change Request. |
| Definition of Done | Daftar syarat yang harus dipenuhi sebelum pekerjaan dinyatakan selesai. |
| Definition of Ready | Daftar syarat yang harus dipenuhi sebelum pekerjaan boleh dimulai. |
| Domain / Game-core | Bagian sistem yang berisi aturan permainan, terlepas dari antarmuka apa pun. |
| Exit Gate | Titik pemeriksaan formal dengan status GO, GO WITH CONDITIONS, atau NO-GO. |
| Faucet | Sumber yang memasukkan mata uang atau sumber daya ke dalam ekonomi. |
| Idempotency | Sifat operasi yang menghasilkan efek sama walau dijalankan berkali-kali dengan kunci yang sama. |
| Ledger | Catatan append-only dari setiap perubahan saldo, dipakai untuk audit dan rekonsiliasi. |
| Modular Monolith | Satu aplikasi yang dijalankan sebagai satu unit tetapi dibagi menjadi modul dengan batas tegas. |
| NFR | Non-Functional Requirement — requirement tentang kualitas sistem seperti performa dan keandalan. |
| Race Condition | Kesalahan akibat dua operasi bersamaan yang saling memengaruhi hasil. |
| Row Locking | Penguncian baris basis data selama transaksi agar tidak diubah operasi lain. |
| Runbook | Prosedur operasional langkah demi langkah yang sudah terbukti dijalankan. |
| Sink | Jalur yang mengeluarkan mata uang atau sumber daya dari ekonomi. |
| Source of Truth | Sumber informasi yang dianggap benar ketika terjadi konflik. |
| Threat Model | Analisis sistematis tentang ancaman, dampaknya, dan kontrol yang mencegahnya. |
| Traceability | Kemampuan menelusuri hubungan dari aturan permainan sampai kode dan pengujian. |
| Vertical Slice | Satu fitur yang dibangun lengkap dari antarmuka sampai basis data sehingga dapat dimainkan. |
## Lampiran F — Pass 1 Internal Self-Check (Non-Independen)
Status: catatan historis self-check internal Pass 1 — NON-INDEPENDEN. Pemeriksaan ini dilakukan oleh penyusun dokumen dengan bantuan AI saat penyusunan v2.0, tanpa metodologi, alat, atau log verifikasi yang terdokumentasi. Hasilnya bukan audit dan bukan verifikasi independen; kolom “Klaim Pass 1” di bawah adalah klaim penyusun, bukan bukti. Verifikasi independen yang sebenarnya adalah Pass 2 — Independent Adversarial Review (OS-PLAYBOOK-001-AUDIT-P2), dan remediasinya tercatat pada Pass 3 Remediation Report (OS-PLAYBOOK-001-REM-P3). Baseline penuh baru dinyatakan setelah Product Owner menyetujui baseline berdasarkan hasil Pass 4 — Baseline Verification.
| Kriteria Self-Check | Klaim Pass 1 | Catatan |
| Setiap fase memiliki bagian A–Q lengkap | Diklaim lulus | Diklaim diverifikasi otomatis saat penyusunan dokumen (alat dan log verifikasi tidak terdokumentasi); setiap fase juga memuat kotak Batas Fase (boleh setelah / tidak boleh sebelum). |
| Setiap fase memiliki Entry & Exit Criteria | Diklaim lulus | Phase 18 memakai kriteria siklus sehat karena bersifat berkelanjutan. |
| Setiap fase memiliki deliverable dengan Document ID | Diklaim lulus | Phase 13, 14, dan 18 menghasilkan implementasi atau artefak berulang, bukan dokumen SoT baru. |
| Setiap fase memiliki AI prompt dan validation checklist | Diklaim lulus | 19 prompt fase + 28 prompt pustaka. |
| Setiap fase memiliki handoff ke fase berikutnya | Diklaim lulus | Handoff Phase 18 kembali ke fase sesuai besar perubahan. |
| Setiap deliverable punya konsumen di fase lain | Diklaim lulus | Diverifikasi terhadap kolom “Digunakan oleh Fase” pada tabel Source of Truth. Klaim ini terbantah oleh Pass 2 (AUD-SOT-001): kolom tersebut tidak mencantumkan Phase 9 untuk beberapa dokumen; diperbaiki di v2.1. |
| Gate tercakup tanpa celah | Diklaim lulus | G0–G10 mencakup Phase 0–17; Phase 18 memakai gate rilis. |
| Security masuk sejak awal | Diklaim lulus | Risiko keamanan di Phase 0, anti-exploit di Phase 2, SEC-### di Phase 3, sebelum Phase 9. |
| Testing masuk sejak awal | Diklaim lulus | Acceptance criteria ditulis di Phase 3, bukan di Phase 15. |
| Economy sebagai sistem inti | Diklaim lulus | Source/sink di Phase 2, model dan simulasi di Phase 7, simulasi ulang di Phase 14, 15, 18. |
| Database consistency dibahas | Diklaim lulus | Transaksi, penguncian, idempotensi, dan ledger di Phase 6; diuji di Phase 13 dan 15. |
| AI governance, change management, ADR, operations, live ops | Diklaim lulus | Bab 7–11 dan Phase 16–18. |
Pass 2 melaporkan 14 temuan (4 High, 7 Medium, 3 Low); tidak satu pun tercatat pada self-check ini, termasuk inkonsistensi yang seharusnya tertangkap oleh kriteria di atas (misalnya AUD-SOT-001). Status penyelesaian setiap temuan dicatat pada Pass 3 Remediation Report.
Aturan untuk self-check berikutnya: self-check internal wajib diberi label “self-check (non-independen)”, mencantumkan metode dan bukti setiap klaim (misalnya bagian yang dibaca ulang atau keluaran skrip), dan melaporkan minimal satu kategori temuan non-lulus atau menjelaskan secara tertulis mengapa tidak ada. Self-check tidak pernah menggantikan review independen.
### Tambahan di Luar Spesifikasi Awal
Self-check Pass 1 mengidentifikasi beberapa celah pada spesifikasi awal yang kemudian ditambahkan ke playbook:
Retro-documentation (Bab 1.5) — spesifikasi awal mengasumsikan proyek dimulai dari nol, padahal skema, Docker, dan monorepo Onee-sama sudah berjalan. Tanpa bab ini, playbook akan terasa tidak berlaku untuk keadaan proyek yang sebenarnya.
Model peran untuk pengembang tunggal (Bab 1.2) — seluruh bagian Human Role dan approval mengandaikan tim; bab ini menerjemahkannya menjadi pergantian peran yang disengaja.
Daftar ADR retroaktif (Bab 8.4) — delapan keputusan yang sudah diambil dan perlu direkam.
Isi awal Open Questions Register — lima pertanyaan awal (empat blocking dan satu non-blocking, yaitu OQ-004; koreksi v2.3 atas teks Pass 1 yang menyebut “lima pertanyaan blocking”) yang sudah terlihat dari keadaan proyek, termasuk posisi gambling dan model ekonomi global versus per-guild.
Idea Backlog — mekanisme penampung ide yang dibutuhkan agar scope freeze dapat bertahan.
Gate Log — format pencatatan penutupan gate agar status gate dapat diaudit.
Prosedur koreksi ekonomi (Phase 17) — respons baku ketika eksploit sudah terjadi, karena mencegah saja tidak cukup.
Pengujian konkurensi sebagai kelas pengujian tersendiri — dengan direktori sendiri di repositori, karena ini risiko teknis terbesar produk ekonomi berbasis Discord.