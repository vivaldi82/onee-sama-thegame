# Alur Git — "Do the git thing"

Pemicu: Product Owner menulis **"Do the git thing"**. Kalimat itu adalah persetujuan untuk menjalankan seluruh langkah di bawah, termasuk commit dan push ke remote yang sudah terdaftar. Ia tidak mencakup force push, menghapus branch, mengubah riwayat, atau menambah remote baru; hal itu tetap ditanyakan.

Pelaksana: Claude Code. Codex hanya menjalankannya bila Product Owner mengucapkan kalimat itu langsung di Codex.

Alur sementara ini berlaku sampai Git Workflow & Commit Convention (OS-ENG-005) disetujui di Phase 11. Model cabang mengikuti arah playbook Phase 11.F: trunk-based, `main` selalu dapat dirilis, cabang fitur berumur pendek.

## Langkah (berurutan, berhenti di langkah yang gagal)

1. **Lihat keadaan.**
   `git status --short` dan `git branch --show-current`. Pastikan tidak ada agen lain (Codex) yang sedang menulis berkas.

2. **Pastikan HANDOFF mutakhir.**
   Bila belum ada entri log untuk pekerjaan yang akan di-commit, tambahkan dulu (RULEBOOK §0.1).

3. **Jalankan pemeriksaan otomatis.**
   `powershell -ExecutionPolicy Bypass -File scripts/ai/pre-push-check.ps1`
   Memeriksa: identitas git, berkas rahasia, pola token, TODO tanpa `TD-###`, HANDOFF ikut berubah, migrasi lama tidak diedit, serta `npm run lint` dan `npm run test` bila `package.json` sudah ada. Bila ada yang gagal: perbaiki yang bisa diperbaiki tanpa mengubah keputusan, atau laporkan ke Product Owner. Jangan melewati pemeriksaan.

4. **Tinjau diff sendiri.**
   `git diff --stat` dan baca diff berkas yang berubah. Cari: perubahan di luar tugas, angka ekonomi atau teks pemain yang tidak bersumber dokumen, perubahan `RULEBOOK.md`/`AGENTS.md`/`CLAUDE.md` yang tidak diminta. Temuan dilaporkan, bukan disembunyikan.

5. **Kelompokkan commit per tujuan.**
   Satu commit satu tujuan (DoR PR §11.4). Bila perubahan mencakup beberapa tujuan, buat beberapa commit. Stage berkas secara eksplisit (`git add <path>`), bukan `git add -A` tanpa melihat daftarnya.

6. **Tulis pesan commit** dengan format Conventional Commits:
   ```
   <type>(<scope>): <ringkasan imperatif, maks 72 karakter>

   <alasan perubahan, bila tidak jelas dari ringkasan>

   Refs: <ID requirement/CR/ADR/TASK/OQ yang terkait, atau "-">
   ```
   `type`: `docs`, `feat`, `fix`, `refactor`, `test`, `chore`, `build`, `ci`. `scope`: area, misalnya `rulebook`, `phase0`, `game-core`, `bot`, `db`. Tambahkan baris atribusi AI yang diwajibkan sesi bila ada.

7. **Commit.**
   `git commit -F <berkas-pesan>` (hindari pesan multi-baris lewat argumen).

8. **Push.**
   - Bila belum ada remote (`git remote -v` kosong): berhenti setelah commit, laporkan bahwa push menunggu Product Owner menyiapkan remote.
   - Bila ada: `git push -u origin <branch>`. Gagal karena jaringan: ulangi sampai 4 kali dengan jeda 2, 4, 8, 16 detik. Ditolak karena non-fast-forward: `git pull --rebase`, ulangi langkah 3, lalu push lagi. Jangan force push.

9. **Laporkan** ke Product Owner dalam beberapa baris: branch, hash dan judul setiap commit, status push, temuan langkah 3–4 bila ada.

## Yang tidak pernah dilakukan tanpa izin terpisah

`git push --force`, `git reset --hard` atas commit yang sudah di-push, menghapus branch remote, mengubah konfigurasi git global, menambah atau mengganti remote, commit berkas rahasia.
