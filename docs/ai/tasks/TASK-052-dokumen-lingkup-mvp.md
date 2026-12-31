# TASK-052: Dokumen lingkup MVP untuk Phase 4

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Done

## Fase dan batas
Fase aktif: Phase 4 (MVP Definition & Scope Baseline). Gate 2 berstatus GO WITH CONDITIONS pada 2026-12-31. Sebelum Gate 3, dilarang "Menambah fitur di luar Idea Backlog, merancang komponen untuk fitur Post-MVP" (RULEBOOK §3). Angka ekonomi dan rancangan teknis tidak ditulis di sini.

## Tujuan
Menyusun draf dokumen Phase 4 supaya PO dapat membekukan lingkup rilis pertama di Gate 3. PO sudah memilih lingkupnya pada 2026-12-31. Tugas ini menerjemahkan pilihan itu ke tiap FR, membuktikan bahwa permainannya tetap utuh, dan menemukan bagian yang masih saling bergantung. PO bukan programmer, jadi tulis dengan kalimat yang bisa dinilainya.

## Dokumen input (baca, jangan diringkas ulang)
- `docs/00-project/OS-PLAYBOOK-001_v2.3.md` Phase 4 (§A–Q) dan §11 (Definition of Ready dan Done)
- `docs/01-product/phase4-exploration-notes.md`, terutama "Lingkup versi pertama (pembahasan 2026-12-31)" dan delapan catatannya. Bagian ini menang atas daftar 2026-12-23 di berkas yang sama.
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md` dan `OS-RTM-001_*.md` 1.0
- `docs/02-gdd/` untuk aturan asal, terutama Bab 05, 06, 12, 14, 18, 19, 20 dan 23
- `docs/01-product/OS-LOOP-001_*.md`, `OS-LOOP-002_*.md`, `docs/00-project/OS-CHT-001_*.md`
- `docs/00-project/OS-OQ-001_*.md`: OQ-005, 006, 007 (termasuk Catatan Keputusan), 013, 015, 016, 019, 021, 023, 034, 051
- `docs/ai/tasks/TASK-050-*.md` Hasil dan Tinjauan Claude. Kit untuk kelima profesi dipilih PO, dan aturannya diajukan lewat CR terpisah oleh Claude. Lapak dagang tidak dibuat.
- `docs/ai/tasks/TASK-051-*.md` Hasil, hanya untuk Out of Scope. Boss tidak masuk rilis pertama.

## Yang dikerjakan
1. **Kriteria seleksi**, ditulis sebelum klasifikasi.
2. **Klasifikasi FR-001 sampai FR-152**: MVP, MVP sebagian, Post-MVP atau Future, dengan alasan singkat. Untuk "MVP sebagian", sebutkan perilaku yang masuk dan yang tidak, serta blok kriteria yang tidak berlaku. NFR dan SEC juga diberi klasifikasi.
3. **Analisis ketergantungan**. Periksa setiap FR yang masuk terhadap fitur yang tidak ikut. Periksa khusus:
   - perbaikan alat tidak ada: apa yang terjadi saat alat habis, dan aturan mana yang mengandalkan perbaikan. PO menolak alat yang lebih cepat aus.
   - batas level profesi 50 dan satu ujian di 25: barang, bukti ujian, resep dan quest yang mensyaratkan tingkat lebih tinggi.
   - latihan dan pameran mensyaratkan barang tingkat 3.
   - perabot tanpa rumah, dan hadiah, gelar atau permintaan yang menunjuk fitur yang tidak ikut.
   - bekuan akun, tarif, praktik dan peningkatan bengkel.
4. **Bukti loop tertutup**: telusuri satu putaran kelima profesi hanya dengan fitur MVP, dari pemain baru sampai pekerjaan lanjutan tingkat 1. Beri dua alternatif komposisi (paling minimal dan paling seimbang) beserta akibatnya, dan bandingkan dengan pilihan PO.
5. **OQ-034**: bandingkan kesepuluh sub-profesi dengan pengurangan cabang, memakai graf OS-LOOP-002. Beri saran.
6. **Fitur yang belum disebut PO** pada 2026-12-31, misalnya temuan dan potret, hadiah tujuh hari, quest harian, pencapaian, gelar, musim, event, ulang tahun, praktik, galeri, produksi massal, penggabungan, moderasi Onee-sama dan jual beli langsung. Jangan memutuskan. Beri saran masuk atau menyusul, alasan dan akibatnya.
7. **Technical Scope**: komponen yang dibangun dan ditunda, tanpa rancangan arsitektur.
8. **MVP Success Criteria** dari Charter dan OQ-015, ditulis supaya dapat diamati selama uji empat minggu. Tandai pertanyaan yang masih terbuka.
9. **Definition of Done** tingkat fitur dan rilis, dari Playbook §11 dan RULEBOOK §9.
10. **Daftar perubahan resmi yang diperlukan**: aturan GDD, SRS, OQ-007 dan OQ-013 yang perlu CR supaya lingkup ini sah. Sebutkan ID, perubahan dan alasannya. Jangan menulis CR.

## Batasan
- Ikuti RULEBOOK. Hal yang tidak ada di dokumen ditulis sebagai OPEN QUESTION di Hasil, tanpa ID.
- Jangan mengubah GDD, SRS, RTM, OS-SRS-002, register, Gate Log, catatan Phase 4 atau CR. SRS dan RTM sudah 1.0. Penanda lingkup di RTM ditulis setelah Gate 3.
- Bedakan pilihan PO, usulan dan tafsir. Jangan menyebut usulan sebagai keputusan.
- Tanggal scope freeze dikosongkan sampai PO menilai Gate 3.
- Jangan menjalankan Git atau menyentuh `drafts/onee-sama/`, `.worktrees/` dan brief TASK-007 s.d. TASK-020.
- Jangan membagi tugas ini lagi.

## Output yang diharapkan
Header metadata §6.1, status Review, versi 0.9:
- `docs/01-product/OS-MVP-001_MVP-Scope-Baseline.md`: ringkasan satu halaman untuk PO di awal, lalu butir 1–8. Tabel FR boleh panjang.
- `docs/01-product/OS-MVP-002_Out-of-Scope-Register.md`: fitur yang ditunda atau ditolak, alasan dan syarat untuk membukanya lagi.
- `docs/01-product/OS-DOD-001_Definition-of-Done.md`: paling banyak dua halaman.
- `docs/00-project/OS-IDEA-001_Idea-Backlog.md`: ide yang belum menjadi aturan (termasuk rancangan pernikahan dan boss 2026-12-31), sumbernya, dan cara ide masuk ke pekerjaan.

## Kriteria selesai
- [x] Skrip menghitung 152 FR, 8 NFR dan 9 SEC. Masing-masing punya tepat satu klasifikasi.
- [x] Tidak ada FR MVP yang masih bergantung pada fitur di luar MVP tanpa ditulis penyelesaiannya.
- [x] Setiap butir Playbook Phase 4 §K dijawab terpenuhi atau belum, dengan bukti.
- [x] Pertanyaan untuk PO dikumpulkan dalam satu daftar pendek dengan saran, urut menurut dampaknya.
- [x] HANDOFF diperbarui.

---

## Hasil

Codex, 2026-12-31. Claude menyusun brief dan mengajukan CR-011. Codex menyusun empat dokumen Review 0.9 dan memeriksanya dalam sesi penulisan. Tinjauan terpisah Claude masih menunggu.

- [OS-MVP-001](../../01-product/OS-MVP-001_MVP-Scope-Baseline.md) memuat ringkasan PO, kriteria seleksi, klasifikasi, batas tiap blok, bukti putaran, OQ-034, alternatif, komponen, ukuran uji, perubahan resmi dan sembilan jawaban Playbook Phase 4 §K.
- [OS-MVP-002](../../01-product/OS-MVP-002_Out-of-Scope-Register.md) memisahkan pilihan PO, saran penundaan dan penolakan beserta syarat membahasnya kembali.
- [OS-DOD-001](../../01-product/OS-DOD-001_Definition-of-Done.md) memuat syarat fitur dan rilis. [OS-IDEA-001](../../00-project/OS-IDEA-001_Idea-Backlog.md) mencatat ide beserta sumber dan jalur perubahannya.

**Hasil pemeriksaan.** Masing-masing dari 169 ID muncul satu kali. FR terdiri atas 27 MVP, 67 MVP sebagian, 56 Post-MVP dan 2 Future. NFR terdiri atas 7 MVP dan 1 Future. SEC terdiri atas 5 MVP dan 4 MVP sebagian. Pemeriksaan PowerShell mencocokkan judul dengan SRS, keberadaan ID di RTM, rentang nomor blok terhadap 772 GIVEN FR dan 30 GIVEN SEC, tautan berkas lokal, tabel, metadata serta kolom pembekuan kosong. Pemeriksa awal salah membaca rujukan FR-020 B8 sebagai blok lokal FR-082. Sesudah mengenali ID rujukan, pemeriksaan lulus. Skrip hitung ulang dari root berikut memeriksa kelengkapan ID dan klasifikasi.

```powershell
$d = Get-Content -Raw -Encoding UTF8 docs/01-product/OS-MVP-001*.md
foreach ($t in 'FR','NFR','SEC') {
    $n = @{FR=152; NFR=8; SEC=9}[$t]
    $all = [regex]::Matches($d, "(?m)^\| ($t-\d+) \|")
    $ok = [regex]::Matches($d, "(?m)^\| ($t-\d+) \| [^|\r\n]+ \| (MVP|MVP sebagian|Post-MVP|Future) \| [^|\r\n]+ \|\r?$")
    $ids = foreach ($m in $ok) { $m.Groups[1].Value }
    $expected = 1..$n | ForEach-Object { '{0}-{1:D3}' -f $t,$_ }
    if ($all.Count -ne $n -or $ok.Count -ne $n -or (Compare-Object $expected $ids)) { throw $t }
    "$t $n OK"
}
```

Sepuluh sisi graf OS-LOOP-002 cocok dengan tabel §4. Dari 1.024 kombinasi cabang, hanya himpunan lengkap mempertahankan kedua masukan untuk kelima profesi dengan resep tetap. Asumsi uji ialah pemasok berbeda, stok dan daya beli cukup, mutu minimum dapat dicapai serta kesempatan bekerja lintas sesi tersedia. Ini bukti hubungan resep. Belum ada pengujian pemain, jaminan daya beli atau bukti umur alat setara. TASK-050 tidak mengisolasi pengaruh perluasan kit dari perubahan harga dan isi resep.

Penyelesaian setiap ketergantungan tercatat di §2–3 dan §9. Sebagian masih membutuhkan keputusan atau CR, terutama GAME-182, GAME-685, CR-011, OQ-007 dan OQ-013. Pemetaan menganggap quest pemilik memakai permintaan Onee-sama dan mengusulkan Owner sebagai satu-satunya pelaksana admin. Tidak ada perubahan pada acuan, register lama, CR atau gate. Tanggal pembekuan kosong. Status Done hanya untuk tugas penyusunan draf.

### Pertanyaan untuk PO menurut dampak

```text
OPEN QUESTION: Bagaimana alat keluar dari peredaran ketika perbaikan ditunda?
Context : GAME-182 masih menunggu jatah perbaikan habis. PO menolak keausan lebih cepat.
Blocking: Ya, aturan sebelum G3. Besaran tetap Phase 7.
Options : Saran, gabungkan seluruh umur pakai termasuk pemulihan ke satu masa pakai, lalu keluarkan pada nol. Alternatifnya pertahankan perbaikan sampai pengganti setara terbukti.
Impact  : Alat dapat tertahan tanpa kegunaan atau harus dibeli ulang lebih cepat.

OPEN QUESTION: Apakah panel pertama cukup untuk Owner, dan apa yang harus terjadi ketika satu fitur dimatikan?
Context : Halaman staf ditunda. OQ-007 masih memasukkan peran staf dan menunda tombol per fitur. FR-150 mengatur penghentian global.
Blocking: Ya, untuk perubahan OQ-007 sebelum G3.
Options : Saran, Owner saja dengan pemeriksaan izin lengkap, log sesuai kewenangan, keluhan dan banding langsung, serta pengaturan baca saja. Saat satu fitur mati, tolak aksi baru terkait, tuntaskan aksi berjalan dan lindungi aset tersisih, tenggat serta hak klaim sampai dibuka kembali. Alternatifnya gunakan cakupan lama selama menunggu aturan per fitur.
Impact  : Risiko dana tertahan, hak hangus atau tindakan admin tanpa bukti.

OPEN QUESTION: Bagaimana batas transaksi situs dan kunci barang selama uji?
Context : OQ-013 masih menjanjikan lelang. OQ-021 sebagian terbuka. Kunci sukarela dan persetujuan server belum memiliki FR.
Blocking: Ya, untuk rilis situs dan perubahan akses sebelum G3.
Options : Saran, masukkan pasar, papan barang, Toko dan quest aktif di kedua kanal. Tunda lelang dan pengumuman umum. Batasi pencarian pada profil publik. Kunci manual mencegah pemakaian dan penjualan stok bebas sampai dibuka pemilik, atau tunda kunci bila hanya perlu menampilkan status ikatan. Pertahankan dua syarat undangan pilihan PO.
Impact  : Barang dapat terpakai tanpa sengaja, data pribadi terbuka atau server di luar kelompok uji mendapat akses.

