# Diagnosa syarat uang

Dijalankan Claude pada 2026-12-31 dengan model `builder-inti`, benih beku P8, peluang cerita 10% dan 16 pekan. Tidak ada perubahan pada model lama.

- `node syarat-uang.mjs`: 14 dari 40 pasar gagal bila uang pekan 16 dibanding pekan 1. Tidak ada yang gagal bila perubahan terbesar diukur per empat pekan (tertinggi 14,6%, batas 20%).
- `node biaya.mjs`: saldo per pemain, uang masuk dan uang keluar bila potongan pasar bebas, selalu kena atau dihapus. `uji.mjs` ialah salinan `builder-inti/uji.mjs` yang ikut mengembalikan nilai pembayaran.

Hasilnya dipakai di [OS-ECO-003](../../../docs/06-economy/OS-ECO-003_Simulation-Framework.md).
