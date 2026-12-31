# CR-018 · Peluang dan urutan cerita

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-018 |
| Tanggal Diajukan | 2026-12-31 |
| Pengaju | Claude, atas permintaan PO 2026-12-31 20:51 UTC+9 |
| Kelas | Major. Perubahan ini menetapkan satu angka dan menambah aturan permainan. |
| Requested Change | (1) Peluang cerita muncul menjadi 10%. (2) Setiap pemain menjalani cerita menurut urutan acak miliknya sampai habis, lalu urutannya diacak lagi. |
| Reason | PO ingin cerita lebih langka dan tidak cepat berulang: "Turunkan lagi ke 10 persen untuk peluang muncul ceritanya, agar cerita ini menjadi lebih langka, lalu setiap player tercatat ceritanya agar random, namun berurutan agar player tidak terlalu cepat terkena cerita yang sama 2 kali". Perubahan ini menjawab OQ-140. |
| Affected Systems | Cerita `work` dan cerita pekerjaan graf. |
| Affected Documents | Bab 06, OS-GDD-001, OS-GDD-002, OS-SRS-001, OS-RTM-001, OS-OQ-001 dan OS-UX-006. |
| Affected Requirements | GAME-232, parameter `PELUANG_KEJADIAN` dan FR-045. Tidak ada ID baru. |
| Database Impact | Urutan cerita tersimpan per akun, profesi dan kelompok. Rancangannya ada di OS-ARC-001 bagian 8, sekitar 1,6 KB untuk pemain yang sudah membuka semua kelompok. Bentuk tabelnya di Phase 6. |
| Economy Impact | Permintaan kit berkurang. Pada [uji 40 pasar buatan](../../drafts/simulasi-ekonomi/cerita-10/HASIL.md), kit terjual turun 39%. Produksi Builder yang laku berubah dari 96,2% ke 95,4%, dan 40/40 pasar tetap sehat. PO menerima dampak ini pada 20:53: "dampak ke builder saya rasa masih oke". Codex memeriksanya lebih lanjut lewat TASK-060, dan Phase 7 mengujinya lagi bersama angka lain. |
| Security Impact | Kiriman ulang tidak boleh memajukan urutan atau mengganti cerita. |
| Migration Required | Tidak ada. Belum ada implementasi. |
| Player Communication | Belum ada rilis. |
| Decision | Approved |
| Decision Date | 2026-12-31 |
| Decision Rationale | PO memilih "Sahkan" pada kartu yang memuat teks aturan ini, 2026-12-31 20:54 UTC+9. |
| Related ADR | — |
| Implemented In | Dokumen pada 2026-12-31: GDD 1.9, Rule Index 1.8, SRS dan RTM 1.5 (di cabang sempat bernomor 1.4 dan 1.4.1, lalu disesuaikan setelah CR-014 sampai CR-017). Belum ada implementasi bot. |

## Teks yang disetujui

| Tempat | Perubahan |
|---|---|
| GAME-232 | Tambahkan: "Cerita diambil dari urutan acak milik pemain untuk profesi dan kelompok asalnya, yaitu `work` atau cabang pekerjaan. Setelah semua cerita dalam kelompok itu muncul, urutannya diacak lagi. Cerita pertama pada urutan baru tidak sama dengan cerita terakhir yang muncul, selama kelompok itu memiliki lebih dari satu cerita." |
| `PELUANG_KEJADIAN`, Bab 06 | Dasar penurunan menjadi: "10%, keputusan PO 2026-12-31. Phase 7 memeriksa dampaknya pada permintaan kit dan bonus cerita." |

## Kriteria tambahan untuk FR-045

- GIVEN kelompok berisi n cerita dan urutan pemain baru dimulai WHEN n cerita dari kelompok itu muncul THEN setiap cerita muncul tepat sekali. Ulangi pada kelompok `work` dan kelompok cabang.
- GIVEN cerita terakhir pada urutan sudah muncul WHEN cerita berikutnya dari kelompok yang sama muncul THEN urutannya diacak lagi dan cerita itu berbeda dari cerita sebelumnya. Uji juga kelompok berisi dua cerita.
- GIVEN sebuah aksi memunculkan cerita WHEN aksi itu dikirim ulang THEN cerita yang sama tetap terbuka dan urutan hanya maju satu. Urutan maju saat cerita muncul, termasuk bila cerita kemudian tidak dijawab.
- GIVEN dua pemain memulai kelompok yang sama WHEN sistem mengacak urutannya THEN urutan masing-masing tersimpan terpisah dan kemajuan satu pemain tidak mengubah milik pemain lain.
- GIVEN pemain berada di tengah urutan WHEN ia pindah profesi lalu kembali, atau bot dimulai ulang THEN urutan lama berlanjut dari tempat terakhir.
- GIVEN satu cerita ditarik dan satu cerita baru ditambahkan WHEN urutan yang sedang berjalan dilanjutkan THEN cerita yang ditarik dilewati, sedangkan cerita baru ikut pada pengacakan berikutnya. Bila seluruh cerita dalam kelompok ditarik, aksi selesai tanpa cerita.

## Asal rincian

- PO memberi contoh satu urutan berisi sembilan cerita. Sembilan cerita tiap profesi terbagi menjadi lima cerita `work` dan dua untuk setiap cabang, dan teksnya harus cocok dengan aksinya. Karena itu urutannya dibuat per kelompok. PO menyetujui pembagian ini pada 2026-12-31 20:53.
- Urutan yang maju saat cerita muncul, cerita yang ditarik dan ditambahkan, serta urutan yang bertahan saat pindah profesi tidak ada dalam permintaan awal PO. Claude mengusulkannya supaya pengulangan tetap lambat, dan PO menyetujuinya bersama CR ini.

## Akibat yang perlu diketahui

- Dengan 6 sampai 15 aksi sehari, pemain rata-rata menemui 0,6 sampai 1,5 cerita sehari, atau sekitar 4 sampai 10 cerita sepekan.
- Kelompok cabang hanya berisi dua cerita, sehingga keduanya selalu bergantian. Menambah cerita cabang mengurangi pola itu dan tidak memerlukan perubahan aturan.

## Koreksi setelah persetujuan

- 2026-12-31, Minor, SRS 1.5: kriteria kedua FR-045 kini memuat pengecualian untuk kelompok yang tinggal berisi satu cerita. Pengecualian itu sudah ada di teks GAME-232 yang disetujui PO, tetapi terlewat di kriterianya. Ditemukan TASK-060 (T11). Tidak ada aturan atau angka yang berubah.