OPEN QUESTION: Apakah paket seimbang §4 dan usulan §6 sesuai dengan rilis yang diinginkan?
Context : OQ-034 dan lingkup OQ-051 serta OQ-054 masih perlu dicatat. Potret pernah dipilih sebelum PO menunda pajangan langka.
Blocking: Ya, sebelum pembekuan.
Options : Saran, pertahankan sepuluh cabang, ujian 25 saja, EXP tertahan di 50 dan paket seimbang. Tunda boss, temuan beserta potret, galeri, penggabungan dan jual beli langsung. Alternatif minimal mengurangi kegiatan tambahan, tanpa memangkas pemasok.
Impact  : Memangkas cabang memutus pasokan. Menunda praktik berisiko mengurangi pembelian produk Builder.

OPEN QUESTION: Kapan PO menilai hasil resmi bila bug biasa diperbaiki setelah empat minggu?
Context : OQ-023 dan arahan 23 Desember berbeda dari waktu pengukuran Charter.
Blocking: Tidak untuk draf. OQ-023 sebelum Test Strategy Phase 15.
Options : Saran, laporkan hasil resmi minggu keempat dan hasil uji ulang dua minggu secara terpisah. Jika penilaian resmi dipindah ke akhir uji ulang, ubah Charter lewat CR.
Impact  : Satu bug ringan yang masih terbuka pada akhir minggu keempat sudah menggagalkan kriteria yang berlaku.
```

## Tinjauan Claude (2026-12-31)

Diterima. Keempat dokumen tetap Review 0.9.

- Hitungan klasifikasi diulang dengan skrip terpisah: 27/67/56/2 FR, 7/1 NFR, 5/4 SEC. Isi 27 FR yang bertanda MVP utuh juga diperiksa terhadap nama sistem yang ditunda, dan tidak ada ketergantungan yang ditemukan.
- Urutan putaran §4 cocok dengan sepuluh panah OS-LOOP-002.
- Setelah CR-011 disetujui, Claude memperbarui rujukan versi, baris FR-007 dan FR-047, paragraf kit dan §9.
- Perubahan pada §9 diajukan dalam CR-012, kecuali penilaian uji. OQ-023 belum mendesak sampai Phase 15.
- Pemisahan sumber EXP dan pencapaian pada §9 menunggu jawaban PO atas §6.
