| Field | Nilai |
|---|---|
| Document ID | OS-LOOP-001 |
| Title | Onee-sama Core Loop Document |
| Version | 1.5 |
| Status | Amended (disetujui PO lewat CR) |
| Owner | Vivaldi |
| Created | 2026-12-21 |
| Last Updated | 2026-12-31 |
| Approved By | Vivaldi (Product Owner), CR-011 |
| Approval Date | 2026-12-31 |
| Related ADR | — |
| Related CR | CR-001, CR-002, CR-003, CR-004, CR-005, CR-011 |
| Supersedes | — |

# Core Loop Document

Dasar: [Vision](OS-VIS-001_Product-Vision.md), [Charter](../00-project/OS-CHT-001_Project-Charter.md) dan [arah PO](phase1-exploration-notes.md). [OQ-002](../00-project/OS-OQ-001_Open-Questions-Register.md) sudah diputuskan. PO mengarahkan agar setiap profesi memiliki spesialisasi dan kedudukan yang setara (OQ-027). Alur contoh mengikuti graf yang disetujui PO di OS-LOOP-002 (OQ-027).

## Core Gameplay Loop

Pemain menanggapi kebutuhan teman lewat profesi aktifnya, menyediakan hasil kerja yang dipakai teman untuk melanjutkan pekerjaan, lalu kembali mencari bantuan ketika pekerjaan berikutnya membutuhkan hasil profesi lain.

```mermaid
flowchart LR
    A[Kerjakan bagian profesi aktif] --> B[Hasil tersedia bagi pemain lain]
    B --> C[Teman memakai hasil untuk melanjutkan pekerjaan]
    C --> D[Kebutuhan berikutnya memberi alasan untuk kembali]
    D --> A
```

Contoh dari [Job Ecosystem Map](OS-LOOP-002_Job-Ecosystem-Map.md). Builder membutuhkan bahan olahan Jewelcraft dan barang habis pakai Alchemy untuk membangun struktur bagi Blacksmith. Blacksmith memakai struktur itu untuk membuat perlengkapan presisi dari bahan mentah Miner. Pada sesi berikutnya, Jewelcraft memakai perlengkapan tersebut untuk mengolah pasokan Miner dan menanyakan kebutuhan Builder berikutnya. Setiap pemain bisa memulai percakapan dari kebutuhan pekerjaannya sendiri.

## Reward Loop dan Resource Ecosystem

