# CR-016 · Aplikasi Owner terpisah dari situs

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-016 |
| Tanggal Diajukan | 2026-12-31 |
| Pengaju | PO, ditulis Claude |
| Kelas | Major. Lingkup rilis pertama yang dibekukan di Gate 3 berubah, dan Tauri menambah teknologi di luar RULEBOOK §1. |
| Requested Change | Semua fungsi yang memerlukan hak Owner pindah dari situs ke aplikasi Windows. Situs hanya memuat halaman pemain. Panel staf di situs menyusul setelah rilis pertama. Aplikasi Owner memerlukan login Discord dan PIN. |
| Reason | PO (17:01): "Bagaimana kalau dashboard Master Administrator dipisah dari website, dan dibuat aplikasi executable seperti dashboard ini? saya rasa ini akan menjadi jalur security sendiri, jadi di website hanya ada panel untuk staff". PO (17:03): "Ok ini bagus, seluruh rangkaian yang butuh privilege adminstrator dari bot owner dipisahkan ke program executable diluar dari website, kerugian itu saya pahami, karna pada dasarnya security memang selalu merepotkan". PO (17:07): "Ok, lalu kalau bisa ditambahkan layer security tambahan seperti Pin untuk masuk, dan apakah panel admin itu tetap perlu login Akun Discord saya selaku pemilik bot?" PO (17:08): "ok saya setuju dengan ini, aplikasi executablenya juga buat seringan mungkin, kalau bisa dibawah 10MB". |
| Affected Systems | Situs, layanan admin baru, aplikasi Windows dan Docker Compose. |
| Affected Documents | OS-CHT-001, OS-MVP-001, OS-MVP-002, OS-SRS-001, OS-RTM-001, OS-SRS-002, OS-OQ-001 (OQ-007 dan OQ-013), OS-UX-004, OS-ARC-001, OS-ARC-002 dan RULEBOOK §1. |
| Affected Requirements | FR-005, FR-006, FR-143 sampai FR-155, FR-158, SEC-002 dan SEC-003. SEC-010, SEC-011 dan NFR-012 baru. Isi fungsinya tidak berubah. |
| Database Impact | Hash PIN, hitungan salah dan waktu kunci disimpan di PostgreSQL. Bentuknya dirancang di Phase 6. Hak akun basis data untuk situs dinilai di Phase 6 dan 9. |
| Economy Impact | Tidak ada. |
| Security Impact | Fungsi Owner tidak lagi dapat dicapai dari internet. Izin, dua konfirmasi dan audit tetap diperiksa server. |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Belum ada rilis. Pemain tidak merasakan perubahan. |
| Decision | Approved |
| Decision Date | 2026-12-31 |
| Decision Rationale | PO memilih "Sahkan dan masukkan ke main" pada kartu Gate 4, 2026-12-31 23:28 UTC+9. Kartu itu menyebut isi CR ini dalam daftar yang disahkan. |
| Related ADR | ADR-016 |
| Implemented In | Dokumen pada 2026-12-31: Charter 1.2, OS-MVP-001 dan OS-MVP-002 1.1, SRS dan RTM 1.4, OS-SRS-002 1.3, OS-OQ-001, RULEBOOK §1. OS-UX-004 menyusul dari cabang Phase 10. Belum ada implementasi. |

## Pembagian fungsi

| Fungsi | Rilis pertama | Setelah ada staf |
|---|---|---|
| Ringkasan ekonomi, pengaturan, maintenance, tombol fitur, persetujuan server, quest Onee-sama | Aplikasi Owner | Aplikasi Owner. Event manager mengurus quest dalam jatahnya di situs |
| Koreksi uang dan barang | Aplikasi Owner | Staf mengajukan di situs, Owner menyetujui di aplikasi |
| Keluhan, pembekuan dan sanksi | Aplikasi Owner | Moderator bekerja di situs. Blokir permanen tetap di aplikasi |
| Peran staf dan riwayat tindakan | Riwayat di aplikasi Owner | Peran diatur Owner di aplikasi |
| Panel staf di situs | Tidak dibuat | Dibuat lewat pekerjaan tersendiri |

PO sepakat bahwa panel staf menyusul (2026-12-31 19:58). Rilis pertama hanya memiliki peran Owner (CR-012), sehingga panel staf belum memiliki pemakai.

## Teks usulan

Pada OS-SRS-001, "Web admin" untuk fungsi Owner diganti "aplikasi Owner". Kriteria pertama FR-143 menjadi:

- GIVEN Owner masuk ke aplikasi Owner WHEN Owner membuka dashboard THEN panel kesehatan ekonomi tersedia tanpa mengubah nilai pemain.

**SEC-010 · Fungsi Owner tertutup dari internet** (Must, MVP). Sistem hanya melayani fungsi Owner lewat layanan admin yang tidak dapat dicapai dari alamat publik.

- GIVEN alamat publik situs dan sesi Owner yang sah WHEN setiap halaman dan aksi Owner diminta lewat alamat itu THEN tidak ada data yang dikirim dan tidak ada nilai yang berubah.
- GIVEN perangkat di luar laptop, atau di luar jaringan pribadi setelah pindah ke AWS WHEN perangkat menghubungi porta layanan admin THEN koneksi tidak terbentuk.
- GIVEN aplikasi berjalan tanpa login, dengan akun pemain, atau dengan sesi yang berakhir (uji terpisah) WHEN fungsi Owner diminta langsung ke layanan THEN permintaan ditolak menurut SEC-002 dan SEC-003.
- GIVEN halaman dari situs lain dibuka di laptop yang sama saat sesi Owner aktif WHEN halaman itu mengirim permintaan ke layanan admin THEN permintaan ditolak tanpa perubahan.
- GIVEN berkas aplikasi yang sudah terpasang WHEN isinya diperiksa THEN tidak ada kata sandi basis data, token bot atau rahasia login.

**SEC-011 · PIN aplikasi Owner** (Must, MVP). Layanan admin mensyaratkan login Discord akun Owner dan PIN yang benar. Angka berikut usulan dan dikunci di Phase 9.

| Hal | Usulan |
|---|---|
| Panjang | Minimal 6 angka |
| Diminta saat | Aplikasi dibuka, setelah 10 menit tidak dipakai, dan pada konfirmasi kedua tindakan berat |
| Tindakan berat | Koreksi uang atau barang dan blokir permanen |
| Salah 5 kali berturut-turut | Terkunci 15 menit dan Owner diberi tahu lewat DM |
| Penyimpanan | Hash lambat dengan garam acak, hanya di server |
| Lupa PIN | Diatur ulang lewat perintah di mesin server, tercatat di audit dan diberitahukan lewat DM |

Untuk tindakan berat, PIN menjadi cara memberi konfirmasi kedua FR-006, bukan langkah ketiga:

1. Owner mengisi alasan, memeriksa sasaran serta jumlahnya, lalu memberi konfirmasi pertama.
2. Layar terakhir menampilkan ringkasan yang sama. Owner memasukkan PIN, dan itu menjadi konfirmasi kedua.

Tindakan lain memakai dua konfirmasi biasa tanpa PIN.

- GIVEN login Discord Owner yang sah tanpa PIN, atau PIN benar dengan akun Discord lain (uji terpisah) WHEN fungsi Owner diminta langsung ke layanan THEN permintaan ditolak tanpa data atau perubahan.
- GIVEN sesi yang sudah dibuka dengan PIN WHEN tidak ada tindakan Owner selama 10 menit THEN permintaan berikutnya ditolak sampai PIN dimasukkan lagi. Pembaruan layar otomatis tidak dihitung sebagai tindakan.
- GIVEN empat PIN salah berturut-turut WHEN PIN kelima juga salah THEN layanan menolak semua PIN selama 15 menit menurut waktu basis data, termasuk PIN benar dan setelah layanan dimulai ulang. Satu DM dikirim.
- GIVEN konfirmasi pertama tindakan berat sudah sah WHEN konfirmasi kedua dikirim tanpa PIN atau dengan PIN salah THEN tidak ada nilai atau hak yang berubah. Dengan PIN benar, tindakan berlaku sekali menurut FR-006 dan SEC-004.
- GIVEN PIN diatur ulang di mesin server WHEN perintah selesai THEN PIN lama dan semua sesi Owner tidak berlaku, dan audit mencatatnya. PIN tidak pernah tampil di log atau audit.

**NFR-012 · Ukuran aplikasi Owner** (MVP). Berkas `.exe` dan pemasangnya masing-masing di bawah 10 MB (10.000.000 byte). WebView2 bawaan Windows tidak dihitung dan tidak dibawa di dalam pemasang.

- GIVEN pembangunan rilis selesai WHEN ukuran `.exe` atau pemasangnya mencapai 10.000.000 byte THEN pembangunan gagal dan berkas tidak diterbitkan. Ukuran keduanya dicatat pada setiap pembangunan.

## Biaya

| | Tambahan |
|---|---|
| Memori server | Target 100 MB, batas keras 192 MB. Contoh kosong terukur 70 MB sekali di mesin cloud, tanpa tampilan dan kueri |
| Koneksi PostgreSQL | 3 |
| Memori jendela | Hanya saat dibuka, di laptop PO. Belum diukur |
| Biaya uang | Rp0 selama pembangunan muat dalam jatah gratis GitHub Actions. Jatah akun PO belum diperiksa |

Bila CR-014 juga disetujui, NFR-009 menambahkan batas 100 MB untuk layanan admin.

## Kerugian yang diterima PO

- Tidak ada panel dari ponsel. Saat jauh dari laptop, PO tidak dapat menyalakan maintenance atau membekukan akun.
- PIN perlu diketik beberapa kali saat bekerja lama.
- Satu program lagi untuk dibangun dan diperbarui.

## Contoh gaya

Claude hanya melihat gambar diam dari video contoh: aplikasi macOS dengan animasi pembuka, menu di kiri, tiga kartu angka, grafik batang dan cincin serta daftar pekerjaan. Gaya akhirnya ditentukan di Phase 10. PO memilih menu di kiri (OQ-139) dan meminta dashboard yang "modern dan data driven" serta menunjukkan pengaruh tiap angka (17:34). Cara menghitungnya ada di OS-ARC-001 §12.
