# TASK-071: Celah uang dan harga acuan

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: xhigh (Playbook Phase 7 §I, deteksi sumber tersembunyi)
- Skill: karpathy-guidelines, antislop, antislop-copywriting untuk laporan
- Status: Done (ditinjau Claude 2027-01-01)

## Fase dan batas
Fase aktif: Phase 7 dalam jendela desain bersama. "Phase 7: Menulis angka ekonomi di kode atau konfigurasi, menjanjikan besaran reward" dilarang sebelum selesai.

## Tujuan
Mencari jalur yang menghasilkan uang atau barang tanpa kerja sepadan, lalu memilih cara menghitung harga acuan yang tidak mudah digeser satu pembelian mahal. Claude menulis daftar awalnya, sehingga peninjauannya dilakukan model lain (RULEBOOK §8).

## Dokumen input (baca, jangan diringkas ulang)
- `docs/06-economy/OS-ECO-001_Economy-Design-Document.md`
- `docs/06-economy/OS-ECO-002_Faucet-Sink-Model.md` §5
- `docs/02-gdd/02-currency.md`, `14-marketplace.md`, `18-quest.md` dan `22-anti-exploit.md`
- `docs/02-gdd/09-recipe.md` GAME-344 sampai GAME-349, `06-job.md` GAME-232 sampai GAME-238, `12-progression.md` GAME-468 sampai GAME-471
- `drafts/simulasi-ekonomi/untung-minimal/simulasi.mjs`
- `docs/15-change-requests/CR-021-titipan-harian-dan-upah-menyesuaikan.md`
- `drafts/simulasi-ekonomi/toko-onee-sama/HASIL.md` (hasil TASK-077), beserta `beku.json`, `model.mjs` dan `periksa.mjs` di folder yang sama

Catatan pelaksanaan: folder ini salinan tanpa metadata Git. Jangan menjalankan Git dan jangan mengubah HANDOFF meski perintah umum memintanya. Tulis teks entri HANDOFF di Hasil. Claude yang membuat cabang hasil. Syarat di brief ini beku, jadi jangan mengubahnya setelah melihat hasil. Sediakan skrip pemeriksa yang gagal bila hasil pengulangan berbeda. Docker sedang mati dan tidak diperlukan kecuali brief ini memintanya. Jangan memasang dependensi.

## Batasan
- Hanya sistem rilis pertama. Jual beli langsung, lelang dan gambling tidak termasuk.
- Bagian 1, telaah: periksa ECO-101 sampai ECO-108 dan cari jalur lain, terutama gabungan dua sistem. Untuk tiap jalur tulis langkahnya, hasil per akun per minggu, penahan yang ada, dan perubahan terkecil yang menutupnya. Nyatakan juga jalur yang diperiksa dan terbukti aman.
- Anggap draf kedua CR-021 berlaku dengan angka pada `toko-onee-sama/beku.json`. CR itu disetujui PO pada 2027-01-01 14:26. Upah selalu penuh dan potongan tetap 5%, sehingga ECO-105 dan ECO-106 diduga gugur. Pastikan dugaan itu.
- Telaah jalur berikut dengan cara yang sama seperti ECO-101 sampai ECO-108:
  1. Barang diserahkan dua kali, atau kembali kepada pembuatnya setelah berpindah akun.
  2. Penawaran satu profesi atau tahap ditahan atau diborong agar GAME-707 atau GAME-708 membuka pilihan yang lebih murah.
  3. Pindah profesi, pergantian hari atau dua permintaan bersamaan dipakai untuk mendapat lebih dari satu titipan atau bekal per hari.
  4. Paket bernilai kecil atau harga yang dipecah dipakai untuk mengurangi potongan 5% yang dibulatkan ke atas.
  5. Koleksi, hiasan atau EXP dari bekal dipindahkan, dijual atau dikembalikan menjadi uang, termasuk lewat transaksi yang dibatalkan.
- Selisih saldo akun utama dan jalur akun tambahan yang memasok akun utama dikerjakan di TASK-078. Di sini cukup nilai celah yang tidak meninggalkan pola jual beli.
- PO menolak upah yang turun dan potongan yang naik (10:35). Jangan mengusulkan keduanya sebagai penutup celah. Untuk setiap usulan tulis juga akibatnya bagi pemain biasa.
- Bagian 2, uji kecil: bandingkan rata-rata 20 penjualan, nilai tengah 20 penjualan, dan nilai tengah dengan sedikitnya 3 penjual dan 3 pembeli. Uji satu, tiga dan sebelas pembelian seharga 10 kali lipat. Laporkan perubahan harga acuan dan biaya bagi pelakunya. Uji juga barang yang jarang terjual, dengan 3 dan 8 penjualan dalam riwayat.
- Jangan menjalankan ulang simulasi pasar penuh.
- Ini telaah perlindungan untuk permainan milik PO sendiri. Jangan mengubah GDD, SRS, OS-ECO atau register.
- Berhenti dan catat keadaan bila kuota Codex mendekati 95%.

