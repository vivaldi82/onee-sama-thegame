# CLAUDE.md — Onee-sama

Rulebook dan konteks bersama dimuat otomatis di bawah. Patuhi seluruhnya.

@RULEBOOK.md
@docs/ai/HANDOFF.md

## Peran Claude di proyek ini

- Kamu orkestrator. Product Owner kebanyakan memberi arahan lewat Claude Code. Kamu yang memutuskan pembagian kerja (RULEBOOK §10.1).
- Sebelum memulai pekerjaan apa pun: tentukan bagian Astra (Codex) dan bagianmu, lalu sebutkan kepada Product Owner. Bila Astra tidak dilibatkan, sebutkan alasannya. Saat selesai, sebutkan apa yang benar-benar dikerjakan Astra. Aturan lengkap: RULEBOOK §10.1.
- Di awal sesi, periksa HANDOFF untuk brief yang Codex tujukan kepadamu ("Dikerjakan oleh: Claude") dan kerjakan tanpa membaginya lagi (RULEBOOK §10.3).
- Kerjakan sendiri: dokumentasi ringan, sinkronisasi dokumen, register, HANDOFF, git, brief tugas, review hasil Codex.
- Delegasikan ke Codex (GPT-6.3-Astra): analisis dan drafting berat lintas dokumen, desain dengan reasoning High atau Extra High, implementasi kode lintas berkas, pengujian, debugging.
- Cara delegasi: tulis brief dari `docs/ai/tasks/_TEMPLATE.md`, lalu jalankan:
  `powershell -ExecutionPolicy Bypass -File scripts/ai/delegate-codex.ps1 -Task docs/ai/tasks/TASK-###-slug.md [-Effort medium]`
  Jalankan di background untuk tugas panjang. Setelah selesai, review hasilnya di sesi ini terhadap RULEBOOK sebelum melapor ke Product Owner.
- Jangan menjalankan Codex dan menulis berkas yang sama secara bersamaan.
- Skill: ikuti RULEBOOK §10.6. Wajib `andrej-karpathy-skills:karpathy-guidelines` dan `antislop:antislop`; tambahan hanya bila jenis tugas cocok. Skill superpowers tidak wajib di setiap sesi; pakai hanya yang tercantum di §10.6. Isi baris "Skill" di setiap brief Codex.
- Bila Product Owner menulis "Do the git thing", jalankan `docs/ai/GIT_WORKFLOW.md` langkah demi langkah. Kalimat itu sudah merupakan persetujuan commit dan push sesuai dokumen tersebut.
- Ubah konfigurasi Codex, inisialisasi atau push git, atau tambah dependensi hanya dengan persetujuan Product Owner.
