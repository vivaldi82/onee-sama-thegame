# Bab 17 · Housing

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Pemain dapat meningkatkan rumah tanpa mengaktifkan pencurian. Batas sasaran mengikuti arahan PO di [catatan Phase 1](../01-product/phase1-exploration-notes.md) dan OS-LOOP-001 §Social Interaction. Lingkup housing menunggu Phase 4.

## Aturan inti

GAME-641 Pemain dapat memakai dan menghias rumah dasar tanpa biaya peningkatan. Hanya peningkatan rumah sampai `TINGKAT_RUMAH_MAKSIMUM` yang mengubah tingkat untuk pencocokan lawan serta tampilan sesuai tingkat (USULAN, CR-005).

GAME-642 Builder aktif mengerjakan peningkatan rumah atas permintaan pemilik. Pekerjaan memakai bahan Pemotongan kristal dan Peracikan pengikat milik Builder sebanyak `JUMLAH_MASUKAN` per jalur serta mengeluarkan `BIAYA_RUMAH` dari saldo pemilik ke luar ekonomi. Bayaran untuk Builder terpisah menurut GAME-548 dan GAME-550. Perabot dan bengkel pribadi tidak termasuk jasa ini (USULAN, CR-005).

GAME-643 Pencurian awalnya nonaktif. Hanya pemain yang sama-sama memilih ikut dan sudah melewati perlindungan pemain baru yang dapat saling menyerang (OQ-026, GAME-007, pembatasan penyerang USULAN).

GAME-644 Selisih mutlak level pemain tidak boleh melebihi `RENTANG_LEVEL` dan selisih mutlak tingkat rumah tidak boleh melebihi `RENTANG_RUMAH`. Kedua batas berlaku sekaligus (OS-LOOP-001 §Social Interaction).

GAME-645 Saat ikut, setiap peserta menyisihkan `CADANGAN_RUMAH` dari saldonya. Hanya cadangan itu yang berisiko hilang. Barang dan sisa saldo tidak dapat dicuri (USULAN).

GAME-646 Bila pencurian berhasil menurut `PELUANG_CURI`, korban mempertahankan `KOMPENSASI_RUMAH` dari cadangannya dan penyerang menerima sisanya. Bila gagal, pembagian yang sama berlaku dengan penyerang sebagai pihak yang rugi dan sasaran sebagai penerima (USULAN, OQ-026).

GAME-659 Pemilik dapat memasang perabot hingga `BATAS_PERABOT` per rumah. Pemasangan yang berhasil menghabiskan unit dagang dan menambahkan pajangan permanen di rumah pada profil. Pemasangan di atas batas gagal tanpa konsumsi. Pencurian, pergantian profesi dan peningkatan rumah tidak memindahkan atau menggandakan pajangan (USULAN, CR-005).

## Aturan tepi

GAME-647 Selisih tepat di kedua batas diperbolehkan. Pemain dapat menyerang sampai `BATAS_CURI_HARIAN` percobaan sah per hari, termasuk percobaan yang kalah (USULAN).

GAME-648 Setelah setiap percobaan sah, semua penyerang harus menunggu selama `JEDA_KORBAN` sebelum dapat menyasar pemain itu lagi. Tepat saat jeda berakhir, syarat keikutsertaan dan rentang tetap berlaku (OQ-026, cakupan percobaan gagal USULAN, OQ-004).

GAME-649 Pemain dapat keluar kapan saja dan membebaskan cadangannya. Setelah rugi, pemain otomatis keluar dan sisa cadangannya kembali tersedia. Untuk ikut lagi ia harus menyetujui risiko dengan cadangan penuh (PO 2026-12-24. Syarat ikut lagi: USULAN).

## Kondisi kegagalan

GAME-650 Jika tingkat rumah berubah sejak persetujuan, bahan atau biaya kurang, atau tingkat sudah maksimal, peningkatan gagal tanpa pemakaian bahan, uang atau energi (USULAN).

GAME-651 Serangan terhadap diri sendiri atau peserta yang tidak lagi memenuhi syarat gagal tanpa undian, transfer atau pemakaian jatah. Hal yang sama berlaku bila salah satu pihak tidak dapat menampung potensi penerimaan menurut GAME-046 (USULAN, OQ-039, OQ-040).

## Interaksi dengan sistem lain

GAME-652 Rumah tidak menggantikan struktur tambang atau bengkel. Pemain tanpa peningkatan dan tanpa pencurian tetap dapat bekerja dan mencapai endgame (OQ-027, GAME-162, GAME-454).

GAME-653 Peningkatan memakai energi dan jeda kerja Builder menurut Bab 10 tanpa menerbitkan struktur atau kelulusan. Pemilik menyetujui biaya untuk tingkat tujuan dan Builder menyetujui pemakaian bahannya sendiri (USULAN, OQ-046).

GAME-658 Pencurian memakai batas percobaan dan jeda korban tersendiri tanpa memotong energi kerja. Pencurian tidak dihitung sebagai perdagangan atau pekerjaan graf (USULAN, OQ-046).

## Anti-exploit

GAME-654 Dari serangan serentak terhadap sasaran yang sama, hanya percobaan sah pertama dapat mengubah cadangan dan memulai jeda. Mengulangi aksi itu tidak mengundi kembali hasilnya (USULAN).

GAME-655 Keluar, masuk kembali, meningkatkan rumah atau berganti server tidak menghapus jatah yang terpakai atau perlindungan korban. Jeda korban juga mencegah penerimanya menyerang selama terlindungi (USULAN).

GAME-656 Cadangan yang disisihkan tidak dapat dibelanjakan. Jika penarikan mendahului serangan, serangan batal. Jika serangan selesai lebih dahulu, penarikan hanya mengembalikan sisanya (USULAN).

GAME-657 Persetujuan pemilik hanya berlaku untuk satu peningkatan ke tingkat yang dituju. Permintaan serentak untuk tingkat itu tidak menggandakan biaya atau hasil (USULAN).

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Bahan olahan dan pengikat | Jewelcraft dan Alchemy | Habis saat peningkatan oleh Builder |
| Biaya rumah | Saldo pemilik | Keluar dari ekonomi saat peningkatan, berhenti pada tingkat maksimal |
| Perabot | Resep Builder | Unit dagang habis saat dipasang. Tampilan tetap |
| Hasil pencurian | Cadangan pihak yang rugi | Transfer antarpeserta. Kompensasi tetap milik pihak yang rugi, tanpa uang baru |

## Balancing assumption

Uji kerugian beruntun, penyerang yang bergantian mengincar korban serta pasangan akun yang sengaja memindahkan uang (RSK-005, RSK-015). Bandingkan pendapatan bersih peserta dengan biaya produksi dan kemampuan nonpeserta membeli pasokan. Uji beban bahan pada Builder saat permintaan struktur tinggi.

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `TINGKAT_RUMAH_MAKSIMUM` | Tingkat per rumah | Lama peningkatan dan ketersediaan lawan |
| `JUMLAH_MASUKAN` | Unit per jalur per peningkatan | Bab 09, persaingan dengan produksi struktur |
| `BIAYA_RUMAH` | Satuan mata uang terkecil per tingkat | Daya beli setelah pengeluaran untuk profesi |
| `BATAS_PERABOT` | Unit terpasang per rumah | Uji minat dekorasi dan kejenuhan koleksi |
| `RENTANG_LEVEL` | Selisih level pemain | Kesenjangan progres antarpeserta |
| `RENTANG_RUMAH` | Selisih tingkat rumah | Ketersediaan sasaran sebanding |
| `CADANGAN_RUMAH` | Satuan mata uang terkecil per peserta | Kerugian maksimum yang disetujui |
| `KOMPENSASI_RUMAH` | Satuan mata uang terkecil yang dipertahankan | Bagian positif di bawah cadangan, uji pemulihan korban |
| `PELUANG_CURI` | Peluang per percobaan sah | Bandingkan untung dan risiko kedua pihak |
| `BATAS_CURI_HARIAN` | Percobaan per penyerang per hari | Frekuensi sesi dan paparan kerugian |
| `JEDA_KORBAN` | Jam per sasaran | Jarak antarsesi dan risiko serangan berulang |

## OPEN QUESTION

Perlindungan berakhir saat memasuki mid game (OQ-039). OQ-004 dijawab oleh GAME-648 dan GAME-655, dan ditutup PO 2026-12-28 bersama GDD 1.0. Pergantian hari mengikuti OQ-047. Besaran menunggu simulasi Phase 7.

```text
DIPUTUSKAN PO 2026-12-23: OQ-065 Apa syarat dan manfaat peningkatan rumah?
Context : OQ-027 mempertahankan kegunaan Builder di luar housing. Tingkat rumah diperlukan untuk pemilihan sasaran.
Blocking: Selesai.
Putusan : Gunakan pekerjaan Builder dengan bahan kedua pemasok dan biaya pemilik untuk mengubah tampilan dan rentang lawan tanpa bonus produksi.
Impact  : Bahan yang terlalu mahal dapat mengurangi pasokan struktur wajib.
```

```text
DIPUTUSKAN PO 2026-12-23: OQ-066 Apa yang dapat berpindah saat pencurian dan bagaimana risiko, batas serta kompensasinya berlaku?
Context : OQ-026 mengizinkan keuntungan materi dengan risiko setimpal tanpa membuka aset nonpeserta.
Blocking: Selesai.
Putusan : Batasi percobaan per hari dan bagi cadangan pihak yang kalah sesuai GAME-645–647, tanpa menciptakan uang.
Impact  : Kerugian tanpa batas mendorong pemain keluar. Transfer yang diatur bersama dapat melewati pembatasan perdagangan.
```
