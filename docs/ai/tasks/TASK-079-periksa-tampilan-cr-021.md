# TASK-079: Memeriksa tampilan titipan dan Toko terhadap CR-021

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Open

## Fase dan batas
Fase aktif: Phase 6 sampai 9 dalam jendela desain bersama. Draf dan sketsa Phase 10 ini eksplorasi dan tidak menjadi dasar kode. Kerjakan setelah TASK-078.

## Tujuan
Temukan isi, teks atau alur yang bertentangan dengan CR-021 dan kebutuhan yang diubahnya. Claude menulis kedua sketsa dan dokumennya, sehingga pemeriksaannya dilakukan model lain (RULEBOOK §8).

## Dokumen input
Kerjakan dari cabang `claude/phase10-situs-pemain`.
- `drafts/situs-pemain/situs-pemain.html`: buka di browser pada ukuran Laptop dan Ponsel. Keadaan yang penting: Biasa, Barang titipan tidak dijual, aksi ditolak, perawatan, akun dibatasi dan akun baru
- `drafts/dashboard-owner/ringkasan.dc.html`: hanya rincian Uang keluar
- `docs/09-ux/OS-UX-001_Discord-UX-Specification.md` §6, §8.3, §8.5 dan §8.6
- `docs/09-ux/OS-UX-002_Command-Catalogue.md`: `/quest`, `/shop`, `/market`, `/request`, `/practice` dan `/profile`
- `docs/09-ux/OS-UX-003_Message-and-Error-Copy-Catalogue.md`: kunci `titipan.*`, `toko.*`, `pasar.*`, `minta.*` dan `praktik.*`
- `docs/09-ux/OS-UX-004_Web-UX-and-Wireframes.md` §3 dan §4, `docs/09-ux/OS-UX-005_Owner-Dashboard.md` §2
- `docs/15-change-requests/CR-021-titipan-harian-dan-upah-menyesuaikan.md`
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md`: FR-018, FR-020 sampai FR-022, FR-068, FR-077 sampai FR-079, FR-082, FR-083, FR-159 dan FR-160
- `docs/03-requirements/OS-SRS-002_Use-Case-User-Story-Catalogue.md`: UC-026 dan UC-027
- `docs/02-gdd/02-currency.md` dan `18-quest.md`: GAME-063, GAME-064, GAME-706 sampai GAME-715

## Batasan
- Jangan mengubah sketsa atau dokumen. Jangan mengubah HANDOFF. Tulis teks entri HANDOFF di Hasil.
- Semua angka, nama benda koleksi dan nama barang adalah contoh. Nilai aturannya, bukan besarannya.
- Hal yang tidak ada di dokumen ditulis sebagai OPEN QUESTION. OQ-167 dan OQ-168 sudah tercatat.
- Jangan membahas gambar Onee-sama. Jangan melakukan push ke `main`.
- Hentikan hanya program yang kamu jalankan sendiri.

## Output yang diharapkan
Bagian Hasil pada berkas ini:
1. Tabel temuan: tingkat, langkah untuk mengulanginya, FR atau GAME pembanding, masalah dan saran.
2. Tabel jejak setiap kriteria FR-159 dan FR-160: tertampung, belum tertampung, atau tidak perlu terlihat di layar.
3. Hasil mencoba dengan papan ketik: mengisi titipan dari awal sampai selesai, mengganti profesi titipan, membeli bekal, membeli beberapa tingkat koleksi, membeli hiasan, serta menjual barang pada harga 1, 2, 20, 21 dan 100.
4. Daftar teks di dokumen UX yang masih menyebut tarif mingguan, pekan tanpa potongan atau biaya penuh.

## Kriteria selesai
- [ ] Semua alur dicoba pada kedua ukuran
- [ ] Setiap kriteria FR-159 dan FR-160 memiliki baris jejak
- [ ] Teks entri HANDOFF tersedia di Hasil

---

## Hasil (diisi pelaksana)
- Ringkasan:
- Berkas berubah:
- OPEN QUESTION:
- Asumsi:
- Hal yang belum selesai / risiko:
