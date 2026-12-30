# TASK-032: Simulasi ekonomi, Y15 pada minat rendah

- Dibuat oleh: Claude
- Tanggal: 2026-12-29
- Dikerjakan oleh: Codex (GPT-6.3-Astra). Claude memeriksa hasilnya sesudah selesai.
- Reasoning effort: xhigh
- Skill: karpathy-guidelines, antislop, antislop-copywriting (ringkasan), antislop-code (skrip)
- Status: Done

## Instruksi PO
Sama dengan TASK-031 (PO, 2026-12-28 13:20 UTC): teruskan semalaman, pilihan di dalam simulasi disetujui dulu, PO mengecek pagi. Claude sudah memeriksa Y15: `periksa.mjs` lulus, validasi-4 identik saat diulang, dan 19/20 pasar sehat pada minat 65% serta 2/20 pada 25% cocok dengan hitungan ulang.

## Masalah yang tersisa
1. Pada minat 25%, Y15 gagal terutama pada kesetaraan (4/20), insentif (9/20) dan uang (15/20).
2. Y15 bergantung pada galeri (tanpa belanja itu 1/40) dan pada anggapan bahwa semua pemain mengisi waktu kosong dengan sketsa.
3. Dengan bengkel maksimal, uang melewati batas di 14/40 pasar selama 16 pekan.
4. Volume penjualan per Miner turun dari 134,4 ke 63,7 unit, walau kasnya membaik.

## Fase dan batas
Semua batasan, Aturan uji dan arti "memuaskan" di `docs/ai/tasks/TASK-031-bonus-bahan-mentah.md` berlaku, termasuk jatah energi sama dengan A. Ambang, cara ukur dan asumsi minat tidak dilonggarkan. Lanjut dari `drafts/simulasi-ekonomi/bahan-mentah/`.

## Langkah
1. Ukur dahulu kerapuhan: hasil Y15 pada minat 35%, 45%, 55%, dan bila hanya 25%, 50% atau 75% pemain mau mengisi waktu dengan sketsa. Cari titik minat terendah yang masih lolos di minimal 18 dari 20 pasar.
2. Cari rancangan yang mengurangi ketergantungan itu, terutama permintaan yang datang dari kebutuhan bermain dan bukan dari selera koleksi. Uji juga penyeimbang yang bekerja sendiri saat minat turun, serta sink uang yang ikut membesar saat uang tumbuh.
3. Bekukan paling banyak dua kandidat, validasi sekali pada benih baru bersama Y15 dan A, termasuk uji 16 pekan. Kandidat dipilih hanya bila tidak kalah dari Y15 pada minat 65%.
4. Berhenti sesudah satu validasi. Kegagalan yang dijelaskan tetap sah.

Simpan kemajuan di `LOG-PUTARAN.md` sesudah setiap kelompok. Skrip sekitar satu menit per kali jalan, paralel, sisakan CPU dan RAM, tanpa mengurangi benih atau pemeriksaan.

## Output yang diharapkan
Di `drafts/simulasi-ekonomi/minat-rendah/`: skrip, parameter, hasil mentah, `LOG-PUTARAN.md`, dan `HASIL-PAGI.md` paling banyak 2 halaman untuk PO yang bukan ahli statistik, Bahasa Indonesia sederhana. Isi: rancangan terbaik sejauh ini dari sudut pandang pemain tiap profesi, peluang lolos menurut tingkat minat, semua angka yang diusulkan (upah, potongan pasar, harga tiap barang, bonus, energi, hadiah event) dengan rentangnya, perbedaan dari A, kelemahan, aturan `GAME-###` yang perlu CR, dan paling banyak tiga keputusan PO.

Sediakan satu perintah pemeriksaan untuk Claude.

## Kriteria selesai
- [x] Keempat langkah dijalankan, atau alasan melewatinya ditulis
- [x] Kekekalan uang dan barang, nilai nonnegatif dan determinisme lulus pada versi akhir
- [x] Angka laporan dicocokkan dengan hasil mentah lewat skrip
- [x] HANDOFF di worktree ini diperbarui

---

## Hasil (diisi pelaksana)

Claude menyusun brief dan memeriksa Y15 pada benih TASK-031. Codex mengukur kerapuhan, menala rancangan, membekukan S0 dan T10 lalu menjalankan **satu validasi** bersama A dan Y15. Pencarian berhenti. Status Done berlaku untuk simulasi. Claude belum meninjau hasil TASK-032.

### Ringkasan

Pada benih lama Y15 mencapai 18/20 pasar sehat mulai sekitar 60,2454% minat saat semua pemain bersedia membuat sketsa. Pada minat 65% dan peluang sketsa 25%, hasilnya 3/20. Pada sepuluh benih baru dan peluang sketsa 100%, Y15 sehat di 2/20 pasar pada minat 25% dan 13/20 pada 65%. S0 mencapai 20/20 pada keduanya, T10 19/20 pada keduanya.

S0 lolos lima butir di 39/40 pasar. Di satu pasar pembeli perlengkapan membayar 435 dan menghemat 431. Dengan syarat kas per profesi terhadap A di tiap pasar, tersisa **16/40** untuk S0, 13/40 untuk T10 dan 0/40 untuk Y15. Pada 14/40 pasar S0, perubahan harga saja tidak cukup dengan arus keluar dan energi produksi tetap. Penjualan per Miner selama lima pekan rata-rata 134,3 unit di A, 62,1 di Y15 dan 132,9 di S0.

Dengan bengkel maksimal sejak awal, S0 menjual minimal 84,7% produksi Builder pekan 12–16. Perubahan uang tidak melewati 20% di jendela empat pekan mana pun sesudah pekan pembuka. Selama 16 pekan, uang naik rata-rata 48,9%. [Laporan PO](../../../drafts/simulasi-ekonomi/minat-rendah/HASIL-PAGI.md) dan [bukti per skenario](../../../drafts/simulasi-ekonomi/minat-rendah/LOG-PUTARAN.md#bukti-validasi).

### Berkas dan pemeriksaan Claude

Codex menambahkan sembilan skrip MJS, `parameter.json`, `beku.json`, 24 arsip JSON terkompresi, laporan PO dan log di `drafts/simulasi-ekonomi/minat-rendah/`. Dua dokumen lain yang berubah ialah brief ini dan `docs/ai/HANDOFF.md`. Acuan GDD 1.0 dari `origin/main` fdd4ad2. Tidak ada perubahan SoT, register, dependensi, commit atau push.

Jalankan dari root worktree dengan Node.js v24.18.0.

```text
node drafts/simulasi-ekonomi/minat-rendah/periksa.mjs
```

Sebanyak 12.780 kasus termasuk 5.680 kasus validasi berjalan dua kali dengan perbandingan hasil lengkap. Perintah di atas memeriksa semua arsip, neraca uang dan barang, nilai nonnegatif, enam syarat, pembekuan, kesamaan Y15 dan A dengan TASK-031, ulangan sampel setiap arsip dan angka laporan. Semuanya lulus. Opsi `--ulang` membandingkan ulang seluruh kasus tanpa mengganti arsip.

| Pokok pemeriksaan | Lokasi relatif terhadap folder simulasi |
| --- | --- |
| Minat, jadwal, pembekuan | `rencana.mjs:27–85`, `titik.mjs`, `nilai.mjs:7–20` |
| Keputusan beli, bonus bahan, bengkel | `../bahan-mentah/barang.mjs:42–140,217–268` |
| Potongan, praktik, galeri, kesediaan pemain | `model.mjs:179–205,825–884,1047–1051,1102–1104` |
| Neraca dan enam syarat | `model.mjs:998–1034,1197–1204`, `audit.mjs:8–148` |
| Batas kas, variasi antarbenih, laporan | `bukti.mjs:51–80`, `laporan.mjs` |

### Asumsi dan risiko

Praktik memberi EXP pemain dengan meneliti barang profesi lain saat produksi buntu. S0 memakai peluang kesediaan praktik 75% yang diundi terpisah dari minat lama. Pada minat 25%, S0 sehat di 20/20 tanpa belanja galeri, tetapi hanya 4/20 jika kesediaan praktik juga 25% secara terpisah dan 0/20 bila hanya peminat latihan yang mau. Prioritas belanja pemasok tertinggal, nilai EXP dan penyimpanan alat utuh di ruang belajar belum teruji pada pemain. Potongan mingguan bisa mendorong penundaan transaksi. Jewelcraft dan Alchemy masih kehilangan volume dibanding A.

**OPEN QUESTION.** Tidak ada OQ baru. OQ-022 tetap menggunakan proksi. Rekomendasi untuk PO ialah mengukur minat praktik dan menilai penurunan volume serta risiko kas sebelum mengajukan CR. GDD 1.0 tetap berlaku.
