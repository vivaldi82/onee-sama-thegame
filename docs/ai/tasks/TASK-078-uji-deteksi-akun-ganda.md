# TASK-078: Uji deteksi akun ganda

- Dibuat oleh: Claude
- Tanggal: 2027-01-01
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: xhigh (Playbook Phase 7 §I, deteksi sumber tersembunyi)
- Skill: karpathy-guidelines, antislop, antislop-copywriting untuk laporan
- Status: Ready

## Fase dan batas
Fase aktif: Phase 7 dalam jendela desain bersama. "Phase 7: Menulis angka ekonomi di kode atau konfigurasi, menjanjikan besaran reward" dilarang sebelum selesai. Ini uji rancangan, bukan kode produk.

## Tujuan
PO mendahulukan deteksi daripada pencegahan (2027-01-01 14:26): sistem membaca pemusatan transaksi antarpemain, misalnya empat akun dummy yang memasok satu akun, lalu Owner menindak pemainnya. Cari aturan deteksi sederhana yang menangkap dummy dan jarang menuduh pemain jujur. Hasilnya menjadi dasar CR.

Pada 14:29 PO menambahkan: "buat sistemnya agar lebih bisa mengenali pola mana yang abusif farming akun ganda, mana yang keluarga atau teman dekat yang hanya bermain bersama, untuk itulah kenapa saya mau seluruh aksi dan transaksi player dicatat". Karena itu pemusatan transaksi hanya menjadi penyaring pertama. Langkah kedua membaca seluruh aksi untuk membedakan keduanya.

## Dokumen input (baca, jangan diringkas ulang)
- `drafts/simulasi-ekonomi/deteksi-awal/README.md` dan `uji.mjs`
- `drafts/simulasi-ekonomi/toko-onee-sama/model.mjs`, `beku.json`
- `docs/15-change-requests/CR-021-titipan-harian-dan-upah-menyesuaikan.md`
- `docs/02-gdd/21-moderation.md` GAME-801 sampai GAME-824, `22-anti-exploit.md`
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md` FR-115
- `drafts/uji-data/skema.sql`: tabel `activity`, `trade`, `offer`, `ledger`, `item_move`, `player_identity`, `player_right` dan `daily_quest`
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md` OQ-030

## Batasan
- Periksa dahulu hitungan awal Claude. Hitungan itu ditulis setelah hasilnya terlihat dan dummy-nya polos.
- Buat salinan model. Jangan mengubah folder asal. Dummy tetap mengikuti aturan permainan, termasuk energi, potongan 5% dan stok.
- Pelaku yang diuji, masing-masing dengan 1, 2, 4 dan 8 akun dummy per akun utama:
  1. polos: satu pembelian mahal per pekan;
  2. harga wajar: hanya membeli barang akun utama dengan harga yang dipasang;
  3. menyamar: 30%, 50% dan 70% belanjanya ke pemain lain;
  4. berantai: dummy membayar dummy lain sebelum uang sampai ke akun utama;
  5. bergantian: tiap dummy hanya memasok satu pekan per bulan;
  6. barang murah: dummy menjual barang bernilai kepada akun utama di bawah harga wajar.
- Pemain jujur yang wajib ada: pasangan atau keluarga yang saling membeli, termasuk yang bergantian memakai satu perangkat dan kakak yang terus membantu adiknya, kelompok teman berisi lima orang yang 50% dan 80% belanjanya kepada satu pembuat, penjual tunggal untuk satu jenis barang, serta server kecil berisi 10 pemain.
- Langkah 1, penyaring: bagian belanja ke satu penjual, arus bersih, jumlah pemasok dan bagian pendapatan penjual dari pemasok itu.
- Langkah 2, pembeda. Nilai tiap petunjuk sendiri dan bersama, lalu buang yang tidak menambah apa pun. Semua data di bawah sudah ada di skema:

  | Petunjuk | Dugaan pada akun pemasok | Dugaan pada keluarga atau teman | Data |
  |---|---|---|---|
  | Kehidupan sendiri | Hampir hanya `work`. Sedikit produksi, titipan, koleksi atau hiasan | Mengejar kemajuan dan belanja untuk dirinya | `activity`, `ledger`, `daily_quest`, `player_right` |
  | Arah bantuan | Nilai hanya menuju satu akun | Bantuan berbalik, atau barangnya dipakai pembeli | `trade`, `item_move` |
  | Harga | Jauh dari penjualan sejenis, selalu menguntungkan akun yang sama | Sekitar harga biasa | `trade` |
  | Jeda pembelian | Penawaran dibeli beberapa detik setelah dipasang, berulang kali | Jedanya beragam | `offer.opened_at`, `trade.at` |
  | Waktu bermain | Aksi bergantian, satu akun mulai sesaat setelah yang lain berhenti | Sesi sering tumpang tindih dan masing-masing punya kebiasaan | `activity.received_at` |
  | Kesamaan antarpemasok | Urutan aksi dan jam hampir sama | Berbeda antarorang | `activity.command`, `received_at` |
  | Umur akun | Beberapa akun mulai bermain berdekatan dan langsung memasok | Beragam, tetapi teman juga dapat mendaftar bersama | `player.created_at` |

  Umur akun tidak boleh menentukan sendiri. Anggap teman mendaftar pada hari yang sama. Keluarga juga dapat bergantian memakai satu perangkat, jadi waktu bergantian pun tidak boleh menentukan sendiri.
- Model lama tidak memiliki jam bermain atau jeda pembelian. Tambahkan keduanya sebagai asumsi tertulis dengan rentang, termasuk pelaku yang meniru teman: bermain serentak, membeli koleksi murah dan menunda pembelian. Hasilnya hanya membuktikan pemisahan pada asumsi itu. Sebutkan batas ini di laporan.
- Keluarkan tiga golongan: kuat dugaan akun ganda, perlu dilihat Owner, dan tampak bermain bersama. Setiap golongan disertai alasan yang dapat dibaca Owner.
- Petunjuk lain hanya dicatat sebagai usulan beserta data yang dibutuhkan. Jangan mengusulkan pengumpulan alamat IP atau data pribadi lain tanpa menandainya sebagai keputusan PO.
- Pilih aturan pada benih latihan, bekukan, lalu uji sekali pada sedikitnya 20 benih baru dengan 50 dan 100 pemain. Syarat yang dibekukan sebelum uji:
  - sedikitnya 90% akun utama dengan dua dummy atau lebih masuk golongan kuat dugaan atau perlu dilihat dalam 28 hari, untuk pelaku 1 dan 2;
  - pemain jujur yang masuk golongan kuat dugaan paling banyak 1% per 28 hari, dihitung terpisah untuk pemain umum, keluarga dan kelompok teman. Laporkan juga berapa yang masuk golongan perlu dilihat.
  Laporkan pelaku lain apa adanya. Bila syarat tidak tercapai, tulis demikian dan tunjukkan pilihan tukar antara tertangkap dan salah tanda.
- Hitung keuntungan akun utama per pekan pada tiap pelaku. Dummy yang lolos tetapi hampir tidak menguntungkan tidak perlu dikejar. Sebutkan batasnya.
- Uraikan selisih saldo 416 dan 269 RC dari TASK-077: bagian dari dummy dan bagian dari kebiasaan bermain.
- Tanda hanya memberi tahu Owner. Jangan merancang ban otomatis. Jangan mengusulkan upah yang turun atau potongan yang naik (PO menolaknya pada 10:35).
- Tulis pernyataan SQL untuk aturan terpilih pada skema di atas dan ukur waktunya dengan data tiruan yang wajar, tanpa menjalankannya pada data lain.
- Jangan mengubah GDD, SRS, OS-ECO, skema atau register.
- Berhenti dan catat keadaan bila kuota Codex mendekati 95%.

## Output yang diharapkan
- `drafts/simulasi-ekonomi/deteksi-akun/HASIL.md`, paling banyak dua halaman: aturan terpilih dalam bahasa biasa, tabel tertangkap dan salah tanda per pelaku, keuntungan pelaku yang lolos, serta bukti yang perlu dilihat Owner untuk tiap kasus.
- `uji.mjs`, `beku.json`, `hasil.json` dan `deteksi.sql` di folder yang sama.

## Kriteria selesai
- [ ] Keenam pelaku dan keempat kelompok jujur diuji pada benih baru setelah aturan dibekukan
- [ ] Keluarga dan kelompok teman dilaporkan terpisah dari pemain umum
- [ ] Manfaat tiap petunjuk pada langkah 2 dilaporkan
- [ ] Angka tertangkap dan salah tanda dilaporkan dengan jumlah pembandingnya
- [ ] Hasil sama saat diulang
- [ ] Data tambahan yang dibutuhkan disebut, atau dinyatakan tidak ada
- [ ] Teks entri HANDOFF ditulis di Hasil brief ini. HANDOFF diperbarui Claude

---

## Hasil (diisi pelaksana)
- Ringkasan:
- Berkas berubah:
- Bukti:
- OPEN QUESTION:
- Asumsi:
- Hal yang belum selesai / risiko:
