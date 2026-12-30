import {a,groups,rule,p,sum,mean,main,ratio,sales,lead,limit,pass,workGap,extra} from './rencana.mjs'
import frozen from './beku.json' with {type:'json'}
import {g} from '../lanjutan/model.mjs'
const [{id,x}]=frozen
const [high,low]=a.minat
const num=(n,k=0)=>n.toLocaleString('id-ID',{minimumFractionDigits:k,maximumFractionDigits:k})
const pct=(v,k=1)=>num(100*v,k)+'%'
const sn=(v,k=2)=>(v>0?'+':'')+num(v,k)
const min=(r,f)=>Math.min(...r.map(f))
const max=(r,f)=>Math.max(...r.map(f))
const size=s=>t=>t.scenario==='campuran'&&t.size===s
const both=fn=>a.minat.map(fn).join(' / ')
const choose=(set,label,code,m,keep=main)=>set.filter(b=>b.label===label && b.id===code && (!m||b.x.minat===m)).flatMap(b=>b.runs.filter(keep))
const total=(r,k,field)=>sum(r,t=>t.baru.stats[k][field])
const gain=(r,k)=>total(r,k,'nyata')-total(r,k,'bayar')
const buyer=(r,k)=>ratio(gain(r,k),total(r,k,'beli'))
const seller=(r,k)=>ratio(total(r,k,'beli')*(x['harga'+k]-x.biaya)-total(r,k,'biaya'),total(r,k,'energi'))
const tooHigh=t=>lead(t)>limit(t)
const adequate=t=>sales(t)>=rule.lakuMin
const good=t=>t.sehat
const missing=(t,job)=>Math.max(0,Math.ceil(t.team[job].niat*rule.terpenuhiMin)-t.team[job].tercapai)
const late=t=>t.baru.pekan.at(-1)[1]-t.baru.pekan.at(-1-p.pekan)[1]
const early=t=>t.baru.pekan[p.pekan-1][1]
const rolling=t=>t.weeks.slice(p.pekan-1).map((v,i)=>v/t.weeks[i]-1)
const decorated=(out,d,m)=>d===x.dekorasi?choose(out.validasi,'utama',id,m):out.urai.find(b=>b.label==='dekorasi'&&b.id===id&&b.x.dekorasi===d&&b.x.minat===m).runs.filter(main)
const jobNames=Object.keys(p.profesi)
const examples=[
  'Lampu dan tali, rak bijih, miniatur tambang',
  'Pelindung api, meja tempa, patung besi',
  'Penjepit, meja potong, pajangan kristal',
  'Masker, rak botol, vas kaca',
  'Sabuk pengaman, meja rakit, kursi ukir'
]
export function report(out) {
  const base=(m,keep=main)=>choose(out.validasi,'utama','A',m,keep)
  const best=(m,keep=main)=>choose(out.validasi,'utama',id,m,keep)
  const all=best()
  const runs=frozen.flatMap(c=>choose(out.validasi,'utama',c.id))
  const off=choose(out.validasi,'tanpa',id,high)
  const long=choose(out.panjang,'alami','KBP',high)
  const lowRows=best(low)
  const salesJob=(ts,j)=>pct(mean(ts,t=>ratio(t.team[j].laku,t.team[j].produksi)))
  const combo=k=>both(m=>pct(mean(choose(out.urai,'ide',k,m),sales)))
  const exp=a.petunjuk.map(v=>v*x.hadiah)
  const window=choose(out.panjang,'alami','KBP').flatMap(rolling)
  const safe=frozen.filter(c=>choose(out.validasi,'utama',c.id).every(t=>t.checks.uang))
  return `# Penjualan Builder melewati 60%, ekonomi masih timpang

**Tak satu pun dari ${runs.length} uji utama lolos keenam syarat.** Builder menjual sedikitnya ${pct(min(runs,sales))} hasil produksinya pada ketiga rancangan. Di tiap pasar, ada kelompok pemain yang pendapatan produksinya gagal melampaui upah biasa.

**Usulan untuk PO.** Pertahankan umur alat dan struktur ${a.umurMinimum} pemakaian termasuk perbaikan. Uji minat pemain terhadap perlengkapan dan perabot sebelum mengajukan CR. Tunda bonus uang dan penetapan harga bengkel. GDD 1.0 tetap berlaku.

## Apa yang dibeli pemain

${id} unggul pada uji awal. Angka berpasangan menunjukkan minat latihan dan pameran **${both(m=>pct(m,0))}**. Minat dekorasi ${pct(x.dekorasi,0)}. Tiap minat memakai ${a.validasi.length} benih baru selama ${p.pekan} pekan untuk masing-masing pasar 50 dan 100 pemain. Model mengasumsikan pembeli tahu peluang, siap mengambil risiko dan berbagi satu stok perlengkapan lintas profesi.

| Barang | Harga | Manfaat bersih pembeli per unit | Hasil bersih Builder per energi |
| --- | ---: | ---: | ---: |
| K, perlengkapan kerja | ${x.hargaK} | ${both(m=>sn(buyer(best(m),'K')))} | ${both(m=>num(seller(best(m),'K'),2))} |
| B, peningkatan bengkel | ${x.hargaB} | ${both(m=>sn(buyer(best(m),'B')))} | ${both(m=>num(seller(best(m),'B'),2))} |
| P, perabot | ${x.hargaP} | ${both(m=>sn(buyer(best(m),'P')))} dalam nilai kesenangan | ${both(m=>num(seller(best(m),'P'),2))} |

**Perlengkapan** habis saat pemain mengambil risiko dalam cerita work. Petunjuk kuat memberi peluang ${pct(a.petunjuk[1],0)} mendapat ${x.hadiah} satuan uang. Nilai harapan ${num(exp[1],1)} melebihi harga ${x.hargaK}. Pemain menolak petunjuk lemah yang hanya bernilai ${num(exp[0],1)}. Upah tetap utuh. Pada minat tinggi, ${num(total(best(high),'K','pulih'))} dari ${num(total(best(high),'K','pembeli'))} pembeli untung.

**Bengkel** memberi satu unit tambahan tiap ${x.interval} hasil biasa per tingkat, maksimal ${x.maksB} tingkat. Penjualan unit tambahan belum menutup biaya rata-rata dalam lima pekan. Pada minat tinggi, pembelian peningkatan turun dari ${num(sum(long,early))} pada lima pekan pertama menjadi ${num(sum(long,late))} pada lima pekan terakhir dari ${a.pekanPanjang} pekan. Saat semua bengkel maksimal, pembelian berhenti.

**Perabot** menghias profil tanpa menambah kekuatan atau uang. Pada minat latihan tinggi, jika minat dekorasi turun dari ${pct(x.dekorasi,0)} ke ${pct(low,0)}, penjualan turun dari ${num(total(best(high),'P','beli'))} ke ${num(total(decorated(out,low,high),'P','beli'))} unit.

---

## Sumbangan setiap barang

Rata-rata penjualan Builder dengan harga dan kebijakan stok ${id}. Perlengkapan memberi kenaikan terbesar saat diuji sendiri.

| Pilihan | Laku pada kedua minat | Pasangan atau gabungan | Laku pada kedua minat |
| --- | --- | --- | --- |
| Tanpa barang baru | ${combo('A')} | K + B | ${combo('KB')} |
| K | ${combo('K')} | K + P | ${combo('KP')} |
| B | ${combo('B')} | B + P | ${combo('BP')} |
| P | ${combo('P')} | K + B + P | ${combo('KBP')} |

Kontrol A asli mencapai ${both(m=>pct(mean(base(m),sales)))}. Tanpa latihan dan pameran, ${id} menjual ${pct(mean(off,sales))}, tetapi ${pass(off,t=>!t.checks.uang)} dari ${off.length} pasar gagal menjaga jumlah uang. **Pasar 10 pemain** mencapai ${both(m=>pct(mean(best(m,size('kecil')),sales)))} dan lolos ${pass(best(null,size('kecil')),good)}/${best(null,size('kecil')).length}. Hasil ini terpisah dari target.

## Dampak pada tiap profesi

Pada minat tinggi, persentase penjualan empat profesi lain turun. Builder memakai kristal potong dan pengikat untuk membuat ${x.unitK} perlengkapan, satu peningkatan atau satu perabot. Contoh berikut masih usulan.

| Profesi | Contoh K, B dan P | Laku A ke ${id} |
| --- | --- | --- |
${jobNames.map((j,i)=>'| '+j+' | '+examples[i]+' | '+salesJob(base(high),j)+' ke '+salesJob(best(high),j)+' |').join('\n')}

Pada minat rendah, Blacksmith memenuhi ${pct(mean(lowRows,t=>t.team.Blacksmith.tercapai/t.team.Blacksmith.niat))} rencana produksi. Agar tiap pasar mencapai separuh, Blacksmith perlu menuntaskan ${num(sum(lowRows,t=>missing(t,'Blacksmith')))} rencana lagi.

Di tingkat pasar, perlengkapan menambah paling banyak ${pct(max(all,workGap))} dari seluruh upah dan bengkel menambah ${pct(max(all,extra))} produksi. Keduanya di bawah ambang asumsi ${pct(a.batasWajib,0)}. Khusus aksi dengan perlengkapan, laba mencapai ${pct(gain(all,'K')/total(all,'K','upah'))} dari upahnya. Pembelian bisa terasa wajib saat petunjuk kuat. Keunggulan kas Builder melampaui toleransi di ${pass(all,tooHigh)}/${all.length} pasar.

Uang di ${id} tumbuh hingga ${pct(max(all,t=>t.drift))} dalam empat pekan. ${safe.map(c=>c.id).join(' dan ')} menjaga batas ${pct(rule.driftMaks,0)} pada uji utama. Dalam uji panjang ${id}, pertumbuhan empat pekan mencapai ${pct(Math.max(...window))}.

**PO perlu memilih** barang yang layak masuk CR. Hadiah uang bertentangan dengan GAME-234 dan memengaruhi GAME-056/062/232–235. Resep dan bonus menyentuh GAME-231/330–333, pajangan menyentuh GAME-003/061/641–642. [Bukti dan asumsi](LOG-PUTARAN.md).
`
}
const labels=['uang','event','pasar','barang','setara','insentif']
const score=list=>labels.map(k=>pass(list,t=>t.checks[k])).join(' | ')
function bounds(r) {
  return jobNames.map(job=>{
    const failed=g.keahlian.map((tier,i)=>pass(r,t=>(t.team[job].uji[tier]?.neto??0)<=p.upah[t.wage][i]))
    const rows=r.flatMap(t=>g.keahlian.map(tier=>t.rincian[job+'/'+tier]))
    const empty=pass(rows,v=>v.tambahan===null)
    const additional=sum(rows,v=>v.tambahan??0)
    const deficit=sum(r,t=>Math.max(0,Math.ceil(t.team[job].produksi*rule.lakuMin)-t.team[job].laku))
    return '| '+[job,...failed,empty,additional,deficit,sum(r,t=>missing(t,job))].join(' | ')+' |'
  }).join('\n')
}
function example(r) {
  const t=r[0],s=t.team.Blacksmith
  const tier=g.keahlian.find(k=>t.rincian['Blacksmith/'+k].tambahan>0)
  if (!tier) throw Error('Tidak ada contoh kekurangan penjualan')
  const q=s.uji[tier],row=t.rincian['Blacksmith/'+tier]
  const wage=p.upah[t.wage][g.keahlian.indexOf(tier)]
  return `Contoh ${t.people} pemain, benih ${t.seed}. Blacksmith memenuhi ${s.tercapai} dari ${s.niat} niat sehingga kurang ${missing(t,'Blacksmith')} dari ${Math.ceil(s.niat*rule.terpenuhiMin)}. Pada ${tier}, penerimaan ${num(q.terima)} dikurangi biaya ${num(q.biaya,2)} untuk ${q.energi} energi memberi ${num(q.neto,2)} per energi. Untuk melampaui upah ${wage}, penerimaan harus lebih dari ${num(q.biaya+q.energi*wage,2)}. Pada harga terpasang perlu sedikitnya ${row.tambahan} unit tambahan dari ${row.sisa.length} sisa kelompok itu.`
}
export function evidence(out,counts,training) {
  const lines=['## Bukti dari arsip']
  const add=(...ss)=>lines.push(...ss)
  const mainRows=(code=id,m,keep=main)=>choose(out.validasi,'utama',code,m,keep)
  const primary=mainRows()
  const codes=['A',...frozen.map(b=>b.id)]
  const scale=a.minat.map(v=>pct(v,0)).join(' dan ')
  const trials=sum(Object.keys(groups),name=>counts[name])
  const runs=sum(Object.values(counts),n=>n)
  add('',`Total ${num(runs)} kasus di sepuluh arsip, masing-masing dua kali. Uji ide dan penalaan mencakup ${num(trials)} kasus dari ${sum(Object.values(groups),v=>v.length)} konfigurasi termasuk kontrol, dengan ${p.benih.join(', ')}. Dari ${num(training.length)} kasus utama, ${pass(training,t=>t.checks.insentif)} lolos insentif, ${pass(training,t=>t.checks.insentif && t.checks.barang)} juga lolos perputaran, dan ${pass(training,t=>t.ok)} lolos semua. Beberapa konfigurasi berbagi benih. Jumlah kasus bukan jumlah sampel independen.`,
    '',`Satu putaran validasi dengan ${a.validasi.join(', ')}. Arsip validasi memuat ${num(counts.validasi)} kasus, termasuk ${sum(frozen,c=>mainRows(c.id).length)} kasus kandidat utama. Arsip urai menambah ${num(counts.urai)} pembandingan termasuk pengulangan kombinasi penuh dan panjang menambah ${num(counts.panjang)} kasus. Tidak ada penalaan ulang. Persentase laku dan saldo per pemain memakai rata-rata per pasar. Untuk harga, keuntungan dan jumlah unit, gabungkan transaksi. Angka keuangan dalam satuan uang permainan.`,
    '','### Keenam syarat pada benih baru','',
    'Setiap angka syarat menghitung pasar yang lolos. Kolom 60% hanya untuk Builder. Kolom unggul menghitung pelanggaran oleh Builder. Label A berarti kontrol TASK-026. Tanpa berarti latihan dan pameran dimatikan dengan jalur pembelian alat L3 tetap sukarela. Kedua minat saat dimatikan menghasilkan data identik, ditampilkan sekali.','',
    '| Kasus | Minat | n | Laku | Minimum | 60% | Uang | Event | Pasar | Barang | Setara | Insentif | Sehat | Unggul |',
    '| --- | --- | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: |')
  for (const code of codes) for (const m of a.minat) {
    const series=[['50',mainRows(code,m,size('sedang'))],['100',mainRows(code,m,size('besar'))],['10 terpisah',mainRows(code,m,size('kecil'))]]
    if(m===high) series.push(['tanpa',choose(out.validasi,'tanpa',code,m)])
    for (const [name,r] of series) add('| '+[code+' '+name,name==='tanpa'?'mati':pct(m,0),r.length,pct(mean(r,sales)),pct(min(r,sales)),pass(r,adequate),score(r),pass(r,good),pass(r,tooHigh)].join(' | ')+' |')
  }
  add('','### Batas penjualan dan produksi','',
    'Jumlah kelompok gagal per tingkat pada '+id+'. Kolom kosong termasuk dalam kegagalan. Untuk kelompok dengan produksi, kurangi penerimaan setelah potongan dari biaya ditambah energi kali upah. Urutkan stok sisa dari penerimaan tertinggi dan tambah unit sampai selisih menjadi negatif. Kolom ekstra menjumlahkan minimum tiap kelompok. Kolom 60% menghitung kekurangan penjualan per profesi dan pasar. Dua kolom penjualan bisa bertumpang tindih. Niat yang kurang adalah jumlah pembulatan ke atas separuh niat dikurangi keberhasilan jika positif. Menjual stok saja tidak pernah menambah keberhasilan produksi.')
  for(const m of a.minat) {
    const r=mainRows(id,m)
    add('',`Minat ${pct(m,0)}. Sedikitnya ${min(r,t=>t.failed)} dari ${r[0].pairs} kelompok gagal per pasar. Rentang kas rata-rata ${num(mean(r,t=>t.spread),2)} terhadap batas ${num(limit(r[0]),2)}.`,'',
      '| Profesi | '+g.keahlian.join(' | ')+' | Kosong | Ekstra | 60% | Niat kurang |',
      '| --- | --: | --: | --: | --: | --: | --: | --: | --: | --: |',bounds(r))
  }
  add('',example(mainRows(id,low)),'',
    'Perhitungan ini mempertahankan harga, biaya, volume dan niat yang teramati. Pembeli baru bisa mengubah semua besaran itu dan arus kas. Angka ini tidak membuktikan semua rancangan lain mustahil.','',
    '### Manfaat dan biaya tiga barang','',
    'Hasil per jenis untuk '+id+'. Cek menghitung kesempatan, termasuk permintaan berulang. Tolak mencakup nilai setara atau kurang. Kosong termasuk pesanan batal. Pulih berarti total manfaat pemain dari jenis itu melebihi total pengeluarannya. Nilai P hanya kesenangan.','',
    '| Jenis | Minat | Cek | Tolak | Kas kurang | Kosong | Dibuat | Laku | Pembeli | Pulih | Harga | Nilai harapan/unit | Nyata/unit | Neto Builder/energi |',
    '| --- | --- | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: |')
  for (const m of a.minat) for (const k of x.barang) {
    const r=mainRows(id,m)
    add('| '+[k,pct(m,0),...['cek','tolak','kas','kosong','dibuat','beli','pembeli','pulih'].map(key=>num(total(r,k,key))),x['harga'+k],...['nilai','nyata'].map(key=>num(total(r,k,key)/total(r,k,'beli'),2)),num(seller(r,k),2)].join(' | ')+' |')
  }
  add('','### Perbandingan pada pengaturan yang sama','',
    'Baris tanpa ketiga barang tetap memakai harga dan kebijakan stok '+id+'. Selisih dari kontrol asli mencakup perubahan parameter. Kolom K/B/P menghitung pembelian. Uang adalah rata-rata perubahan jumlah uang, kolom gagal menghitung pasar di luar batas.','',
    '| Produk | Minat | Laku Builder | K | B | P | Uang | Gagal uang | Sehat |',
    '| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |')
  for (const m of a.minat) for(const code of ['A',...a.gabungan]) {
    const r=choose(out.urai,'ide',code,m)
    add('| '+[code==='A'?'Tanpa':code,pct(m,0),pct(mean(r,sales)),...['K','B','P'].map(k=>num(total(r,k,'beli'))),pct(mean(r,t=>t.drift)),pass(r,t=>!t.checks.uang),pass(r,good)].join(' | ')+' |')
  }
  add('','Pengaruh minat dekorasi pada '+id+'. Setiap pasangan berurutan menurut minat kegiatan '+scale+'.','',
    '| Minat dekorasi | Perabot laku | Laku Builder | Uang di luar batas |',
    '| --- | --- | --- | --- |')
  for(const d of a.dekorasi) {
    const r=m=>decorated(out,d,m)
    add('| '+[pct(d,0),both(m=>num(total(r(m),'P','beli'))),both(m=>pct(mean(r(m),sales))),both(m=>pass(r(m),t=>!t.checks.uang))].join(' | ')+' |')
  }
  add('','### Dampak per profesi','',
    'Pasangan mengikuti minat kegiatan '+scale+'. Rata-rata saldo per pemain dan kas perdagangan per energi termasuk harga barang baru. Hadiah cerita dan upah tidak masuk kas perdagangan. Tiga kolom pembelian menghitung unit pada '+id+'.','',
    '| Profesi | Laku A | Laku '+id+' | Saldo akhir A | Saldo akhir '+id+' | Kas/energi '+id+' | Beli K | Beli B | Beli P |',
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- |')
  for(const job of jobNames) {
    const avg=(code,f,format)=>both(m=>format(mean(mainRows(code,m),t=>f(t.team[job]))))
    add('| '+[job,...['A',id].map(c=>avg(c,s=>s.laku/s.produksi,pct)),...['A',id].map(c=>avg(c,s=>s.saldo/s.akun,num)),avg(id,s=>s.perEnergi,v=>num(v,2)),...['K','B','P'].map(k=>both(m=>num(sum(mainRows(id,m),t=>t.team[job].baru[k]))))].join(' | ')+' |')
  }
  const teams=primary.flatMap(t=>Object.values(t.team))
  add('',`Keunggulan maksimum per profesi dalam satu pasar mencapai ${pct(max(teams,s=>ratio(s.baru.hadiah-s.baru.K*x.hargaK,s.upah)))} atas seluruh upah profesi itu dan ${pct(max(teams,s=>ratio(s.baru.bonus,s.baru.dasar)))} atas unit biasa selama B terpasang. Pada K, perbandingan terhadap upah seluruh pekerjaan mencakup aksi tanpa cerita. Pemilihan petunjuk kuat memperbesar manfaat relatif terhadap upah aksi yang dipilih. Nilai perorangan bisa berbeda. Selisih terbesar Builder terhadap profesi terendah ${num(max(primary,lead),2)} per energi.`)
  add('','### Uang baru dan skenario buruk','',
    'Hadiah K dicatat sekali sebagai sumber tersendiri dalam flow.cerita. Penjual hanya menerima harga setelah potongan. Hanya potongan pasar yang mengeluarkan uang saat K dibeli. Pasar yang gagal pada '+id+' dibandingkan dengan pasangan tanpa K, dengan B dan P tetap. Perubahan keputusan pemain ikut mengubah uang dan biaya.','',
    '| Minat | Pemain | Benih | Pekan 1 | Pekan 5 | Perubahan | Hadiah K 5 pekan | Tanpa K |',
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |')
  for (const m of a.minat) for (const t of mainRows(id,m).filter(t=>!t.checks.uang)) {
    const control=choose(out.urai,'ide','BP',m).find(r=>r.size===t.size&&r.seed===t.seed)
    add('| '+[pct(m,0),t.people,t.seed,num(t.weeks[0]),num(t.weeks.at(-1)),pct(t.drift,2),num(t.flow.cerita),pct(control.drift,2)].join(' | ')+' |')
  }
  add('','Kasus buruk mencakup 10, 50 dan 100 pemain, kecuali timpang dan tanpa Builder yang masing-masing berisi 50. Kolom sehat menyatakan jumlah dari n untuk kedua minat bersama. Event berhadiah memakai batas per event '+p.ujiLanjutan.batas+'.','',
    '| Skenario | n per rancangan | '+codes.join(' | ')+' | Laku Builder '+id+' | Uang maksimum '+id+' |',
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |')
  for(const [label,scenario,sz] of [
    ...p.skenario.filter(s=>s!=='campuran').map(s=>['utama',s]),['utama','campuran','kosong'],['utama','campuran','timpang'],
    ['event','campuran'],['event','harian']]) {
    const list=code=>choose(out.validasi,label,code,null,t=>t.scenario===scenario && (!sz||sz===t.size))
    const rr=list(id)
    add('| '+[(label==='event'?'event ':'')+(sz??scenario),rr.length,...codes.map(c=>pass(list(c),good)),
      sz==='kosong'||scenario==='work'?'tanpa produksi':pct(mean(rr,sales)),pct(max(rr,t=>t.drift))].join(' | ')+' |')
  }
  add('','### Bengkel selama '+a.pekanPanjang+' pekan','',
    'Alami mulai dari nol. Maksimal memberi stok pembuka terpasang tanpa transaksi kepada semua pemain. Kolom penuh menghitung pemain pada akhir uji. Kolom uang memakai kenaikan tertinggi dari semua jendela empat pekan setelah pekan pembuka. Rasio laku kumulatif tidak mengukur permintaan pekan terakhir. Kasus panjang tidak menentukan kelulusan. Model latihan memproyeksikan sisa waktu sampai akhir simulasi, sehingga lima pekan awal dapat berbeda dari simulasi pendek.','',
    '| Awal | Produk | Minat | B pekan 1–5 | B pekan 6–11 | B pekan 12–16 | Penuh | Laku Builder | Uang maks. |',
    '| --- | --- | --- | ---: | ---: | ---: | --- | ---: | ---: |')
  for(const b of out.panjang) {
    const r=b.runs.filter(main)
    add('| '+[b.label,b.id==='A'?'Tanpa':b.id,pct(b.x.minat,0),num(sum(r,early)),num(sum(r,t=>t.baru.stats.B.beli-early(t)-late(t))),num(sum(r,late)),
      num(sum(r,t=>t.baru.penuh))+'/'+num(sum(r,t=>t.people)),pct(mean(r,sales)),pct(Math.max(...r.flatMap(rolling)))].join(' | ')+' |')
  }
  add('','### Asumsi dan aturan untuk ditinjau','',
    `K. Setiap work tetap membayar upah. Peluang munculnya cerita sebesar ${pct(x.cerita,0)} aksi. Kedua jenis petunjuk sama sering muncul. Tanpa alat, bonus aman ${a.expAman} EXP mengalahkan risiko biasa ${pct(a.tanpaK,0)} kali ${a.expRisiko} EXP. Dengan alat, peluang ${a.petunjuk.map(v=>pct(v,0)).join(' atau ')} untuk ${a.expRisiko} EXP dan ${x.hadiah} uang. Simulasi membandingkan tambahan uang saja dan tidak menaikkan level karena EXP cerita. Barang tersedia seketika hanya jika ada penjual lain saat cerita. Pembeli tahu peluang dan tidak menghindari risiko. K memakai satu stok bersama. Contoh tiap profesi menggambarkan pemakaian. Lima stok terpisah belum diuji. Bonus uang menyimpang dari GAME-234 dan daftar sumber OS-GDD-003. Pembeli menuntut harga di bawah peluang kali hadiah. Dengan petunjuk kuat, harga bulat tertinggi ${Math.ceil(a.petunjuk[1]*x.hadiah)-1}. Satu kegagalan tetap merugikan pembeli sebesar harga K.`,
    '',`B. Bengkel di sini berarti tempat kerja tiap profesi, terpisah dari struktur wajib dan rumah. Satu tingkat menambah satu poin per hasil biasa yang memenuhi syarat. Setiap ${x.interval} poin menambah satu unit produk yang sama. Asal dan tahap sama dengan hasil biasa. Tidak ada tambahan untuk spesialti atau ketiga barang baru. Setiap unit bonus masuk stok dan ditawarkan dengan harga biasa, bisa tidak laku. Penerimaan pembeli B hanya dari bonus yang laku setelah potongan. Pemilik memproyeksikan ${a.pekanProyeksi} pekan ke depan bahkan bila baru mulai, sehingga estimasi bisa terlalu tinggi. Uji panjang memberi waktu lebih banyak untuk menjual. P. Nilai awal seragam ${a.nilaiP.join(' hingga ')}, berkurang ${a.susutP} per barang. Koleksi maksimal ${x.koleksi}. Tidak memengaruhi kekuatan atau tingkat rumah. Peluang berminat diundi sekali per pemain, terpisah dari kegiatan.`,
    '',`Builder. Satu energi dan satu unit bahan dasar dari masing-masing jalur GAME-330/331 per produksi. Di ${id}, K menunggu permintaan yang tidak terlayani, B dan P memakai pesanan dengan uang disisihkan selama ${x.antre} hari termasuk hari pemesanan. Setiap jenis mendapat satu kesempatan per langkah. Resep baru dihitung sebagai lintas profesi pada pembanding Beginner, tanpa bukti ujian, quest atau pemicu pameran tambahan. Harga perlu menutup bahan, biaya pasar dan upah per energi jika semuanya laku. Keuntungan aktual pada tabel mengurangi seluruh biaya bahan dari hasil terjual setelah potongan dan membagi dengan energi resep. Produsen memprioritaskan stok dasar saat bahan hilang. Alat di bawah L3 punya batas ${num(x.perAlat,2)} kali jumlah produsen per cabang dan tahap. Hasil biasa non-dasar memakai tambahan harga masing-masing ${jobNames.map(j=>j+' '+pct(x['tambahan'+j],0)).join(', ')}. Ini memengaruhi kas keempat profesi lain sekalipun barang baru dinonaktifkan.`,
    '','Acuan tambahan adalah GAME-162–164/176–183/207–208/223–225/250/321–343/377–380/459–461/522–525/547–550/652. Toko kosmetik GAME-060 mengeluarkan uang dari ekonomi. Perabot usulan berpindah lewat pasar antarpemain. Periksa dampak pada tujuan upah GAME-062 karena keenam syarat lama membandingkan produksi dengan upah awal saja. Hadiah K positif dapat memperberat persaingan. OQ-022 masih memakai proksi frekuensi. Nilai stok sisa, lama bermain, permintaan berulang, minat, harga, peluang dan waktu tunggu belum terukur pada pemain nyata. Angka tidak menetapkan keseimbangan Phase 7.',
    '','### Reproduksi','',
    'Dari root worktree, Node.js v24.18.0 dan pustaka bawaan. Jalankan satu perintah berikut untuk membaca sepuluh arsip, memeriksa jadwal dan kandidat, menghitung kembali keenam syarat serta mencocokkan seluruh laporan PO dan bagian bukti di log.','',
    '    node drafts/simulasi-ekonomi/barang-builder/periksa.mjs','',
    'Untuk mengulangi simulasi tanpa menimpa hasil, gunakan node drafts/simulasi-ekonomi/barang-builder/simulasi.mjs --ulang. Tanpa opsi, skrip membangun ulang arsip. Untuk satu kelompok, ganti --ulang dengan nama arsip tanpa ekstensi dan --cocok. Skrip memproses kelompok secara berurutan dengan paling banyak enam pekerja lokal, menyisakan kapasitas CPU dan memori. Waktu tiap kelompok bergantung beban mesin.','',
    'Setiap arsip JSON terkompresi memuat label, id, x dan runs. Kunci kasus mencakup minat, dekorasi, skenario, ukuran dan benih. goods menyimpan jumlah dibuat, keluar, tersisa, laku dan stok pembuka. baru.pekan mencatat akumulasi K, B, P, jumlah bengkel penuh, unit Builder laku dan produksi. Saat eksekusi, model memeriksa neraca harian termasuk uang titipan, stok per jenis dan tahap, alat, barang langka, hadiah, nilai nonnegatif dan dua hasil identik. Kontrol A di ide dan validasi juga harus sama dengan mesin TASK-027 di luar kolom baru.')
  return lines.join('\n')+'\n'
}
