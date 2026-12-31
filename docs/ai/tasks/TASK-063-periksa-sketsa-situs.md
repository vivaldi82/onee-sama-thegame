# TASK-063: Memeriksa sketsa situs pemain terhadap aturan

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: medium
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Open

## Fase dan batas
Fase aktif: Phase 5. Sketsa Phase 10 ini eksplorasi dan tidak menjadi dasar kode. Kerjakan setelah TASK-060. Product Owner menyetujui sketsa Beranda dan pasar pada 2026-12-31 21:11. Tampilannya masih akan dipercantik, jadi nilai isi dan alurnya saja.

## Tujuan
Temukan isi atau alur pada sketsa yang bertentangan dengan aturan pasar, hadiah, energi, persediaan, Toko, profil dan undangan, serta keadaan gagal yang belum tertampung. Claude membuat sketsa ini, sehingga pemeriksaannya dilakukan model lain (RULEBOOK §8).

## Dokumen input
Kerjakan dari cabang `claude/phase10-situs-pemain`. Kirim hasil ke `claude/task-063-periksa-situs`.
- `drafts/situs-pemain/situs-pemain.html`: buka di browser, coba ukuran Laptop dan Ponsel serta enam pilihan Keadaan. Pilihan Belum masuk membuka halaman sambutan
- `docs/09-ux/OS-UX-004_Web-UX-and-Wireframes.md` §3 dan §4
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md`: FR-010, FR-018, FR-020, FR-022, FR-024, FR-058 sampai FR-061, FR-077 sampai FR-079, FR-082 sampai FR-087, FR-103 sampai FR-107, FR-109, FR-153, FR-154, FR-156 dan FR-157
- `docs/01-product/OS-MVP-001_MVP-Scope-Baseline.md`: batas rilis untuk FR di atas
- `docs/02-gdd/03-inventory.md`, `06-job.md` dan `docs/01-product/OS-LOOP-002_Job-Ecosystem-Map.md`: ikatan bahan kit serta pembeli dan pemasok tiap profesi pada halaman sambutan

## Batasan
- Jangan mengubah sketsa atau draf UX.
- Semua angka dan nama barang adalah contoh. Nilai aturannya, bukan besarannya.
- Hal yang tidak ada di dokumen ditulis sebagai OPEN QUESTION.
- Jangan membahas gambar Onee-sama. Jangan melakukan push ke `main`.

## Output yang diharapkan
Bagian Hasil pada berkas ini:
1. Tabel temuan: tingkat, langkah untuk mengulanginya, FR pembanding, masalah dan saran.
2. Tabel jejak FR di atas: tertampung, belum tertampung, atau tidak perlu terlihat di layar.
3. Hasil mencoba alur beli, serah, jual, minta, tarik, kunci, pecah dan satukan tumpukan, beli di Toko, pasang kosmetik, atur profil dan cari pemain hanya dengan papan ketik.

## Kriteria selesai
- [ ] Semua alur di atas dicoba pada kedua ukuran
- [ ] Setiap FR pada daftar input memiliki baris jejak

## Hasil (diisi pelaksana)

Belum dikerjakan.
