# CR-014 · Batas ringan untuk bot dan situs

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-014 |
| Tanggal Diajukan | 2026-12-31 |
| Pengaju | Claude, atas permintaan PO 2026-12-31 16:52 UTC+9 |
| Kelas | Major. Perubahan ini menambah ambang pada SRS. |
| Requested Change | Tambahkan NFR-009 tentang memori, NFR-010 tentang ukuran halaman dan NFR-011 tentang waktu buka halaman. |
| Reason | PO: "ok saya mau size dari core programnya sekecil mungkin dan seringan mungkin, agar seluruh proses responsif namun tetap scalable". PO juga menetapkan performa dan ketersediaan sebagai hal utama, serta situs yang "terbuka dengan smooth dan lancar" (16:56). SRS belum memiliki target untuk situs. SRS §5 menyatakan batas ukuran bot dan situs belum diputuskan (OQ-077). |
| Affected Systems | Bot, situs dan PostgreSQL. |
| Affected Documents | OS-SRS-001, OS-RTM-001 dan OS-MVP-001. |
| Affected Requirements | NFR-009 sampai NFR-011 baru. NFR-001 sampai NFR-003 tetap mengukur kecepatan. |
| Database Impact | Tidak ada perubahan skema. |
| Economy Impact | Tidak ada. |
| Security Impact | Tidak ada. |
| Migration Required | Tidak ada. |
| Player Communication | Belum ada rilis. |
| Decision | Approved |
| Decision Date | 2026-12-31 |
| Decision Rationale | PO memilih "Sahkan dan masukkan ke main" pada kartu Gate 4, 2026-12-31 23:28 UTC+9. Kartu itu menyebut isi CR ini dalam daftar yang disahkan. |
| Related ADR | ADR-006, ADR-009 |
| Implemented In | Dokumen pada 2026-12-31: SRS dan RTM 1.4, OS-MVP-001 1.1. Belum ada implementasi. |

## Teks usulan

| ID | Aspek | Kondisi uji | Ambang usulan | Rilis |
|---|---|---|---|---|
| NFR-009 | Memori | Beban NFR-001 selama 1 jam di laptop PO | Bot dan pekerja paling banyak 200 MB, situs 300 MB, PostgreSQL 300 MB | MVP |
| NFR-010 | Ukuran halaman | Kunjungan pertama ke tiap halaman pemain, setelah kompresi | JavaScript paling banyak 250 KB. Seluruh halaman termasuk gambar paling banyak 1 MB | MVP |
| NFR-011 | Waktu buka halaman | Kunjungan ponsel ke beranda, pasar, papan, quest dan tas lewat alamat publik situs | Pada 75% kunjungan, isi utama terlihat paling lama 2,5 detik dan tanggapan sentuhan paling lama 200 milidetik | MVP |

## Cara mengukur NFR-011

Ambang ini mengikuti batas "baik" untuk [LCP](https://web.dev/articles/lcp) dan [INP](https://web.dev/articles/inp).

1. **Sebelum pemain masuk.** Buka tiap halaman 20 kali dari ponsel kelas menengah lewat jaringan seluler, dengan cache kosong. Alamatnya memakai Tailscale Funnel, sehingga jarak ke relay, internet rumah dan laptop ikut terhitung. Jalankan beban NFR-001 pada saat yang sama. Urutkan 20 hasil dan ambil yang ke-15 untuk setiap halaman. Lakukan rangkaian sentuhan yang sama untuk INP.
2. **Selama uji empat minggu.** Peramban mengirim kedua ukuran tanpa identitas pemain. Nilai pada 75% kunjungan dihitung per halaman setiap minggu.
3. Bila gagal, bandingkan dengan pembukaan langsung di jaringan rumah. Perbedaan itu menunjukkan apakah penyebabnya jalur internet atau program.

PO menyepakati 2,5 detik sebagai batas lulus pada 2026-12-31 16:58 dan berharap hasilnya lebih cepat. Sasaran yang dikejar ialah 1,5 detik. Hasil di antara keduanya tetap lulus dan dicatat sebagai bahan perbaikan.

Target belum pernah diukur. Funnel memiliki batas bandwidth yang tidak dapat diatur, sehingga NFR-011 dapat gagal karena jalur itu meskipun programnya cepat. Hasil seperti itu dibawa ke PO bersama pilihan jalur lain di ADR-014.

Angka ini usulan. Dasarnya [pengukuran awal](../../drafts/uji-ringan/HASIL.md) pada contoh kosong. Uji ulang dilakukan saat irisan pertama bot dan situs selesai, sebelum fitur berikutnya dibuat. Bila aturan permainan membuat batas tidak tercapai, hasilnya dibawa ke PO.
