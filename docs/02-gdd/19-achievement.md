# Bab 19 · Achievement

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Pemain mengumpulkan catatan pencapaian dan memilih gelar untuk ditampilkan pada profil, termasuk setelah level maksimal.

## Aturan inti

GAME-721 Penyelesaian achievement memberi EXP (OQ-025). Pemain menerima `EXP_SUMBER` pada jalur pemain sekali per achievement untuk seluruh akun (USULAN).

GAME-722 Koleksi mencatat pencapaian ketika pemain sendiri memenuhi syaratnya. Kelulusan tiap ujian lisensi dan pengakuan Mahakarya menjadi pencapaian terpisah per profesi (USULAN, OQ-050, CR-002).

GAME-723 Pemain dapat menampilkan gelar yang sudah diperolehnya atau melepasnya tanpa menghapus pencapaian (USULAN).

## Aturan tepi

GAME-724 Pemain pada level maksimal tetap dapat menambah koleksi dan gelar tanpa menerima uang pengganti EXP (USULAN).

GAME-725 Pergantian musim tidak mengulang hak EXP atas achievement yang sama meskipun tampilan atau gelarnya berubah (USULAN, OQ-053).

## Kondisi kegagalan

GAME-726 Permintaan memasang gelar yang belum diperoleh gagal tanpa mengubah gelar sebelumnya (USULAN).

GAME-727 Pembelian barang atau pencantuman nama sebagai pemasok tidak memberikan achievement pembuat Mahakarya (USULAN, CR-002).

## Interaksi dengan sistem lain

GAME-728 Profil Bab 01 menampilkan gelar pilihan. Gelar tidak mengubah hasil, harga, jeda atau EXP pekerjaan (USULAN).

GAME-729 EXP achievement tidak menggantikan kelulusan ujian atau pemakaian pasokan pemain lain dalam Mahakarya (OQ-029, CR-002).

GAME-730 Pemain yang tidak mengikuti kompetisi tetap dapat memperoleh gelar dari ujian Onee-sama (USULAN, OQ-026).

## Anti-exploit

GAME-731 Penyelesaian serentak dari beberapa server hanya menambah satu entri dan satu imbalan untuk achievement yang sama (USULAN).

GAME-732 Pindah profesi, mengulang pembuatan atau mengganti gelar tidak membuka kembali klaim EXP (USULAN).

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Koleksi dan gelar | Pemenuhan syarat pencapaian | Melepas gelar mempertahankan hak |
| EXP pemain | Penyelesaian pertama | Mengikuti Bab 12 tanpa konversi uang |

## Balancing assumption

Bandingkan kemajuan pemain yang hanya mengikuti ujian dengan pemain yang juga mengumpulkan gelar musiman. Uji pengulangan setelah pindah server dan profesi (RSK-017).

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `EXP_SUMBER` | Poin EXP pemain per achievement | Bab 12, bandingkan dengan kontribusi quest |

## OPEN QUESTION

OPEN QUESTION: Besaran EXP mengikuti Bab 12. Tujuan musiman tetap OQ-050.

```text
DIPUTUSKAN PO 2026-12-23: OQ-062 Apa yang membedakan pencapaian baru dari pengulangan?
Context : Pemain dapat menguasai beberapa profesi dan mengulang kegiatan pada musim lain.
Blocking: Selesai.
Putusan : Bedakan ujian menurut profesi dan tingkat keahlian serta Mahakarya menurut profesi. Abaikan nomor seri, musim dan perubahan tampilan untuk hak EXP yang sama.
Impact  : Penerbitan seri atau gelar baru dapat mengulang hadiah tanpa prestasi baru.
```