| Momen | Hasil bagi pemain | Alasan mengulang |
|---|---|---|
| Pekerjaan profesi selesai | Material atau barang hasil kerja sesuai profesi | Menentukan siapa yang dapat memakainya atau apa yang masih kurang. |
| Hasil terjual di marketplace | Penjual menerima harga setelah potongan pekan penyelesaian, yang dapat bernilai nol (CR-005) | Membeli masukan dari mitra. Memasang penawaran belum menghasilkan uang. Uang pertama berasal dari hadiah quest (OQ-037). |
| Pemain memenuhi permintaan barang atau jasa | Bayaran pemain yang sudah disisihkan, dikurangi potongan pekan penyelesaian (CR-005). Permintaan atas nama Onee-sama dibayar dari anggaran mingguan (CR-004) | Memeriksa kebutuhan pemain lain dan menunggu permintaan kejutan berikutnya. |
| Pemain memakai masukan dari seluruh pemasok wajib dalam pekerjaan lanjutan | EXP tahap lanjut bagi pelaksana dalam profesi aktif (OQ-029 diputuskan; OQ-025 sebagian) | Mencari hasil spesialisasi pemain lain untuk pekerjaan berikutnya. |
| Command `work` selesai | EXP pemain, EXP profesi aktif dan uang, dengan memakai jatah mingguan serta jatah harian pada hari kerja (CR-002, CR-005) | Tersedia saat pasokan mitra belum ada. EXP ini tidak membuka tahap lanjut (OQ-029). |
| Pekerjaan memunculkan kejadian singkat | Bonus kecil dari pilihan aman atau berisiko, tanpa mengurangi hasil kerja (CR-004) | Membaca petunjuk dan menebak dengan alasan. |
| Pemain memakai kit pada cerita berisiko saat `work` | Pemain dari setiap profesi berpeluang memperoleh bahan dasar terikat tanpa mengubah upah | Menimbang biaya kit terhadap kebutuhan bahan produksi lintas profesinya. |
| Pemain berlatih saat `work` atau mengikuti pameran sesudah pekerjaan graf | Alat tingkat 3 membantu latihan profesi sebelum Legendary atau menambah detail saat bahan pameran diserahkan | Menilai manfaat pemakaian alat dan biaya perbaikan. |
| Pemain memakai hitungan `work` dan membeli satu hasil profesi lain untuk praktik | EXP pemain. Bahan habis atau alat disimpan permanen | Memanfaatkan waktu tunggu tanpa menggantikan ujian. |
| Pemain membuat sketsa pribadi | Poin dan tempat galeri yang dapat diisi kemudian dengan barang terikat | Mengoleksi ilustrasi ketika pasokan tersedia. |
| Pemain baru kembali pada tujuh hari yang berbeda | Modal awal dan satu alat sederhana, sekali per akun. Hari yang terlewat hanya tertunda (CR-004) | Mulai memakai pasokan pemain lain. |
| Barang yang dibuat memperoleh mutu dan nomor seri | Perlengkapan, struktur atau Mahakarya dengan mutu yang berbeda-beda (CR-002) | Mengejar mutu lebih tinggi yang lebih awet dan membuka pekerjaan lanjutan (CR-004), menggabungkan barang bermutu rendah atau menjual nomor seri yang dicari. |
| Temuan server | Barang biasa yang boleh dijual dan peluang sangat kecil untuk potret Onee-sama sebagai pajangan (CR-004) | Hadir saat server ramai. |
| Event atau kemenangan melawan boss | Barang langka dengan jatah atau syarat ketat (CR-002) | Melengkapi bahan Mahakarya. Barang ini tidak menggantikan masukan wajib dari profesi lain. |
| Teman berhasil melanjutkan pekerjaan atau pemain menuntaskan achievement | Pengakuan sosial atas kontribusi atau pencapaian | Kembali membantu, mengejar koleksi atau ikut event berikutnya. |

Menurut OS-LOOP-002, Blacksmith dan Jewelcraft menghabiskan bahan mentah. Alchemy dan Builder menghabiskan bahan olahan. Builder dan Miner mengonsumsi barang habis pakai (*consumable*). Pemakaian berulang mengauskan perlengkapan (*equipment*) dan struktur sampai keduanya keluar permanen dari peredaran (OQ-028). Harga berpindah antarpemain. Potongan aktual keluar dari ekonomi. Praktik dan galeri dapat menarik barang utuh secara permanen. Sink barang tidak membuktikan bahwa mata uang keluar dari ekonomi (RSK-002). Ukuran keberhasilan produk mengikuti Charter dan OQ-022.

Setiap profesi juga membuat **produk spesialti** yang dapat dipakai pemain dari profesi mana pun, misalnya potion Alchemy dengan efek bonus (keputusan PO 2026-12-21, rincian di OS-LOOP-002 §Produk spesialti, OQ-036).

**OQ-025 (sebagian, 2026-12-21):** EXP dari aksi dasar tetap ada tetapi tidak cukup untuk tahap lanjut tanpa memakai bahan buatan pemain lain (OQ-029). Peran quest, achievement, dan event dalam progresi ditetapkan di GDD.

## Progression Loop dan Player Lifecycle

Pada hari pertama, pemain mengenali konsumen hasil dasar profesinya. Pada hari ketiga puluh, pemain diharapkan dapat memperkirakan spesialisasi yang dibutuhkan mitra, mencari pemasok pengganti dan menimbang siapa yang kehilangan pasokan bila ia pindah. Gambaran ini membandingkan keputusan pemain tanpa menetapkan jadwal kenaikan level.

