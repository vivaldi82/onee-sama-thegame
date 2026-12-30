import assert from 'node:assert/strict'
import {a,p,mean,pass,sum,main,ratio,rate,sales,profit,match,warning,limit,lead,workGap,extra,rule,gain} from './rencana.mjs'
import {diagnosis,measures} from './batas.mjs'

const f=(v,d=1)=>v.toFixed(d).replace('.',',')
const pct=v=>f(100*v)+'%'
const avg=(r,fn)=>f(mean(r,fn))
const low=(r,fn)=>Math.min(...r.map(fn))
const high=(r,fn)=>Math.max(...r.map(fn))
const table=(header,rows)=>[header,header.map(()=>'---'),...rows].map(r=>'| '+r.join(' | ')+' |').join('\n')
const jobs=Object.keys(p.profesi)
const small=t=>t.scenario==='campuran' && t.size==='kecil'
const select=(raw,id,label='utama',where=main)=>raw.filter(b=>b.id===id && b.label===label).flatMap(b=>b.runs.filter(where))
const checks=r=>Object.keys(r[0].checks).map(k=>pass(r,t=>t.checks[k]))
const action=(t,j)=>sum(['work','produksi','jasa','akhir','pribadi'],k=>t.aksi[j][k])/t.team[j].akun
const person=(t,j,k)=>t.team[j][k]/t.team[j].akun
const volume=(t,j)=>person(t,j,'laku')
const cash=(t,j)=>person(t,j,'kas')/t.weeks.length
const sustained=(t,c)=>jobs.every(j=>cash(t,j)>=cash(c,j))
const unit=(r,k)=>{
  const n=sum(r,t=>t.baru.stats[k].beli)
  return n?f(sum(r,t=>t.baru.stats[k].nyata-t.baru.stats[k].bayar)/n,2):'nihil'
}
const worstWindow=t=>high(t.weeks.slice(4).map((n,i)=>n/t.weeks[i]-1),Math.abs)
const late=t=>{
  const [,,,,sold,made]=t.baru.pekan.at(-1-p.pekan)
  return ratio(t.team.Builder.laku-sold,t.team.Builder.produksi-made)
}
const recent=t=>ratio(t.detail.lakuBaru,t.team.Builder.produksi-t.baru.pekan.at(-1-p.pekan)[5])

function bound(t,c) {
  const E=j=>t.team[j].energi
  assert.ok(jobs.every(j=>E(j)>0 && c.team[j].akun===t.team[j].akun))
  const ceiling=high(jobs,j=>c.team[j].kas/E(j))
  const floor=sum(jobs,j=>Math.max(c.team[j].kas,Math.ceil((ceiling-limit(t))*E(j)-1e-8)))
  const total=sum(jobs,j=>t.team[j].kas)
  const impossible=floor>total
  if (impossible) assert.ok(!t.checks.setara || !sustained(t,c))
  return impossible
}

function noise(rows) {
  return ['sedang','besar'].map(size=>{
    let total=0,within=0
    const gaps=[]
    const markets=[]
    for (const row of rows) {
      const r=row.runs.filter(t=>main(t) && t.size===size)
      assert.equal(r.length,p.benihBaru.length)
      markets.push(...r)
      const offset=(t,j)=>t.team[j].perEnergi-mean(jobs,k=>t.team[k].perEnergi)
      const fixed=jobs.map(j=>mean(r,t=>offset(t,j)))
      for (const [i,j] of jobs.entries()) {
        total+=sum(r,t=>offset(t,j)**2)
        within+=sum(r,t=>(offset(t,j)-fixed[i])**2)
      }
      gaps.push(f(Math.max(...fixed)-Math.min(...fixed),2))
    }
    return [markets[0].people,avg(markets,t=>t.spread),pct(within/total),f(Math.sqrt(within/(markets.length*jobs.length)),2),...gaps,
      pass(markets,t=>t.checks.setara)+'/'+markets.length]
  })
}
function assess(round) {
  const {raw,frozen:[{id,x}]}=round
  const r=select(raw,id),c=select(raw,'A'),n=select(raw,'N59','pembanding')
  const rows=raw.filter(b=>b.label==='utama' && b.id===id)
  const long=select(round.asal,id,'maksimal')
  const natural=select(round.asal,id,'alami')
  for (const [i,t] of r.entries()) for (const b of [c,n,long,natural]) {
    assert.equal(b[i].seed,t.seed)
    assert.equal(b[i].size,t.size)
  }
  const all=(t,i)=>t.sehat && profit(t) && match(t,c[i]) && !warning(t)
  const joint=pass(r,all)
  const paired=pass(r,(t,i)=>sustained(t,c[i]))
  const strict=pass(r,(t,i)=>all(t,i) && sustained(t,c[i]) && sales(long[i])>=rule.lakuMin)
  const impossible=pass(r,(t,i)=>bound(t,c[i]))
  const group=diagnosis(raw,id)
  return {...round,r,c,n,rows,id,x,long,natural,joint,paired,strict,impossible,group}
}

