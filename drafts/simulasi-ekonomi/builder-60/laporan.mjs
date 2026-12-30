import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {baseParams as p,g,jobs} from '../lanjutan/model.mjs'
import {a,seeds,sum,mean,balanced} from './rencana.mjs'

const rule=p.sehatSebelumUji
const totals=ob=>sum(Object.values(ob),v=>v)
const num=(v,n=1)=>v.toFixed(n).replace('.',',')
const pct=(v,n=1)=>num(100*v,n)+'%'
const table=(header,rows)=>[header,header.map(()=> '---'),...rows].map(r=>'| '+r.join(' | ')+' |').join('\n')
const sales=(t,j='Builder')=>t.team[j].laku/t.team[j].produksi
const sold=(r,j='Builder')=>pct(mean(r,t=>sales(t,j)))
const units=r=>sum(r,t=>t.team.Builder.laku)/sum(r,t=>t.team.Builder.produksi)
const low=(r,f)=>Math.min(...r.map(f))
const high=(r,f)=>Math.max(...r.map(f))
const passed=(r,test=t=>t.sehat)=>sum(r,t=>+test(t))
const n=(r,test)=>passed(r,test)+'/'+r.length
const pair=(a,b)=>a+' → '+b
const cols=['uang','event','pasar','barang','setara','insentif']
const scores=r=>cols.map(k=>passed(r,t=>t.checks[k]))
const allChecks=r=>scores(r).filter(v=>v===r.length).length+'/6'
const labels={kecil:10,sedang:50,besar:100}
const average=(r,j,f)=>num(sum(r,t=>f(t,j))/sum(r,t=>t.team[j].akun),0)
const paid=(r,j)=>average(r,j,(t,k)=>t.purchases[k].total)
const builder=(r,j)=>average(r,j,(t,k)=>t.purchases[k].struktur+t.purchases[k].jasaBuilder)
const village=(r,j)=>average(r,j,(t,k)=>t.proyek.belanja[k].desa??0)
const cash=(r,j)=>average(r,j,(t,k)=>t.team[k].saldo)
const minimum=(r,f)=>low(r,t=>low(jobs,j=>f(t.team[j])))
const intent=s=>s.tercapai/s.niat
const sale=s=>s.laku/s.produksi
const loss=r=>sum(r,t=>t.failed)+'/'+sum(r,t=>t.pairs)
const price=t=>t.proyek.harga
const write=(name,content)=>{
  const path=new URL(name,import.meta.url)
  const expected=content.trimEnd()+'\n'
  if (process.argv.includes('--tulis')) writeFileSync(path,expected)
  assert.equal(readFileSync(path,'utf8').replaceAll('\r\n','\n'),expected,name)
}

export function report({diagnosis,valid,frozen,sensitivity,summary,ceiling}) {
  const [main,other]=a.minat
  const [{id,x}]=frozen
  const cases=(name,interest=main,label='utama')=>valid.find(b=>b.id===name&&b.x.minat===interest&&b.label===label).runs
  const select=(j,m)=>cases(j,m).filter(balanced)
  const original=select('A',main), primary=select(id,main), secondary=select(id,other)
  const small=primary.filter(t=>t.size==='kecil')
  const before=interest=>diagnosis.find(b=>b.x.minat===interest).runs
  const trial=(interest,value)=>value===1?select(id,interest):sensitivity.find(b=>b.x.kesediaan===value&&b.x.minat===interest).runs
  const prices=frozen.map(c=>price(select(c.id,main)[0]))
  const bill=prices[0]*x.kuota
  const bound=rule.selisihMaks*mean(p.upah[x.upah],v=>v)
  const count=sum(primary,t=>t.people*p.pekan)
  const progress=r=>pct(sum(r,t=>t.final.quest)/count)
  const share=r=>pct(sum(r,t=>t.proyek.diterima.desa)/sum(r,t=>t.proyek.lunas))
  const all=a.minat.flatMap(m=>['A',...frozen.map(c=>c.id)].map(name=>({name,m,r:select(name,m)})))
  const comparison=a.minat.flatMap(m=>p.ukuran.map(size=>{
    const old=select('A',m).filter(t=>t.size===size), now=select(id,m).filter(t=>t.size===size)
    return [pct(m,0),labels[size],pair(sold(old),sold(now)),pair(allChecks(old),allChecks(now)),pair(n(old),n(now))]
  }))
  const stressKeys=['baru','legendary','duaTingkat','ganda','work','harian','jarang','timpang','kosong','event biasa','event harian']
  const stress=(name,m,k)=>k.startsWith('event')
    ? cases(name,m,'event').filter(t=>t.scenario===(k==='event biasa'?'campuran':'harian'))
    : cases(name,m).filter(t=>p.ukuran.includes(t.size)?t.scenario===k:t.size===k)
  for (const {name,r} of all) if (name!=='A') {
    assert.ok(r.every(t=>t.sehat))
    assert.ok(minimum(r,sale)>=rule.lakuMin)
  }
  assert.ok(original.every(t=>!t.checks.barang&&!t.checks.setara&&!t.checks.insentif))
  assert.deepEqual(prices,[12,13,14])
  const base=price(primary[0])
  const cost=x.hargaDasar*2
  const chance=a.ujiKesediaan[1]
  const weak=['baru','timpang','kosong','work','jarang']
  for (const m of a.minat) for (const k of weak) assert.equal(passed(stress(id,m,k)),0)
  const text=`# Builder melampaui 60% jika pemain membiayai proyek desa

**${id} lolos keenam syarat di ${n(primary)} pasar seimbang pada minat ${pct(main,0)} dan ${n(secondary)} pada ${pct(other,0)}.** Minat ini berlaku untuk latihan dan pameran. Model mengasumsikan **${pct(x.kesediaan,0)} pemain aktif bersedia memesan paket desa** demi hadiah quest mingguan. Saat peluang kesediaan turun ke ${pct(chance,0)}, hanya ${n(trial(main,chance))} dan ${n(trial(other,chance))} pasar yang masih lolos.

## Hasil sebelum dan sesudah

Pada minat ${pct(main,0)}, Builder menjual rata-rata **${sold(primary)}** per pasar, naik dari ${sold(original)}. Jika seluruh unit digabung, ${sum(primary,t=>t.team.Builder.laku).toLocaleString('id-ID')} dari ${sum(primary,t=>t.team.Builder.produksi).toLocaleString('id-ID')} laku (${pct(units(primary))}). Target rata-rata dan target tiap pasar tercapai. Hasil Builder terendah ${pct(low(primary,t=>sales(t)))}. Pada minat ${pct(other,0)} terendah ${pct(low(secondary,t=>sales(t)))}. Empat profesi lain juga melewati 60% di setiap pasar.

${table(['Minat','Pemain','Laku Builder','Syarat lulus','Pasar sehat'],comparison)}

Panah menunjukkan perubahan dari kontrol A ke ${id}. Tiap ukuran memakai ${seeds(1).length} benih baru selama ${p.pekan} pekan. Satu syarat lulus bila seluruh benih lolos. A selalu lolos untuk uang, anggaran event dan porsi perdagangan. Pada ${id}, perputaran barang, kesetaraan kas dan insentif produksi juga lolos.

## Apa yang dikerjakan Builder

Builder membuat ${x.unitDasar} komponen dasar per energi untuk dua cabang. Begitu ada pesanan, ia membeli satu kristal potong dan satu pengikat seharga ${cost} seluruhnya. Satu energi menghasilkan satu paket sekali pakai. Pembeli membayar ${base}. Setelah potongan ${x.biaya} dan bahan, Builder mendapat ${x.margin}, di atas upah tertinggi ${p.upah[x.upah].at(-1)}. Harga ${prices.join(', ').replace(/, ([^,]+)$/, ' dan $1')} masing-masing lolos. Pilih ${base} karena paling murah bagi pembeli.

Pesanan desa mendahulukan pembeli dari profesi dengan kas perdagangan tertinggi. Setiap pemain yang mengejar hadiah mingguan memesan ${x.kuota} paket dalam kelompok ${x.cicil}, senilai ${bill} per pekan. Hadiah menunggu semua kiriman dan ${p.akhir.targetQuest} pekerjaan non-dasar. Proyek menyerap ${share(primary)} paket akhir pada minat ${pct(main,0)}. Latihan dan pameran tetap sukarela.

---

## Biaya bagi pemain

Rata-rata per pemain selama ${p.pekan} pekan pada minat ${pct(main,0)}, dibulatkan. Belanja mencakup semua pembayaran kepada pemain lain. Kolom Builder dan desa adalah bagian belanja yang bisa bertumpang tindih. Saldo awal ${p.saldoLama}.

${table(['Profesi','Laku '+id,'Belanja A → '+id,'Ke Builder A → '+id,'Desa','Saldo akhir A → '+id],jobs.map(j=>[j,sold(primary,j),pair(paid(original,j),paid(primary,j)),pair(builder(original,j),builder(primary,j)),village(primary,j),pair(cash(original,j),cash(primary,j))]))}

Walau satu resep menguntungkan, kas perdagangan semua profesi turun setelah belanja. Pada minat ${pct(main,0)}, selisih terbesar antarprofesi ${num(high(primary,t=>t.spread),2)} per energi, di bawah batas ${num(bound,2)}. Porsi kesempatan quest mingguan yang selesai turun dari ${progress(original)} ke ${progress(primary)}.

## Keputusan yang perlu dipertimbangkan

**Kelima profesi tetap ada, tetapi peran Builder berubah.** Komponen dan paket sekali pakai menggantikan penyangga, tungku dan jasa perbaikan. Tahap lintas profesi hingga L3 memakai dua komponen dasar buatan pemain lain. Model juga menyederhanakan ujian, rumah, spesialti, boss dan Mahakarya. Dampak utama ada pada GAME-062/163/176–182/208/231/322–335/461/547–550/686/697/933/968. [Log](LOG-PUTARAN.md) merinci aturan, biaya dan angka uji.

Semua pasar berisi pemain baru gagal. Hasilnya sama ketika jumlah pemain per profesi timpang, Builder kosong, atau pemain hanya mengambil upah maupun jarang mengambilnya. **Uji kesediaan membayar ${bill} per pekan dan waktu tunggu sebelum mengubah GDD.** Daya beli jangka panjang belum terbukti. Semua angka masih usulan Phase 2.`
  write('HASIL-BUILDER.md',text)

const sections=[]
  const add=s=>sections.push(s)
  add(`## Metode dan pengulangan

Node.js v24.18.0, pustaka standar, maksimal enam pekerja lokal. Setiap kasus berjalan dua kali dengan pemeriksaan hasil lengkap. Jalankan dari folder ini. Untuk pengulangan penuh gunakan **node simulasi.mjs**. Untuk memeriksa arsip dan mencocokkan kedua laporan gunakan **node periksa.mjs**. Opsi **--tulis** pada pemeriksa menulis ulang laporan dan mempertahankan catatan berurutan. Untuk satu kelompok gunakan **node simulasi.mjs stok**, ganti stok dengan nama arsip tanpa ekstensi. Opsi **--catat** menambahkan hasil selama penalaan.

Tolok ukur tetap dari [TASK-021](../parameter.json). [Model](model.mjs) memakai mesin TASK-027 dan keputusan yang sama di akhir setiap kasus. [Proyek](proyek.mjs) mengganti rancangan ekonomi mulai kelompok D. [Rencana](rencana.mjs) menggabungkan [parameter](parameter.json) dengan A dari [TASK-026](../biaya/beku.json), [asumsi kegiatan](../kegiatan/parameter.json) dan [asumsi dasar](../lanjutan/parameter.json). Parameter warisan yang tidak dibaca mode proyek tidak memengaruhi hasil, termasuk umur alat dan tambahan harga A.

Penalaan memakai ${seeds(0).join(', ')}. Satu validasi memakai ${seeds(1).join(', ')} yang belum digunakan di TASK-021–027. Satu baris arsip .json.gz memuat label, id, x dan runs. Kunci pasar adalah ukuran, skenario dan benih. Jangan jumlahkan ulangan atau memperlakukan variasi pada benih yang sama sebagai bukti independen. Masing-masing ukuran mendapat bobot sama untuk rata-rata penjualan TASK-027. Rasio total unit dan pengeluaran per pemain memberi bobot lebih besar pada pasar besar.

${table(['Arsip','Pilihan','Kasus','Pilihan sehat 30/30','Teratas','Sehat 65%','Sehat 25%','Jual ≥60% semua'],summary.map(([key,...rest])=>['['+key+']('+key+'.json.gz)',...rest]))}

S dan P mengubah batas stok dua profesi alat di bawah L3, harga, umur dan alokasi. P memvariasikan kebijakan penjualan L3 dari S141. D menguji resep komponen dan kiriman setelah target quest. K menguji pemesanan di muka dari D44. T memulai antrean bersama dari K85 agar kedua kegiatan memberi manfaat yang cukup untuk diuji. R dan M memperhalus T47. K85 lulus 12/15 di setiap minat, K78 lulus 13/15 dan 9/15. Pemilihan M mengikuti aturan awal. [Pilihan beku](beku1.json), [validasi](validasi1.json.gz) dan [kepekaan](kesediaan.json.gz).

## Diagnosis dan kelayakan kontrol A

Uang akhir terhadap akhir pekan pertama harus berada dalam ±${pct(rule.driftMaks,0)}. Anggaran yang dipasang, termasuk hadiah tidak terambil, paling banyak ${pct(rule.porsiEventMaks,0)} saldo akhir pekan pertama. Minimal ${pct(rule.porsiPasarMin,0)} transaksi uang harus berupa perdagangan barang antarorang. Untuk barang perlu penjualan kedua cabang di setiap profesi, minimal ${pct(rule.lakuMin,0)} unit laku dan ${pct(rule.terpenuhiMin,0)} niat non-dasar terpenuhi pada tahap yang dituju. Dua syarat lainnya memakai kas dan laba per energi. Penilaian tetap per benih.

${table(['Minat',...cols,'Semua','Gagal vs upah'],a.minat.map(m=>[pct(m,0),...scores(before(m)),n(before(m)),loss(before(m))]))}

**Batas persediaan.** Pada A satu pembeli hanya memegang satu struktur tiap jenis dan tahap. Tanpa penggabungan struktur L3 atau stok pembuka di kontrol ini, jumlah pembelian paling banyak jumlah pencari berbeda ditambah struktur yang rusak total. Untuk spesialti, batasnya jumlah pilihan mingguan. Batasi lagi dengan produksi per barang dan pasar. Ini batas longgar jika kunjungan dan kerusakan tetap. Sebagian pencari sekadar membandingkan pilihan sebelum membeli barang lain. Tidak ada jaminan semua mampu membayar. Batas tidak berlaku setelah aturan berubah.

Dalam tabel, akhir berarti stok tersisa yang dibuat di pekan terakhir. Kas, mahal dan kosong menghitung hambatan yang teramati saat memilih alat atau spesialti. Kas mencakup cadangan uang, mahal berarti manfaat tak menutup harga dan perawatan. Pemain dapat mencoba lagi. Angka itu bukan tambahan pembeli. Urutan pembeli ialah ${jobs.join(', ')}. Angka produksi memakai barang pemain, tanpa menghitung jasa.`)
  for (const m of a.minat) {
    const r=before(m)
    const keys=Object.keys(r[0].diagnosis)
    const rows=keys.map(k=>{
      const v=r.map(t=>t.diagnosis[k])
      const field=s=>sum(v,d=>d[s])
      return [k,field('dibuat'),field('laku'),field('dibuat')-field('laku'),field('akhir'),sum(r,t=>ceiling(t,k)),
        field('kas'),field('mahal'),field('kosong'),jobs.map(j=>sum(v,d=>d.pembeli[j])).join('/')]
    })
    const prod=sum(rows,s=>s[1]),soldCount=sum(rows,s=>s[2])
    const last=sum(rows,s=>s[4]),max=sum(rows,s=>s[5])
    const trace=keys.map(k=>[k,...g.keahlian.map((_,i)=>{
      const total=v=>sum(r,t=>t.diagnosis[k].tingkat[g.keahlian[i]][v])
      return total(0)+'/'+total(1)+'/'+(total(0)-total(1))
    })])
    add(`### Builder, minat ${pct(m,0)}

${table(['Produk','Dibuat','Laku','Sisa','Akhir','Batas','Kas','Mahal','Kosong','Pembeli'],rows)}

Dari ${prod} unit, ${soldCount} laku (${pct(soldCount/prod)}). Batas atas ${max} (${pct(max/prod)}). Jika semua sisa pekan terakhir ikut laku, hasilnya ${pct((soldCount+last)/prod)}. Stok lebih tua masih ${prod-soldCount-last} unit. Pada setiap pasar, kebutuhan tambahan untuk mencapai 60% jika dijumlahkan sebesar ${sum(r,t=>Math.max(0,Math.ceil(rule.lakuMin*t.team.Builder.produksi)-t.team.Builder.laku))} unit. Penyangga dan tungku dasar diproduksi berlebihan bahkan terhadap batas atas. Pada L3 terlihat pula kendala kas dan manfaat.

Tingkat pembuat saat produksi, dengan format dibuat/laku/sisa.

${table(['Produk',...g.keahlian],trace)}`)
  }
  add(`### Permintaan akhir dan selisih laba

Untuk tiap profesi dan tingkat, misalkan E energi produksi tahap pembanding, C biaya bahan dan pemakaian alat, R hasil penjualan sesudah potongan, dan W upah tingkat. Harus berlaku R > C + W × E. Untuk kelompok berisi sampel, kekurangan uang bulat paling kecil adalah maksimum antara nol dan pembulatan ke bawah dari C + W × E − R ditambah satu. Penjualan tambahan minimum memakai stok termahal dahulu, tanpa biaya produksi baru. Hitung per pasar sebelum menjumlahkan, sehingga surplus satu pasar tidak menutup kerugian lainnya.

Akhir menghitung pembelian langsung untuk ujian akhir, boss, Mahakarya, pameran dan latihan dari produksi pembanding. Pesanan yang masuk simpanan dan masukan produksi tidak masuk kolom itu. Perlu berarti akhir yang teramati ditambah penjualan minimum bila seluruh kekurangan ditutup oleh permintaan akhir pada harga tersisa. Kolom uang dan tambahan tidak memasukkan kelompok kosong. Angka M0 menggunakan sepuluh benih validasi, sedangkan A di sini lima benih diagnosis. Untuk M0 semua produk pembanding langsung dipakai. Minimum M0 untuk menjaga laba pada jumlah produksi yang sama adalah pembulatan ke bawah dari (C + W × E) / (harga − potongan) ditambah satu per kelompok berisi sampel.`)
  for (const m of a.minat) {
    const base=before(m)
    const rows=jobs.flatMap(j=>g.keahlian.map((tier,i)=>{
      const k=j+'/'+tier, w=p.upah[x.upah][i]
      const v=base.filter(t=>t.rincian[k])
      const active=v.filter(t=>t.team[j].uji[tier].energi)
      const gap=t=>{
        const s=t.team[j].uji[tier]
        return Math.max(0,Math.floor(s.biaya+s.energi*w-s.terima)+1)
      }
      const extra=sum(active,t=>t.rincian[k].tambahan)
      const end=sum(v,t=>(t.usage[k]?.kegiatan??0)+(t.usage[k]?.akhir??0))
      const fresh=select(id,m).filter(t=>t.rincian[k])
      const need=sum(fresh,t=>{
        const s=t.team[j].uji[tier]
        return Math.floor((s.biaya+s.energi*w)/(price(t)-x.biaya))+1
      })
      return [k,w,v.length-active.length,sum(v,t=>t.rincian[k].laku),end,sum(active,gap),extra,end+extra,
        sum(fresh,t=>t.rincian[k].laku),need,x.margin-w]
    }))
    add(`#### Minat ${pct(m,0)}

${table(['Kelompok','W','Kosong A','Laku A','Akhir A','Uang kurang','Tambahan','Perlu','Laku M0','Min. M0','Laba M0 − W per energi'],rows)}`)
  }

const incomes=[]
  for (const m of a.minat) for (const j of jobs) {
    const r=before(m)
    const gap=t=>{
      const s=t.team[j]
      const values=Object.values(t.team).map(h=>h.perEnergi)
      return [
        Math.max(0,Math.ceil((Math.max(...values)-bound)*s.energi-s.kas)),
        Math.max(0,Math.ceil(s.kas-(Math.min(...values)+bound)*s.energi))
      ]
    }
    const offers=t=>Object.keys(t.rincian).filter(k=>k.startsWith(j+'/')).flatMap(k=>t.rincian[k].sisa).sort((u,v)=>v-u)
    const targets=r.map(t=>{
      let remaining=gap(t)[0],sold=0
      for (const price of offers(t)) if (remaining>0) {
        remaining-=price
        sold++
      }
      return {sold,remaining}
    })
    incomes.push([pct(m,0),j,num(mean(r,t=>t.team[j].perEnergi),2),sum(r,t=>gap(t)[0]),sum(r,t=>gap(t)[1]),
      sum(targets,t=>t.sold),passed(targets,t=>t.remaining>0),num(mean(select(id,m),t=>t.team[j].perEnergi),2)])
  }
  add(`### Kesetaraan dan syarat bersama

Batas kas ${num(bound,2)} per energi sama dengan ${pct(rule.selisihMaks,0)} rata-rata upah ${p.upah[x.upah].join('/')}. Kas memasukkan biaya kegiatan dan jasa serta mengeluarkan upah dari pembilang. Energi hanya untuk produksi dan jasa. Kesetaraan tidak dinilai per tingkat. Kolom tambah mengukur berapa uang yang perlu masuk ke profesi itu agar berjarak paling jauh ${num(bound,2)} dari pemimpin bila pemimpin tetap. Kolom keluar mengukur sisi sebaliknya terhadap profesi terbawah bila yang terbawah tetap. Untuk memperoleh angka bulat kalikan selisih berlebih dengan energi profesi itu dan bulatkan ke atas. Tabel menjumlahkan kebutuhan per pasar. Kolom unit memakai stok pembanding termahal untuk menutup tambah, hingga persediaan habis. Kolom kurang menghitung pasar yang masih kekurangan stok itu.

${table(['Minat','Profesi','Kas/E A','Tambah','Keluar','Unit','Kurang','Kas/E M0'],incomes)}

Setiap pembelian menaikkan kas penjual sebesar harga dikurangi potongan dan menurunkan kas pembeli sebesar harga. Satu pembelian bisa membantu dua sisi dan sekaligus membayar biaya resep. Jangan menjumlahkan kebutuhan kesetaraan dengan kebutuhan insentif. Tabel menguji satu sisi pada satu waktu. Uji keenam syarat bersama memakai transaksi nyata pada model, termasuk uang keluar. Kolom lama demandFloor tentang daya tahan alat di arsip hanya berlaku pada A, S dan P.

**Sampel kosong.** Kelompok yang tercatat dengan energi nol gagal. Pada D, seorang Beginner bisa langsung bekerja di L1 untuk ujian lalu pindah ke Intermediate tanpa pernah memproduksi lintas. Bila ia satu-satunya Beginner, E = 0 selamanya untuk kelompok itu. Penjualan tambahan tidak mengubah penyebut. Mulai K, pemain perlu menyelesaikan satu produksi di tahap keahliannya sebelum ujian. Kelompok lama dan baru tetap dihitung. Pada ${small.length} pasar kecil M0, ${low(small,t=>t.pairs)} sampai ${high(small,t=>t.pairs)} kelompok muncul. Pemain awal hanya Beginner dan Legendary. Tingkat yang belum pernah muncul tidak membentuk kelompok sejak TASK-021. Tidak ada kemustahilan umum pada pasar kecil.

## Rancangan yang lolos, usulan aturan M0–M2

1. Pemain tetap memakai salah satu dari lima profesi dan kedua cabangnya. Satu energi menghasilkan ${x.unitDasar} komponen dasar. Pilih cabang berstok paling sedikit per unit. Hentikan produksi dasar jika stok kedua cabang bersama sudah mencapai ${x.stokAwal*x.unitDasar} per akun sebelum satu aksi. Setiap komponen dijual satuan seharga ${x.hargaDasar}. Setiap penjualan memotong ${x.biaya} dari penjual. Untuk produk dasar tidak ada jaminan laku.
2. Pemain memilih tahap dengan peluang yang sama seperti A. Papan meminta satu paket pada tahap yang dapat dikerjakan, tanpa premi tingkat. Tanpa pesanan atau masukan, niat tetap dihitung gagal. Pekerja boleh mencoba produksi dasar. Satu paket memerlukan satu energi dan dua komponen dasar dari dua pemasok asli. Miner membeli ekstraktan dan komponen tambang, Blacksmith membeli logam dan komponen bengkel, Jewelcraft membeli kristal dan komponen presisi, Alchemy membeli mineral murni dan komponen industri, Builder membeli kristal potong dan pengikat. Dua pembelian masukan dan satu penjualan akhir membakar ${3*x.biaya} uang. Tidak ada pembeli sistem.
3. Asumsi utama mengikuti pengejaran quest oleh semua pemain aktif di A, kini dengan persetujuan mengeluarkan uang untuk kontribusi desa. Pada kesempatan graf, pemesan menyisihkan ${x.cicil} × ${base} = ${x.cicil*base} sampai ${x.kuota} paket per pekan jika tersisa setidaknya ${p.kasRendah} uang bebas. Beberapa bagian bisa menunggu sekaligus. Kiriman langsung dipakai. Pemasok lebih dahulu memenuhi pesanan khusus, lalu desa dari profesi lain dengan kas perdagangan kumulatif tertinggi saat itu. Urutan masuk memecahkan seri. Pekerja bergantian memakai dua cabangnya untuk pesanan bebas. Aturan memengaruhi urutan pembelian saja, tanpa mengubah kas secara langsung atau membaca ambang uji.
4. Quest mingguan memberi hadiah setelah ${p.akhir.targetQuest} kerja non-dasar pada pekan itu dan kontribusi lengkap. Pesanan yang sudah dibuat bisa selesai kemudian. Pada akhir jendela, pemesan menerima kembali semua uang untuk barang yang belum dikirim. Barang terkirim tetap dibayar meski quest tidak selesai. Kas yang dicadangkan tetap masuk jumlah uang beredar. Dana bebas tidak boleh negatif.
5. Latihan saat mengambil upah sebelum Legendary dan pameran setelah produksi masing-masing dapat memesan satu paket per pekan. Minat tetap ${pct(main,0)} atau ${pct(other,0)}, nilai pribadi 0,5–1,5 dan keputusan beli menuntut manfaat setidaknya sama dengan harga. Bonus latihan ${x.latihan} EXP, pameran ${x.bahan+x.pameran} poin. Manfaat tidak dibayar sebagai uang. Asumsi kesediaan membeli untuk quest diuji terpisah dengan undian independen. Kontrol A mempertahankan pemakaian alat L3 berulang. M menggantinya dengan paket sekali pakai.
6. Ujian menjadi satu pekerjaan berbayar sesuai tahap ujian. Rumah dan spesialti masing-masing memesan satu paket bila penyedia berbeda profesi. Model hanya menghitung pengiriman spesialti, tanpa menerapkan efeknya. Tidak ada biaya rumah tambahan, perbaikan atau penggabungan. Boss dan Mahakarya memerlukan satu paket dari salah satu pemasok, menggantikan lima pasokan. Peluang niat lama dan syarat bahan langka Mahakarya tetap. Energi boss dibebankan saat memesan. Dampak terhadap kesulitan, mutu, kepuasan dan waktu tunggu belum teruji. Pasar tanpa Builder bisa menyelesaikan sebagian rantai karena tahap tinggi menerima komponen dasar. Ini mengubah ketergantungan lama.

## Validasi pada benih baru

Masing-masing sel syarat menyatakan banyaknya pasar yang lulus dari ${seeds(1).length} benih. Kolom 6/6 adalah jumlah pasar yang sekaligus lulus keenamnya. Kolom syarat memakai kelulusan di seluruh benih untuk ukuran tersebut.

${table(['Model','Minat','Pemain',...cols,'Syarat','6/6','Builder rata-rata','Terendah'],all.flatMap(({name,m,r})=>p.ukuran.map(s=>{
    const v=r.filter(t=>t.size===s)
    return [name,pct(m,0),labels[s],...scores(v),allChecks(v),passed(v),sold(v),pct(low(v,t=>sales(t)))]
  })))}

${table(['Model','Minat','Laku Builder gabungan unit','Builder ≥60%','Laku min. semua','Niat minimum','Selisih maks.','Gagal vs upah','Drift min.','Drift maks.','Porsi pasar min.'],all.map(({name,m,r})=>[name,pct(m,0),pct(units(r)),n(r,t=>sales(t)>=rule.lakuMin),pct(minimum(r,sale)),pct(minimum(r,intent)),num(high(r,t=>t.spread),2),loss(r),pct(low(r,t=>t.drift)),pct(high(r,t=>t.drift)),pct(low(r,t=>t.share))]))}

Setiap kandidat memakai upah ${p.upah[x.upah].join('/')}, potongan ${x.biaya} dan anggaran event ${x.batas}. Harga ${prices.join('/')} memberi laba resep ${frozen.map(c=>c.x.margin).join('/')} per energi. Hanya tiga titik ini diuji bersama dalam validasi. Tidak ada interpolasi. Seluruh kandidat mengubah aturan sekaligus. Uji ini tidak memisahkan kontribusi kausal tiap perubahan.`)

add(`### Biaya, pembelian dan penyelesaian

Jumlah per akun selama lima pekan, dibulatkan ke uang terdekat. Kas/E memakai rata-rata pasar tanpa upah. Belanja menghitung uang yang berpindah ke penjual sebelum potongan. Ke Builder memasukkan produk dan jasa. Belanja desa bisa juga masuk kolom Builder. Saldo akhir mencerminkan seluruh arus termasuk upah. Pesanan yang dibatalkan tidak termasuk belanja.

${table(['Model','Minat','Profesi','Laku','Belanja','Ke Builder','Desa','Kas/E','Saldo akhir'],all.flatMap(({name,m,r})=>jobs.map(j=>[name,pct(m,0),j,sold(r,j),paid(r,j),builder(r,j),name==='A'?'0':village(r,j),num(mean(r,t=>t.team[j].perEnergi),2),cash(r,j)])))}

${table(['Model','Minat','Paket dibayar','Batal','Bagian desa','Latihan','Pameran','Quest selesai','Boss selesai/niat','Karya selesai/niat'],all.map(({name,m,r})=>[name,pct(m,0),sum(r,t=>t.proyek?.lunas??0),sum(r,t=>t.proyek?.batal??0),name==='A'?'0':share(r),sum(r,t=>t.proyek?.diterima.latihan??0),sum(r,t=>t.proyek?.diterima.pameran??0),progress(r),sum(r,t=>t.final.boss)+'/'+sum(r,t=>t.final.minatBoss),sum(r,t=>t.final.karya)+'/'+sum(r,t=>t.final.minatKarya)]))}

Latihan dan pameran di tabel menghitung paket baru saja. A tidak mempunyai paket. Penyebut quest ialah ${count} kesempatan pemain × pekan, termasuk yang tidak mencapai target pekerjaan. Batal berarti pesanan yang belum dikirim pada akhir pengamatan, bukan penolakan pembeli.

### Kepekaan terhadap kesediaan mengambil quest berbiaya

Uji pada ${id}, memakai sepuluh benih yang sama. Baris 100% mengambil hasil validasi. Persentase kesediaan merupakan peluang per akun. Jumlah aktual berfluktuasi. Pemain yang menolak tetap dapat mengambil upah, memproduksi, menjual atau membeli untuk kegiatan sukarela. Uji ini tidak mengubah minat terhadap latihan dan pameran.

${table(['Bersedia','Minat','Sehat','Builder laku','Builder ≥60%','Quest selesai',...cols],a.ujiKesediaan.flatMap(v=>a.minat.map(m=>{
    const r=trial(m,v)
    return [pct(v,0),pct(m,0),n(r),sold(r),n(r,t=>sales(t)>=rule.lakuMin),progress(r),...scores(r)]
  })))}

### Skenario buruk

Setiap sel memuat pasar sehat dibanding jumlah kasus. Event biasa dan harian memakai batas ${p.ujiLanjutan.batas} uang per event, terpisah dari harian beranggaran nol. Timpang dan kosong memakai 50 akun. Ganda menambah satu akun per profesi. Lolos enam syarat agregat tidak membuktikan keamanan dari penyalahgunaan akun.

${table(['Skenario',...all.map(({name,m})=>name+' '+pct(m,0))],stressKeys.map(k=>[k,...all.map(({name,m})=>n(stress(name,m,k)))]))}

${table(['Skenario M0','Minat','Kasus',...cols],stressKeys.flatMap(k=>a.minat.map(m=>{
    const r=stress(id,m,k)
    return [k,pct(m,0),r.length,...scores(r)]
  })))}

## Dampak terhadap dokumen jika dipilih PO

- GAME-056/057/059/062 dan GAME-231. Upah bertingkat dan cara pengukuran tetap. Harga kontrak seragam mengurangi ciri ekonomi tiap profesi. Penjualan resep membayar lebih dari upah, tetapi belanja quest membuat arus perdagangan bersih negatif. Potongan pasar tetap keluar dari peredaran.
- GAME-121/126–128/137/140/155/162–165/176–183/206–208/228/243–246/281–285/296/321–340/401–406/459–461. Dua pemasok tetap, jenis produk, umur struktur, aturan masukan, spesialti, perbaikan, mutu dan hubungan antartahap berubah besar. Tinjau OS-LOOP-001 dan OS-LOOP-002 melalui CR sebelum mengubah baseline, terutama OQ-027/028/029/035/036/052/059.
- GAME-522–526/547–551/642/653/684–687/690/694/697/702/933–934/968–970. Harga tetap, pencadangan, prioritas, pengiriman bertahap, konsumsi desa, penyederhanaan ujian dan kegiatan akhir serta hadiah awal perlu keputusan. Periksa juga GAME-223–225/443/763/771 untuk latihan dan pameran setelah GDD.
- Belum ada persetujuan mekanisme dan parameter ini. Perlu bukti minat membayar, durasi antrean, arus saldo jangka panjang, dampak hitungan transaksi per unit dan risiko manipulasi antrean oleh kelompok akun. Tidak ada perubahan dokumen acuan atau register. Interpretasi stok GAME-062, biaya GAME-970/379, rincian ujian GAME-686/690/694, OQ-022 dan OQ-030 tetap memerlukan keputusan sesuai jalur proyek.`)
  const marker='## Metode dan pengulangan'
  const notes=readFileSync(new URL('LOG-PUTARAN.md',import.meta.url),'utf8').replaceAll('\r\n','\n').split(marker)[0].trimEnd()
  write('LOG-PUTARAN.md',notes+'\n\n'+sections.join('\n\n'))
  console.log('PASS laporan PO dan tabel teknis cocok dengan arsip.')
}