| Tahap | Tujuan pemain | Sistem yang dipakai |
|---|---|---|
| Onboarding (menit awal) | Memilih profesi dan mengenali calon pengguna hasil pertama. | Profesi, penyeimbang profesi sepi, profil |
| Early game | Memakai hasil dasar para pemasok untuk menghasilkan pasokan bagi mitra. | Profesi, marketplace, quest |
| Mid game | Menyelaraskan kebutuhan spesialisasi mitra dengan ketersediaan hasil kerja lintas profesi. | Marketplace, leveling, energi harian dan mingguan |
| Kegiatan pilihan setelah quest pemula | Memilih antara produksi, praktik dan sketsa, lalu menilai biaya peningkatan bengkel pribadi. | Energi bersama, pasar, ruang belajar dan galeri (CR-005) |
| Late game | Menuntaskan pekerjaan lanjutan dengan masukan buatan pemain lain dari setiap jalur wajib (OQ-029). | Leveling, profesi, marketplace |
| Endgame | Membuat Mahakarya yang diakui Onee-sama (CR-002), menguasai profesi lain dan memenuhi permintaan berulang. | Mahakarya, pindah profesi, achievement, boss, kompetisi dan event musiman |

**Tingkat keahlian (CR-003).** Setiap profesi memiliki tingkat Beginner, Intermediate, Advance, Master dan Legendary. Ujian lisensi Onee-sama di level profesi 25, 50, 75 dan 100 menjadi gerbangnya, dengan bahan buatan pemain lain. Tanpa lulus, level berhenti dan EXP tertahan sampai pemain lulus. Late game dimulai dari Intermediate dan endgame dari Legendary. Sasaran untuk pemain biasa adalah 16 minggu menuju level 100 pada satu profesi.

**Long-Term Engagement.** Sesuai OQ-002, hanya satu profesi aktif. Progres profesi lain tersimpan dan baru dapat dipakai saat diaktifkan kembali. Pindah profesi berjeda beberapa hari. Kedua sub-profesi dari profesi aktif dapat dipakai (OQ-031, OQ-032). Setelah semua profesi maksimal, pemain dapat mengejar Mahakarya bermutu lebih tinggi (CR-002), gengsi, koleksi achievement, kompetisi dan event musiman.

**Keputusan PO OQ-028 dan OQ-029.** Selama pemain terus bekerja, bahan habis dan barang yang aus perlu diperbaiki atau diganti oleh spesialisasi pemasoknya. Pemilik dapat memperbaiki sendiri hingga batas tertentu (CR-001). Kebutuhan ini tetap ada tanpa kenaikan level atau kewajiban berkompetisi. Untuk mencapai endgame, pemain harus menggunakan hasil kerja lintas profesi buatan pemain lain sebagaimana diuji di OS-LOOP-002. Menimbun hasil sendiri sebelum pindah atau mengumpulkan EXP dari hadiah saja tidak memenuhi syarat tersebut.

## Social Interaction

Kebutuhan hasil pemain lain merupakan titik interaksi inti yang harus dibuktikan. Permintaan bantuan lewat perintah interaktif Discord memberi teman kesempatan menanggapi. Papan permintaan memuat kebutuhan barang dan jasa dari semua server (CR-004). Marketplace global memungkinkan pertukaran lintas server tetapi tidak menjamin percakapan. Obrolan dan voice chat yang ramai dapat memunculkan temuan dari satu jatah harian bersama, dinilai menurut kebiasaan server itu sendiri (CR-002, OQ-054). Sasaran uji OQ-019 adalah minimal dua pemain per profesi di tiap server, bukan jaminan setiap profesi selalu hadir bersamaan.

Marriage mempertemukan pasangan; manfaatnya bagi kerja sama belum ditentukan. Housing memberi konteks bagi pencurian, bukan syarat bekerja sama. Menurut arahan PO, pencurian bersifat sukarela (*opt-in*), pemain baru terlindungi, dan rentang target mempertimbangkan level **serta** tingkat peningkatan rumah. Imbalan harus sepadan dengan risiko. Perlindungan korban setelah kejadian masih OQ-004.

