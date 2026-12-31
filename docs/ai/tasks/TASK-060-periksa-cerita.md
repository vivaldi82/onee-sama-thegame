# TASK-060: Memeriksa 45 cerita dan aturan kemunculannya

- Dibuat oleh: Claude
- Tanggal: 2026-12-31
- Dikerjakan oleh: Codex (GPT-6.3-Astra)
- Reasoning effort: high
- Skill: karpathy-guidelines, antislop, antislop-copywriting
- Status: Open

## Fase dan batas
Fase aktif: Phase 5. Cerita ini eksplorasi Phase 10. Jangan menetapkan peluang, besar bonus atau angka ekonomi. Jangan menulis kode produk.

## Tujuan
Temukan cerita atau kalimat peluang yang menjanjikan hasil berbeda dari aturan permainan, atau yang dapat membuat pemain salah memilih. Claude menulisnya, sehingga pemeriksaan dilakukan model lain (RULEBOOK §8).

## Dokumen input (baca, jangan diringkas ulang)
Jalankan setelah TASK-057 sampai TASK-059. Bekerja dari cabang `claude/phase10-cerita`, lalu kirim hasil ke cabang `claude/task-060-periksa-cerita`.
- `docs/09-ux/OS-UX-006_Story-Catalogue.md`, seluruhnya
- `docs/09-ux/OS-UX-003_Message-and-Error-Copy-Catalogue.md` §1 dan §5
- `docs/02-gdd/06-job.md`: GAME-232 sampai GAME-238
- `docs/03-requirements/OS-SRS-001_Software-Requirements-Specification.md`: FR-007, FR-046, FR-051 dan FR-150
- `docs/01-product/OS-MVP-002_Out-of-Scope-Register.md`
- `docs/15-change-requests/CR-018-peluang-dan-urutan-cerita.md` dan `drafts/simulasi-ekonomi/cerita-10/`

## Batasan
- Jangan mengubah OS-UX-006, register atau HANDOFF. Tulis usulan dan teks entri HANDOFF di Hasil.
- Jangan menulis ulang cerita karena selera. Usulkan kalimat pengganti hanya untuk temuan.
- Hal yang tidak ada di dokumen ditulis sebagai OPEN QUESTION.
- Jangan melakukan push ke `main`.

## Output yang diharapkan
Bagian Hasil pada berkas ini, berisi:
1. Tabel temuan: kunci cerita, kutipan, aturan pembanding, tingkat (memblokir atau kecil) dan kalimat pengganti.
2. Tabel 45 baris: kunci, bonus menurut aturan, barang atau pengalaman yang dijanjikan teks, sesuai atau tidak.
3. Pemeriksaan lima tingkat peluang: tidak ada celah atau tumpang tindih, urutannya jelas, dan kalimat kit benar untuk setiap pasangan tingkat tanpa kit dan dengan kit.
4. Pemeriksaan pesan di §3 untuk jawaban aman, berhasil, gagal, dengan kit, habis waktu dan bonus yang ditahan.
5. Daftar cerita yang terlalu mirip satu sama lain.
6. Pemeriksaan CR-018: keadaan yang belum diuji keenam kriterianya, dan benturan dengan GAME-232 sampai GAME-238, FR-007, FR-046, FR-150 atau FR-153.
7. Uji ulang `cerita-10` dengan skenario awal, matang, `praktik25` dan `panjang` dari `builder-inti/beku.json`, pada peluang 20% dan 10%. Laporkan pasar sehat, bagian produksi Builder yang laku dan kit terjual. Jangan mengusulkan angka ekonomi baru.

## Kriteria selesai
- [ ] Semua 45 kunci muncul di tabel nomor 2
- [ ] Setiap temuan menyebut kunci dan ID aturan
- [ ] Hasil uji nomor 7 dapat diulang dengan satu perintah
- [ ] Teks entri HANDOFF ditulis di Hasil

---

## Hasil (diisi pelaksana)
- Ringkasan:
- Berkas berubah:
- OPEN QUESTION:
- Asumsi:
- Hal yang belum selesai / risiko:
