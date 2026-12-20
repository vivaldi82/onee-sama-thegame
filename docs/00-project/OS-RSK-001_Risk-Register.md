| Field | Nilai |
|---|---|
| Document ID | OS-RSK-001 |
| Title | Onee-sama Risk Register |
| Version | 0.5 |
| Status | Working Draft |
| Owner | Vivaldi (Product Owner) |
| Created | 2026-12-20 |
| Last Updated | 2026-12-20 |
| Approved By | — (ditinjau PO 2026-12-20) |
| Related ADR | — |
| Related CR | — |
| Supersedes | Isi awal OS-PLAYBOOK-001 v2.3 §13 |

# Risk Register

Dibuka di Phase 0 dengan menyalin isi awal OS-PLAYBOOK-001 v2.3 §13. Playbook menyebut isi awal ini harus disesuaikan, tidak diterima begitu saja. Ditinjau PO 2026-12-20: penilaian disetujui tanpa perubahan, RSK-016 dan RSK-017 ditambahkan. Status Working Draft 0.5 (syarat minimal Gate 0).

Skala P (Probability) dan I (Impact): T (Tinggi), S (Sedang), R (Rendah).
Owner: PO = Product Owner, GD = Game Designer, ARC = Architect, ENG = Engineer, OPS = Operator. Pada proyek satu orang, semua peran dipegang PO; kolom ini menunjuk "topi" yang dipakai.

| Risk ID | Kategori | Description | P | I | Mitigation | Contingency | Owner | Status |
|---|---|---|---|---|---|---|---|---|
| RSK-001 | Scope | Feature creep dari ide pribadi membuat MVP tidak pernah selesai. | T | T | Scope freeze bertanggal, Idea Backlog, CR untuk perubahan. | Pangkas MVP ke loop tertutup terkecil. | PO | Open |
| RSK-002 | Economy | Inflasi mata uang karena faucet melebihi sink pada pemain intensif. | T | T | Model faucet/sink, simulasi sebelum rilis, telemetry harian. | Rebalancing dengan pengumuman; sink sementara melalui event. | GD | Open |
| RSK-003 | Database | Race condition menghasilkan reward atau item ganda. | S | T | Row lock, idempotency key, uji konkurensi. | Koreksi berbasis ledger sesuai prosedur. | ARC | Open |
| RSK-004 | Security | Token bot bocor melalui repositori atau log. | S | T | Secrets di luar repositori, larangan log data sensitif, dua token terpisah. | Rotasi token segera sesuai prosedur insiden. | OPS | Open |
| RSK-005 | Game design | Mekanik pencurian rumah memicu toksisitas dan churn pemain kasual. | S | S | Batas harian, perlindungan pemain baru, kompensasi. | Nonaktifkan melalui penanda fitur. | GD | Open |
| RSK-006 | Economy | Gambling menjadi faucet tersembunyi atau terasa tidak adil. | S | S | Tetapkan posisi, hitung nilai harapan, simulasi. | Sesuaikan peluang melalui CR. | GD | Open |
| RSK-007 | Architecture | Logika permainan bocor ke command handler. | T | S | Paket game-core terpisah, lint penegak lapisan. | Refaktor terjadwal sebagai utang teknis. | ARC | Open |
| RSK-008 | AI-generated code | Kode AI terlihat benar tetapi melanggar invarian transaksi. | T | T | Review sesi terpisah, pengujian konkurensi wajib, checklist AI. | Rollback dan perbaikan dengan uji regresi. | ENG | Open |
| RSK-009 | AI-generated code | AI mengarang aturan atau angka yang tidak ada di dokumen. | T | S | Larangan invent requirement, format OPEN QUESTION, lampiran dokumen. | Audit kode terhadap Economy Design Document. | ENG | Open |
| RSK-010 | Infrastructure | Kegagalan satu instance EC2 menghentikan seluruh layanan. | R | T | Cadangan di luar instance, runbook pemulihan teruji. | Pulihkan ke instance baru dari cadangan. | OPS | Open |
| RSK-011 | Infrastructure | Citra kontainer tidak kompatibel dengan arsitektur ARM. | S | S | Bangun di pipeline dengan arsitektur target eksplisit. | Rollback ke citra sebelumnya. | OPS | Open |
| RSK-012 | Operational | Biaya AWS melebihi anggaran. | S | S | Billing alert sejak hari pertama, satu instance, tanpa layanan terkelola. | Turunkan ukuran instance; tunda fitur berbiaya. | OPS | Open |
| RSK-013 | Product | Pengembangan berhenti karena kelelahan atau kesibukan kerja utama. Beban bertambah karena web admin masuk MVP (OQ-005, OQ-007). | T | T | Irama berkelanjutan, scope kecil, dokumentasi agar mudah dilanjutkan. Kedalaman dokumen proporsional risiko (§1.2); fitur web admin dibatasi pada cakupan OQ-007. | Mode pemeliharaan: hanya perbaikan keamanan. | PO | Open |
| RSK-014 | Operational | Lingkungan pengembangan tidak dapat dipercaya (konflik porta 5432). | T | S | Docker sebagai satu-satunya penyedia, verifikasi porta. | Runbook penyiapan ulang dari nol. | ENG | Open |
| RSK-015 | Security | Transfer antar-akun dipakai untuk mencuci nilai dari akun ganda. | S | S | Biaya dan batas transfer, pemantauan pola melingkar. | Pembekuan akun dan koreksi ledger. | ARC | Open |
| RSK-016 | Operational | Bot berjalan di laptop PO (OQ-017); bila laptop mati atau dipakai untuk keperluan lain, bot berhenti untuk semua server. | T | S | Jadwal online yang diumumkan ke pemain; desain portabel ke AWS (Charter, Initial Constraints). | Pindah ke AWS lebih awal. | OPS | Open |
| RSK-017 | Economy | Ekonomi global (OQ-001): bonus server PO (OQ-012) atau bonus profesi sepi (OQ-016) dieksploitasi dan merusak ekonomi di semua server. | S | T | Rancang pencegahan eksploit bersamaan dengan desain bonus; simulasi di Phase 7 (RULEBOOK §5.7). | Nonaktifkan bonus dan koreksi berbasis ledger. | GD | Open |

## Catatan peninjauan

- RSK-014 berasal dari lingkungan lama yang diabaikan (keputusan start fresh 2026-12-20). Risikonya tetap mungkin muncul di lingkungan baru; P perlu dinilai ulang saat Phase 12.
- Cakupan kategori saat ini: Scope, Economy, Database, Security, Game design, Architecture, AI-generated code, Infrastructure, Operational, Product (10 kategori, 17 entri). Syarat Phase 0 (≥10 entri, ≥5 kategori) terpenuhi secara jumlah; penilaian P/I menunggu PO.
- RSK-010, RSK-011, RSK-012 (AWS) belum aktif selama operasi lokal; ditinjau ulang sebelum perpindahan ke AWS.
