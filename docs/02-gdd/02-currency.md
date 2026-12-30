# Bab 02 · Currency

[OS-GDD-001](OS-GDD-001_Game-Design-Document.md)

## Tujuan

Pemain menggunakan saldo global untuk membeli hasil kerja pemain lain. Bab ini membedakan pembayaran antarpemain dari penciptaan dan pengeluaran uang dari ekonomi.

## Aturan inti

GAME-041 Semua saldo, harga, biaya dan pembayaran dinyatakan dalam bilangan bulat pada satuan mata uang terkecil (Playbook Phase 2 §J).

GAME-042 Dalam jual beli yang selesai, pembeli membayar harga yang disepakati dan penjual menerima harga itu setelah memperhitungkan biaya yang berlaku pada masing-masing pihak.

GAME-043 Memasang penawaran tidak menghasilkan pendapatan bagi penjual (OS-LOOP-001 §Reward Loop).

GAME-055 Quest pemula menjadi sumber uang pertama bagi pemain baru (OQ-037).

GAME-056 Command `work` yang berhasil menambah uang baru ke saldo pelaksana sebesar `UPAH_PER_ENERGI` dikali energi yang terpakai (OQ-037. Rumus: USULAN).

GAME-057 `UPAH_PER_ENERGI` naik pada setiap tingkat keahlian profesi aktif pelaksana menurut GAME-448 (PO 2026-12-24).

GAME-062 Semua profesi pada tingkat keahlian yang sama menerima `UPAH_PER_ENERGI` yang sama. Upah tiap tingkat lebih rendah daripada pendapatan bersih dari produksi pada tingkat itu dengan energi yang sama, menurut simulasi Phase 7 (PO 2026-12-24, RSK-002). Untuk Legendary, pembandingnya adalah pekerjaan lanjutan tingkat 3, karena Mahakarya tidak dapat dijual (PO 2026-12-25, GAME-977).

GAME-059 Uang keluar dari ekonomi melalui potongan pasar termasuk permintaan pemain saat berlaku, potongan lelang dan jual beli langsung, biaya perbaikan mandiri, biaya pindah profesi, biaya peningkatan rumah, pembelian kosmetik dan pembelian barang umum dari sistem. Pembebasan GAME-063 tidak mengubah potongan lelang, biaya langsung, harga Toko atau hadiah permintaan Onee-sama. Penjual menanggung `BIAYA_TRANSFER` pada jual beli langsung (USULAN, CR-005, OQ-079, CR-008).

GAME-060 Pemain dapat membeli kosmetik untuk menghias profil dengan uang permainan di Toko, dan seluruh pembayarannya keluar dari ekonomi (PO 2026-12-22 23:06. Tempat pembelian: PO 2026-12-24, OQ-021).

GAME-061 Kosmetik, poin koleksi, pajangan dan perabot hanya mengubah tampilan. Semuanya tidak memengaruhi hasil kerja, EXP, energi, jeda, harga, tingkat rumah atau pencocokan lawan (USULAN, CR-005).

GAME-063 Saat pekan GAME-381 dimulai, sistem membandingkan uang pemain sedunia dengan `AMBANG_BIAYA` persen dari `ACUAN_UANG` yang positif dan tetap selama versi ekonomi berlaku. Jika uang lebih rendah, potongan GAME-524 dan GAME-550 nol untuk seluruh pekan itu. Tepat di ambang atau lebih, potong `BIAYA_PASAR` sekali per transaksi selesai. Bandingkan tanpa pembulatan dan hitung ulang setiap pekan, termasuk bila uang turun (USULAN, CR-005).

GAME-064 Hitung semua saldo pemain pada awal pekan menurut GAME-381 sebelum memproses aksi periode baru, termasuk saldo beku, cadangan rumah dan uang yang disisihkan untuk permintaan atau lelang, masing-masing sekali. Abaikan hadiah yang belum terbit. Gunakan keadaan awal saat ekonomi dibuka di tengah pekan. Tampilkan tarif pekan dan ketentuan pergantian sebelum persetujuan. Penyelesaian menentukan pekan potongan, termasuk untuk penawaran dan permintaan lama. Pengulangan transaksi yang selesai mempertahankan potongan asal (USULAN, CR-005).

## Aturan tepi

GAME-044 Jika saldo tersedia tepat sebesar seluruh kewajiban pembeli, pembayaran dapat menghabiskan saldo hingga nol.

GAME-045 Saldo nol tidak dapat membiayai pembayaran positif.

GAME-046 Jika `SALDO_MAKSIMUM` berlaku, penerimaan tepat hingga batas diperbolehkan dan penerimaan yang melampauinya ditolak seluruhnya.

## Kondisi kegagalan

GAME-047 Sistem menolak jumlah pembayaran negatif atau pecahan tanpa membulatkan masukan pemain.

GAME-048 Jika saldo tersedia tidak mencukupi, kedua pihak mempertahankan uang dan barang semula.

## Interaksi dengan sistem lain

GAME-049 Bab 14 dan 15 menyelesaikan pembayaran bersama penyerahan barang. Jika penerima tidak dapat menampung barang menurut Bab 03, pembayaran tidak terjadi.

GAME-050 Habisnya bahan atau rusaknya perlengkapan di Bab 04–05 tidak dengan sendirinya mengurangi saldo.

## Anti-exploit

GAME-051 Klik ganda pada pembayaran yang sama hanya menghasilkan satu debit dan satu pelunasan.

GAME-052 Jika pembelian serentak memakai saldo yang sama, total pembayaran yang berhasil tidak melampaui saldo tersedia.

GAME-053 Peredaran uang kembali ke akun asal melalui akun lain tidak menghasilkan tambahan uang atau hak hadiah baru (OQ-030).

GAME-054 Pengulangan klaim imbalan uang yang sama, termasuk lintas server dalam periode yang sama, tidak menambah saldo lagi.

GAME-058 Hadiah uang quest pemula cair per langkah yang selesai, bukan sekaligus saat profil dibuat (USULAN).

## Source dan sink

| Sumber daya | Source | Sink |
|---|---|---|
| Mata uang | Hadiah quest dan upah `work` (OQ-037), hadiah tujuh hari GAME-701, dan hadiah permintaan Onee-sama GAME-555. Imbalan materi OQ-026 perlu dibedakan menurut asalnya | Biaya pada GAME-059, kosmetik GAME-060 dan barang umum dari sistem GAME-537 |
| Pembayaran antarpemain | Penerimaan penjual berasal dari pembeli | Bagian yang berpindah ke penjual tetap beredar |

## Balancing assumption

Bandingkan perubahan total saldo sebelum dan sesudah perdagangan dengan biaya yang keluar. Uji daya beli saat pasar kosong serta akumulasi uang pemain intensif secara terpisah (RSK-002, RSK-018).

Uang baru dari `work` per pemain per minggu paling banyak `JATAH_MINGGUAN` dikali `UPAH_PER_ENERGI` pada tingkat keahliannya. Hitung juga saat sebagian besar pemain sudah Legendary, karena uang baru per pemain ikut naik. Uji agar batas itu, ditambah hadiah quest, dapat diserap sink. Uji juga agar upah lebih rendah daripada pendapatan menjual hasil produksi dengan energi yang sama, supaya berdagang tetap menarik.

## Parameter terbuka

| Parameter | Satuan | Dasar penurunan |
|---|---|---|
| `UPAH_PER_ENERGI` | Satuan mata uang terkecil per poin energi per tingkat keahlian | Di bawah pendapatan bersih produksi per energi pada tingkat yang sama, simulasi Phase 7 |
| `HADIAH_QUEST` | Satuan mata uang terkecil per quest | Biaya pembelian pertama pemain baru dan risiko akun ganda, Bab 18 dan Phase 7 |
| `HARGA_KOSMETIK` | Satuan mata uang terkecil per kosmetik | Tabungan pemain setelah biaya kerja, simulasi Phase 7 |
| `SALDO_MAKSIMUM` (jika disetujui) | Satuan mata uang terkecil per pemain | Simulasi akumulasi saldo dan transaksi terbesar di Phase 7 |
| `ACUAN_UANG` | Satuan uang global | Acuan tetap positif per versi ekonomi, uji peluncuran dan pertumbuhan populasi di Phase 7 |
| `AMBANG_BIAYA` | Persen acuan | Uji batas pembebasan dan perubahan uang per pekan |

## OPEN QUESTION

OPEN QUESTION: Nilai parameter bersyarat belum ditetapkan. OQ-037 sudah diputuskan pada tingkat sumber, besarannya di Phase 7. OQ-012 belum menentukan bentuk bonus server.

```text
DIPUTUSKAN PO 2026-12-23: OQ-040 Apakah saldo pemain perlu dibatasi?
Context : Batas saldo dapat menggagalkan penjualan yang sudah ditawarkan.
Blocking: Selesai.
Putusan : Uji ekonomi tanpa plafon permainan terlebih dahulu dan ukur konsentrasi uang di Phase 7.
Impact  : Plafon terlalu rendah menghambat pemasok aktif.
```
