# CR-005: Praktik, kegiatan koleksi dan ekonomi S0

| Field | Isi |
|---|---|
| CHANGE REQUEST ID | CR-005 |
| Tanggal Diajukan | 2026-12-29 |
| Pengaju | Vivaldi (PO), disusun Codex dari [TASK-033](../ai/tasks/TASK-033-cr-ekonomi-s0.md) oleh Claude |
| Kelas | Major. Ada kegiatan, resep, sumber barang dan aturan biaya baru. Visi, kontrak eksternal dan data pemain belum berubah. |
| Requested Change | Tambahkan praktik dengan membeli barang profesi lain, latihan saat `work`, pameran, sketsa dan galeri. Builder membuat perlengkapan kerja, peningkatan bengkel beserta perawatannya dan perabot rumah. Terapkan pembebasan biaya pasar mingguan. Pertahankan lima profesi, usia barang dan seluruh jalur wajib. |
| Reason | PO memilih S0 pada 29 Desember 2026 setelah Y15 lemah saat minat rendah. Pemain mendapat pilihan saat pasokan terhenti dan Builder mendapat pembeli tanpa mempercepat aus. |
| Affected Systems | Profil, persediaan, mata uang, profesi, resep, alat, produksi massal, efek, energi, progres, pasar, permintaan jasa, rumah, musim dan pencegahan eksploit. |
| Affected Documents | OS-GDD-001, OS-GDD-002 dan OS-GDD-003 versi 1.0 menuju 1.1. OS-LOOP-001 dan OS-LOOP-002 versi 1.3 menuju 1.4. [Teks lengkap](CR-005-perubahan-teks.md) menjadi satu paket persetujuan. |
| Affected Requirements | Diubah GAME-003, GAME-059, GAME-061, GAME-127, GAME-155, GAME-224, GAME-231–235, GAME-250, GAME-321–327, GAME-333, GAME-378–380, GAME-402, GAME-442, GAME-443, GAME-445, GAME-464, GAME-466, GAME-467, GAME-522, GAME-524, GAME-550, GAME-641, GAME-642. Baru GAME-063, GAME-064, GAME-096, GAME-097, GAME-157, GAME-158, GAME-184, GAME-185, GAME-236–240, GAME-344–349, GAME-468–474, GAME-659, GAME-775–777, GAME-849. Belum ada FR atau NFR Phase 3 untuk paket ini. |
| Database Impact | Aditif pada kebutuhan Phase 6. Catat asal dan keterikatan unit, hak dari pekerjaan, tempat koleksi, penghitung bengkel, pilihan kejadian dan dasar potongan per pekan. Belum ada skema yang harus diubah. |
| Economy Impact | Bonus bahan terikat dan tambahan hasil bengkel menambah barang. Praktik, pajangan dan pameran menarik stok. Pembebasan mengurangi uang yang keluar. Empat sumber uang lama tetap. Lihat bukti di bawah. |
| Security Impact | Stok semu, jual beli melingkar, klaim berulang, penggandaan alat dan pengaturan waktu transaksi. Tidak ada hak staf baru. |
| Migration Required | Tidak. Belum ada data pemain yang dipertahankan. |
| Testing Required | Uji minat, simulasi Phase 7, uji batas dan transaksi serentak di bawah, lalu regresi GDD dan kedua loop. |
| Player Communication | Belum perlu pengumuman rilis. Saat uji coba, tampilkan biaya bersih, harga dan akibat permanen sebelum konfirmasi. Jelaskan bahwa angka uji dapat berubah. |
| Decision | Approved |
| Decision Date | 2026-12-29 |
| Decision Rationale | PO menyatakan “Saya menyetujui CR-005 beserta teks dan ketiga sarannya.” |
| Related ADR | Tidak ada keputusan arsitektur baru. |
| Implemented In | OS-GDD-001–003 1.1, OS-LOOP-001–002 1.4, OS-OQ-001 dan OS-RSK-001 0.6. |

## Keputusan PO

PO menerima ketiga saran pada 2026-12-29. [Register keputusan](../00-project/OS-OQ-001_Open-Questions-Register.md) mencatat OQ-071 (kit dan perawatan), OQ-072 (ikatan permanen) dan OQ-073 (acuan uang global tetap dan positif). Angka dan lingkup rilis tetap menunggu fase terkait. OQ-022 dan OQ-030 tetap terbuka. Berikut riwayat pilihan sebelum persetujuan.

```text
OQ-071 (ditutup, saran diterima): Apakah perlengkapan kerja dibatasi pada dua pemakai bahan mentah dan perawatan ikut sebagai barang Builder?
Context : Ide TASK-030 mencakup lima profesi. S0 hanya menguji bonus logam bagi Blacksmith dan kristal bagi Jewelcraft. Perawatan menjaga permintaan setelah bengkel maksimal.
Blocking: Ya, sebelum penerapan CR.
Options : Saran, pakai batas S0 serta perawatan. Alternatif, tunda perluasan sampai manfaat untuk lima profesi atau paket tanpa perawatan diuji.
Impact  : Bonus bebas jual menekan Miner. Menghapus perawatan mengubah pendapatan Builder dalam uji panjang.

OQ-072 (ditutup, saran diterima): Apakah PO menerima pengeluaran permanen alat dari peredaran untuk praktik dan barang untuk galeri?
Context : Model menyimpan barang utuh dan tidak memakainya kembali. Minat pemain atas kehilangan hak pakai belum diketahui.
Blocking: Ya, sebelum penerapan CR.
Options : Saran, ikat permanen setelah konfirmasi dan pisahkan ruang belajar pribadi dari galeri profil. Alternatif, uji peminjaman sementara lebih dulu.
Impact  : Pemakaian ulang dapat menggandakan EXP atau poin. Pengikatan dapat mengurangi pasokan alat dan minat praktik.

OQ-073 (ditutup, saran diterima): Apa acuan uang bagi pembebasan mingguan di ekonomi global?
Context : Model membandingkan dengan saldo awal populasi tetap. Saat peluncuran saldo bisa nol dan jumlah pemain berubah.
Blocking: Ya untuk bentuk aturan sebelum penerapan CR. Nilai parameter menunggu Phase 7.
Options : Saran, gunakan acuan global positif yang tetap selama satu versi ekonomi, ditetapkan lewat simulasi. Alternatif, pertahankan biaya tetap sambil menguji acuan per pemain aktif.
Impact  : Acuan tetap bisa terlalu cepat terlampaui ketika pemain bertambah. Acuan menurut akun aktif rentan akun ganda.
```

## Dampak terhadap permainan

OS-LOOP-001 §Reward Loop dan §Progression Loop memberi kegiatan opsional selama menunggu mitra. Dari kegiatan tambahan, hanya latihan yang menambah EXP profesi. Praktik memberi EXP pemain yang juga dapat mengubah pencocokan pencurian (GAME-446, GAME-644). Poin dan perabot hanya untuk tampilan. Quest tetap jalur utama, ujian dan OQ-029 tetap wajib. Session Model Bersambung dan empat pilar tetap.

OS-LOOP-002 membedakan dua konsumen wajib pada graf dari pembeli tambahan. Kedua cabang Builder tetap memakai hasil Jewelcraft dan Alchemy. Peningkatan bengkel pribadi tidak menggantikan tungku Blacksmith atau penyangga Miner. Bonus bahan dasar tidak meluluskan ujian. Uji hapus profesi perlu menghitung pasokan sistem yang masih tersedia, khususnya saat Miner hilang. Tanpa Builder, kemajuan tetap bergantung pada struktur lama, lalu berhenti saat persediaan habis.

## Bukti dan batas angka

