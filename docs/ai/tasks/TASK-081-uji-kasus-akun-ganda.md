# TASK-081: Uji kasus akun ganda dan hitungan pekerjaan di laptop

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop
- Status: Open

## Fase dan batas
Fase aktif: Phase 6, rancangan data. RULEBOOK §3: sebelum Phase 6 selesai, jangan menjalankan migrasi terhadap data yang dipertahankan atau membangun dompet dan inventory. Skrip di sini hanya alat uji di `drafts/`.

## Tujuan
Claude menambahkan data untuk CR-022, CR-023 dan CR-024, lalu mengujinya di mesin cloud. Tugas ini memeriksa apakah pemeriksaan harian tetap ringan di laptop PO dengan memori terbatas, dan mencari urutan kejadian yang membuat kasus, sanksi atau hitungan pekerjaan salah. Anggap uji Claude belum membuktikan apa pun di luar tabel `HASIL.md`.

## Dokumen input
Baca hanya bagian ini. Jangan membaca seluruh GDD, SRS, arsitektur atau log HANDOFF.
- `docs/05-database/OS-DB-002_Concurrency-Transaction-Design.md` §1, §2, serta baris dan penjelasan tentang dugaan, putusan, banding, produksi dan titipan di §3
- `docs/05-database/OS-DB-001_Database-Specification.md` bagian "Data untuk mengenali akun ganda" dan "Kebutuhan data CR-023 dan CR-024"
- FR-161 dan FR-074 di `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md`
- `drafts/uji-data/dugaan.mjs`, `coba-dugaan.mjs`, serta `act`, `credit`, `craft`, `fulfil`, `handIn` dan `CHECKS` di `alat.mjs`
- `drafts/uji-transaksi/lab.mjs`, untuk menjalankan PostgreSQL di Docker tanpa mengubah berkasnya

## Yang diperiksa

**A. Beban di laptop**
1. Jalankan `coba-dugaan.mjs` dengan `BAGIAN=23`, 1.000 akun dan `DETIK=30`. Batasi PostgreSQL pada 300 MB memori (NFR-009). Laporkan lama pemeriksaan, p95 dan waktu terlama aksi pemain dengan dan tanpa pemeriksaan. Batasnya p95 paling lama 1 detik (NFR-001).

**B. Kebenaran bukti**
2. Hitung ulang seluruh isi `evidence` dengan JavaScript sendiri dari baris mentah, tanpa menyalin kueri `SCAN`, untuk sedikitnya 200 akun buatan. Data harus memuat akun pemasok yang sekaligus penerima, penjualan murah, barang tanpa harga pembanding, permintaan pemain (`via` 3) dan jual beli tepat di kedua batas jendela. Nilainya harus sama.

**C. Persaingan, masing-masing sedikitnya 50 kali**
3. Pemeriksaan harian mencatat hasil bersamaan dengan Owner menutup atau memutus kasus yang sama.
4. Dua kasus dengan pemasok yang sama, dan dua kasus yang saling berkebalikan (A memasok B, B memasok A), diputus bersamaan. Tidak boleh ada deadlock yang sampai ke Owner, blokir aktif ganda atau pelanggaran yang hilang.
5. Putusan bersamaan dengan pemasok membeli, menjual, membuka permintaan dan menyerahkan titipan.
6. Banding dikabulkan bersamaan dengan kasus lain yang memblokir akun yang sama. Tentukan keadaan akhir yang benar menurut GAME-822 dan GAME-829. Bila dokumen tidak menjawab, tulis sebagai OPEN QUESTION.
7. Produksi bersamaan dengan permintaan Onee-sama yang dibatalkan, penuh atau lewat tenggat. Satu pekerjaan tidak pernah dihitung dua kali, dan hadiah tidak pernah terbit tanpa jumlah yang cukup.
8. Benda terakhir set bulan ini menjadi penuh lewat pembelian di Toko bersamaan dengan titipan yang memilih benda set lama. Hasilnya harus sama dengan salah satu urutan.

Setelah setiap butir, seluruh `CHECKS` harus kosong.

**D. Membaca saja**
9. Cari paling banyak tiga keadaan yang membuat kasus muncul lagi padahal seharusnya tertutup, atau tidak muncul padahal seharusnya muncul.

## Batasan
- Jangan mengubah isi `drafts/uji-data/`, `drafts/uji-transaksi/`, dokumen di `docs/05-database/`, ADR atau `docs/ai/HANDOFF.md`. Claude memperbarui HANDOFF. Batasan ini menggantikan permintaan entri log dari skrip delegasi.
- Repositori ini publik. Pakai hanya ambang data uji TASK-080 yang sudah ada di `beku.json`. Jangan mengusulkan atau menulis ambang rilis.
- PostgreSQL 16 di Docker dan `pg` yang sudah terpasang untuk TASK-057. Jangan memasang apa pun.
- Jangan mengulang TASK-078, TASK-080 atau uji yang sudah tercatat di `HASIL.md`, kecuali butir 1.
- Waktu dari PostgreSQL dibawa sebagai teks.
- Setiap skrip selesai dalam sekitar satu menit. Butir 1 boleh lebih lama.
- Berhenti bila pemakaian Codex mendekati 95%. Dahulukan butir 1, 3, 4 dan 7. Tulis bagian yang sudah selesai.

## Output yang diharapkan
- `drafts/uji-kasus-ganda/uji.mjs`: satu skrip untuk butir 2 sampai 8
- `drafts/uji-kasus-ganda/hasil.json`: angka hasil, tanpa log panjang
- Bagian Hasil di berkas ini, paling banyak 40 baris

## Kriteria selesai
- [ ] Setiap butir memiliki hasil: lulus, gagal beserta urutan kejadiannya, atau belum dikerjakan beserta alasannya
- [ ] Setiap kegagalan disertai usulan perubahan terkecil, dan usulan itu diuji pada skenario yang sama
- [ ] Kontainer dan volume uji sudah dibersihkan

---

## Hasil (diisi pelaksana)
- Ringkasan:
- Berkas berubah:
- OPEN QUESTION:
- Asumsi:
- Hal yang belum selesai / risiko:
