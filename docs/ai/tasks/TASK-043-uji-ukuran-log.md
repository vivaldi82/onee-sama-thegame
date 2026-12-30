# TASK-043: Uji ukuran dan kompresi log aktivitas dengan data tiruan

- Dibuat oleh: Claude
- Tanggal: 2026-12-30
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Done

## Instruksi PO (2026-12-30 21:03)
"Batas ukurannya sekecil mungkin, buat sekecil dan seringan mungkin, sampai mana kamu bisa kompress dan tunjukan hasilnya"

## Fase dan batas
Fase aktif: Phase 3. Ini eksperimen untuk menentukan ambang OQ-077. Hasilnya bukan kode bot, skema basis data atau keputusan teknologi, karena ketiganya milik Phase 5 dan 6.

## Tujuan
PO dapat melihat seberapa kecil log aktivitas bisa disimpan tanpa kehilangan satu pun catatan, beserta akibatnya pada kecepatan baca.

## Dokumen input
- `docs/00-project/OS-OQ-001_Open-Questions-Register.md` baris OQ-074, OQ-075 dan OQ-077
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md` §5 dan §6
- `docs/02-gdd/` hanya untuk mengenali jenis aksi

## Yang diuji
1. Data tiruan dengan benih tetap: perintah tanpa perubahan (misalnya `profile`), `work`, produksi, perubahan uang dan persediaan, trade yang diajukan, selesai dan ditolak beserta alasannya, lelang, serta aktivitas situs sejak login. Tiap catatan memuat waktu, pemain, server, asal bot atau situs, aksi, hasil, alasan bila gagal atau ditolak, nomor transaksi, dan perubahan nilai beserta sisa akhirnya.
2. Tiga tingkat pemakaian per pemain aktif: 50, 200 dan 500 aksi per hari. Angka ini asumsi uji.
3. Sedikitnya empat bentuk simpan: JSON polos sebagai pembanding, baris ringkas berkode, biner padat, dan susunan per kolom dengan selisih nilai. Gabungkan dengan tanpa kompresi, gzip, brotli dan zstd. Uji beberapa ukuran blok.
4. Ukuran penghitung pemakaian per perintah per pemain sebagai data terpisah dari log.

## Batasan
- Gunakan Node.js yang terpasang dan modul bawaannya. Jangan memasang dependensi, mengunduh image Docker atau mengakses jaringan.
- Data yang dibuka kembali harus sama persis dengan aslinya. Format yang gagal tidak boleh dilaporkan sebagai hasil.
- Jangan membuat data terlalu seragam. ID pemain dan server, waktu, jumlah serta nomor transaksi harus bervariasi secara wajar. Jelaskan sebarannya dan uji sedikitnya satu sebaran yang lebih acak sebagai batas buruk.
- Biaya tambahan di PostgreSQL (kepala baris, indeks) tidak diukur. Bila diperkirakan, tandai sebagai perkiraan beserta rumusnya.
- Simpan skrip dan ringkasan hasil di `drafts/uji-ukuran-log/`. Jangan menyimpan data mentah yang besar.
- Jangan mengubah SRS, RTM, GDD atau register. Jangan menjalankan Git. Jangan menyentuh `drafts/onee-sama/`. Jangan membagi tugas ini lagi.

## Output yang diharapkan
- `drafts/uji-ukuran-log/HASIL.md`, paling banyak dua halaman, dibuka dengan jawaban untuk PO. Muat byte per aksi sebelum dan sesudah kompresi, ukuran per tahun untuk 100, 1.000 dan 10.000 pemain aktif pada ketiga tingkat pemakaian, waktu membaca riwayat satu pemain, dan waktu menulis.
- Usulan batas log untuk OQ-077 beserta kelonggarannya, ditandai sebagai usulan.
- Skrip yang dapat dijalankan ulang dengan satu perintah.

## Kriteria selesai
- [x] Semua format yang dilaporkan lolos pemeriksaan buka kembali.
- [x] Dua kali menjalankan skrip memberi ukuran yang sama.
- [x] Angka di HASIL.md cocok dengan keluaran skrip.
- [x] HANDOFF diperbarui.

---

## Hasil (diisi pelaksana)
- Ringkasan: Codex menjalankan `node drafts/uji-ukuran-log/uji.mjs` dua kali. Seluruh 324 kombinasi memulihkan catatan secara persis. Penghitung juga cocok. Hasil ukuran identik, SHA-256 data dan ukuran `1180a37af1adf8395b5c0ced4eab3c2169bfaf4cdbfb936f23c9f22ee55713cd`. Pada 200 aksi/hari, minimum 9,21 byte/aksi pada sebaran utama dan 23,82 pada sebaran acak. Kolom Brotli 6 untuk 10 pemain per blok memakai 11,82 dan 28,06 byte/aksi. Riwayat harian satu pelaku terbaca dalam 1,55 ms pada sebaran utama. Delapan penghitung dan ID memakai 72 byte/pemain.
- Berkas berubah: [laporan](../../../drafts/uji-ukuran-log/HASIL.md), [skrip](../../../drafts/uji-ukuran-log/uji.mjs), brief ini dan [HANDOFF](../HANDOFF.md).
- OPEN QUESTION: OQ-077 tetap terbuka. Usulan rata-rata 40 byte/aksi untuk log terkompresi memberi kelonggaran 30,4% terhadap 30,68 byte/aksi pada sampel terberat untuk pilihan 10 pemain dengan Brotli 6. PO belum menentukan sumber alasan penolakan (OQ-075). Tidak ada ID baru.
- Asumsi: 100 pemain tiruan aktif setiap hari, 50/200/500 aksi per pemain, dua sebaran, 30 hari per bulan dan 365 hari per tahun. Alasan bebas pada sebaran acak hanya untuk uji.
- Hal yang belum selesai / risiko: waktu di RAM dapat berubah. Biaya PostgreSQL, indeks, disk dan konkurensi belum diukur. Proyeksi bergantung pada campuran aksi dan pengelompokan per pelaku. Claude meninjau hasil sebelum PO menetapkan ambang.

## Tinjauan Claude

Ditinjau pada 2026-12-30. Diterima. Claude menjalankan ulang skrip: 324 kombinasi lulus dan hash ukurannya sama dengan laporan. Pembuatan data tiruan dibaca dan sesuai dengan brief. Proyeksi tahunan cocok saat dihitung ulang untuk 200 aksi dan 100 pemain.

Dua batas perlu diingat saat memakai angka ini. Ukuran 11,82 byte berlaku untuk catatan yang dikumpulkan per hari untuk sepuluh pemain, sehingga catatan terbaru yang belum dikumpulkan lebih besar. Riwayat uang dan persediaan yang dipakai transaksi juga membutuhkan ruang basis data sendiri, yang diukur di Phase 6.
