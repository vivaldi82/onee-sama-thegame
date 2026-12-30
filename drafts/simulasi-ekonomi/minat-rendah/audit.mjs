import assert from 'node:assert/strict'
import {g} from '../lanjutan/model.mjs'
import {design} from '../builder/resep.mjs'
import {a,p,rule,limit,sum,ratio} from '../bahan-mentah/rencana.mjs'
import {c} from './rencana.mjs'

const whole=v=>Number.isSafeInteger(v)&&v>=0
export function verify(t,x) {
  const {flow:f,team,goods,payments:d,baru:b}=t
  const teams=Object.values(team)
  const sink=f.pasar+f.mandiri+f.rumah+(f.praktik??0)
  const end=t.start+f.work+f.quest+f.hadiah+f.event-sink
  assert.equal(end,t.weeks.at(-1))
  assert.equal(end,sum(teams,s=>s.saldo))
  assert.ok([...Object.values(f),...t.weeks,...teams.map(s=>s.saldo)].every(whole))
  const free=t.detail.bebas??0
  assert.ok(whole(free)&&free<=d.pasarAkun+d.jasa)
  assert.equal(f.pasar,(d.pasarAkun+d.jasa-free)*x.biaya)
  assert.equal(sum(teams,s=>s.kas)+sink,0)
  assert.equal(x.mingguan??p.mingguan,p.mingguan)
  assert.equal(teams.length,Object.keys(p.profesi).length)
  const {life,p:spec}=design(x)
  for(const z of Object.values(spec.profesi)) if(z.jasa) assert.ok(life(z.umur)>=a.umurMinimum)
  if(x.exp) {
    const v=t.detail.praktik
    assert.equal(v.beli,sum(Object.values(t.aksi),z=>z.praktik))
    assert.ok(v.beli<=sum(Object.values(t.aksi),z=>z.work))
    assert.ok(v.alat<=v.beli&&whole(v.alat)&&whole(v.exp))
    assert.ok(!v.beli||v.minimum>0&&v.nilai>v.biaya+v.upah+f.praktik)
    assert.ok(f.praktik<=v.beli*c.biayaMaks)
    assert.deepEqual(v.tarif,t.weeks.map((_,i)=>{
      const growth=i&&t.start?Math.max(0,(t.weeks[i-1]-t.start)/t.start):0
      return Math.min(c.biayaMaks,x.tarif*Math.floor(growth/c.skalaUang))
    }))
  }
  assert.equal(sum(teams,s=>s.upah),f.work)
  assert.equal(sum(teams,s=>s.laku)+(b.terjual??0),d.pasarAkun)
  assert.equal(sum(Object.values(goods),line=>line[3]),d.pasarAkun)
  if(x.rekam) {
    const prices=Object.entries(t.marketData.harga)
    assert.equal(sum(prices,([k,v])=>v[2]),d.pasarAkun+d.jasa)
    for(const [k,[min,max,n,total]] of prices) {
      assert.ok(min>x.biaya&&min*n<=total&&total<=max*n)
      if(!k.startsWith('jasa/')) assert.equal(n,goods[k][3])
    }
  }
  for(const [made,used,left,sold,opening] of Object.values(goods)) {
    assert.ok([made,used,left,sold,opening].every(whole))
    assert.equal(made+opening,used+left)
    assert.ok(sold<=made+opening)
  }
  for(const [k,s] of Object.entries(b.stats)) {
    assert.equal(s.beli,sum(teams,z=>z.baru[k]))
    assert.equal(s.bayar,s.beli*x['harga'+k])
    assert.equal(s.beli+s.kosong+s.tolak+s.kas,s.cek)
    assert.ok(s.pulih<=s.pembeli && s.pembeli<=s.beli)
    if (s.beli) assert.ok(s.nilai>s.bayar && s.minimal>0 && x.barang.includes(k))
    const [made,used,left,sold,opening]=goods['baru/'+k]??[0,0,0,0,0]
    assert.equal(made,s.dibuat)
    assert.equal(sold,s.beli)
    assert.equal(used,k==='K'||k==='R'?sold:0)
    assert.equal(opening,x.penuh && k==='B'?t.people*x.maksB:0)
    assert.equal(left,opening+made-used)
    if (x.antre && k!=='K' && (x['unit'+k]??1)===1) assert.equal(made,sold)
  }
  if (b.pesanan) assert.equal(b.pesanan.masuk,b.pesanan.batal+b.pesanan.kirim)
  if (b.sumber) {
    assert.equal(f.cerita,undefined)
    const total=sum(Object.values(b.sumber),v=>v)
    assert.equal(total,b.stats.K.menang*x.jumlah)
    assert.equal(total,sum(teams,s=>s.baru.hadiah))
    assert.ok(whole(b.stats.K.nyata) && b.stats.K.nyata>=b.tersedia*(x.biaya+1))
    if (!b.tersedia) assert.equal(b.stats.K.nyata,0)
    if (x.jenis==='sendiri') for (const j of ['Miner','Alchemy','Builder']) assert.equal(team[j].baru.K,0)
    assert.equal(sum(teams,s=>s.produksi)+total+(t.detail.gabung??0)+f.hadiah/p.bonusHarian,sum(Object.values(goods),v=>v[0]))
    assert.ok(b.dipakai+b.dijual<=total && b.terjual<=b.dijual && b.tersedia<=b.dipakai)
    if(!x.jual) assert.equal(b.dijual,0)
    for(const [k,n] of Object.entries(b.sumber)) assert.ok(a.bahanK.some(i=>k===i+'/dasar') && n<=goods[k][0])
  } else {
    assert.equal(f.cerita,b.stats.K.menang*x.hadiah)
    assert.equal(f.cerita,sum(teams,s=>s.baru.hadiah))
    assert.equal(b.stats.K.nyata,f.cerita)
  }
  assert.equal(b.stats.B.nyata+(b.stats.R?.nyata??0),sum(teams,s=>s.baru.hasil))
  assert.equal(b.bonusB,sum(teams,s=>s.baru.bonus))
  assert.ok(b.bonusB<=Math.floor(b.dasarB*x.maksB/x.interval)+(b.stats.R?.beli??0))
  assert.equal(b.pekan.length,t.weeks.length)
  assert.equal(b.pekan.length,x.pekan??p.pekan)
  assert.deepEqual(b.pekan.at(-1),[b.stats.K.beli,b.stats.B.beli,b.stats.P.beli,b.penuh,team.Builder.laku,team.Builder.produksi])
  if (x.penuh) {
    assert.equal(b.penuh,t.people)
    assert.equal(b.stats.B.beli,0)
  }
  if (t.scenario==='work' || t.size==='kosong') assert.equal(sum(Object.values(b.stats),s=>s.beli),0)
  let turnover=true, failed=0
  for (const [job,s] of Object.entries(team)) {
    if (x.catatan) {
      const v=t.aksi[job]
      assert.ok(Object.values(v).every(whole))
      assert.ok(v.energi<=s.akun*t.weeks.length*(x.mingguan??p.mingguan))
      assert.ok(v.produksi>=sum(s.tahap,n=>n))
      const used=s.energi+v.work+v.pribadi+(v.praktik??0)
      assert.ok(v.energi>=used && v.energi<=used+v.akhir*p.energi)
      assert.ok(v.work*p.upah[t.wage][0]<=s.upah && s.upah<=v.work*p.upah[t.wage].at(-1))
      if (!x.proyekPribadi) assert.equal(v.pribadi,0)
    }
    const branch=p.profesi[job].cabang.every(k=>g.tahap.some(l=>goods[k+'/'+l]?.[3]>0))
    assert.equal(s.perEnergi,ratio(s.kas,s.energi))
    if (!branch || ratio(s.laku,s.produksi)<rule.lakuMin || ratio(s.tercapai,s.niat)<rule.terpenuhiMin) turnover=false
    for (const [tier,test] of Object.entries(s.uji)) {
      const r=t.rincian[job+'/'+tier]
      assert.equal(r.dibuat,r.laku+r.sisa.length)
      assert.equal(r.bruto-r.potongan,test.terima)
      const wage=p.upah[t.wage][g.keahlian.indexOf(tier)]
      const net=test.energi?(test.terima-test.biaya)/test.energi:null
      assert.equal(net,test.neto)
      const gap=test.biaya+test.energi*wage-test.terima
      if (!test.energi) assert.equal(r.tambahan,null)
      else {
        assert.ok(whole(r.tambahan) && r.tambahan<=r.sisa.length)
        const highest=r.sisa.slice().sort((a,b)=>b-a)
        const more=highest.slice(0,r.tambahan).reduce((s,n)=>s+n,0)
        assert.ok(more>gap)
        if (r.tambahan) assert.ok(more-highest[r.tambahan-1]<=gap)
      }
      if (net===null || net<=wage) failed++
    }
  }
  const incomes=teams.map(s=>s.perEnergi)
  const spread=Math.max(...incomes)-Math.min(...incomes)
  assert.equal(spread,t.spread)
  assert.equal(failed,t.failed)
  const start=t.weeks[p.pekanPembuka-1]
  assert.equal(t.drift,(end-start)/start)
  assert.equal(t.share,ratio(d.pasarOrang,d.jumlah))
  assert.equal(t.committed,sum(t.events,e=>e[2]*e[3]))
  assert.equal(f.event,sum(t.events,e=>e[1]*e[3]))
  assert.ok(f.event<=t.committed)
  const checks={uang:Math.abs(t.drift)<=rule.driftMaks,event:t.committed<=start*rule.porsiEventMaks,
    pasar:t.share>=rule.porsiPasarMin,barang:turnover,setara:spread<=limit(t),insentif:failed===0}
  assert.deepEqual(t.checks,checks)
  assert.equal(t.sehat,Object.values(checks).every(Boolean))
  if (x.catatan) {
    assert.equal(sum(Object.values(t.aksi),z=>z.akhir),t.final.boss+t.final.karya)
    if (x.proyekPribadi) assert.ok(t.detail.ilustrasi<=sum(Object.values(t.aksi),z=>z.pribadi))
  }
}
