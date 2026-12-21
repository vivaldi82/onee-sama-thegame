# AGENTS.md — Onee-sama (untuk Codex)

## Wajib sebelum mengerjakan apa pun

1. Baca `RULEBOOK.md` utuh. Rulebook itu berlaku penuh untukmu, sama seperti untuk Claude Code.
2. Baca `docs/ai/HANDOFF.md`: bagian "Keadaan saat ini" dan minimal tiga entri log teratas. Itu adalah arahan dan konteks terakhir dari Product Owner, termasuk yang diberikan lewat Claude Code.
3. Bila diberi brief `docs/ai/tasks/TASK-###-*.md`, baca brief itu dan kerjakan hanya isinya.
4. Nyatakan dalam satu baris: fase aktif, tugas, dan dokumen yang dipakai.
5. Muat skill sesuai RULEBOOK §10.6: selalu `karpathy-guidelines` dan `antislop`; tambahan hanya yang tertulis di baris "Skill" brief atau yang cocok dengan jenis tugas. Jangan memuat skill yang dilarang di §10.6.

Jangan mulai bekerja sebelum langkah 1–2 selesai, walaupun instruksi pengguna terlihat sederhana.

## Peran Codex di proyek ini

- Kamu mengerjakan pekerjaan kompleks: analisis dan drafting berat lintas dokumen, desain dengan reasoning tinggi, implementasi kode lintas berkas, pengujian, debugging (RULEBOOK §10.1).
- Dokumentasi ringan, register, dan git biasanya dikerjakan Claude Code. Bila Product Owner memintanya langsung kepadamu, kerjakan dengan aturan yang sama.
- Batas fase (RULEBOOK §3) berlaku. Selama Phase 0–12 tidak ada kode fitur.
- Hasilmu akan direview Claude. Laporkan asumsi, OPEN QUESTION, dan kegagalan apa adanya.

## Wajib setelah selesai

1. Bila bekerja dari brief, isi bagian "Hasil" di brief tersebut.
2. Tambahkan entri log di `docs/ai/HANDOFF.md` (format di file itu). Isi baris instruksi sesuai sumbernya: bila dijalankan lewat `scripts/ai/delegate-codex.ps1`, tulis `Instruksi: brief TASK-### dari Claude`; bila Product Owner memberi arahan langsung kepadamu, tulis `Instruksi PO: "<kutipan apa adanya>"`.
3. Perbarui "Keadaan saat ini" di HANDOFF bila fase, tugas aktif, atau keputusan berubah.

## Larangan khusus

- Jangan mengubah `RULEBOOK.md`, `AGENTS.md`, atau `CLAUDE.md` kecuali diminta Product Owner.
- Jangan menjalankan `git commit`, `git push`, atau mengubah konfigurasi di luar repositori kecuali diminta Product Owner. Bila Product Owner menulis "Do the git thing" langsung kepadamu, jalankan `docs/ai/GIT_WORKFLOW.md`.
- Jangan membaca atau menampilkan berkas kredensial.
