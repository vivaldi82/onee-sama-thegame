| Field | Nilai |
|---|---|
| Document ID | OS-DOD-001 |
| Title | Definition of Done |
| Version | 1.0 |
| Status | Approved |
| Owner | Vivaldi (Product Owner) |
| Created | 2026-12-31 |
| Last Updated | 2026-12-31 |
| Approved By | Vivaldi (Product Owner) |
| Approval Date | 2026-12-31 |
| Related ADR | Tidak ada |
| Related CR | CR-005 sampai CR-012 |
| Supersedes | Tidak ada |

# Syarat selesai fitur dan rilis

Acuan [Playbook §11](../00-project/OS-PLAYBOOK-001_v2.3.md), [RULEBOOK §9](../../RULEBOOK.md) dan [lingkup rilis](OS-MVP-001_MVP-Scope-Baseline.md). Gunakan hanya lingkup yang sudah disahkan. Cantumkan bukti untuk tiap butir. Bila syarat bersifat kondisional dan tidak berlaku, catat alasannya. PO menilai penerimaan.

## Fitur

**Sebelum mulai**, pastikan fase dan gate mengizinkan pekerjaan. Ada ID di RTM, sumber GDD baseline atau keputusan admin yang sah, kriteria GIVEN–WHEN–THEN yang dapat diuji otomatis dan skenario uji. OQ pemblokir yang jatuh tempo, prasyarat serta kondisi gate sistem sudah tuntas. Periksa UX di Command dan Message Catalogue atau OS-UX-004 bila diperlukan. Dampak data, ekonomi dan keamanan sudah dianalisis. Migrasi yang perlu sudah dirancang, angka ada di Economy Design Document dan izin ada di Permission Matrix.

**Fitur selesai bila seluruh bukti berikut tersedia.**

- [ ] Setiap kriteria yang berlaku terpenuhi dan teruji. Hasil uji terhubung ke ID requirement.
- [ ] Uji unit dan integrasi lulus di CI. Hasil skenario relevan dari Abuse Scenario Catalogue tercatat.
- [ ] Untuk saldo, persediaan atau cooldown, uji dua permintaan serentak atas hak yang sama membuktikan hanya satu efek. Uji pengulangan dan jalur penolakan.
- [ ] Setiap mutasi nilai dapat ditelusuri lewat ledger dan audit log dalam transaksi yang sama. Cocokkan hasil dan riwayat.
- [ ] Peninjau menjalankan checklist di sesi terpisah, termasuk pemeriksaan kode hasil AI. Hasil dan tindak lanjut tercatat.
- [ ] Dokumen terdampak dan RTM mutakhir. Kompromi teknis tercatat di Technical Debt Register.
- [ ] Uji terima manual di server pengembangan telah dilakukan dan hasilnya dicatat.

Untuk setiap PR, periksa satu tujuan, ID requirement atau CR pada deskripsi, CI cabang lulus, checklist lengkap, batas lapisan, alasan tertulis dan persetujuan PO untuk dependensi baru, ketiadaan rahasia atau data sensitif serta konvensi commit.

## Rilis

**Sebelum menerapkan rilis**, setiap fitur memenuhi syarat selesai, tidak ada cacat pemblokir terbuka, keamanan migrasi sudah dianalisis dan catatan rilis siap. Patuhi gate rilis dan batas peserta uji. Sebelum membuka bot di luar kelompok uji, terapkan kebijakan data Phase 9 dan tutup OQ-009b.

**Rilis selesai bila seluruh bukti berikut tersedia.**

- [ ] Cadangan diambil dan diverifikasi sebelum migrasi.
- [ ] Pelaksanaan rilis mengikuti Deployment Runbook.
- [ ] Kesehatan layanan dan versi di produksi terverifikasi.
- [ ] Metrik teknis dan ekonomi dipantau selama periode pascarilis.
- [ ] Catatan rilis diumumkan kepada pemain dan Change Log diperbarui.

Ketiadaan cacat pemblokir saja belum memenuhi ukuran keberhasilan MVP. [Charter](../00-project/OS-CHT-001_Project-Charter.md) menuntut nol bug terbuka dari semua tingkat pada akhir uji empat minggu. Catat hasil terpisah dari bukti pelaksanaan rilis. OQ-023 masih terbuka.
