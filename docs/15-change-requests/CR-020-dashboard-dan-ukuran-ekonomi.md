# CR-020 · Angka dashboard, ukuran target 10% dan bonus server

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-020 |
| Tanggal Diajukan | 2026-12-31 |
| Pengaju | Claude, atas keputusan PO 2026-12-31 17:34, 17:59, 20:05 dan 20:57 UTC+9 |
| Kelas | Major. Perubahan ini menyentuh Charter dan SRS yang sudah disetujui. |
| Requested Change | (1) Dashboard Owner menampilkan barang buatan yang laku, uang di 10% pemain teratas dan perputaran antarpemain, beserta arti setiap angka. (2) Target 10% di Charter mendapat cara ukur yang pasti (OQ-022). (3) Bonus di server PO tidak masuk rilis pertama (OQ-012). |
| Reason | PO ingin dashboard yang menunjukkan "signifikansi setiap angka dan impactnya terhadap ekonomi" dan memilih "Tambahkan keduanya" untuk dua angka baru. Dua keputusan lain sudah ada di register, tetapi dokumen yang disetujui masih menyebutnya terbuka. |
| Affected Systems | Dashboard Owner, ukuran keberhasilan produk dan lingkup rilis pertama. |
| Affected Documents | OS-CHT-001, OS-MVP-001, OS-MVP-002, OS-SRS-001, OS-RTM-001, OS-SRS-002, OS-ARC-001, OS-OQ-001 dan OS-UX-005. |
| Affected Requirements | FR-143. Tidak ada ID baru. |
| Database Impact | Asal setiap unit barang harus tetap tercatat setelah tumpukan dipecah atau digabung. Saldo akun aktif pada jam pembanding juga diperlukan. Bentuk tabelnya di Phase 6. |
| Economy Impact | Tidak ada. Dashboard hanya membaca, dan tidak ada angka permainan yang berubah. |
| Security Impact | Angka baru hanya tersedia di aplikasi Owner (SEC-010). Uang di 10% pemain teratas tampil sebagai jumlah kelompok, tanpa daftar nama. |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Tidak ada. Bonus server belum pernah diumumkan kepada pemain. |
| Decision | Approved |
| Decision Date | 2027-01-01 |
| Decision Rationale | PO memilih "Sahkan dan masukkan ke main" pada kartu yang memuat isi CR ini, 2027-01-01 09:26 UTC+9. |
| Related ADR | ADR-016 |
| Implemented In | Dokumen pada 2027-01-01: Charter 1.3, OS-MVP-001 dan OS-MVP-002 1.2, SRS dan RTM 1.6, OS-SRS-002 1.4, OS-ARC-001 1.1, OS-OQ-001 dan OS-UX-005. Belum ada implementasi. |

## Teks usulan

### OS-CHT-001

| Tempat | Teks baru |
|---|---|
| Lingkup ekonomi, kalimat terakhir | "Bonus ini tidak masuk rilis pertama (OQ-012, PO 2026-12-31). Bentuk, besaran dan pencegahan penyalahgunaannya ditentukan nanti dari data uji, lewat CR Major dan simulasi." |
| Success Criteria, Produk berhasil, kriteria | "Minimal 10% dari nilai Rosa Coins yang berpindah dalam 7 hari permainan berpindah dari pemain ke pemain." |
| Success Criteria, Produk berhasil, cara mengukur | "Dashboard Owner (FR-143). Pembayaran di pasar, jual langsung dan permintaan pemain dihitung sebagai perpindahan antarpemain. Upah, hadiah dan belanja di Toko hanya masuk total. Jumlah transaksi ditampilkan sebagai pendamping (OQ-022)." |

Kriteria lama menyebut "antarprofesi atau antarpemain". Setiap perpindahan antarprofesi juga terjadi antara dua pemain, sehingga ukuran baru sudah mencakupnya.

### OS-MVP-001 dan OS-MVP-002