Perabot memperindah rumah dasar tanpa menaikkan tingkat atau mewajibkan pencurian. Poin koleksi tidak mengubah pencocokan. EXP pemain dari praktik tetap memengaruhi level pemain (CR-005).

**Keputusan PO 2026-12-21 (OQ-026, Phase 1 §H):** peserta pencurian dan kompetisi boleh memperoleh keuntungan materi (mata uang, bahan) dengan risiko setimpal. Pemain yang tidak ikut tetap bisa maju tanpa ikut dan tidak pernah menjadi sasaran. Satu korban tidak dapat diincar berulang dalam waktu singkat. Manfaat marriage bagi pasangan mengikuti aturan yang sama. Besaran imbalan, risiko, dan jeda korban ditentukan di Phase 7 dengan simulasi (RSK-002, RSK-005).

## Game Pillars

Ditetapkan PO 2026-12-21 (kartu keputusan Phase 1 §H): keempat pilar di bawah dipakai tanpa perubahan.

| Pilar | Alasan dari baseline | Sistem yang diuji dan syarat dukungan |
|---|---|---|
| **Bantuan yang bisa dibalas** | Vision mengutamakan kesempatan teman untuk menanggapi. | Marketplace serta situs pemain (profil sendiri dan pemain lain, store, lelang) membantu menemukan mitra atau hasil kerja. Marriage hanya mendukung bila memberi alasan untuk berinteraksi. |
| **Setiap profesi dibutuhkan** | Vision menilai profesi dari manfaatnya bagi orang lain; Charter menolak kemandirian penuh. | Miner, Blacksmith, Jewelcraft, Alchemy, Builder, aturan pindah profesi dan penyeimbang otomatis harus menjaga kebutuhan lintas profesi. Housing mendukung bila memakai hasil profesi tanpa mewajibkan pencurian. |
| **Pekerjaan berlanjut antarsesi** | Charter menilai apakah interaksi berlanjut ketika teman kembali. | Leveling, quest, cooldown pendek dan energi harian serta mingguan mendukung bila pemain dapat melanjutkan pekerjaan tanpa wajib terus memantau Discord. |
| **Gengsi yang tetap memberi ruang bagi bantuan** | Vision mengizinkan persaingan selama membantu masih bermanfaat. | Achievement, kompetisi dan event musiman memberi tujuan setelah level maksimal. Mahakarya memerlukan hasil kerja pemain lain (CR-002, rincian OQ-050). Pencurian hanya cocok bila peserta sukarela tetap diuntungkan oleh kerja sama. |

**Tanpa dukungan pilar yang jelas: gambling.** Arah PO adalah hiburan sampingan, bukan jalur progresi. Gambling tetap Post-MVP (OQ-006) dan menjadi kandidat ditolak bila tidak mendukung pilar yang dipilih. Posisi ekonominya tetap OQ-003.

Sistem bersyarat yang gagal menunjukkan manfaat bagi pilar menjadi kandidat Post-MVP atau ditolak, bukan keputusan lingkup di sini. Situs pemain dan penyeimbang sudah masuk MVP (OQ-013, OQ-016). Transaksi web dan kosmetik tetap OQ-021. Fungsi admin pada situs yang sama bukan jalur bermain.

## Session Model

Ditetapkan PO 2026-12-21 (Phase 1 §H): **Bersambung** — 2–3 sesi per hari kerja, 5–8 menit per sesi, 3–5 aksi bermakna per sesi, untuk pemain biasa. Ini dasar penurunan rentang cooldown (Phase 2) dan laju perolehan (Phase 7), bukan kuota yang dipaksakan. Dua alternatif lain disimpan sebagai pembanding.

Aksi bermakna mengubah pekerjaan atau pertukaran, misalnya menghasilkan bahan, membeli masukan atau memakainya. Membuka profil saja tidak dihitung. Semua pilihan mengikuti arah PO: cooldown pendek, batas harian dan jatah mingguan pada hari kerja; Sabtu dan Minggu bebas batas harian tetapi tetap memakai sisa jatah mingguan.

| Model | Sesi/hari | Menit/sesi | Aksi bermakna/sesi | Ritme, beban sistem dan rasa bermain |
|---|---:|---:|---:|---|
| Singgah | 4–6 | 2–3 | 1–2 | Jeda pendek masih bisa menghabiskan satu kunjungan. Energi harian tersebar; akses sering, beban per kunjungan kecil. Mudah menanggapi teman, tetapi terasa wajib memeriksa Discord. |
| **Bersambung (ditetapkan PO)** | 2–3 | 5–8 | 3–5 | Jeda pendek memberi ruang untuk bekerja dan bertukar dalam satu sesi. Energi harian terbagi antarkunjungan; beban datang berkelompok. Ada waktu bagi teman untuk membalas sebelum sesi berikutnya. |
| Terpusat | 1 | 15–25 | 8–12 | Jeda pendek terasa berulang. Batas harian bisa memotong sesi; sisa mingguan bisa habis sekaligus pada akhir pekan. Beban puncak lebih padat, cocok untuk bermain bersama tetapi kurang lentur bila teman absen. |

**Alasan:** Bersambung dipilih karena pemain bisa memulai pekerjaan lalu kembali untuk memakai hasil teman tanpa sering membuka Discord. Bandingkan juga saat jatah mingguan tersisa banyak dan saat sudah habis. Perkiraan beban bersifat kualitatif; besaran energi dan jeda diturunkan di Phase 2 dan Phase 7.

## Uji konflik dan risiko desain

| Uji terhadap Design Philosophy dan Non-Goals | Hasil analisis dan tindak lanjut |
|---|---|
| Kesempatan menanggapi vs pasar global dan sesi singkat | Pembelian anonim memenuhi kebutuhan tetapi bisa menghilangkan percakapan. Uji apakah teman masih punya alasan melanjutkan pekerjaan kemarin; jangan menilai dari jumlah server atau transaksi saja. |
| Kerja sama dan kegunaan setiap profesi vs kemandirian | Graf menghubungkan semua profesi. OQ-029 menutup progres solo lewat stok sendiri dan hadiah; akun ganda masih terbuka (OQ-030). Lihat OS-LOOP-002. |
| Keseimbangan profesi vs bonus | Sistem otomatis mengenali profesi sepi dan memberi bonus kepada pemain baru yang memilihnya. Pindah berulang tidak boleh memperbarui hak atau menguntungkan. Uji bersama bonus server PO (OQ-012, RSK-017) lewat simulasi sebelum menetapkan besaran. |
| Kerja sama lebih utama daripada kompetisi | Pencurian berulang dapat membuat pemain kasual pergi (RSK-005). Tinjau batas sosial bersama PO dan bawa skenario penargetan ke analisis ancaman. Jangan jadikan partisipasi syarat progresi. |
| Profesi tetap berguna vs dominasi gambling | Jika gambling lebih menarik sebagai sumber nilai, perdagangan kehilangan peran (RSK-006). Jangan menggantungkan progresi atau keseimbangan pada gambling. OQ-003 harus ditutup sebelum desain rinci atau implementasinya. |
| Batas proyek dalam Charter | Alur tidak mensyaratkan monetisasi, ekspansi server, perpindahan ke AWS atau kemahiran JavaScript. Rilis cepat tetap berisiko bila alur bergantung pada transaksi web atau sistem yang lingkupnya belum diputuskan. |

## Change Log

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.4 | 2026-12-29 | Praktik, latihan, koleksi, barang Builder dan potongan mingguan (CR-005). Empat pilar dan Session Model tetap. |
| 1.3 | 2026-12-24 | Papan permintaan, kejadian saat bekerja, hadiah tujuh hari, kegunaan mutu dan isi temuan (CR-004). Empat Game Pillars dan Session Model tidak berubah. |
| 1.2 | 2026-12-23 | Tingkat keahlian profesi dan ujian lisensi (CR-003). |
| 1.1 | 2026-12-22 | Perbaikan mandiri (CR-001). Mahakarya, mutu dan nomor seri, temuan server, boss dan `work` (CR-002). Empat Game Pillars dan Session Model tidak berubah. |
