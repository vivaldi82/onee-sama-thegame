import assert from 'node:assert/strict'
import {a,balanced,mean,sum} from './rencana.mjs'
import {baseParams as p} from '../lanjutan/model.mjs'

const val=Object.values
const num=(v,n=0)=>v.toLocaleString('id-ID',{minimumFractionDigits:n,maximumFractionDigits:n}).replace('-','−')
const pct=(v,n=1)=>num(100*v,n)+'%'
const total=r=>sum(r,t=>t.people)
const passed=r=>sum(r,t=>+t.sehat)
const n=r=>passed(r)+'/'+r.length
const sold=(t,j)=>t.team[j].laku/t.team[j].produksi
const cash=r=>num(sum(r,t=>t.weeks.at(-1))/total(r))
const quest=r=>pct(sum(r,t=>t.final.quest)/(total(r)*p.pekan))
const table=(head,rows)=>[head,head.map(()=>'---'),...rows].map(r=>'| '+r.join(' | ')+' |').join('\n')
const participants=r=>sum(r,t=>sum(t.proyek.orang,v=>v[1]))
const village=(t,j)=>t.proyek?.belanja[j].desa??0
const key=(t,m)=>[m,t.seed,t.size].join('/')
const criteria=r=>Object.keys(r[0].checks).map(c=>sum(r,t=>+t.checks[c]))
const full=r=>criteria(r).filter(v=>v===r.length).length

