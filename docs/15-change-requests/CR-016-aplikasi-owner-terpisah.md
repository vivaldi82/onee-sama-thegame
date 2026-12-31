# CR-016 · Aplikasi Owner terpisah dari situs

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-016 |
| Tanggal Diajukan | 2026-12-31 |
| Pengaju | PO, ditulis Claude |
| Kelas | Major. Lingkup rilis pertama yang dibekukan di Gate 3 berubah, dan Tauri menambah teknologi di luar RULEBOOK §1. |
| Requested Change | Semua fungsi yang memerlukan hak Owner pindah dari situs ke aplikasi Windows. Situs hanya memuat halaman pemain. Panel staf di situs menyusul setelah rilis pertama. |
| Reason | PO (17:01): "Bagaimana kalau dashboard Master Administrator dipisah dari website, dan dibuat aplikasi executable seperti dashboard ini? saya rasa ini akan menjadi jalur security sendiri, jadi di website hanya ada panel untuk staff". PO (17:03): "Ok ini bagus, seluruh rangkaian yang butuh privilege adminstrator dari bot owner dipisahkan ke program executable diluar dari website, kerugian itu saya pahami, karna pada dasarnya security memang selalu merepotkan". |
| Affected Systems | Situs, layanan admin baru, aplikasi Windows dan Docker Compose. |
| Affected Documents | OS-CHT-001, OS-MVP-001, OS-MVP-002, OS-SRS-001, OS-RTM-001, OS-SRS-002, OS-OQ-001 (OQ-007 dan OQ-013), OS-UX-004, OS-ARC-001, OS-ARC-002 dan RULEBOOK §1. |
| Affected Requirements | FR-005, FR-006, FR-143 sampai FR-155, FR-158, SEC-002 dan SEC-003. SEC-010 baru. Isi fungsinya tidak berubah. |
| Database Impact | Tidak ada tabel baru dari CR ini. Hak akun basis data untuk situs dinilai di Phase 6 dan 9. |
| Economy Impact | Tidak ada. |
| Security Impact | Fungsi Owner tidak lagi dapat dicapai dari internet. Izin, dua konfirmasi dan audit tetap diperiksa server. |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Belum ada rilis. Pemain tidak merasakan perubahan. |
| Decision | Proposed. Arahnya disetujui PO 2026-12-31 17:03 UTC+9, pengesahannya di Gate 4 |
| Decision Date | — |
| Decision Rationale | — |
| Related ADR | ADR-016 |
| Implemented In | — |

## Pembagian fungsi

| Fungsi | Rilis pertama | Setelah ada staf |
|---|---|---|
| Ringkasan ekonomi, pengaturan, maintenance, tombol fitur, persetujuan server, quest Onee-sama | Aplikasi Owner | Aplikasi Owner. Event manager mengurus quest dalam jatahnya di situs |
| Koreksi uang dan barang | Aplikasi Owner | Staf mengajukan di situs, Owner menyetujui di aplikasi |
| Keluhan, pembekuan dan sanksi | Aplikasi Owner | Moderator bekerja di situs. Blokir permanen tetap di aplikasi |
| Peran staf dan riwayat tindakan | Riwayat di aplikasi Owner | Peran diatur Owner di aplikasi |
| Panel staf di situs | Tidak dibuat | Dibuat lewat pekerjaan tersendiri |

PO belum menyinggung secara khusus bahwa panel staf menyusul. Alasannya, rilis pertama hanya memiliki peran Owner (CR-012), sehingga panel staf belum memiliki pemakai.

## Teks usulan

Pada OS-SRS-001, "Web admin" untuk fungsi Owner diganti "aplikasi Owner". Kriteria pertama FR-143 menjadi:

- GIVEN Owner masuk ke aplikasi Owner WHEN Owner membuka dashboard THEN panel kesehatan ekonomi tersedia tanpa mengubah nilai pemain.

**SEC-010 · Fungsi Owner tertutup dari internet** (Must, MVP). Sistem hanya melayani fungsi Owner lewat layanan admin yang tidak dapat dicapai dari alamat publik.

- GIVEN alamat publik situs dan sesi Owner yang sah WHEN setiap halaman dan aksi Owner diminta lewat alamat itu THEN tidak ada data yang dikirim dan tidak ada nilai yang berubah.
- GIVEN perangkat di luar laptop, atau di luar jaringan pribadi setelah pindah ke AWS WHEN perangkat menghubungi porta layanan admin THEN koneksi tidak terbentuk.
- GIVEN aplikasi berjalan tanpa login, dengan akun pemain, atau dengan sesi yang berakhir (uji terpisah) WHEN fungsi Owner diminta langsung ke layanan THEN permintaan ditolak menurut SEC-002 dan SEC-003.
- GIVEN halaman dari situs lain dibuka di laptop yang sama saat sesi Owner aktif WHEN halaman itu mengirim permintaan ke layanan admin THEN permintaan ditolak tanpa perubahan.
- GIVEN berkas aplikasi yang sudah terpasang WHEN isinya diperiksa THEN tidak ada kata sandi basis data, token bot atau rahasia login.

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
- Satu program lagi untuk dibangun dan diperbarui.

## Contoh gaya

Claude hanya melihat gambar diam dari video contoh: aplikasi macOS dengan animasi pembuka, menu di kiri, tiga kartu angka, grafik batang dan cincin serta daftar pekerjaan. Gaya akhirnya ditentukan di Phase 10. OQ-139 menanyakan letak menu, karena PO sebelumnya memilih menu di atas.
