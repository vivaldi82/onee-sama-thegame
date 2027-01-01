| Field | Nilai |
|---|---|
| Document ID | OS-CHT-001 |
| Title | Onee-sama Project Charter |
| Version | 1.3 |
| Status | Amended (disetujui PO lewat CR) |
| Owner | Vivaldi (Product Owner) |
| Created | 2026-12-20 |
| Last Updated | 2027-01-01 |
| Approved By | Vivaldi (Product Owner), CR-016 dan CR-020 |
| Approval Date | 2027-01-01 |
| Related ADR | — |
| Related CR | CR-012, CR-016, CR-020 |
| Supersedes | — |

# Project Charter

## Problem Statement

Bagaimana satu tindakan di Discord bisa memulai percakapan yang ingin dilanjutkan teman-teman saat mereka kembali bermain? Onee-sama ingin memberi pemain alasan untuk saling menyapa lewat permainan. Ketika seorang pemain membutuhkan hasil kerja profesi lain, ia bisa mengajak temannya membantu. Keduanya lalu punya bahan obrolan tentang apa yang berhasil mereka buat dan apa yang masih mereka perlukan bersama.

Dasar rumusan ini adalah [jawaban PO](phase0-po-input.md) Q1 dan Q9. Menurut PO, teman-temannya menikmati ketergantungan antarprofesi pada iterasi terdahulu.

## Project Objectives

- **Produk (prioritas utama, Q1, Q5, Q7, Q9–10).** Rilis MVP secepat mungkin dengan ekonomi yang memberi setiap profesi peran berguna bagi pemain lain. Nilai keberhasilannya dari pemanfaatan hasil kerja lintas profesi dan interaksi yang berlanjut antarsesi.
- **Pembelajaran.** Bukan lagi target proyek. PO memilih vibecode penuh; target utama adalah MVP ter-deliver dengan baik (OQ-018, diputuskan 2026-12-20). Tujuan sekunder belajar JavaScript dan AWS pada Playbook §1.4 tidak berlaku untuk proyek ini.

## Lingkup ekonomi dan produk

**OQ-001 diputuskan PO pada 2026-12-20 (Q3).** Semua server Discord berbagi satu ekonomi agar pemain lintas server berpartisipasi dalam sirkulasi yang sama. PO menginginkan bonus kecil di server miliknya untuk menarik pemain ke sana. Nilai tambahan yang diperoleh di satu server dapat memengaruhi pemain di semua server. Bonus ini tidak masuk rilis pertama (OQ-012, PO 2026-12-31). Bentuk, besaran dan pencegahan penyalahgunaannya ditentukan nanti dari data uji, lewat CR Major dan simulasi.

Fungsi admin masuk MVP sebatas OQ-005 dan OQ-007, dalam aplikasi Windows khusus Owner yang terpisah dari situs ([CR-016](../15-change-requests/CR-016-aplikasi-owner-terpisah.md)). Situs pemain juga masuk MVP (OQ-013, diputuskan PO 2026-12-20): pemain melihat profil sendiri, store, dan profil pemain lain. Panel staf di situs menyusul setelah rilis pertama. Lelang dan halamannya menyusul setelah rilis pertama. Pasar, papan permintaan, store, sebagian kosmetik dan klaim quest dapat dipakai di situs dan Discord (OQ-021, [CR-012](../15-change-requests/CR-012-penyesuaian-rilis-pertama.md)).

## Non-Goals

Disetujui PO 2026-12-20 (keenam butir, tanpa perubahan).

| Di luar sasaran awal | Alasan |
|---|---|
| Mengejar sebanyak mungkin server pada tahun pertama | PO ingin bermain bersama teman dan memperkirakan sekitar 5 server (Q2). |
| Menjadikan persaingan sebagai tujuan utama bermain | PO mengutamakan kerja sama meski tetap menginginkan kompetisi (Q5). |
| Membuat setiap profesi mampu memenuhi seluruh kebutuhannya sendiri | Pemain akan kehilangan alasan untuk mencari bantuan teman dari profesi lain (Q1, Q9). |
| Menghasilkan pendapatan saat MVP dirilis | PO belum merencanakan monetisasi saat ini. Donasi dan imbalannya masih gagasan masa depan (Q6). |
| Mensyaratkan perpindahan ke AWS untuk mulai bermain secara lokal | PO ingin memakai komputer sendiri dahulu sambil menjaga kemudahan pemindahan (Q8). |
| Menunda MVP demi mencapai tingkat kemahiran JavaScript tertentu | PO mengutamakan rilis MVP (Q7–8). |

## Success Criteria

Diputuskan PO 2026-12-20 (OQ-015).

