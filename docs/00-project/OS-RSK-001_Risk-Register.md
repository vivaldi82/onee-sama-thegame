| Field | Nilai |
|---|---|
| Document ID | OS-RSK-001 |
| Title | Onee-sama Risk Register |
| Version | 0.8 |
| Status | Working Draft |
| Owner | Vivaldi (Product Owner) |
| Created | 2026-12-20 |
| Last Updated | 2026-12-31 |
| Approved By | — (ditinjau PO 2026-12-20) |
| Related ADR | ADR-007, ADR-010, ADR-014 |
| Related CR | CR-005 |
| Supersedes | Isi awal OS-PLAYBOOK-001 v2.3 §13 |

# Risk Register

Dibuka di Phase 0 dengan menyalin isi awal OS-PLAYBOOK-001 v2.3 §13. Playbook menyebut isi awal ini harus disesuaikan, tidak diterima begitu saja. Ditinjau PO 2026-12-20: penilaian disetujui tanpa perubahan, RSK-016 dan RSK-017 ditambahkan. Status awal Working Draft 0.5 (syarat minimal Gate 0).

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
| RSK-018 | Game design | Rantai produksi macet saat pasar kosong, satu profesi absen, atau satu sub-profesi sepi meski profesinya ramai; pemain menunggu satu sama lain dan berhenti. | S | T | Uji pasar kosong, uji hapus profesi, dan uji hapus satu sub-profesi saat profesi induknya tetap ada (OS-LOOP-002 0.2); titik mulai dan akses sub-profesi sudah diputuskan (OQ-027, OQ-032); daya beli awal: OQ-037. | Sumber pasokan awal terbatas yang dirancang di Phase 7. | GD | Open |
| RSK-019 | Economy | Permintaan terhadap Blacksmith dan Builder berhenti setelah pemain mencapai progresi maksimal karena barang tahan lama menumpuk. | S | T | Rancang sink barang tahan lama (OQ-028); simulasi tanpa pertumbuhan pemain di Phase 7. | Tambah sink lewat CR Major. | GD | Open |
| RSK-020 | Game design | Pemain menimbun hasil sebelum pindah profesi lalu memproduksi bertahap untuk dirinya sendiri, sehingga kerja sama tidak dibutuhkan. | S | S | Syarat kontribusi lintas pemain (OQ-029); uji pindah profesi dengan stok lama. | Batasi pemakaian hasil sendiri lewat CR Major. | GD | Open |
| RSK-021 | Game design | Syarat memakai bahan buatan pemain lain untuk naik tahap (OQ-029) membuat progres macet saat pemasok sepi. | R | S | Pasar global lintas server (OQ-001); simulasi progres pada sasaran 2 pemain per profesi (OQ-019) di Phase 7; penyeimbang profesi sepi (OQ-016). | Longgarkan syarat lewat CR Major. | GD | Open |
| RSK-022 | Economy | Efek bonus produk spesialti menumpuk menjadi faucet tersembunyi, atau satu spesialti menjadi wajib sehingga profesinya lebih penting dari yang lain. | S | T | Nilai spesialti setara antarprofesi (OQ-036); aturan penumpukan dan durasi efek disimulasikan di Phase 7. | Batasi atau nonaktifkan efek lewat konfigurasi dan CR Major. | GD | Open |
| RSK-023 | Architecture | Aksi baru mengunci baris dengan urutan berbeda atau melewati pembungkus, sehingga aksi saling menunggu atau nilai berubah tanpa ledger. | S | T | Satu pembungkus transaksi, aturan L2 dan L4 OS-ARC-001, uji persaingan untuk setiap aksi nilai. | Matikan fitur terkait, koreksi berdasarkan ledger. | ARC | Open |
| RSK-024 | Infrastructure | Cakram laptop rusak dan cadangan tersimpan di cakram yang sama. | R | T | Salinan di cakram lain dan di luar laptop (OQ-128), uji pemulihan sebelum pemain masuk. | Pulihkan cadangan terakhir dan umumkan waktu kehilangan. | OPS | Open |
| RSK-025 | Architecture | Bot dan situs memakai versi aturan atau skema yang berbeda setelah rilis. | S | S | Rilis keduanya bersama, periksa versi skema saat mulai dan catat versi pada tiap aksi. | Nyalakan maintenance dan kembalikan keduanya ke versi yang sama. | ARC | Open |
| RSK-026 | Infrastructure | Tailscale Funnel yang masih beta berubah atau tidak tersedia, sehingga situs tidak dapat dibuka dari luar. | S | S | Alamat situs menjadi konfigurasi, bot tetap berjalan tanpa situs. | Pindah ke Cloudflare Tunnel dengan domain. | OPS | Open |

## Tindak lanjut CR-005 (2026-12-29)

[Bukti S0 dan rencana uji](../15-change-requests/CR-005-ekonomi-s0.md) memperinci risiko yang sudah terbuka. Penilaian P dan I tetap. Angka di sini hanya hasil simulasi.

- RSK-002 dan RSK-017. Pembebasan mengurangi uang yang keluar. Uang naik rata-rata 48,9% dalam 16 pekan dengan bengkel maksimal sejak awal. Uji ulang acuan global tetap saat populasi berubah, termasuk titipan dan penundaan transaksi di batas pekan.
- RSK-018, RSK-019 dan RSK-021. Pada minat latihan 25%, hanya 0 dari 20 pasar sehat bila praktik terbatas pada peminat latihan. Ukur minat independen dan pembelian berulang. Periksa pasokan tanpa Miner atau Builder dan saat bengkel maksimal. Pasar 10 pemain gagal 20 dari 20 kali, risiko yang diterima PO untuk simulasi ini.
- RSK-019 dan RSK-022. Volume Jewelcraft dan Alchemy turun sekitar 30%. Hanya 16 dari 40 pasar memenuhi lima butir sekaligus menjaga kas tiap profesi terhadap A. Bandingkan volume, kas, upah dan pendapatan per energi di Phase 7. Uji penghitung per jenis dan tahap, perawatan serta benturan bonus Alchemy.
- RSK-003, RSK-015 dan RSK-020. Uji pembelian melingkar, stok semu, perpindahan profesi, asal gabungan serta penggunaan serentak lintas server. Periksa konfirmasi ikatan permanen dan pastikan satu unit hanya dipakai sekali. OQ-030 dijawab CR-022 pada 2027-01-01. Pelaku yang meniru teman masih lolos pada separuh kasus uji (TASK-080).

## Catatan peninjauan

- RSK-014 berasal dari lingkungan lama yang diabaikan (keputusan start fresh 2026-12-20). Risikonya tetap mungkin muncul di lingkungan baru; P perlu dinilai ulang saat Phase 12.
- Cakupan kategori saat ini: Scope, Economy, Database, Security, Game design, Architecture, AI-generated code, Infrastructure, Operational, Product (10 kategori, 26 entri; RSK-023 s.d. RSK-026 dari Phase 5, penilaiannya disetujui PO di Gate 4 2026-12-31; RSK-022 dari keputusan produk spesialti; RSK-021 dari keputusan OQ-029; RSK-018 s.d. RSK-020 ditambahkan 2026-12-21 dari TASK-002, Phase 1). Syarat Phase 0 (≥10 entri, ≥5 kategori) terpenuhi; penilaian P/I disetujui PO 2026-12-20.
- RSK-010, RSK-011, RSK-012 (AWS) belum aktif selama operasi lokal; ditinjau ulang sebelum perpindahan ke AWS.
