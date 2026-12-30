import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {baseParams as p,g,jobs} from '../lanjutan/model.mjs'
import {design} from '../builder/resep.mjs'
import {groups,schedule,seeds,sum,mean,rank,a,balanced} from './rencana.mjs'
import {report} from './laporan.mjs'

const file=name=>new URL(name,import.meta.url)
const read=name=>JSON.parse(gunzipSync(readFileSync(file(name+'.json.gz'))))
const limits=p.sehatSebelumUji
const ratio=(n,d)=>d ? n/d : 0
const values=obj=>Object.values(obj)
const entries=obj=>Object.entries(obj)
const total=obj=>sum(values(obj),v=>v)
const id=t=>[t.size,t.scenario,t.seed].join('/')
function checkTrade(t,x) {
  const {flow:f,payments:m,team}=t
  assert.equal(sum(jobs,j=>team[j].kas)+f.pasar+f.mandiri+f.rumah,0)
  assert.equal(f.pasar,(m.pasarAkun+m.jasa)*x.biaya)
  assert.ok(m.pasarOrang<=m.pasarAkun)
  assert.equal(sum(values(team),j=>j.upah),f.work)
  assert.equal(sum(values(t.diagnosis),r=>r.dibuat),team.Builder.produksi)
  assert.equal(sum(values(t.diagnosis),r=>r.laku),team.Builder.laku)
  for (const [k,d] of entries(t.diagnosis)) {
    assert.equal(total(d.pembeli),d.laku)
    assert.equal(sum(values(d.tingkat),v=>v[0]),d.dibuat)
    assert.equal(sum(values(d.tingkat),v=>v[1]),d.laku)
    assert.equal(d.laku,t.goods[k]?.[3]??0)
    assert.ok(d.dibuat>=d.laku+d.akhir)
  }
  if (t.scenario==='work') assert.equal(m.pasarAkun+m.jasa+t.flow.event+values(t.goods).length,0)
  if (!x.proyek) return
  const q=t.proyek
  assert.equal(q.harga,x.margin+x.biaya+2*x.hargaDasar)
  assert.equal(q.diminta,q.lunas+q.batal)
  assert.equal(q.lunas,total(q.diterima))
  assert.equal(q.lunas,sum(values(team),j=>j.tercapai))
  assert.equal(m.pasarAkun,3*q.lunas)
  assert.equal(m.jasa,0)
  assert.equal(t.trials.beli,(q.diterima.latihan??0)+(q.diterima.pameran??0))
  assert.equal(t.trials.harga,t.trials.beli*q.harga)
  assert.ok(t.trials.manfaat+1e-8>=t.trials.harga)
  assert.equal(t.trials.skor,(q.diterima.pameran??0)*(x.pameran+x.bahan))
  assert.equal(t.trials.bonusEXP,(q.diterima.latihan??0)*x.latihan)
  assert.equal(t.final.boss,q.diterima.boss??0)
  assert.equal(t.final.karya,q.diterima.karya??0)
  assert.equal(t.detail.rumah,q.diterima.rumah??0)
  assert.ok(t.final.quest*(x.papan?x.kuota:x.paket)<=(q.diterima.desa??q.diterima.mingguan??0))
  for (const j of jobs) {
    const s=team[j]
    assert.equal(s.tahap[0]*x.unitDasar+s.tercapai,s.produksi)
    assert.equal(s.energi,sum(s.tahap,n=>n)*p.energi)
    assert.equal(s.tercapai,sum(s.tahap.slice(1),n=>n))
    assert.equal(t.purchases[j].total,total(q.belanja[j])+s.tercapai*2*x.hargaDasar)
    assert.equal(s.kas,s.tercapai*(q.harga-x.biaya)+(s.laku-s.tercapai)*(x.hargaDasar-x.biaya)-t.purchases[j].total)
    for (const test of values(s.uji)) if (test.energi) assert.equal(test.neto,x.margin/p.energi)
  }
}
function check(name,raw,frozen) {
  const order=schedule(name,frozen)
  assert.deepEqual(raw.map(({runs,...b})=>b),order.flatMap(([label,variants])=>variants.map(b=>({label,...b}))))
  for (const {label,x,runs} of raw) {
    const markets=order.find(b=>b[0]===label)[2]
    assert.deepEqual(runs.map(id),markets.flatMap(s=>seeds(frozen?1:0).map(seed=>id({...s,seed}))))
    const {p:model,supplier,structure}=design(x)
    const specs=model.profesi, jobs=Object.keys(specs)
    for (const t of runs) {
      const sizes=model.pasar[t.size]
      assert.deepEqual(Object.values(t.team).map(j=>j.akun),sizes.map(n=>n+(t.scenario==='ganda'?p.akunTambahanPerProfesi:0)))
      assert.equal(t.people,sum(Object.values(t.team),j=>j.akun))
      if (!x.proyek && t.size==='kosong') {
        assert.equal(t.team[x.induk??'Builder'].akun,0)
        assert.equal(t.final.boss+t.final.karya,0)
        assert.equal(sum(Object.values(t.team),j=>sum(j.tahap.slice(2),v=>v)),0)
      }
      assert.equal(t.weeks.length,x.pekan??p.pekan)
      assert.deepEqual(Object.keys(t.team),Object.keys(specs))
      assert.equal(t.owners,sum(p.pasar[t.size],n=>n))
      if (t.marketData) {
        assert.ok(t.marketData.minGain===null || t.marketData.minGain>0)
        assert.equal(sum(Object.values(t.team),j=>j.laku)+t.marketData.soldOpening,t.payments.pasarAkun)
      }
      const f = t.flow
      const end = t.weeks.at(-1)
      const base = t.weeks[p.pekanPembuka-1]
      assert.equal(end,t.start+f.work+f.quest+f.hadiah+f.event-f.pasar-f.mandiri-(f.rumah??0))
      assert.equal(end,sum(Object.values(t.team),j => j.saldo))
      assert.equal(t.drift,(end-base)/base)
      assert.equal(t.share,ratio(t.payments.pasarOrang,t.payments.jumlah))
      assert.equal(t.cap,x.batas ?? p.ujiLanjutan.batas)
      assert.equal(t.fee,x.biaya ?? p.ujiLanjutan.biaya)
      assert.equal(t.wage,x.upah ?? p.ujiLanjutan.upah)
      assert.equal(t.committed,sum(t.events,e=>(e[2]??p.kuota)*(e[3]??Math.floor(t.cap/p.kuota))))
      assert.equal(f.event,sum(t.events,e=>e[1]*(e[3]??Math.floor(t.cap/p.kuota))))
      for (const [,n,slots=p.kuota,reward=Math.floor(t.cap/p.kuota)] of t.events) {
        assert.ok(n<=slots && slots<=p.kuota && slots*reward<=t.cap)
      }
      assert.ok(f.event<=t.committed && t.committed<=t.events.length*t.cap)
      for (const [made,used,left,sold,initial=0] of Object.values(t.goods)) {
        assert.equal(made+initial-used,left)
        assert.ok(left>=0 && used>=0 && sold>=0 && sold<=made+initial)
      }
      assert.equal(sum(Object.values(t.goods),a => a[3]),t.payments.pasarAkun)
      const z = t.final
      assert.equal(z.sisa,(t.detail?.musim??0)*(x.langkaMusim??0)+z.quest*(x.langkaQuest??p.akhir.langkaQuest)+z.menang*(x.langkaBoss??p.akhir.langkaBoss)-z.karya*(x.perKarya??p.akhir.perKarya))
      assert.ok(z.sisa>=0 && z.boss<=z.minatBoss && z.karya<=z.minatKarya && z.menang<=z.boss)
      const wages = p.upah[t.wage]
      let defects=0
      let goods = true, failed = 0, pairs = 0
      const cash = []
      for (const job of Object.keys(specs)) {
        const j = t.team[job]
        cash.push(ratio(j.kas,j.energi))
        const branch = specs[job].cabang.every(item => g.tahap.some(stage => t.goods[item+'/'+stage]?.[3]>0))
        defects+=Number(!branch)+Number(ratio(j.laku,j.produksi)<limits.lakuMin)+Number(ratio(j.tercapai,j.niat)<limits.terpenuhiMin)
        goods &&= branch && ratio(j.laku,j.produksi)>=limits.lakuMin && ratio(j.tercapai,j.niat)>=limits.terpenuhiMin
        for (const [key,v] of Object.entries(j.uji)) {
          const profit = v.energi ? (v.terima-v.biaya)/v.energi : null
          assert.equal(v.neto,profit)
          const row=t.rincian[job+'/'+key]
          assert.ok(Math.abs(row.bahan+row.alat-v.biaya)<1e-7)
          assert.equal(row.bruto-row.potongan,v.terima)
          assert.equal(row.potongan,row.laku*t.fee)
          assert.equal(row.dibuat,row.laku+row.sisa.length)
          assert.ok(row.pesanan<=row.laku && row.sisa.every(n=>n>0))
          const target=v.biaya+v.energi*wages[g.keahlian.indexOf(key)]
          if (!v.energi) assert.equal(row.tambahan,null)
          else {
            const prices=row.sisa.slice().sort((a,b)=>b-a)
            const gross=v.terima+sum(prices.slice(0,row.tambahan),n=>n)
            assert.ok(gross>target && (!row.tambahan || gross-prices[row.tambahan-1]<=target))
          }
          pairs++
          if (profit===null || profit<=wages[g.keahlian.indexOf(key)]) failed++
        }
      }
      assert.equal(t.pairs,pairs)
      assert.equal(t.failed,failed)
      assert.equal(t.spread,Math.max(...cash)-Math.min(...cash))
      assert.deepEqual(t.checks,{
        uang: Math.abs(t.drift)<=limits.driftMaks, event:t.committed<=base*limits.porsiEventMaks,
        pasar:t.share>=limits.porsiPasarMin, barang:goods,
        setara:t.spread<=limits.selisihMaks*mean(wages,v=>v),insentif:failed===0
      })
      assert.equal(t.defects,defects)
      const tolerance=limits.selisihMaks*mean(wages,v=>v)
      assert.equal(t.penalty,mean([+!t.checks.uang,+!t.checks.event,+!t.checks.pasar,defects/(3*jobs.length),
        t.checks.setara?0:1-tolerance/t.spread,failed/pairs],v=>v))
      assert.equal(t.sehat,Object.values(t.checks).every(Boolean))
      if (!x.proyek) {
        const v=t.trials
        assert.equal(v.buku.length,v.beli)
        assert.equal(v.beli,sum(Object.entries(t.goods),([k,r])=>k.endsWith('/L3') && supplier[k.split('/')[0]].jasa ? r[3] : 0))
        assert.equal(sum(v.buku,b=>b.hits),v.pakai)
        assert.equal(sum(v.buku,b=>b.paid),v.harga+v.rawat)
        assert.equal(v.pulih,v.buku.filter(b=>b.value>=b.paid).length)
        assert.ok(Math.abs(sum(v.buku,b=>b.value)-v.manfaat)<1e-6)
        for (const b of v.buku) {
          const s=supplier[b.item]
          assert.ok(s.jasa>0 && b.hits>0 && b.uses>=1 && b.uses<=t.demandFloor.capacity)
          const n=s.umur
          assert.ok(b.uses<=(n+1)*2)
          const upkeep=Number(b.uses>n)*x.biayaMandiri+Number(b.uses>n+1)*s.jasa+Number(b.uses>2*n+1)*x.biayaMandiri
          assert.equal(b.upkeep,upkeep)
          assert.ok(b.benefit*b.uses>=b.price+upkeep && b.price>0 && b.value>=0)
        }
        assert.equal(v.pakai,t.detail.pakai.rutin??0)
        assert.equal(v.habis,t.detail.pakai.pameran??0)
        if (!x.minat || !(x.album||x.latihan||x.pameran)) assert.equal(v.beli,0)
        if (!x.latihan) assert.equal(v.bonusEXP,0)
        if (!x.pameran) assert.equal(v.skor+v.habis,0)
        if (x.pameran!==undefined && !x.latihan) assert.ok(v.habis>=v.pakai)
      }
      checkTrade(t,x)
      const d=t.detail
      assert.equal(d.pesan,d.bayar+d.kembali)
      assert.equal(f.rumah,x.proyek ? 0 : d.rumah*x.biayaRumah)
      const top=Object.entries(t.goods).filter(([k])=>k.endsWith('/L3')).map(([,v])=>v)
      assert.equal(sum(top,a=>a[1]),sum(Object.values(d.pakai),n=>n)-d.aus+d.rusak+d.gabung*x.unitGabung)
      assert.equal(sum(top,a=>a[0])-d.gabung,sum(Object.values(t.need),v=>v.produksi))
      assert.equal(sum(top,a=>a[3]),sum(Object.values(t.need),v=>v.laku))
      assert.equal(sum(Object.values(d.aktif),n=>n),sum(Object.entries(t.goods),([k,v])=>k.startsWith('spesial/')?v[1]:0))
      for (const [job,v] of Object.entries(t.need)) {
        const team=t.team[job]
        let extra=0
        for (const [tier,group] of Object.entries(v.groups)) {
          const test=team.uji[tier]
          const target=test.biaya+test.energi*wages[g.keahlian.indexOf(tier)]
          let net=test.terima
          let n=0
          for (const price of group.prices) if (net<=target) {net+=price;n++}
          assert.equal(group.extra,n)
          assert.equal(group.possible,net>target)
          extra+=n
        }
        assert.equal(v.additional,Math.max(extra,Math.ceil(limits.lakuMin*team.produksi)-team.laku))
        assert.equal(v.niat,Math.max(0,Math.ceil(limits.terpenuhiMin*team.niat)-team.tercapai))
      }
      const h=t.demandFloor
      const rows=Object.values(t.need)
      assert.equal(h.capacity,(Math.max(specs.Blacksmith.umur,structure.umur)+p.alat.jatahMandiri*p.alat.tambahanMandiri)*(1+p.alat.jatahProfesi))
      assert.equal(h.minimum,Math.max(sum(rows,v=>v.laku+v.additional),sum(rows,v=>v.laku)+(h.transfer??0)))
      assert.equal(h.tools+h.items+(h.campuran??0),sum(rows,v=>v.laku+v.additional))
    }
  }
}


