import assert from 'node:assert/strict'
import {a,p,pass,mean,sum,rule,main,rate,profit,workGap,extra,limit,sales} from '../bahan-mentah/rencana.mjs'
import {g} from '../lanjutan/model.mjs'
import {design} from '../builder/resep.mjs'
import {load,pick,c,checks,cash,five} from './rencana.mjs'
import {score,jobs,income,actions,per,recent,drift} from './nilai.mjs'

export const f=(n,d=1)=>n.toFixed(d).replace('.',',')
export const pct=v=>f(v*100).replace(/,0$/,'')+'%'
export const min=(r,fn)=>Math.min(...r.map(fn))
export const max=(r,fn)=>Math.max(...r.map(fn))
export const table=(h,rows)=>[h,h.map(()=> '---'),...rows].map(row=>'| '+row.join(' | ')+' |').join('\n')
export const count=r=>pass(r,t=>t.sehat)
export const range=(r,k)=>{
  const prices=r.map(t=>t.marketData.harga[k]).filter(Boolean)
  assert.ok(prices.length)
  const l=min(prices,z=>z[0]), h=max(prices,z=>z[1])
  return l===h?l:l+'–'+h
}
export const net=(r,k)=>{
  const n=sum(r,t=>t.baru.stats[k].beli)
  return n?f(sum(r,t=>t.baru.stats[k].nyata-t.baru.stats[k].bayar)/n,2):'nihil'
}
export function dataset(frozen) {
  const ids=['A','Y15',...frozen.map(b=>b.id)]
  const data={}
  const [hi,lo]=a.minat
  for(const id of ids) {
    const raw=load('utama-'+id), panjang=load('panjang-'+id), peka=id==='A'?[]:load('peka-'+id)
    const pair=(label,where=main,source=raw)=>a.minat.flatMap(m=>pick(source,id,m,label,where))
    const r=pair('utama'), u=data.A?.r??r
    const natural=pair('alami',main,panjang), long=id==='A'?natural:pair('maksimal',main,panjang)
    for(const [i,t] of r.entries()) for(const other of [u,natural,long]) {
      assert.equal(t.size,other[i].size)
      assert.equal(t.seed,other[i].seed)
    }
    const s=score(r,u)
    const strict=pass(r,(t,i)=>five(t,u[i])&&cash(t,u[i])&&sales(long[i])>=rule.lakuMin)
    const by=m=>pick(raw,id,m)
    const test=m=>score(by(m),data.A?data.A.by(m):by(m))
    const sensitivity=(key,m=null)=>pick(peka,id,m,key)
    data[id]={id,raw,by,pair,sensitivity,r,s,natural,long,strict,test,h:test(hi),l:test(lo)}
  }
  const y=data.Y15
  const eligible=frozen.map(v=>data[v.id]).filter(b=>b.h.sehat>=y.h.sehat&&b.h.lima>=y.h.lima&&Math.min(b.h.saldo,b.l.saldo)>=0)
  eligible.sort((u,v)=>v.l.lima-u.l.lima||v.l.sehat-u.l.sehat||v.strict-u.strict)
  assert.equal(eligible[0].id,'S0')
  return {ids,data}
}

function bound(t,u) {
  const E=j=>t.team[j].energi
  const ceiling=max(jobs,j=>u.team[j].kas/E(j))
  const floor=sum(jobs,j=>Math.max(u.team[j].kas,Math.ceil((ceiling-limit(t))*E(j)-1e-8)))
  const total=sum(jobs,j=>t.team[j].kas)
  if(floor>total) assert.ok(!t.checks.setara||!cash(t,u))
  return {floor,total,impossible:floor>total}
}