// Semua pasar memakai peluang yang sama. Satu undian dapat mengubah beberapa ukuran sekaligus.
function intervals(sweep,id) {
  const steps=sweep.filter(b=>b.id===id).flatMap(b=>b.runs.map(t=>({t,k:key(t,b.x.minat)})))
    .sort((u,v)=>u.t.kesediaan-v.t.kesediaan)
  const current=new Map()
  const starts=[]
  let ok=false
  for(const [i,{t,k}] of steps.entries()) {
    current.set(k,t)
    if(steps[i+1]?.t.kesediaan===t.kesediaan) continue
    assert.equal(current.size,a.minat.length*p.ukuran.length*a.validasi.length)
    const rows=[...current.values()]
    if(rows.every(u=>u.sehat)!==ok) {
      ok=!ok
      starts.push(t.kesediaan)
    }
  }
  return starts
}
export function report(v,sweep,prior,controls,frozen) {
  const [main,low]=a.minat
  const [chance,half,higher,all]=a.kesediaan
  const ids=['A','M0',...frozen.map(b=>b.id)]
  const [best,rot,fixed]=frozen.map(b=>b.id)
  const get=(id,m=main,k=chance,label=k===chance?'utama':'tingkat')=>
    v.find(b=>b.id===id&&b.x.minat===m&&b.x.kesediaan===k&&b.label===label).runs
  const market=(...args)=>get(...args).filter(balanced)
  const cases=(id,m=main,aid=false)=>get(id,m,chance,aid?'bantuan':'utama').filter(t=>t.scenario==='baru')
  const sorted=frozen.map(b=>b.id).sort((u,w)=>sum(a.minat,m=>passed(market(w,m))-passed(market(u,m))))
  assert.equal(sorted[0],best)
  const cutoff=intervals(sweep,best)
  assert.equal(cutoff.length,1)
  assert.deepEqual(intervals(sweep,rot),[])
  assert.deepEqual(intervals(sweep,fixed),[])
  const floor=cutoff[0]
  const point=(id,m,k)=>{
    const row=new Map()
    for(const t of sweep.find(b=>b.id===id&&b.x.minat===m).runs) if(t.kesediaan<=k) row.set(key(t,m),t)
    return [...row.values()]
  }
  for(const b of frozen) for(const m of a.minat) for(const k of a.kesediaan) {
    const rows=point(b.id,m,k).map(({kesediaan,...t})=>t)
    assert.deepEqual(rows,market(b.id,m,k))
  }
  const before=point(best,low,floor-2**-32).filter(t=>!t.sehat)
  assert.equal(before.length,1)
  const bad=before[0]
  const after=point(best,low,floor).find(t=>key(t,low)===key(bad,low))
  const at=point(best,main,floor)
  const x=frozen[0].x
  const r=market(best)
  const accounts=r.flatMap(t=>t.proyek.orang)
  const non=accounts.filter(a=>!a[1]),members=accounts.filter(a=>a[1])
  const budget=sum(r,t=>sum(Object.keys(t.team),j=>village(t,j)))
  const limit=p.sehatSebelumUji.selisihMaks*mean(p.upah[x.upah],w=>w)
  const fails=a.minat.flatMap(m=>market(best,m).filter(t=>!t.sehat))
  assert.ok(fails.every(t=>t.size==='kecil'&&!t.checks.setara&&val(t.checks).filter(Boolean).length===5))
  const example=fails[0]
  const b=example.team.Builder,u=example.team.Miner
  const perJob=(r,j,fn)=>num(sum(r,t=>fn(t,j))/sum(r,t=>t.team[j].akun))
  const bill=(t,j)=>t.purchases[j].total
  const balance=(t,j)=>t.team[j].saldo
  const pair=(id,k)=>a.minat.map(m=>passed(market(id,m,k))).join(' / ')
  const cols=[half,chance,higher,all]
  const jobs=Object.keys(p.profesi)
  const ledger=(rs,j)=>rs[0].team[j]?[pct(mean(rs,t=>sold(t,j))),perJob(rs,j,bill),perJob(rs,j,balance)].join(' · '):'profesi dihapus'
  const price=r[0].proyek.harga
  const gain=p.upah[x.upah].map(w=>Math.min(x.margin,w+x.lebih))
  const unit=x.hargaDasar*2+x.biaya
  const without=cases(best),withAid=cases(best,main,true)
  const drift=r=>pct(mean(r,t=>t.drift))
  const stress=(id,m,k)=>get(id,m).filter(t=>k==='timpang'||k==='kosong'?t.size===k:t.scenario===k)
  const checks=['Uang','Event','Pasar','Barang','Kas','Insentif']
  assert.ok(non.every(v=>v[3]===0&&v[6]>0))
  assert.ok([without,withAid].every(s=>s.filter(t=>!t.sehat).every(t=>!t.checks.setara&&val(t.checks).filter(Boolean).length===5)))
  assert.equal(passed(without),passed(withAid))
  for(const m of a.minat) {
    assert.equal(passed(market(rot,m)),passed(market(fixed,m)))
    for(const k of ['timpang','kosong']) assert.equal(passed(stress(best,m,k)),0)
    for(const k of [higher,all]) assert.equal(passed(market(best,m,k)),market(best,m,k).length)
  }
  const summary=`# Pesanan sukarela masih gagal di pasar 10 pemain

**Target kesediaan ${pct(chance,0)} belum tercapai.** H17 lolos ${n(r)} pasar saat minat latihan dan pameran ${pct(main,0)}, lalu ${n(market(best,low))} saat minat ${pct(low,0)}. Pasar 50 dan 100 pemain selalu lolos. Di pasar kecil, hanya selisih kas antarprofesi yang melampaui batas.

## Berapa banyak yang perlu bersedia?

M0 mengaitkan hadiah quest dengan belanja desa. H17 memisahkannya dan menyisakan tiga profesi. R40 mempertahankan lima profesi dengan rotasi sukarela pemain senior. R40T meniadakan rotasi.

Kolom menunjukkan peluang tiap akun bersedia membiayai desa selama ${p.pekan} pekan. Tiap sel memuat dua hasil dari ${r.length} pasar, untuk minat kegiatan ${pct(main,0)} / ${pct(low,0)}.

${table(['Rancangan',...cols.map(k=>pct(k,0))],ids.slice(1).map(id=>[id,...cols.map(k=>pair(id,k))]))}

Pada sepuluh benih baru, **${pct(Math.ceil(floor*100)/100,0)} adalah peluang terendah dalam persen bulat** yang membuat H17 lolos di semua pasar. Batas hitungnya sekitar ${pct(floor,5)}. Saat itu ${num(participants(at))} dari ${num(total(at))} pemain bersedia. Di satu pasar kecil, pemesan kelima menurunkan selisih kas dari ${num(bad.spread,2)} ke ${num(after.spread,2)} per energi, di bawah batas ${num(limit,2)}. Hasil ini hanya berlaku untuk undian yang diuji.

## Hasil saat kesediaan dan minat sama-sama ${pct(main,0)}

${table(['Model','Uang','Event','Pasar','Barang','Kas','Insentif','Quest','Saldo'],ids.map(id=>{
    const s=market(id)
    return [id,...criteria(s),quest(s),cash(s)]
  }))}

Enam angka pertama menghitung pasar yang lolos untuk perubahan jumlah uang, anggaran event, porsi perdagangan, perputaran barang, kesetaraan kas, dan laba produksi dibanding upah. Quest menunjukkan persentase target mingguan yang selesai. Saldo awal ${p.saldoLama}. A adalah pembanding tanpa pesanan desa.

---

## Yang berubah bagi pemain

Di H17, Miner memasok logam dan kristal. Alchemy memasok ekstraktan dan pengikat. Builder membeli logam dan pengikat dengan total biaya ${unit-x.biaya} lalu membuat komponen tambang atau bengkel sesuai pesanan. Harga ${unit+gain[0]}–${price} menyisakan ${gain[0]}–${gain.at(-1)} setelah bahan dan potongan. Builder menjual rata-rata **${pct(mean(r,t=>sold(t,'Builder')))}** produksinya, terendah ${pct(Math.min(...r.map(t=>sold(t,'Builder'))))}. Jasa rumah kembali, perbaikan hilang.

Tiap sel memuat **persentase laku per pasar · belanja antarpemain · saldo akhir**. Nominal per orang selama ${p.pekan} pekan pada kesediaan dan minat ${pct(main,0)}.

${table(['Profesi','A','M0','H17','R40T'],jobs.map(j=>[j,...['A','M0',best,fixed].map(id=>ledger(market(id),j))]))}

**Pemesan H17 membayar rata-rata ${num(budget/members.length/p.pekan)} per pekan untuk desa.** Saldo akhir mereka ${num(mean(members,v=>v[2]))}, dibanding ${num(mean(non,v=>v[2]))} bagi yang menolak. Semua ${non.length} pemain yang menolak berhasil berproduksi sesuai tingkat keahlian. Sebanyak ${non.filter(v=>v[4]).length} menyelesaikan sedikitnya satu quest mingguan tanpa membiayai desa. Model menempatkan pemesan di profesi yang kekurangan pembeli dan mendahulukan tingkat tinggi. Pembagian ini juga memengaruhi saldo.

## Keputusan untuk PO

Rotasi R40 tidak menambah kelulusan dibanding R40T pada kesediaan ${pct(chance,0)}. H17 membatasi energi menjadi ${x.mingguan} per pekan. Ujian akhir, boss dan Mahakarya kembali meminta beberapa pemasok. Model mencatat aktivasi spesialti tanpa menerapkan manfaatnya.

Di pasar pemula H17, penggantian potongan penjualan mengurangi penurunan uang dari ${pct(-mean(without,t=>t.drift))} ke ${pct(-mean(withAid,t=>t.drift))}. Kelulusan tetap ${n(withAid)} akibat ketimpangan kas. Saat pemain jarang mengambil upah, hanya ${n(stress(best,main,'jarang'))} pasar lolos. Pasar timpang atau tanpa Builder gagal semua.

**Pertahankan lima profesi dan uji minat membayar sebelum mengubah GDD.** H17 menghapus Blacksmith dan Jewelcraft (GAME-201/322–331). Semua kandidat mengubah alat, tahap dan pasar (GAME-163/208/231/461/547). [Log pengujian](LOG-PUTARAN.md) merinci dampak pada ujian dan kegiatan akhir (GAME-686/933–934/968–970). Seluruh rancangan masih usulan Phase 2.
`

  const scenarios=[...p.skenario.slice(1),'timpang','kosong','event biasa','event harian']
  const adverse=(id,m,k)=>k.startsWith('event')?get(id,m,chance,'event').filter(t=>
    t.scenario===(k==='event biasa'?'campuran':'harian')):stress(id,m,k)
  const rows=ids.flatMap(id=>a.minat.map(m=>({id,m,s:market(id,m)})))
  const old=controls.find(b=>b.id==='M0'&&b.x.minat===main).runs.filter(t=>t.scenario==='baru')
  const oldFail=prior.map(b=>{
    const s=b.runs
    return [pct(b.x.minat,0),n(s),...p.ukuran.map(size=>s.filter(t=>t.size===size&&!t.sehat).length),
      s.filter(t=>!t.checks.setara).length,s.filter(t=>!t.checks.barang).length]
  })
  const record=`## Bukti validasi TASK-029

Satu validasi. [Pilihan beku](beku1.json), [hasil](validasi1.json.gz), [batas](batas.json.gz), [diagnosis M0](../builder-60/kesediaan.json.gz). Peluang desa dan minat kegiatan berbeda. A tidak memakai desa. Semua pemeriksaan memakai ambang TASK-021. Angka tabel adalah hitungan pasar kecuali dinyatakan lain. Hasil dari minat berbeda dan dari pasar dengan undian yang sama saling berkaitan.

### Mengapa M0 gagal pada kesediaan 90%

Jumlah kegagalan per ukuran dan syarat di benih TASK-028. Satu pasar dapat gagal pada dua syarat sekaligus.

${table(['Minat','Lolos','10 pemain','50 pemain','100 pemain','Kas','Barang'],oldFail)}

Di pasar baru M0 dengan kesediaan penuh, ${old.filter(t=>t.checks.uang).length}/${old.length} lolos untuk uang dan ${old.filter(t=>t.checks.insentif).length}/${old.length} untuk insentif. Pada kesediaan 65%, uang lolos ${cases('M0').filter(t=>t.checks.uang).length}/${cases('M0').length} pada minat utama. Lebih sedikit kiriman berarti potongan lebih sedikit, tetapi stok dan ketimpangan kas tetap perlu diuji.

### Enam syarat pada kesediaan ${pct(chance,0)}

Kolom 10, 50 dan 100 menunjukkan banyaknya syarat yang lolos di seluruh benih ukuran itu. Masing-masing syarat perlu lulus di sepuluh benih. Enam kolom berikut menghitung kelulusan per syarat di seluruh ukuran. Saldo dan quest memakai seluruh pemain, bukan rata-rata dari persentase per pasar.

${table(['Model','Minat','10','50','100',...checks,'Lolos','Saldo','Quest'],rows.map(({id,m,s})=>
    [id,pct(m,0),...p.ukuran.map(size=>full(s.filter(t=>t.size===size))+'/6'),...criteria(s),n(s),cash(s),quest(s)]))}

Kegagalan H17 di pasar kecil. Kas per energi adalah penerimaan penjualan dikurangi semua belanja pasar dan biaya terkait, dibagi energi produksi dan jasa. Contoh benih ${example.seed}, Builder ${b.kas}/${b.energi} dan Miner ${u.kas}/${u.energi}. Selisih ${num(example.spread,2)}, lebih dari ${num(limit,2)}. Satu pemesan Builder membayar ${village(example,'Builder')} untuk desa. Dua anggota lainnya masih dapat menjual. Laba satu resep tidak menjamin kesetaraan antarprofesi.

${table(['Minat','Benih','Pemesan Miner/Alchemy/Builder','Kas Miner','Kas Alchemy','Kas Builder','Selisih'],a.minat.flatMap(m=>market(best,m).filter(t=>!t.sehat).map(t=>
    [pct(m,0),t.seed,val(t.proyek.pelanggan).join('/'),...val(t.team).map(j=>num(j.perEnergi,2)),num(t.spread,2)])))}

### Perhitungan batas bawah

Undian xorshift32 menghasilkan u per akun. Akun bersedia bila u lebih kecil daripada peluang yang diuji. Untuk N akun, urutkan u lalu jalankan nol dan setiap u + 1/2³². Itu mencakup N+1 susunan yang mungkin karena undian, urutan dan parameter lain tetap. Iris hasil semua ukuran dan kedua minat pada setiap perubahan serentak. Jumlah kasus ${p.ukuran.map(k=>sum(p.pasar[k],v=>v)+1).join(' + ')} per benih, model dan minat, total ${sum(sweep,b=>b.runs.length)}. Pemeriksa juga mencocokkan hasil lengkap dengan keempat peluang yang dijalankan langsung.

H17 lolos pada satu rentang sampai 100%. Titik pertama di kisi adalah ${floor} (peluang harus lebih besar dari ${floor-2**-32}). Di benih ${bad.seed}, ukuran ${bad.people}, minat ${pct(low,0)}, semua susunan hingga empat pemesan gagal. Lima lolos. Pada batas tersebut ada ${participants(at)} pemesan dari ${total(at)} akun, atau ${pct(participants(at)/total(at),3)}. R40 dan R40T tidak punya irisan lulus. Ini bukti untuk benih, pembagian profesi dan model beku ini saja. Peluang populasi dan jumlah pemesan aktual di satu pasar tidak dapat dipertukarkan.

### Biaya dan kegiatan

Laku rata-rata dan minimum per pasar. Belanja antarpemain mencakup jasa, tanpa potongan yang ditanggung penjual dan biaya sistem. Desa bagian dari belanja. Nominal per orang selama lima pekan. Untuk R40 transaksi mengikuti profesi aktif, sedangkan saldo mengikuti profesi akhir.

${table(['Model','Minat','Profesi','Laku','Minimum','Belanja','Desa','Saldo'],rows.flatMap(({id,m,s})=>Object.keys(s[0].team).map(j=>
    [id,pct(m,0),j,pct(mean(s,t=>sold(t,j))),pct(Math.min(...s.map(t=>sold(t,j)))),perJob(s,j,bill),perJob(s,j,village),perJob(s,j,balance)])))}

H17 pada minat utama menjual ${sum(r,t=>t.team.Builder.laku)} dari ${sum(r,t=>t.team.Builder.produksi)} unit Builder. Desa menyerap ${sum(r,t=>t.proyek.diterima.desa)} dari ${sum(r,t=>t.proyek.lunas)} kiriman semua profesi, dengan belanja ${budget}. Harga tiap komponen dasar ${x.hargaDasar}. Produksi dasar menghasilkan ${x.unitDasar} unit per energi. Pekerjaan pesanan menggunakan dua komponen dan satu energi. Pesanan desa terbuka untuk rekan seprofesi, tetapi tidak untuk diri sendiri. Prioritas menurut kas perdagangan per energi tertinggi di antara kelompok pembeli, setelah permintaan khusus. Bila tidak ada pesanan, pemain dapat mengisi stok dasar atau mengambil upah. Niat awal yang gagal tetap masuk hitungan.

Pemesan menyisihkan paling banyak ${x.cicil} × ${price} untuk antrean desa pada satu waktu jika saldo bebas masih ${p.kasRendah}. Pesanan tujuan lain dapat menambah dana tertahan. Batas pemasangan mingguan per pemesan adalah pembulatan ke atas ${x.kuota} × jumlah anggota profesi dibagi jumlah pemesannya. Dana untuk kiriman yang gagal kembali di akhir periode. Kesediaan tetap selama lima pekan walaupun saldo turun. Model belum membuktikan pemain akan membayar lagi. Urutan anggota mengutamakan tingkat tinggi, sehingga peserta dan nonpeserta bukan dua kelompok acak yang sebanding.

${table(['H17','Desa','Akun','Pernah mencapai tahap pembanding','Lulus ujian','Pernah selesai quest','Quest','Saldo'],a.minat.flatMap(m=>[0,1].map(w=>{
    const s=market(best,m).flatMap(t=>t.proyek.orang).filter(v=>v[1]===w)
    return [pct(m,0),w?'ikut':'tidak',s.length,s.filter(v=>v[6]).length,sum(s,v=>v[5]),s.filter(v=>v[4]).length,pct(mean(s,v=>v[4])/p.pekan),num(mean(s,v=>v[2]))]
  })))}

Jumlah kegiatan pada kesediaan 65%. Angka spesialti menunjukkan aktivasi, bukan manfaat. M0 hanya memesan paket pengganti. Ujian, biaya, waktu kerja dan jumlah profesi berubah bersama, sehingga selisih berikut tidak mengisolasi satu penyebab.

${table(['Model','Minat','Ujian lulus','Rumah','Spesialti aktif','Boss','Mahakarya','Pindah profesi'],rows.map(({id,m,s})=>
    [id,pct(m,0),sum(s,t=>sum(t.detail.ujian,v=>v)),sum(s,t=>t.detail.rumah),sum(s,t=>sum(val(t.detail.aktif),v=>v)),sum(s,t=>t.final.boss),sum(s,t=>t.final.karya),id===rot?sum(s,t=>t.detail.pindah):0]))}

### Pemula dan skenario buruk

Bantuan ASUMSI memakai dana quest baru senilai potongan pada lima penjualan non-dasar pertama per pekan. Semua pemain baru tetap Beginner dalam model. Kolom perubahan uang adalah rata-rata per pasar. Dana bantuan menambah uang dan berisiko disalahgunakan dengan akun tambahan. Tanpa kenaikan jumlah pasar sehat, bantuan ini belum layak dipilih.

${table(['Model','Minat','Lolos awal','Lolos dibantu','Uang awal','Uang dibantu','Bantuan per akun','Kas lolos setelah bantuan'],rows.map(({id,m})=>{
    const s=cases(id,m),h=cases(id,m,true)
    return [id,pct(m,0),n(s),n(h),drift(s),drift(h),num(sum(h,t=>t.detail.bantuan??0)/total(h),1),h.filter(t=>t.checks.setara).length]
  }))}

${table(['Skenario','Minat',...ids],scenarios.flatMap(k=>a.minat.map(m=>[k,pct(m,0),...ids.map(id=>n(adverse(id,m,k)))])))}
`
  return {summary,record}
}
