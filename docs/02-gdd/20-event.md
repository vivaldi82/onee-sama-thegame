# Bab 20 · Event

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Pemain mengejar gelar dan tampilan musiman melalui pekerjaan yang sudah terbuka. Event tetap memberi tujuan setelah level maksimal.

## Aturan inti

GAME-761 Setiap musim membawa tampilan dan gelar baru. Event dapat memakai efek yang sudah ada tanpa mensyaratkan efek baru pada pergantian musim (OQ-053).

GAME-762 Penyelesaian event memberi EXP dan menjadi salah satu sumber barang langka bermutu tinggi (OQ-025, OQ-053, GAME-144, CR-002).

GAME-763 Pemain menyelesaikan event dengan menuntaskan `TARGET_EVENT` pekerjaan graf selama `DURASI_EVENT` sejak pembukaan. Pekerjaan dasar pada kedua cabang profesi aktif ikut dihitung (USULAN, OQ-050).

GAME-764 Saat target tercapai, pemain memperoleh tampilan dan gelar musim itu, `EXP_SUMBER` pada jalur pemain serta `HASIL_LANGKA` unit bahan langka tambahan untuk Mahakarya (USULAN, GAME-444, GAME-978, CR-002).

GAME-773 Bahan langka dari quest, event dan boss merupakan kategori tambahan, terpisah dari bahan mentah dan olahan graf. Setiap unit mencatat sumber hadiah tanpa pembuat pemain, tidak memiliki mutu atau nomor seri, terikat pada penerima dan habis saat dipakai (USULAN, GAME-141, OQ-043).

GAME-774 Penyelesaian event juga dapat memberi satu barang langka berefek khas musim itu menurut `PELUANG_LANGKA` (USULAN, GAME-147, OQ-043). Barang itu soulbound (GAME-151).

## Aturan tepi

GAME-765 Pekerjaan diterima sejak saat pembukaan hingga sebelum saat penutupan. Tepat saat penutupan, pekerjaan tidak lagi menambah hitungan. Sisa hitungan tidak berpindah ke musim baru (USULAN, OQ-047).

GAME-766 Hak yang sudah diperoleh tetap berlaku setelah penutupan. Pada level maksimal, pemain tetap menerima koleksi dan barang tanpa uang pengganti EXP (USULAN, GAME-450).

## Kondisi kegagalan

GAME-767 Pekerjaan gagal atau dibatalkan tidak menambah hitungan. Pemain yang belum memenuhi target saat penutupan tidak mendapat bagian hadiah (USULAN).

GAME-768 Bila hadiah tidak muat, hak atas seluruh paket tetap menunggu sampai tersedia ruang. Pemain tidak perlu mengulang pekerjaan dan tidak dapat mengambil sebagian paket (USULAN, OQ-041).

## Interaksi dengan sistem lain

GAME-769 Pekerjaan yang sama dapat memenuhi target harian dan musiman dengan biaya kerja biasa. Event tidak memberi upah tambahan, tidak meluluskan ujian dan tidak mengulang EXP achievement (USULAN, GAME-684, GAME-725).

GAME-770 Gelar mengikuti GAME-723 dan GAME-728. Pemain dapat melewatkan musim dan tetap mengikuti ujian serta memperoleh bahan langka lewat quest (USULAN, OQ-026, GAME-693, CR-002).

## Anti-exploit

GAME-771 Satu pekerjaan menambah hitungan sekali meski jumlah hasil meningkat. Pergantian profesi atau server mempertahankan hitungan dan hak yang sudah digunakan (USULAN, GAME-415).

GAME-772 Penyelesaian serentak di batas target atau pengulangan penerimaan paket tertunda memberi paling banyak satu paket per pemain untuk event yang sama (USULAN).

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Tampilan dan gelar | Pencapaian target musim | Hak koleksi tetap ada setelah musim berakhir |
| EXP pemain | Penyelesaian event | Progres Bab 12 tanpa konversi ke uang |
| Bahan langka | Paket event | Habis saat membuat Mahakarya menurut GAME-970 (USULAN, CR-002) |

## Balancing assumption

Uji pencapaian target lewat sesi Bersambung tanpa boss, temuan atau kompetisi. Bandingkan pasokan barang langka saat event dan di luar musim. Pisahkan EXP event dari EXP pekerjaan dan quest pada aksi yang sama.

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `TARGET_EVENT` | Pekerjaan per pemain per event | Sesi biasa dan sisa energi setelah quest |
| `DURASI_EVENT` | Hari per event | Kesempatan bermain lintas hari kerja dan akhir pekan |
| `EXP_SUMBER` | Poin EXP pemain per event | Bab 12, porsi relatif terhadap quest |
| `HASIL_LANGKA` | Unit per pemberian menurut sumber | Kebutuhan Bab 25 dan pasokan lintas sumber |
| `PELUANG_LANGKA` | Persen per pemberian dan sumber | Bab 04, laju barang langka berefek dari semua sumber |

## OPEN QUESTION

OQ-050 mencakup sasaran musiman GAME-763–764. OQ-043 membedakan bahan yang habis dari barang langka yang aus. Kosmetik dibeli di Toko (GAME-060), dan cakupan rilisnya diputuskan di Phase 4 (OQ-021). Besaran menunggu Phase 7.
