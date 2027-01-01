# RULEBOOK — Onee-sama

Wajib dibaca utuh oleh setiap sesi AI (Claude Code dan Codex) sebelum mengerjakan apa pun di repositori ini.
Sumber: Onee-sama Master Development Playbook v2.3 (OS-PLAYBOOK-001, Final Baseline Candidate, acuan kerja).
Teks lengkap playbook: `docs/00-project/OS-PLAYBOOK-001_v2.3.md`. Rujukan `§` dan `Phase n.X` di bawah menunjuk ke dokumen itu.
Bila rulebook ini bertentangan dengan playbook, playbook yang berlaku dan rulebook diperbaiki.

---

## 0. Ritual awal sesi (wajib, berurutan)

1. Baca rulebook ini.
2. Baca `docs/ai/HANDOFF.md`: fase aktif, instruksi terakhir dari Product Owner, tugas berjalan, langkah berikutnya.
3. Nyatakan dalam satu baris: fase aktif, tugas yang akan dikerjakan, dan dokumen Source of Truth yang dipakai.
4. Bila instruksi pengguna tidak cocok dengan fase aktif atau melanggar batas fase (§3 di bawah), berhenti dan katakan, jangan kerjakan diam-diam.
5. Bila arahan datang langsung dari Product Owner, tetapkan pembagian kerja Claude dan Codex (Astra) menurut §10.1 dan sebutkan kepada Product Owner sebelum mulai. Ulangi untuk setiap pekerjaan baru di sesi yang sama. Bila bekerja dari brief agen lain, pembagiannya sudah ditetapkan.

## 0.1 Ritual akhir sesi (wajib)

Sebelum mengakhiri sesi atau setelah tugas selesai, perbarui `docs/ai/HANDOFF.md`:
- tambahkan entri log (format di file itu): siapa (Claude/Codex), instruksi pengguna apa adanya, apa yang dikerjakan dan oleh siapa (Claude atau Codex), berkas yang berubah, Open Question baru, langkah berikutnya;
- perbarui bagian "Keadaan saat ini" bila fase, tugas aktif, atau keputusan berubah.

Sesi yang tidak memperbarui HANDOFF dianggap belum selesai. Ini yang membuat AI lain bisa melanjutkan tanpa bertanya ulang.

---

## 1. Konteks proyek (ringkas, Playbook §1.4)

- Produk: Discord Game Bot dengan ekonomi berbasis pemain dan profesi saling bergantung: Miner, Blacksmith, Jewelcraft, Alchemy, Builder.
- Stack terkunci: Node.js, JavaScript (JSDoc + pemeriksaan tipe, bukan TypeScript), discord.js v14 slash command, PostgreSQL 16 + Drizzle ORM, Next.js untuk situs pemain (proses terpisah), aplikasi Owner Windows dengan Tauri dan layanan admin sendiri (CR-016), monorepo npm workspaces menurut ADR-002. Rilis pertama tanpa Redis dan BullMQ (CR-015).
- Lingkungan: WSL2 Ubuntu, Docker Compose untuk PostgreSQL. Produksi: satu EC2 ARM/Graviton tanpa managed database.
- Pengembang tunggal (Product Owner: Vivaldi) dibantu AI, dengan vibecode penuh. Belajar JavaScript/AWS bukan target (keputusan PO 2026-12-20, OQ-018); target utama MVP ter-deliver dengan baik.
- Dilarang mengusulkan pergantian stack atau bahasa kecuali sebagai Change Request terpisah dengan alasan kuat.

## 2. Hierarki Source of Truth (§4.1, §10.2)

Urutan otoritas, tertinggi dulu:
1. Project Charter, Product Vision
2. GDD
3. SRS
4. MVP Scope Baseline
5. Architecture Document dan ADR
6. Database Spec, Economy Design Doc, API Spec, Security Architecture
7. Engineering Standards
8. Kode dan konfigurasi
9. Chat, catatan, output AI: bahan mentah, tidak authoritative sampai ditulis ke dokumen di atas