function variation(b) {
  let all=0, noise=0
  const groups=[]
  for(const m of a.minat) for(const size of ['sedang','besar']) {
    const r=b.by(m).filter(t=>t.size===size)
    assert.equal(r.length,c.validasi.length)
    for(const j of jobs) {
      const offset=t=>t.team[j].perEnergi-mean(jobs,k=>t.team[k].perEnergi)
      const avg=mean(r,offset)
      all+=sum(r,t=>offset(t)**2)
      noise+=sum(r,t=>(offset(t)-avg)**2)
      for(const tier of g.keahlian) {
        const n=pass(r,t=>t.rincian[j+'/'+tier].tambahan!==0)
        if(n) groups.push(n)
      }
    }
  }
  return [b.id,pct(noise/all),pass(groups,n=>n>=a.konsisten),pass(groups,n=>n<a.konsisten),Math.max(0,...groups)]
}

export function evidence({ids,data},points,matrix) {
  const {A,Y15:y,S0:b}=data
  const list=Object.values(data), u=A.r, r=b.r
  const section=[]
  const push=(...lines)=>section.push(...lines)
  const options=list.slice(1)
  const first=points.find(t=>t.healthy>=c.minimum)
  push('### Pasar utama selama lima pekan',
    'Setiap tingkat minat mencakup sepuluh benih pada masing-masing ukuran 50 dan 100 pemain. Uji utama menggabungkan 65% dan 25% saja. Rata-rata memberi bobot sama kepada setiap pasar. Untuk laba per pembelian, bobot mengikuti jumlah barang yang dibeli. A tidak menawarkan empat barang baru.',
    table(['Rancangan','Minat','Uang','Event','Pasar','Barang','Setara','Insentif','Sehat','Lima butir','Dengan kas'],
      list.flatMap(v=>c.minat.map(m=>{
        const s=v.test(m)
        return [v.id,pct(m),...checks(v.by(m)),s.sehat,v===A?'n/a':s.lima,v===A?'n/a':s.ketat]
      }))),
    'Dari 40 pasar, hitung kelima butir seperti TASK-031. Angka bersama kas juga mensyaratkan minimal 60% penjualan Builder selama 16 pekan mulai dari bengkel maksimal. Kolom kas sendiri membandingkan seluruh profesi dengan A per benih dan ukuran.',
    table(['Pilihan','Builder ≥60%','K dan B untung','Sehat','Laku vs A','Batas bonus dan Builder','Kelima','Kas saja','Dengan kas'],
      options.map(v=>[v.id,pass(v.r,t=>sales(t)>=rule.lakuMin),v.s.untung,v.s.sehat,v.s.laku,v.s.wajar,v.s.lima,v.s.kas,v.strict])),
    'Aturan lama berlaku utuh. Batas perubahan uang 20%, komitmen event 5%, pangsa transaksi pasar antarorang minimal 10% (proksi OQ-022). Setiap profesi menjual kedua cabang, minimal 60% produksi dan mencapai separuh niat tahap. Rentang kas per energi paling tinggi 30% upah rata-rata. Setiap kelompok profesi dan keahlian harus mengalahkan work setelah biaya, termasuk stok tersisa. Tanpa sampel berarti gagal.',
    'Batas tambahan memakai selisih laku maksimal 5 poin dari A, keunggulan Builder terhadap yang terendah maksimal sama dengan batas rentang kas, manfaat bersih perlengkapan terhadap total upah dan bonus bengkel terhadap hasil biasa masing-masing maksimal '+pct(a.batasWajib)+'. Kedua rasio terakhir pada S0 paling tinggi '+pct(max(r,workGap))+' dan '+pct(max(r,extra))+'. Ukuran tersebut tidak membuktikan pemain merasa bebas memilih.',
    '### Kas dan kegiatan tiap profesi',
    'Unit dan aksi mencakup lima pekan per pemain. Aksi menjumlahkan produksi, jasa, work, kegiatan akhir, sketsa serta praktik. Kas per pekan mencakup perdagangan, jasa dan biaya, tanpa upah. Angka negatif berarti belanja lebih besar daripada penerimaan. Satu pasar dapat merugikan beberapa profesi.',
    table(['Minat','Profesi','A unit / kas / aksi','Y15','S0','T10','S0 kas < A','Laku S0 terendah'],
      a.minat.flatMap(m=>jobs.map(j=>{
        const r=b.by(m), ref=A.by(m)
        return [pct(m),j,...list.map(v=>[t=>per(t,j,'laku'),t=>income(t,j),t=>actions(t,j)].map(fn=>f(mean(v.by(m),fn))).join(' / ')),
          pass(r,(t,i)=>income(t,j)<income(ref[i],j)),pct(min(r,t=>rate(t.team[j])))]
      }))),
    'Pada energi dan uang keluar tetap, misalkan E adalah energi produksi dan jasa per profesi dan K adalah kas A. Ambil h tertinggi dari K/E. Agar semua kas mencapai K dan jarak tidak melampaui batas d, tiap profesi harus menerima sedikitnya nilai terbesar antara K dan pembulatan ke atas dari (h − d) × E. Jumlahnya tidak boleh melebihi kas tersedia. Harga saja tidak bisa mengatasi pelanggaran ini.',
    table(['Pilihan','Mustahil dengan arus tetap','Kas di bawah A','Kas dan lima butir'],
      options.map(v=>[v.id,pass(v.r,(t,i)=>bound(t,u[i]).impossible),r.length-v.s.kas,v.strict])),
    table(['Pilihan','Variasi antarbenih','Gagal ≥8/10','Gagal 1–7/10','Terbanyak dari 10'],options.map(variation)),
    'Variasi ialah bagian jumlah kuadrat simpangan kas per energi dari rata-rata lima profesi yang tersisa setelah mengurangi rata-rata simpangan tiap profesi pada ukuran dan minat yang sama. Bagian ini juga memuat interaksi perilaku. Kolom kegagalan menghitung kelompok insentif menurut profesi, keahlian, minat dan ukuran.')
  const i=r.findIndex((t,i)=>bound(t,u[i]).impossible)
  if(i>=0) {
    const {floor,total}=bound(r[i],u[i])
    push('Contoh S0 pada benih '+r[i].seed+', '+r[i].people+' pemain dan minat '+pct(a.minat[Math.floor(i/(r.length/2))])+'. Kelima profesi memerlukan kas gabungan minimal '+floor+', sementara kas gabungan aktual '+total+'. Kekurangan '+(floor-total)+' membatasi hasil pada arus dan energi ini.')
  }
  push('### Pembelian dan kegagalan',
    table(['Barang S0','Harga','Neto 65%','Neto 25%','Pembeli untung','Terjual','Dibuat'],
      ['K','B','R','P'].map(k=>{
        const v=key=>sum(r,t=>t.baru.stats[k][key])
        return [k,range(r,'baru/'+k),...a.minat.map(m=>net(b.by(m),k)),v('pulih')+'/'+v('pembeli'),v('beli'),v('dibuat')]
      })),
    'K adalah perlengkapan kerja, B peningkatan bengkel, R perawatan, P perabot. K dihitung dari bahan tersedia yang benar-benar terjangkau saat bonus dipakai. Dari '+sum(r,t=>t.baru.stats.K.menang*b.raw[0].x.jumlah)+' unit yang diberikan, '+sum(r,t=>t.baru.tersedia)+' menggantikan pembelian. Untuk B dan R hitung hasil tambahan yang terjual setelah biaya pasar. Kemungkinan menggusur penjualan biasa belum dihitung. P mencerminkan nilai pribadi.',
    table(['S0','Minat','Ukuran','Benih','Pembelian K','Dibayar','Hemat'],
      a.minat.flatMap(m=>b.by(m).filter(t=>!profit(t)).map(t=>['Rugi atau impas',pct(m),t.people,t.seed,t.baru.stats.K.beli,t.baru.stats.K.bayar,t.baru.stats.K.nyata]))),
    '### Kepekaan terhadap perilaku',
    'Pada sepuluh benih lama, susunan peminat pertama dengan 18/20 sehat muncul pada '+f(first.at*100,4)+'% (dibulatkan). Angka itu tidak berlaku otomatis pada benih baru.',
    table(['Sketsa Y15 lama',...c.minat.map(pct)],matrix.map((v,i)=>[pct(c.sketsa[i]),...v])),
    table(['Pilihan','Sketsa',...c.minat.map(pct)],options.flatMap(v=>[...c.sketsa,0].map(s=>[v.id,pct(s),
      ...c.minat.map(m=>count(s===1?v.by(m):v.sensitivity('sketsa'+s,m)))]))),
    'Sel menunjukkan pasar sehat dari 20. Uji berikut mengubah satu asumsi dari rancangan masing-masing. Kelompok yang sama berarti hanya peminat latihan yang bersedia praktik. Tanpa galeri menghilangkan belanja pajangan sambil mempertahankan sketsa.',
    table(['Skenario','Y15 65% / 25%','S0','T10'],Object.entries({tanpaBeli:'Tanpa galeri',mau0:'Praktik 0%','mau0.25':'Praktik 25%','mau0.5':'Praktik 50%',mau1:'Praktik 100%',seminat:'Kelompok yang sama',tetap:'Selalu potong 1',tanpaSurplus:'Selalu butuh dua work'}).map(([k,label])=>
      [label,...options.map(v=>v===y&&k!=='tanpaBeli'?'n/a':a.minat.map(m=>count(v.sensitivity(k,m))).join(' / '))])))
  const scenarios=[
    ['10 pemain',v=>v.pair('utama',t=>t.size==='kecil'&&t.scenario==='campuran')],
    ['Tanpa latihan dan pameran',v=>v.pair('tanpa')],
    ...p.skenario.filter(k=>k!=='campuran').map(k=>[k,v=>v.pair('utama',t=>['sedang','besar'].includes(t.size)&&t.scenario===k)]),
    ...['timpang','kosong'].map(k=>[k,v=>v.pair('utama',t=>t.size===k)]),
    ['Event biasa',v=>v.pair('event')],
    ['Event harian',v=>v.pair('event',t=>t.scenario==='harian'&&t.size!=='kecil')]
  ]
  push('### Skenario terpisah',
    'Baru berarti semua akun mulai dari nol. Work membatasi setiap akun pada work. Kosong berarti tanpa Builder. Tanpa latihan dan pameran masih mengizinkan galeri dan praktik. Skenario berikut tidak ikut menentukan peringkat uji utama.',
    table(['Skenario','Pasar',...ids,'S0 uang / event / pasar / barang / setara / insentif'],
      scenarios.map(([label,get])=>[label,get(b).length,...list.map(v=>count(get(v))),checks(get(b)).join(' / ')])),
    'Tanpa Builder dan pada work saja tidak ada penjualan barang baru. Hasil positif pasar pemula hanya berlaku selama uji. Kelompok yang belum naik tingkat tidak mewakili tingkat lanjut. Hadiah simulasi pembanding sebesar '+p.ujiLanjutan.batas+' per event, maksimal '+p.kuota+' pemenang × '+Math.floor(p.ujiLanjutan.batas/p.kuota)+'. Jeda biasa '+g.jeda+' hari, uji harian '+p.jedaPendek+' hari. Batas 5% memakai komitmen penuh.',
    '### Enam belas pekan',
    'Alami mulai tanpa peningkatan. Maksimal memberikan bengkel penuh sebagai stok awal tanpa penjualan. Untuk A hanya ada keadaan alami. Kolom uang menghitung pasar yang melewati 20% dalam setidaknya satu dari 12 jendela empat pekan, mulai sesudah pekan pembuka. Perubahan penuh memakai saldo sebelum pekan pertama. Persentase laku akhir menelusuri pekan pembuatan setiap unit.',
    table(['Pilihan','Awal','Gagal uang / 40','Jendela terburuk','Perubahan penuh rata-rata','Laku minimum','Minimum pekan 12–16'],
      list.flatMap(v=>(v===A?['alami']:['alami','maksimal']).map(label=>{
        const tests=label==='alami'?v.natural:v.long
        return [v.id,label,pass(tests,t=>drift(t)>rule.driftMaks),pct(max(tests,drift)),pct(mean(tests,t=>t.weeks.at(-1)/t.start-1)),
          pct(min(tests,sales)),pct(min(tests,recent))]
      }))))
  const x=b.raw[0].x
  const ref=design(x).p.profesi
  const items=jobs.flatMap(j=>ref[j].cabang.map(k=>[j,k]))
  const scenario=key=>a.minat.flatMap(m=>b.sensitivity(key,m))
  const low=a.minat[1]
  const critical=b.sensitivity('seminat',low)
  const saleShare=v=>sum(v,t=>t.payments.nilaiOrang)/sum(v,t=>t.payments.nilai)
  push('### Angka S0 dan rentang transaksi',
    'Rentang harga terendah dan tertinggi yang benar-benar dibayar pada 40 pasar utama. Acuan memakai upah tertinggi, biaya dasar, satu unit per penawaran dan tanpa premi dinamis. Kedua cabang memakai acuan yang sama. A dan S0 memakai harga yang berubah sesuai biaya masukan.',
    table(['Profesi','Acuan A','Acuan S0','Tambahan S0 setelah dasar','Spesialti S0'],jobs.map(j=>[j,design(A.raw[0].x).p.profesi[j].harga.join(' / '),ref[j].harga.join(' / '),pct(ref[j].tambahan),range(r,'spesial/'+j)])),
    table(['Profesi','Barang',...g.tahap],items.map(([j,k])=>[j,k,...g.tahap.map(l=>range(r,k+'/'+l))])),
    'Harga pokok per unit dibulatkan ke bawah dari (bahan + penyusutan alat + energi × upah acuan) / hasil biasa. Tambahkan satu untuk melampaui upah dan satu untuk potongan maksimum, lalu tambahan profesi yang dibulatkan. Premi menutup sebagian selisih kas per energi terhadap beban biaya rata-rata, pengali '+x.respons+', maksimum '+x.plafon+'. Pesanan L3 menawar '+pct(x.tawar)+' dari acuan, dibulatkan ke atas. Masa tunggu '+x.masa+' hari. Pesanan B, R, P menunggu '+x.antre+' hari. Jasa Blacksmith '+range(r,'jasa/Blacksmith')+', Builder '+range(r,'jasa/Builder')+', rumah '+range(r,'jasa/rumah')+' ditambah '+x.biayaRumah+' keluar dari ekonomi. Perbaikan mandiri '+x.biayaMandiri+'.',
    'Peralatan biasa bertahan 4 pemakaian, 1 perbaikan mandiri menambah 1, lalu jasa profesi mengulang siklus. Barang hadiah pemula tetap mengikuti aturan lama. Energi harian '+p.harian+' pada hari kerja, mingguan '+p.mingguan+'. Work, produksi, jasa, praktik, sketsa dan boss masing-masing 1, Mahakarya '+p.akhir.energiKarya+'. Saldo awal '+p.saldoLama+', cadangan '+p.kasRendah+', kehadiran '+pct(p.peluangHadir)+', peluang work '+pct(p.peluangWork)+' kecuali kas rendah. Kuota tidak berubah.',
    'Latihan memberi '+x.latihan+' EXP tambahan. Pameran memberi 1 poin sketsa, +'+x.bahan+' bahan dan +'+x.pameran+' alat. Sketsa pribadi bernilai '+x.poinDasar+' poin, ilustrasi menambah 1–5 poin seharga '+x.nilaiSketsa+' nilai pribadi per poin sebelum pengali 0,5–1,5. Kesediaan dekorasi '+pct(x.dekorasi)+', manfaat pribadi 12–32, batas '+x.koleksi+' perabot. Satu resep membuat K/B/R/P masing-masing '+[x.unitK,x.unitB,x.unitR,x.unitP].join('/')+' unit. Keputusan pembelian memakai manfaat yang diharapkan, tanpa jaminan balik modal.',
    'Spesialti berlaku '+x.durasi+' langkah. Simulasi mencatat peluang jeda Miner dan EXP Jewelcraft tanpa memodelkan kenaikan tingkat dari EXP. Blacksmith mengurangi aus '+pct(x.potongAus)+', Alchemy menambah '+x.bonus+' hasil bahan atau mengembalikan satu masukan alat, Builder mengurangi biaya mandiri hingga '+x.potongBiaya+' dengan minimum 1. Dua alat gabungan mengurangi aus '+pct(x.bonusMutu)+'. Quest, musim dan boss masing-masing dapat memberi satu bahan langka. Mahakarya memakai dua.',
    '### Mengapa hasil berubah',
    'S0 mencatat rata-rata '+f(b.s.studi)+' pembelian praktik per pemain, '+f(mean(r,t=>t.detail.praktik.exp/t.people))+' EXP dan '+f(mean(r,t=>t.detail.praktik.alat/t.people))+' alat yang disimpan untuk belajar. Pembelian memakai nilai 1 per EXP dikali preferensi 0,5–1,5. EXP tidak menghasilkan uang dan tidak langsung menaikkan lisensi. Pengguna memilih pemasok dengan kas per energi terendah di luar profesi sendiri bila profesinya tidak tertinggal dari rata-rata. Perilaku ini mengandaikan informasi pasar dan kesediaan mengikuti saran. Pemain hanya membayar bila manfaat melampaui harga, tarif dan upah yang dilepas.',
    'Ketika hanya peminat awal yang mau praktik pada minat 25%, kelulusan uang / event / pasar / barang / kesetaraan / insentif menjadi '+checks(critical).join(' / ')+' dari 20. S0 tanpa belanja galeri lolos '+count(scenario('tanpaBeli'))+'/40. Selalu memotong 1 menghasilkan '+count(scenario('tetap'))+'/40 pasar sehat dan '+pass(scenario('tetap'),(t,i)=>cash(t,u[i]))+'/40 yang menjaga kas. S0 membebaskan '+pct(sum(r,t=>t.detail.bebas)/sum(r,t=>t.payments.pasarAkun+t.payments.jasa))+' penjualan. Potongan dihitung ulang setiap pekan, termasuk jika saldo turun lagi.',
    'Transaksi pasar antarorang mencakup '+pct(mean(r,t=>t.share))+' transaksi uang rata-rata dan '+pct(saleShare(r))+' nilai gabungan. Batas OQ-022 tetap memakai jumlah transaksi. Pembebasan dapat mengundang penundaan penjualan. T10 juga memberi alasan mengatur urutan transaksi. Uji ini tidak memodelkan manipulasi tersebut.',
    '### Pemeriksaan dan reproduksi',
    'Dari root, jalankan `node drafts/simulasi-ekonomi/minat-rendah/periksa.mjs`. Tambahkan `--ulang` untuk mereproduksi seluruh arsip secara berurutan dan membandingkan isinya tanpa menulis hasil baru. Untuk satu kelompok, jalankan `node drafts/simulasi-ekonomi/minat-rendah/simulasi.mjs utama-S0 --cocok`. Nama kelompok mengikuti nama arsip tanpa .json.gz. Acuan asumsi lengkap ada di `parameter.json`, `beku.json` dan impor dari simulasi sebelumnya. Pembekuan memakai berkas eksklusif. Tidak ada penalaan setelah validasi.')
  return section.join('\n\n')
}
