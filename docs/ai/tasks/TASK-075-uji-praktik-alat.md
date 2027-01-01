# TASK-075: EXP praktik dengan alat

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting untuk laporan
- Status: Ditahan. PO menolak upah yang turun pada CR-021 (2027-01-01 10:35), sehingga rancangan dasarnya berubah

## Fase dan batas
Fase aktif: Phase 7 dalam jendela desain bersama. "Phase 7: Menulis angka ekonomi di kode atau konfigurasi, menjanjikan besaran reward" dilarang sebelum selesai.

## Tujuan
Memeriksa apakah EXP praktik 1,5 kali untuk alat buatan Blacksmith menutup kelemahan yang ditemukan TASK-074 tanpa merusak hasil lainnya. Claude memilih angkanya dan memeriksanya pada benih yang sama, sehingga perlu uji terpisah.

## Dokumen input (baca, jangan diringkas ulang)
- `docs/15-change-requests/CR-021-titipan-harian-dan-upah-menyesuaikan.md`, terutama GAME-445
- `docs/02-gdd/12-progression.md` GAME-443, GAME-445, GAME-468 sampai GAME-471
- `drafts/simulasi-ekonomi/fase7-praktik/` (README, `model.mjs`, `saring.mjs`)
- `drafts/simulasi-ekonomi/titipan-tahap/` (TASK-074)
- OQ-164 di `docs/00-project/OS-OQ-001_Open-Questions-Register.md`

## Batasan
- Satu rancangan beku: `titipan-tahap/beku.json` ditambah `expAlat: 1.5`. Tanpa penalaan.
- Periksa dahulu perubahan Claude pada `fase7-praktik/model.mjs` terhadap `titipan-tahap/model.mjs` dan GAME-470.
- 20 benih baru yang belum dipakai TASK-070 sampai TASK-074 atau `fase7-praktik`, 80 pasar per skenario, 180 hari. Tulis benih sebelum menjalankan uji.
- Skenario wajib lulus: acak, termurah, praktik demi keuntungan sendiri, serta praktik demi keuntungan sendiri dan termurah.
- Dilaporkan saja: akun tambahan 10% dan termurah dengan peluang mencoba 60%.
- Syarat penentu: usulan penuh OQ-164, sedikitnya 72 dari 80 pasar dan kedua syarat gabungan terpenuhi. Laporkan juga syarat lama dan gabungan saja.
- Jangan mengubah folder asal, GDD, SRS, OS-ECO, register atau HANDOFF.
- Berhenti dan catat keadaan bila kuota Codex mendekati 95%.

## Output yang diharapkan
- `drafts/simulasi-ekonomi/praktik-alat/`: `HASIL.md` paling banyak satu halaman, `beku.json`, `hasil.json`, skrip uji dan `periksa.mjs`.

## Kriteria selesai
- [ ] Keempat skenario wajib dinyatakan lulus atau gagal
- [ ] Saldo per akun kelima profesi dilaporkan per skenario
- [ ] Pengulangan identik dan neraca cocok
- [ ] Teks entri HANDOFF ditulis di Hasil brief ini

---

## Hasil (diisi pelaksana)
- Ringkasan:
- Berkas berubah:
- OPEN QUESTION:
- Asumsi:
- Hal yang belum selesai / risiko:
