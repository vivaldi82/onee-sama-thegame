# TASK-076: Uji kelancaran gerakan di kedua sketsa

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: medium
- Skill: karpathy-guidelines, antislop
- Status: Open

## Fase dan batas
Fase aktif: Phase 6 sampai 9. Pekerjaan ini eksplorasi Phase 10 pada sketsa. Batas yang berlaku: "Eksplorasi dan catatan boleh; keputusan dan implementasi tidak."

## Tujuan
Ukur apakah gerakan pada sketsa situs pemain dan aplikasi Owner lancar di laptop PO dan pada ponsel, serta apakah mode gerak minimal benar-benar mematikannya. Claude baru memeriksa gambar dan galat di mesin cloud, belum mengukur kelancaran.

## Dokumen input (baca, jangan diringkas ulang)
- `docs/09-ux/OS-UX-004_Web-UX-and-Wireframes.md` §3 bagian Gerakan
- `docs/09-ux/OS-UX-005_Owner-Dashboard.md` §5.1
- `drafts/situs-pemain/situs-pemain.html`
- `drafts/dashboard-owner/ringkasan.dc.html`. Berkas ini memerlukan penampil artifact, jadi buka lewat https://claude.ai/artifact/SncLAKVSLmVb6cxRMfBoxa bila peramban sudah masuk. Bila tidak bisa dibuka, tulis belum diuji.

## Batasan
- Kerjakan di cabang `claude/phase10-situs-pemain` pada worktree terpisah. Jangan mengubah kedua sketsa dan dokumen UX. Usulkan perbaikan di Hasil.
- Jalankan di laptop PO dengan Chrome atau Edge yang sudah terpasang. Jangan memasang dependensi baru tanpa persetujuan PO.
- Periksa sisa kuota Codex dahulu. Tunda bila tugas ini dapat melewati 95%.
- Bedakan hasil ponsel asli dari tiruan ponsel dengan CPU diperlambat. Sebut alat dan perlambatannya.
- Hentikan hanya program yang dijalankan tugas ini.

## Yang diuji
1. Situs: pindah menu dan tab, buka dan tutup rincian, beli barang, ambil hadiah, saklar, gulir daftar pasar saat gerakan berjalan.
2. Aplikasi Owner: pindah menu dan tab, buka dan tutup pop up, gerakkan kursor di kartu dan grafik.
3. Tekan cepat berulang dan ganti tujuan di tengah gerakan. Catat bila penanda berhenti di tempat yang salah, pembelian tercatat dua kali atau fokus hilang.
4. Mode gerak minimal: tidak ada gerakan, keadaan akhir langsung tampil dan semua tombol tetap berfungsi.
5. Biarkan halaman diam 30 detik. Catat animasi yang masih berjalan dan pemakaian CPU.

## Output yang diharapkan
- `drafts/uji-gerakan/`: skrip dan keluaran ringkas.
- Bagian Hasil pada brief ini: tabel per gerakan berisi waktu antarbingkai median dan persentil 95, jumlah bingkai di atas 50 milidetik, tugas panjang dan tanggapan pertama setelah ditekan.

## Kriteria selesai
- [ ] Setiap gerakan pada tabel OS-UX-004 dan OS-UX-005 mempunyai hasil uji atau alasan belum diuji
- [ ] Laptop pada kecepatan asli dan tiruan ponsel 390 px diuji terpisah
- [ ] Lima hal pada bagian Yang diuji mempunyai bukti
- [ ] Temuan diurutkan menurut dampaknya pada pemain, beserta usul perbaikan
- [ ] HANDOFF diperbarui

---

## Hasil (diisi pelaksana)
- Ringkasan:
- Berkas berubah:
- OPEN QUESTION:
- Asumsi:
- Hal yang belum selesai / risiko:
