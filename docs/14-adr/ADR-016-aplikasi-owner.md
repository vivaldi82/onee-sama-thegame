| Field | Nilai |
|---|---|
| Document ID | OS-ADR-016 |
| Title | Fungsi Owner dipisah dari situs ke aplikasi Windows |
| Status | Proposed |
| Date | 2026-12-31 |
| Owner | Vivaldi (Architect) |
| Approved By | arah disetujui PO 2026-12-31 17:03 UTC+9, rincian menunggu PO di Gate 4 |
| Related | CR-016, OQ-007, OQ-013, FR-006, FR-143 sampai FR-158, SEC-002 sampai SEC-004, ADR-005, ADR-009, ADR-014 |

# ADR-016: Fungsi Owner dipisah dari situs ke aplikasi Windows

## Context

Panel Owner semula berada di situs yang sama dengan halaman pemain (OQ-013). Situs itu terbuka ke internet lewat Funnel, sehingga kesalahan pada login atau izin di situs dapat membuka fungsi Owner. PO meminta fungsi itu dipindah ke program executable di luar situs.

Jendela aplikasi sendiri tidak memberi keamanan. Siapa pun dapat membuka jendela lain ke alamat yang sama. Pemisahan yang melindungi adalah layanan server yang tidak dapat dicapai dari internet.

## Options considered

Tempat layanan admin:

1. Rute admin tetap di proses situs, disaring menurut alamat. Tidak menambah memori, tetapi satu salah atur membukanya ke internet.
2. Layanan admin sendiri, `apps/admin`, dengan porta yang hanya didengar laptop. Menambah satu proses.
3. Aplikasi menulis langsung ke PostgreSQL. Tanpa layanan tambahan, tetapi kata sandi basis data tersimpan di aplikasi serta aturan izin dan audit dapat dilewati. Ditolak.

Pembungkus jendela:

| | Tauri | Electron | Jendela aplikasi Edge |
|---|---|---|---|
| Hasil | Berkas `.exe` sendiri | Berkas `.exe` sendiri | Ikon dan jendela sendiri, tetapi tetap Edge |
| Ukuran | Contoh minimal di bawah 600 KB menurut [Tauri](https://v2.tauri.app/start/) | Umumnya di atas 100 MB menurut [Electron](https://www.electronjs.org/docs/latest/why-electron) | Tidak ada unduhan |
| Mesin tampilan | WebView2 bawaan Windows | Chromium dibawa sendiri | Edge bawaan Windows |
| Perawatan | WebView2 diperbarui terpisah dari aplikasi. Kulit aplikasi jarang dibangun ulang | Versi besar sekitar tiap 8 minggu, tiga versi terakhir didukung ([jadwal](https://www.electronjs.org/docs/latest/tutorial/electron-timelines)) | Hampir tidak ada |
| Alat pembangun | Rust dan Microsoft C++ Build Tools ([syarat](https://v2.tauri.app/start/prerequisites/)) | Node.js | Tidak ada |

## Decision

- Fungsi Owner dilayani `apps/admin`, proses terpisah dari situs. Portanya hanya diterbitkan ke `127.0.0.1` di laptop. Situs tidak memuat halaman, rute atau aksi Owner, termasuk saat Owner login di situs.
- Aplikasinya memakai Tauri. Isinya hanya jendela yang membuka tampilan dari `apps/admin`, tanpa kata sandi basis data, token bot atau aturan permainan. Alamat selain layanan admin dan login Discord ditolak.
- `.exe` dibangun di GitHub Actions, sehingga Rust dan Build Tools tidak dipasang di laptop. Pembangunan gagal bila `.exe` atau pemasangnya mencapai 10 MB (NFR-012 dalam CR-016). Gambar dan tampilan berada di `apps/admin`, bukan di dalam `.exe`.
- `apps/admin` memakai server HTTP Node.js kecil dengan tampilan React statis, tanpa Next.js.
- Login, izin, alasan, dua konfirmasi dan audit tetap diperiksa server. Berada di laptop yang sama tidak dianggap sebagai bukti bahwa pemakainya Owner.
- Masuk memerlukan dua hal: login Discord akun Owner dan PIN yang diperiksa server. Untuk tindakan berat, PIN menjadi konfirmasi kedua FR-006. Syarat dan angkanya ada di CR-016 (SEC-011).
- Panel staf dibuat setelah rilis pertama, di situs dan hanya dengan izin staf. Keputusan yang menjadi hak Owner tetap diambil di aplikasi.

## Akses

| Tempat server | Cara aplikasi mencapai layanan |
|---|---|
| Laptop | `127.0.0.1`, tanpa jaringan |
| AWS | [Tailscale Serve](https://tailscale.com/docs/features/tailscale-serve) di EC2, hanya untuk perangkat dalam jaringan pribadi PO. Porta admin tidak dibuka di Security Group. Bila Tailscale terganggu, terowongan SSH menjadi cadangan |

Funnel di laptop hanya diarahkan ke porta situs. Satu porta tidak dapat menjadi Serve dan Funnel sekaligus, dan perintah terakhir yang menang ([dokumentasi](https://tailscale.com/docs/features/tailscale-funnel)). Karena itu:

1. Porta admin tidak pernah didaftarkan ke Tailscale selama di laptop. Di AWS, Funnel tidak dinyalakan.
2. `apps/admin` menolak permintaan dengan nama host atau asal halaman yang tidak terdaftar. Ini juga menahan situs lain yang mencoba memanggil `127.0.0.1` lewat peramban di laptop.
3. Pemeriksaan sebelum pembukaan mencoba alamat publik dan memastikan tidak ada halaman atau aksi Owner yang menjawab.

## Reasoning

PO meminta program executable. Tauri memenuhinya dengan aplikasi yang jauh lebih kecil daripada Electron. Jendela Edge lebih ringan dirawat dan sama amannya karena layanannya sama, sehingga menjadi cadangan bila pembangunan Tauri merepotkan. Tampilannya berasal dari layanan, jadi pembungkus dapat diganti tanpa menulis ulang panel.

## Consequences

Positif: celah di halaman pemain tidak langsung membuka fungsi Owner. Kode admin tidak terkirim ke peramban pemain.

Negatif: ada satu proses lagi, sekitar 100 MB menurut target. Tauri menambah Rust ke alat pembangun. Owner tidak dapat memakai panel dari ponsel atau komputer lain, termasuk untuk menyalakan maintenance saat jauh dari laptop. Versi `apps/admin` harus dirilis bersama bot dan situs.

## Risks

- Selama server berada di laptop, orang yang menguasai akun Windows PO dapat mengatur ulang PIN dari mesin itu. PIN melindungi saat akun Discord PO diambil orang atau aplikasi ditinggal terbuka, bukan pengganti kunci layar Windows. Setelah pindah ke AWS, pengaturan ulang memerlukan akses ke server.
- Laptop yang terkena malware dapat membaca PIN dan memakai sesi Owner. Sesi dibuat singkat dan dua konfirmasi tetap berlaku. Lamanya ditentukan di Phase 9.
- Situs masih memakai basis data yang sama. Penyerang yang menguasai proses situs dapat mencoba menulis langsung. Phase 6 dan 9 perlu menilai akun basis data terpisah dengan hak lebih sedikit untuk situs.
- Dokumentasi OAuth2 Discord yang diperiksa tidak menyebut alamat kembali `http://127.0.0.1`. Login ini harus dicoba di Phase 9 sebelum rancangannya dikunci.
- `.exe` tanpa sertifikat penanda tangan dapat memunculkan peringatan Windows.

## Revisit condition

Login Discord tidak dapat kembali ke `127.0.0.1`, pembangunan Tauri gagal dua rilis berturut-turut, `.exe` tidak dapat dijaga di bawah 10 MB, atau PO perlu memakai panel dari perangkat lain.