const diagnosis=read('diagnosis')
const prior=read('../builder/penalaan').filter(b=>b.id==='A')
for (const b of diagnosis) {
  const old=prior.find(c=>c.x.minat===b.x.minat)
  assert.deepEqual(b.x,old.x)
  assert.deepEqual(b.runs.map(({diagnosis,purchases,usage,...r})=>r),old.runs)
  for (const t of b.runs) {
    for (const [k,r] of entries(t.rincian)) assert.equal(total(t.usage[k]??{}),r.laku)
    for (const k in t.diagnosis) assert.ok(ceiling(t,k)>=t.diagnosis[k].laku)
  }
}
function ceiling(t,k) {
  const d=t.diagnosis[k]
  return Math.min(d.dibuat,k.startsWith('spesial/') ? (d.diminati??0) : d.pencari+(t.goods[k]?.[1]??0))
}
const {group,frozen}=JSON.parse(readFileSync(file('beku1.json')))
assert.equal(group,'murah')
const summary=[]
let count=0
for (const name of Object.keys(groups)) {
  const raw=read(name)
  check(name,raw)
  const list=rank(raw)
  if (group===name) assert.deepEqual(frozen,list.slice(0,3))
  const n=sum(raw,b=>b.runs.length)
  if (name!=='diagnosis') count+=n
  const best=list[0]
  summary.push([name,list.length,n,list.filter(c=>c.total===2*p.ukuran.length*p.benih.length).length,best.id,best.main,best.other,best.sales])
}
const valid=read('validasi1'), sensitivity=read('kesediaan')
check('validasi1',valid,frozen)
check('kesediaan',sensitivity,frozen)
console.log('PASS',sum(diagnosis,b=>b.runs.length),'diagnosis,',count,'penalaan,',sum(valid,b=>b.runs.length),'validasi,',sum(sensitivity,b=>b.runs.length),'kepekaan. Kontrol A, benih, ambang, pemilihan, neraca, pesanan, enam syarat.')
report({diagnosis,valid,frozen,sensitivity,summary,ceiling})