Sumber utama ialah [TASK-032, bukti validasi](../../drafts/simulasi-ekonomi/minat-rendah/LOG-PUTARAN.md#bukti-validasi), [angka lengkap, pilihan yang gugur dan lokasi arsip](../ai/SERAH-TERIMA-EKONOMI.md) dan [ambang sebelum uji](../../drafts/simulasi-ekonomi/parameter.json). Setelah pembekuan, satu validasi memakai sepuluh benih baru × dua ukuran pasar seimbang (50 dan 100) × dua minat latihan dan pameran (25% dan 65%). Setiap pasar berjalan lima pekan. A ialah kontrol model dengan asumsi tersendiri.

- Pasar sehat memerlukan perubahan uang absolut ≤20% dalam empat pekan setelah pekan pembuka, komitmen event ≤5%, transaksi pasar antarorang ≥10% menurut jumlah (proksi OQ-022), penjualan tiap profesi ≥60% dengan kedua cabang laku dan ≥50% niat produksi non-dasar terpenuhi, rentang kas per energi ≤30% upah rata-rata lima tingkat, dan hasil bersih semua pasangan profesi dan tingkat yang diuji melampaui upah. Dengan asumsi kesediaan praktik 75% yang terpisah dari minat latihan dan pameran, S0 sehat 40/40, A 0/40, Y15 15/40 dan T10 38/40. Pasar 10 pemain 0/20, diterima PO sebagai risiko terpisah.
- [Lima butir TASK-031](../ai/tasks/TASK-031-bonus-bahan-mentah.md) menambahkan manfaat pembeli, perbandingan penjualan dan batas dominasi. S0 lolos 39/40. Di satu pasar, pembeli perlengkapan rugi total 4. Manfaat bersih perlengkapan terhadap upah dan bonus bengkel terhadap hasil biasa mencapai paling tinggi 2,2% dan 8,3%, di bawah batas model 10%. Kas mingguan rata-rata tiap profesi membaik terhadap A. Hanya 17/40 menjaga kelimanya di pasar yang sama dan 16/40 juga lolos lima butir. Unit Miner per pemain 134,3 → 132,9, Blacksmith 23,0 → 28,5, Jewelcraft 133,2 → 92,7, Alchemy 132,0 → 92,3 dan Builder 18,3 → 48,6. Persentase laku menutupi penurunan volume hampir sepertiga pada dua profesi.
- Saat bengkel maksimal sejak awal, Builder menjual sedikitnya 84,7% produksi pekan 12–16. Kenaikan uang rata-rata 48,9% dalam 16 pekan meski jendela empat pekan terburuk 17,7%. Pembebasan mencakup 61,6% penjualan. Potongan tetap memberi 40/40 sehat dan 0/40 menjaga kas. Tanpa latihan dan pameran hasil sehat 32/40, tanpa belanja galeri 39/40. Hasil utama mengasumsikan hadiah uang event nol. Hadiah 30 tiap 14 hari memberi 40/40 dan tiap hari 20/40.
- S0 mengandaikan pemain menilai EXP dan koleksi cukup tinggi, membeli jika manfaat melampaui harga dan upah yang dilepas, serta mengutamakan pemasok dengan kas per energi rendah. Model juga memakai pesanan, batas stok dan penyesuaian harga. Semua itu perilaku simulasi. Sistem tidak memaksa pembelian, menentukan harga penjual, menampilkan kas profesi atau menjamin keuntungan.

### Pemetaan sementara untuk Phase 7

| Parameter GDD | Contoh S0 yang harus diuji kembali |
|---|---|
| `UPAH_PER_ENERGI`, `JATAH_HARIAN`, `JATAH_MINGGUAN`, `ENERGI_AKSI` | Upah 1/2/3/4/5 menurut tingkat, turun 1 pada Master dan Legendary terhadap A. Energi 4 per hari kerja, 24 per pekan. Work, produksi, jasa, praktik dan sketsa masing-masing 1. |
| `JUMLAH_MASUKAN`, `JUMLAH_HASIL` | Logam dan kristal masing-masing 2 pada resep terkait. Hasil Miner 3, Blacksmith 1, Jewelcraft 2, Alchemy 2, struktur 1. Perlengkapan kerja, peningkatan, perawatan, perabot 14/12/21/2. Harga model 3/3/2/16 tidak mengikat pemain. |
| `PELUANG_KEJADIAN`, `PELUANG_TANPA_KIT`, `PELUANG_DENGAN_KIT`, `BAHAN_KIT`, `BONUS_AMAN`, `BONUS_BERISIKO` | 20% saat work, peluang sukses 35% tanpa kit dan 55% atau 80% dengan kit menurut petunjuk, 2 unit terikat saat sukses dengan kit. Model membandingkan 1 dan 2 EXP untuk bonus aman dan berisiko. |
| `BATAS_BENGKEL`, `INTERVAL_BENGKEL`, `AMBANG_RAWAT`, `BATAS_PERABOT` | 1 peningkatan, 1 unit tambahan per 16 hasil, perawatan siap setelah 27 untuk 1 tambahan, 1 perabot. |
| `KERJA_PRAKTIK`, `KERJA_SURPLUS`, `STOK_SURPLUS`, `EXP_SUMBER` | 2 work atau 1 jika stok minimal 2 sebelum pembelian. Tarif tambahan nol. EXP pemain 10/20/30/40/50 dan latihan +12 EXP profesi. |
| `POIN_SKETSA`, `POIN_ILUSTRASI`, `POIN_PAMERAN`, `POIN_BAHAN`, `POIN_ALAT` | 1, tambahan 1–5 sesuai tahap, 1, tambahan 30 dan 24. |
| `ACUAN_UANG`, `AMBANG_BIAYA`, `BIAYA_PASAR` | Model memakai saldo awal termasuk titipan pada pengukuran mingguan, bebas di bawah 115% acuan, 1 saat sama atau lebih. Uji acuan positif pada ekonomi yang tumbuh. |

Phase 7 menetapkan nilai lewat Economy Design Document dan simulasi. Sebelum itu semua nilai tabel bersifat sementara. Kalibrasi perlu meninjau bukti minat dari uji pemain saat tersedia. Perubahan angka setelah baseline ekonomi mengikuti proses CR.

## Rencana uji minat praktik

1. Saat fase uji pemain mengizinkan, rekrut kelompok 50 dan 100 pemain dengan lima profesi terwakili. Catat minat awal latihan dan pameran secara terpisah sebelum memperlihatkan praktik. Pertahankan kelompok dengan minat rendah. Beri pilihan nyata untuk bekerja, menunggu, membuat sketsa atau praktik tanpa hadiah partisipasi tambahan.
2. Tunjukkan harga, energi, EXP, upah yang dilepas dan akibat terhadap barang. Catat per akun secara agregat siapa yang mendapat kesempatan layak, mencoba sekali, kembali pada pekan lain, atau menolak. Pisahkan tidak adanya barang, saldo, hak atau energi dari penolakan. Ukur pemain yang mau mencoba di antara semua yang punya kesempatan, lalu khusus di luar peminat latihan. Bandingkan pula frekuensi per kesempatan dan alasan berhenti. Satu pemain yang sering praktik tidak mewakili banyak peminat.
3. Bandingkan selama lima pekan menurut profesi, tingkat dan ukuran pasar. Laporkan pembilang, penyebut dan ketidakpastian. Periksa apakah peminat kelompok lain benar-benar ikut, terutama pada EXP pemain maksimal. Jangan menyamakan peluang cabang model dengan persentase klik. Pada minat latihan 25%, praktik terpisah 25/50/75% menghasilkan 4/18/20 pasar sehat dari 20. Hanya peminat latihan menghasilkan 0/20.
4. Masukkan distribusi teramati, termasuk ketergantungan antarminat dan pemain yang berhenti, ke simulasi pada fase yang diizinkan. Bandingkan enam syarat, lima butir, kas per pasar, volume Jewelcraft dan Alchemy, kemajuan quest dan pertumbuhan 16 pekan dengan A. Jika sampel belum memisahkan minat, hasil hanya bergantung pada peminat latihan atau ekonomi gagal, tahan rekomendasi angka dan laporkan ke PO. Angka 75% tetap hipotesis.

## Risiko, pencegahan dan pengujian yang masih diperlukan

| Risiko atau penyederhanaan | Aturan dan uji penerimaan yang diusulkan |
|---|---|
| Stok semu, akun ganda dan pengembalian barang | GAME-090, GAME-135, GAME-221, GAME-290 dan aturan praktik. Coba beli hasil sendiri lewat perantara, memecah paket dan menarik stok saat konfirmasi. Periksa stok sah sekali, tolak asal sendiri, simpan jejak hubungan akun. Kolusi OQ-030 belum terpecahkan. |
| Pemakaian ganda atau kehilangan permanen | GAME-093, GAME-134, GAME-173, GAME-372, GAME-807. Ulangi secara serentak lintas server dengan penjualan, permintaan jasa, penggabungan dan pembekuan. Pastikan hanya satu efek, atau gagal tanpa perubahan. Catat asal, biaya, saldo, energi dan hak bersama ledger dan audit. |
| Manipulasi potongan, harga acuan dan perpindahan pekan | GAME-381, GAME-522, GAME-524, GAME-543, GAME-549, GAME-550, GAME-554, GAME-645. Coba pindahkan saldo ke titipan pada Minggu, selesaikan penawaran lama tepat Senin, lalu ulangi. Total tidak berubah karena titipan. Periksa tepat di ambang, pembatalan, pengembalian, biaya jasa, lelang dan perdagangan langsung. Pantau penundaan penjualan dan transaksi melingkar yang menaikkan hadiah minimum. |
| Penggandaan bahan atau efek | GAME-232 sampai GAME-235, GAME-333, GAME-402, GAME-465 sampai GAME-467. Uji klik simultan dan kedaluwarsa, kegagalan pilihan berisiko, tas penuh, tahap tepat, unit terakhir, sisa penghitung saat produksi massal, benturan bonus dan perawatan. Tidak ada pengulangan bonus dari hasil tambahan. Uji pencampuran hadiah terikat dan bahan biasa. |
| Pengalihan permintaan atau jalan pintas | GAME-208, GAME-231, GAME-442 sampai GAME-463, GAME-614, GAME-684, GAME-686, GAME-763. Uji ganti profesi, EXP tertahan, pemain maksimal, pasar kosong, tanpa Builder, tanpa Miner serta tanpa sketsa dan tanpa saran pemasok. Progres profesi tetap melalui ujian. Latihan atau pameran opsional tidak boleh merusak hasil kerja jika stok kurang. |

Model menyederhanakan waktu dan kehadiran (GAME-361 sampai GAME-381), daya tahan dan mutu (GAME-141 sampai GAME-146, GAME-181), harga paket, pengajuan dan pembatalan, lelang, Toko serta transfer langsung (Bab 14–15). Minat, nilai pribadi, asal barang gabungan, pergantian profesi, peluang cerita, EXP tertahan, kurva lisensi, batas kapasitas dan semua kombinasi efek belum diuji sesuai GDD. Model tidak membuktikan kesetaraan GAME-231 atau insentif GAME-062 pada ekonomi nyata. Ujian, event, hadiah Onee-sama, tujuh hari, boss dan Mahakarya hanya terwakili sebagian (Bab 18, 20, 24 dan 25). Pencurian, pernikahan, temuan, moderasi, antarmuka dan konkurensi memerlukan uji tersendiri.

Usulan sengaja membedakan pilihan model dari aturan. Produksi buntu menggambarkan kapan agen simulasi memilih praktik. Pemain nyata tidak harus menggagalkan resep. Syarat asal barang, penanganan paket, pemisahan penghitung menurut jenis hasil, hubungan dengan Alchemy, serta acuan uang global positif merupakan pengaman yang belum divalidasi oleh S0. Model menambah hasil menurut penghitung pemain dan dapat menghitung tambahan Alchemy. Lampiran membatasi perhitungan pada hasil biasa per jenis dan tahap agar pemain tidak menukar produksi murah dengan bonus barang mahal. Uji ulang selisih ini di Phase 7.

## Pemeriksaan arsip tanpa simulasi

PowerShell dari root dengan Node. Perintah ini membaca enam indikator tersimpan dan menghitung ulang gabungannya, lima butir dan kas pada pasangan pasar A dan S0. Hasil pada 29 Desember 2026 ialah `[40, 39, 17, 16]`. Uji panjang dilaporkan terpisah di log. Tidak ada simulasi baru dalam TASK-033.

```powershell
@'
const fs=require('node:fs'), z=require('node:zlib'), ok=require('node:assert/strict')
const path='drafts/simulasi-ekonomi/minat-rendah/'
function markets(id) {
  const raw=JSON.parse(z.gunzipSync(fs.readFileSync(path+'utama-'+id+'.json.gz')))
  return raw.filter(b=>b.label==='utama' && [0.25,0.65].includes(b.x.minat))
    .flatMap(b=>b.runs.filter(t=>t.scenario==='campuran' && ['sedang','besar'].includes(t.size))
    .map(t=>({...t,key:[b.x.minat,t.size,t.seed].join('/')})))
}
const A=new Map(markets('A').map(t=>[t.key,t])), S0=markets('S0')
ok.equal(A.size,40)
ok.equal(new Set(S0.map(t=>t.key)).size,40)
const count=[0,0,0,0], rate=v=>v.laku/v.produksi
for(const t of S0) {
  const u=A.get(t.key), J=Object.keys(t.team), k=t.baru.stats.K
  ok.equal(Object.keys(t.checks).length,6)
  const healthy=Object.values(t.checks).every(Boolean)
  ok.equal(healthy,t.sehat)
  const cash=J.every(j=>t.team[j].kas>=u.team[j].kas)
  const five=healthy && [k,t.baru.stats.B].every(s=>s.beli>0 && s.nyata>s.bayar)
    && J.every(j=>rate(t.team[j])>=Math.max(.6,rate(u.team[j])-.05))
    && (k.nyata-k.bayar)/t.flow.work<=.1 && t.baru.bonusB/t.baru.dasarB<=.1
    && t.team.Builder.perEnergi-Math.min(...J.map(j=>t.team[j].perEnergi))<=.3*3
  for(const [i,v] of [healthy,five,cash,five&&cash].entries()) count[i]+=Number(v)
}
ok.deepEqual(count,[40,39,17,16])
console.log(count)
'@ | node
```

## Pemeriksaan teks sebelum persetujuan

Codex memeriksa usulan pada 29 Desember 2026. Dari 20 berkas acuan, 177 baris lama termasuk jangkar sisipan cocok persis dengan `fdd4ad2` setelah menyamakan akhir baris. Dalam salinan di memori, 35 aturan berubah, 31 ditambahkan dan semua 512 ID lama dipertahankan. Total 543 aturan dengan 282 label USULAN. Rentang 25 bab, indeks, parameter, tautan dokumen dan rujukan GAME lulus. Riwayat Git lokal yang tersedia tidak memuat definisi lama untuk ID baru. Tidak ada perubahan pada baseline.

Tinjauan silang mencakup hal berikut.

- GAME-127 membatasi syarat tahap pada hasil graf. GAME-157 dan GAME-344 memisahkan barang Builder dari alat bernomor seri, masukan wajib, perdagangan hasil graf dan produksi massal. GAME-231 memperjelas bahwa sasaran nilai tinggi OQ-052 berlaku pada struktur. Kesetaraan tetap dinilai atas seluruh pendapatan. GAME-349, GAME-402 dan GAME-467 memisahkan tambahan bengkel dari pengembalian bahan Alchemy.
- GAME-155, GAME-224, GAME-234 sampai GAME-238 dan GAME-250 memisahkan upah, cerita, hadiah terikat dan hasil Miner. GAME-096 dan GAME-097 mendahului penyerahan lewat pasar, penjualan langsung, hadiah ulang tahun atau penggabungan. GAME-184 dan GAME-185 membedakan pemakaian alat dari penyimpanan.
- GAME-378 sampai GAME-380, GAME-443, GAME-468 sampai GAME-474 dan GAME-775 sampai GAME-777 membedakan pembelian biasa, kegiatan berenergi, bonus opsional dan koleksi. Tidak ada kelulusan atau hak event tambahan. Poin tidak mengubah tingkat rumah. GAME-063 dan GAME-064 mengubah hanya potongan aktual dari ketentuan OQ-048. Harga minimum tetap mengacu biaya penuh dan GAME-554 tetap memakai harga kotor.
- Tidak ditemukan pertentangan lain dalam teks yang ditinjau dengan tiga saran di atas. Pemeriksaan mekanis tidak membuktikan perilaku pemain, ketahanan terhadap kolusi atau implementasi. Catatan keputusan lama tetap menjadi riwayat. Penjelasan OQ-048 dan OQ-052 telah ditambahkan pada register.

## Pemeriksaan setelah penerapan

Jalankan dari root di PowerShell. Pemeriksa membangun ulang perubahan dari objek Git lokal `fdd4ad2` dan membandingkan seluruh teks dengan berkas terpasang setelah menyamakan akhir baris. Periksa juga tautan register dan serah terima.

```powershell
$OutputEncoding = [Text.UTF8Encoding]::new($false)
@'
const fs=require('node:fs'),assert=require('node:assert/strict')
const read=p=>fs.readFileSync(p,'utf8').replaceAll('\r','')
const dir='docs/02-gdd/', list=fs.readdirSync(dir)
const pick=prefix=>dir+list.find(f=>f.startsWith(prefix))
const patch=read('docs/15-change-requests/CR-005-perubahan-teks.md')
const base=p=>require('node:child_process').execFileSync('git',['show','fdd4ad2:'+p],{encoding:'utf8'}).replaceAll('\r','')
const changes=new Map(), inserted=[], amended=[]
let anchors=0
for(const section of patch.split(/^## /m).slice(1)){
  const [file,body]=section.trim().split('\n\n```diff\n')
  assert(!changes.has(file))
  assert(body.endsWith('\n```'))
  const rows=base(file).split('\n')
  let last=Infinity
  for(const hunk of body.slice(0,-4).split(/^@@ /m).slice(1).reverse()){
    const [line,old,...plus]=hunk.replace(/\n$/,'').split('\n')
    const n=Number(line)-1
    assert(n>=0 && n<last && plus.length && plus.every(s=>s.startsWith('+')))
    last=n
    assert.equal(old,'-'+rows[n],file+' '+line)
    anchors++
    for(const s of plus) if(/^\+GAME-\d{3} /.test(s)){
      const id=s.slice(1,9)
      if(s.slice(1)!==rows[n]) (old.startsWith('-'+id+' ')?amended:inserted).push(id)
    }
    rows.splice(n,1,...plus.map(x=>x.slice(1)))
  }
  changes.set(file,rows.join('\n'))
}
const view=p=>changes.get(p)??read(p)
const rules=new Map(), docs=[], known=new Set()
for(const [,file,lo,hi] of view(pick('OS-GDD-001')).matchAll(/\x60(\d\d-[^\x60]+\.md)\x60 \| GAME-(\d{3}) s\.d\. (\d{3})/g)){
  const p=dir+file, txt=view(p)
  docs.push(txt)
  for(const [id] of (changes.has(p)?base(p):read(p)).matchAll(/^GAME-\d{3}/gm))known.add(id)
  for(const [,id,s] of txt.matchAll(/^(GAME-(?:\d{3})) (.+)$/gm)){
    assert(!rules.has(id) && +id.slice(5)>=+lo && +id.slice(5)<=+hi,id)
    rules.set(id,s)
  }
}
assert.equal(docs.length,25)
assert(inserted.every(id=>!known.has(id)))
assert(amended.every(id=>known.has(id)))
assert([...known].every(id=>rules.has(id)))
const index=view(pick('OS-GDD-002')), seen=new Set()
for(const [,id,summary,tag,refs] of index.matchAll(/^\| (GAME-\d{3}) \| (.+?) \| (.+?) \| (.+?) \|$/gm)){
  assert(rules.has(id)&&!seen.has(id),id)
  seen.add(id)
  const s=rules.get(id)
  assert.equal(tag,s.includes('USULAN')?'USULAN':'Tanpa label',id)
  if(inserted.includes(id)||amended.includes(id)){
    assert.equal(summary,s.split('. ')[0].replace(/\.$/,'').replace(/( \([^()]*\))+$/,'')+'.',id)
    assert.equal(refs,[...new Set(s.match(/(?:CR|OQ|RSK)-\d{3}/g))].sort().join(', '),id)
  }
}
assert.equal(seen.size,rules.size)
const us=[...rules.values()].filter(x=>x.includes('USULAN')).length
assert(index.includes('Jumlah: '+rules.size+' aturan, '+us+' di antaranya memuat usulan.'))
const all=[...docs,...changes.values()].join('\n')
for(const [id] of all.matchAll(/GAME-\d{3}/g))assert(rules.has(id),id)
for(const [,a,b] of all.matchAll(/GAME-(\d{3})[–-](\d{3})/g))
  for(let n=+a;n<=+b;n++)assert(rules.has('GAME-'+String(n).padStart(3,'0')))
