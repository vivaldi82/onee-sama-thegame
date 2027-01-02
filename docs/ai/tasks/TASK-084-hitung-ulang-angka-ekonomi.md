# TASK-084: Hitung ulang angka di dokumen ekonomi untuk Gate 5

- Dibuat oleh: Claude
- Tanggal: 2027-01-02
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop
- Status: Open

## Fase dan batas
Fase aktif: Phase 7, menjelang Gate 5. RULEBOOK §3: angka ekonomi belum boleh masuk kode atau konfigurasi. Skrip di sini hanya alat uji di `drafts/`.

## Tujuan
PO akan menilai Gate 5 dari dokumen ekonomi. Hitung ulang setiap angka dan contoh di dalamnya, lalu laporkan yang tidak cocok. Claude memeriksa aturan dan syarat gate secara terpisah. Jangan menilai apakah gate lulus.

## Dokumen input
Baca hanya ini. Jangan membaca seluruh GDD, SRS atau log HANDOFF.
- `docs/06-economy/OS-ECO-001` sampai `OS-ECO-004`
- `docs/15-change-requests/CR-021` sampai `CR-025`, hanya bagian yang memuat angka
- `drafts/simulasi-ekonomi/quest-utama/`, `profil-uang/`, `toko-onee-sama/`, `titipan-tahap/barang.mjs`, `titipan-tahap/uji.mjs`, `titipan/saring.mjs`, `rilis-pertama/parameter.json`

## Yang diperiksa
1. **Hitungan di atas kertas.** Turunkan ulang setiap angka yang dapat dihitung dari angka lain di dokumen: level dan EXP, tingkat koleksi sebulan, hadiah tujuh hari, batas uang harian dan mingguan, persentase anggaran Onee-sama terhadap uang baru, tabel §4, §4.1 dan §4.2 OS-ECO-002, serta contoh potongan pasar di CR-021.
2. **Parameter.** Cocokkan kandidat utama ECO-010 sampai ECO-059 dengan nilai yang benar-benar dipakai model TASK-077 dengan EXP quest harian 400. Golongkan tiap parameter: sama, berbeda (tulis kedua nilainya), atau tidak dimodelkan. Periksa kode, bukan hanya `beku.json`. Yang paling penting: perbedaan yang dapat mengubah hasil lulus.
3. **Hasil simulasi.** Jalankan ulang `quest-utama/hitung.mjs 400`, `quest-utama/hitung.mjs 400 baru`, `profil-uang/hitung.mjs` dan `toko-onee-sama/periksa.mjs`. Cocokkan setiap angka hasilnya dengan OS-ECO-002 dan OS-ECO-003.
4. **Skenario belanja lemah dengan EXP quest harian 400.** Ini belum pernah diuji. Pakai model yang sama, 80 pasar per skenario dan benih beku: (a) 80% pemain berbelanja, (b) minat setelah level 50 turun separuh, (c) keduanya, (d) 70% berbelanja dan minat turun separuh. Tafsirkan skenario persis seperti di `toko-onee-sama/periksa.mjs` dan tulis nilainya. Laporkan jumlah lulus menurut cara lama, gabungan, OQ-164 dan OQ-166, rasio saldo hari 180/60, serta uang di 10% pemain teratas. Ulangi juga perbandingan keluar dan masuk per profil dengan EXP quest harian 400.
5. **Nilai harapan.** Hitung nilai rata-rata untuk pilihan aman dan berisiko pada cerita kerja, dengan dan tanpa kit, serta umur rata-rata alat menurut `PELUANG_MUTU`. Sebutkan bila angka di dokumen membuat satu pilihan selalu lebih baik.

## Batasan
- Jangan mengubah `docs/06-economy/`, skrip atau hasil yang sudah ada, atau `docs/ai/HANDOFF.md`. Claude memperbarui HANDOFF. Batasan ini menggantikan permintaan entri log dari skrip delegasi.
- Repositori ini publik. Jangan menulis ambang deteksi akun ganda.
- Jangan memasang apa pun. Setiap perintah selesai dalam beberapa menit.
- Hal yang tidak dijawab dokumen ditulis sebagai OPEN QUESTION. Jangan mengusulkan rancangan baru.
- Berhenti bila pemakaian Codex, baik jatah 5 jam maupun mingguan, mendekati 95%. Dahulukan butir 2, 4, lalu 3.

## Output yang diharapkan
- `drafts/simulasi-ekonomi/gate5/hitung.mjs`: satu skrip untuk butir 4 dan 5
- `drafts/simulasi-ekonomi/gate5/hasil.json`: angka hasil, tanpa log panjang
- Bagian Hasil di berkas ini: tabel ketidakcocokan (letak, tertulis, hasil hitung ulang, akibat), lalu ringkasan butir yang cocok. Paling banyak 50 baris.

## Kriteria selesai
- [ ] Setiap butir memiliki hasil, atau alasan mengapa belum dikerjakan
- [ ] Setiap ketidakcocokan menyebut berkas dan bagian
- [ ] Skrip berjalan ulang dengan hasil identik

---

## Hasil (diisi pelaksana)
- Ringkasan:
- Berkas berubah:
- OPEN QUESTION:
- Asumsi:
- Hal yang belum selesai / risiko:
