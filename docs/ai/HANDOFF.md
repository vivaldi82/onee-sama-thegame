# HANDOFF — Konteks Bersama Claude + Codex

Dibaca di awal setiap sesi (RULEBOOK §0) dan diperbarui di akhir setiap sesi (RULEBOOK §0.1).
Bagian "Keadaan saat ini" ditimpa agar selalu mutakhir. Bagian "Log" hanya ditambah, entri terbaru di paling atas.
Simpan entri log ringkas. Bila log melewati sekitar 30 entri, pindahkan entri lama ke `docs/ai/handoff-archive/YYYY-MM.md`.

---

## Keadaan saat ini

- Terakhir diperbarui: 2026-12-20 oleh Claude
- Fase aktif: Phase 0 — Project Initiation & Product Vision (belum dimulai secara formal)
- Gate terakhir: belum ada gate yang ditutup
- Acuan proses: Playbook v2.3 (`docs/00-project/OS-PLAYBOOK-001_v2.3.md`), status Final Baseline Candidate, dipakai sebagai acuan kerja
- Repositori git: branch `main`, belum ada commit. Remote `origin` = https://github.com/vivaldi82/onee-sama-thegame (kosong). Identitas git global: Artoria Kana. Commit/push lewat "Do the git thing" (`docs/ai/GIT_WORKFLOW.md`).
- Arahan PO 2026-12-20: render dan pembuatan aset dijalankan lokal di Windows (PowerShell/cmd), bukan di cloud. Lihat RULEBOOK §10.5.
- Keputusan PO 2026-12-20: start fresh. Kode lama yang disebut Playbook §1.5 diabaikan (RULEBOOK §3).
- Tugas aktif: tidak ada
- Langkah berikutnya yang disarankan:
  1. Phase 0: susun Project Charter (OS-CHT-001) dan Product Vision (OS-VIS-001); buka Open Questions Register (OS-OQ-001) dan Risk Register (OS-RSK-001) dari isi awal playbook §13 dan §15.
  2. Putuskan OQ-001 (ekonomi global vs per-guild) sebelum Gate 0.

---

## Log

<!--
Format entri (salin, isi, taruh di paling atas daftar):

### YYYY-MM-DD HH:MM — <Claude|Codex> — <judul singkat>
- Instruksi PO: "<kutip apa adanya, atau ringkas bila sangat panjang>"
- Dikerjakan: <apa yang dilakukan>
- Berkas berubah: <path>
- Keputusan / OQ baru: <ID atau "tidak ada">
- Berikutnya: <langkah berikutnya, siapa>
-->

### 2026-12-20 13:31 — Claude — Commit dan push pertama
- Instruksi PO: "Do the git thing"
- Dikerjakan: alur `docs/ai/GIT_WORKFLOW.md`; commit awal dipisah per tujuan (bahan playbook, rulebook dan konteks AI, tooling) lalu push ke `origin/main`.
- Berkas berubah: seluruh isi awal repositori
- Keputusan / OQ baru: tidak ada
- Berikutnya: Phase 0 (Project Charter, Product Vision, OQ-001)

### 2026-12-20 13:28 — Claude — Remote, identitas git, aturan eksekusi lokal
- Instruksi PO: "Saya sudah membuat repo kosong untuk project ini: https://github.com/vivaldi82/onee-sama-thegame. Untuk perintah powershell tolong bantu kerjakan, nama: "Artoria Kana" (email diberikan). Segala kebutuhan render apapun untuk generate assets di game ini, kerjakan semuanya di terminal bawaan windows saya, kamu bebas boleh menggunakan powershell atau cmd bawaan windows saya, jangan kamu kerjakan di mesin cloud mu, ingat, hemat token sebisa mungkin, buat catatan arahan itu juga agar Astra paham"
- Dikerjakan: set `git config --global user.name/user.email`; `git remote add origin`; akses remote terverifikasi (`git ls-remote` sukses); aturan RULEBOOK §10.5.
- Berkas berubah: `RULEBOOK.md`, `docs/ai/HANDOFF.md`
- Keputusan / OQ baru: tidak ada
- Berikutnya: PO menulis "Do the git thing" untuk commit dan push pertama; lalu Phase 0

### 2026-12-20 13:20 — Claude — git init dan alur "Do the git thing"
- Instruksi PO: "ok silahkan git init, lalu susun juga rangkaian perintah yang perlu dilakukan sebelum hasil pekerjaan di push, simpan rangkaian perintah tersebut dan kerjakan dengan magic word dari user "Do the git thing". Playbook menyebut ada kode bot sepertinya itu inisiasi sebelumnya, saya mau start fresh jadi abaikan saja. Apakah kamu sudah bisa mengirim perintah langsung ke codex saya?"
- Dikerjakan: `git init -b main`; `.gitignore`; alur `docs/ai/GIT_WORKFLOW.md`; skrip `scripts/ai/pre-push-check.ps1`; pemicu ditambahkan ke CLAUDE.md dan AGENTS.md; keputusan start fresh dicatat di RULEBOOK §3.
- Berkas berubah: `.gitignore`, `docs/ai/GIT_WORKFLOW.md`, `scripts/ai/pre-push-check.ps1`, `CLAUDE.md`, `AGENTS.md`, `RULEBOOK.md`, `docs/ai/HANDOFF.md`
- Keputusan / OQ baru: start fresh (OQ lokasi kode lama ditutup, tidak relevan)
- Berikutnya: PO mengisi identitas git (user.name/email) dan menyiapkan remote; lalu mulai Phase 0

### 2026-12-20 13:13 — Codex — TASK-000 Uji koneksi
- Instruksi: brief TASK-000 dari Claude lewat `scripts/ai/delegate-codex.ps1` (bukan arahan langsung PO). [Dikoreksi Claude: Codex semula menulisnya sebagai "Instruksi PO".]
- Dikerjakan: membaca RULEBOOK utuh dan HANDOFF (satu entri tersedia), lalu memeriksa §3, §4, dan §10.1. Pencatatan dilakukan setelah uji baca sesuai arahan PO.
- Berkas berubah: docs/ai/tasks/TASK-000-uji-koneksi.md, docs/ai/HANDOFF.md
- Keputusan / OQ baru: tidak ada
- Berikutnya: Claude meninjau hasil TASK-000.

### 2026-12-20 — Claude — Inisiasi rulebook dan kolaborasi Claude + Codex
- Instruksi PO: "Ambil seluruh data Master Development Playbook (Pass 4 R3 - Final Book), jadikan rulebook yang dibaca sebelum sesi dimulai agar development terarah, rapi, dan punya batasan ketat supaya tidak menjadi slop. Bekerjasama dengan Codex (model Astra 6.3) memakai rulebook yang sama. Tujuan: efisiensi token. Pekerjaan kompleks ke Astra; ringan (dokumentasi, git) ke Claude. Bila PO memberi arahan langsung di Codex, Codex harus membaca konteks terakhir. Initiate this project."
- Dikerjakan: membaca playbook v2.3 dari `Master Development Playbook/Pass 4 R3 - Final Book/`; menyalin teksnya ke `docs/00-project/OS-PLAYBOOK-001_v2.3.md`; menulis RULEBOOK, CLAUDE.md, AGENTS.md, HANDOFF ini, template brief tugas, dan skrip delegasi ke Codex. Memeriksa Codex: aplikasi desktop terpasang, login lewat akun ChatGPT (bukan API key), model default sudah `gpt-6.3-astra`.
- Berkas berubah: `RULEBOOK.md`, `CLAUDE.md`, `AGENTS.md`, `docs/ai/HANDOFF.md`, `docs/ai/tasks/_TEMPLATE.md`, `scripts/ai/delegate-codex.ps1`, `docs/00-project/OS-PLAYBOOK-001_v2.3.md`
- Keputusan / OQ baru: OQ lokasi kode yang sudah ada (lihat atas)
- Berikutnya: PO memutuskan git init; lalu mulai Phase 0