function scenarioReport(o) {
  const {id,raw,peka,urai}=o
  const summary=[]
  for (const [label,source,kind,when] of [
    ['Utama',raw,'utama',main],['10 pemain',raw,'utama',small],
    ['Baru',raw,'utama',t=>t.scenario==='baru' && t.size!=='kecil'],
    ['Hanya work',raw,'utama',t=>t.scenario==='work' && t.size!=='kecil'],
    ['Tanpa Builder',raw,'utama',t=>t.size==='kosong'],
    ['Timpang',raw,'utama',t=>t.size==='timpang'],
    ['Event',raw,'event',main],['Tanpa latihan dan pameran',raw,'tanpa',main],
    ['Tanpa proyek pribadi',peka,'tanpaProyek',main],['Tanpa belanja galeri',peka,'tanpaBeli',main],
    ['Tanpa premi kas',peka,'tanpaPremi',main],['Urutan etalase bergilir',peka,'tanpaUrut',main]
  ]) {
    for (const b of source.filter(b=>b.id===id && b.label===kind)) {
      const r=b.runs.filter(when)
      summary.push([label,pct(b.x.minat),r.length,r[0].team.Builder.akun && sum(r,sales)>0?pct(mean(r,sales)):'nihil',
        ...checks(r),pass(r,t=>t.sehat),pass(r,profit),f(mean(r,t=>t.spread),2)])
    }
  }
  const ideas=urai.map(b=>{
    const r=b.runs.filter(main)
    return [b.label==='ide'?b.id:'Dekorasi '+pct(b.x.dekorasi),pct(b.x.minat),pct(mean(r,sales)),avg(r,t=>volume(t,'Miner')),
      avg(r,t=>volume(t,'Builder')),unit(r,'K'),unit(r,'B'),pass(r,t=>t.sehat)]
  })
  return table(['Kondisi','Minat','Uji','Builder','Uang','Event','Pasar','Barang','Kas','Insentif','Sehat','Laba K+B','Jarak'],summary)
    +'\n\n'+table(['Barang','Minat','Builder','Unit Miner','Unit Builder','Neto K','Neto B','Sehat /20'],ideas)
}
function profession(r,j) {
  const part=k=>avg(r,t=>t.aksi[j][k]/t.team[j].akun)
  return [pct(mean(r,t=>rate(t.team[j]))),avg(r,t=>volume(t,j)),f(mean(r,t=>cash(t,j)),2),
    avg(r,t=>action(t,j)),...['produksi','jasa','work','akhir','pribadi'].map(part),
    avg(r,t=>t.aksi[j].energi/t.team[j].akun),f(mean(r,t=>t.team[j].perEnergi),2)]
}
function evidenceRound(o) {
  const {x,id,raw,rows,r,long,natural,group,impossible}=o
  const products=[],data=[],compare=[]
  for (const row of rows) {
    const m=row.x.minat
    const rs=row.runs.filter(main)
    const before=select(raw.filter(b=>b.x.minat===m),'A')
    for (const [label,sample] of [['A',before],['N59',select(raw.filter(b=>b.x.minat===m),'N59','pembanding')],[id,rs]]) {
      for (const j of jobs) data.push([pct(m),label,j,...profession(sample,j)])
    }
    for(const j of jobs) {
      const z=t=>t.team[j]
      const diff=rs.map((t,i)=>rate(z(t))-rate(z(before[i])))
      compare.push([pct(m),j,pct(low(rs,t=>rate(z(t)))),f(Math.min(...diff)*100,2),pct(mean(rs,t=>ratio(z(t).tercapai,z(t).niat))),
        pass(rs,(t,i)=>cash(t,j)>=cash(before[i],j)),...['K','B','P','R'].map(k=>sum(rs,t=>z(t).baru[k]))])
    }
    for (const k of ['K','B','P','R']) {
      const total=key=>sum(rs,t=>t.baru.stats[k][key])
      const made=total('dibuat'),sold=total('beli')
      const net=sold*(x['harga'+k]-x.biaya)-total('biaya')
      products.push([pct(m),k,x['harga'+k],made,sold,unit(rs,k),total('pulih')+'/'+total('pembeli'),
        pass(rs,t=>gain(t.baru.stats[k])>0),total('energi')?f(net/total('energi'),2):'nihil'])
    }
  }
  const history=[['Alami',natural],['Maksimal sejak awal',long]].map(([label,s])=>[label,pct(low(s,sales)),
    pct(low(s,late)),pct(low(s,recent)),pass(s,t=>recent(t)>=rule.lakuMin),sum(s,t=>t.baru.stats.B.beli),pct(mean(s,t=>t.baru.penuh/t.people)),
    pass(s,t=>worstWindow(t)>rule.driftMaks),pct(high(s,worstWindow))])
  const failure=group.flatMap(z=>z.groups.map(([m,size,tier,n])=>z.job+' '+tier+' '+(size==='sedang'?50:100)+'/'+pct(m)+' ('+n+')'))
  return `### ${id}

Harga dan keputusan dapat dilacak di [parameter beku](beku-${o.number}.json). Dalam ${impossible}/${r.length} pasar, harga saja tidak cukup untuk menyamai kas A sekaligus lulus kesetaraan pada energi produksi dan biaya keluar yang teramati.

${table(['Minat','Versi','Profesi','Laku','Unit','Kas/pekan','Aksi','Produksi','Jasa','Work','Akhir','Sketsa','Energi','Kas/energi'],data)}

${table(['Minat','Profesi','Laku min','Selisih min dari A (poin)','Niat tercapai','Kas ≥ A /20','Beli K','B','P','R'],compare)}

${table(['Minat','Produk','Harga','Dibuat','Terjual','Neto/unit','Pembeli untung','Pasar untung /20','Neto Builder/energi'],products)}

K menghasilkan ${sum(r,t=>sum(Object.values(t.baru.sumber),v=>v))} bahan. Pemain memakai ${sum(r,t=>t.baru.dipakai)}. Dari jumlah itu ${sum(r,t=>t.baru.tersedia)} menggantikan pembelian senilai ${sum(r,t=>t.baru.stats.K.nyata)}. Biaya K ${sum(r,t=>t.baru.stats.K.bayar)}. Manfaat bersih K setara ${pct(ratio(sum(r,t=>t.baru.stats.K.nyata-t.baru.stats.K.bayar),sum(r,t=>t.baru.stats.K.upah)))} upah pada aksi yang memakai K. Terhadap semua upah per pasar, nilai tertinggi ${pct(high(r,workGap))}. Tambahan B dan R paling tinggi ${pct(high(r,extra))}. Builder terlalu unggul di ${pass(r,t=>lead(t)>limit(t))} pasar.

${table(['Profesi','Kosong','Neto ≤ upah','Konsisten','Sesekali','Maks/10','Kurang penjualan','Kurang niat berhasil'],
      group.map(z=>[z.job,z.empty,z.deficit,z.consistent,z.sporadic,z.max,z.need,z.miss]))}

Kegagalan menurut profesi, tingkat, ukuran/minat dan jumlah dari sepuluh benih. ${failure.join(', ')||'Tidak ada'}.

${table(['16 pekan','Builder min','Min jual/buat 12–16','Min laku produksi 12–16','Produksi 12–16 ≥60% /40','B terjual','Akhirnya maksimal','Lewat batas uang /40','Simpangan terbesar'],history)}

${scenarioReport(o)}
`
}

function proof(o) {
  const index=o.c.findIndex(t=>t.seed===219091 && t.size==='sedang')
  const t=o.c[index]
  const income=person(t,'Alchemy','kas')
  const ceiling=p.mingguan*p.pekan
  assert.equal(t.team.Alchemy.akun,10)
  assert.equal(o.rows[0].x.minat,a.minat[0])
  assert.ok(income/ceiling>limit(o.r[index]))
  return `Pada validasi keempat, benih ${t.seed}, 50 pemain dan minat ${pct(a.minat[0])}, Alchemy di A menerima ${t.team.Alchemy.kas} bersih untuk ${t.team.Alchemy.akun} orang. Mempertahankan ${income} per orang dengan paling banyak ${ceiling} energi menuntut sedikitnya ${f(income/ceiling,3)} per energi. Dengan upah 1–5, batas selisih ${f(limit(o.r[index]),2)} membuat empat profesi lain harus menerima sedikitnya ${f(income/ceiling-limit(o.r[index]),3)} per energi. Semua harus positif. Padahal jumlah kas profesi sama dengan negatif biaya pasar, perbaikan mandiri dan rumah. Upah work tidak masuk ukuran kas ini. Konflik berlaku pada pasar tersebut untuk desain dengan batas, sumber, jatah dan upah yang sama. Mengubah minat atau tingkat upah bisa mengubah hasil.`
}
export function morning(data) {
  const all=data.rounds.map((o,i)=>assess({...o,number:a.validasi.length+i+1}))
  const {counts,tables,samples:s,rekam}=data
  const best=[...all].sort((u,v)=>v.strict-u.strict || v.joint-u.joint || v.paired-u.paired)[0]
  const n59=select(rekam,'N59')
  const ca=select(rekam,'A')
  const before=rekam.filter(b=>b.id==='N59')
  const energy=['A',...a.lanjut.energi.map(n=>'N'+n)].map(id=>{
    const r=s[id]
    return [id,avg(r,t=>mean(jobs,j=>action(t,j))),avg(r,t=>volume(t,'Miner')),avg(r,t=>volume(t,'Builder')),
      pct(mean(r,t=>t.drift)),...checks(r),measures(r,s.A).at(-1)]
  })
  const training=Object.entries(tables).filter(([k])=>k!=='energi')
  const rounds=training.map(([k,list])=>{
    const b=list[0],r=s[b.id]
    return [k,list.length,b.id,avg(r,t=>volume(t,'Miner')),b.laba,b.jual,b.uang,b.barang,b.setara,b.insentif,b.sehat,b.lolos,pass(r,(t,i)=>sustained(t,s.A[i]))]
  })
  const byRound=all.flatMap(o=>o.rows.flatMap(row=>['sedang','besar'].map(size=>{
    const r=row.runs.filter(t=>main(t)&&t.size===size)
    const c=select(o.raw.filter(b=>b.x.minat===row.x.minat),'A','utama',t=>main(t)&&t.size===size)
    return [o.id,pct(row.x.minat),r[0].people,pct(low(r,sales)),...checks(r),pass(r,t=>t.sehat),
      measures(r,c).at(-1),pass(r,(t,i)=>sustained(t,c[i])),avg(r,t=>t.detail.ilustrasi/t.people)]
  })))
  const grid=tables.harga.map(b=>[b.id,...['K','B','P','R'].map(k=>b.x['harga'+k]),b.laba,b.jual,b.uang,b.barang,b.setara,b.insentif,b.lolos])
  const evidence=`## Bukti sesi kedua

${sum(Object.values(counts),n=>n).toLocaleString('id-ID')} kasus dua kali. Penalaan mencakup ${sum(training,([,list])=>list.length)} kombinasi termasuk pengulangan titik acuan, di luar uji jatah. Tiap hasil penalaan memakai 20 pasar utama. Empat tingkat pertama mengubah jatah N59 saja. Semua pengujian C sampai Hrg memakai ${p.mingguan} energi. Hasil validasi memakai sepuluh benih baru per putaran. Pemilihan saat penalaan mengikuti urutan kelulusan bersama lima butir jangka pendek, sehat, jumlah syarat, tanpa masalah pada laba, penjualan dan risiko, lalu penalti. Pemeriksaan tambahan membandingkan kas dengan A pada ukuran, minat dan benih yang sama. Uji 10 pemain tidak menentukan kelulusan.

${table(['Uji','Aksi/orang','Unit Miner','Unit Builder','Perubahan uang','Uang','Event','Pasar','Barang','Kas','Insentif','Bersama'],energy)}

${table(['Kelompok','Pilihan','Teratas','Unit Miner','Laba','Relatif A','Uang','Barang','Kas','Insentif','Sehat','Bersama','Kas ≥ A'],rounds)}

${table(['Versi','Minat','Pemain','Builder min','Uang','Event','Pasar','Barang','Kas','Insentif','Sehat','Bersama','Kas ≥ A','Pajangan/orang'],byRound)}

${table(['Validasi','Versi','Laku','Laba','Sehat','Relatif A','Risiko aman','Bersama','Kas ≥ A','Semua + kas dan maksimal','Mustahil dengan arus tetap'],
    all.map(o=>[o.number,o.id,...measures(o.r,o.c),o.paired,o.strict,o.impossible]))}

Kolom bersama memakai penjualan minimal Builder, rata-rata laba positif K dan B, enam syarat, penjualan semua profesi terhadap A serta tiga batas risiko. Kolom semua menambahkan kas per orang setiap profesi dan penjualan Builder minimal 60% saat bengkel sudah maksimal selama 16 pekan. Dalam perbandingan ini, ${best.id} menempati urutan pertama berdasarkan kolom semua, lalu bersama, lalu kas terjaga. Benih berbeda antarputaran sehingga selisih keberhasilan kedua kandidat tidak mengisolasi pengaruh parameter.

### Mengapa kas sulit setara

${proof(all[0])}

Batas kedua menahan energi produksi dan jumlah seluruh biaya keluar. Tulis Aⱼ untuk kas kontrol tiap profesi dan Eⱼ untuk energi produksinya pada kandidat. Jumlah pemain per profesi sama dengan kontrol. Bila semua kas minimal sama dengan A, pendapatan tertinggi per energi setidaknya r = maks(Aⱼ/Eⱼ). Kas tiap profesi setidaknya nilai terbesar antara Aⱼ dan pembulatan ke atas dari Eⱼ × (r − batas). Jika jumlah batas bawah itu melebihi kas yang tersedia, mengubah harga saja tidak cukup. Batas ini bahkan mengizinkan pembagian hasil tanpa mempertimbangkan kesediaan pembeli.

${table(['Versi','Pemain','Jarak rata-rata','Variasi benih','Simpangan benih','Jarak rerata 65%','Jarak rerata 25%','Kas setara'],[['N59',before],...all.map(o=>[o.id,o.rows])].flatMap(([name,rows])=>noise(rows).map(z=>[name,...z])))}

Pada setiap pasar kurangi kas per energi setiap profesi dengan rata-rata lima profesi di pasar itu. Untuk tiap ukuran, minat dan profesi, ambil rata-rata selisih pada sepuluh benih. Variasi benih adalah jumlah kuadrat simpangan dari rata-rata tersebut dibagi jumlah kuadrat selisih semula. Simpangan benih memakai akar rata-rata kuadrat dalam satuan kas per energi. Sisanya pada kolom persentase berasal dari beda rata-rata yang menetap pada sampel. Angka ini tidak mengukur persentase kegagalan akibat ukuran pasar saja. Perubahan benih juga mengubah siapa yang berminat, kehadiran, pesanan dan urutan transaksi. Pasar 50 memulai dua pemain per tingkat dan profesi, pasar 100 empat. Kas menggabungkan 10 atau 20 pemain per profesi. Insentif tetap diuji per tingkat.

${table(['Versi','Pemain',...jobs], [['N59',n59],...all.map(o=>[o.id,o.r])].flatMap(([label,r])=>['sedang','besar'].map(size=>{
    const markets=r.filter(t=>t.size===size)
    return [label,markets[0].people,...jobs.map(j=>f(mean(markets,t=>t.team[j].perEnergi),2))]
  })))}

Tabel di atas menunjukkan kas per energi. Di N59 ukuran 50, Builder lebih sering menerima pembayaran barang baru sedangkan Blacksmith membayar perlengkapan. Pembelian galeri mengalihkan belanja ke profesi tertinggal. Tabel sensitivitas per kandidat memperlihatkan dampak mengganti urutan itu dengan rotasi dan menghapus pembelian galeri.

${table(['Putaran 3','Profesi','Laku','Unit','Kas/pekan','Aksi','Produksi','Jasa','Work','Akhir','Sketsa','Energi','Kas/energi'],
    [['A',ca],['N59',n59]].flatMap(([name,r])=>jobs.map(j=>[name,j,...profession(r,j)])))}

### Asumsi tambahan

- Semua angka dan perilaku baru adalah usulan di [parameter.json](parameter.json) bagian lanjut. Setiap aksi berhasil dihitung sekali, termasuk Mahakarya berenergi nol. Unit terjual, energi dan aksi dihitung per orang selama lima pekan. Kas per pekan memakai pembagi lima pekan dan jumlah akun profesi. Rata-rata memberi bobot sama per pasar. Angka negatif berarti belanja melebihi hasil perdagangan dan jasa.
- Setelah kesempatan produksi gagal atau produsen menunggu penjualan, pemain dapat memakai satu energi untuk sketsa pribadi bernilai satu poin profil. Model mengandaikan semua pemain memakai kesempatan itu. Hanya peminat kegiatan yang mempertimbangkan pajangan. Minat tetap per orang. Satu sketsa memberi satu tempat. Pada Y15 dan Hrg1, tempat boleh diisi nanti. Pajangan tetap di inventaris, tanpa mengurangi umur alat. Tidak ada pembelian oleh sistem.
- Galeri mendahulukan penjual dari profesi lain dengan kas per energi paling rendah. Pada kedua kandidat, pembeli menunggu sampai kas per energi profesinya minimal sama dengan rata-rata tertimbang, menyisakan satu barang pada daftar dan menjaga uang cadangan. Nilai pribadi per poin 22 dikali faktor individu 0,5–1,5. Pajangan memberi satu sampai lima poin sesuai tahap. Pemain membeli hanya bila nilai tambahan melebihi harga. Tidak ada uang dari poin. Urutan bergilir mengganti prioritas kas penjual saja. Tanpa latihan dan pameran, minat galeri masih sama. Tanpa proyek pribadi, semua sketsa dan pajangan hilang.
- Y15 memakai premi menurut kekurangan kas profesi sendiri. Hrg1 memakai upah penjual sebagai dasar dan mengubah premi menurut jarak kas per energi antara profesi pelanggan cabang dan pemasoknya. Keduanya meninjau penawaran tiap langkah. Anggapan bahwa pemain melihat data profesi dan menuruti urutan ini perlu diuji. Perubahan harga setelah persetujuan pembeli memerlukan persetujuan baru (GAME-529).
- K, B, P dan R berarti perlengkapan, peningkatan bengkel, perabot dan perawatan. Nilai bersih per unit memakai semua pembelian termasuk yang rugi. Perhitungan laba Builder mengurangi potongan dan biaya seluruh produksi barang itu. Rasio jual/buat pekan 12–16 bisa mencakup stok lama. Kolom selanjutnya hanya menghitung penjualan barang buatan pekan 12–16. Skrip membandingkan seluruh hasil dengan uji panjang sebelum penandaan pekan produksi. Simpangan uang memakai besar perubahan mutlak terburuk dari semua jendela empat pekan. Niat yang sudah dipilih tetap dihitung saat gagal. Penjualan tambahan minimum memakai urutan harga bersih tertinggi seperti sesi pertama.

### Uji harga dengan parameter lain tetap

${table(['Pilihan','K','B','P','R','Laba','Relatif A','Uang','Barang','Kas','Insentif','Bersama'],grid)}

${all.map(evidenceRound).join('\n')}

### Arsip sesi kedua

${table(['Arsip','Kasus dua kali'],Object.entries(counts).map(([k,v])=>['['+k+']('+k+'.json.gz)',v]))}
`
  return {evidence,report:summary(best,all,n59,ca,before,tables)}
}

function summary(o,all,n59,ca,before,tables) {
  const {id,c,r,x,rows,long,raw,paired,strict,joint,group,impossible}=o
  const bp=select(o.urai,'BP','ide')
  const kEffect=j=>mean(r,t=>volume(t,j))-mean(bp,t=>volume(t,j))
  assert.ok(kEffect('Miner')<0 && kEffect('Builder')>0)
  const buyerGap=ratio(sum(r,t=>t.baru.stats.K.nyata-t.baru.stats.K.bayar),sum(r,t=>t.baru.stats.K.upah))
  const example=c.find(t=>t.seed===219091 && t.size==='sedang')
  const highCash=person(example,'Alchemy','kas')
  const totalEnergy=p.mingguan*p.pekan
  const original=measures(n59,ca)
  const compare=all.map(v=>measures(v.r,v.c))
  const names=['Builder menjual ≥60%','Perlengkapan dan bengkel rata-rata untung','Enam syarat ekonomi','Semua profesi ≥60%, turun ≤5 poin dari A','Bonus dan keunggulan Builder dalam batas','Kelima butir bersama']
  const counts=rows.map(b=>b.runs.filter(main))
  const money=k=>x['harga'+k]
  const highRate=pass(counts[0],t=>t.sehat)
  const lowRate=pass(counts[1],t=>t.sehat)
  const s=select(raw,id,'utama',small)
  const no=select(raw,id,'tanpa')
  const priceOptions=tables.harga.filter(b=>b.dua===b.total)
  const repeated=sum(group,z=>z.consistent)
  const volatile=sum(group,z=>z.sporadic)
  const v=jobs.map(j=>[j,...[volume,cash,action].map(fn=>[c,r].map(z=>avg(z,t=>fn(t,j))).join(' → ')),avg(r,t=>t.aksi[j].pribadi/t.team[j].akun)])
  const without=select(o.peka,id,'tanpaBeli')
  const noise50=noise(before)[0][2]
  const new50=noise(rows)[0][2]
  assert.equal(id,'Y15')
  assert.equal(repeated,0)
  assert.ok(jobs.every(j=>mean(r,t=>cash(t,j))>=mean(c,t=>cash(t,j))))
  assert.ok(all.every(v=>v.long.every(t=>sales(t)>=rule.lakuMin)))
  assert.ok(r.every(t=>t.baru.stats.K.beli===t.team.Blacksmith.baru.K+t.team.Jewelcraft.baru.K))
  return `# Bonus bahan mentah dan bengkel menguntungkan, volume Miner turun

**Saran saya, pertahankan GDD 1.0.** Dengan 24 energi per pekan, ${id} memenuhi lima butir di ${joint}/40 pasar. Hanya **${strict}/40** juga menjaga kas tiap profesi terhadap A. Penjualan Builder menjadi dua kali lipat, tetapi Miner kehilangan ${pct(1-mean(r,t=>volume(t,'Miner'))/mean(c,t=>volume(t,'Miner')))} volume. Semua angka masih usulan simulasi.

## Hasil lima validasi

Tiga putaran awal menghasilkan 0/120 pasar sehat. N59 mengurangi energi menjadi 10 dan penjualan per Miner dari ${avg(ca,t=>volume(t,'Miner'))} menjadi ${avg(n59,t=>volume(t,'Miner'))} unit. Y15 dan Hrg1 memakai jatah A. Tiap putaran memakai sepuluh benih baru, 50 dan 100 pemain, minat 65% dan 25%, selama lima pekan. Kontrol A mengikuti benih masing-masing.

${table(['Pasar yang lolos dari 40','N59',...all.map(v=>v.id)],names.map((label,i)=>[label,original[i],...compare.map(z=>z[i])]))}

${id} lolos enam syarat di ${highRate}/20 pasar pada minat 65% dan ${lowRate}/20 pada 25%. Dengan bengkel maksimal sejak awal, Builder menjual minimal ${pct(low(long,sales))} selama 16 pekan. Dari barang yang dibuat pada lima pekan terakhir, minimal ${pct(low(long,recent))} terjual. Di ${pass(long,t=>worstWindow(t)>rule.driftMaks)} pasar, perubahan uang melampaui 20% dalam setidaknya satu rentang empat pekan.

## Manfaat per pembelian ${id}

${table(['Barang','Harga','Neto 65%','Neto 25%','Pembeli untung'],Object.entries({K:'Perlengkapan',B:'Bengkel',R:'Perawatan',P:'Perabot'}).map(([k,label])=>[label,money(k),...counts.map(z=>unit(z,k)),sum(r,t=>t.baru.stats[k].pulih)+'/'+sum(r,t=>t.baru.stats[k].pembeli)]))}

Hanya Blacksmith dan Jewelcraft membeli perlengkapan. Saat berhasil, mereka menerima ${x.jumlah} logam atau kristal dasar yang tidak bisa dijual. Dari ${sum(r,t=>t.baru.stats.K.menang*x.jumlah)} unit, ${sum(r,t=>t.baru.tersedia)} menggantikan pembelian yang tersedia dan terjangkau. Bengkel memberi satu unit per ${x.interval} hasil biasa. Perawatan opsional menambah satu lagi setelah ${a.jasaRingan[x.interval]} hasil. Laba bengkel mengandaikan unit tambahan yang laku tidak menggusur penjualan biasa. Nilai perabot hanya kepuasan pribadi. Manfaat bersih perlengkapan mencapai ${pct(buyerGap)} upah khusus aksi pemakai, tetapi paling tinggi ${pct(high(r,workGap))} dari seluruh upah per pasar.

---

## Dampak per pemain, A → ${id}

Unit dan aksi mencakup lima pekan. Kas per pekan mencakup perdagangan, jasa dan biaya tanpa upah. Angka negatif berarti belanja melebihi penerimaan. Kolom sketsa sudah termasuk dalam aksi.

${table(['Profesi','Unit terjual','Kas/pekan','Aksi','Sketsa'],v)}

Dibanding versi Y15 tanpa perlengkapan, tiap Miner menjual ${f(-kEffect('Miner'),2)} unit lebih sedikit dan tiap Builder menjual ${f(kEffect('Builder'),2)} unit lebih banyak. Perubahan aturan lain juga menekan volume Miner.

Kas rata-rata membaik di semua profesi. Dalam perbandingan pasar per pasar, hanya ${paired}/40 yang menjaga kas kelimanya. Di ${impossible}/40, harga saja tidak cukup untuk menjaga kas dan kesetaraan jika energi produksi dan biaya keluar tetap.

Pada 50 pemain, minat 65%, benih ${example.seed}, Alchemy A menerima ${highCash} per pemain. Bahkan dengan ${totalEnergy} energi, itu ${f(highCash/totalEnergy,3)} per energi. Agar selisih maksimal ${f(limit(r[0]),2)}, semua profesi harus untung. Perdagangan antarpemain hanya memindahkan uang dan memotong biaya. Batas ini berlaku pada upah dan sumber kas yang diuji.

Kesetaraan kas lolos ${pass(n59,t=>t.checks.setara)}/40 di N59 dan ${pass(r,t=>t.checks.setara)}/40 di ${id}. Pada 50 pemain di N59, kas per energi Builder rata-rata ${f(mean(n59.filter(t=>t.size==='sedang'),t=>t.team.Builder.perEnergi),2)} dan Blacksmith ${f(mean(n59.filter(t=>t.size==='sedang'),t=>t.team.Blacksmith.perEnergi),2)}. Perbedaan antarbenih menyumbang ${noise50} variasi kas N59 dan ${new50} pada ${id}. Untuk laba produksi terhadap upah, ${volatile} kelompok gagal sesekali. Tak satu pun gagal delapan kali dari sepuluh.

**Asumsi terbesar** ialah semua pemain mau mengisi waktu dengan sketsa. Peminat membeli pajangan bila manfaat pribadi melebihi harga, mendahulukan profesi dengan kas terendah. Tanpa belanja itu hanya ${pass(without,t=>t.sehat)}/40 pasar sehat. Tanpa latihan dan pameran hasilnya ${pass(no,t=>t.sehat)}/40. Di pasar 10 pemain, Builder rata-rata menjual ${pct(mean(s,sales))} dan ${pass(s,t=>t.sehat)}/20 pasar sehat.

## Pilihan PO

1. Pertahankan aturan saat ini dan uji minat galeri serta volume penjualan yang dianggap wajar. Belum ada rentang harga yang lulus penuh. Pada uji harga, ${priceOptions.length}/${tables.harga.length} kombinasi menjaga laba serta persentase laku di semua pasar. Harga perlengkapan pada kombinasi ini hanya ${[...new Set(priceOptions.map(b=>b.x.hargaK))].sort().join(' atau ')}.
2. Jika penurunan volume dapat diterima untuk uji terbatas, ajukan ${id} lewat CR. Tinjau bonus work (GAME-224/232–235), resep dan bengkel (GAME-207/330–333), galeri dan perabot (GAME-003/061/641–642), energi (GAME-362–364/378), serta penawaran dan pesanan (GAME-522/524/529/547–550).

[Bukti, asumsi, skenario buruk dan perintah pemeriksaan](LOG-PUTARAN.md#bukti-sesi-kedua)
`
}
