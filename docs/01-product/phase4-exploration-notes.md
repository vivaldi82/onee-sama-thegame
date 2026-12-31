# Phase 4 — Catatan eksplorasi fitur rilis pertama (pra-Phase 4)

Bahan mentah (SoT tingkat 9), bukan keputusan. Cakupan MVP dikunci di Phase 4 lewat OS-MVP-001. GDD, Core Loop dan CR tidak diubah oleh catatan ini.

## Arahan PO (verbatim)

- 2026-12-23 22:09 (UTC+9): "MVP cepat rilis ini ya memang saya mau cepat, tapi tidak tergesa gesa, bila kita perlu diam sejenak untuk berpikir jernih dan membahas mekanismenya secara spesifik, lebih baik dilakukan, karna saya tidak mau produk yang jadi cepat tapi banyak plothole, slop dan tidak asik dimainkan"
- 2026-12-23 22:16 (UTC+9, lewat suara; "Shopee" dibaca sebagai Shoob): "yang bikin ketagihan kan dia dari fitur ambil kartunya. Jadi ketika user chat di channel chat, itu kartu akan spam secara otomatis dan kita berebutan untuk siapa yang dapetin kartu itu. [...] kalau memang Rani milih Blacksmith terus cuman bisa work beberapa kali, kayaknya core loop-nya agak kurang ya. Mmm, apa perlu fitur daily yang ketika dia login dapat uang, [...] setiap kali dia daily login, dia akan dapat hadiah yang berbeda dan mungkin di hari 1 sampai hari 7 dia bakal kalau dia login berturut-turut akan ada hadiah yang semakin lebih tinggi. Ini kayaknya sering dipakai di game-game [...] untuk player baru."
- 2026-12-23 22:17 (UTC+9, lewat suara): "barang dari profesi lain itu mungkin belum bisa dia dapetin. Nah itu yang menjadi ganjalan saya juga. Kalau memang ada produk yang mungkin di awal-awal itu disediakan oleh bot, gimana menurutmu secara balancing game-nya? [...] yang dijual oleh bot, mungkin harganya perlu sedikit lebih dimahalin ya? Sedangkan kalau beli di player harganya lebih murah, jadi orang lebih pengen bertransaksi antar player."
- 2026-12-23 22:20 (UTC+9, lewat suara, tentang Shoob): "yang paling bikin deg-degan itu adalah kita cepet-cepetan ngambil kartunya, karena kartunya kan spawn. Dan itu dia ada kayak kode captcha yang harus diketik oleh player, nah itu siapa cepet, dia yang akan mendapatkan kartunya. Yang bikin deg-degan adalah ketika kartu tier tinggi muncul [...] Kalau misalkan blunder, kan nggak dapet kartunya gitu. Dan apalagi kartu tier tingginya itu memiliki serial atau issue dengan issue yang rendah. [...] Mungkin ada juga yang excited karena kartunya memiliki efek animasi yang bagus ya [...] apalagi karakter-karakter yang waifu"
- 2026-12-23 22:20 (UTC+9, lewat suara): "untuk konsep game kita sendiri kan agak beda. Kalau diberlakukan hal yang sama saya nggak tahu ini bisa berjalan dengan cocok atau enggak."
- 2026-12-23 22:23 (UTC+9, lewat suara): "Potret Onesama ya, ini menarik, kayaknya menarik juga untuk diperebutkan sih, mungkin bisa jadi sebuah pertimbangan. [...] terkait bengkel yang roboh, jujur janggal [...] mungkin lebih ke alatnya aja sih yang bakalan hancur. Kalau bengkelnya roboh kayaknya enggak ya. Mungkin lebih ke tier bengkel kali ya. Kalau bengkel tier rendah itu dia apa yang dia bisa bikin terbatas [...] Ya bisa disatuin sama rumah. Tapi saya jujur belum kebayang juga tuh."
- 2026-12-23 22:25 (UTC+9, lewat suara): "Ya saya rasa bengkel permanen dengan tungku yang perlu diganti mungkin lebih masuk akal ya. [...] setiap profesi pastinya kan punya tools spesialis yang dia gunakan untuk bekerja [...] blacksmith [...] palu [...] jewel craft mungkin dia punya kikir, pengasah [...] alchemy dia juga punya botol-botol untuk meramu. [...] Mungkin itu yang bakal kita bikin aus ya. Nah, mungkin untuk alat-alat sendiri nanti bakal kita breakdown lagi lebih detail."
- 2026-12-23 22:26 (UTC+9, lewat suara): "Untuk core loop untuk core loop-nya sendiri, eee, ini kan baru ada work doang ya. Ini kan temanya fantasi. [...] Ketika ada kalimat boss fight, mungkin harus ada harus ada adventure-nya sedikit, kayak selain dia work, dia nempa, mungkin dia farming, nah itu dia sistem farming-nya juga harus seperti apa, tapi nanti kalau dibikin farming bakalan jadi luas lagi tuh karena perlu pedang segala macam, gimana ya,"
- 2026-12-23 22:28 (UTC+9, lewat suara, tentang kejadian saat bekerja): "Sepertinya ini lebih cocok ya, untuk gameplay kita. Jadi ketika ada work akan ada event-event yang muncul secara random, kayak yang tadi kamu bilang itu."
- 2026-12-23 22:29 (UTC+9, lewat suara): "dia lagi work di nambang, terus dia nemu cabang tambang belok kanan, belok kiri [...] dari situ akan muncul risiko-risiko. Kayaknya itu lebih oke untuk diimplementasikan tanpa ada fitur yang lebih kompleks lagi. Karena saya kalau bikinnya terlalu kompleks juga, belum tentu fun. [...] [Shoob] core loop-nya itu sangat-sangat sederhana. Orang tuh tinggal ngeklaim kartu, terus kartunya bisa dijual atau dia bisa tuker-tukeran kartu, kartunya bisa di-fusion menjadi tier yang lebih tinggi, lalu bisa dilelang. [...] Memang yang dia jual sih visual, kalau kita kan yang kita jual gameplay. Jadi saya pengen gameplaynya nggak yang terlalu kompleks, tapi tetap fun."
- 2026-12-23 22:31 (UTC+9, lewat suara, menjawab apakah GDD diperbarui dulu): "Saya rasa reviewnya mungkin akan tetap kita lakukan besok pukul 18.05 sesuai jadwal. Nggak perlu terlalu diundur lagi karena ini numpuk lagi dibahas kan. Mungkin besok saya bakal punya otak yang lebih fresh untuk approval ini atau enggak."
- 2026-12-23 22:31 (UTC+9, lewat suara): "Untuk pemangkasan yang tadi kamu bahas seperti produk khas profesi, perbaikan alat, kuis mingguan yang kamu bilang menyusul, saya rasa itu mungkin oke untuk dijadikan update selanjutnya. Karena ketika game versi satunya udah terlalu rumit, orang kayaknya bakal keburu males duluan [...] untuk potret Onesama jujur kalau ditaruh di versi satu langsung bisa dilelang kayaknya aneh. Kita bakal bikin itu jadi sejenis Easter egg yang kalau orang dapat itu bisa dijadikan pajangan yang membanggakan ya. Jadi kita akan bikin itu potret se-rare mungkin yang sebenarnya nggak ngasih stat apa-apa tapi bragging rights aja."
- 2026-12-23 22:33 (UTC+9, lewat suara): "Oke, saya rasa fitur lelang bisa dijadikan untuk update selanjutnya juga. Kita pangkas lagi. Untuk market, saya rasa tetap harus ada ya berarti, karena core-nya di situ. Jadi tetap bisa trade antar pemain. Itu mungkin harus dijadiin fitur MVP."
- 2026-12-23 22:35 (UTC+9, transkrip panggilan suara): "7 harinya itu nggak bisa angus ya, [...] ketika user login di hari pertama, hari kedua, tapi di hari ketiga dia absen, nah itu di hari selanjutnya dia tetap akan masuk login di hari ketiga. [...] di luar dari 7 hari untuk beginner player tersebut, saya rasa harus ada kalender 31 hari yang isinya setiap kali login dapat hadiah yang sudah tertera di kalender. Nah, kalau yang ini ketika user itu absen, maka dia nggak akan dapat hadiah di hari tersebut, dia akan dapat hadiahnya di hari yang selanjutnya."
- 2026-12-23 22:36 (UTC+9, transkrip panggilan suara): "kalender 31 hari ini bisa dijadiin fitur selanjutnya juga. Tapi untuk hadiah yang 7 hari tidak hangus ini saya rasa cocok dijadiin fitur utama mengingat [...] ini juga buat nambah-nambahin resource player baru kan, jadi nggak terlalu miskin-miskin banget."
- 2026-12-23 22:37 (UTC+9, lewat suara, menjawab apakah hadiah 7 hari dicatat masuk versi satu dan kalender 31 hari menyusul): "Ya, boleh dicatat semua."

