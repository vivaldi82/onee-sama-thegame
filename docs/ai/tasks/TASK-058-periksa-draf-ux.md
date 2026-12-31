# TASK-058: Memeriksa draf UX terhadap kebutuhan sistem

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Open

## Fase dan batas
Fase aktif: Phase 5. Draf Phase 10 disiapkan lebih awal sebagai eksplorasi. Batas yang berlaku: sebelum Phase 10 selesai, dilarang menulis teks pesan langsung di kode dan mendaftarkan slash command global. Phase 7 sampai 9 belum selesai, jadi angka, nama operasi layanan, kode kesalahan dan nama permission tidak boleh diisi.

## Tujuan
Temukan alur, pesan atau layar pada empat draf UX yang bertentangan dengan SRS, GDD atau lingkup rilis pertama, serta keadaan gagal yang belum memiliki pesan. Claude menulis draf ini, sehingga pemeriksaannya dilakukan model lain (RULEBOOK §8).

## Dokumen input (baca, jangan diringkas ulang)
Kerjakan dari `main` terbaru yang memuat draf 0.2. Kirim hasilnya ke cabang `claude/task-058-periksa-ux`.
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md`: OQ-129 sampai OQ-138. Enam yang pertama sudah diputuskan Product Owner dan tidak perlu dinilai ulang
- `docs/09-ux/OS-UX-001_Discord-UX-Specification.md` sampai `OS-UX-004_Web-UX-and-Wireframes.md`, seluruhnya
- `docs/01-product/OS-MVP-001_MVP-Scope-Baseline.md` dan `OS-MVP-002_Out-of-Scope-Register.md`
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md`: semua FR berpenanda Rilis MVP atau MVP sebagian, §6 dan §8
- `docs/03-requirements/OS-SRS-002_Use-Case-User-Story-Catalogue.md`: UC-001, UC-002, UC-009, UC-010, UC-012, UC-013, UC-015 sampai UC-025
- `docs/02-gdd/`: aturan yang dirujuk FR, bila kata-katanya perlu dipastikan

## Batasan
- Jangan mengubah keempat draf. Claude memperbaikinya setelah menilai temuan.
- Jangan menambah fitur atau keputusan. Hal yang tidak ada di dokumen ditulis sebagai OPEN QUESTION.
- Jangan membahas gambar Onee-sama.
- Jangan mengubah HANDOFF. Tulis teks entrinya di bagian Hasil.
- Jangan melakukan push ke `main`.

## Output yang diharapkan
Bagian Hasil pada berkas ini, berisi:
1. Tabel temuan: nomor, tingkat (memblokir atau kecil), lokasi draf, FR atau GAME pembanding beserta kutipan pendek, masalah dan perbaikan yang disarankan.
2. Tabel jejak untuk 16 command dan 15 halaman situs: FR yang terpenuhi, kriteria GIVEN–WHEN–THEN yang belum tertampung, atau "lengkap".
3. Daftar penolakan pada SRS yang belum memiliki kunci pesan di OS-UX-003.
4. Penilaian atas lima tafsir Claude: tombol Kerja lagi memakai jatah SEC-009; keluhan tetap diterima saat maintenance; pesan umum sesudah respons pribadi pada `/work`; hadiah tujuh hari di situs; banding tidak ditawarkan pada blokir permanen.

## Kriteria selesai
- [ ] Setiap FR rilis pertama pada OS-UX-001 bagian 12 dibandingkan dengan isi rancangannya, bukan hanya keberadaan nomornya
- [ ] Setiap temuan menunjuk baris draf dan sumber pembanding
- [ ] Jumlah FR, command dan halaman yang diperiksa disebutkan
- [ ] Teks entri HANDOFF ditulis di Hasil

---

## Hasil (diisi pelaksana)
- Ringkasan:
- Berkas berubah:
- OPEN QUESTION:
- Asumsi:
- Hal yang belum selesai / risiko:
