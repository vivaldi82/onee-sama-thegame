# Bab 01 · Player

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Pemain melanjutkan pekerjaan dengan identitas yang sama di seluruh server Discord. Profil membantu pemain mengenali profesi mitra dan melanjutkan kerja sama antarsesi.

## Aturan inti

GAME-001 Pemain menjalankan aksi permainan tanpa harus hadir bersamaan dengan mitranya (Playbook Phase 2 §J). Jual beli, permintaan, persediaan dan profil dapat dikelola di situs pemain maupun lewat slash command Discord. Quest dapat dilihat dan hadiahnya dapat diklaim di kedua tempat itu. Semua aksi lain, termasuk pekerjaan, pengerjaan jasa GAME-548, kejadian, temuan, boss dan pernikahan, hanya berjalan di Discord (PO 2026-12-25, OQ-021. Quest di situs: PO 2026-12-26. Jasa: PO 2026-12-27).

GAME-002 Akun Discord yang sama mengakses profil, progres, saldo dan persediaan yang sama dari setiap server tempat ia bermain (OQ-001).

GAME-003 Pemain dapat melihat profil sendiri dan profil pemain lain, termasuk galeri, poin koleksi dan perabot yang dipajang. Ruang belajar hanya terlihat oleh pemilik melalui profilnya (OQ-013, USULAN, CR-005).

GAME-004 Bahasa awal pemain adalah bahasa Indonesia. Pemain dapat memilih bahasa Inggris tanpa mengubah bahasa pemain lain (OQ-020).

GAME-016 Pemain memiliki EXP pemain yang tercatat terpisah dari EXP setiap profesi (PO 2026-12-22).

GAME-017 Pemain dapat mencatat tanggal dan bulan ulang tahunnya tanpa tahun lahir. Pengisian bersifat sukarela (USULAN, OQ-049, OQ-009a).

## Aturan tepi

GAME-005 Sebelum memilih profesi, pemain dapat melihat pilihan profesi dan konsumen hasil dasarnya (OS-LOOP-001 §Player Lifecycle).

GAME-006 Pemain dengan saldo kosong tetap dapat memilih profesi.

GAME-007 Pemain baru tidak dapat menjadi sasaran pencurian (OS-LOOP-001 §Social Interaction).

## Kondisi kegagalan

GAME-008 Permintaan bekerja tanpa profesi aktif gagal tanpa mengurangi persediaan atau energi.

## Interaksi dengan sistem lain

GAME-009 Bab 06 menentukan profesi aktif yang tampil pada profil dan progres yang dapat digunakan.

GAME-010 Membuka profil tidak dihitung sebagai aksi bermakna dalam Session Model Bab 10.

GAME-011 Pemain yang tidak mengikuti pencurian atau kompetisi tetap dapat mencapai endgame dan tidak dapat menjadi sasaran kegiatan tersebut (Bab 12 dan 17, OQ-026).

## Anti-exploit

GAME-018 Tanggal ulang tahun baru berlaku untuk hadiah setelah `MASA_TUNGGU_ULTAH` dan hanya dapat diganti lagi setelah setahun sejak perubahan terakhir, sehingga pemain tidak dapat membuat ulang tahun kapan saja (USULAN, OQ-049, OQ-078, CR-008). Masa tunggu dihitung per hari permainan menurut GAME-381. Pada tahun tanpa 29 Februari, ulang tahun dan genap setahun untuk tanggal itu jatuh pada 28 Februari (PO 2026-12-30, OQ-099, CR-009).

GAME-012 Klik ganda saat memulai permainan menghasilkan satu profil dengan hak awal yang sama.

GAME-013 Jika pilihan profesi pertama tiba bersamaan dari beberapa server, hanya pilihan yang berhasil berlaku untuk bonus Bab 06.

GAME-014 Masuk kembali atau berganti server tidak memperbarui hak pemain baru maupun hadiah periode berjalan yang sudah diambil.

GAME-019 Keluar dari server terakhir tidak menghapus progres, dan penawaran serta permintaan yang terbuka tetap mengikuti syarat semula. Permintaan keluar permanen diproses terpisah (PO 2026-12-23, OQ-038, OQ-009a).

GAME-015 DEPRECATED 2026-12-24. Catatan ini bukan aturan yang dapat diuji dan dipindahkan ke Balancing assumption.

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Profil | Pemain mulai bermain | Keluar permanen masih OQ-009a |
| Nilai ekonomi | Melihat profil tidak menciptakan nilai | Melihat profil tidak menghabiskan barang atau uang |

## Balancing assumption

Uji pemain yang mengikuti beberapa server terhadap pemain yang menetap. Pisahkan pengaruh bonus server PO (OQ-012) dari bonus pemilihan profesi (RSK-017).

Perbedaan akun saja tidak membuktikan bahwa pemasok dan pemakai adalah orang berbeda (OQ-030, RSK-015).

## Parameter terbuka

Tidak berlaku karena bab ini tidak menetapkan besaran bonus atau batas waktu.

## OPEN QUESTION

```text
DIPUTUSKAN PO 2026-12-23: OQ-038 Apa akibat keluar dari server terakhir bagi progres dan penawaran yang masih terbuka?
Context : Keanggotaan server dapat berakhir saat mitra belum menanggapi.
Blocking: Selesai.
Putusan : Pertahankan progres dan biarkan penawaran mengikuti syarat semula. Bedakan keluar server dari permintaan keluar permanen (OQ-009a).
Impact  : Pembatalan sepihak dapat merugikan mitra atau menggandakan pengembalian barang.
```

```text
DIPUTUSKAN PO 2026-12-23: OQ-039 Kapan perlindungan pemain baru dari pencurian berakhir?
Context : Hak bonus awal dan masa perlindungan memiliki tujuan berbeda.
Blocking: Selesai.
Putusan : Akhiri perlindungan pada peralihan dari early game ke mid game di Bab 12, dengan syarat keikutsertaan sukarela tetap berlaku.
Impact  : Menyamakan akhir perlindungan dengan pemilihan profesi dapat membuka serangan terlalu dini.
```
