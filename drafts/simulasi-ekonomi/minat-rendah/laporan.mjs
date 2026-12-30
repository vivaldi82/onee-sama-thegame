import assert from 'node:assert/strict'
import {a,p,rule,pass,mean,sum,profit} from '../bahan-mentah/rencana.mjs'
import goods from '../barang-builder/parameter.json' with {type:'json'}
import prior from '../bahan-mentah/parameter.json' with {type:'json'}
import {g} from '../lanjutan/model.mjs'
import {c} from './rencana.mjs'
import {per,income,actions,drift,recent,jobs} from './nilai.mjs'
import {dataset,evidence,range,count,min,table,pct,f,net} from './bukti.mjs'

export function report(frozen,points,matrix) {
  const info=dataset(frozen)
  const {A,Y15:y,S0:b,T10:t}=info.data
  const {r,long}=b, x=b.raw[0].x
  const [,lo]=a.minat
  const test=(k,m=lo)=>count(b.sensitivity(k,m))
  const volumes=[A,y,b]
  const list=(j,fn)=>volumes.map(v=>f(mean(v.r,q=>fn(q,j)))).join(' / ')
  const labels={Miner:'logam, kristal',Blacksmith:'presisi, industri',Jewelcraft:'murni, potong',Alchemy:'pengikat, ekstraktan',Builder:'tambang, bengkel'}
  const rows=jobs.map(j=>[j,list(j,(q,k)=>per(q,k,'laku')),list(j,income),list(j,actions)])
  const prices=jobs.map(j=>[j+' ('+labels[j]+')',...p.profesi[j].cabang.map(k=>{
    const sold=r.flatMap(t=>g.tahap.map(l=>t.marketData.harga[k+'/'+l]).filter(Boolean))
    return Math.min(...sold.map(v=>v[0]))+'–'+Math.max(...sold.map(v=>v[1]))
  }),range(r,'spesial/'+j)])
  const threshold=points.find(v=>v.healthy>=c.minimum)
  const weeks=long[0].weeks.length
  const fail=b.by(lo).filter(v=>!profit(v))
  assert.equal(fail.length,1)
  const gear=fail[0].baru.stats.K
  assert.ok(gear.nyata<gear.bayar)
  const n=pass(long,t=>drift(t)>rule.driftMaks)
  assert.equal(n,0)
  const items=['K','B','R','P']
  const words=['Perlengkapan','Bengkel','Perawatan','Perabot']
  const product=items.map((k,i)=>words[i].toLowerCase()+' '+range(r,'baru/'+k)+' (+'+net(r,k)+')').join(', ')
  const small=b.pair('utama',t=>t.size==='kecil'&&t.scenario==='campuran')
  const event=key=>b.pair('event',t=>t.scenario===key&&t.size!=='kecil')
  const rates=p.upah[x.upah]
  const options=[A,y,b,t]
  assert.deepEqual([x.logam,x.inputJewelcraft,x.hasilMiner,x.energiAlat,x.energiBlacksmith,a.umurMinimum],[2,2,3,1,1,10])
  assert.deepEqual([p.mingguan,p.harian,p.energi,x.exp,x.jarak,x.surplus,x.mau],[24,4,1,10,2,1,0.75])
  assert.ok(options.every(v=>v.r.length===40 && v.long.length===40))
  assert.ok(b.s.sehat===40 && b.s.lima===39 && b.s.untung===39)
  const fee=x.biaya
  const amount=p.ujiLanjutan.batas
  const text=[
    '# S0 bertahan saat galeri sepi, tetapi bergantung pada praktik',
    '**Pertahankan GDD 1.0 dan uji minat praktik lebih dulu.** Dalam S0, pemain bisa mempelajari barang profesi lain untuk mendapat EXP. Saat minat latihan 25%, S0 sehat di **'+b.l.sehat+'/20** pasar jika peluang mau praktik '+pct(x.mau)+' dan terpisah dari minat latihan. Jika hanya peminat latihan yang mau, hasilnya **'+test('seminat')+'/20**. Pada peluang terpisah 25% dan 50%, hasilnya '+test('mau0.25')+' dan '+test('mau0.5')+' dari 20.',
    '## Pasar yang lolos enam syarat dari 20',
    table(['Minat latihan dan pameran',...c.minat.map(m=>Math.round(m*100)+'%')],options.map(v=>[v.id,...c.minat.map(m=>count(v.by(m)))])),
    'A ialah pembanding awal, Y15 rancangan sebelumnya. T10 memakai praktik seperti S0 dengan potongan bertahap. Tiap kolom memakai sepuluh benih baru pada 50 dan 100 pemain selama lima pekan. Pada benih lama Y15 pertama kali mencapai '+c.minimum+'/20 di sekitar '+f(threshold.at*100,4)+'%. Pada benih baru Y15 hanya mencapai '+y.h.sehat+'/20 saat minat 65%.',
    'Pada minat 25% dan 65%, S0 sehat di **'+b.s.sehat+'/40** pasar. Setelah memeriksa penjualan, laba pembeli dan batas keunggulan Builder, tersisa **'+b.s.lima+'/40**. Di satu pasar pembeli perlengkapan membayar '+gear.bayar+' dan hanya menghemat '+gear.nyata+'. Bila kas tiap profesi juga harus menyamai A di pasar yang sama, S0 lolos **'+b.strict+'/40**, T10 '+t.strict+'/40 dan Y15 '+y.strict+'/40. Tanpa latihan dan pameran S0 sehat di '+count(b.pair('tanpa'))+'/40. Pasar 10 pemain lolos '+count(small)+'/20.',
    '## Dampak per pemain dalam urutan A / Y15 / S0',
    table(['Profesi','Unit terjual','Kas per pekan','Aksi selama lima pekan'],rows),
    'Kas negatif berarti belanja melebihi penerimaan di luar upah. Miner menjual hampir sebanyak di A. Blacksmith dan Jewelcraft membutuhkan masing-masing '+x.logam+' logam dan '+x.inputJewelcraft+' kristal per resep terkait, naik dari satu. Jewelcraft dan Alchemy tetap menjual lebih sedikit daripada di A. Builder mendapat pesanan baru. Aksi mencakup rata-rata '+f(mean(r,t=>sum(jobs,j=>t.aksi[j].pribadi)/t.people))+' sketsa dan '+f(b.s.studi)+' praktik di S0.',
    'Dengan bengkel maksimal sejak awal, Builder menjual minimal '+pct(min(long,recent))+' produksi pekan 12–16. Uang tetap dalam batas '+pct(rule.driftMaks)+' per empat pekan di semua pasar, tetapi naik rata-rata '+pct(mean(long,t=>t.weeks.at(-1)/t.start-1))+' selama '+weeks+' pekan.',
    '---',
    '## Usulan angka S0',
    'Saat produksi buntu, praktik memberi '+x.exp+'–'+(x.exp*g.tahap.length)+' EXP pemain sesuai tahap barang. Pemain perlu menjalankan work dua kali, cukup sekali bila stok minimal '+(1+x.surplus)+'. Bahan habis, alat disimpan utuh. Pemain membeli bila manfaat melebihi harga dan upah yang dilepas. Model menganggap pemain mendahulukan profesi dengan kas per energi terendah.',
    'Pada minat 25%, S0 sehat di '+test('tanpaBeli')+'/20 tanpa belanja galeri, '+test('sketsa0.25')+'/20 bila hanya 25% mau membuat sketsa dan '+test('sketsa0')+'/20 tanpa sketsa.',
    '**Upah work** dari Beginner sampai Legendary '+rates.join('/')+' per energi (A '+p.upah[A.raw[0].x.upah].join('/')+'). Jatah '+p.harian+' per hari kerja dan '+p.mingguan+' per pekan. Produksi, jasa, work dan praktik memakai 1 energi. Blacksmith dan Builder sebelumnya memakai 2 untuk produksi. Miner menghasilkan '+x.hasilMiner+' unit, sebelumnya 2. Umur alat tetap '+a.umurMinimum+' pemakaian termasuk perbaikan.',
    '**Potongan pasar dan jasa** 0 saat uang pembuka pekan di bawah '+Math.round((1+x.ambang)*100)+'% saldo awal simulasi, lalu '+fee+' per penjualan seperti A. **Hadiah event** utama '+x.batas+'. Pembanding '+amount+' ('+p.kuota+' × '+amount/p.kuota+') tiap '+g.jeda+' hari lolos '+count(event('campuran'))+'/40, setiap hari '+count(event('harian'))+'/40.',
    '### Harga per unit yang dibayar di 40 pasar',
    table(['Profesi dan dua barang','Pertama','Kedua','Spesialti'],prices),
    'Jasa Blacksmith '+range(r,'jasa/Blacksmith')+', Builder '+range(r,'jasa/Builder')+', rumah '+range(r,'jasa/rumah')+' ditambah '+x.biayaRumah+'. Rentang ini mencakup seluruh tahap. Belum ada rentang yang menjamin semua syarat.',
    'Harga barang baru beserta manfaat bersih rata-rata dalam kurung ialah '+product+'. Nilai perabot bersifat pribadi. Laba bengkel menganggap hasil tambahan tidak menggusur penjualan biasa.',
    'Peluang cerita saat work '+pct(x.cerita)+'. Peluang sukses dengan perlengkapan '+goods.ASUMSI.petunjuk.map(pct).join(' atau ')+'. Jika berhasil, Blacksmith atau Jewelcraft menerima '+x.jumlah+' bahan dasar terikat. Bengkel menambah 1 per '+x.interval+' hasil, perawatan menambah 1 setelah '+prior.ASUMSI.jasaRingan[x.interval]+'. Latihan +'+x.latihan+' EXP. Pameran +'+x.bahan+' poin bahan dan +'+x.pameran+' poin alat.',
    '## Dua keputusan PO',
    '1. Tentukan apakah perlu menguji minat praktik di luar kelompok peminat latihan.\n2. Nilai apakah penurunan penjualan Jewelcraft dan Alchemy serta risiko kas per pasar dapat diterima.',
    'CR perlu meninjau GAME-059/524/550 (potongan), GAME-224/232–235 (bonus work), GAME-322–333 (resep dan bengkel), GAME-378–380/442–445 (energi dan EXP), GAME-003/061/641–642 (galeri dan rumah) serta OS-GDD-003.',
    '[Bukti per tahap, asumsi dan pemeriksaan](LOG-PUTARAN.md#bukti-validasi)'
  ]
  return {summary:text.join('\n\n'),evidence:evidence(info,points,matrix)}
}