| Tingkat | Kriteria | Cara ukur |
|---|---|---|
| MVP berhasil | Seluruh fitur dalam MVP Scope Baseline tanpa bug selama periode pengujian 4 minggu. Semua tingkat dihitung, dari critical sampai salah ketik. | Defect Log (Phase 15) pada akhir periode uji 4 minggu: nol bug terbuka pada fitur MVP. |
| Produk berhasil | Minimal 10% dari nilai Rosa Coins yang berpindah dalam 7 hari permainan berpindah dari pemain ke pemain. | Dashboard Owner (FR-143). Pembayaran di pasar, jual langsung dan permintaan pemain dihitung sebagai perpindahan antarpemain. Upah, hadiah dan belanja di Toko hanya masuk total. Jumlah transaksi ditampilkan sebagai pendamping (OQ-022). |
| Proyek dihentikan | 6 bulan berturut-turut tanpa progres. Progres berarti satu fitur selesai utuh dan lolos uji; fitur setengah jadi tidak dihitung. | Tanggal fitur terakhir yang lolos uji, dicatat di Change Log (`docs/16-releases/`) atau RTM. |

Catatan: kriteria MVP berhasil menuntut nol bug di semua tingkat. Bila satu bug ringan ditemukan di akhir periode, MVP belum dinyatakan berhasil sampai diperbaiki; apakah periode uji diulang penuh setelah perbaikan belum ditetapkan (**OPEN QUESTION OQ-023**, dibahas di Test Strategy Phase 15).

## Initial Constraints

| Batas | Nilai dan sumber |
|---|---|
| Tenaga dan waktu | 1 pengembang dibantu AI (Playbook Phase 0 §J). Hari kerja: sekitar 2 jam per hari bila tidak lelah. Sabtu dan Minggu: 3–4 jam per hari. Minggu tersibuk: 6–8 jam per minggu (akhir pekan saja). Minggu normal: sekitar 16–18 jam (OQ-014). |
| Operasi dan biaya | Rp0 per bulan selama tahap lokal: bot berjalan di laptop PO, 0 instance AWS (OQ-017, Q8). Anggaran AWS ditetapkan sebelum perpindahan (OQ-024). |
| Keterampilan | Vibecode penuh: 100% kode ditulis AI; 0 jam per minggu dialokasikan untuk belajar JavaScript/AWS (OQ-018). Konsekuensi: review AI lintas model dan pengujian wajib (RULEBOOK §5, §8) menjadi pengaman utama (RSK-008). |
| Discord | Sekitar 5 server pada tahun pertama (perkiraan Q2). Interaksi melalui slash command dengan discord.js v14. Skala MVP diperkirakan di bawah ambang sharding (Playbook §1.4). |
| Portabilitas | Target saat beralih ke AWS adalah 1 EC2 ARM/Graviton dan 0 basis data terkelola pada tahap awal (Playbook §1.4). Kegagalan instance dapat menghentikan seluruh layanan (RSK-010). |

## Konflik visi dengan batas proyek

- **Rilis cepat dan luasnya cakupan.** MVP kini mencakup bot, aplikasi Owner, situs pemain, dan penyeimbangan profesi otomatis (OQ-007, OQ-013, OQ-016), dikerjakan satu orang dengan sekitar 2 jam per hari kerja. Ini menaikkan RSK-001 dan RSK-013. Rincian OQ-021 menentukan seberapa besar bebannya.
- **Keadilan dan bonus.** Bonus server PO dan insentif profesi sepi dapat menguntungkan kelompok tertentu dalam ekonomi bersama. Dampak terhadap pemain lain perlu dinilai sebelum menjanjikan hasil yang adil (OQ-012, OQ-016).
- **Permainan berkelanjutan dan operasi lokal.** Ketika komputer PO tidak tersedia, teman di seluruh server kehilangan akses ke bot. Belum ada jaminan ketersediaan.

## Risiko teratas

[OS-RSK-001](OS-RSK-001_Risk-Register.md) versi 0.5 (penilaian ditinjau dan disetujui PO 2026-12-20) menilai empat risiko berikut berpeluang tinggi dan berdampak tinggi.

| Risiko | Mitigasi dalam register |
|---|---|
| RSK-001 — Lingkup terus bertambah hingga MVP tertunda | Tetapkan tanggal pembekuan lingkup dan pisahkan ide baru ke Idea Backlog. |
| RSK-002 — Nilai baru melebihi nilai yang keluar dari ekonomi | Modelkan arus masuk dan keluar, lakukan simulasi sebelum rilis, lalu pantau setiap hari. |
| RSK-008 — Kode AI melanggar aturan transaksi | Tinjau pada sesi terpisah dan uji transaksi bersamaan. |
| RSK-013 — Kelelahan atau pekerjaan utama menghentikan proyek | Batasi aplikasi Owner sesuai OQ-007 dan sesuaikan ritme kerja dengan kapasitas PO. |

Rujukan pertanyaan terdaftar ada di [OS-OQ-001](OS-OQ-001_Open-Questions-Register.md).
