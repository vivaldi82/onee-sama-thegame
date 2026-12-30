import assert from 'node:assert/strict'
import {a,p,rule,main,rate,mean,sum,pass,workGap,extra,lead,limit,sales,gain} from './rencana.mjs'
import {diagnosis,measures,prices} from './batas.mjs'

const fmt=(n,d=2)=>n.toFixed(d).replace('.',',')
const integer=n=>n.toLocaleString('id-ID')
const pct=(n,d=1)=>fmt(n*100,d)+'%'
const min=(t,f)=>Math.min(...t.map(f))
const table=(head,rows)=>[
  '| '+head.join(' | ')+' |','| '+head.map(()=>'---').join(' | ')+' |',
  ...rows.map(r=>'| '+r.join(' | ')+' |')
].join('\n')
const listed=(raw,id,label='utama',where=main)=>raw.filter(b=>b.id===id && b.label===label).flatMap(b=>b.runs.filter(where))
const regular=r=>r.scenario==='campuran'
const small=r=>regular(r)&&r.size==='kecil'
const balance=r=>['sedang','besar'].includes(r.size)
const healthy=t=>pass(t,r=>r.sehat)
const checks=t=>Object.keys(t[0].checks).map(k=>pass(t,r=>r.checks[k]))
const average=(t,f=sales)=>pct(mean(t,f))
const volume=(t,j)=>fmt(mean(t,r=>r.team[j].laku/r.team[j].akun),1)
const total=(t,k,v)=>sum(t,r=>r.baru.stats[k][v])
const net=(t,k)=>total(t,k,'nyata')-total(t,k,'bayar')
const benefit=(t,k)=>total(t,k,'beli')?fmt(net(t,k)/total(t,k,'beli')):'nihil'
const last=(t,field)=>t.baru.pekan.at(-1)[field]-t.baru.pekan.at(-1-p.pekan)[field]
const windows=t=>t.weeks.slice(4).map((v,i)=>v/t.weeks[i]-1)
const roles=Object.keys(p.profesi)
function result({raw,frozen,panjang,urai}) {
  const [{id,x}]=frozen
  const t=listed(raw,id),c=listed(raw,'A'),h=listed(raw,'H22','lama')
  const long=listed(panjang,id,'maksimal')
  const pair=raw.filter(b=>b.label==='utama'&&b.id===id).map(b=>b.runs.filter(main))
  for(const [i,r] of t.entries()) {
    assert.equal(c[i].seed,r.seed)
    assert.equal(c[i].size,r.size)
    if (h.length) assert.equal(h[i].seed,r.seed)
  }
  return {raw,id,x,t,c,h,long,panjang,urai,pair,d:diagnosis(raw,id),bounds:prices(t,x)}
}
function proof(t,x) {
  const {n,best,bound}=prices(t,x)
  return n+' kombinasi harga menyisakan paling banyak '+best+'/'+t.length+' pasar dengan kas setara. Di pasar tersulit, selisih terkecil masih '+fmt(bound)+' per energi, di atas batas '+fmt(limit(t[0]))+'.'
}

function details({id,x,t,c,h,long,panjang,urai,pair,raw,d,bounds}) {
  const buys=pair.flatMap((y,i)=>[...x.barang].map(k=>{
    const count=total(y,k,'pembeli')
    return [pct(a.minat[i],0),k,total(y,k,'beli'),benefit(y,k),count?fmt(net(y,k)/count):'nihil',
      total(y,k,'pulih')+'/'+count,pass(y,r=>gain(r.baru.stats[k])>0),total(y,k,'dibuat'),
      total(y,k,'energi')?fmt((total(y,k,'beli')*(x['harga'+k]-x.biaya)-total(y,k,'biaya'))/total(y,k,'energi')):'nihil']
  }))
  const stress=[
    ['10 pemain','utama',small],['Pemula','utama',r=>balance(r)&&r.scenario==='baru'],
    ['Hanya work','utama',r=>balance(r)&&r.scenario==='work'],['Tanpa Builder','utama',r=>r.size==='kosong'],
    ['Tanpa latihan dan pameran','tanpa',main],
    ['Timpang','utama',r=>r.size==='timpang'],['Dua tingkat','utama',r=>balance(r)&&r.scenario==='duaTingkat'],
    ['Legendary','utama',r=>balance(r)&&r.scenario==='legendary'],
    ['Akun ganda','utama',r=>balance(r)&&r.scenario==='ganda'],['Jarang work','utama',r=>balance(r)&&r.scenario==='jarang'],
    ['Event biasa','event',main],['Event harian','event',r=>balance(r)&&r.scenario==='harian']
  ].map(([label,group,filter])=>{
    const set=listed(raw,id,group,filter)
    const y=group==='tanpa'?set.slice(0,set.length/2):set
    assert.ok(y.length)
    return [label,y.length,healthy(y),sum(y,r=>r.team.Builder.produksi)?average(y):'tanpa produksi',average(y,r=>r.drift),pass(y,r=>r.checks.uang)]
  })
  const modes=panjang.map(b=>{
    const y=b.runs.filter(main)
    const drifts=y.flatMap(windows)
    return [b.label,pct(b.x.minat,0),pct(min(y,sales)),pct(min(y,r=>last(r,4)/last(r,5))),
      sum(y,r=>r.baru.pekan[p.pekan-1][1]),sum(y,r=>last(r,1)),total(y,'R','beli'),pct(Math.max(...drifts)),pass(drifts,v=>Math.abs(v)>rule.driftMaks)]
  })
  const ideas=['dasar',...a.gabungan].map(k=>{
    const y=listed(urai,k,'ide')
    return [k,...a.minat.map(m=>average(urai.find(b=>b.label==='ide'&&b.id===k&&b.x.minat===m).runs.filter(main))),
      volume(y,'Builder'),volume(y,'Miner'),average(y,r=>rate(r.team.Miner))]
  })
  const decorations=a.dekorasi.map(v=>{
    const y=urai.filter(b=>b.x.dekorasi===v && (b.label==='dekorasi'||b.id==='KBP')).flatMap(b=>b.runs.filter(main))
    assert.equal(y.length,t.length)
    return pct(v,0)+' memberi '+total(y,'P','beli')+' pembelian ('+average(y)+' laku Builder)'
  })
  const missing=sum(d,z=>z.miss)
  const n=sum(d,z=>z.need)
  const freq=d.flatMap(z=>z.groups.map(([m,size,tier,f])=>z.job+' '+tier+' '+p.pasar[size].reduce((u,v)=>u+v)+'/'+pct(m,0)+' ('+f+')'))
  const sizeTable=pair.flatMap((y,i)=>['sedang','besar'].map(size=>{
    const s=y.filter(r=>r.size===size)
    return [pct(a.minat[i],0),s[0].people,pct(min(s,sales)),average(s),benefit(s,'K'),benefit(s,'B'),...checks(s),healthy(s)]
  }))
  const matrix=roles.map(j=>{
    const rateOf=r=>rate(r.team[j])
    return [j,average(c,rateOf),...(h.length?[average(h,rateOf)]:[]),average(t,rateOf),pct(min(t,rateOf)),
      fmt(100*min(t,(r,i)=>rateOf(r)-rateOf(c[i]))),average(t,r=>r.team[j].tercapai/r.team[j].niat),
      fmt(mean(t,r=>r.team[j].perEnergi)),...['K','B','P','R'].map(k=>sum(t,r=>r.team[j].baru[k]))]
  })
  const totalRaw=sum(t,r=>r.baru.stats.K.menang*x.jumlah)
  return `### ${id}

${table(['Minat','Pemain','Builder min','Rerata','Neto K','Neto B','Uang','Event','Pasar','Barang','Kas','Insentif','Sehat'],sizeTable)}

${table(['Profesi','A',...(h.length?['H22']:[]),id,'Min','Δ min dari A (poin)','Niat terpenuhi','Kas/energi','Beli K','Beli B','Beli P','Beli R'],matrix)}

Angka penjualan adalah rata-rata rasio pasar. Perubahan paling buruk memakai pasangan benih. K menghasilkan ${totalRaw} unit. Pembeli memakai ${sum(t,r=>r.baru.dipakai)} dan menghemat ${total(t,'K','nyata')} dari ${sum(t,r=>r.baru.tersedia)} pembelian yang bisa dilakukan. Biaya K ${total(t,'K','bayar')}. Laba K pada aksi yang membelinya setara ${pct(net(t,'K')/total(t,'K','upah'))} upah aksi tersebut. K melampaui ambang pasar pada ${pass(t,r=>workGap(r)>a.batasWajib)} uji, B dan R pada ${pass(t,r=>extra(r)>a.batasWajib)}. Builder terlalu unggul pada ${pass(t,r=>lead(r)>limit(r))} uji.

${table(['Minat','Barang','Unit dibeli','Neto/unit','Neto/pembeli','Untung/pembeli','Pasar untung dari 20','Dibuat','Neto Builder/energi'],buys)}

Neto Builder mencakup ongkos semua unit yang tidak laku. Nilai R berasal dari penjualan unit tambahan sesudah perawatan. Tingkat bengkel tidak turun bila pemain menolak R.

#### Kerugian terhadap upah

${table(['Profesi','Kosong','Di bawah atau sama','Konsisten','Sesekali','Maks/10','Kurang penjualan','Kurang rencana selesai'],d.map(z=>[z.job,z.empty,z.deficit,z.consistent,z.sporadic,z.max,z.need,z.miss]))}

Sebanyak ${sum(d,z=>z.consistent)} kelompok gagal konsisten dan ${sum(d,z=>z.sporadic)} sesekali. Variasi antarbenih tidak membuktikan sebabnya acak. Berikut ukuran pasar/minat dan frekuensi dalam kurung. ${freq.join(', ')||'Tidak ada'}.

Dengan sisa stok termahal laku lebih dahulu pada harga terakhir, kelompok yang rugi memerlukan sekurangnya ${n} penjualan tambahan. Caranya, hitung biaya ditambah upah untuk energi pembanding dikurangi penerimaan bersih, lalu kurangi harga sesudah potongan sampai selisih negatif. Target perputaran masih memerlukan ${missing} keberhasilan di tahap tujuan pada jumlah niat yang sama. Penjualan stok tidak mengubah jumlah niat yang berhasil.

#### Batas perubahan harga

Batas atas harga ${bounds.goods.split('').join('/')} berturut-turut ${bounds.upper.join('/')}. ${proof(t,x)} Bahkan dengan memilih daftar berbeda untuk setiap pasar dari himpunan tersebut, paling banyak ${bounds.possible} pasar bisa setara.

#### Kontribusi dan daya tahan

${table(['Pilihan','Builder 65%','Builder 25%','Unit/Builder','Unit/Miner','Miner laku'],ideas)}

Dasar memakai kebijakan kandidat tanpa barang baru. B mencakup peluang perawatan. Kolom unit menunjukkan rata-rata penjualan per anggota profesi per pasar pada kedua minat. Perubahan juga memuat reaksi pemain terhadap stok dan kas. Minat dekorasi ${decorations.join(', ')}.

${table(['Awal','Minat','Min laku 16 pekan','Min jual/buat 12–16','B pekan 1–5','B pekan 12–16','R total','Uang maks 4 pekan','Jendela gagal'],modes)}

Rasio lima pekan terakhir dapat mencakup penjualan stok lama. Jika seluruh stok awal pekan ke-12 terjual lebih dahulu, batas bawah penjualan produksi baru di pasar maksimal adalah ${pct(min(long,r=>Math.max(0,r.baru.pekan.at(-1)[4]-r.baru.pekan.at(-1-p.pekan)[5])/last(r,5)))}. Setiap baris memuat 20 pasar dan ${(a.pekanPanjang-4)*pair[0].length} jendela uang. Uji 16 pekan hanya diagnosis.

#### Skenario terpisah

${table(['Pasar','Uji','Sehat','Builder laku','Δ uang rata-rata','Uang lolos'],stress)}

Tanpa kegiatan, kedua minat menghasilkan data identik. Tabel menghitung satu salinan. Uji tanpa Builder tetap menghitung profesi yang kosong sebagai gagal.
`
}

