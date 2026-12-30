import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {g} from '../lanjutan/model.mjs'
import {design} from '../builder/resep.mjs'
import {a,p,groups,rule,main,rank,compare,schedule,pass,limit,sum,ratio} from './rencana.mjs'
import frozen from './beku.json' with {type:'json'}

const file=name=>new URL(name,import.meta.url)
const load=name=>JSON.parse(gunzipSync(readFileSync(file(name+'.json.gz'))))
const whole=v=>Number.isSafeInteger(v)&&v>=0
function verify(t,x) {
  const {flow:f,team,goods,payments:d,baru:b}=t
  const teams=Object.values(team)
  const end=t.start+f.work+f.quest+f.hadiah+f.event+f.cerita-f.pasar-f.mandiri-f.rumah
  assert.equal(end,t.weeks.at(-1))
  assert.equal(end,sum(teams,s=>s.saldo))
  assert.ok([...Object.values(f),...t.weeks,...teams.map(s=>s.saldo)].every(whole))
  assert.equal(f.pasar,(d.pasarAkun+d.jasa)*x.biaya)
  assert.equal(sum(teams,s=>s.kas)+f.pasar+f.mandiri+f.rumah,0)
  assert.equal(sum(teams,s=>s.upah),f.work)
  assert.equal(sum(teams,s=>s.laku),d.pasarAkun)
  assert.equal(sum(Object.values(goods),line=>line[3]),d.pasarAkun)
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
    assert.equal(used,k==='K'?sold:0)
    assert.equal(opening,x.penuh && k==='B'?t.people*x.maksB:0)
    assert.equal(left,opening+made-used)
    if (x.antre && k!=='K') assert.equal(made,sold)
  }
  if (b.pesanan) assert.equal(b.pesanan.masuk,b.pesanan.batal+b.pesanan.kirim)
  assert.equal(f.cerita,b.stats.K.menang*x.hadiah)
  assert.equal(f.cerita,sum(teams,s=>s.baru.hadiah))
  assert.equal(b.stats.K.nyata,f.cerita)
  assert.equal(b.stats.B.nyata,sum(teams,s=>s.baru.hasil))
  assert.equal(b.bonusB,sum(teams,s=>s.baru.bonus))
  assert.ok(b.bonusB<=Math.floor(b.dasarB*x.maksB/x.interval))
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
}

const counts={},winners=[],training=[]
const output={}
for(const name of [...Object.keys(groups),'validasi','urai','panjang']) {
  const raw=load(name)
  const {cases,seeds}=schedule(name,frozen)
  assert.equal(raw.length,cases.length)
  counts[name]=0
  for (const [i,row] of raw.entries()) {
    const {markets,...expected}=cases[i]
    const {runs,...actual}=row
    assert.deepEqual(actual,expected)
    const {p:spec,life}=design(row.x)
    assert.equal(Object.keys(spec.profesi).length,5)
    for (const s of Object.values(spec.profesi)) if (s.jasa) assert.ok(life(s.umur)>=a.umurMinimum)
    assert.equal(markets.length*seeds.length,runs.length)
    let j=0
    for (const market of markets) for (const seed of seeds) {
      const t=runs[j++]
      assert.deepEqual([t.scenario,t.size,t.seed],[market.scenario,market.size,seed])
      verify(t,row.x)
      counts[name]++
    }
  }
  if (!groups[name]) {output[name]=raw; continue}
  const best=rank(raw)[0]
  if (name!=='ide') winners.push(best)
  const rows=raw.flatMap(b=>b.runs.filter(main).map(t=>({minat:b.x.minat,failed:t.failed,checks:t.checks,ok:t.sehat})))
  training.push(...rows)
}
assert.deepEqual(winners.sort(compare).slice(0,3),frozen)
const low=training.filter(r=>r.minat===a.minat[1])
console.log('PASS',counts,'utama',training.length,'sehat',pass(training,r=>r.ok),'minat rendah',low.length,'gagal minimal',Math.min(...low.map(t=>t.failed)))
for (const row of output.validasi.filter(r=>r.label==='tanpa' && r.x.minat===a.minat[0])) {
  assert.deepEqual(row.runs,output.validasi.find(b=>b.label==='tanpa' && b.id===row.id && b.x.minat===a.minat[1]).runs)
}
for(const row of output.urai.filter(b=>b.id==='KBP')) {
  const full=output.validasi.find(b=>b.label==='utama' && b.id===frozen[0].id && b.x.minat===row.x.minat)
  assert.deepEqual(row.runs,full.runs.filter(t=>t.scenario==='campuran' && p.ukuran.includes(t.size)))
}
const {report,evidence}=await import('./laporan.mjs')
for (const [name,body] of [['HASIL-BARANG-BUILDER.md',report(output)],['LOG-PUTARAN.md',evidence(output,counts,training)]]) {
  const suffix=name.startsWith('LOG')
  const old=()=>readFileSync(file(name),'utf8').replaceAll('\r','')
  if (process.argv.includes('--tulis')) {
    const pre=suffix?old().split('## Bukti dari arsip')[0].trimEnd()+'\n\n':''
    writeFileSync(file(name),pre+body)
  }
  assert.equal(suffix?old().slice(old().indexOf('## Bukti dari arsip')):old(),body,name)
}
console.log('PASS jadwal, pembekuan, neraca, pembelian, enam syarat, laporan PO dan tabel bukti.')