| Tempat | Perubahan |
|---|---|
| OS-MVP-001, Status pembekuan | Kalimat tentang fitur kandidat diganti: "Tidak ada fitur kandidat yang tersisa. Bonus di server PO ditunda (OQ-012)." |
| OS-MVP-001 §2, FR-143 | Tambahkan: "Termasuk perputaran antarpemain, barang buatan yang laku dan uang di 10% pemain teratas (CR-020), tanpa jual langsung." |
| OS-MVP-001 §6, Bonus kecil di server PO | Status menjadi "Menyusul". Alasan: "PO menunda bonus agar angkanya ditentukan dari data uji. Aksi di Discord tetap mencatat ID server." |
| OS-MVP-001 §7, kalimat terakhir | "Arsitektur tetap mencatat server asal setiap aksi di Discord, sehingga bonus dapat ditambahkan nanti." |
| OS-MVP-001 §8, Keberhasilan produk | Bukti: "Catat hasil FR-143 setiap pekan uji: nilai dan jumlah perpindahan antarpemain, nilai semua perpindahan dan persentasenya." Cara menilai: "Bandingkan dengan sasaran minimal 10% pada setiap pekan. Laporkan keempat pekan apa adanya." |
| OS-MVP-002, baris baru | "Bonus di server PO (OQ-012)". Alasan: "PO menunggu data uji supaya bonusnya adil." Syarat: "CR Major dengan simulasi dan pencegahan pindah server demi bonus (RSK-017)." |

### FR-143

Baris Sumber ditambah OQ-022, OQ-040 dan CR-020. Blok yang sudah ada tidak berubah. Tambahkan:

**Perputaran antarpemain (OQ-022)**

- GIVEN pembayaran penawaran dan permintaan pemain, upah, hadiah, belanja Toko, biaya dan kosmetik selama 7 hari permainan terakhir WHEN Owner membuka dashboard THEN persentasenya sama dengan uang yang diterima pemain dari pemain lain dibagi jumlah uang itu, uang masuk dan uang keluar. Satu pembayaran dihitung sekali. Uji penjualan dengan potongan: bagian penjual masuk pembilang dan potongannya masuk uang keluar.
- GIVEN uang sedang disisihkan, uang sisihan dikembalikan, hadiah barang gratis dan koreksi Owner WHEN Owner memeriksa persentase THEN tidak satu pun mengubah pembilang atau pembaginya.
- GIVEN pembayaran antarpemain sudah selesai WHEN Owner memeriksa dashboard THEN jumlah transaksinya tampil di samping persentase. Bila tidak ada uang yang berpindah selama periode itu, dashboard menampilkan "belum ada data".
- GIVEN pembelian dari Toko bot dan pembelian antarpemain WHEN Owner membuka riwayat uang akun terkait THEN keduanya tercatat dengan waktu, jumlah, jenis dan nomor transaksi.

**Barang buatan yang laku**

- GIVEN pemain membuat sejumlah unit selama periode dan sebagian dibeli atau diserahkan untuk permintaan pemain lain WHEN Owner memeriksa profesi pembuatnya THEN persentasenya sama dengan unit buatan periode itu yang sudah berpindah dibagi semua unit yang dibuat pada periode itu. Unit yang dijual ulang tetap dihitung sekali.
- GIVEN stok yang dibuat sebelum periode, barang Toko dan hadiah sistem WHEN semuanya terjual atau dipakai THEN persentase profesi tidak berubah. Hasilnya tidak pernah melebihi 100%.
- GIVEN unit dari beberapa produksi digabung, dipecah atau berpindah pemilik WHEN sebagian terjual THEN waktu produksi, profesi pembuat dan penyerahan pertamanya tetap dapat ditelusuri dan hasilnya sama dengan unit yang tidak pernah digabung.
- GIVEN profesi tanpa produksi selama periode dan profesi yang berproduksi tanpa penjualan WHEN Owner membandingkannya THEN yang pertama menampilkan "belum ada data" dan yang kedua nol.

**Uang di 10% pemain teratas**