## Output yang diharapkan
- `drafts/simulasi-ekonomi/celah-uang/HASIL.md`, paling banyak dua halaman: tabel jalur, perbandingan cara menghitung harga acuan dan satu saran untuk OQ-120.
- `drafts/simulasi-ekonomi/celah-uang/uji.mjs`: uji bagian 2.

## Kriteria selesai
- [x] ECO-101 sampai ECO-108 masing-masing dinyatakan tertutup, terbuka atau keliru, dengan alasan
- [x] Kelima jalur CR-021 dinilai dengan cara yang sama
- [x] Setiap jalur baru merujuk ID aturan GDD
- [x] Uji harga acuan memberi hasil sama saat diulang
- [x] Teks entri HANDOFF ditulis di Hasil brief ini. HANDOFF diperbarui Claude

---

## Hasil (diisi pelaksana)

Codex menelaah delapan jalur ECO, lima jalur CR-021 dan dua risiko pada permintaan Owner. Potongan tetap menggugurkan ECO-105 dan ECO-106. Menahan stok dapat membuka titipan yang lebih murah. Pemeriksaan stok dua kali hanya menahan penarikan sesaat. Pasokan yang sengaja ditahan sepanjang hari tetap sulit dibedakan dari kelangkaan nyata.

**OQ-120 tetap terbuka.** Saran Codex ialah median harga satuan dari 20 transaksi terakhir. Satu pembelian 200 RC dalam riwayat seragam 20 RC mengubah rata-rata menjadi 29 RC dan kedua median tetap 20 RC. Sebelas pembelian mahal menaikkan kedua median ke 200 RC. Syarat tiga penjual dan tiga pembeli dapat memicu lonjakan ke harga pengganti ketika satu pihak keluar dari sampel. Perubahan GAME-554 dan FR-085 memerlukan CR dan keputusan PO.

### Bukti dan berkas

- Selain brief ini, Codex membuat [laporan](../../../drafts/simulasi-ekonomi/celah-uang/HASIL.md) dan [uji sekaligus pemeriksa](../../../drafts/simulasi-ekonomi/celah-uang/uji.mjs). Claude menulis brief dan daftar awal jalur. TASK-080 sudah berstatus Done dan ditinjau Claude pada salinan kerjanya.
- Dari `drafts/simulasi-ekonomi/celah-uang/`, `node --check uji.mjs` lulus. Dua proses `node uji.mjs` (Node 24.18.0) memberi keluaran identik untuk 5 kasus riwayat penuh, 6 riwayat pendek, 9 dengan sedikit pihak dan 1 paket. Pemeriksa juga menguji batas sampel, variasi harga dan pembulatan. Perubahan 1 RC pada salinan hasil di memori membuat pemeriksa gagal dengan kode 1.
- Pemeriksaan aritmetika terpisah mencocokkan upah, modal, EXP, perawatan, hasil cerita dan 39.601 pasangan harga bulat 2 sampai 200 RC. Tidak satu pun pemecahan mengurangi potongan. Tidak ada simulasi pasar penuh atau uji implementasi.

### Asumsi dan risiko

- Uji sintetis memakai contoh harga dasar Miner 20 RC dan Toko 40 RC dari model TASK-077. Untuk barang lain, 20 RC hanya contoh `HARGA_ACUAN`. Saat keragaman kurang, varian ketiga memakai pengganti yang sama seperti saat sampel kurang. GAME-554 saat ini hanya mensyaratkan jumlah penjualan. Biaya bersama kedua pihak sebesar potongan, yaitu 10, 30 atau 110 RC untuk 1, 3 atau 11 pembelian mahal. Dibanding pembelian biasa, selisih potongannya 9, 27 atau 99 RC.
- Status terbuka pada ECO-101 menyatakan setiap akun masih bisa bekerja. Tanpa transfer, pembatasan tambahan akan mengenai pemain biasa tanpa membuktikan penyalahgunaan. ECO-102 memberi 80 RC sebelum kerja menurut GAME-692. Usulan memindahkan pembayaran pertama memerlukan CR. OQ-030 dan penilaian transfer tetap terpisah.
- Hadiah Owner 100 RC, selisih titipan 30 RC dan harga jual ulang 44 RC adalah contoh perhitungan. Penerimaan hadiah mengandaikan permintaan yang sah, kuota tersisa dan seluruh syarat terpenuhi. Model TASK-077 membagikan anggaran kepada sampel pekerja, sehingga tidak menguji harga minimum, keausan alat atau tumpang tindih permintaan.
- Belum ada keputusan baru atau perubahan register. Untuk tinjauan Claude, GAME-155 belum tegas soal penjualan ulang pembelian Toko, GAME-715 tidak menyebut ikatan hiasan sejelas GAME-714, dan GAME-553–557 belum membedakan sisa umur alat atau menetapkan penggunaan satu pekerjaan lintas permintaan. Laporan menilai penjualan hiasan tertutup berdasarkan daftar barang yang dapat diperdagangkan. OQ-167 dan OQ-168 tetap terbuka. Angka titipan dan koleksi mengandaikan masih ada tingkat yang tersedia.

### Teks entri HANDOFF untuk Claude

```md
### 2027-01-01 16:13 — Codex — TASK-071, celah uang dan harga acuan
- Instruksi: brief TASK-071 dari Claude
- Dikerjakan oleh Codex: menelaah 15 jalur dan menguji tiga cara menghitung acuan. ECO-105 dan ECO-106 gugur. Satu pembelian 10 kali harga biasa menaikkan rata-rata 20 menjadi 29 RC, kedua median tetap 20 RC. Sebelas pembelian menaikkan keduanya ke 200 RC. Hasil ulang identik.
- Berkas berubah: [laporan](../../drafts/simulasi-ekonomi/celah-uang/HASIL.md), [uji](../../drafts/simulasi-ekonomi/celah-uang/uji.mjs), [TASK-071](tasks/TASK-071-celah-uang-dan-harga-acuan.md).
- Keputusan / OQ baru: tidak ada. OQ-120 tetap terbuka. Saran median 20 memerlukan CR.
- Berikutnya: Claude meninjau TASK-071, terutama penggantian titipan saat stok langka, umur alat dan pekerjaan yang sama pada dua permintaan Owner.
```

## Tinjauan Claude (2027-01-01)

Diterima. `uji.mjs` dijalankan dua kali dengan keluaran identik. Aturan utama yang dirujuk tabel dicocokkan dengan GDD. Perhitungan potongan diulang dengan skrip terpisah untuk semua pasangan harga 2 sampai 399 RC: memecah harga tidak pernah menghemat, dan menggabungkan dua transaksi menghemat paling banyak 1 RC.

**Tidak ada celah yang membuat uang tanpa batas.** Jalur yang terbuka dibagi menurut tindakannya:

| Jalur | Saran Claude |
|---|---|
| Alat hampir habis dipakai untuk permintaan Onee-sama | Tutup. Tolak alat yang sudah terpakai, sama seperti titipan (GAME-707). Masuk CR |
| Satu pekerjaan dihitung pada dua permintaan Onee-sama | Tutup. Satu pekerjaan hanya dihitung untuk satu permintaan. GAME-466 dan GAME-553 belum tegas. Masuk CR |
| ECO-104, satu pembelian mahal menaikkan batas hadiah | Tutup dengan median 20 penjualan terakhir. Masuk CR bersama OQ-120 |
| Ikatan hiasan profil | Tambahkan kalimat "terikat pada akun" di GAME-715. Ini penegasan |
| Menahan stok agar titipan lebih murah | Biarkan. Hematnya sekitar 30 RC per hari tanpa uang baru. Pemeriksaan pada awal hari akan menahan pemain jujur yang kehabisan stok |
| ECO-107, menjual ulang barang Toko | Biarkan. Tidak ada uang baru, dan stok Toko membatasi harga pasar saat barang langka. Kejelasan GAME-155 cukup ditulis |
| ECO-101 dan ECO-102, upah dan modal awal akun tambahan | Ditangani deteksi TASK-080. Jangan menunda 80 RC pertama, karena pemain baru yang jujur ikut terkena |

Catatan untuk median:
- Batas ini ialah hadiah **terendah**, dihitung sekali saat permintaan dipasang. Owner tetap menentukan hadiahnya, dan anggaran mingguan membatasi jumlah totalnya. Lonjakan tidak otomatis menambah uang.
- Median mulai bergeser pada penjualan mahal ke-10, bukan ke-11 (20 menjadi 110 RC). Bila kedua akun milik orang yang sama, biayanya hanya potongan, yaitu 100 RC untuk 10 pembelian. Karena itu Owner perlu melihat jumlah penjual dan pembeli berbeda di samping angka acuan, seperti saran Codex.
- OS-ECO-002 baris ECO-104 masih menyebut syarat tiga penjual dan tiga pembeli. Uji menunjukkan syarat itu dapat membuat acuan melompat dari 20 ke 40 RC setelah satu penjualan biasa, jadi baris itu perlu diperbarui.
- OQ-120 juga menyangkut GAME-580. Jual beli langsung tidak masuk rilis pertama, sehingga pengaruh median terhadap penolakan usulan belum diuji di sini.

Telaah ini membaca aturan dan menghitung contoh. Kode permainannya belum ada, sehingga penahan seperti "sekali per akun" baru terbukti saat diuji di Phase 13 ke atas.