## Temuan Claude (belum dinilai PO)

1. **Laju level dan masa uji.** Dengan ritme biasa, gerbang level 50 (syarat boss, GAME-953) tercapai sekitar minggu ke-4 dan level 100 (syarat Mahakarya, GAME-967) sekitar minggu ke-16 (GAME-462). Masa uji MVP 4 minggu (OQ-015). Boss baru terbuka di ujung masa uji dan Mahakarya tidak tercapai, sehingga keduanya tidak teruji lewat permainan biasa. Kandidat rilis berikutnya.
2. **Kelima profesi saling mengunci.** Usulan dua profesi di Playbook Phase 4 (Miner dan Blacksmith) tidak membentuk loop tertutup pada graf 0.2: Miner membutuhkan Alchemy dan Builder, Blacksmith membutuhkan Miner dan Builder. Menghapus satu profesi menghentikan pekerjaan lanjutan semua profesi (OS-LOOP-002, Uji hapus profesi).

## Untuk review akhir GDD (jangan diperbaiki di sini)

- **G1. Tidak ada cara meminta barang atau diberi tahu.** Pasar hanya memuat penawaran penjual (Bab 14). Pencarian kata notifikasi, pesanan, memesan, permintaan beli dan pemberitahuan di Bab 01–25 dan dokumen Phase 1 tidak menemukan aturan apa pun. Pemain yang kekurangan bahan tidak dapat menunjukkan kebutuhannya, dan penjual tidak tahu barangnya laku. Terkait pilar "Bantuan yang bisa dibalas".
- **G2. Hadiah temuan lama tidak berguna.** Temuan server hanya memberi bahan langka Mahakarya yang terikat pada penerima (GAME-907, GAME-918), sedangkan Mahakarya terbuka sekitar minggu ke-16. Bahan langka dari quest mingguan (GAME-697) dan event bernasib sama.
- **G3. Isi lelang bergantung pada boss.** Lelang memuat barang langka berefek yang tidak soulbound (GAME-541), yaitu dari quest dan boss (GAME-152). Bila boss ditunda, sumbernya tinggal peluang dari quest mingguan (GAME-698), padahal halaman lelang sudah diputuskan masuk MVP (OQ-013).
- **G4. Hadiah harian pemain baru belum ada di GDD.** Ide PO 2026-12-23. Quest harian hanya memberi EXP (GAME-684). Hadiah uang harian menjadi sumber uang baru di samping quest pemula dan `work` (GAME-055, GAME-056), sehingga perlu masuk Source & Sink dan diuji terhadap akun ganda (RSK-002, RSK-015).
- **G5. Barang sistem tidak membuka kebuntuan pemain pertama.** OQ-069 mengizinkan bot menjual bahan mentah, bahan olahan dan barang habis pakai, tetapi tidak perlengkapan dan struktur. Produksi lintas profesi Miner dan Blacksmith membutuhkan struktur, Jewelcraft dan Alchemy membutuhkan perlengkapan (GAME-322–329). Hanya Builder yang bisa memulai dari barang bot saja. Empat profesi lain tertahan sampai Builder atau Blacksmith menjual hasil dasarnya.
- **G6. PO merasa bangunan yang rusak total janggal.** Struktur Builder saat ini aus lalu keluar permanen (OS-LOOP-002 OQ-028, GAME-162–171). Menghapus keausan struktur tanpa pengganti menghilangkan permintaan berulang bagi Builder (RSK-019). Perubahan sifat struktur menyentuh OS-LOOP-002 1.2, jadi memerlukan CR.

## Usulan Claude 2026-12-23 22:20 (menunggu PO)

- Hadiah tujuh hari khusus pemain baru, sekali per akun, meningkat sampai hari ke-7. Hari yang terlewat tidak mengulang dari awal, karena sebagian pemain hanya aktif di akhir pekan. Klaim setelah satu pekerjaan, bukan hanya membuka bot.
- Temuan server (Bab 23) sebagai padanan rebutan kartu Shoob, dengan isi yang langsung berguna: bahan setingkat hasil dasar milik profesi acak yang boleh dijual atau dipakai, dan sesekali barang langka. Menyentuh GAME-907 dan GAME-918 (keduanya USULAN) serta jatah ketat GAME-901.
- Alat pinjaman pemula untuk G5: quest pemula meminjamkan satu perlengkapan atau struktur setingkat hasil dasar sesuai profesi, sekali per akun, beberapa kali pakai, tidak dapat dijual, diperbaiki atau dipakai untuk pekerjaan lanjutan. Builder menerima bahan sebagai gantinya. Setelah habis, pemain membeli dari Builder atau Blacksmith. Aturan harga dan jatah barang bot (GAME-538–540) tidak berubah.
- Cara mengambil temuan: kemunculan menampilkan tier dan kode dalam gambar, lalu pemain mengirim kode lewat slash command. Kode benar pertama menang, kode salah tidak mendapat apa-apa dan boleh dicoba lagi. Isi chat tetap tidak dibaca (GAME-902). Kode di gambar menyulitkan salin-tempel, tetapi tidak menghentikan pembaca gambar otomatis.
- Isi temuan tambahan: potret Onee-sama, koleksi hiasan bertier dan bernomor seri per potret, tampil di profil situs, tier tinggi beranimasi, tanpa efek pada kerja atau ekonomi produksi. Dapat dijual lewat lelang, sehingga ikut mengisi G3. Biaya: ilustrasi dan animasi dibuat lokal (RULEBOOK §10.5). Risiko: pengumpulan potret mengalahkan profesi, sehingga jumlahnya dibatasi `JATAH_TEMUAN_SERVER` dan `JATAH_TEMUAN_PEMAIN`.
- Untuk G6: bengkel dan tambang menjadi tempat permanen milik pemain. Yang aus adalah bagian buatan Builder di dalamnya, yaitu tungku untuk bengkel dan penyangga untuk tambang. Graf, bahan dan aturan keausan tetap; yang berubah adalah wujud struktur. Setiap Miner dan Blacksmith baru mendapat tempat dasar dengan bagian tua, sehingga alat pinjaman G5 untuk dua profesi ini menyatu di sini. Jewelcraft dan Alchemy tetap memakai alat tua.
- Tier bengkel (ide PO): Builder menaikkan tier, dan tier membuka hasil yang lebih baik. Bertumpuk dengan tingkat keahlian yang sudah membatasi hasil lanjutan (GAME-459), jadi diusulkan menyusul bersama rumah. Pekerjaan tidak boleh mensyaratkan housing (GAME-162, GAME-245).

## Barang yang aus per profesi (usulan, rinciannya dibahas nanti)

PO menyukai arah bengkel permanen dengan tungku yang diganti (22:25). Batas dari graf 0.2: barang yang aus dibuat profesi lain, supaya tidak ada yang mencukupi dirinya sendiri. Palu buatan Blacksmith untuk Blacksmith melanggar batas ini, jadi palu cukup menjadi tampilan.

| Profesi | Barang yang aus | Pembuat |
|---|---|---|
| Miner | Penyangga tambang | Builder |
| Blacksmith | Tungku | Builder |
| Jewelcraft | Kikir dan pengasah | Blacksmith |
| Alchemy | Kuali atau penyuling | Blacksmith |
| Builder | Tidak ada pada graf saat ini, hanya menghabiskan bahan | — |

## Daftar rilis pertama (keadaan 2026-12-23 22:38, dikunci di Phase 4)

Dipilih atau disetujui PO malam ini:

- Masuk: pasar antarpemain sebagai inti, kejadian acak saat bekerja, potret Onee-sama sebagai easter egg, hadiah tujuh hari pemain baru yang tidak hangus.
- Menyusul: produk spesialti, perbaikan alat, quest mingguan, lelang, kalender login 31 hari. Lelang menyusul mengubah keputusan OQ-013 (halaman lelang di situs MVP). Register diperbarui saat Phase 4.

Masih usulan Claude:

- Masuk: lima profesi dengan seluruh cabang, ujian level 25 dan pekerjaan lanjutan tingkat 1, quest pemula dan harian, barang bot, permintaan barang dan pemberitahuan laku (G1), temuan dengan kode. Untuk hadiah tujuh hari: klaim setelah satu pekerjaan dan sekali per akun (PO menyebut login, syarat pekerjaan belum dinilai).
- Menyusul: ujian level 50 ke atas, boss, Mahakarya, ekspedisi, rumah dan pencurian, tier bengkel, pernikahan, event musiman, koleksi achievement, hadiah ulang tahun.
- Pertukaran langsung di luar pasar (Bab 15): belum dibahas. "Trade antar pemain" dari PO dibaca sebagai jual beli lewat pasar.

Sudah diputuskan sebelumnya: situs pemain dan panel admin (OQ-013, OQ-007), penyeimbang profesi (OQ-016), `work` dan energi (OQ-037), gambling menyusul (OQ-006).

Pemain yang mencapai level 50 sebelum ujian berikutnya tersedia tetap mengumpulkan EXP tertahan (GAME-450).

## Unsur petualangan (PO memilih kejadian saat bekerja, 2026-12-23 22:28)

- Kejadian saat bekerja (diusulkan untuk rilis pertama): pekerjaan profesi sesekali memunculkan cerita pendek dengan dua pilihan, aman atau berisiko. Tanpa command, senjata, energi atau jenis barang baru. Hasil berisiko tidak boleh menghapus hasil kerja yang sudah dibayar. Besaran di Phase 7.
- Kata "work" dari PO dibaca sebagai semua pekerjaan profesi, termasuk command `work`. Pada `work`, kejadian tidak memberi uang tambahan sebelum diuji di Phase 7 (RSK-002).
- Ekspedisi (diusulkan menyusul bersama boss): perjalanan yang bekalnya barang buatan kelima profesi, sama seperti pasokan boss GAME-933, sehingga tidak memerlukan pedang atau status tempur. Boss menjadi ujung perjalanan.
- Batas keduanya: hadiah tidak menggantikan bahan Miner atau pemasok lain (RSK-018).

## Penyederhanaan (pemangkasan disetujui PO sebagai arah, 2026-12-23 22:31)

Arahan PO 22:29 menjadi saringan daftar rilis pertama. Loop satu kalimat: kerja, dapat barang, jual atau pakai, alat aus, beli lagi dari teman. Fitur yang tidak memperkuat kalimat itu menyusul.

- Dipindah ke Menyusul: produk spesialti dengan lima efek sementara, dan quest mingguan. Akibatnya barang langka berefek belum punya sumber (G3).
- Disederhanakan: alat yang habis langsung diganti baru. Perbaikan mandiri dan perbaikan oleh profesi (GAME-164–180, CR-001) menyusul.
- Kejadian saat bekerja: setiap pilihan memberi petunjuk yang bisa dipelajari, supaya pemain menebak dengan alasan, bukan melempar koin.
- Potret Onee-sama (arah PO 22:31): easter egg yang sangat langka, pajangan tanpa stat, tidak dilelang di versi pertama. Menggantikan usulan potret sebagai isi lelang di atas.
- Akibat gabungan: lelang tidak memiliki barang di versi pertama, sehingga PO memilih lelang menyusul (22:33).

## Hadiah login (arah PO 2026-12-23 22:35–22:37)

- Tujuh hari pemain baru: hari yang terlewat menunda hadiah berikutnya tanpa menghanguskannya. Tujuannya menambah modal awal pemain baru. Lihat G4 untuk dampak ekonominya.
- Kalender 31 hari: update berikutnya, hadiah sesuai yang tertera di kalender.

```text
OPEN QUESTION: Pada kalender 31 hari, apakah hadiah hari yang terlewat hangus atau hanya tertunda?
Context : Transkrip PO 22:35 dapat berarti keduanya. ID OQ diberikan saat dipindahkan ke register.
Blocking: Tidak. Kalender menyusul setelah rilis pertama.
Options : Hangus, lalu pemain menerima hadiah tanggal berikutnya; atau tertunda seperti hadiah tujuh hari.
Impact  : Hangus mendorong masuk setiap hari tetapi merugikan pemain akhir pekan. Tertunda lebih ramah, tetapi kalender dapat melewati akhir bulan.
```

## Uji 4 minggu (arah PO 2026-12-23 22:41–22:45)

Bahan untuk OQ-023 dan Test Strategy (Phase 15).

- PO (lewat suara): "kalau ketemu bug di pertengahan jalan, jadi semua bug saya rasa akan dicatat dulu. Jadi nggak langsung diperbaiki di tempat ya. Semua bug yang dicatat akan dimulai diperbaiki pada akhir periode pengetesan."
- Disetujui PO (transkrip 22:44 "saya sepakat dengan 2 tambahan itu", ditegaskan 22:45): pengecualian untuk bug darurat, yaitu uang atau barang berlipat atau hilang, dan permainan tidak bisa dijalankan. Bug seperti ini merusak data uji sehingga ditangani segera, minimal dengan mematikan fiturnya sementara.
- Disetujui PO (sama): setelah semua bug diperbaiki, uji ulang 2 minggu. Bila muncul bug berat baru, diperbaiki lalu diuji ulang 2 minggu lagi. Bug ringan cukup diperbaiki dan dicek.
- Akibat pada Charter: kriteria "nol bug terbuka pada akhir periode uji 4 minggu" tidak bisa terpenuhi bila perbaikan baru dimulai setelahnya. Penilaian perlu pindah ke akhir uji ulang. OS-CHT-001 sudah 1.0, jadi perlu CR.
- Usulan susunan: minggu 1 pemain baru, minggu 2 ujian level 25 (GAME-462), minggu 3 mencari celah, minggu 4 bermain bebas. Sekitar 10 pemain, minimal 2 per profesi (OQ-019). Tidak ada fitur baru selama uji.
- Belum dibahas: apakah data pemain dihapus setelah uji, dan cara mengukur keseruan.

Tampilan website: mulai dibahas PO 2026-12-24, lihat `docs/01-product/website-layout-notes.md`.

## Admin panel (arah PO 2026-12-23 22:44–22:45)

- PO (transkrip panggilan 22:44): "admin panel yang bisa mengatur keseluruhan fitur. Jadi ketika kalau ada bug-bug [...] fiturnya bisa langsung kita matiin dengan cepat. Tanpa harus mematikan keseluruhan fitur. [...] di admin panel itu statistik tercatat dengan lengkap. Kayak misalkan seorang player berapa kali melakukan work seumur hidupnya [...] Berapa revenue uang yang dihasilkan oleh player, duit yang di-generate, perputaran ekonomi, terus juga inflasi uang [...] semua angka sebisa mungkin secara detail itu tercatat di admin panel."
- PO (22:45, lewat suara): "Setiap langkah player, berapa yang online, berapa yang offline, semua yang berhubungan dengan angka, setiap langkah player yang dilakukan, itu semua saya pengen ada catatannya. Jadi ketika di audit, ada log-nya, semua bisa kita tracing dengan mudah. [...] bahkan kecurangan-kecurangan yang mungkin dilakukan oleh para administrator [...] Itu juga tetap bisa ter-track ya."

Yang sudah tercakup di OQ-007: panel kesehatan ekonomi, statistik pemain, riwayat ledger per pemain, log aktivitas staff dan owner, alasan wajib dan konfirmasi dua langkah.

Catatan untuk review (Claude):

- **A1. Bertentangan dengan OQ-007.** Kill switch per fitur sebelumnya ditunda dan hanya boleh menyusul lewat CR (juga Bab 21). Permintaan PO memindahkannya ke MVP, jadi perlu CR.
- **A2. Fitur yang dimatikan perlu aturan.** Tentukan nasib barang di pasar, energi, jeda dan hadiah harian selama fitur mati, supaya mematikan fitur tidak merugikan pemain.
- **A3. Online dan offline.** Status online Discord memerlukan izin khusus (presence intent) dan tidak berarti orang itu bermain. Usulan: hitung pemain aktif dari aksi terakhirnya, misalnya hari ini dan minggu ini.
- **A4. Cakupan log.** Catat setiap aksi permainan, termasuk yang ditolak, dengan waktu, server, dan perubahan nilai. Isi chat dan suara tetap tidak dicatat (GAME-902). Masa simpan dan hak data pemain mengikuti OQ-009a (Phase 9).
- **A5. Log admin.** Tidak dapat diubah atau dihapus lewat panel oleh siapa pun, termasuk owner. Pemegang akses langsung ke basis data masih bisa mengubahnya, jadi perlindungannya dirancang di Phase 9.
- **A6. Dicatat sejak hari pertama.** Statistik seumur hidup tidak dapat dilengkapi mundur bila pencatatan terlambat. Rancang di Phase 6.

## Halaman hak akses staf (arah PO 2026-12-24 18:56–18:58)

- PO (18:56): "mungkin kita juga harus membahas hak akses kepada bawahan saya bila suatu saat nanti saya punya staff untuk mengurus bot ini"
- PO (18:58): "Ok untuk saat ini saya setuju dengan hak akses stafnya, halamannya perlu dicatat untuk ditambahkan ke dalam administrator panel di webnya nanti"

Admin panel di web perlu satu halaman hak akses staf. Rincian izin dikunci di Phase 9. Yang disetujui PO untuk saat ini:

| Peran | Akses |
|---|---|
| Owner | Penuh, termasuk mengatur anggaran quest, mengangkat staf dan mematikan fitur |
| Pengelola event | Membuat quest dengan jatah hadiah kecil per minggu. Di atas jatah perlu persetujuan Owner |
| Moderator | Melihat log pemain dan membekukan akun sementara. Ban permanen tetap keputusan Owner |

- Semua staf tidak dapat menambah uang atau barang langsung ke akun siapa pun, dan tidak dapat mengubah atau menghapus log, termasuk log tindakannya sendiri. Owner dapat mencabut akses kapan saja.
- Versi pertama cukup berisi peran Owner, dengan sistem yang siap menerima peran lain.
- Disetujui PO (18:59): bila pemain kehilangan barang karena bug, staf hanya mengajukan penggantian dan Owner yang menyetujui. Lihat bagian keluhan pemain di bawah.
- Usulan isi halaman (Claude): daftar staf dan perannya, tombol angkat dan cabut, sisa jatah hadiah mingguan, antrean persetujuan, serta riwayat perubahan akses.

Catatan untuk review (Claude):

- **A7. Koreksi saldo oleh staf.** GAME-802 dan Catatan Keputusan OQ-007 mengizinkan staf berwenang mengoreksi saldo dan persediaan, sedangkan arah baru melarang staf menambah uang atau barang langsung. Perlu ditegaskan bahwa koreksi hanya dijalankan atau disetujui Owner.
- **A8. Jatah pengelola event.** Diputuskan PO (19:07): terpisah dari anggaran mingguan Owner. Akibatnya uang baru per minggu adalah jumlah kedua jatah, jadi jatah event tetap perlu batas sendiri dan ikut dihitung di simulasi Phase 7. Jeda dan batas hadiahnya diputuskan 19:10, lihat bagian jatah event di bawah.
- **A9. Ban permanen.** Diputuskan PO (19:07): hukuman terberat untuk pelanggaran paling parah, dan barang jualan akun itu ditarik dari pasar. Rincian di bagian sanksi di bawah.

## Keluhan pemain dan persetujuan penggantian (arah PO 2026-12-24 18:59)

- PO (18:59): "Terkait keluhan player, staf hanya mengajukan, approval terakhir tetap dari saya, perlu juga menu untuk staff isi keluhannya apa, dan di saya ada notifikasi approval request dari staff terkait penggantian barang hilang milik player tersebut, supaya saya managenya juga mudah untuk approvalnya"

Dua tambahan untuk admin panel:

1. Menu bagi staf untuk mengisi keluhan pemain dan mengajukan penggantian.
2. Notifikasi bagi Owner untuk setiap pengajuan, dengan persetujuan akhir di tangan Owner.

- PO (19:03): "Untuk fitur form keluhan saya setuju, sedangkan notifikasi, saya rasa utamanya tetap di web saja, notifikasi lewat dm discord tetap bisa namun opsional, terkadang saya tidak ingin DM discord saya terlalu ramai, jadi buat seting agar hal tersebut bisa di on off sesuka saya"

Alur yang disetujui PO (19:03):

1. Staf mengisi formulir: nama pemain, barang yang hilang, waktu kejadian dan ceritanya.
2. Sistem melampirkan log pemain di sekitar waktu itu.
3. Owner mendapat notifikasi dengan pilihan setujui, tolak atau minta info tambahan.
4. Bila disetujui, sistem mengirim barangnya, memberi tahu pemain dan mencatat semuanya di log.

Notifikasi utama ada di panel web. DM Discord bersifat opsional dan dapat dinyalakan atau dimatikan Owner kapan saja lewat pengaturan.

Usulan Claude, belum ditanggapi PO:

- DM Discord mati sejak awal sampai Owner menyalakannya. Mematikannya tidak menghapus pengajuan dari daftar di web.
- Penolakan disertai alasan.
- Satu kehilangan hanya dapat diganti sekali (GAME-813). Panel memberi tanda bila pemain atau kejadian yang sama sudah pernah diajukan. Pengiriman barang dicatat sebagai entri kompensasi (GAME-811).

Jalur keluhan (diputuskan PO 19:07): pemain bercerita lewat perintah bot, keluhan masuk ke Moderator untuk ditinjau, lalu Moderator menaikkan kasusnya ke Owner untuk persetujuan pengembalian barang.

- PO (19:07): "Keluhan pemain masuk lewat cerita dari perintah bot, yang mana hal itu akan masuk ke moderator untuk ditinjau, setelah itu moderator menaikan casenya ke saya untuk approval pengembalian itemnya"
- Selama belum ada Moderator, keluhan langsung masuk ke Owner (usulan Claude).

Catatan cakupan (Claude): versi pertama hanya berisi peran Owner, jadi menu staf dan notifikasinya baru terpakai saat ada staf. Masuk MVP atau menyusul diputuskan di Phase 4.

## Jatah event dan sanksi akun (arah PO 2026-12-24 19:07)

- PO: "Jatah hadiah pengelola event saya rasa dibedakan dengan jatah mingguan saya, untuk event ini paling perlu lebih diatur untuk jedanya setiap berapa lama"
- PO: "Saya sepakat tentang akun yang terkena Ban permanen ini, ini merupakan hukuman terberat untuk pelanggaran paling parah, normalnya player akan dikenakan freeze account saja dengan jeda waktu tertentu dan masih bisa di appeal untuk pemulihan dari status freeze"

