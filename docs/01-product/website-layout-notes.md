# Catatan layout website

Bahan mentah untuk Phase 10, bukan aturan GDD. Dibahas PO pada 2026-12-24 21:00–21:32 (UTC+9) di chat proyek, sebagian lewat suara sehingga ada kata yang mungkin salah dengar. GDD tidak diubah.

## Arah umum

- PO (21:15): "Saya pengennya web itu dipakai untuk bisa melihat, bisa ngejual juga, dan bisa nge-accept quest. [...] saya pengen nyaman digunakan, nggak terlalu pusing. [...] sebagian besar activity-activity yang memerlukan grafis itu bisa dikerjakan sebisa mungkin di website."
- Disetujui PO (21:16, "saya sepakat begitu cocok"): web menjadi tempat utama untuk pasar, quest, tas dan profil. Kerja dengan pilihan berisiko, boss dan pernikahan tetap di Discord. Bot mengumumkan kejadian menarik dari web.

## Gaya visual

- PO (21:30): "merah anggur oke, mungkin ada aksen ke burgundi boleh."
- Dasar gelap dan polos dengan aksen merah anggur dan sentuhan burgundi.
- Onee-sama hanya muncul di landing page, Beranda dan pada momen penting seperti lulus ujian (disetujui 21:31).

OPEN QUESTION: sosok Onee-sama (rambut, pakaian, aura). PO (21:32): "untuk bayangan karakternya saya pikirin dulu ya."

Usulan Claude, belum ditanggapi PO:

- Merah dipakai untuk tombol dan garis penanda, dengan tulisan krem terang.
- Garis penanda memakai merah yang lebih terang. Pada contoh warna yang dihitung, merah anggur (#722F37) di latar #161616 hanya berkontras 1,9:1, di bawah batas 3:1 untuk elemen antarmuka. Merah #B4485A mencapai 3,5:1, dan tulisan krem di atas tombol merah anggur 8:1. Warna pasti dipilih di Phase 10.
- Peringatan dan kesalahan memakai warna lain atau ikon, supaya tidak tertukar dengan aksen merah.

## Landing page

- PO (21:31): "Saya juga mau Onesama tuh masuk ke landing page juga. Jadi supaya orang yang belum tahu game ini, dia buka websitenya pertama kali, disambut Onesama juga di situ."

Usulan Claude, belum ditanggapi PO: penjelasan singkat gamenya, lima profesinya, dan tombol untuk mulai lewat Discord.

## Profil

Acuan: halaman profil Shoob dari tangkapan layar PO. Latar hitam polos, banner lebar di atas, foto profil bulat berbingkai di tengah, bio dan daftar teman di kiri, tab dan kotak tulisan di kanan.

- PO (21:09): suka karena "plain dan gelap", tidak suka daftar teman yang dipajang di sebelah kiri.

Yang diputuskan PO:

- Banner kosmetik di atas dan foto profil bulat dengan bingkai kosmetik di tengah.
- Tema latar halaman sebagai kosmetik, misalnya rumah bangsawan atau kota kecil. Tanpa tema, latarnya hitam polos.
- Pajangan koleksi barang langka.
- Dinding aktivitas tempat pemain lain dapat menulis. Pemiliknya memilih siapa yang boleh menulis: semua pemain, teman saja, atau privat (21:12).
- Banner hanya dari koleksi administrator (21:12). Kampanye banner buatan pemain adalah ide untuk lain waktu.
- Banner dipisah menjadi dua kelompok untuk saat ini: karya buatan sendiri dan banner karakter anime (21:29). PO: "untuk saat ini kita pisahin dulu antara art yang kita bikin sendiri dengan banner art yang menggunakan karakter-karakter anime." Apakah kelompok anime dirilis belum diputuskan.
- Pertemanan harus disetujui kedua pihak. Daftar teman tetap dapat dilihat di tab tersendiri, tidak dipajang di depan (21:13).

Usulan Claude, belum ditanggapi PO:

- Kotak isi tetap gelap pada tema apa pun supaya tulisan mudah dibaca.
- Profil menampilkan profesi, tingkat keahlian dan pasangan di tempat daftar teman Shoob.
- Pemilik dinding dapat menghapus pesan dan memblokir orang. Pesan kasar dilaporkan ke Moderator.

## Pasar

Pemain dapat menjual dan menerima quest di web (PO 21:15).

Usulan Claude, belum ditanggapi PO:

- Tiga tab: barang dijual, papan permintaan dengan quest Onee-sama paling atas, dan jualan saya.
- Pencarian dengan saringan profesi, tingkat dan harga.
- Penjual mendapat kabar di Discord saat barangnya laku. Ini sejalan dengan GAME-551, yang membolehkan pemain mematikan pemberitahuan.

## Beranda

Disetujui PO (21:16, "itu saja cukup"): sapaan Onee-sama dengan satu saran langkah berikutnya, energi, hadiah yang dapat diklaim, dan barang yang baru laku.

## Toko

- PO (21:18): "semua kosmetik dibuat selalu tersedia saja. Tapi mungkin, ada juga kosmetik yang limited edition yang cuman bisa dibeli di waktu-waktu tertentu aja. [...] cuman bisa di musim panas doang dibelinya, atau cuma musim dingin doang. Atau untuk Valentine only."

Yang diputuskan PO:

- Kosmetik biasa selalu tersedia.
- Edisi terbatas hanya dijual pada musimnya. Tiap tahun temanya kembali dengan desain baru, dan desain lama tidak pernah dijual lagi (disetujui 21:19).
- Barang dasar dari bot hanya dijual di Toko, sehingga Pasar murni berisi barang buatan pemain (disetujui 21:26).

Usulan Claude, belum ditanggapi PO:

- Kosmetik dapat dicoba di profil sendiri sebelum dibeli.

## Admin panel

- PO (21:20): menu "jangan ditaruh di sebelah kiri. Ditaruh di atas aja. Supaya konten utamanya bisa memiliki ruang yang lebih lebar."
- PO (21:21): "ini udah bagus, tapi pastiin menu di atas itu nanti kalau udah kebanyakan, dia bakal berubah jadi titik 3 gitu. [...] kalau diklik dia bakal baru menampilin sisa menunya. [...] tampilannya nggak overflow."

Layout yang disetujui PO:

- Menu di atas: Ringkasan, Persetujuan, Ekonomi, Pemain, Quest dan event, Log aktivitas, Tombol fitur, Hak akses staf. Menu yang tidak muat masuk ke tombol titik tiga, dan tampilan tidak boleh melebar keluar layar.
- Halaman Ringkasan, dari atas ke bawah:
  1. Hal yang menunggu persetujuan Owner (penggantian barang, banding akun, ban permanen) dan peringatan (lonjakan uang, transaksi mencurigakan, fitur yang error).
  2. Angka utama: pemain online, uang beredar, inflasi, transaksi antarpemain.
  3. Grafik uang masuk dibanding uang keluar per hari.

## Pemain lain dan papan peringkat

- PO (21:23): "jangan cuman yang terkaya doang. Kita harus memberikan banyak kategori seperti yang tadi kamu bilang, membantu pemain lain terbanyak, atau progres tercepat, ya mungkin bisa kita pikirin lagi"
- PO (21:24): "Saya setuju dengan peringkat mingguan dan mungkin ada season [...] leaderboard season itu bagus juga selain weekly."

Yang diputuskan PO:

- Halaman Pemain lain berisi pencarian nama, saringan profesi untuk mencari rekan, tab teman dan papan peringkat.
- Kategori peringkat dibuat banyak. Yang sudah disebut: terkaya, paling banyak membantu pemain lain, progres tercepat.
- Peringkat mingguan yang diulang dari nol, dan peringkat season.
- Satu season berlangsung tiga bulan dengan tema yang sama dengan kosmetik musiman. Hadiah juaranya gelar dan bingkai khusus season itu, bukan uang (disetujui 21:24).
- Papan terkaya hanya menampilkan urutan, tanpa jumlah uang (disetujui 21:26).
- Peringkat paling banyak membantu hanya menghitung barang yang benar-benar dipakai pemain lain, supaya jual beli bolak-balik tidak menaikkan peringkat (disetujui 21:26).

Usulan Claude, belum ditanggapi PO:

- Papan peringkat sepanjang masa.
- Kategori tambahan: koleksi terlangka, pengrajin terbaik per profesi, pasangan terlama.
- Batas hitungan "membantu" dari pasangan pemain yang sama.

OPEN QUESTION: daftar akhir kategori peringkat.

## Tas

- PO (21:25): "untuk inventory ini saya sepakat, bisa ada bahan, alat koleksi, kosmetik, untuk sistem notifikasinya juga bagus. Ada peringatan kalau barang mau rusak."

Yang diputuskan PO:

- Isi tas dibagi menjadi bahan, alat, koleksi dan kosmetik.
- Barang dapat diklik untuk dijual atau dipajang di profil.
- Ada peringatan saat barang hampir rusak.
- PO (21:25): "di inventory kita bisa ngejual atau mungkin bisa menghancurkan barang [...] kita perlu kasih fitur lock juga, jadi kalau player mau mengunci barangnya dia supaya takutnya nggak sengaja kejual."
- Barang yang dikunci tidak dapat dijual, dihancurkan, dihadiahkan, digabung atau terpakai saat membuat barang (disetujui 21:26).
- Barang dapat dihancurkan setelah konfirmasi (disetujui 21:26).

Usulan Claude, belum ditanggapi PO: alat yang dikunci tetap dapat dipakai bekerja dan tetap aus.

## Ponsel dan komputer

- PO (21:27): "Oke, setuju. Untuk panel admin memang diutamakan untuk device laptop ya atau PC."
- Halaman pemain harus nyaman dipakai di ponsel sejak awal. Admin panel dirancang untuk laptop atau PC lebih dulu.

## Catatan untuk tinjauan ulang GDD (Claude)

- **W1. Transaksi di web bertentangan dengan GDD.** Selesai: ditulis ke GAME-001 dan GAME-532 pada 2026-12-25 atas persetujuan PO. Catatan semula: GAME-532 menyatakan transaksi pasar memakai slash command dan situs hanya menampilkan. GAME-001 menyatakan semua aksi permainan lewat slash command. Arah PO menjawab OQ-021, yang tenggatnya sebelum Gate 3. Usulan: ubah kedua aturan lewat CR saat cakupan MVP ditetapkan di Phase 4, supaya tinjauan ulang 2026-12-25 tidak tertunda.
- **W2. Cakupan MVP membesar.** Situs yang dapat bertransaksi memerlukan login pemain, keamanan sesi dan perintah ke bot lewat antrian (RULEBOOK §5.4). Ini menaikkan RSK-001 dan RSK-013. Pembagian versi pertama dan menyusul diputuskan di Phase 4.
- **W3. Pertemanan dan dinding aktivitas belum ada di GDD.** Aturan pertemanan, batas spam dan sanksi untuk pesan kasar belum tertulis. Bab 21 baru mengatur kecurangan ekonomi.
- **W4. Tulisan dinding adalah data pemain.** GAME-902 tetap berlaku untuk obrolan Discord. Tulisan dinding disimpan di situs, jadi masa simpan dan penghapusannya mengikuti OQ-009a (Phase 9).
- **W5. Hak cipta gambar (terbuka).** Karakter anime tetap milik pemegang haknya.
  - Latar dari panggilan suara 21:28 (transkrip, belum diperiksa): PO ingin menyediakan banner karakter anime seperti Shoob, menganggap gamenya nonkomersial, dan mungkin menerima donasi.
  - Status nonkomersial tidak otomatis membuat pemakaian aman, dan donasi dapat melemahkan alasan itu. Izin pembuat fan art saja belum tentu cukup. Ini bukan nasihat hukum: minta pendapat ahli hukum sebelum menerima donasi. Charter mencatat donasi sebagai gagasan masa depan.
  - Usulan Claude: kelompok anime dapat dimatikan sekaligus bila ada keluhan, dan pemain yang sudah membelinya mendapat uang permainannya kembali.
  - OPEN QUESTION: apakah kelompok anime dirilis, dan mulai kapan.
- **W6. Barang dasar dari bot pindah ke Toko.** Selesai: ditulis ke GAME-525 dan GAME-537 pada 2026-12-25 atas persetujuan PO. Catatan semula: Diputuskan PO (21:26). GAME-537 dan GAME-525 masih menaruhnya di Pasar, jadi keduanya masuk daftar CR bersama W1. Batas harga dan jatah harian (GAME-538, GAME-539) tetap berlaku.
- **W7. Angka dan peringatan di Ringkasan.** "Pemain online" mengikuti catatan A3: usulan memakai pemain aktif dari aksi terakhirnya. Batas "lonjakan uang" dan "transaksi mencurigakan" belum punya ukuran, dirancang bersama Telemetry Spec (Phase 7).
- **W8. Papan peringkat belum ada di GDD.** Perlu ukuran tiap kategori dan aturan pengaman yang disetujui PO (21:26). Batas untuk pasangan pemain yang sama masih usulan. Akun ganda tetap menjadi risiko (RSK-015).
- **W9. Kata "musim" punya dua arti.** Bab 20 memakai musim untuk event bertarget, sedangkan season peringkat berlangsung tiga bulan. Tentukan apakah keduanya periode yang sama. Edisi Valentine lebih pendek daripada satu season.
- **W10. Tombol jual di tas.** Barang soulbound tidak dapat dijual (GAME-151) dan barang langka hanya lewat lelang, yang menyusul setelah versi pertama. Tombolnya perlu menjelaskan alasannya.
- **W11. Kunci dan hancurkan barang belum ada di GDD.** Bab 03 perlu aturan keduanya. Barang yang dihancurkan hilang permanen dan tidak diganti lewat jalur keluhan, dan tindakannya dicatat di log.
