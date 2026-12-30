# TASK-028: Simulasi ekonomi, Builder mencapai 60%

- Dibuat oleh: Claude
- Tanggal: 2026-12-28
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: xhigh
- Skill: karpathy-guidelines, antislop, antislop-copywriting (ringkasan), antislop-code (skrip)
- Status: Done

## Instruksi PO (2026-12-28 00:57 UTC)
"Not good enough, simulasikan berulang ulang dengan berbagai parameter sampai dapat, [...] bila masih dibawah 60 persen coba lagi dengan parameter dan buff berbeda, pasti ada jalan"
"Latihan dan pameran setelah gdd saja" (tetap aktif di simulasi, belum ditulis ke GDD).

## Perluasan target (PO, 2026-12-28 00:59 UTC)
"Good, saya sudah bilang lakukan apapun yang dibutuhkan sampai simulasinya lolos, cara apapun boleh, baik itu buff atau sampai mengubah profesi, jadi cari jalan keluarnya sampai dapat,"

Bagian ini mengalahkan bagian lain di brief ini bila berbeda.
- Target utama sekarang: keenam syarat ekonomi lolos di pasar seimbang pada validasi benih baru. Builder 60% adalah tonggak pertama, bukan akhir.
- Rancangan apa pun boleh disimulasikan tanpa bertanya, termasuk merombak, mengganti, menggabung atau menambah profesi, mengubah resep, tahap, upah `work`, pasar dan sumber permintaan. Semuanya USULAN ATURAN; PO memutuskan.
- "Cara apapun" berlaku untuk rancangan permainan. Ambang, cara mengukur, asumsi minat dan benih tidak dilonggarkan atau dipilih agar lolos.
- Mulai dengan analisis kelayakan keenam syarat bersama-sama: untuk insentif dan kesetaraan, hitung permintaan akhir dan selisih laba yang dibutuhkan tiap profesi dan tingkat. Pakai hasilnya untuk merancang, jangan hanya mencoba acak.
- Bila satu syarat terbukti mustahil karena cara mengukurnya (misalnya kelompok tanpa sampel di pasar 10 pemain), tunjukkan buktinya dan laporkan terpisah. Jangan mengubahnya sendiri.
- Laporan menunjukkan berapa syarat lolos di tiap ukuran pasar, sebelum dan sesudah.
## Fase dan batas
Phase 2, eksplorasi. Semua batasan TASK-021 sampai TASK-027 berlaku: hanya worktree ini, GDD, loop, register dan RULEBOOK tidak diubah, tanpa commit, push, dependensi baru atau render. Ambang `ASUMSI.sehatSebelumUji` dan asumsi minat (65% utama, 25% pembanding) tidak diubah.

## Target
Builder menjual minimal 60% unit produksinya, dihitung sama seperti TASK-027. Laporkan dua tingkat: (a) rata-rata gabungan minimal 60%, (b) terpenuhi di tiap pasar seimbang. Syarat (b) yang dihitung lolos menurut ambang asli; (a) dilaporkan sebagai kemajuan. Empat profesi lain tidak boleh jatuh di bawah 60%, dan biaya bagi mereka wajib ditampilkan.

## Dokumen input
- Hasil di `docs/ai/tasks/TASK-027-simulasi-builder.md`, `drafts/simulasi-ekonomi/builder/`
- `docs/02-gdd/` bab yang relevan dengan produk, struktur, spesialti, rumah, perbaikan dan pasar Builder

## Langkah
1. Diagnosis dulu: untuk tiap produk dan tingkat Builder, berapa dibuat, laku, tersisa, dan siapa pembelinya. Tentukan apakah kegagalan berasal dari terlalu banyak produksi, terlalu sedikit pembeli, pembeli tak mampu, atau stok akhir jendela. Hitung batas atas penjualan yang mungkin.
2. Uji banyak kelompok buff yang berbeda jenisnya, bukan hanya angkanya. Contoh: hasil per resep dan ukuran partai; produksi menurut pesanan; aturan kapan Builder berhenti menambah stok; umur dan biaya perbaikan struktur; jumlah profesi yang memakai struktur; manfaat struktur bagi pembeli; spesialti dan peningkatan rumah sebagai permintaan rutin; harga; barang pameran buatan Builder; alokasi kerja antar kedua cabang. Contoh ini bukan batas.
3. Cari gabungan beberapa parameter sekaligus secara luas, lalu perhalus. Ulangi dengan kelompok buff baru selama target belum tercapai. Jangan berhenti hanya karena tiga putaran tidak membaik; pindah ke kelompok buff lain.
4. Bekukan paling banyak tiga kandidat, validasi pada benih baru, pasar 10, 50 dan 100, minat 65% dan 25%, dan skenario buruk. Bila gagal di validasi, kembali ke langkah 2 dengan benih validasi baru lagi, dan catat berapa kali validasi dilakukan.

Perubahan perilaku pemain hanya boleh dipakai bila bisa diwujudkan sebagai aturan atau informasi di permainan, dan ditandai USULAN ATURAN. Jangan menaikkan minat atau daya beli tanpa sebab. Bila target terbukti mustahil, tunjukkan perhitungannya.

## Waktu dan batas pemakaian
Batas waktu putaran ini pukul 14.00 waktu setempat; Codex dibutuhkan pukul 17.00 untuk pemeriksaan GDD. Simpan kemajuan di `LOG-PUTARAN.md` sesudah setiap kelompok buff (yang sudah dicoba, hasil terbaik, langkah berikutnya) supaya bisa dilanjutkan sesi lain. Skrip sekitar satu menit per kali jalan, paralel, sisakan CPU dan RAM, tanpa mengurangi benih atau pemeriksaan.

## Output yang diharapkan
Di `drafts/simulasi-ekonomi/builder-60/`: skrip, parameter, hasil mentah, `LOG-PUTARAN.md`, dan `HASIL-BUILDER.md` paling banyak 2 halaman untuk PO yang bukan ahli statistik, Bahasa Indonesia sederhana. Isi: tercapai atau tidak (a dan b), buff yang dipakai dari sudut pandang pemain Builder, angkanya dan rentang yang tetap lolos, biaya bagi empat profesi lain, status keenam syarat ekonomi, aturan `GAME-###` yang terdampak, dan apa yang belum terbukti.

## Kriteria selesai
- [x] Target tercapai pada validasi benih baru, atau semua kelompok buff yang masuk akal dicoba dan batas atasnya dihitung
- [x] Kekekalan uang dan barang, nilai nonnegatif dan determinisme lulus pada versi akhir
- [x] Angka HASIL-BUILDER dicocokkan dengan hasil mentah lewat skrip
- [x] HANDOFF di worktree ini diperbarui

---

## Hasil (diisi pelaksana)
**Ringkasan.** Claude menyusun brief dan perluasan target. Codex mengerjakan diagnosis, penalaan, pembekuan, validasi, uji kepekaan dan kedua laporan. [Ringkasan PO](../../../drafts/simulasi-ekonomi/builder-60/HASIL-BUILDER.md) dan [log beserta perhitungan](../../../drafts/simulasi-ekonomi/builder-60/LOG-PUTARAN.md).

**Validasi satu kali.** Pada sepuluh benih baru yang sama, M0, M1 dan M2 masing-masing lolos 6/6 syarat pada 30/30 pasar seimbang per tingkat minat. Kontrol A lolos 3/6 syarat secara konsisten pada setiap ukuran dan 0/30 pasar secara keseluruhan per minat. Pada 65%, M0 menaikkan rata-rata jual Builder dari 47,9% menjadi 97,5%. Gabungan unit mencapai 56.878/58.163 (97,8%). Angka terendah per pasar 94,2% pada 65% dan 94,8% pada 25%. Keempat profesi lain juga selalu melewati 60%. Ambang dan cara hitung TASK-021/027 tetap.

**Usulan, belum diputuskan.** Lima profesi memproduksi komponen dan paket sekali pakai untuk pesanan berbayar. Papan desa mendahulukan pesanan pembeli dari profesi dengan kas perdagangan terbesar. Harga akhir 12, 13 dan 14 lolos. M0 memakai 12 agar pembeli membayar paling sedikit. Perubahan mencakup syarat masukan lintas tahap, umur alat, perbaikan, ujian dan kegiatan akhir. Perlu peninjauan PO serta CR atas dokumen loop jika usulan dipilih.

**Asumsi dan risiko.** Seluruh pemain aktif bersedia memesan sampai 12 paket per pekan untuk quest. Minat latihan dan pameran tetap 65% atau 25%. Ketika peluang bersedia membiayai quest turun ke 90%, hanya 16/30 dan 10/30 pasar M0 yang lolos. Pada minat 65%, penyelesaian quest mingguan turun dari 91,1% ke 78,5% dan saldo akhir rata-rata Builder dari 318 ke 259. Pemain baru, pasar timpang, Builder kosong, hanya work dan jarang work tetap gagal. Kesediaan membayar, daya beli jangka panjang serta dampak penyederhanaan belum terbukti.

**Bukti.** Node.js v24.18.0, enam pekerja. Sebanyak 30 diagnosis, 29.820 penalaan (994 konfigurasi), 2.560 validasi dan 360 uji kepekaan masing-masing berjalan dua kali. Neraca harian uang dan barang, nilai nonnegatif serta determinisme lulus. Kontrol A cocok dengan 30 kasus TASK-027. Pemeriksa awal membedakan 0 dan −0 pada pasar tanpa transaksi. Codex memperbaiki pemeriksaan jumlah kas dan biaya tanpa mengubah simulasi. Pengulangan penuh menghasilkan sepuluh arsip dan satu berkas beku identik.

```text
node simulasi.mjs
node periksa.mjs --tulis
node periksa.mjs
PASS 30 diagnosis, 29820 penalaan, 2560 validasi, 360 kepekaan. Kontrol A, benih, ambang, pemilihan, neraca, pesanan, enam syarat.
PASS laporan PO dan tabel teknis cocok dengan arsip.
```

**Berkas berubah.** Di `drafts/simulasi-ekonomi/builder-60/` terdapat `parameter.json`, `rencana.mjs`, `model.mjs`, `proyek.mjs`, `simulasi.mjs`, `periksa.mjs`, `laporan.mjs`, `beku1.json`, sepuluh arsip .json.gz, `LOG-PUTARAN.md` dan `HASIL-BUILDER.md`. Codex juga memperbarui brief ini dan HANDOFF.

**OPEN QUESTION.** Tidak ada OQ baru. GAME-062, GAME-686/690/694, GAME-970/379, OQ-022 dan OQ-030 tetap mengikuti pembahasan sebelumnya. Register dan GDD tidak berubah. Latihan dan pameran hanya aktif di simulasi.
