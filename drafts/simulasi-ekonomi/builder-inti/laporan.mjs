import {sum,count,avg,summary,rate,ratio,money,total,jobs,compare} from './nilai.mjs'
const fmt=(n,d=1)=>n===null?'n/a':n.toFixed(d).replace('.',',')
const pct=n=>fmt(100*n)+'%'
const people=(t,j)=>t.team[j].akun
const per=(t,j,k)=>t.team[j][k]/people(t,j)
const delta=(r,j,f)=>count(r,({t,v})=>f(t,j)<f(v,j))
const list=(a,f)=>a.map(f).join('\n')
const ids=['V1','C','L','K','CK','LK']
const item=(r,k)=>[0,1,2,3].map(i=>sum(r,({t})=>t.items[k]?.[i]??0))
const coverage=(r,j,i)=>sum(r,({t})=>sum(t.accounts,a=>a[0]===j?a[i]:0))
const buy=(r,k)=>sum(r,({t})=>t.stats[k]?.beli??0)
const profit=(r,k)=>ratio(sum(r,u=>k==='L'?u.net:u.t.stats[k].nyata-u.t.stats[k].bayar),buy(r,k))
const take=(r,j)=>avg(r,({t})=>per(t,j,'laku'))
const jobRate=(t,j)=>rate(t.team[j])
const net=(t,j)=>per(t,j,'kas')/t.weeks.length
const volume=(t,j)=>per(t,j,'laku')
const scenarios=['utama','awal','matang','turun','nol','praktik25','praktik50','praktik75','umur4','tanpaR','separuhL','separuhK','panjang','kecil']
export function evidence({results:r,out:o,main:m,initial,tune,num}){
 const long=r['panjang/LK']
 const primary=initial.filter(t=>t.caseId==='utama')
 const rows=[]
 for(const [group,arr] of Object.entries(tune)) for(const id of new Set(arr.map(t=>t.id))){
   const data=arr.filter(t=>t.id===id)
   const paired=data.map((t,i)=>compare(t,primary[i]))
   const s=summary(paired)
   rows.push([group,id,s.B,s.sehat,s.adil,s.kas5,s.L5,s.K5,s.K,s.bengkel,count(paired,u=>u.noL>=.95),sum(data,t=>total(t,7)),sum(data,t=>t.resold)])
 }
 return `## Bukti validasi

Dari root, jalankan **\`node drafts/simulasi-ekonomi/builder-inti/periksa.mjs\`**. Node 24, tanpa pemasangan. Pemeriksaan membaca ${num} hasil, mengulang sepuluh kasus beku, memeriksa identitas kontrol praktik 75% dan mencocokkan HASIL, ringkas.json serta bagian ini. Setiap simulasi asli berjalan dua kali dengan pembandingan hasil lengkap uji.mjs dan pemeriksaan harian di model.mjs. Ulangan determinisme tidak menambah sampel. Untuk reproduksi penuh di salinan tanpa arsip, jalankan dari folder ini \`node jalan.mjs awal\`, lalu \`node pilihan.mjs NAMA\` per kelompok dan \`node validasi.mjs\`. Skrip menolak menimpa arsip. Batas pekerja mengikuti CPU dan sisa memori saat mulai.

### Penalaan per ID

B = Builder ≥60%, sehat = keenam syarat, 4 dan 5 = persentase serta kas empat atau lima profesi terjaga, L5/K5 = semua profesi membeli, K/B+ = laba kit/peningkatan positif, 95 = volume akun tanpa lapak terjaga terhadap V1. Setiap angka jumlah pasar dari 20 kecuali dua kolom terakhir yang menjumlahkan unit masukan terganti dan hadiah dijual. Nol tanpa pembelian tidak membuktikan laba.

| Kelompok | ID | B | Sehat | 4 | 5 | L5 | K5 | K+ | B+ | 95 | Ganti | Hadiah laku |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
${list(rows,v=>'| '+v.join(' | ')+' |')}

### Validasi tunggal P8

Setiap baris 20 pasar seimbang lima pekan kecuali panjang (16 pekan) dan kecil (10 pemain). Urutan cek uang/event/transaksi/barang/kesetaraan/insentif. Opsional mensyaratkan volume bukan pembeli dan volume batas saja masing-masing ≥95%. Gab menggabungkan semua syarat ketat kecuali jangkauan, termasuk laba kelompok baru bila membeli. Akhir menambahkan jangkauan. Kolom laba L terhadap CK. Pada uji panjang, abaikan laba pemasangan awal karena semua sudah maksimal dan tidak membeli peningkatan (B+ tercatat 0). Rincian setiap varian, ukuran dan minat ada di ringkas.json.

| Skenario LK | Minat | V1 sehat | LK sehat | Cek LK | B | 4 | 5 | L+ | K+ | K+ baru | B+ | Opsional | L5 | K5 | Gab | Akhir |
|---|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
${list(scenarios,c=>list([.25,.65],p=>{
   const s=o[c+'/LK/'+p]
   return '| '+[c,p*100+'%',o[c+'/V1/'+p].sehat,s.sehat,s.cek.join('/'),s.B,s.adil,s.kas5,s.L,s.K,s.baru,s.bengkel,s.ops,s.L5,s.K5,s.gab,s.lolos].join(' | ')+' |'
 }))}

### Rincian pasar utama

V1 tanpa batas, C hanya batas, L dengan lapak, K kit lima profesi tanpa batas, CK batas dan kit, LK keduanya. Untuk setiap profesi, rata-rata per pasar dan jumlah pasar dengan penurunan berapa pun terhadap V1. Aksi dan volume per akun selama lima pekan, kas perdagangan per akun per pekan, tanpa upah. L, K dan ganti dalam unit total. Penurunan volume bersih mencakup semua reaksi pasar. Ganti hanya menghitung masukan terikat yang dipakai saat barang pengganti tersedia dan terjangkau. Penerima bahan dan penjual yang kehilangan pembelian berbeda.

| Uji | Profesi | Laku | Turun | Turun >5 poin | Volume | Turun | Kas | Turun | Aksi | L | K | Ganti |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
${list(ids,id=>list(jobs,j=>{
   const z=r['utama/'+id]
   return '| '+[id,j,pct(avg(z,u=>jobRate(u.t,j))),delta(z,j,jobRate),count(z,u=>jobRate(u.t,j)<jobRate(u.v,j)-.05),fmt(take(z,j)),delta(z,j,volume),fmt(avg(z,u=>net(u.t,j)),2),delta(z,j,net),fmt(avg(z,u=>u.t.team[j].aksi)),coverage(z,j,3),coverage(z,j,4),coverage(z,j,7)].join(' | ')+' |'
 }))}

Bahan berdasarkan pemasok, urut terbit/dipakai dengan pengganti tersedia. Bahan yang belum dipakai atau yang dipakai saat stok kosong tidak dihitung sebagai penggantian.

| Uji | Logam | Kristal | Ekstraktan | Murni | Potong | Pengikat |
|---|---:|---:|---:|---:|---:|---:|
${list(ids,id=>'| '+[id,...['logam','kristal','ekstraktan','murni','potong','pengikat'].map(k=>['issued','replaced'].map(f=>sum(r['utama/'+id],u=>u.t[f][k+'/dasar']??0)).join('/'))].join(' | ')+' |')}

Barang Builder per jenis. Nilai memakai harga kotor penjualan dan harga penawaran terakhir stok sisa, termasuk yang mengantre. B peningkatan bengkel, R perawatan. Baris jumlah menggunakan total unit dan nilai seluruh pasar, berbeda bobot dari rata-rata persentase pasar.

| Uji | Barang | Terjual | Dibuat | % unit | Omzet | Nilai sisa | % nilai | Pasar ≥60% unit |
|---|---|---:|---:|---:|---:|---:|---:|---:|
${list(ids,id=>{
   const z=r['utama/'+id]
   const keys=['tambang','bengkel','B','R','K','L']
   return list([...keys,'jumlah'],k=>{
     const [n,g,b,h]=k==='jumlah'?[0,1,2,3].map(i=>sum(keys,v=>item(z,v)[i])):item(z,k)
     const passed=count(z,({t})=>k==='jumlah'?rate(t.team.Builder)>=.6:t.items[k]&&t.items[k][0]/(t.items[k][0]+t.items[k][2])>=.6)
     return '| '+[id,k,n,n+b,b+n?pct(n/(n+b)):'n/a',g,h,g+h?pct(g/(g+h)):'n/a',passed].join(' | ')+' |'
   })
 })}

### Apa yang dibayar pembeli

Sebelum membeli lapak P8, penjual melihat antreannya sendiri. Untuk empat unit terdepan, peluang laku ditaksir dari maksimal 20 penjualan terakhir dalam tujuh hari dibagi panjang daftar aktif ditambah satu, dibatasi satu. Penjual memperkirakan 30% dari penerimaan setelah potongan penuh akan hilang jika ia menunggu. Ia membeli lapak hanya bila taksiran itu melampaui 2 dan tersisa 70. Lapak aktif sejak pembelian. Saat habis, kelebihan penawaran kembali ke antrean. Pemain dapat memasang ulang ketika tempat kosong. Dengan paket dagang beberapa unit, kebutuhan lapak mungkin lebih kecil lagi.

Pembeli kit menghitung peluang berhasil × dua bahan × harga pasar × 75% peluang pemakaian. Ia menolak jika masih memiliki bahan terikat sejenis atau manfaat tidak melebihi harga. Nilai 75% ini terpisah dari kesediaan praktik. P8 juga mengubah harga kit lama dari 3 ke 2 dan isi resep dari 14 ke 12. Karena itu, efek memperluas pengguna dan efek perubahan harga belum terpisah sepenuhnya. Skenario separuh memakai peluang bersedia 50% per akun yang tetap sepanjang uji, termasuk untuk pengguna kit lama. Minat utama mengatur belanja galeri, serta latihan dan pameran di kelompok tingkat.

Contoh Miner pada HASIL berasal dari benih ${m[0].t.seed}, pasar 50 minat 25%, akun indeks ${m[0].t.accounts.findIndex(a=>a[0]==='Miner'&&a[4]===1&&a[5]>2)} mulai dari nol. Laba per pembeli berikut menjumlahkan penghematan atau selisih kas dari semua pembeli di semua pasar lalu membaginya dengan jumlah akun pembeli. Akun di pasar berbeda dihitung terpisah.

| Pembelian LK | Akun | Akun untung | Laba per akun | Pasar dengan pembelian | Pasar dengan laba positif |
|---|---:|---:|---:|---:|---:|
${list(['Lapak','Kit',...jobs],(name,i)=>{
  const groups=m.map(({t,ck})=>t.accounts.flatMap((a,j)=>{
    if(!a[i?4:3]||i>1&&a[0]!==name)return []
    return [i?a[5]-a[4]*t.stats.K.bayar/t.stats.K.beli:a[1]-ck.accounts[j][1]]
  }))
  const a=groups.flat()
  return '| '+[i>1?'Kit '+name:name,a.length,count(a,n=>n>0),fmt(avg(a,n=>n),2),count(groups,g=>g.length),count(groups,g=>sum(g,x=>x)>0)].join(' | ')+' |'
})}

Rentang penjualan akun tanpa lapak terhadap V1 adalah ${pct(Math.min(...m.map(u=>u.noL)))} sampai ${pct(Math.max(...m.map(u=>u.noL)))}. Untuk batas saja, ${pct(Math.min(...m.map(u=>u.cap)))} sampai ${pct(Math.max(...m.map(u=>u.cap)))}. Gabungan LK memenuhi ambang keunggulan Builder, bonus bengkel dan laba kit relatif terhadap upah pada ${count(m,u=>!u.t.warn)}/40 pasar. Uji tingkat mencatat ${sum(tune.tingkat,t=>t.latihan)} pemakaian alat sukarela untuk latihan atau pameran dan ${sum(tune.tingkat,t=>t.pameran)} penyerahan bahan L1. Di luar kelompok itu, tidak ada.

### Laba, risiko dan batas level

Laba per unit memasukkan semua pembayaran, termasuk saat gagal. EXP bernilai nol. Jumlah pasar laba positif di dalam kurung. L memakai C atau CK, kolom terakhir memakai V1. Selisih kas mencakup perubahan pilihan dan transaksi orang lain. Nol pembelian ditulis n/a. Angka bengkel mengatribusikan penjualan tambahan penuh kepada pemasangan, tanpa koreksi penggusuran hasil biasa.

| Uji | L | K | B | R | Kedua pembelian L dan K untung | L terhadap V1 |
|---|---:|---:|---:|---:|---:|---:|
${list(ids,id=>{
   const z=r['utama/'+id]
   return '| '+[id,...['L','K','B','R'].map(k=>buy(z,k)?fmt(profit(z,k),2)+' ('+count(z,u=>k==='L'?u.net>0:u.t.stats[k].nyata>u.t.stats[k].bayar)+')':'n/a'),buy(z,'L')?count(z,u=>u.buyer):'n/a',buy(z,'L')?fmt(sum(z,u=>u.vs)/buy(z,'L'),2)+' ('+count(z,u=>u.vs>0)+')':'n/a'].join(' | ')+' |'
 })}

Minat pada EXP pemain di pasar matang. E mengganti bonus tiga profesi dengan 10 EXP pemain saat berhasil, dibanding satu EXP aman. Nilai pribadi per EXP 0,5–1,5 sebelum penurunan asumsi. Kit bagi dua profesi lama tetap memberi bahan.

| Nilai tersisa di 50 | Praktik V1 per akun | Praktik LK per akun | Kit E tiga profesi | Kit LK tiga profesi | Laba kit E total | Laba kit LK total |
|---|---:|---:|---:|---:|---:|---:|
${list(['matang','turun','nol'],(c,i)=>{
   const z=id=>r[c+'/'+id]
   return '| '+[[100,25,0][i]+'%',...['V1','LK'].map(id=>fmt(avg(z(id),u=>u.t.practice/u.t.accounts.length))),...['E','LK'].map(id=>sum(['Miner','Alchemy','Builder'],j=>coverage(z(id),j,4))),...['E','LK'].map(id=>sum(z(id),u=>u.kit))].join(' | ')+' |'
 })}

Dalam uji panjang, semua jendela empat pekan lolos di ${count(long,u=>u.t.wave<=.2)}/40 pasar LK, terburuk ${pct(Math.max(...long.map(u=>u.t.wave)))}. Perubahan uang pekan 1 ke 16 rata-rata ${pct(avg(long,u=>u.t.drift))}. Hasil Builder pekan 12–16 laku minimal 60% di ${count(long,u=>u.t.recent>=.6)}/40, terendah ${pct(Math.min(...long.map(u=>u.t.recent)))}. Gabungan tiga ukuran daya tahan (jendela, hasil terakhir dan seluruh penjualan) lolos ${count(long,u=>u.t.wave<=.2&&u.t.recent>=.6&&u.builder)}/40.

Untuk membaca arsip, setiap akun berisi profesi, kas perdagangan, unit produksi terjual, jumlah L, jumlah K, manfaat kotor K, selisih EXP pemain terhadap aman, unit terganti, EXP profesi kumulatif, tingkat dan saldo akhir. Angka EXP profesi di atas 52 tetap tercatat. Akun sama di setiap pasangan mengikuti posisi dalam daftar. Semua kesimpulan terbatas pada model ini. Model mencatat EXP profesi, EXP praktik, dan selisih EXP cerita pengguna kit terhadap pilihan aman. Model tidak menyimulasikan seluruh jalur level pemain, waktu mencapai level 50 yang sebenarnya atau perubahan profesi. Pemain yang tidak mengikuti ujian tetap Beginner meski EXP tertahan cukup. Pada kelompok tingkat, proyeksi harga alat mengabaikan penggunaan produksi di masa depan. Opsi tersebut belum disetujui PO.`
}
export function report({results:r,out:o,main:m}){
 const base=r['utama/V1'], b=o['utama/LK'], ref=o['utama/V1']
 const sample=m[0].t
 const ex=sample.accounts.find(a=>a[0]==='Miner'&&a[4]===1&&a[5]>2)
 const price=sample.stats.K.bayar/sample.stats.K.beli
 const int=n=>n.toLocaleString('id-ID')
 const gross=z=>sum(z,u=>sum(Object.values(u.t.items),a=>a[1]))
 const blocked=count(m,u=>!u.v.fees&&!u.t.fees)
 const other=jobs.slice(0,4)
 const drops=count(m,u=>other.every(j=>jobRate(u.t,j)>=jobRate(u.v,j)-.05&&jobRate(u.t,j)>=.6))
 const table=[['V1','V1 tanpa batas'],['C','Batas saja'],['L','Batas dan lapak'],['K','Kit lima profesi tanpa batas'],['CK','Batas dan kit lima profesi'],['LK','Lapak dan kit lima profesi']]
 const l=item(m,'L'),k=item(m,'K')
 return `# Lapak dan perlengkapan kerja di level 50

**Tunda lapak. Pertahankan kit lima profesi sebagai bahan uji.** Sebelum kedua perubahan, Builder sudah menjual sedikitnya 60% produksi di ${ref.B}/40 pasar. Dengan keduanya, unit yang terjual per Builder naik dari ${fmt(take(base,'Builder'))} menjadi ${fmt(take(m,'Builder'))}, tetapi omzet total Builder turun dari ${int(gross(base))} menjadi ${int(gross(m))}. Hanya ${b.adil}/40 pasar menjaga kas dan persentase penjualan empat profesi lain. Seluruh target termasuk jangkauan tercapai di ${b.lolos}/40.

## Apa yang berubah selama lima pekan

Simulasi memakai 50 dan 100 pemain, masing-masing sepuluh benih per minat. Setiap pasar berbobot sama. Kolom unit dan nilai menunjukkan bagian produksi Builder yang laku. Nilai memperhitungkan harga stok sisa. Sehat berarti lolos enam syarat, dengan sasaran sedikitnya 18/20 pada tiap minat. Kolom terakhir mensyaratkan kas tiap profesi lain minimal sama dengan V1 dan penjualan minimal 60% serta turun paling banyak lima poin.

| Skenario | Unit | Nilai | Sehat 25% | Sehat 65% | Empat profesi terjaga |
|---|---:|---:|---:|---:|---:|
${list(table,([id,label])=>{
   const s=o['utama/'+id]
   return '| '+[label,pct(s.unit),pct(s.nilai),o['utama/'+id+'/' +.25].sehat+'/20',o['utama/'+id+'/'+.65].sehat+'/20',s.adil+'/40'].join(' | ')+' |'
 })}

**Lapak.** Pemain punya delapan tempat gratis. Dengan membayar 2, pemain mendapat empat tempat tambahan selama sepuluh hari. Hanya ${l[0]} dari ${l[0]+l[2]} lapak laku (${pct(l[0]/(l[0]+l[2]))}). Builder membeli ${coverage(m,'Builder',3)} dari Builder lain. Blacksmith membeli ${coverage(m,'Blacksmith',3)} lapak. Dalam gabungan, akun tanpa lapak mempertahankan ≥95% volume V1 di ${b.tanpa}/40 pasar. Batas saja lolos di ${b.batas}/40. Pembeli lapak rata-rata untung di ${b.L}/40 dibanding batas dan kit yang sama tanpa lapak, serta ${count(m,u=>u.vs>0)}/40 dibanding V1. Selisih kas ini juga mencakup reaksi pedagang lain.

**Kit sekali pakai.** Kelima profesi membeli di ${b.K5}/40 pasar. Laku ${int(k[0])} dari ${int(k[0]+k[2])} kit (${pct(k[0]/(k[0]+k[2]))}). Setelah harga 2, penghematan rata-rata ${fmt(profit(m,'K'),2)} per kit tanpa nilai uang untuk EXP. Hasil positif di ${b.K}/40 pasar. Dari ${int(sum(m,u=>u.t.stats.K.pembeli))} pembeli, ${int(sum(m,u=>u.t.stats.K.pulih))} untung. Contohnya, seorang Miner membeli satu kit, memakai ${ex[7]} ekstraktan terikat senilai ${ex[5]} dan menghemat ${ex[5]-price} bersih. Jika gagal, ia kehilangan harga kit.

**Barang lama tetap perlu diperiksa.** Dalam gabungan, peningkatan bengkel menguntungkan di ${b.bengkel}/40 pasar dan paket perawatan di ${count(m,u=>u.t.stats.R.nyata>u.t.stats.R.bayar)}/40. Semua syarat ketat selain jangkauan terpenuhi di ${b.gab}/40.

## Siapa yang kehilangan penjualan

Rata-rata per pemain, V1 dibanding gabungan. Kas menghitung penerimaan dikurangi pembelian dan potongan per pekan, di luar upah. Kolom turun menghitung pasar yang memburuk dari 40.

| Profesi | Unit terjual | Volume turun | Kas per pekan | Kas turun |
|---|---:|---:|---:|---:|
${list(jobs,j=>'| '+[j,[base,m].map(z=>fmt(take(z,j))).join(' → '),delta(m,j,volume),[base,m].map(z=>fmt(avg(z,u=>net(u.t,j)),2)).join(' → '),delta(m,j,net)].join(' | ')+' |')}

Keempat profesi lain menjaga persentase penjualan di ${drops}/40 pasar. Kas menjadi hambatan. Di ${blocked} pasar tanpa potongan pada kedua sisi, setiap kenaikan kas satu profesi mengurangi kas profesi lain. Bahan kit menggantikan ${int(b.ganti)} unit yang tersedia dan terjangkau, dibanding ${int(ref.ganti)} di V1. Perubahan volume bersih juga dipengaruhi keputusan produksi dan belanja berikutnya.

**Daya tahan.** Dengan bengkel maksimal, Builder tetap menjual ≥60% hasil pekan 12–16 di ${count(r['panjang/LK'],u=>u.t.recent>=.6)}/40. Pada minat 25%, hanya ${o['panjang/LK/0.25'].sehat}/20 sehat selama 16 pekan karena uang tumbuh. Bila pemain di level profesi 50 tidak lagi menghargai EXP pemain, pasar matang pada minat 25% turun dari ${o['matang/LK/0.25'].sehat} ke ${o['nol/LK/0.25'].sehat}/20 sehat. Pasar 10 pemain hanya ${o['kecil/LK'].sehat}/20 sehat.

## Dua usulan untuk PO

1. Tunda lapak dan penambahan tempat berbayar (GAME-526, 157–158, 344). Batas gratis sendiri mengurangi persentase laku Builder. Jangan memperpendek umur alat.
2. Uji minat praktik dan penggantian belanja dengan pemain sebelum mengajukan CR kit (GAME-157, 224, 234, 236–238, 344). Menurunkan syarat latihan dan pameran ke L1 (GAME-184, 239, 776) belum menyelesaikan masalah.

Dalam P8, satu hasil Pemotongan kristal dan satu pengikat menghasilkan 12 kit atau 12 lapak. Peluang cerita 20%. Peluang sukses 35% tanpa kit, 55% atau 80% dengan kit. Sukses dengan kit memberi dua bahan terikat. Model mengasumsikan kesediaan praktik 75%, umur alat 10 pemakaian dan penawaran satuan. Praktik serta cerita memberi EXP pemain. Kelebihan EXP profesi disimpan di level 50. Batas 50 dan satu ujian juga memerlukan peninjauan GAME-448–450, 458–464 dan 686. Perilaku pemain nyata belum diketahui. [Protokol, rincian barang dan hasil uji](LOG-PUTARAN.md#bukti-validasi).`
}