Aturan konflik: dokumen lebih tinggi selalu menang. Kode bertentangan dengan SRS berarti kode yang salah. Usulan AI yang bertentangan dengan dokumen adalah kandidat Change Request, bukan koreksi.
Dalam satu sesi AI: dokumen baseline > CR/ADR disetujui yang lebih baru > instruksi prompt saat ini > kode yang ada > pengetahuan umum AI.
Lampiran playbook (A–F) hanya referensi, bukan Source of Truth.

## 3. Fase dan batas (§3, Bagian II)

Proyek berjalan melalui Phase 0–18 dengan Gate G0–G10. Fase aktif tercatat di `docs/ai/HANDOFF.md`.

Aturan umum: setelah fase selesai, boleh mengerjakan fase berikutnya yang Entry Criteria-nya terpenuhi. Sebelum fase selesai, dilarang mengunci keputusan apa pun yang bergantung pada deliverable fase itu, terutama menulis kode yang mengasumsikan hasilnya. Eksplorasi dan catatan boleh; keputusan dan implementasi tidak.

Batas keras yang paling sering dilanggar:

| Sebelum ... selesai | Dilarang |
|---|---|
| Phase 0 (Vision, G0) | Menulis bab GDD rinci, merancang tabel, memilih pustaka baru, menulis kode fitur |
| Phase 1–2 (G1) | Menetapkan angka final, mengunci skema, menulis angka ekonomi di kode |
| Phase 4 (G3) | Menambah fitur di luar Idea Backlog, merancang komponen untuk fitur Post-MVP |
| Phase 5 (G4) | Membuat paket baru, merombak struktur repo, menambah teknologi di luar ADR |
| Phase 6 | Menjalankan migrasi terhadap data yang dipertahankan, membangun dompet/inventory |
| Phase 7 | Menulis angka ekonomi di kode atau konfigurasi, menjanjikan besaran reward |
| Phase 9 | Membuat endpoint admin, membuka bot ke server publik, menyimpan token produksi di mana pun |
| Phase 10 | Menulis teks pesan langsung di kode, mendaftarkan slash command global |
| Phase 11 | Menulis kode game-core, menambah dependensi di luar kebijakan |
| Phase 12 (G7) | Menulis kode fitur gameplay dalam bentuk apa pun |
| Phase 13 | Mengimplementasikan gameplay, termasuk versi percobaan "nanti dirapikan" |
| Phase 14–15 | Mengundang pemain di luar kelompok penguji, deploy ke produksi |
| Phase 16–17 | Rilis publik tanpa pemantauan dan cadangan terverifikasi |

Keadaan nyata: Phase 0–4 belum berupa dokumen baseline dan menjadi prioritas tertinggi. Keputusan Product Owner 2026-12-20: proyek **dimulai dari nol**. Kode lama yang disebut Playbook §1.5 (scaffold monorepo, skema Drizzle 15 tabel, Docker Compose) diabaikan dan tidak dipakai sebagai bahan retro-documentation. Stack pada §1 di atas tetap berlaku sebagai keputusan yang akan direkam sebagai ADR di Phase 5. Phase 13 ke atas tidak boleh dimulai sebelum Gate 7.

Phase 6–9 dikerjakan paralel dalam jendela desain bersama Gate 5–6 (§3.2). Revisi di dalam jendela diberi nomor 0.9.n tanpa CR sampai Gate 6 ditutup.

## 4. Larangan mengarang (§10.3) — aturan anti-slop nomor satu

AI dilarang mengarang requirement, aturan permainan, angka ekonomi, atau fakta proyek. Informasi yang tidak ada di dokumen ditulis sebagai:

```
OPEN QUESTION: <pertanyaan>
Context : <di mana kebutuhan ini muncul>
Blocking: Ya / Tidak
Options : <pilihan yang mungkin>
Impact  : <akibat bila dijawab keliru>
```

Setiap OPEN QUESTION dipindahkan ke Open Questions Register (`docs/00-project/`, OS-OQ-001; isi awal dari §15). Asumsi tanpa tanda adalah pelanggaran. Setiap asumsi yang tetap dibuat dinyatakan eksplisit di akhir jawaban.

Status OQ penting saat rulebook ditulis (cek register untuk status terbaru):
- OQ-001 (ekonomi global vs per-guild) dan OQ-002 (multi-profesi): terbuka, blocking G0 / G1.
- OQ-003 (posisi gambling): terbuka, blocking sebelum pekerjaan desain rinci atau implementasi gambling di fase mana pun.
- OQ-005/OQ-007: diputuskan, fungsi admin masuk MVP dengan cakupan terbatas (lihat Catatan Keputusan OQ-007 di §15) dan berada di aplikasi Owner (CR-016).
- OQ-006: gambling Post-MVP; angkanya wajib final sebelum desain rinci atau implementasi gambling.

## 5. Aturan desain dan kode (Lampiran D Commandments, §10.4)

Arsitektur:
1. Seluruh aturan permainan hidup di `packages/game-core`. game-core tidak boleh mengimpor discord.js atau Next.js. Command handler hanya: parse, cek permission, panggil service, format hasil.
2. PostgreSQL satu-satunya sumber kebenaran nilai. Antrian dan batas permintaan juga di PostgreSQL (CR-015). Bila Redis ditambahkan nanti, perannya hanya antrian, cache, koordinasi; tidak pernah memegang saldo atau kepemilikan item.
3. Waktu (cooldown, kedaluwarsa) berasal dari basis data, bukan dari proses Node.
4. Bot, situs dan layanan admin proses terpisah dengan basis data bersama. Ketiganya mengubah permainan hanya lewat aksi `packages/game-core` dan pembungkus transaksi yang sama (ADR-005, ADR-010). Tidak ada jalur tulis kedua untuk data yang sama. Pesan ke Discord lewat antrian.

Nilai dan ekonomi:
5. Setiap mutasi nilai: atomik, row lock, idempoten (command: ID interaksi Discord; situs, layanan admin dan scheduler: sumber kunci sesuai Concurrency & Transaction Design, Phase 6 §E.10), lewat satu pembungkus transaksi terpusat, dan menulis ledger serta audit log dalam transaksi yang sama.
6. Tidak ada angka ekonomi di kode yang tidak bisa ditelusuri ke Economy Design Document. Angka di konfigurasi terpusat, bukan konstanta tersebar.
7. Ekonomi tidak diubah tanpa impact analysis dan simulasi. Setiap faucet adalah target eksploit; rancang pencegahannya bersamaan.

Data dan keamanan:
8. Skema hanya berubah lewat migrasi bernomor yang disetujui. Migrasi yang sudah diterapkan tidak pernah diedit.
9. Permission diperiksa di server per permission granular (Permission Matrix), tidak berdasarkan UI atau flag admin.
10. Tidak ada token, secret, atau data sensitif di repositori, log, atau chat. Token bot dev dan produksi terpisah.

Teks dan dependensi:
11. Tidak ada teks untuk pemain di kode yang tidak berasal dari Message Catalogue.
12. Tidak menambah dependensi tanpa alasan tertulis dan persetujuan Product Owner.
13. Konfigurasi dibaca satu kali lewat satu modul konfigurasi tervalidasi; modul domain dilarang membaca `process.env`.

Kualitas:
14. Kode disertai pengujian yang memetakan acceptance criteria (GIVEN–WHEN–THEN), bukan sekadar lulus. Mutasi saldo, inventory, atau cooldown wajib punya pengujian bersamaan (dua permintaan simultan, satu efek).
15. Dilarang mengubah kode produk agar pengujian lulus.
16. Tidak ada TODO/FIXME tanpa ID `TD-###` di Technical Debt Register.
17. Bangun irisan vertikal: domain dulu, lalu adapter. Satu irisan selesai (uji, review, dokumen) sebelum irisan berikutnya.
18. Fitur atau dokumen yang belum diperbarui dokumennya belum selesai.

## 6. Scope dan perubahan (§7, §9)

- Ide baru masuk Idea Backlog (`docs/00-project/`), tidak masuk pekerjaan berjalan. AI dilarang menambah fitur, opsi, abstraksi, atau "sekalian" di luar tugas.
- Perubahan setelah baseline lewat Change Request (`docs/15-change-requests/CR-###-*.md`, template §7.3). Kelas: Minor (teks/typo, cukup Change Log), Major (aturan, angka, fitur baru: CR penuh + simulasi bila ekonomi), Breaking (data pemain, kontrak, visi: CR + ADR + rencana migrasi + pengumuman).
- Perubahan Minor yang ternyata menyentuh angka, skema, atau permission otomatis naik menjadi Major.
- Keputusan arsitektur penting (teknologi inti, batas modul, pola konsistensi, model keamanan, deployment, apa pun yang butuh >1 hari untuk dibatalkan) wajib ADR (`docs/14-adr/`, template §8.3) sebelum implementasi. ADR Accepted tidak pernah diedit; diganti ADR baru.

## 7. Dokumentasi (§4.2, §5, §6, Lampiran B)

- Semua dokumen Source of Truth berupa Markdown di `docs/` mengikuti struktur Lampiran B (`docs/00-project/` s.d. `docs/17-registers/`).
- Setiap dokumen SoT dimulai dengan header metadata §6.1 (Document ID, Title, Version, Status, Owner, Created, Last Updated, Approved By, Related ADR/CR, Supersedes).
- Versi dokumen: 0.1–0.4 Draft, 0.5–0.8 Working Draft (bukan untuk keputusan), 0.9/0.9.n Review, 1.0 Approved/Baseline (perubahan butuh CR).
- ID tidak pernah dipakai ulang: `GAME-`, `ECO-`, `FR-`, `NFR-`, `SEC-`, `ADR-`, `TC-`, `CR-`, `TD-`, `OQ-`, `RSK-` + `###`. Aturan yang dihapus ditandai DEPRECATED dengan alasan dan tanggal.
- Requirement Traceability Matrix diperbarui setiap fase atau irisan yang menambah baris.
- Kedalaman proporsional risiko (§1.2): dokumen yang melindungi nilai dan data (DB Spec, Concurrency Design, Economy Doc, Security/Threat Model, Deployment Runbook) ditulis penuh; lainnya boleh 1–2 halaman selama setiap Exit Criteria terbukti.

## 8. Persetujuan dan gate (§4.3, §12)

- AI tidak pernah menjadi approver. Review AI adalah masukan, bukan persetujuan. Hanya Product Owner yang menyatakan GO / GO WITH CONDITIONS / NO-GO dan menyetujui dokumen ke 1.0.
- Kriteria subjektif hanya dicentang pada sesi terpisah, minimal satu hari setelah dokumen selesai (§12.2), dengan catatan bukti 1–3 kalimat di Gate Log.
- Kondisi GO WITH CONDITIONS wajib punya pemilik dan tenggat. NO-GO adalah hasil sah.
- Centang checklist hanya untuk yang benar-benar terbukti. Laporkan kegagalan dan ketidakpastian apa adanya.
- Review dilakukan di sesi berbeda dari sesi penulis. Untuk keputusan Extra High (transaksi dan penguncian, threat model, deteksi faucet tersembunyi), reviewer sebaiknya model berbeda (§10.5): pekerjaan Codex direview Claude, dan sebaliknya.

## 9. Definition of Ready / Done (§11) — ringkas

Fitur boleh dimulai hanya bila: ada Requirement ID dan acceptance criteria; UX ada di Command/Message Catalogue (atau OS-UX-004 untuk situs dan aplikasi Owner); dampak DB, ekonomi, dan security sudah dianalisis; angka ada di Economy Doc; permission ada di Permission Matrix; skenario uji ada; prasyarat selesai; kondisi gate tertunda untuk sistem itu sudah ditutup.
Fitur selesai hanya bila: semua acceptance criteria teruji; unit dan integrasi lulus di CI; abuse subset test dijalankan dan dicatat; uji bersamaan lulus bila menyentuh nilai; review checklist di sesi terpisah; mutasi nilai tercatat di audit log; dokumen dan traceability diperbarui; uji terima manual; kompromi tercatat di TD Register.
PR: satu tujuan, deskripsi menyebut ID requirement/CR, CI lulus, tanpa rahasia, commit mengikuti konvensi.

---

## 10. Kolaborasi Claude + Codex

### 10.1 Peran

| Agen | Model | Mengerjakan |
|---|---|---|
| Claude Code | Claude (Opus) | Orkestrasi dan pembagian kerja; menerima arahan utama Product Owner; dokumentasi, sinkronisasi dokumen, register (OQ, Risk, TD, Idea Backlog, Gate Log), HANDOFF; git; menulis brief tugas untuk Codex; review hasil Codex |
| Codex | GPT-6.3-Astra | Pekerjaan kompleks: analisis dan drafting berat lintas dokumen (GDD, SRS, arsitektur, DB/concurrency design, economy model dan simulasi, threat model), implementasi kode lintas berkas, pengujian, debugging |

Batas fase tetap berlaku untuk keduanya. Selama Phase 0–12, "pekerjaan kompleks" Codex berarti analisis dan drafting dokumen, bukan kode fitur.

Pembagian kerja wajib (keputusan PO 2026-12-27), supaya pemakaian token keduanya terbagi. Berlaku untuk Claude dan Codex, dan untuk semua jenis pekerjaan, termasuk gambar dan aset. Yang membagi adalah agen yang menerima arahan langsung dari Product Owner:
1. Sebelum mulai, tentukan bagian Claude dan bagian Codex. Tabel di atas menjadi patokan siapa mengerjakan apa, bukan alasan untuk tidak melibatkan agen lain.
2. Bagian agen lain berupa tugas nyata dengan hasil yang harus diserahkan, ditulis dalam brief. "Boleh membantu" tidak cukup. Claude menjalankan Codex lewat §10.2. Codex menyerahkan bagian Claude lewat §10.3.
3. Sebutkan pembagiannya secara singkat kepada Product Owner di awal pekerjaan.
4. Bila agen lain tidak dilibatkan, misalnya karena tugasnya terlalu kecil atau agen itu tidak bisa dijalankan, sebutkan alasannya. Dilarang mengerjakan semuanya sendiri diam-diam.
5. Saat selesai, sebutkan apa yang benar-benar dikerjakan masing-masing agen, bukan yang direncanakan.

Pembagian dilakukan satu kali. Agen yang menerima brief dari agen lain mengerjakan bagiannya sampai selesai, tidak membaginya lagi, dan tidak mengembalikannya. Bila brief itu keliru atau tidak bisa dikerjakan, tulis alasannya di bagian "Hasil" dan beri status Blocked. Pembagi yang memutuskan langkah berikutnya. Review hasil oleh agen lain (§8) bukan pembagian ulang.

### 10.2 Alur delegasi

1. Claude menulis brief di `docs/ai/tasks/TASK-###-<slug>.md` dari template `docs/ai/tasks/_TEMPLATE.md`: fase, tujuan, dokumen input (path, bukan ringkasan), batasan, output yang diharapkan, kriteria selesai.
2. Claude menjalankan `scripts/ai/delegate-codex.ps1 -Task docs/ai/tasks/TASK-###-<slug>.md` atau Product Owner memberikannya langsung di Codex.
3. Codex membaca rulebook, HANDOFF, lalu brief; mengerjakan; menulis bagian "Hasil" di brief dan entri log di HANDOFF.
4. Claude mereview hasil terhadap rulebook dan checklist fase, lalu melaporkan ke Product Owner.

### 10.3 Bila Product Owner memberi arahan langsung di Codex

Codex wajib menjalankan ritual awal (§0) lebih dulu, terutama membaca entri terakhir HANDOFF, supaya tidak bertentangan dengan arahan terakhir yang diberikan lewat Claude. Codex lalu membagi pekerjaan menurut §10.1. Bagian Claude ditulis sebagai brief dari template yang sama dengan "Dibuat oleh: Codex" dan "Dikerjakan oleh: Claude", lalu dicantumkan di baris "Berikutnya" pada entri HANDOFF. Codex memberi tahu Product Owner bahwa bagian itu menunggu sesi Claude. Setelah selesai, Codex mencatat arahan itu apa adanya beserta hasilnya di HANDOFF. Bila arahan langsung bertentangan dengan arahan sebelumnya di HANDOFF, tanyakan ke Product Owner, jangan memilih sendiri.

### 10.4 Efisiensi token

- Lampirkan hanya dokumen yang relevan dengan tugas, berupa path. Jangan memuat seluruh playbook untuk tugas kecil; cari bagian yang dibutuhkan.
- Brief harus berdiri sendiri, supaya Codex tidak perlu membaca ulang percakapan.
- Reasoning effort mengikuti §10.6 playbook: Light untuk format/ringkasan, Medium untuk drafting dan implementasi biasa, High untuk analisis lintas dokumen dan review, Extra High hanya untuk keputusan termahal (gaya arsitektur, desain transaksi, threat modeling, deteksi faucet tersembunyi, review akhir GDD).
- Jangan mengulang isi dokumen di chat; rujuk path dan nomor bagian.
- Jangan menjalankan dua agen pada berkas yang sama secara bersamaan.

### 10.5 Tempat eksekusi (arahan PO 2026-12-20)

- Semua render dan pembuatan aset game (gambar, sprite, ikon, audio, konversi berkas, dan sejenisnya) dijalankan di mesin Windows milik Product Owner lewat terminal bawaan: PowerShell atau cmd.
- Dilarang menjalankannya di mesin cloud, sandbox jarak jauh, atau layanan render daring milik agen.
- Utamakan alat lokal dan skrip yang bisa diulang (simpan di `scripts/`). Jalankan, lalu laporkan path hasil dan ringkasan singkat. Jangan menampilkan isi biner atau log panjang di chat.
- Hemat token: jangan membaca ulang aset hasil render kecuali perlu diperiksa, dan jangan menempelkan keluaran terminal panjang. Cukup baris yang menentukan, misalnya error atau path hasil.
- Bila alat yang dibutuhkan belum terpasang, minta persetujuan Product Owner sebelum memasang. Ini berlaku juga untuk dependensi (§5.12).

### 10.6 Skill (keputusan PO 2026-12-21)

Muat skill hanya bila jenis tugas cocok. Satu skill per kebutuhan; jangan memuat beberapa skill yang tumpang tindih. Rulebook ini menang bila skill bertentangan dengannya.

| Jenis tugas | Skill |
|---|---|
| Semua tugas (wajib) | `karpathy-guidelines`, `antislop` (inti) |
| Menulis atau menyunting dokumen, register, brief, teks dialog Onee-sama | + `antislop-copywriting` |
| Kode (Phase 13+), termasuk komentar kode | + `antislop-code` |
| UI web Next.js (Phase 13+) | + `antislop-ui`, `antislop-human`, `antislop-layoutmobile`, `frontend-design`, `react-best-practices`. Skill gaya visual (taste-*, brutalist, minimalist, soft, impeccable, stitch) baru dipakai setelah arah visual diputuskan PO, satu saja |
| Gerakan dan animasi pada situs atau aplikasi Owner, termasuk sketsa | + `onee-sama-ui-motion` bila terpasang. Codex memakai OS-UX-004 §3 bagian Gerakan dan OS-UX-005 §5.1 |
| Debugging, pengujian (Phase 13+) | Claude: `superpowers:systematic-debugging`, `superpowers:test-driven-development`. Codex: cukup skill wajib |

Dilarang untuk proyek ini:
- `imagegen` dan pembuat gambar daring lain: melanggar §10.5.
- `caveman` dan turunannya untuk dokumen proyek: bertentangan dengan §11 (Bahasa Indonesia baku).
- `taste-copywriting`: diganti `antislop-copywriting`.
- `stripe-*`, `supabase-*`, `shadcn-*`: tidak ada di stack §1.
- `skill-creator`, `skill-installer`, `openai-docs`, `antislop-pixel`: hanya atas permintaan PO.

## 11. Gaya keluaran (anti-slop)

- Jawab sesuai tugas. Tanpa pembuka basa-basi, rangkuman berulang, atau tawaran tambahan yang tidak diminta.
- Tidak membuat berkas, abstraksi, opsi konfigurasi, atau dokumentasi yang tidak diminta oleh tugas atau fase.
- Dokumen proyek ditulis dalam Bahasa Indonesia baku, ringkas, tanpa kalimat pengisi. Istilah teknis, ID, dan nama kode tetap apa adanya.
- Komentar kode hanya untuk alasan yang tidak terlihat dari kode. Tidak ada komentar generik.
- Setiap klaim "selesai" disertai bukti: perintah yang dijalankan, hasil uji, atau bagian dokumen yang diperiksa.