Yang diputuskan:

- Sanksi normal adalah freeze akun selama waktu tertentu, dan pemain dapat mengajukan banding untuk dipulihkan.
- Ban permanen hanya untuk pelanggaran paling parah. Barang jualan akun itu ditarik dari pasar. Bila nanti ada lelang, uang penawarnya dikembalikan.

Diputuskan PO (19:10):

- PO: "Jeda waktu eventnya saya rasa cocok di 2 minggu sekali, bila nanti dirasa terlalu cepat atau terlalu lambat, mungkin pengaturan waktunya tetap bisa diatur manual oleh saya selaku bot owner"
- PO: "Saya sepakat dengan batas total hadiah event ini, sebisa mungkin saya tidak ingin inflasi ekonomi terlalu besar"
- PO: "Terkait Banding akun yang di freeze saya sepakat seperti itu"
- Event berhadiah paling cepat 2 minggu sekali, dihitung dari akhir event sebelumnya. Admin panel perlu pengaturan jeda event yang hanya dapat diubah Owner.
- Setiap event punya batas total hadiah yang ditetapkan Owner. Angkanya dicari lewat simulasi Phase 7.
- Banding diajukan lewat perintah bot yang tetap dapat dipakai saat akun beku. Moderator yang membekukan tidak meninjau bandingnya. Selama moderator baru satu, banding langsung ke Owner.

Lama freeze, diputuskan PO (19:12): "Lama pembekuan akun saya sepakat dengan usulanmu"

| Pelanggaran terbukti | Sanksi |
|---|---|
| Pertama | Freeze 1 hari |
| Kedua | Freeze 7 hari |
| Ketiga | Freeze 30 hari |
| Setelah itu | Naik ke Owner untuk dipertimbangkan ban permanen |

Pelanggaran paling parah, misalnya sengaja menggandakan uang lewat bug, dapat langsung dibawa ke Owner tanpa melewati urutan ini.

Catatan untuk review (Claude):

- **A10. Jeda event dan OQ-007.** Catatan Keputusan OQ-007 menyatakan angka ekonomi hanya berubah lewat CR. Perlu ditegaskan bahwa jeda event adalah pengaturan operasional yang boleh diubah Owner di panel. Usulan: perubahan berlaku mulai event berikutnya dan tercatat di log admin.

## Lingkup versi pertama (pembahasan 2026-12-31)

Bagian ini memperbarui daftar 2026-12-23 di atas bila keduanya berbeda. Isinya masih bahan mentah sampai Phase 4 membuat OS-MVP-001. Daftar ini berasal dari pembahasan PO di chat proyek dan dicatat menurut ringkasan Claude. Kutipan hanya dicantumkan bila teks asli PO tersedia.

### Arahan PO (verbatim)

- 13:15 (UTC+9): "Ok 4 fitur besar itu bisa menyusul tapi tetap kita kerjakan sedikit sedikit, saya mau fokus ke Builder lagi, kalo furnitur sepi pembeli saya rasa perlu di tambahkan lagi corenya yang orang pasti beli barang di Builder,"
- 14:47: "Ok saya setuju, silahkan dilanjutkan" (lapak dagang dan perlengkapan kerja untuk kelima profesi)
- 14:54: "oke saya setuju dengan 3 ide tersebut, untuk tingkat kesulitan sendiri saya serahkan kepadamu simulasinya, yang saya pikirkan adalah, player yang sudah mempersiapkan dengan baik sebelum melawan boss itu baiknya lebih dimudahkan untuk menang, karna itu rumus dasar RPG, banyak orang yang farming dulu sebelum lawan boss agar bossnya lebih mudah dikalahkan bukan?"
- 14:55: "Saya setuju dengan batas levelnya"
- 15:06: "Ok saya setuju dengan web versi pertama, Pada landing page juga saya mau tetap ada penjelasan how to play, invite bot to server, login"
- 15:10: "Ok saya setuju dengan rekomendasimu, hanya server yang saya setujui yang bisa mengundang bot, lalu terkait panel admin juga saya setuju, itu memang wajib ada"
- 15:20, di thread penilaian Gate 2: "[...] terkait perlengkapan kerja bisa dilanjut, lapak dagang kalau memang tidak efektif, tidak perlu di implementasikan"
- 15:33: "CR-011 saya setuju, terkait kemah mungkin perlu didesain ulang kegunaan utamanya agar tetap laku terjual"
- 15:36, atas usulan kemah memberi peluang hasil tambahan saat menang dan menyelamatkan sebagian bekal saat kalah: "Ok saya sepakat, coba simulasikan agar kemah ini tidak terasa terlalu OP bonusnya dan tidak melukai penjualan profesi lain"
- 15:50, atas enam pertanyaan lingkup rilis pertama: "Hmm, nomor 4 ya, itu memang bisa bikin ramai, tapi bener bener nambah kerjaan pemain, pemain yang cuma mau main chill sendirian jadi berasa ketinggalan, fitur ini bener bener pedang bermata dua sebenernya, well untuk saat ini saya rasa tidak apa dan melihat reaksi playernya dulu baru disesuaikan, untuk hal lainnya saya oke saja". Dibaca sebagai: temuan menyusul, hal lain dan CR-012 disetujui.
- 15:50: "Terkait simulasi kemah, lolos tapi masih rapuh kah, saya rasa perlu ditingkatkan sedikit lagi agar tidak terlalu rapuh"

### Permainan

| Hal | Versi pertama | Menyusul |
|---|---|---|
| Sistem besar | — | Boss, Mahakarya, pernikahan, rumah dan pencurian. Tetap dicicil. |
| Level profesi | Sampai level 50, dengan satu ujian di level 25. Kelebihan EXP disimpan. | Ujian level 50 dan tingkat sesudahnya |
| Barang graf | Sampai lanjutan tingkat 1, akibat batas level (GAME-448, GAME-460) | Lanjutan tingkat 2 dan 3 |
| Builder | Perlengkapan kerja (kit) untuk kelima profesi, menurut hasil [TASK-050](../ai/tasks/TASK-050-simulasi-lapak-dan-perlengkapan.md). Lapak dagang tidak dibuat. Aturannya masuk GDD 1.7 lewat [CR-011](../15-change-requests/CR-011-perlengkapan-kerja-lima-profesi.md) | Kemah untuk boss |
| Lainnya | — | Lelang, produk khas profesi, perbaikan alat dan quest mingguan |

### Website dan panel admin

- **Halaman pemain versi pertama:**
  - Landing page: sambutan, cara bermain, tombol undang bot ke server dan login Discord.
  - Beranda: energi, hadiah dan barang yang laku.
  - Pasar dan papan permintaan.
  - Tas: lihat, jual dan kunci barang.
  - Profil sederhana dan pencarian pemain.
  - Toko: barang dasar dari bot dan sedikit kosmetik.
- **Panel admin versi pertama:** ringkasan ekonomi, data pemain, log semua aktivitas, tombol mematikan fitur, quest dari pemilik, keluhan dan sanksi, koreksi uang dan barang pemain, riwayat uang per pemain, pembekuan akun, dan halaman pengaturan. PO menyebut empat fungsi terakhir wajib ada.
- **Undangan bot selama masa uji:** pengundang harus pemilik server, dan servernya sudah disetujui PO di panel admin. Selain itu bot memberi pesan lalu keluar dari server. Alur yang diusulkan: pemain menekan tombol di website, login Discord, lalu akunnya dicocokkan dengan pemilik server. Pemeriksaan ini dibuat sendiri karena Discord hanya menyediakan pilihan bot publik atau privat. Persetujuan server adalah fungsi panel baru yang belum ada di OQ-007 dan SRS.
- **Menyusul:** papan peringkat dan musim, dinding aktivitas dan pertemanan, kosmetik musiman, tema dan banner, pajangan barang langka, halaman lelang, dan halaman hak akses staf.

### Rancangan fitur yang menyusul

- **Pernikahan, momen berdua:** sekali sehari, kedua pasangan memilih jawaban tanpa melihat pilihan pasangannya. Jawaban sama memberi EXP pernikahan lebih banyak, dan jawaban berbeda tetap memberi sedikit.
- **Pernikahan, upacara di chat:** teman menekan tombol untuk memberi restu, dan namanya tersimpan di halaman pernikahan. Ini hanya gengsi, tanpa manfaat ekonomi.
- **Boss:** pertarungan tiga babak dengan petunjuk, boss yang berganti tiap minggu, dan kemah dari Builder. Persiapan yang baik harus jelas memudahkan kemenangan. Angkanya diuji di [TASK-051](../ai/tasks/TASK-051-simulasi-kesulitan-boss.md). Kegunaan kemah didesain ulang atas arahan PO (15:33) dan diuji di [TASK-053](../ai/tasks/TASK-053-simulasi-ulang-kemah.md).

### Yang perlu diselesaikan di Phase 4 (catatan Claude)

1. **Latihan dan pameran tidak dapat dipakai di versi pertama.** Keduanya mensyaratkan barang lanjutan tingkat 3 (GAME-184, GAME-776). Pilihannya menyusul, atau syaratnya diubah lewat CR.
2. **Panel admin melampaui OQ-007.** Tombol mematikan fitur ditunda oleh OQ-007 dan hanya boleh masuk lewat CR (A1 di atas). Quest dari pemilik dan persetujuan server juga belum disebut OQ-007.
3. **Halaman hak akses staf menyusul, sedangkan OQ-007 memasukkan peran staf ke MVP (FR-147).** Versi pertama dapat hanya memakai peran Owner, tetapi pemeriksaan hak akses di server tetap wajib.
4. **Halaman lelang menyusul, sedangkan OQ-013 memasukkannya ke situs MVP.** Register diperbarui saat Phase 4.
5. **Perbaikan alat menyusul, sedangkan GDD mengandalkannya.** Umur alat tanpa perbaikan perlu ditetapkan supaya alat tidak lebih cepat habis. PO menolak alat yang lebih cepat aus.
6. **Rancangan pernikahan dan boss di atas belum ada di GDD.** Penambahannya memerlukan CR setelah Gate 2.
7. **Batas level mengikuti masa uji.** Level 50 tercapai sekitar minggu ke-4 (GAME-462), sama dengan lama uji. Pemain tercepat dapat mencapai batas sebelum uji selesai.
8. **Undangan bot tetap tunduk pada batas fase.** Bot tidak dibuka ke server publik sebelum Phase 9 selesai, dan pemain Phase 14–15 dibatasi pada kelompok penguji (RULEBOOK §3).