- GIVEN akun aktif menurut OQ-117 dengan saldo berbeda WHEN Owner memeriksa dashboard THEN hasilnya sama dengan jumlah saldo 10% akun aktif terkaya dibagi jumlah saldo semua akun aktif. Jumlah akun teratas dibulatkan ke atas. Saldo mencakup uang bebas, beku dan yang disisihkan. Uji 10, 11 dan 20 akun aktif.
- GIVEN akun kaya yang tidak bekerja selama periode WHEN dashboard dihitung THEN akun itu tidak masuk kedua kelompok. Bila tidak ada akun aktif atau seluruh saldonya nol, dashboard menampilkan "belum ada data".
- GIVEN Owner membuka angka ini WHEN rincian tampil THEN dashboard hanya menunjukkan jumlah kelompok dan jumlah akunnya, tanpa daftar nama.

**Perubahan dan arti angka**

- GIVEN hari terakhir belum selesai WHEN dashboard membandingkan dua pekan THEN periode pembanding digeser tepat 7 hari dan berhenti pada jam yang sama. Bila pembandingnya nol, dashboard menampilkan "belum ada pembanding".
- GIVEN saldo awal dan akhir periode, uang masuk, uang keluar dan koreksi Owner WHEN dashboard memeriksanya THEN saldo akhir dikurangi saldo awal sama dengan uang masuk dikurangi uang keluar ditambah koreksi. Bila berbeda, dashboard menampilkan peringatan catatan uang di urutan pertama.
- GIVEN Owner membuka satu angka WHEN rinciannya tampil THEN dashboard menunjukkan arti, kemungkinan dampak, hal yang dapat diperiksa, cara menghitung dan waktu perhitungan. Teksnya tidak menyebut dua hal yang berubah bersamaan sebagai sebab dan akibat.
- GIVEN batas sehat suatu angka belum ditetapkan di Economy Design Document, atau datanya belum cukup WHEN dashboard dibuka THEN angka tampil tanpa penilaian. Setelah batasnya ada, dashboard memakai batas itu dan menuliskan keadaannya dengan kata.
- GIVEN uang masuk dan keluar dari beberapa jenis transaksi WHEN Owner membuka rincian THEN jumlah menurut sumber dan tujuan sama dengan totalnya. Pertumbuhan uang dan perbandingan uang keluar dengan uang masuk memakai total yang sama.
- GIVEN quest Onee-sama, maintenance, tombol fitur atau pengaturan berubah selama rentang grafik WHEN Owner membuka grafik THEN waktu perubahannya ditandai menurut audit.

### Dokumen lain

| Tempat | Perubahan |
|---|---|
| OS-SRS-001 §2 | "OQ-022 jatuh tempo sebelum G5" menjadi "OQ-022 diukur di FR-143" |
| OS-SRS-001, FR-017 dan FR-066 | Keterangan "menunggu OQ-012" menjadi "ditunda setelah rilis pertama (OQ-012)" |
| OS-RTM-001, baris dashboard | Sumber ditambah OQ-022, OQ-040 dan CR-020 |
| OS-SRS-002, UC-010 | Alternatif ditambah pembacaan ketiga angka baru |
| OS-ARC-001 §12 | Kedua angka tidak lagi berstatus usulan. Rumus barang laku memakai unit yang dibuat pada periode yang sama. Data yang diperlukan ditambah: saldo akun aktif pada jam pembanding, asal unit setelah tumpukan dipecah atau digabung, dan satu waktu hitung untuk semua sumber |
| OS-ARC-001 §8 | Rujukan ke CR-018 diperbarui dari "menunggu pengesahan" menjadi disetujui (Minor) |
| OS-UX-005 §3 | Tambahan dinyatakan disetujui |

## Batas

- Batas sehat, jumlah data minimum dan parameter lain tetap diputuskan di Phase 7. CR ini tidak menetapkannya.
- Garis 60% untuk penjualan Builder pada sketsa berasal dari simulasi dan bukan batas permainan.
- Codex memeriksa rumusnya dengan data tiruan lewat [TASK-059](../ai/tasks/TASK-059-periksa-dashboard-owner.md#hasil-diisi-pelaksana). Pada kurang dari 30 akun aktif, kelompok 10% teratas hanya berisi satu sampai tiga orang.
- Penyebutan OQ-012 di GDD dan Loop tetap berlaku sebagai catatan uji untuk bonus yang dibuat nanti.
