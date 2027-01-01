# TASK-082: Memeriksa tampilan CR-022, CR-023 dan CR-024

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Open

## Fase dan batas
Fase aktif: Phase 6 sampai 9 dalam jendela desain bersama. Draf dan sketsa Phase 10 ini eksplorasi dan tidak menjadi dasar kode.

## Tujuan
Temukan isi, teks atau alur yang bertentangan dengan ketiga CR dan kebutuhan yang diubahnya. Claude menulis kedua sketsa dan dokumennya, sehingga pemeriksaannya dilakukan model lain (RULEBOOK §8).

## Dokumen input
Kerjakan dari cabang `claude/phase10-situs-pemain`.
- `drafts/dashboard-owner/ringkasan.dc.html`: halaman Kasus, Quest Onee-sama dan tab Uang di Ekonomi
- `drafts/situs-pemain/situs-pemain.html`: titipan, Toko, papan permintaan dan menu Keadaan, termasuk Koleksi bulan ini penuh serta akun yang diblokir permanen
- `docs/09-ux/OS-UX-001_Discord-UX-Specification.md` sampai `OS-UX-005_Owner-Dashboard.md`: bagian yang berubah sejak `f3762d5`
- CR-022, CR-023 dan CR-024 di `docs/15-change-requests/`
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md`: FR-074, FR-078, FR-085, FR-087, FR-115 sampai FR-118, FR-159, FR-160 dan FR-161
- `docs/03-requirements/OS-SRS-002_Use-Case-User-Story-Catalogue.md`: UC-024, UC-026 dan UC-028
- `docs/06-economy/OS-ECO-004_Telemetry-Metrics.md`: ECO-209 dan ECO-211

## Alur yang dicoba
Coba setiap alur dengan papan ketik pada 1440 × 900 dan 390 × 844.
1. Kasus akun ganda: buka bukti, nyatakan terbukti tanpa memilih pemasok, pilih satu dari beberapa pemasok, salahkan PIN, lalu sahkan. Ulangi untuk pembekuan dan penutupan kasus.
2. Banding blokir permanen, dari sisi pemain dan sisi Owner. Coba banding kedua atas keputusan yang sama.
3. Permintaan Onee-sama: acuan dengan penjualan cukup dan kurang, hadiah di bawah batas terendah, serta hadiah yang melewati anggaran.
4. Dua permintaan pekerjaan yang cocok: pilih permintaan lain sebelum bekerja.
5. Titipan dengan set bulan ini belum penuh, sudah penuh, dan benda set lama yang sudah di tingkat tertinggi.
6. Label Barang Toko pada pasar, jualan sendiri dan tas. Hiasan tidak dapat dijual.

## Batasan
- Jangan mengubah sketsa, dokumen UX atau HANDOFF. Tulis teks entri HANDOFF di Hasil.
- Semua angka dan nama adalah contoh, kecuali tingkat tertinggi koleksi (CR-024) serta batas ECO-209 dan ECO-211.
- Repositori ini publik. Jangan menulis ambang deteksi akun ganda untuk rilis.
- Hal yang tidak ada di dokumen ditulis sebagai OPEN QUESTION.
- Jangan membahas gambar Onee-sama.
- Pakai Chrome yang sudah terpasang dengan profil sementara baru dan `--headless=new`, dilayani dari 127.0.0.1. Jangan memakai profil atau login PO. Hentikan hanya program yang dijalankan tugas ini. Jangan memasang dependensi.
- Hasil disimpan di cabang `claude/task-082-periksa-tampilan`. Jangan melakukan push ke `main`.

## Output yang diharapkan
Bagian Hasil pada berkas ini:
1. Tabel temuan: tingkat, langkah untuk mengulanginya, FR atau GAME pembanding, masalah dan saran.
2. Tabel jejak setiap kriteria FR-161 serta kriteria FR-074, FR-085, FR-118 dan FR-159 yang berubah: tertampung, belum tertampung, atau tidak perlu terlihat di layar.
3. Hasil keenam alur pada kedua ukuran.
4. Penilaian dua tafsir Claude: pilihan permintaan tetap berlaku sampai diganti atau selesai, dan benda set lama yang belum dimiliki juga boleh dipilih.

## Kriteria selesai
- [ ] Keenam alur dicoba pada kedua ukuran
- [ ] Setiap kriteria FR-161 memiliki baris jejak
- [ ] Teks entri HANDOFF tersedia di Hasil

---

## Hasil (diisi pelaksana)
- Ringkasan:
- Berkas berubah:
- OPEN QUESTION:
- Asumsi:
- Hal yang belum selesai / risiko:
