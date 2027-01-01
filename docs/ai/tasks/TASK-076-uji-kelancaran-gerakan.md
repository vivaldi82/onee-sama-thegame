# TASK-076: Uji kelancaran gerakan di kedua sketsa

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop
- Status: Done (menunggu tinjauan Claude)

## Fase dan batas
Fase aktif: Phase 6 sampai 9. Pekerjaan ini eksplorasi Phase 10 pada sketsa. Batas yang berlaku: "Eksplorasi dan catatan boleh; keputusan dan implementasi tidak."

## Tujuan
Ukur apakah gerakan pada sketsa situs pemain dan aplikasi Owner lancar di laptop PO dan pada ponsel, serta apakah mode gerak minimal benar-benar mematikannya. Claude baru memeriksa gambar dan galat di mesin cloud, belum mengukur kelancaran.

## Dokumen input (baca, jangan diringkas ulang)
- `docs/09-ux/OS-UX-004_Web-UX-and-Wireframes.md` §3 bagian Gerakan
- `docs/09-ux/OS-UX-005_Owner-Dashboard.md` §5.1
- `drafts/situs-pemain/situs-pemain.html`
- `drafts/dashboard-owner/ringkasan.dc.html`. Berkas ini memerlukan penampil artifact, jadi buka lewat https://claude.ai/artifact/SncLAKVSLmVb6cxRMfBoxa bila peramban sudah masuk. Bila tidak bisa dibuka, tulis belum diuji.

Catatan pelaksanaan (Claude, 2027-01-01), berlaku di atas batasan di bawah:
- Folder ini salinan tanpa metadata Git dan menggantikan worktree terpisah. Jangan menjalankan Git. Jangan mengubah HANDOFF. Tulis teks entri HANDOFF di Hasil. Claude yang membuat cabang hasil.
- Effort dinaikkan ke high mengikuti batas minimum yang ditetapkan PO untuk Codex.
- Chrome dan Edge sudah terpasang. Kendalikan lewat Chrome DevTools Protocol dengan WebSocket bawaan Node.js, tanpa dependensi baru. Selalu pakai `--user-data-dir` sementara yang baru. Jangan memakai profil, login atau tab milik PO, dan jangan membuka tautan claude.ai. Halaman dilayani dari 127.0.0.1 atau berkas lokal.
- Ukur kelancaran pada jendela yang benar-benar tampil dengan GPU menyala, karena mode tanpa jendela dapat memberi angka yang berbeda. Jendela di belakang dapat diperlambat peramban, jadi periksa keadaannya dan catat. PO mungkin sedang memakai laptop: buat sesi jendela sesingkat mungkin dan tutup setelah selesai.
- `ringkasan.dc.html` memerlukan `support.js` yang tidak ada di repositori. Anda boleh menulis penampil kecil sendiri di `drafts/uji-gerakan/` untuk `x-dc`, `sc-if`, `sc-for` dan `{{ }}` bila wajar. Tandai seluruh hasilnya sebagai diuji dengan penampil tiruan, karena waktu JavaScript-nya bukan milik aplikasi asli. Bila tidak wajar, tulis belum diuji.
- Ulangi setiap pengukuran sedikitnya tiga kali dan laporkan sebarannya. Catat kecepatan segar layar, karena menentukan waktu antarbingkai normal.
- Ponsel asli tidak tersedia. Tulis belum diuji.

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
- [x] Setiap gerakan pada tabel OS-UX-004 dan OS-UX-005 mempunyai hasil uji atau alasan belum diuji
- [x] Laptop pada kecepatan asli dan tiruan ponsel 390 px diuji terpisah
- [x] Lima hal pada bagian Yang diuji mempunyai bukti
- [x] Temuan diurutkan menurut dampaknya pada pemain, beserta usul perbaikan
- [x] HANDOFF diperbarui

---

## Hasil (diisi pelaksana)

### Ringkasan

Di laptop, semua interaksi setelah pembukaan selesai tanpa selang bingkai di atas 50 ms. Saat pembukaan pertama ada dua selang demikian di situs dan satu di penampil tiruan Owner. Pada 390 px dengan CPU 4× lebih lambat, situs tersendat terutama pada putaran pertama. Respons terlama saat mengambil hadiah mencapai 107,8 ms. Tiga tekanan beli hanya menghasilkan satu pembelian pada setiap percobaan. **Mode gerak minimal masih menyisakan gerakan langsung di kedua sketsa.**

Ponsel asli dan aplikasi Owner asli **belum diuji**. Semua hasil Owner di bawah memakai penampil tiruan lokal. Waktu JavaScript, tata letak dan fokus dapat berbeda di penampil asli.

### Temuan dan usul menurut dampak

1. **Gerak minimal belum mematikan semua efek.** Dalam 168 sampel mode minimal, pengamat tidak menemukan animasi CSS atau Web Animations yang berjalan. Namun, cahaya kartu tetap terlihat dengan opasitas 1 dan pusat cahaya mengikuti kursor di kedua sketsa. Di situs, gambar tidak miring lagi tetapi cahayanya masih mengikuti kursor. Kabar bergerak 50 px saat diseret. Di Owner tiruan, garis pandu langsung berpindah ke hari yang ditunjuk. Pada mode minimal, hentikan pembaruan koordinat cahaya, sembunyikan garis bergerak sambil mempertahankan keterangan hari, dan deteksi jarak usap tanpa menggeser kabar. Rujukan ada di `pointermove` dan `onpointermove` situs serta `sinar()` Owner.
2. **Fokus pop up Owner perlu diperiksa di penampil asli.** Dalam 12/12 percobaan tiruan, fokus tetap pada kartu di belakang dialog lalu jatuh ke `BODY` sesudah Tutup. Ketika kartu ditekan lagi saat pop up menutup, rincian terakhir tetap terbuka tetapi fokus masih pada kartu. Uji ulang pengaruh `autofocus` di penampil asli. Arahkan fokus ke Tutup, batasi Tab di dalam dialog dan kembalikan fokus ke pemicu saat ditutup. Di situs, fokus kembali ke `k5` setelah menutup rincian biasa dan ke `gulir` setelah paket yang dibeli hilang.
3. **Jeda sesekali tertutup oleh p95.** Pada 390 px normal, pembukaan situs pertama mencapai 215,4 ms antarbingkai. Saat hadiah diambil ada satu selang 83,3 ms dan tugas panjang 65 ms. Dua pengulangan berikutnya bebas selang di atas 50 ms. Ukur ulang pada ponsel asli dan periksa biaya `lukis()` yang mengganti seluruh isi sebelum menala efek. Pembukaan Owner tiruan pada 390 px memuat tugas panjang di 6/6 percobaan kedua mode, 67–209 ms. Pisahkan biaya penampil dari sketsa dengan mengukur aplikasi asli dahulu.
4. **Luncuran menu bawah hilang pada perpindahan Beranda ke Pasar.** Di 390 px normal, isi muncul tetapi efek `::before` 340 ms tidak terdeteksi di 3/3 percobaan. Efek itu muncul di laptop. Dalam `luncur()`, indeks menu bawah berubah ketika daftar tab muncul di depannya. Beri menu bawah kunci tetap. Penanda akhir tetap benar.
5. **Judul sambutan dan durasi kelopak menyimpang dari OS-UX-004.** Saat memilih Belum masuk, keempat kata tampil bersamaan, `animationName=none` di semua putaran. `baru` sudah nol sesudah Beranda pertama digambar. Catat kunjungan pertama ke sambutan secara terpisah. Kelopak terlama tiap putaran normal berdurasi 1.060,7–1.097,0 ms, melewati batas 900 ms. Batasi durasi acak di `tabur()` sampai 900 ms.

### Bukti tindakan dan keadaan akhir

- **Situs, 12/12 putaran.** Hadiah menaikkan saldo contoh dari 2.480 menjadi 2.520 dan menambah 2 Kristal. Tiga tekanan di titik beli yang sama dengan jeda terprogram 55 ms menghasilkan satu klik beli yang diterima. Tombol terkunci selama simulasi server. Saldo akhir 2.184, paket 336 hilang, tersisa 10 penawaran dan Tas menampilkan Kristal potong ×12. Ini uji lokal, tanpa transaksi server. Dalam mode normal tombol menyusut, putaran berhenti setelah jawaban, digit bergulir dan 10 baris bergeser. Dalam mode minimal teks Memproses tetap terlihat selama jeda simulasi 650 ms.
- **Situs.** Milikku, Papan permintaan lalu Barang dijual dengan jeda 38 ms berakhir di `tab-jual`, dengan fokus dan panel yang sama. Saat kembali ke Barang dijual sambil menggulir, daftar bergerak 120 px di laptop dan 60,8–99,2 px pada 390 px di tengah pengujian. Terdeteksi 13 animasi saat itu dalam mode normal dan nol dalam mode minimal. Saklar DM berubah dari aktif ke nonaktif. Kilatan barang mutu 4 berlangsung 900 ms dalam mode normal. Garis sisa waktu kabar berhenti saat disorot lalu berjalan lagi di 6/6 putaran normal. Usap menghilangkan kabar di kedua mode.
- **Owner tiruan.** Pembukaan normal memunculkan empat kartu dan grafik berurutan serta menggambar garis. Efek pembukaan tidak teramati lagi saat rincian dibuka. Kartu dan Lihat naik 2 px. Skala tekan kartu 0,985 dan tombol 0,965. Buka rincian mencakup latar, pembesaran pop up, penanda batas dan dua batang. Tab Barang laku memuat lima batang. Profesi, Harga pasar lalu Uang dengan jeda 40 ms berakhir di Uang dengan isi yang sesuai. Setelah empat gerakan kursor, garis pandu berhenti di koordinat hari terakhir (785) dan keterangan terlihat.
- **Gerak minimal.** Semua kontrol pada jalur di atas mencapai keadaan akhir yang diuji tanpa menunggu animasi. Pemeriksaan memakai sampel selama aksi dan keadaan akhir. Waktu tepat munculnya piksel pertama dan semua tombol lain di luar jalur ini belum diuji.

### Cara membaca pengukuran

Windows melaporkan 1.920 × 1.080 pada 144 Hz (sekitar 6,94 ms per bingkai). Chrome 159.0.8154.113 berjendela dengan komposisi GPU Intel UHD aktif, Node.js 24.18.0 dan CDP melalui WebSocket bawaan. Profil sementara baru untuk setiap sesi, halaman di 127.0.0.1, font eksternal diblokir. Sketsa dan dokumen UX tidak diubah.

- Laptop menggunakan area 1.360 × 680 CSS px, rasio piksel 1,25 dan CPU asli. Tiruan memakai 390 × 650 CSS px, rasio 2 dan `Emulation.setCPUThrottlingRate(4)`. Situs sempit memakai sentuhan kecuali saat menguji kursor dan jeda kabar. Owner sempit memakai tata letak desktop yang dipersempit dan tetikus. Layar dan GPU tetap milik laptop.
- Ada 24 putaran, tiga untuk setiap kombinasi sketsa, ukuran dan mode. Semua 336 sampel yang dipakai berstatus terlihat. Dua sampel pembukaan situs laptop normal (putaran 2 dan 3) sempat tidak fokus. Seluruh sampel interaksi melaporkan fokus jendela. Sampel awal yang tersembunyi atau terganggu tidak dipakai dalam tabel gerakan.
- **p50, p95 dan Respons** dalam ms, berupa rentang minimum–maksimum dari tiga putaran. Persentil memakai peringkat terdekat atas per putaran. **>50** menghitung selang di atas 50 ms dan **TP** menghitung entri Long Tasks API yang beririsan dengan sampel. Urutan hitungan adalah putaran 1/2/3. Satu baris mengukur rangkaian efek yang berjalan bersama. Pada mode minimal dan judul tanpa animasi, angka menggambarkan interval selama pengamatan.
- **Respons** memperkirakan waktu dari cap waktu `click` pertama sampai tugas timer pertama setelah callback `requestAnimationFrame` berikutnya. Tekan tahan dan usap memakai `pointerdown`, sorotan dan grafik memakai `pointermove`, sambutan memakai `change` sintetis. Gulir dihitung sejak klik tab. Pembukaan tanpa pemicu diberi n/a. Hasil ini tidak mengukur latensi perangkat, waktu presentasi piksel, atau waktu sampai transaksi selesai. Selang dihitung dari cap waktu callback, sehingga bingkai sebelum callback pertama dapat terlewat.

### Tabel pengukuran per gerakan

#### Situs, 1360 px, gerak normal

| Gerakan | p50 | p95 | >50 | TP | Respons |
|---|---:|---:|---:|---:|---:|
| Pembukaan | 6,9–7,0 | 7,0–13,8 | 2/0/0 | 0/0/0 | n/a |
| Judul sambutan | 6,9–7,0 | 7,1 | 0/0/0 | 0/0/0 | 6,0–16,0 |
| Hadiah, saldo, kabar | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 7,4–16,1 |
| Jeda kabar | 6,9–7,0 | 7,0–7,1 | 0/0/0 | 0/0/0 | 4,5–6,0 |
| Usap kabar | 6,9 | 7,1 | 0/0/0 | 0/0/0 | 3,0–4,6 |
| Menu dan isi | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 5,4–12,0 |
| Tab dan isi | 6,9 | 7,1–7,2 | 0/0/0 | 0/0/0 | 6,2–10,9 |
| Tiga tab cepat | 6,9 | 7,0–7,2 | 0/0/0 | 0/0/0 | 4,6–6,7 |
| Sorot kartu | 6,9 | 7,1–7,2 | 0/0/0 | 0/0/0 | 6,0–6,9 |
| Rincian dan kilatan | 6,9 | 7,0 | 0/0/0 | 0/0/0 | 5,1–6,5 |
| Gambar mengikuti kursor | 6,9 | 7,1–7,2 | 0/0/0 | 0/0/0 | 1,4–6,3 |
| Tutup rincian | 6,9 | 7,1 | 0/0/0 | 0/0/0 | 2,7–5,4 |
| Buka rincian | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 4,0–7,8 |
| Beli, tunggu, saldo, baris | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 2,5–4,4 |
| Saklar DM | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 3,6–5,6 |
| Tab sambil menggulir | 7,0 | 13,8–13,9 | 0/0/0 | 0/0/0 | 5,9–6,2 |

#### Situs, 1360 px, gerak minimal

| Gerakan | p50 | p95 | >50 | TP | Respons |
|---|---:|---:|---:|---:|---:|
| Pembukaan | 6,9–7,0 | 7,1 | 0/0/0 | 0/0/0 | n/a |
| Judul sambutan | 6,9–7,0 | 7,1–7,2 | 0/0/0 | 0/0/0 | 5,9–8,2 |
| Hadiah, saldo, kabar | 6,9 | 7,0–7,2 | 0/0/0 | 0/0/0 | 6,5–7,0 |
| Jeda kabar | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 0,7–4,6 |
| Usap kabar | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 3,4–6,2 |
| Menu dan isi | 6,9–7,0 | 7,0–7,1 | 0/0/0 | 0/0/0 | 5,0–5,7 |
| Tab dan isi | 6,9 | 7,1 | 0/0/0 | 0/0/0 | 6,6–7,7 |
| Tiga tab cepat | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 3,7–6,4 |
| Sorot kartu | 6,9 | 7,1 | 0/0/0 | 0/0/0 | 6,0–6,7 |
| Rincian dan kilatan | 6,9–7,0 | 7,1–7,2 | 0/0/0 | 0/0/0 | 4,8–7,3 |
| Gambar mengikuti kursor | 6,9–7,0 | 7,1–7,2 | 0/0/0 | 0/0/0 | 6,4–7,7 |
| Tutup rincian | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 3,0–5,5 |
| Buka rincian | 6,9 | 7,1–7,2 | 0/0/0 | 0/0/0 | 3,2–7,7 |
| Beli, tunggu, saldo, baris | 6,9 | 7,1 | 0/0/0 | 0/0/0 | 1,3–4,3 |
| Saklar DM | 6,9 | 7,1–7,2 | 0/0/0 | 0/0/0 | 1,1–3,4 |
| Tab sambil menggulir | 6,9 | 7,1 | 0/0/0 | 0/0/0 | 5,6–7,5 |

#### Owner dengan penampil tiruan, 1360 px, gerak normal

| Gerakan | p50 | p95 | >50 | TP | Respons |
|---|---:|---:|---:|---:|---:|
| Pembukaan | 6,9–7,0 | 7,1 | 1/0/0 | 0/0/0 | n/a |
| Sorot Lihat | 6,9–7,0 | 7,1 | 0/0/0 | 0/0/0 | 6,4–6,9 |
| Sorot kartu | 6,9–7,0 | 7,0–7,1 | 0/0/0 | 0/0/0 | 6,1–6,5 |
| Tekan kartu | 6,9 | 7,1 | 0/0/0 | 0/0/0 | 2,7–7,6 |
| Buka rincian | 6,9–7,0 | 7,0–7,1 | 0/0/0 | 0/0/0 | 6,6–9,0 |
| Tekan Tutup | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 4,6–5,1 |
| Tutup rincian | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 5,9–7,6 |
| Garis pandu dan keterangan | 6,9–7,0 | 7,1 | 0/0/0 | 0/0/0 | 5,3–8,1 |
| Menu dan isi | 6,9 | 7,1 | 0/0/0 | 0/0/0 | 5,2–9,1 |
| Tab dan isi | 6,9–7,0 | 7,1 | 0/0/0 | 0/0/0 | 4,3–7,0 |
| Tiga tab cepat | 6,9 | 7,1 | 0/0/0 | 0/0/0 | 3,9–4,5 |
| Buka, tutup, buka cepat | 6,9–7,0 | 7,0–7,1 | 0/0/0 | 0/0/0 | 5,1–6,5 |

#### Owner dengan penampil tiruan, 1360 px, gerak minimal

| Gerakan | p50 | p95 | >50 | TP | Respons |
|---|---:|---:|---:|---:|---:|
| Pembukaan | 6,9 | 7,0–13,9 | 0/0/0 | 0/0/0 | n/a |
| Sorot Lihat | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 6,6–6,7 |
| Sorot kartu | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 5,7–6,6 |
| Tekan kartu | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 2,2–4,8 |
| Buka rincian | 6,9–7,0 | 7,0–7,1 | 0/0/0 | 0/0/0 | 3,4–6,5 |
| Tekan Tutup | 6,9–7,0 | 7,0–7,1 | 0/0/0 | 0/0/0 | 4,3–6,8 |
| Tutup rincian | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 1,7–6,1 |
| Garis pandu dan keterangan | 6,9 | 7,0–7,2 | 0/0/0 | 0/0/0 | 4,9–7,5 |
| Menu dan isi | 6,9–7,0 | 7,1 | 0/0/0 | 0/0/0 | 5,0–6,4 |
| Tab dan isi | 6,9–7,0 | 7,1 | 0/0/0 | 0/0/0 | 3,3–6,4 |
| Tiga tab cepat | 6,9 | 7,1 | 0/0/0 | 0/0/0 | 2,2–3,8 |
| Buka, tutup, buka cepat | 6,9 | 7,1–7,2 | 0/0/0 | 0/0/0 | 3,4–5,4 |

#### Situs, 390 px, gerak normal

| Gerakan | p50 | p95 | >50 | TP | Respons |
|---|---:|---:|---:|---:|---:|
| Pembukaan | 6,9 | 7,0–7,1 | 3/0/0 | 0/0/0 | n/a |
| Judul sambutan | 6,9 | 7,0–7,1 | 1/0/0 | 1/0/0 | 25,6–75,0 |
| Hadiah, saldo, kabar | 6,9 | 7,0 | 1/0/0 | 1/0/0 | 46,2–107,8 |
| Jeda kabar | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 8,6–13,7 |
| Usap kabar | 6,9 | 7,0 | 0/0/0 | 0/0/0 | 40,7–61,9 |
| Menu dan isi | 6,9 | 7,0–7,1 | 0/0/0 | 1/0/0 | 36,5–65,4 |
| Tab dan isi | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 38,0–59,0 |
| Tiga tab cepat | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 28,7–33,1 |
| Sorot kartu | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 8,9–11,3 |
| Rincian dan kilatan | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 28,3–46,0 |
| Gambar mengikuti kursor | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 8,2–9,9 |
| Tutup rincian | 6,9 | 7,0 | 0/0/0 | 0/0/0 | 20,8–21,9 |
| Buka rincian | 6,9 | 7,0 | 0/0/0 | 0/0/0 | 25,8–29,4 |
| Beli, tunggu, saldo, baris | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 16,4–18,4 |
| Saklar DM | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 14,9–16,9 |
| Tab sambil menggulir | 6,9–7,0 | 7,1 | 0/0/0 | 0/0/0 | 38,9–51,4 |

#### Situs, 390 px, gerak minimal

| Gerakan | p50 | p95 | >50 | TP | Respons |
|---|---:|---:|---:|---:|---:|
| Pembukaan | 6,9–7,0 | 7,0 | 0/0/0 | 0/0/0 | n/a |
| Judul sambutan | 6,9–7,0 | 7,0–7,1 | 0/0/0 | 0/0/0 | 31,3–41,4 |
| Hadiah, saldo, kabar | 6,9 | 7,1 | 0/0/0 | 0/0/0 | 37,1–41,6 |
| Jeda kabar | 6,9 | 7,0 | 0/0/0 | 0/0/0 | 3,0–5,1 |
| Usap kabar | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 63,3–68,7 |
| Menu dan isi | 6,9–7,0 | 7,0–13,9 | 0/0/0 | 0/0/0 | 35,2–36,5 |
| Tab dan isi | 6,9–7,0 | 7,0 | 0/0/0 | 0/0/0 | 40,1–41,5 |
| Tiga tab cepat | 6,9–7,0 | 7,0–13,8 | 0/0/0 | 0/0/0 | 23,2–24,9 |
| Sorot kartu | 6,9 | 7,0 | 0/0/0 | 0/0/0 | 5,8–10,6 |
| Rincian dan kilatan | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 28,5–29,0 |
| Gambar mengikuti kursor | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 6,8–9,1 |
| Tutup rincian | 6,9 | 7,0 | 0/0/0 | 0/0/0 | 21,5–21,9 |
| Buka rincian | 6,9 | 7,0 | 0/0/0 | 0/0/0 | 22,2–23,8 |
| Beli, tunggu, saldo, baris | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 14,6–15,9 |
| Saklar DM | 6,9 | 7,0 | 0/0/0 | 0/0/0 | 11,1–13,4 |
| Tab sambil menggulir | 6,9 | 7,1 | 0/0/0 | 0/0/0 | 35,0–40,7 |

#### Owner dengan penampil tiruan, 390 px, gerak normal

| Gerakan | p50 | p95 | >50 | TP | Respons |
|---|---:|---:|---:|---:|---:|
| Pembukaan | 6,9 | 7,0–7,1 | 0/1/1 | 1/1/1 | n/a |
| Sorot Lihat | 6,9–7,0 | 7,0–7,1 | 0/0/0 | 0/0/0 | 10,1–11,0 |
| Sorot kartu | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 9,7–15,4 |
| Tekan kartu | 6,9 | 7,0 | 0/0/0 | 0/0/0 | 6,9–9,3 |
| Buka rincian | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 18,0–43,9 |
| Tekan Tutup | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 5,7–10,3 |
| Tutup rincian | 6,9–7,0 | 7,0 | 0/0/0 | 0/0/0 | 10,5–11,1 |
| Garis pandu dan keterangan | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 5,3–14,1 |
| Menu dan isi | 6,9–7,0 | 7,0 | 0/0/0 | 0/0/0 | 27,2–58,5 |
| Tab dan isi | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 13,0–30,9 |
| Tiga tab cepat | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 13,3–28,7 |
| Buka, tutup, buka cepat | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 17,1–30,4 |

#### Owner dengan penampil tiruan, 390 px, gerak minimal

| Gerakan | p50 | p95 | >50 | TP | Respons |
|---|---:|---:|---:|---:|---:|
| Pembukaan | 6,9–7,0 | 7,1–14,0 | 1/1/1 | 1/1/1 | n/a |
| Sorot Lihat | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 9,6–11,6 |
| Sorot kartu | 6,9–7,0 | 7,0 | 0/0/0 | 0/0/0 | 7,8–12,8 |
| Tekan kartu | 6,9 | 7,0 | 0/0/0 | 0/0/0 | 2,7–8,6 |
| Buka rincian | 6,9–7,0 | 7,0–7,1 | 0/0/0 | 0/0/0 | 16,1–22,5 |
| Tekan Tutup | 6,9 | 7,0 | 0/0/0 | 0/0/0 | 5,2–5,7 |
| Tutup rincian | 6,9–7,0 | 7,0–7,1 | 0/0/0 | 0/0/0 | 6,8–8,5 |
| Garis pandu dan keterangan | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 6,8–12,0 |
| Menu dan isi | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 24,4–29,3 |
| Tab dan isi | 6,9 | 7,0–7,1 | 0/0/0 | 0/0/0 | 14,3–17,3 |
| Tiga tab cepat | 6,9–7,0 | 7,0–7,1 | 0/0/0 | 0/0/0 | 11,4–15,2 |
| Buka, tutup, buka cepat | 6,9 | 7,0 | 0/0/0 | 0/0/0 | 15,8–21,2 |

### Halaman diam selama 30 detik

| Sketsa | Lebar | Utas utama (%) | Chrome (% satu inti) | Terlihat dan tanpa input | Animasi aktif awal/akhir |
|---|---:|---:|---:|---:|---:|
| Situs | 1360 | 0,026 / 0,006 / 0,005 | 9,243 / 1,537 / 0,152 | 3/3 | 0/0, 0/0, 0/0 |
| Situs | 390 | 0,086 / 0,024 / 0,030 | 100,256 / 100,017 / 100,065 | 3/3 | 0/0, 0/0, 0/0 |
| Owner tiruan | 1360 | 0,028 / 0,003 / 0,008 | 11,206 / 0,852 / 0,169 | 3/3 | 0/0, 0/0, 0/0 |
| Owner tiruan | 390 | 0,120 / 0,002 / 0,019 | 100,256 / 99,967 / 100,109 | 3/3 | 0/0, 0/0, 0/0 |

Dua jendela Chrome terpisah menampilkan kedua sketsa bersamaan pada skala pratinjau 32% selama uji diam. Tiga interval berurutan per ukuran dimulai setelah jeda 1,5 detik, tanpa pengamat bingkai aktif. Semua interval di tabel tetap terlihat menurut CDP. Tidak ada animasi berjalan pada awal atau akhir, maupun peristiwa awal animasi atau transisi selama pengamatan.

Utas utama adalah selisih `TaskDuration` dibagi waktu pengamatan. Kolom Chrome menjumlahkan selisih `cpuTime` proses sesi uji yang ada di kedua ujung interval. Nilai ini juga memuat kerja peramban, GPU dan alat uji. Pada CPU diperlambat 4×, proses Chrome mendekati satu inti meski waktu tugas halaman kecil. Penyebabnya belum diisolasi. Angka ini tidak dapat dipakai untuk memperkirakan konsumsi daya ponsel.

### Berkas, batas dan pengulangan

- Berkas berubah mencakup [skrip dan hasil JSON](../../../drafts/uji-gerakan/) dan brief ini. Tidak ada dependensi baru. Pengukuran awal yang terganggu tidak masuk hasil akhir.
- Asumsi pengujian meliputi area tampilan dan perlambatan di atas, penampil tiruan pengganti `support.js` serta pendekatan waktu respons. Tidak ada OQ baru, perubahan aturan atau keputusan fase.
- Untuk mengulang dari root di PowerShell, jalankan perintah berikut secara berurutan. Biarkan jendela terlihat tanpa input lain. Tiga perintah pertama mengganti hasil JSON. Perintah terakhir hanya memeriksa data dan mencetak tabel.

```powershell
node drafts/uji-gerakan/gerak.mjs 1360
node drafts/uji-gerakan/gerak.mjs 390
node drafts/uji-gerakan/diam.mjs
node drafts/uji-gerakan/ringkas.mjs
```

### Teks entri HANDOFF

Entri ini belum dimasukkan ke HANDOFF pada cabang hasil.

### 2027-01-01 10:56 — Codex — Uji gerakan kedua sketsa
- Instruksi: brief TASK-076 dari Claude
- Dikerjakan oleh Codex: mengukur 24 putaran interaksi dan 12 interval diam di Chrome lokal dengan GPU aktif. Claude menyiapkan sketsa dan brief. Tiga tekanan beli menghasilkan satu pembelian di 12/12 putaran situs. Gerak minimal masih menyisakan efek yang mengikuti kursor dan usapan. Fokus dialog Owner bermasalah pada penampil tiruan.
- Berkas berubah: `drafts/uji-gerakan/`, `docs/ai/tasks/TASK-076-uji-kelancaran-gerakan.md`, `docs/ai/HANDOFF.md`. Kedua sketsa dan dokumen UX tetap.
- Keputusan / OQ baru: tidak ada. Ponsel asli dan aplikasi Owner asli belum diuji.
- Berikutnya: Claude meninjau hasil TASK-076, terutama gerak minimal dan fokus pop up. Verifikasi pada penampil asli dan ponsel saat tersedia.

## Tinjauan Claude (2027-01-01)

Diterima. Semua baris tabel dicocokkan dengan keluaran `ringkas.mjs` dari berkas JSON dan tidak ada yang berbeda. Pengukuran berjendela tidak diulang. Temuan 1, 4 dan 5 dicocokkan dengan kode sketsa.

- **Temuan 1 benar.** `pointermove` pada situs menulis `--mx` dan `--my` tanpa memeriksa `diam()`, dan `sinar()` Owner juga tidak memeriksanya. Kabar yang mengikuti jari saat diusap adalah akibat langsung tindakan pemain, sehingga boleh dipertahankan. Cahaya dan garis pandu yang perlu diperbaiki.
- **Temuan 2 belum pasti.** Penampil tiruan tidak menjamin perilaku `autofocus` aplikasi asli. Periksa dahulu di penampil asli.
- **Temuan 4 benar.** Kunci cadangan di `luncur()` adalah `'menu'+i`. Nomor `i` bergeser saat daftar tab muncul di depan menu bawah.
- **Temuan 5 benar sebagian.** Durasi kelopak memang 850 sampai 1.100 ms, di atas batas 900 ms. Judul sambutan tidak bergerak karena penguji berpindah keadaan lewat pemilih sketsa setelah Beranda digambar. Pengunjung yang langsung membuka halaman sambutan seharusnya tetap melihat gerakannya, jadi dampaknya kecil. Hal ini dibaca dari kode dan belum diuji.
- **CPU 100% saat diam pada mode ponsel berasal dari alat uji.** Claude mengukur halaman kosong `about:blank`: 1,1% tanpa perlambatan dan 113,1% dengan `setCPUThrottlingRate(4)`. Angka itu bukan beban sketsa.

Urutan perbaikan yang disarankan: cahaya dan garis pandu pada mode gerak minimal, kunci menu bawah, durasi kelopak, lalu pemeriksaan fokus di penampil asli. Biaya `lukis()` baru perlu ditangani bila ponsel asli tersendat.