for(const id of inserted.concat(amended))
  for(const [p] of rules.get(id).matchAll(/`[A-Z][A-Z_]+`/g))
    assert(docs.some(t=>t.includes('| '+p)),p)
const cp=require('node:child_process'),path=require('node:path')
for(const p of changes.keys()){
  assert.equal(read(p),changes.get(p),p)
}
const history=cp.execFileSync('git',['log','--all','--format=%h','-G','^('+inserted.join('|')+') ','--','docs/02-gdd/[0-9]*.md'],{encoding:'utf8'})
assert.equal(history.trim(),'')
const targets=[...changes.keys(), 'docs/00-project/OS-OQ-001_Open-Questions-Register.md',
  'docs/00-project/OS-RSK-001_Risk-Register.md', 'docs/ai/SERAH-TERIMA-EKONOMI.md',
  'docs/15-change-requests/CR-005-ekonomi-s0.md','docs/15-change-requests/CR-005-perubahan-teks.md']
for(const p of targets){
  const text=view(p).replace(/^```[\s\S]*?^```/gm,'')
  for(const [,href] of text.matchAll(/\]\(([^)]+)\)/g)){
    if(href.includes('://'))continue
    const [file,anchor]=href.split('#')
    const target=path.join(path.dirname(p),file).replaceAll('\\','/')
    assert(fs.existsSync(target),target)
    if(anchor)assert(view(target).split('\n').some(s=>/^#+ /.test(s)&&
      s.replace(/^#+ /,'').toLowerCase().replace(/[^a-z0-9 -]/g,'').replaceAll(' ','-')===anchor),href)
  }
}
console.log({berkas:changes.size,anchors,lama:known.size,ubah:amended.length,baru:inserted.length,total:seen.size,us})
'@ | node
```
