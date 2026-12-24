# Bab 13 · Gambling (draf Post-MVP)

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Gambling hanya hiburan sampingan (OS-LOOP-001 §Game Pillars). Draf Post-MVP ini mencatat batas dan asumsi untuk OQ-003. OQ-006 tidak mengizinkan desain rinci atau implementasi berdasarkan angka acuan.

## Aturan inti

GAME-481 Gambling tidak tersedia dalam MVP (OQ-006).

GAME-482 Keikutsertaan dan hasil gambling tidak memberi EXP, kelulusan, bahan, gelar atau hak atas pengakuan Mahakarya (GAME-454, OQ-050, CR-002).

GAME-483 Dalam model uji OQ-003, satu undian menghasilkan menang atau kalah menurut `PELUANG_MENANG`. Pemain membayar taruhan saat ikut, lalu menerima taruhan dikali `PENGALI_BAYAR` bila menang dan tidak menerima pembayaran bila kalah (USULAN).

## Aturan tepi

GAME-484 Taruhan tepat pada `BATAS_TARUHAN` masih memenuhi batas per putaran apabila seluruh taruhan muat dalam sisa `BATAS_TARUHAN_HARIAN` pemain (USULAN).

GAME-485 Ketika total taruhan mencapai batas harian, pemain berhenti sampai hari berikutnya menurut Bab 10, termasuk bila putaran terakhir menang (USULAN).

## Kondisi kegagalan

GAME-486 Taruhan yang tidak positif, melampaui batas atau tidak dapat dibayar sesuai GAME-041 dan GAME-048 gagal tanpa pengundian, potongan atau pemakaian jatah (USULAN).

## Interaksi dengan sistem lain

GAME-487 Hasil undian pada model uji tidak dapat dipakai untuk membeli pasokan, membayar biaya profesi atau membuka quest, resep dan ujian (USULAN, GAME-454).

GAME-488 DEPRECATED 2026-12-24. Catatan ini bukan aturan yang dapat diuji dan dipindahkan ke Balancing assumption.

## Anti-exploit

GAME-489 Pengulangan putaran yang sudah selesai mempertahankan hasil semula tanpa undian atau pembayaran kedua (USULAN).

GAME-490 Taruhan serentak lintas server berbagi saldo dan batas harian. Hanya taruhan yang masih muat setelah putaran terdahulu yang dapat diterima (USULAN).

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Nilai taruhan dalam model uji | Pembayaran bruto untuk pemenang, termasuk pengembalian taruhan | Seluruh taruhan yang diterima. Selisih bersih masih OQ-003 |

## Balancing assumption

Bandingkan pembayaran bruto rata-rata per satuan taruhan, yaitu `PELUANG_MENANG` sebagai proporsi dikali `PENGALI_BAYAR`, dengan taruhan pokok. Jika lebih kecil, uang keluar bersih. Jika sama, hasilnya netral secara rata-rata. Jika lebih besar, sistem menciptakan uang bersih (RSK-006). Peluang menang saja tidak menentukan hasilnya. Uji juga kerugian beruntun dan pengaruh saldo terhadap daya beli bahan. Dampak tidak langsung pada progres melalui saldo masih perlu dinilai sebelum memilih model.

Perhitungan kecukupan uang awal dan keseimbangan MVP di Bab 02 tidak memasukkan taruhan maupun pembayaran gambling (OQ-006).

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `PELUANG_MENANG` | Peluang per putaran | 35% hanya acuan Playbook Phase 2 §F, menunggu OQ-003 |
| `PENGALI_BAYAR` | Kelipatan taruhan bruto saat menang | Tujuan ekonomi OQ-003 dan simulasi distribusi pembayaran |
| `BATAS_TARUHAN` | Satuan mata uang terkecil per putaran | Risiko kehilangan daya beli |
| `BATAS_TARUHAN_HARIAN` | Satuan mata uang terkecil yang dipertaruhkan per pemain per hari | Paparan kumulatif lintas sesi, termasuk kemenangan yang dipertaruhkan kembali |

## OPEN QUESTION

OQ-003 tetap terbuka dan memblokir desain rinci serta implementasi. PO belum memilih sink, hiburan netral atau faucet terkendali. Angka final mengikuti metode dan simulasi Phase 7 serta Catatan Klarifikasi OQ-003/OQ-006. Draf ini tidak menetapkan jenis permainan final.
