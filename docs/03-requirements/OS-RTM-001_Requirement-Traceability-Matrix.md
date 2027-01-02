| Field | Nilai |
|---|---|
| Document ID | OS-RTM-001 |
| Title | Requirement Traceability Matrix |
| Version | 1.12 |
| Status | Amended (disetujui PO lewat CR) |
| Owner | Vivaldi |
| Created | 2026-12-29 |
| Last Updated | 2027-01-02 |
| Approved By | Vivaldi (Product Owner), CR-014, CR-016, CR-017, CR-018, CR-020, CR-021, CR-022, CR-023, CR-024, CR-025 dan CR-019 |
| Approval Date | 2027-01-02 |
| Related ADR | — |
| Related CR | CR-005, CR-006, CR-007, CR-008, CR-009, CR-010, CR-011, CR-012, CR-013, CR-014, CR-016, CR-017, CR-018, CR-019, CR-020, CR-021, CR-022, CR-023, CR-024, CR-025 |
| Supersedes | — |

# Requirement Traceability Matrix

[SRS 1.13](OS-SRS-001_Software-Requirements-Specification.md) · [Rule Index 1.15](../02-gdd/OS-GDD-002_Rule-Index.md) · [Keputusan fungsi admin](../00-project/OS-OQ-001_Open-Questions-Register.md)

## Cakupan awal

Dari 561 ID Rule Index 1.12, sebanyak 550 aturan memiliki tautan awal ke FR. GAME-015 dan GAME-488 berstatus DEPRECATED. Sembilan ID lain di Bab 13 menunggu OQ-003 dan CR. Lingkup MVP ada di kolom Rilis.

Bab 01–05 memuat 122 aturan tertaut, Bab 06–12 memuat 170, Bab 14–20 memuat 160 termasuk GAME-580, dan Bab 21–25 memuat 98. Matriks Bab 01–25 memuat 902 pasangan GAME dan FR. [Hasil TASK-049](../ai/tasks/TASK-049-finalisasi-dokumen-phase-3.md#hasil) merinci pemeriksaan dua arah dan batas cakupan.

[CR-010](../15-change-requests/CR-010-alat-gabungan-dan-blokir-penawar.md) mengubah GAME-580 dan GAME-821. FR-088 dan UC-004 memakai biaya resep satu barang gabungan pada tahap dan tingkat warisan GAME-290, disesuaikan dengan sisa daya tahan. Tanpa tahap, biaya acuannya nol (OQ-118). FR-117 dan UC-003 menguji blokir permanen penawar tertinggi sebelum tenggat. Tawarannya gugur, dananya bebas dan lelang berlanjut dari harga awal dengan tenggat yang sama. Tawaran berikutnya mengikuti syarat tawaran pertama GAME-542 (OQ-119).

[CR-011](../15-change-requests/CR-011-perlengkapan-kerja-lima-profesi.md) mengubah GAME-236, GAME-237 dan GAME-250. FR-007 menguji kit untuk kelima profesi, pilihan bahan Builder dan larangan memakai bahan terikat pada resep GAME-344. FR-047 menguji imbalan Miner. Pasangan GAME dan FR tidak berubah.

[CR-012](../15-change-requests/CR-012-penyesuaian-rilis-pertama.md) menambah FR-153 sampai FR-157 dari keputusan OQ-007, OQ-013 dan OQ-021. Pasangan GAME dan FR tidak berubah.

[CR-013](../15-change-requests/CR-013-halaman-keluhan-dan-sanksi.md) menambah FR-158 untuk halaman keluhan dan sanksi. Aturan GAME yang menjadi sumbernya tetap ditautkan ke FR-115 sampai FR-118 di Bab 21, dan fungsi panelnya di bagian Web admin.

[CR-014](../15-change-requests/CR-014-batas-ringan-bot-dan-situs.md) menambah NFR-009 sampai NFR-011. [CR-016](../15-change-requests/CR-016-aplikasi-owner-terpisah.md) memindahkan fungsi admin ke aplikasi Owner serta menambah SEC-010, SEC-011 dan NFR-012. [CR-017](../15-change-requests/CR-017-layanan-terputus-dan-bantuan-saat-maintenance.md) menambah kriteria pada FR-150. Pasangan GAME dan FR tidak berubah.

[CR-018](../15-change-requests/CR-018-peluang-dan-urutan-cerita.md) mengubah GAME-232. FR-045 menguji urutan cerita per pemain. Pasangan GAME dan FR tidak berubah.

[CR-021](../15-change-requests/CR-021-titipan-harian-dan-upah-menyesuaikan.md) mengubah GAME-063 dan GAME-064 serta menambah GAME-706 sampai GAME-715. FR-020 menguji potongan tetap, FR-159 titipan harian dan FR-160 Toko Onee-sama.

[CR-022](../15-change-requests/CR-022-deteksi-dan-sanksi-akun-ganda.md) menambah GAME-825 sampai GAME-831. FR-161 menguji daftar dugaan akun ganda, FR-116 dan FR-117 sanksinya, serta FR-118 bandingnya.

[CR-023](../15-change-requests/CR-023-penutupan-celah-uang.md) memperketat enam aturan tanpa menambah ID. FR-085 menguji nilai tengah, FR-074 dan FR-087 permintaan Onee-sama, FR-077 label Toko dan FR-160 hiasan.

[CR-024](../15-change-requests/CR-024-ukuran-quest-toko-dan-koleksi.md) memberi ukuran pada empat aturan tanpa menambah ID. FR-072 menguji porsi quest, FR-079 harga Toko dan FR-159 koleksi penuh. [CR-025](../15-change-requests/CR-025-pilihan-permintaan-dan-koleksi-penuh.md) menambah kriteria pada FR-074 dan FR-159 tanpa menambah ID. [CR-019](../15-change-requests/CR-019-hadiah-tujuh-hari-di-dua-kanal.md) menautkan GAME-700 ke FR-009 dan menambah kriteria pada FR-106.

Kolom Rilis memuat klasifikasi FR pada baris itu dari [OS-MVP-001 §2](../01-product/OS-MVP-001_MVP-Scope-Baseline.md) (Gate 3, 2026-12-31). Bila satu baris memuat beberapa FR dengan klasifikasi berbeda, urutannya mengikuti urutan FR. Pada MVP sebagian, periksa batas blok di §2 karena satu aturan dapat termasuk bagian yang ditunda. Penanda NFR dan SEC ada di SRS.

“Awal” berarti sedikitnya satu aspek sudah memiliki FR draf. Periksa seluruh teks aturan sebelum menyatakan cakupan lengkap. Baris tanpa FR bertanda DEPRECATED atau Draf Post-MVP. Tanda — pada kolom lanjutan berarti belum dipetakan. Isi nama literal entitas dan operasi saat tersedia sesuai Playbook §5. Tambahkan baris bila relasi memerlukan bukti berbeda.

## [Bab 01 · Player](../02-gdd/01-player.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-001 | FR-009 | MVP sebagian | Awal | — | — | — | — |
| GAME-002 | FR-001 | MVP | Awal | — | — | — | — |
| GAME-003 | FR-010 | MVP sebagian | Awal | — | — | — | — |
| GAME-004 | FR-010 | MVP sebagian | Awal | — | — | — | — |
| GAME-005 | FR-011 | MVP | Awal | — | — | — | — |
| GAME-006 | FR-011 | MVP | Awal | — | — | — | — |
| GAME-007 | FR-014 | Post-MVP | Awal | — | — | — | — |
| GAME-008 | FR-011 | MVP | Awal | — | — | — | — |
| GAME-009 | FR-012 | MVP sebagian | Awal | — | — | — | — |
| GAME-010 | FR-010 | MVP sebagian | Awal | — | — | — | — |
| GAME-011 | FR-014 | Post-MVP | Awal | — | — | — | — |
| GAME-012 | FR-011 | MVP | Awal | — | — | — | — |
| GAME-013 | FR-011 | MVP | Awal | — | — | — | — |
| GAME-014 | FR-013 | MVP | Awal | — | — | — | — |
| GAME-015 | — | — | DEPRECATED | — | — | — | — |
| GAME-016 | FR-012 | MVP sebagian | Awal | — | — | — | — |
| GAME-017 | FR-015 | Post-MVP | Awal | — | — | — | — |
| GAME-018 | FR-015 | Post-MVP | Awal | — | — | — | — |
| GAME-019 | FR-013 | MVP | Awal | — | — | — | — |

## [Bab 02 · Currency](../02-gdd/02-currency.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-041 | FR-018 | MVP sebagian | Awal | — | — | — | — |
| GAME-042 | FR-018 | MVP sebagian | Awal | — | — | — | — |
| GAME-043 | FR-018 | MVP sebagian | Awal | — | — | — | — |
| GAME-044 | FR-018 | MVP sebagian | Awal | — | — | — | — |
| GAME-045 | FR-018 | MVP sebagian | Awal | — | — | — | — |
| GAME-046 | FR-019 | MVP sebagian | Awal | — | — | — | — |
| GAME-047 | FR-018 | MVP sebagian | Awal | — | — | — | — |
| GAME-048 | FR-018, FR-080 | Awal | — | — | — | — | — |
| GAME-049 | FR-018 | MVP sebagian | Awal | — | — | — | — |
| GAME-050 | FR-021 | MVP sebagian | Awal | — | — | — | — |
| GAME-051 | FR-002, FR-018 | Awal | — | — | — | — | — |
| GAME-052 | FR-019 | MVP sebagian | Awal | — | — | — | — |
| GAME-053 | FR-019 | MVP sebagian | Awal | — | — | — | — |
| GAME-054 | FR-016 | MVP | Awal | — | — | — | — |
| GAME-055 | FR-016 | MVP | Awal | — | — | — | — |
| GAME-056 | FR-017 | MVP sebagian | Awal | — | — | — | — |
| GAME-057 | FR-017 | MVP sebagian | Awal | — | — | — | — |
| GAME-058 | FR-016 | MVP | Awal | — | — | — | — |
| GAME-059 | FR-020, FR-021, FR-160 | MVP sebagian, MVP sebagian, MVP | Awal | — | — | — | — |
| GAME-060 | FR-021, FR-022 | Awal | — | — | — | — | — |
| GAME-061 | FR-022 | MVP sebagian | Awal | — | — | — | — |
| GAME-062 | FR-017 | MVP sebagian | Awal | — | — | — | — |
| GAME-063 | FR-003, FR-004, FR-020 | Awal | — | — | — | — | — |
| GAME-064 | FR-002, FR-003, FR-004, FR-020 | Awal | — | — | — | — | — |

## [Bab 03 · Inventory](../02-gdd/03-inventory.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-081 | FR-023 | MVP sebagian | Awal | — | — | — | — |
| GAME-082 | FR-024 | MVP sebagian | Awal | — | — | — | — |
| GAME-083 | FR-024 | MVP sebagian | Awal | — | — | — | — |
| GAME-084 | FR-024 | MVP sebagian | Awal | — | — | — | — |
| GAME-085 | FR-025 | MVP sebagian | Awal | — | — | — | — |
| GAME-086 | FR-007, FR-025 | Awal | — | — | — | — | — |
| GAME-087 | FR-025 | MVP sebagian | Awal | — | — | — | — |
| GAME-088 | FR-023 | MVP sebagian | Awal | — | — | — | — |
| GAME-089 | FR-025 | MVP sebagian | Awal | — | — | — | — |
| GAME-090 | FR-027 | MVP sebagian | Awal | — | — | — | — |
| GAME-091 | FR-023 | MVP sebagian | Awal | — | — | — | — |
| GAME-092 | FR-024 | MVP sebagian | Awal | — | — | — | — |
| GAME-093 | FR-023 | MVP sebagian | Awal | — | — | — | — |
| GAME-094 | FR-024 | MVP sebagian | Awal | — | — | — | — |
| GAME-095 | FR-024 | MVP sebagian | Awal | — | — | — | — |
| GAME-096 | FR-004, FR-026, FR-039 | Awal | — | — | — | — | — |
| GAME-097 | FR-024, FR-026 | Awal | — | — | — | — | — |

## [Bab 04 · Item](../02-gdd/04-item.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-121 | FR-028 | MVP sebagian | Awal | — | — | — | — |
| GAME-122 | FR-028 | MVP sebagian | Awal | — | — | — | — |
| GAME-123 | FR-028, FR-038 | Awal | — | — | — | — | — |
| GAME-124 | FR-028 | MVP sebagian | Awal | — | — | — | — |
| GAME-125 | FR-029 | Post-MVP | Awal | — | — | — | — |
| GAME-126 | FR-028 | MVP sebagian | Awal | — | — | — | — |
| GAME-127 | FR-027, FR-028, FR-034 | Awal | — | — | — | — | — |
| GAME-128 | FR-024 | MVP sebagian | Awal | — | — | — | — |
| GAME-129 | FR-028 | MVP sebagian | Awal | — | — | — | — |
| GAME-130 | FR-032, FR-036 | Awal | — | — | — | — | — |
| GAME-131 | FR-024 | MVP sebagian | Awal | — | — | — | — |
| GAME-132 | FR-029 | Post-MVP | Awal | — | — | — | — |
| GAME-133 | FR-029, FR-034 | Awal | — | — | — | — | — |
| GAME-134 | FR-023 | MVP sebagian | Awal | — | — | — | — |
| GAME-135 | FR-027 | MVP sebagian | Awal | — | — | — | — |
| GAME-136 | FR-024 | MVP sebagian | Awal | — | — | — | — |
| GAME-137 | FR-029 | Post-MVP | Awal | — | — | — | — |
| GAME-138 | FR-032 | MVP sebagian | Awal | — | — | — | — |
| GAME-139 | FR-028 | MVP sebagian | Awal | — | — | — | — |
| GAME-140 | FR-029 | Post-MVP | Awal | — | — | — | — |
| GAME-141 | FR-030, FR-056 | Awal | — | — | — | — | — |
| GAME-142 | FR-030, FR-031, FR-056 | Awal | — | — | — | — | — |
| GAME-143 | FR-030 | MVP sebagian | Awal | — | — | — | — |
| GAME-144 | FR-030 | MVP sebagian | Awal | — | — | — | — |
| GAME-145 | FR-032 | MVP sebagian | Awal | — | — | — | — |
| GAME-146 | FR-031 | Post-MVP | Awal | — | — | — | — |
| GAME-147 | FR-032, FR-033 | Awal | — | — | — | — | — |
| GAME-148 | FR-033 | Post-MVP | Awal | — | — | — | — |
| GAME-149 | FR-008, FR-033, FR-038 | Awal | — | — | — | — | — |
| GAME-150 | FR-032 | MVP sebagian | Awal | — | — | — | — |
| GAME-151 | FR-032 | MVP sebagian | Awal | — | — | — | — |
| GAME-152 | FR-032 | MVP sebagian | Awal | — | — | — | — |
| GAME-153 | FR-008, FR-033 | Awal | — | — | — | — | — |
| GAME-154 | FR-033 | Post-MVP | Awal | — | — | — | — |
| GAME-155 | FR-007, FR-024, FR-029, FR-032, FR-034, FR-077 | Awal | — | — | — | — | — |
| GAME-156 | FR-031 | Post-MVP | Awal | — | — | — | — |
| GAME-157 | FR-008, FR-034 | Awal | — | — | — | — | — |
| GAME-158 | FR-007, FR-034 | Awal | — | — | — | — | — |

## [Bab 05 · Equipment](../02-gdd/05-equipment.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-161 | FR-035 | MVP sebagian | Awal | — | — | — | — |
| GAME-162 | FR-035 | MVP sebagian | Awal | — | — | — | — |
| GAME-163 | FR-008, FR-036, FR-039 | Awal | — | — | — | — | — |
| GAME-164 | FR-038 | Post-MVP | Awal | — | — | — | — |
| GAME-165 | FR-038 | Post-MVP | Awal | — | — | — | — |
| GAME-166 | FR-036 | MVP sebagian | Awal | — | — | — | — |
| GAME-167 | FR-038 | Post-MVP | Awal | — | — | — | — |
| GAME-168 | FR-036 | MVP sebagian | Awal | — | — | — | — |
| GAME-169 | FR-036 | MVP sebagian | Awal | — | — | — | — |
| GAME-170 | FR-036 | MVP sebagian | Awal | — | — | — | — |
| GAME-171 | FR-035, FR-036 | Awal | — | — | — | — | — |
| GAME-172 | FR-037, FR-038 | Awal | — | — | — | — | — |
| GAME-173 | FR-036 | MVP sebagian | Awal | — | — | — | — |
| GAME-174 | FR-038 | Post-MVP | Awal | — | — | — | — |
| GAME-175 | FR-038 | Post-MVP | Awal | — | — | — | — |
| GAME-176 | FR-038 | Post-MVP | Awal | — | — | — | — |
| GAME-177 | FR-037 | Post-MVP | Awal | — | — | — | — |
| GAME-178 | FR-021, FR-037 | Awal | — | — | — | — | — |
| GAME-179 | FR-038 | Post-MVP | Awal | — | — | — | — |
| GAME-180 | FR-037 | Post-MVP | Awal | — | — | — | — |
| GAME-181 | FR-036, FR-039 | Awal | — | — | — | — | — |
| GAME-182 | FR-036 | MVP sebagian | Awal | — | — | — | — |
| GAME-183 | FR-035 | MVP sebagian | Awal | — | — | — | — |
| GAME-184 | FR-039 | Post-MVP | Awal | — | — | — | — |
| GAME-185 | FR-039 | Post-MVP | Awal | — | — | — | — |

## [Bab 06 · Job](../02-gdd/06-job.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-201 | FR-011 | MVP | Awal | — | — | — | — |
| GAME-202 | FR-042 | MVP | Awal | — | — | — | — |
| GAME-203 | FR-012 | MVP sebagian | Awal | — | — | — | — |
| GAME-204 | FR-040 | MVP | Awal | — | — | — | — |
| GAME-205 | FR-011, FR-041 | Awal | — | — | — | — | — |
| GAME-206 | FR-025, FR-042 | Awal | — | — | — | — | — |
| GAME-207 | FR-042 | MVP | Awal | — | — | — | — |
| GAME-208 | FR-027, FR-028 | Awal | — | — | — | — | — |
| GAME-209 | FR-012 | MVP sebagian | Awal | — | — | — | — |
| GAME-210 | FR-042 | MVP | Awal | — | — | — | — |
| GAME-211 | FR-027 | MVP sebagian | Awal | — | — | — | — |
| GAME-212 | FR-040 | MVP | Awal | — | — | — | — |
| GAME-213 | FR-042 | MVP | Awal | — | — | — | — |
| GAME-214 | FR-043 | MVP sebagian | Awal | — | — | — | — |
| GAME-215 | FR-043 | MVP sebagian | Awal | — | — | — | — |
| GAME-216 | FR-043 | MVP sebagian | Awal | — | — | — | — |
| GAME-217 | FR-011 | MVP | Awal | — | — | — | — |
| GAME-218 | FR-013, FR-041 | Awal | — | — | — | — | — |
| GAME-219 | FR-040 | MVP | Awal | — | — | — | — |
| GAME-220 | FR-040 | MVP | Awal | — | — | — | — |
| GAME-221 | FR-027 | MVP sebagian | Awal | — | — | — | — |
| GAME-222 | FR-041 | MVP | Awal | — | — | — | — |
| GAME-223 | FR-007, FR-011, FR-017 | Awal | — | — | — | — | — |
| GAME-224 | FR-007, FR-017 | Awal | — | — | — | — | — |
| GAME-225 | FR-043 | MVP sebagian | Awal | — | — | — | — |
| GAME-226 | FR-011, FR-021, FR-040 | Awal | — | — | — | — | — |
| GAME-227 | FR-040 | MVP | Awal | — | — | — | — |
| GAME-228 | FR-028 | MVP sebagian | Awal | — | — | — | — |
| GAME-229 | FR-011, FR-041 | Awal | — | — | — | — | — |
| GAME-230 | FR-011, FR-041 | Awal | — | — | — | — | — |
| GAME-231 | FR-044 | MVP sebagian | Awal | — | — | — | — |
| GAME-232 | FR-007, FR-008, FR-045 | Awal | — | — | — | — | — |
| GAME-233 | FR-007, FR-046 | Awal | — | — | — | — | — |
| GAME-234 | FR-007, FR-046 | Awal | — | — | — | — | — |
| GAME-235 | FR-007, FR-046 | Awal | — | — | — | — | — |
| GAME-236 | FR-007 | MVP sebagian | Awal | — | — | — | — |
| GAME-237 | FR-007 | MVP sebagian | Awal | — | — | — | — |
| GAME-238 | FR-007 | MVP sebagian | Awal | — | — | — | — |
| GAME-239 | FR-017, FR-039, FR-045 | Awal | — | — | — | — | — |
| GAME-240 | FR-002, FR-004, FR-007, FR-045 | Awal | — | — | — | — | — |

## [Bab 07 · Gathering](../02-gdd/07-gathering.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-241 | FR-025 | MVP sebagian | Awal | — | — | — | — |
| GAME-242 | FR-047 | MVP sebagian | Awal | — | — | — | — |
| GAME-243 | FR-035, FR-048 | Awal | — | — | — | — | — |
| GAME-244 | FR-048 | MVP sebagian | Awal | — | — | — | — |
| GAME-245 | FR-035 | MVP sebagian | Awal | — | — | — | — |
| GAME-246 | FR-036 | MVP sebagian | Awal | — | — | — | — |
| GAME-247 | FR-035, FR-048 | Awal | — | — | — | — | — |
| GAME-248 | FR-025 | MVP sebagian | Awal | — | — | — | — |
| GAME-249 | FR-047 | MVP sebagian | Awal | — | — | — | — |
| GAME-250 | FR-047 | MVP sebagian | Awal | — | — | — | — |
| GAME-251 | FR-047 | MVP sebagian | Awal | — | — | — | — |
| GAME-252 | FR-048 | MVP sebagian | Awal | — | — | — | — |
| GAME-253 | FR-048 | MVP sebagian | Awal | — | — | — | — |
| GAME-254 | FR-048 | MVP sebagian | Awal | — | — | — | — |

## [Bab 08 · Crafting](../02-gdd/08-crafting.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-281 | FR-025 | MVP sebagian | Awal | — | — | — | — |
| GAME-282 | FR-035, FR-049 | Awal | — | — | — | — | — |
| GAME-283 | FR-030 | MVP sebagian | Awal | — | — | — | — |
| GAME-284 | FR-030 | MVP sebagian | Awal | — | — | — | — |
| GAME-285 | FR-031 | Post-MVP | Awal | — | — | — | — |
| GAME-286 | FR-031 | Post-MVP | Awal | — | — | — | — |
| GAME-287 | FR-049 | MVP | Awal | — | — | — | — |
| GAME-288 | FR-008, FR-028, FR-049 | Awal | — | — | — | — | — |
| GAME-289 | FR-031 | Post-MVP | Awal | — | — | — | — |
| GAME-290 | FR-027, FR-031, FR-050, FR-088 | Awal | — | — | — | — | — |
| GAME-291 | FR-024, FR-050 | Awal | — | — | — | — | — |
| GAME-292 | FR-038 | Post-MVP | Awal | — | — | — | — |
| GAME-293 | FR-030, FR-049 | Awal | — | — | — | — | — |
| GAME-294 | FR-031 | Post-MVP | Awal | — | — | — | — |
| GAME-295 | FR-031 | Post-MVP | Awal | — | — | — | — |
| GAME-296 | FR-030, FR-056 | Awal | — | — | — | — | — |

## [Bab 09 · Recipe](../02-gdd/09-recipe.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-321 | FR-051, FR-053 | Awal | — | — | — | — | — |
| GAME-322 | FR-051 | MVP sebagian | Awal | — | — | — | — |
| GAME-323 | FR-051 | MVP sebagian | Awal | — | — | — | — |
| GAME-324 | FR-051 | MVP sebagian | Awal | — | — | — | — |
| GAME-325 | FR-051 | MVP sebagian | Awal | — | — | — | — |
| GAME-326 | FR-051 | MVP sebagian | Awal | — | — | — | — |
| GAME-327 | FR-051 | MVP sebagian | Awal | — | — | — | — |
| GAME-328 | FR-051 | MVP sebagian | Awal | — | — | — | — |
| GAME-329 | FR-051 | MVP sebagian | Awal | — | — | — | — |
| GAME-330 | FR-051 | MVP sebagian | Awal | — | — | — | — |
| GAME-331 | FR-051 | MVP sebagian | Awal | — | — | — | — |
| GAME-332 | FR-028, FR-051 | Awal | — | — | — | — | — |
| GAME-333 | FR-051, FR-056 | Awal | — | — | — | — | — |
| GAME-334 | FR-029 | Post-MVP | Awal | — | — | — | — |
| GAME-335 | FR-038 | Post-MVP | Awal | — | — | — | — |
| GAME-336 | FR-052 | MVP | Awal | — | — | — | — |
| GAME-337 | FR-037 | Post-MVP | Awal | — | — | — | — |
| GAME-338 | FR-042, FR-052 | Awal | — | — | — | — | — |
| GAME-339 | FR-052 | MVP | Awal | — | — | — | — |
| GAME-340 | FR-028 | MVP sebagian | Awal | — | — | — | — |
| GAME-341 | FR-050, FR-053 | Awal | — | — | — | — | — |
| GAME-342 | FR-027 | MVP sebagian | Awal | — | — | — | — |
| GAME-343 | FR-052 | MVP | Awal | — | — | — | — |
| GAME-344 | FR-008, FR-053 | Awal | — | — | — | — | — |
| GAME-345 | FR-034, FR-035, FR-054 | Awal | — | — | — | — | — |
| GAME-346 | FR-054, FR-057 | Awal | — | — | — | — | — |
| GAME-347 | FR-034, FR-055, FR-057 | Awal | — | — | — | — | — |
| GAME-348 | FR-054, FR-056 | Awal | — | — | — | — | — |
| GAME-349 | FR-025, FR-057 | Awal | — | — | — | — | — |

## [Bab 10 · Cooldown dan energi](../02-gdd/10-cooldown.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-361 | FR-060 | MVP sebagian | Awal | — | — | — | — |
| GAME-362 | FR-058 | MVP sebagian | Awal | — | — | — | — |
| GAME-363 | FR-058 | MVP sebagian | Awal | — | — | — | — |
| GAME-364 | FR-058 | MVP sebagian | Awal | — | — | — | — |
| GAME-365 | FR-058 | MVP sebagian | Awal | — | — | — | — |
| GAME-366 | FR-059 | MVP sebagian | Awal | — | — | — | — |
| GAME-367 | FR-059 | MVP sebagian | Awal | — | — | — | — |
| GAME-368 | FR-017, FR-058, FR-060 | Awal | — | — | — | — | — |
| GAME-369 | FR-058 | MVP sebagian | Awal | — | — | — | — |
| GAME-370 | FR-059 | MVP sebagian | Awal | — | — | — | — |
| GAME-371 | FR-061 | MVP sebagian | Awal | — | — | — | — |
| GAME-372 | FR-002, FR-008, FR-062 | Awal | — | — | — | — | — |
| GAME-373 | FR-062 | MVP | Awal | — | — | — | — |
| GAME-374 | FR-060 | MVP sebagian | Awal | — | — | — | — |
| GAME-375 | FR-059 | MVP sebagian | Awal | — | — | — | — |
| GAME-376 | FR-062 | MVP | Awal | — | — | — | — |
| GAME-377 | FR-017, FR-058 | Awal | — | — | — | — | — |
| GAME-378 | FR-058 | MVP sebagian | Awal | — | — | — | — |
| GAME-379 | FR-004, FR-008, FR-038, FR-058, FR-060 | Awal | — | — | — | — | — |
| GAME-380 | FR-007, FR-010, FR-037, FR-061 | Awal | — | — | — | — | — |
| GAME-381 | FR-015, FR-020, FR-058, FR-059, FR-093, FR-106 | Awal | — | — | — | — | — |

## [Bab 11 · Buff/Debuff](../02-gdd/11-buff-debuff.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-401 | FR-029, FR-063 | Awal | — | — | — | — | — |
| GAME-402 | FR-007, FR-008, FR-029, FR-065 | Awal | — | — | — | — | — |
| GAME-403 | FR-029, FR-064 | Awal | — | — | — | — | — |
| GAME-404 | FR-029, FR-066 | Awal | — | — | — | — | — |
| GAME-405 | FR-008, FR-029, FR-066 | Awal | — | — | — | — | — |
| GAME-406 | FR-029, FR-066 | Awal | — | — | — | — | — |
| GAME-407 | FR-029, FR-063, FR-064 | Awal | — | — | — | — | — |
| GAME-408 | FR-029, FR-064 | Awal | — | — | — | — | — |
| GAME-409 | FR-029 | Post-MVP | Awal | — | — | — | — |
| GAME-410 | FR-063 | Post-MVP | Awal | — | — | — | — |
| GAME-411 | FR-064 | Post-MVP | Awal | — | — | — | — |
| GAME-412 | FR-067 | Future | Awal | — | — | — | — |
| GAME-413 | FR-066 | Post-MVP | Awal | — | — | — | — |
| GAME-414 | FR-029, FR-063 | Awal | — | — | — | — | — |
| GAME-415 | FR-065 | Post-MVP | Awal | — | — | — | — |
| GAME-416 | FR-008, FR-066 | Awal | — | — | — | — | — |

## [Bab 12 · Progression](../02-gdd/12-progression.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-441 | FR-012 | MVP sebagian | Awal | — | — | — | — |
| GAME-442 | FR-068, FR-072, FR-076 | Awal | — | — | — | — | — |
| GAME-443 | FR-008, FR-012, FR-043, FR-068 | Awal | — | — | — | — | — |
| GAME-444 | FR-012, FR-068, FR-159 | MVP sebagian, MVP sebagian, MVP | Awal | — | — | — | — |
| GAME-445 | FR-068, FR-069, FR-075 | Awal | — | — | — | — | — |
| GAME-446 | FR-052, FR-069 | Awal | — | — | — | — | — |
| GAME-447 | FR-014, FR-069 | Awal | — | — | — | — | — |
| GAME-448 | FR-017, FR-070, FR-071 | Awal | — | — | — | — | — |
| GAME-449 | FR-070 | MVP sebagian | Awal | — | — | — | — |
| GAME-450 | FR-008, FR-039, FR-071 | Awal | — | — | — | — | — |
| GAME-451 | FR-012, FR-070, FR-071 | Awal | — | — | — | — | — |
| GAME-452 | FR-043, FR-070 | Awal | — | — | — | — | — |
| GAME-453 | FR-071 | MVP sebagian | Awal | — | — | — | — |
| GAME-454 | FR-014 | Post-MVP | Awal | — | — | — | — |
| GAME-455 | FR-014 | Post-MVP | Awal | — | — | — | — |
| GAME-456 | FR-013, FR-068, FR-071 | Awal | — | — | — | — | — |
| GAME-457 | FR-043, FR-070 | Awal | — | — | — | — | — |
| GAME-458 | FR-071 | MVP sebagian | Awal | — | — | — | — |
| GAME-459 | FR-070 | MVP sebagian | Awal | — | — | — | — |
| GAME-460 | FR-070 | MVP sebagian | Awal | — | — | — | — |
| GAME-461 | FR-028, FR-070 | Awal | — | — | — | — | — |
| GAME-462 | FR-072 | MVP sebagian | Awal | — | — | — | — |
| GAME-463 | FR-072 | MVP sebagian | Awal | — | — | — | — |
| GAME-464 | FR-073 | MVP sebagian | Awal | — | — | — | — |
| GAME-465 | FR-036, FR-057, FR-073 | Awal | — | — | — | — | — |
| GAME-466 | FR-074 | MVP sebagian | Awal | — | — | — | — |
| GAME-467 | FR-033, FR-057, FR-074 | Awal | — | — | — | — | — |
| GAME-468 | FR-026, FR-075 | Awal | — | — | — | — | — |
| GAME-469 | FR-002, FR-003, FR-004, FR-075 | Awal | — | — | — | — | — |
| GAME-470 | FR-004, FR-026, FR-075 | Awal | — | — | — | — | — |
| GAME-471 | FR-002, FR-003, FR-004, FR-009, FR-075 | Awal | — | — | — | — | — |
| GAME-472 | FR-076 | Post-MVP | Awal | — | — | — | — |
| GAME-473 | FR-026, FR-076 | Awal | — | — | — | — | — |
| GAME-474 | FR-026, FR-039, FR-075, FR-076 | Awal | — | — | — | — | — |

## [Bab 13 · Gambling (draf Post-MVP)](../02-gdd/13-gambling.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-481 | — | — | Draf Post-MVP | — | — | — | — |
| GAME-482 | — | — | Draf Post-MVP | — | — | — | — |
| GAME-483 | — | — | Draf Post-MVP | — | — | — | — |
| GAME-484 | — | — | Draf Post-MVP | — | — | — | — |
| GAME-485 | — | — | Draf Post-MVP | — | — | — | — |
| GAME-486 | — | — | Draf Post-MVP | — | — | — | — |
| GAME-487 | — | — | Draf Post-MVP | — | — | — | — |
| GAME-488 | — | — | DEPRECATED | — | — | — | — |
| GAME-489 | — | — | Draf Post-MVP | — | — | — | — |
| GAME-490 | — | — | Draf Post-MVP | — | — | — | — |

## [Bab 14 · Marketplace](../02-gdd/14-marketplace.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-521 | FR-077 | MVP sebagian | Awal | — | — | — | — |
| GAME-522 | FR-020, FR-077, FR-078 | Awal | — | — | — | — | — |
| GAME-523 | FR-004, FR-018, FR-023, FR-077, FR-078 | Awal | — | — | — | — | — |
| GAME-524 | FR-003, FR-004, FR-018, FR-020, FR-078 | Awal | — | — | — | — | — |
| GAME-525 | FR-077, FR-079 | Awal | — | — | — | — | — |
| GAME-526 | FR-077 | MVP sebagian | Awal | — | — | — | — |
| GAME-527 | FR-078 | MVP sebagian | Awal | — | — | — | — |
| GAME-528 | FR-004, FR-078 | Awal | — | — | — | — | — |
| GAME-529 | FR-003, FR-078 | Awal | — | — | — | — | — |
| GAME-530 | FR-018, FR-025 | Awal | — | — | — | — | — |
| GAME-531 | FR-028, FR-078 | Awal | — | — | — | — | — |
| GAME-532 | FR-009, FR-077, FR-078 | Awal | — | — | — | — | — |
| GAME-533 | FR-018, FR-078 | Awal | — | — | — | — | — |
| GAME-534 | FR-004, FR-078 | Awal | — | — | — | — | — |
| GAME-535 | FR-078 | MVP sebagian | Awal | — | — | — | — |
| GAME-536 | FR-078 | MVP sebagian | Awal | — | — | — | — |
| GAME-537 | FR-021, FR-077, FR-079 | Awal | — | — | — | — | — |
| GAME-538 | FR-079 | MVP sebagian | Awal | — | — | — | — |
| GAME-539 | FR-079 | MVP sebagian | Awal | — | — | — | — |
| GAME-540 | FR-079 | MVP sebagian | Awal | — | — | — | — |
| GAME-541 | FR-032, FR-080 | Awal | — | — | — | — | — |
| GAME-542 | FR-080, FR-081, FR-117 | Awal | — | — | — | — | — |
| GAME-543 | FR-020, FR-080, FR-081, FR-115, FR-117 | Awal | — | — | — | — | — |
| GAME-544 | FR-080 | Post-MVP | Awal | — | — | — | — |
| GAME-545 | FR-021, FR-081 | Awal | — | — | — | — | — |
| GAME-546 | FR-080, FR-081 | Awal | — | — | — | — | — |
| GAME-547 | FR-082, FR-083 | Awal | — | — | — | — | — |
| GAME-548 | FR-038, FR-082, FR-083 | Awal | — | — | — | — | — |
| GAME-549 | FR-020, FR-082, FR-083 | Awal | — | — | — | — | — |
| GAME-550 | FR-020, FR-082, FR-083 | Awal | — | — | — | — | — |
| GAME-551 | FR-084 | MVP | Awal | — | — | — | — |
| GAME-552 | FR-086 | MVP sebagian | Awal | — | — | — | — |
| GAME-553 | FR-074, FR-079, FR-087 | Awal | — | — | — | — | — |
| GAME-554 | FR-030, FR-085, FR-086, FR-087, FR-088 | Awal | — | — | — | — | — |
| GAME-555 | FR-021, FR-086, FR-087 | Awal | — | — | — | — | — |
| GAME-556 | FR-082, FR-083 | Awal | — | — | — | — | — |
| GAME-557 | FR-086, FR-087 | Awal | — | — | — | — | — |
| GAME-558 | FR-023, FR-038, FR-082 | Awal | — | — | — | — | — |
| GAME-559 | FR-083, FR-087 | Awal | — | — | — | — | — |
| GAME-560 | FR-086, FR-087 | Awal | — | — | — | — | — |

## [Bab 15 · Trading](../02-gdd/15-trading.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-561 | FR-088 | Post-MVP | Awal | — | — | — | — |
| GAME-562 | FR-088 | Post-MVP | Awal | — | — | — | — |
| GAME-563 | FR-018, FR-088 | Awal | — | — | — | — | — |
| GAME-564 | FR-088 | Post-MVP | Awal | — | — | — | — |
| GAME-565 | FR-018, FR-088 | Awal | — | — | — | — | — |
| GAME-566 | FR-089, FR-090 | Awal | — | — | — | — | — |
| GAME-567 | FR-088 | Post-MVP | Awal | — | — | — | — |
| GAME-568 | FR-018, FR-025, FR-088 | Awal | — | — | — | — | — |
| GAME-569 | FR-032, FR-088 | Awal | — | — | — | — | — |
| GAME-570 | FR-089 | Post-MVP | Awal | — | — | — | — |
| GAME-571 | FR-018, FR-088 | Awal | — | — | — | — | — |
| GAME-572 | FR-019, FR-089 | Awal | — | — | — | — | — |
| GAME-573 | FR-089 | Post-MVP | Awal | — | — | — | — |
| GAME-574 | FR-089 | Post-MVP | Awal | — | — | — | — |
| GAME-575 | FR-032 | MVP sebagian | Awal | — | — | — | — |
| GAME-576 | FR-015, FR-088, FR-090 | Awal | — | — | — | — | — |
| GAME-577 | FR-090 | Post-MVP | Awal | — | — | — | — |
| GAME-578 | FR-032, FR-090 | Awal | — | — | — | — | — |
| GAME-579 | FR-090 | Post-MVP | Awal | — | — | — | — |
| GAME-580 | FR-018, FR-021, FR-088, FR-090 | Awal | — | — | — | — | — |

## [Bab 16 · Marriage](../02-gdd/16-marriage.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-601 | FR-091 | Post-MVP | Awal | — | — | — | — |
| GAME-602 | FR-092 | Post-MVP | Awal | — | — | — | — |
| GAME-603 | FR-092 | Post-MVP | Awal | — | — | — | — |
| GAME-604 | FR-091 | Post-MVP | Awal | — | — | — | — |
| GAME-605 | FR-094 | Post-MVP | Awal | — | — | — | — |
| GAME-606 | FR-094 | Post-MVP | Awal | — | — | — | — |
| GAME-607 | FR-091 | Post-MVP | Awal | — | — | — | — |
| GAME-608 | FR-091 | Post-MVP | Awal | — | — | — | — |
| GAME-609 | FR-092 | Post-MVP | Awal | — | — | — | — |
| GAME-610 | FR-092 | Post-MVP | Awal | — | — | — | — |
| GAME-611 | FR-091 | Post-MVP | Awal | — | — | — | — |
| GAME-612 | FR-094 | Post-MVP | Awal | — | — | — | — |
| GAME-613 | FR-093 | Post-MVP | Awal | — | — | — | — |
| GAME-614 | FR-045, FR-093 | Awal | — | — | — | — | — |
| GAME-615 | FR-093 | Post-MVP | Awal | — | — | — | — |
| GAME-616 | FR-092, FR-093 | Awal | — | — | — | — | — |
| GAME-617 | FR-094 | Post-MVP | Awal | — | — | — | — |

## [Bab 17 · Housing](../02-gdd/17-housing.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-641 | FR-095, FR-097 | Awal | — | — | — | — | — |
| GAME-642 | FR-021, FR-096, FR-097 | Awal | — | — | — | — | — |
| GAME-643 | FR-014, FR-099 | Awal | — | — | — | — | — |
| GAME-644 | FR-069, FR-099 | Awal | — | — | — | — | — |
| GAME-645 | FR-098, FR-100 | Awal | — | — | — | — | — |
| GAME-646 | FR-100 | Post-MVP | Awal | — | — | — | — |
| GAME-647 | FR-099, FR-100 | Awal | — | — | — | — | — |
| GAME-648 | FR-101 | Post-MVP | Awal | — | — | — | — |
| GAME-649 | FR-098, FR-100 | Awal | — | — | — | — | — |
| GAME-650 | FR-096 | Post-MVP | Awal | — | — | — | — |
| GAME-651 | FR-099 | Post-MVP | Awal | — | — | — | — |
| GAME-652 | FR-035, FR-095 | Awal | — | — | — | — | — |
| GAME-653 | FR-096, FR-097 | Awal | — | — | — | — | — |
| GAME-654 | FR-100, FR-101 | Awal | — | — | — | — | — |
| GAME-655 | FR-101 | Post-MVP | Awal | — | — | — | — |
| GAME-656 | FR-098, FR-101 | Awal | — | — | — | — | — |
| GAME-657 | FR-096 | Post-MVP | Awal | — | — | — | — |
| GAME-658 | FR-100 | Post-MVP | Awal | — | — | — | — |
| GAME-659 | FR-034, FR-095 | Awal | — | — | — | — | — |

## [Bab 18 · Quest](../02-gdd/18-quest.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-681 | FR-016 | MVP | Awal | — | — | — | — |
| GAME-682 | FR-016 | MVP | Awal | — | — | — | — |
| GAME-683 | FR-016, FR-102 | Awal | — | — | — | — | — |
| GAME-684 | FR-074, FR-103, FR-104 | Awal | — | — | — | — | — |
| GAME-685 | FR-052, FR-070 | Awal | — | — | — | — | — |
| GAME-686 | FR-070 | MVP sebagian | Awal | — | — | — | — |
| GAME-687 | FR-070, FR-102 | Awal | — | — | — | — | — |
| GAME-688 | FR-102, FR-103 | Awal | — | — | — | — | — |
| GAME-689 | FR-103 | MVP sebagian | Awal | — | — | — | — |
| GAME-690 | FR-070 | MVP sebagian | Awal | — | — | — | — |
| GAME-691 | FR-105 | Future | Awal | — | — | — | — |
| GAME-692 | FR-016 | MVP | Awal | — | — | — | — |
| GAME-693 | FR-030, FR-104 | Awal | — | — | — | — | — |
| GAME-694 | FR-060 | MVP sebagian | Awal | — | — | — | — |
| GAME-695 | FR-013, FR-016, FR-102, FR-104 | Awal | — | — | — | — | — |
| GAME-696 | FR-065, FR-071, FR-103 | Awal | — | — | — | — | — |
| GAME-697 | FR-074, FR-103, FR-104 | Awal | — | — | — | — | — |
| GAME-698 | FR-032, FR-104 | Awal | — | — | — | — | — |
| GAME-699 | FR-106 | MVP | Awal | — | — | — | — |
| GAME-700 | FR-009, FR-016, FR-106 | Awal | — | — | — | — | — |
| GAME-701 | FR-016, FR-106 | Awal | — | — | — | — | — |
| GAME-702 | FR-107 | MVP | Awal | — | — | — | — |
| GAME-703 | FR-032, FR-107 | Awal | — | — | — | — | — |
| GAME-704 | FR-013, FR-106, FR-107 | Awal | — | — | — | — | — |
| GAME-705 | FR-009, FR-068, FR-102, FR-104 | Awal | — | — | — | — | — |
| GAME-706 | FR-159 | MVP | Awal | — | — | — | — |
| GAME-707 | FR-159 | MVP | Awal | — | — | — | — |
| GAME-708 | FR-159 | MVP | Awal | — | — | — | — |
| GAME-709 | FR-068, FR-159 | MVP sebagian, MVP | Awal | — | — | — | — |
| GAME-710 | FR-159 | MVP | Awal | — | — | — | — |
| GAME-711 | FR-068, FR-160 | MVP sebagian, MVP | Awal | — | — | — | — |
| GAME-712 | FR-159, FR-160 | MVP | Awal | — | — | — | — |
| GAME-713 | FR-160 | MVP | Awal | — | — | — | — |
| GAME-714 | FR-160 | MVP | Awal | — | — | — | — |
| GAME-715 | FR-160 | MVP | Awal | — | — | — | — |

## [Bab 19 · Achievement](../02-gdd/19-achievement.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-721 | FR-012, FR-108 | Awal | — | — | — | — | — |
| GAME-722 | FR-108 | MVP sebagian | Awal | — | — | — | — |
| GAME-723 | FR-109 | MVP | Awal | — | — | — | — |
| GAME-724 | FR-109 | MVP | Awal | — | — | — | — |
| GAME-725 | FR-108 | MVP sebagian | Awal | — | — | — | — |
| GAME-726 | FR-109 | MVP | Awal | — | — | — | — |
| GAME-727 | FR-108 | MVP sebagian | Awal | — | — | — | — |
| GAME-728 | FR-109 | MVP | Awal | — | — | — | — |
| GAME-729 | FR-108 | MVP sebagian | Awal | — | — | — | — |
| GAME-730 | FR-109 | MVP | Awal | — | — | — | — |
| GAME-731 | FR-108 | MVP sebagian | Awal | — | — | — | — |
| GAME-732 | FR-108 | MVP sebagian | Awal | — | — | — | — |

## [Bab 20 · Event](../02-gdd/20-event.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-761 | FR-111 | Post-MVP | Awal | — | — | — | — |
| GAME-762 | FR-030, FR-111 | Awal | — | — | — | — | — |
| GAME-763 | FR-074, FR-110 | Awal | — | — | — | — | — |
| GAME-764 | FR-111 | Post-MVP | Awal | — | — | — | — |
| GAME-765 | FR-110 | Post-MVP | Awal | — | — | — | — |
| GAME-766 | FR-111, FR-112 | Awal | — | — | — | — | — |
| GAME-767 | FR-110 | Post-MVP | Awal | — | — | — | — |
| GAME-768 | FR-112 | Post-MVP | Awal | — | — | — | — |
| GAME-769 | FR-110 | Post-MVP | Awal | — | — | — | — |
| GAME-770 | FR-111 | Post-MVP | Awal | — | — | — | — |
| GAME-771 | FR-110 | Post-MVP | Awal | — | — | — | — |
| GAME-772 | FR-111, FR-112 | Awal | — | — | — | — | — |
| GAME-773 | FR-032, FR-111 | Awal | — | — | — | — | — |
| GAME-774 | FR-032, FR-111 | Awal | — | — | — | — | — |
| GAME-775 | FR-074, FR-113 | Awal | — | — | — | — | — |
| GAME-776 | FR-039, FR-076, FR-114 | Awal | — | — | — | — | — |
| GAME-777 | FR-076, FR-113, FR-114 | Awal | — | — | — | — | — |

## [Bab 21 · Moderation](../02-gdd/21-moderation.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-801 | FR-115 | MVP sebagian | Awal | — | — | — | — |
| GAME-802 | FR-005, FR-006, FR-116, FR-119 | Awal | — | — | — | — | — |
| GAME-803 | FR-006, FR-086, FR-119, FR-121 | Awal | — | — | — | — | — |
| GAME-804 | FR-115 | MVP sebagian | Awal | — | — | — | — |
| GAME-805 | FR-116, FR-118 | Awal | — | — | — | — | — |
| GAME-806 | FR-007, FR-115, FR-116 | Awal | — | — | — | — | — |
| GAME-807 | FR-004, FR-007, FR-078, FR-115 | Awal | — | — | — | — | — |
| GAME-808 | FR-120 | MVP | Awal | — | — | — | — |
| GAME-809 | FR-006, FR-119 | Awal | — | — | — | — | — |
| GAME-810 | FR-006, FR-120 | Awal | — | — | — | — | — |
| GAME-811 | FR-005, FR-006, FR-120 | Awal | — | — | — | — | — |
| GAME-812 | FR-120 | MVP | Awal | — | — | — | — |
| GAME-813 | FR-006, FR-120 | Awal | — | — | — | — | — |
| GAME-814 | FR-115, FR-161 | MVP sebagian, MVP | Awal | — | — | — | — |
| GAME-815 | FR-115, FR-116 | Awal | — | — | — | — | — |
| GAME-816 | FR-005, FR-006, FR-119 | Awal | — | — | — | — | — |
| GAME-817 | FR-005, FR-119 | Awal | — | — | — | — | — |
| GAME-818 | FR-006, FR-118 | Awal | — | — | — | — | — |
| GAME-819 | FR-116, FR-117 | Awal | — | — | — | — | — |
| GAME-820 | FR-086, FR-121 | Awal | — | — | — | — | — |
| GAME-821 | FR-117 | MVP sebagian | Awal | — | — | — | — |
| GAME-822 | FR-118 | MVP sebagian | Awal | — | — | — | — |
| GAME-823 | FR-121 | Post-MVP | Awal | — | — | — | — |
| GAME-824 | FR-116 | MVP sebagian | Awal | — | — | — | — |
| GAME-825 | FR-115, FR-161 | MVP sebagian, MVP | Awal | — | — | — | — |
| GAME-826 | FR-161 | MVP | Awal | — | — | — | — |
| GAME-827 | FR-115, FR-161 | MVP sebagian, MVP | Awal | — | — | — | — |
| GAME-828 | FR-115, FR-161 | MVP sebagian, MVP | Awal | — | — | — | — |
| GAME-829 | FR-116, FR-117, FR-158, FR-161 | MVP sebagian, MVP sebagian, MVP, MVP | Awal | — | — | — | — |
| GAME-830 | FR-115, FR-161 | MVP sebagian, MVP | Awal | — | — | — | — |
| GAME-831 | FR-161 | MVP | Awal | — | — | — | — |

## [Bab 22 · Anti-Exploit Rules](../02-gdd/22-anti-exploit.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-841 | FR-074, FR-103, FR-110 | Awal | — | — | — | — | — |
| GAME-842 | FR-041 | MVP | Awal | — | — | — | — |
| GAME-843 | FR-098 | Post-MVP | Awal | — | — | — | — |
| GAME-844 | FR-019 | MVP sebagian | Awal | — | — | — | — |
| GAME-845 | FR-112 | Post-MVP | Awal | — | — | — | — |
| GAME-846 | FR-122 | Post-MVP | Awal | — | — | — | — |
| GAME-847 | FR-123 | MVP sebagian | Awal | — | — | — | — |
| GAME-848 | FR-123 | MVP sebagian | Awal | — | — | — | — |
| GAME-849 | FR-002, FR-004, FR-007, FR-026, FR-033, FR-039, FR-054, FR-055, FR-076, FR-113, FR-114, FR-124 | Awal | — | — | — | — | — |

## [Bab 23 · Temuan server](../02-gdd/23-temuan.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-901 | FR-126, FR-127 | Awal | — | — | — | — | — |
| GAME-902 | FR-125 | Post-MVP | Awal | — | — | — | — |
| GAME-903 | FR-127, FR-128 | Awal | — | — | — | — | — |
| GAME-904 | FR-125 | Post-MVP | Awal | — | — | — | — |
| GAME-905 | FR-125 | Post-MVP | Awal | — | — | — | — |
| GAME-906 | FR-126 | Post-MVP | Awal | — | — | — | — |
| GAME-907 | FR-127, FR-128, FR-129 | Awal | — | — | — | — | — |
| GAME-908 | FR-126 | Post-MVP | Awal | — | — | — | — |
| GAME-909 | FR-127 | Post-MVP | Awal | — | — | — | — |
| GAME-910 | FR-127 | Post-MVP | Awal | — | — | — | — |
| GAME-911 | FR-127, FR-128 | Awal | — | — | — | — | — |
| GAME-912 | FR-128 | Post-MVP | Awal | — | — | — | — |
| GAME-913 | FR-126 | Post-MVP | Awal | — | — | — | — |
| GAME-914 | FR-129, FR-139 | Awal | — | — | — | — | — |
| GAME-915 | FR-066, FR-129 | Awal | — | — | — | — | — |
| GAME-916 | FR-125 | Post-MVP | Awal | — | — | — | — |
| GAME-917 | FR-128 | Post-MVP | Awal | — | — | — | — |
| GAME-918 | FR-126, FR-128, FR-129 | Awal | — | — | — | — | — |
| GAME-919 | FR-129 | Post-MVP | Awal | — | — | — | — |

## [Bab 24 · Boss](../02-gdd/24-boss.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-931 | FR-030, FR-134 | Awal | — | — | — | — | — |
| GAME-932 | FR-130, FR-131 | Awal | — | — | — | — | — |
| GAME-933 | FR-131 | Post-MVP | Awal | — | — | — | — |
| GAME-934 | FR-033, FR-060, FR-132 | Awal | — | — | — | — | — |
| GAME-935 | FR-134 | Post-MVP | Awal | — | — | — | — |
| GAME-936 | FR-132 | Post-MVP | Awal | — | — | — | — |
| GAME-937 | FR-132 | Post-MVP | Awal | — | — | — | — |
| GAME-938 | FR-131 | Post-MVP | Awal | — | — | — | — |
| GAME-939 | FR-132 | Post-MVP | Awal | — | — | — | — |
| GAME-940 | FR-060, FR-064, FR-132 | Awal | — | — | — | — | — |
| GAME-941 | FR-134, FR-139 | Awal | — | — | — | — | — |
| GAME-942 | FR-135 | Post-MVP | Awal | — | — | — | — |
| GAME-943 | FR-131 | Post-MVP | Awal | — | — | — | — |
| GAME-944 | FR-032, FR-134, FR-136 | Awal | — | — | — | — | — |
| GAME-945 | FR-133 | Post-MVP | Awal | — | — | — | — |
| GAME-946 | FR-133 | Post-MVP | Awal | — | — | — | — |
| GAME-947 | FR-136 | Post-MVP | Awal | — | — | — | — |
| GAME-948 | FR-134, FR-136 | Awal | — | — | — | — | — |
| GAME-949 | FR-130 | Post-MVP | Awal | — | — | — | — |
| GAME-950 | FR-133, FR-134 | Awal | — | — | — | — | — |
| GAME-951 | FR-130 | Post-MVP | Awal | — | — | — | — |
| GAME-952 | FR-130, FR-131 | Awal | — | — | — | — | — |
| GAME-953 | FR-070, FR-130 | Awal | — | — | — | — | — |

## [Bab 25 · Mahakarya](../02-gdd/25-mahakarya.md)

| Sumber | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| GAME-966 | FR-140 | Post-MVP | Awal | — | — | — | — |
| GAME-967 | FR-070, FR-137 | Awal | — | — | — | — | — |
| GAME-968 | FR-137, FR-138, FR-140 | Awal | — | — | — | — | — |
| GAME-969 | FR-137 | Post-MVP | Awal | — | — | — | — |
| GAME-970 | FR-033, FR-140 | Awal | — | — | — | — | — |
| GAME-971 | FR-030, FR-140 | Awal | — | — | — | — | — |
| GAME-972 | FR-141 | Post-MVP | Awal | — | — | — | — |
| GAME-973 | FR-138 | Post-MVP | Awal | — | — | — | — |
| GAME-974 | FR-140, FR-141 | Awal | — | — | — | — | — |
| GAME-975 | FR-031, FR-050, FR-142 | Awal | — | — | — | — | — |
| GAME-976 | FR-137, FR-138, FR-140 | Awal | — | — | — | — | — |
| GAME-977 | FR-141 | Post-MVP | Awal | — | — | — | — |
| GAME-978 | FR-139 | Post-MVP | Awal | — | — | — | — |
| GAME-979 | FR-050, FR-142 | Awal | — | — | — | — | — |
| GAME-980 | FR-138 | Post-MVP | Awal | — | — | — | — |
| GAME-981 | FR-140 | Post-MVP | Awal | — | — | — | — |

## Web admin

OQ-005 dan OQ-007 menjadi sumber tujuh belas fungsi aplikasi Owner (CR-016), termasuk empat tambahan dari CR-012 dan CR-013 serta satu dari CR-022. Seluruh baris memiliki tautan awal. FR-006 juga berlaku pada setiap perubahan nilai atau hak akses. FR-115–121 menguji aturan moderasi terkait di GDD secara terpisah. Cakupan log mengikuti OQ-075. OQ-013 dan OQ-021 membahas situs pemain. OQ-109 sampai OQ-112 memperinci indikator, konfigurasi, maintenance dan pencarian. OQ-117 menetapkan periode 7 hari permainan untuk pemain aktif dan pendapatan rata-rata per profesi (FR-143, UC-010). OQ-122 menetapkan pengelompokan pendapatan per profesi dan OQ-123 menetapkan harga rata-rata barang di pasar. CR-020 menambah perputaran antarpemain, barang buatan yang laku dan uang di 10% pemain teratas. Lihat [pemetaan panel](#alur-panel) untuk SEC dan use case tiap fungsi.

| Sumber dan fungsi | Requirement | Rilis | Status | Komponen | Entitas DB | Endpoint / Command | Test Case |
|---|---|---|---|---|---|---|---|
| OQ-005/OQ-007, OQ-022, OQ-040, OQ-109, OQ-117, OQ-122, OQ-123 dan CR-020 · Dashboard dan panel kesehatan ekonomi | FR-143 | MVP sebagian | Awal | — | — | — | — |
| OQ-005/OQ-007, OQ-103, OQ-110 · Konfigurasi | FR-144 | MVP sebagian | Awal | — | — | — | — |
| OQ-005/OQ-007 · Koreksi saldo melalui entri ledger kompensasi | FR-145 | MVP | Awal | — | — | — | — |
| OQ-005/OQ-007 · Edit inventory pemain | FR-146 | MVP | Awal | — | — | — | — |
| OQ-005/OQ-007 · Role dan kewenangan staf | FR-147 | MVP sebagian | Awal | — | — | — | — |
| OQ-005/OQ-007 · Log aktivitas staf dan pemilik | FR-148 | MVP sebagian | Awal | — | — | — | — |
| OQ-005/OQ-007, OQ-075, OQ-109 · Statistik pemain | FR-149 | MVP | Awal | — | — | — | — |
| OQ-005/OQ-007, OQ-111, OQ-125, OQ-127, OQ-137, CR-017 · Switch maintenance dan layanan terputus | FR-150 | MVP sebagian | Awal | — | — | — | — |
| OQ-005/OQ-007, OQ-112 · Pencarian dan profil pemain | FR-151 | MVP | Awal | — | — | — | — |
| OQ-005/OQ-007 · Riwayat ledger per pemain (hanya baca) | FR-005 | MVP sebagian | Awal | — | — | — | — |
| OQ-005/OQ-007 · Freeze/suspend pemain | FR-152 | MVP | Awal | — | — | — | — |
| OQ-005/OQ-007 · Konfirmasi dua langkah dan alasan wajib untuk perubahan nilai atau hak akses | FR-006 | MVP sebagian | Awal | — | — | — | — |
| OQ-005/OQ-007, OQ-126, CR-012 · Mematikan dan menyalakan satu fitur | FR-153 | MVP | Awal | — | — | — | — |
| OQ-005/OQ-007, CR-012 · Persetujuan server selama masa uji | FR-154 | MVP | Awal | — | — | — | — |
| OQ-005/OQ-007, CR-012 · Quest Onee-sama melalui panel | FR-155 | MVP | Awal | — | — | — | — |
| OQ-005/OQ-007, CR-012, CR-013 · Keluhan dan sanksi melalui panel | FR-158 | MVP | Awal | — | — | — | — |
| OQ-030, CR-022 · Daftar dugaan akun ganda | FR-161 | MVP | Awal | — | — | — | — |
| OQ-021, CR-012 · Kunci barang oleh pemain (situs dan Discord) | FR-156 | MVP | Awal | — | — | — | — |
| OQ-013, OQ-021, CR-012 · Pencarian profil publik di situs | FR-157 | MVP | Awal | — | — | — | — |

## Kriteria mutu terkait keputusan PO

| Sumber | Requirement | Pemeriksaan |
|---|---|---|
| OQ-074, OQ-117 | NFR-001, NFR-002, NFR-003 | Beban dan ambang menurut OQ-074. Ukur selama 1 jam menurut OQ-117. |
| OQ-074 | NFR-004, NFR-005, NFR-006, NFR-007 | Pemulihan nilai, deteksi gangguan, cakupan uji otomatis dan ketersediaan menurut [SRS §5](OS-SRS-001_Software-Requirements-Specification.md#5-non-functional-requirements). |
| OQ-077 | NFR-008 | Ukuran log setelah kompresi dan keutuhan catatan menurut [SRS §5](OS-SRS-001_Software-Requirements-Specification.md#5-non-functional-requirements) dan SEC-005. |
| CR-014 | NFR-009, NFR-010, NFR-011 | Memori, ukuran dan waktu buka halaman menurut [SRS §5](OS-SRS-001_Software-Requirements-Specification.md#5-non-functional-requirements). |
| CR-016 | NFR-012 | Ukuran `.exe` dan pemasang aplikasi Owner menurut [SRS §5](OS-SRS-001_Software-Requirements-Specification.md#5-non-functional-requirements). |

## Kontrol keamanan

[OS-SRS-001 §6](OS-SRS-001_Software-Requirements-Specification.md#6-security-requirements-dan-audit) memuat sumber dan kriteria setiap kontrol. Tautan di bawah menunjukkan tempat menguji kontrol bersama FR. Sumber fungsi panel tetap OQ-005/OQ-007.

| Kontrol | Penerapan | FR terkait |
|---|---|---|
| [SEC-001](OS-SRS-001_Software-Requirements-Specification.md#sec-001--identitas-pemain) | Identitas pemain di kedua kanal | FR-001, FR-009, FR-010 |
| [SEC-002](OS-SRS-001_Software-Requirements-Specification.md#sec-002--sesi-situs-dan-panel) | Sesi situs dan seluruh panel | FR-009, FR-010, seluruh alur panel |
| [SEC-003](OS-SRS-001_Software-Requirements-Specification.md#sec-003--izin-per-tindakan) | Izin per fungsi dan sasaran | Seluruh alur panel |
| [SEC-004](OS-SRS-001_Software-Requirements-Specification.md#sec-004--cakupan-konfirmasi) | Konfirmasi terikat pelaku dan tindakan | FR-006 dan perubahan pada alur panel |
| [SEC-005](OS-SRS-001_Software-Requirements-Specification.md#sec-005--riwayat-aktivitas) | Aktivitas sejak login, perintah dan penolakan (OQ-075, OQ-109, OQ-113) | Semua FR, termasuk FR-088, FR-091, FR-125, FR-130, FR-148, FR-149 |
| [SEC-006](OS-SRS-001_Software-Requirements-Specification.md#sec-006--keterlacakan-nilai) | Keadaan dan riwayat nilai | FR-005, FR-018, FR-081, FR-088, FR-145, FR-146 |
| [SEC-007](OS-SRS-001_Software-Requirements-Specification.md#sec-007--kesatuan-perubahan-dan-bukti) | Perubahan dan bukti tidak terpisah | Setiap mutasi nilai, termasuk FR-004, FR-018, FR-120 |
| [SEC-008](OS-SRS-001_Software-Requirements-Specification.md#sec-008--persaingan-lintas-kanal) | Persaingan dan pembekuan | FR-004, FR-019, FR-078, FR-081, FR-115, FR-117, FR-124 |
| [SEC-009](OS-SRS-001_Software-Requirements-Specification.md#sec-009--batas-permintaan) | OQ-116 dan OQ-121. Tiap akun memiliki dua jatah terpisah, masing-masing 5 aksi per 10 detik bergulir. Uji keduanya pada staf yang juga bermain. | FR-007, FR-009, FR-046, FR-061, FR-149 dan seluruh alur panel. Bedakan dari FR-060, FR-082 dan FR-125 |
| [SEC-010](OS-SRS-001_Software-Requirements-Specification.md#sec-010--fungsi-owner-tertutup-dari-internet) | Layanan admin tidak dapat dicapai dari alamat publik (CR-016) | Seluruh alur panel |
| [SEC-011](OS-SRS-001_Software-Requirements-Specification.md#sec-011--pin-aplikasi-owner) | PIN saat masuk dan pada tindakan berat (CR-016) | FR-006, FR-117, FR-145, FR-146, FR-158 dan seluruh alur panel |

## Alur pemain

[OS-SRS-002](OS-SRS-002_Use-Case-User-Story-Catalogue.md) merinci tiap alur. SEC-001 dan SEC-005 berlaku di semua baris, SEC-002 untuk akses pribadi di situs. SEC-009 menghitung command Discord lintas server bersama aksi pemain yang mengubah data di situs. Membaca halaman, memilih jawaban cerita dan menekan tombol lanjutan command tidak memakai jatah. Klik ganda pada tombol yang sama diproses sekali. Setiap penolakan command tercatat. Penolakan karena aturan permainan memakai satu kesempatan. Hanya penolakan karena batas permintaan yang tidak memakai jatah.

| Use case | Alur | FR terkait | Kontrol tambahan |
|---|---|---|---|
| [UC-001](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-001--menempa-perlengkapan-lanjutan) | Menempa perlengkapan lanjutan | FR-027, FR-028, FR-030, FR-036, FR-043, FR-049, FR-051, FR-052, FR-060 | [SEC-006](OS-SRS-001_Software-Requirements-Specification.md#sec-006--keterlacakan-nilai), [SEC-007](OS-SRS-001_Software-Requirements-Specification.md#sec-007--kesatuan-perubahan-dan-bukti) |
| [UC-002](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-002--membeli-paket-di-pasar) | Membeli paket di pasar | FR-009, FR-018, FR-019, FR-020, FR-077, FR-078, FR-084 | [SEC-006](OS-SRS-001_Software-Requirements-Specification.md#sec-006--keterlacakan-nilai), [SEC-007](OS-SRS-001_Software-Requirements-Specification.md#sec-007--kesatuan-perubahan-dan-bukti), [SEC-008](OS-SRS-001_Software-Requirements-Specification.md#sec-008--persaingan-lintas-kanal) |
| [UC-003](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-003--menawar-barang-langka) | Menawar barang langka | FR-019, FR-021, FR-032, FR-080, FR-081, FR-117 | [SEC-006](OS-SRS-001_Software-Requirements-Specification.md#sec-006--keterlacakan-nilai), [SEC-007](OS-SRS-001_Software-Requirements-Specification.md#sec-007--kesatuan-perubahan-dan-bukti), [SEC-008](OS-SRS-001_Software-Requirements-Specification.md#sec-008--persaingan-lintas-kanal) |
| [UC-004](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-004--menyepakati-jual-beli-langsung) | Menyepakati jual beli langsung | FR-018, FR-019, FR-021, FR-088, FR-089 | [SEC-006](OS-SRS-001_Software-Requirements-Specification.md#sec-006--keterlacakan-nilai), [SEC-007](OS-SRS-001_Software-Requirements-Specification.md#sec-007--kesatuan-perubahan-dan-bukti), [SEC-008](OS-SRS-001_Software-Requirements-Specification.md#sec-008--persaingan-lintas-kanal) |
| [UC-005](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-005--menerima-lamaran-pada-sesi-berikutnya) | Menerima lamaran pada sesi berikutnya | FR-009, FR-091, FR-092 | Tidak ada |
| [UC-006](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-006--menuntaskan-ujian-dua-cabang) | Menuntaskan ujian dua cabang | FR-027, FR-050, FR-052, FR-070, FR-071, FR-102 | [SEC-006](OS-SRS-001_Software-Requirements-Specification.md#sec-006--keterlacakan-nilai), [SEC-007](OS-SRS-001_Software-Requirements-Specification.md#sec-007--kesatuan-perubahan-dan-bukti) |
| [UC-007](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-007--menghadapi-boss-bersama) | Menghadapi boss bersama | FR-070, FR-130, FR-131, FR-132, FR-133, FR-134, FR-135, FR-136 | [SEC-006](OS-SRS-001_Software-Requirements-Specification.md#sec-006--keterlacakan-nilai), [SEC-007](OS-SRS-001_Software-Requirements-Specification.md#sec-007--kesatuan-perubahan-dan-bukti) |
| [UC-008](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-008--membuat-mahakarya) | Membuat Mahakarya | FR-070, FR-137, FR-138, FR-139, FR-140, FR-141 | [SEC-006](OS-SRS-001_Software-Requirements-Specification.md#sec-006--keterlacakan-nilai), [SEC-007](OS-SRS-001_Software-Requirements-Specification.md#sec-007--kesatuan-perubahan-dan-bukti) |
| [UC-009](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-009--membeli-alat-untuk-praktik) | Membeli alat untuk praktik | FR-003, FR-004, FR-026, FR-075 | [SEC-006](OS-SRS-001_Software-Requirements-Specification.md#sec-006--keterlacakan-nilai), [SEC-007](OS-SRS-001_Software-Requirements-Specification.md#sec-007--kesatuan-perubahan-dan-bukti), [SEC-008](OS-SRS-001_Software-Requirements-Specification.md#sec-008--persaingan-lintas-kanal) |
| [UC-026](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-026--mengisi-titipan-onee-sama) | Mengisi titipan Onee-sama | FR-018, FR-068, FR-078, FR-159 | [SEC-006](OS-SRS-001_Software-Requirements-Specification.md#sec-006--keterlacakan-nilai), [SEC-007](OS-SRS-001_Software-Requirements-Specification.md#sec-007--kesatuan-perubahan-dan-bukti), [SEC-008](OS-SRS-001_Software-Requirements-Specification.md#sec-008--persaingan-lintas-kanal) |
| [UC-027](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-027--berbelanja-di-toko-onee-sama) | Berbelanja di Toko Onee-sama | FR-021, FR-022, FR-068, FR-160 | [SEC-006](OS-SRS-001_Software-Requirements-Specification.md#sec-006--keterlacakan-nilai), [SEC-007](OS-SRS-001_Software-Requirements-Specification.md#sec-007--kesatuan-perubahan-dan-bukti), [SEC-008](OS-SRS-001_Software-Requirements-Specification.md#sec-008--persaingan-lintas-kanal) |

## Alur panel

Setiap fungsi OQ-005/OQ-007 memakai SEC-002, SEC-003, SEC-005, SEC-010 dan SEC-011. Menurut SEC-009 (OQ-116 dan OQ-121), hanya aksi panel yang mengubah data yang memakai jatah admin. Membaca halaman tidak memakai jatah. Batas panel dan pemain berlaku sendiri-sendiri untuk akun yang sama. Kolom terakhir menambahkan kontrol khusus. FR utama mengikuti urutan tabel [Web admin](#web-admin). FR pendukung tercantum pada tiap use case.

| Use case | Fungsi | FR utama | Kontrol tambahan |
|---|---|---|---|
| [UC-010](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-010--memeriksa-kesehatan-ekonomi) | Memeriksa kesehatan ekonomi | FR-143 | Tidak ada |
| [UC-011](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-011--mengubah-jeda-event) | Mengubah jeda event | FR-144 | [SEC-004](OS-SRS-001_Software-Requirements-Specification.md#sec-004--cakupan-konfirmasi) |
| [UC-012](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-012--mengoreksi-saldo) | Mengoreksi saldo | FR-145 | [SEC-004](OS-SRS-001_Software-Requirements-Specification.md#sec-004--cakupan-konfirmasi), [SEC-006](OS-SRS-001_Software-Requirements-Specification.md#sec-006--keterlacakan-nilai), [SEC-007](OS-SRS-001_Software-Requirements-Specification.md#sec-007--kesatuan-perubahan-dan-bukti) |
| [UC-013](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-013--memulihkan-persediaan) | Memulihkan persediaan | FR-146 | [SEC-004](OS-SRS-001_Software-Requirements-Specification.md#sec-004--cakupan-konfirmasi), [SEC-006](OS-SRS-001_Software-Requirements-Specification.md#sec-006--keterlacakan-nilai), [SEC-007](OS-SRS-001_Software-Requirements-Specification.md#sec-007--kesatuan-perubahan-dan-bukti) |
| [UC-014](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-014--mengelola-peran-staf) | Mengelola peran staf | FR-147 | [SEC-004](OS-SRS-001_Software-Requirements-Specification.md#sec-004--cakupan-konfirmasi) |
| [UC-015](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-015--menelusuri-tindakan-staf-dan-pemilik) | Menelusuri tindakan staf dan pemilik | FR-148 | [SEC-006](OS-SRS-001_Software-Requirements-Specification.md#sec-006--keterlacakan-nilai) |
| [UC-016](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-016--memeriksa-statistik-pemain) | Memeriksa statistik pemain | FR-149 | Tidak ada |
| [UC-017](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-017--mengaktifkan-dan-mengakhiri-maintenance) | Mengaktifkan dan mengakhiri maintenance | FR-150 | Tidak ada |
| [UC-018](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-018--mencari-dan-memeriksa-profil) | Mencari dan memeriksa profil | FR-151 | Tidak ada |
| [UC-019](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-019--membaca-ledger-pemain) | Membaca ledger pemain | FR-005 | [SEC-006](OS-SRS-001_Software-Requirements-Specification.md#sec-006--keterlacakan-nilai) |
| [UC-020](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-020--membatasi-akun-sementara) | Membatasi akun sementara | FR-152 | [SEC-004](OS-SRS-001_Software-Requirements-Specification.md#sec-004--cakupan-konfirmasi), [SEC-008](OS-SRS-001_Software-Requirements-Specification.md#sec-008--persaingan-lintas-kanal) |
| [UC-021](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-021--mengesahkan-perubahan-nilai-atau-hak-akses) | Mengesahkan perubahan nilai atau hak akses | FR-006 | [SEC-004](OS-SRS-001_Software-Requirements-Specification.md#sec-004--cakupan-konfirmasi), [SEC-006](OS-SRS-001_Software-Requirements-Specification.md#sec-006--keterlacakan-nilai), [SEC-007](OS-SRS-001_Software-Requirements-Specification.md#sec-007--kesatuan-perubahan-dan-bukti) (SEC-006 dan SEC-007 untuk mutasi nilai) |
| [UC-022](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-022--mematikan-satu-fitur) | Mematikan satu fitur | FR-153 | [SEC-004](OS-SRS-001_Software-Requirements-Specification.md#sec-004--cakupan-konfirmasi) |
| [UC-023](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-023--menyetujui-server) | Menyetujui server | FR-154 | [SEC-004](OS-SRS-001_Software-Requirements-Specification.md#sec-004--cakupan-konfirmasi) |
| [UC-024](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-024--memasang-quest-onee-sama) | Memasang quest Onee-sama | FR-155 | [SEC-004](OS-SRS-001_Software-Requirements-Specification.md#sec-004--cakupan-konfirmasi) |
| [UC-025](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-025--memutus-keluhan-dan-sanksi) | Memutus keluhan dan sanksi | FR-158 | [SEC-004](OS-SRS-001_Software-Requirements-Specification.md#sec-004--cakupan-konfirmasi) |
| [UC-028](OS-SRS-002_Use-Case-User-Story-Catalogue.md#uc-028--memeriksa-dugaan-akun-ganda) | Memeriksa dugaan akun ganda | FR-161, FR-006, FR-115, FR-116, FR-117, FR-118, FR-158 | [SEC-004](OS-SRS-001_Software-Requirements-Specification.md#sec-004--cakupan-konfirmasi) |