function neighbors(tables,x) {
  return tables.porsi.filter(z=>z.x.unitK===x.unitK && z.x.hargaP===x.hargaP && z.x.tambahanBuilder===x.tambahanBuilder)
    .sort((a,b)=>a.x.hargaK-b.x.hargaK||a.x.hargaB-b.x.hargaB)
}
export function evidence({tables,counts,training,rounds}) {
  const all=rounds.map(result)
  const totalCases=sum(Object.values(counts),n=>n)
  const trade=training.filter(b=>!b.x.produksi && b.dua===b.total && b.uang===b.total)
  const front=trade.filter(b=>!trade.some(z=>z.setara>=b.setara && z.barang>=b.barang && z.insentif>=b.insentif &&
    z.setara+z.barang+z.insentif>b.setara+b.barang+b.insentif))
  const bench=Object.entries(tables).map(([name,list])=>{
    const b=list[0]
    return [name,list.length,b.id,b.laba,b.jual,b.uang,b.barang,b.setara,b.insentif,b.sehat,b.lolos]
  })
  const overview=all.map(({id,t,c,x})=>[id,...['K','B','P','R'].map(k=>x['harga'+k]),...measures(t,c),...checks(t).slice(3)])
  const fixed=all.at(-1)
  const neighbor=neighbors(tables,fixed.x)
  const pricePairs=neighbor.filter(z=>z.dua===z.total && z.uang===z.total)
  const tested=[...new Set(pricePairs.flatMap(z=>[z.x.hargaK,z.x.hargaB]))].sort()
  assert.deepEqual(pricePairs.map(z=>[z.x.hargaK,z.x.hargaB]),tested.flatMap(k=>tested.map(b=>[k,b])))
  assert.ok(fixed.long.every(t=>sales(t)>=rule.lakuMin))
  const bounds=all.map(({id,x,t})=>[id,x.interval,x.unitK,x.unitB,x.unitP,x.unitR,x.antre,x.mingguan,x.tunggu,x.selang,x.respons,x.pagar??0,x.tambahanBuilder])
  assert.ok(training.every(z=>z.lolos<z.total))
  return `## Bukti dari arsip

${integer(totalCases)} kasus, masing-masing dua kali. ${training.length} pilihan penalaan di luar dua pembanding. ${sum(training,b=>b.sehat)} dari ${integer(sum(training,b=>b.total))} pasar penalaan utama sehat. Tidak ada pilihan yang lolos di semua pasar. Setiap validasi memakai satu kandidat beku dan sepuluh benih baru. Penalaan dan validasi selalu memakai benih terpisah.

${table(['Putaran','Harga K','B','P','R','Builder ≥60%','Laba K+B','Sehat','Relatif A','Tanpa peringatan','Bersama','Barang','Kas','Insentif'],overview)}

Tiap angka kelulusan menghitung pasar dari 40. Kolom laba mensyaratkan rata-rata positif untuk masing-masing barang dalam pasar itu. Kolom bersama belum memasukkan uji panjang. Uji dengan semua bengkel maksimal, kontribusi barang dan uji buruk tersedia per kandidat di bawah.

${table(['Kelompok','Pilihan','Teratas','Laba K+B','Relatif A','Uang','Barang','Kas','Insentif','Sehat','Bersama'],bench)}

Tiap baris di atas menghitung kelulusan dari 20 pasar penalaan. Anggaran event dan porsi transaksi ikut dalam enam syarat. Anggaran event nol di uji utama. Uji event terpisah memakai batas ${p.ujiLanjutan.batas}. Percobaan E memeriksa stok sebelum menetapkan niat. Semua kandidat beku tetap menghitung niat gagal saat stok penuh. Harga yang tercantum bukan keputusan Phase 7.

### Garis tukar

Sebanyak ${trade.length} pilihan di luar E menjaga uang, keuntungan kedua barang dan penjualan relatif di setiap pasar penalaan. Tabel menunjukkan pilihan yang tidak dikalahkan sekaligus pada tiga ukuran tersisa. Baris dengan angka sama hanya muncul sekali.

${table(['Pilihan','Barang','Kas','Insentif','Kas dan insentif','Sehat'],front.filter((b,i)=>front.findIndex(z=>z.barang===b.barang && z.insentif===b.insentif && z.setara===b.setara)===i).map(b=>[b.id,b.barang,b.setara,b.insentif,b.kompromi,b.sehat]))}

Untuk N59, pertahankan semua parameter kecuali harga K dan B. Berikut sembilan pasangan yang benar-benar disimulasikan ulang. Rentang yang dimaksud hanya titik uji. Tidak ada interpolasi.

${table(['Pilihan','K','B','Laba K+B','Relatif A','Uang','Barang','Kas','Insentif','Bersama'],neighbor.map(b=>[b.id,b.x.hargaK,b.x.hargaB,b.laba,b.jual,b.uang,b.barang,b.setara,b.insentif,b.lolos]))}

Uji batas di [batas.mjs](batas.mjs) memisahkan pengaruh harga dari perubahan perilaku. Tahan jumlah transaksi, pembeli, energi, harga masukan dan penghematan yang terealisasi. Untuk tiap barang, harga bulat harus melebihi potongan dan lebih kecil dari perkiraan manfaat terkecil saat membeli. K dan B juga harus lebih murah daripada manfaat nyata rata-rata di setiap pasar. Untuk setiap kombinasi, tambahkan perubahan harga dikali unit terjual dikurangi unit dibeli ke kas profesi, lalu bagi dengan energi. Enumerasi ini bahkan mengizinkan harga yang mungkin ditolak penjual. Jadi hasil terbaiknya merupakan batas atas pada transaksi yang sama. Pergantian pembeli atau resep dapat mengubah batas. Ini tidak membuktikan semua desain ekonomi mustahil.

### Asumsi yang menentukan hasil

${table(['Kandidat','Jarak B','Paket K','B','P','R','Antre hari','Energi/pekan','Jeda gagal','Jeda bahan','Pengali premi','Hari terakhir hati-hati','Margin Builder'],bounds)}

- Gunakan [A](../biaya/beku.json), [H22](../barang-builder/beku.json), [parameter TASK-030](../barang-builder/parameter.json) dan [parameter lokal](parameter.json). Harga dasar dalam satuan uang simulasi. Upah 1, 2, 3, 4, 5 per energi dan potongan 1 untuk tiga kandidat. Lima tingkat memakai lintas, L1, L2, L3, L3 sebagai pembanding. Batas uang 20%, event 5%, jual beli antarorang 10%, minimal laku 60%, niat tercapai 50%, kedua cabang laku dan rentang kas 30% upah rata-rata. Semua tingkat harus melampaui work. OQ-022 tetap memakai proksi.
- K hanya untuk cerita work, peluang 20%. Peluang sukses terbaca 55% atau 80%. Pembeli menaksir harga dari tawaran nyata atau penjualan terakhir. Mereka menolak bila masih menyimpan bonus sendiri. Nilai nyata hanya masuk ketika logam atau kristal dasar dipakai dan ada alternatif yang mampu dibeli. Sisa hadiah bernilai nol. Hanya Blacksmith dan Jewelcraft memakai masukan itu. Pada varian langka, stok pasar terkecil menentukan jenis, dengan penjualan kumulatif sebagai pemecah seri. Ini proksi kelangkaan. Pada varian bebas jual, bahan yang tidak cocok masuk pasar. Pendapatan penjualan dicatat terpisah, tidak menambah produksi pemain ataupun nilai penghematan K. Tidak ada bonus uang selain pada pembanding H22.
- Pembeli memperkirakan nilai B dari riwayat sendiri selama proyeksi lima pekan, dengan stok sisa bernilai nol. Bahan yang dihemat bernilai biaya pesanan yang batal. Energi yang dihemat dinilai setara upah sebagai biaya peluang, bukan penerimaan tunai. Ketiga kandidat memakai tambahan unit. R menambah satu unit pada kesempatan berikut yang belum mendapat bonus, sesudah ${a.layanan} hasil biasa pada D40 atau ${a.jasaRingan[16]} pada L42 dan N59. Tanpa R, B tetap berfungsi penuh. Laba B dan R memakai uang sesudah biaya penjualan unit tambahan. P memakai nilai pribadi 12–32. K, B, R dan P berbagi stok lintas profesi masing-masing. Pembeli menjaga cadangan kas 70. Niat yang gagal tetap dihitung, termasuk kekurangan stok dan energi pada tahap yang sudah dipilih.
- Produsen mengurangi penawaran ketika stok sendiri belum laku. Setelah kegagalan mereka menunggu, kecuali ada tanda permintaan baru. D40 memberi premi sampai ${a.batasPremi} bila rugi relatif terhadap porsi biaya pasar. L42 dan N59 memakai seluruh biaya keluar menurut bagian energi profesi dan meninjau harga tiap hari, premi maksimal ${fixed.x.plafon}. Pengamatan kas profesi, jeda sukarela dan pengetahuan tentang sisa hari uji adalah asumsi kuat. Harga keluaran lain ikut berubah. Membandingkan H22 dan N59 saja tidak mengisolasi pengaruh bahan mentah.
- Perubahan bonus menyentuh GAME-224/232–235 dan inventaris sumber OS-GDD-003. Bahan dasar tidak menggantikan masukan lanjutan GAME-208/461. Tinjau GAME-207/330–333 untuk resep, GAME-003/061/641–642 untuk pajangan, GAME-522/524/529/547–550 untuk penawaran dan uang muka. Perubahan jatah energi memengaruhi GAME-362–364/377–378. GAME-062 dan GAME-231 tetap diuji. Belum ada perubahan GDD atau persetujuan angka.

${all.map(details).join('\n')}
## Reproduksi

Jalankan dari root worktree dengan Node.js v24.18.0. Pemeriksaan biasa memeriksa arsip, jadwal, pembekuan, perhitungan ulang, laporan PO dan tabel bukti.

\`\`\`text
node drafts/simulasi-ekonomi/bahan-mentah/periksa.mjs
\`\`\`

Tambahkan \`--ulang\` untuk menjalankan setiap kelompok terpisah dan membandingkan hasil dengan arsip tanpa menimpanya. Untuk satu kelompok gunakan \`node drafts/simulasi-ekonomi/bahan-mentah/simulasi.mjs pasok --cocok\`. Ganti pasok dengan nama berkas tanpa akhiran .json.gz. Maksimal enam pekerja, disesuaikan dengan CPU dan memori bebas. Setiap kasus memeriksa neraca harian dan nonnegativitas, lalu mengulang simulasi dan membandingkan keluaran lengkap sebelum meringkas arsip.

${table(['Arsip','Kasus'],Object.entries(counts).map(([k,v])=>['['+k+']('+k+'.json.gz)',v]))}
`
}
