import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {g} from '../lanjutan/model.mjs'
import {design} from '../builder/resep.mjs'
import {a,p,groups,oldGroups,rule,main,rank,schedule,pass,limit,sum,ratio,freeze,profit,match,warning} from './rencana.mjs'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'

const file=name=>new URL(name,import.meta.url)
const load=name=>JSON.parse(gunzipSync(readFileSync(file(name+'.json.gz'))))
const whole=v=>Number.isSafeInteger(v)&&v>=0
function verify(t,x) {
  const {flow:f,team,goods,payments:d,baru:b}=t
  const teams=Object.values(team)
  const end=t.start+f.work+f.quest+f.hadiah+f.event+(f.cerita??0)-f.pasar-f.mandiri-f.rumah
  assert.equal(end,t.weeks.at(-1))
  assert.equal(end,sum(teams,s=>s.saldo))
  assert.ok([...Object.values(f),...t.weeks,...teams.map(s=>s.saldo)].every(whole))
  assert.equal(f.pasar,(d.pasarAkun+d.jasa)*x.biaya)
  assert.equal(sum(teams,s=>s.kas)+f.pasar+f.mandiri+f.rumah,0)
  assert.equal(sum(teams,s=>s.upah),f.work)
  assert.equal(sum(teams,s=>s.laku)+(b.terjual??0),d.pasarAkun)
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
      assert.ok(v.energi>=s.energi+v.work+v.pribadi)
      assert.ok(v.energi<=s.energi+v.work+v.pribadi+v.akhir*p.energi)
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

const counts={},training=[]
const output={training,counts,rounds:[],tables:{}}
const controls=load('awal').filter(b=>b.id==='A').flatMap(b=>b.runs.filter(main))
const added={counts:{},tables:{},rounds:[],samples:{}}
const stages=[...oldGroups,...a.validasi.flatMap((_,i)=>['validasi','urai','panjang'].map(k=>k+'-'+(i+1)))]
const later=Object.keys(groups).filter(k=>!oldGroups.includes(k))
const current=[4,5]
stages.push('rekam-3',...later,...current.flatMap(n=>['validasi','urai','panjang','peka','asal'].map(k=>k+'-'+n)))
if(process.argv.includes('--ulang')) for (const stage of stages) {
  execFileSync(process.execPath,[fileURLToPath(file('simulasi.mjs')),stage,'--cocok'],{stdio:'inherit',windowsHide:true})
}
for(const stage of stages) {
  const [name,num]=stage.split('-')
  const recent=later.includes(name)||name==='rekam'||current.includes(+num)
  const dest=recent?added:output
  const raw=load(stage)
  const frozen=num?JSON.parse(readFileSync(file('beku-'+num+'.json'))):undefined
  if(name==='validasi') {
    assert.deepEqual(frozen,freeze(num-1,load))
    assert.ok(frozen.length>0 && frozen.length<=3)
    dest.rounds.push({frozen,raw})
    if (recent) assert.equal(frozen[0].x.mingguan,p.mingguan)
  }
  const {cases,seeds}=schedule(name,frozen,num-1)
  assert.equal(raw.length,cases.length)
  dest.counts[stage]=0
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
      dest.counts[stage]++
    }
  }
  if (name==='rekam') {
    for (const b of raw) {
      const prior=output.rounds[num-1].raw.find(r=>r.id===b.id && r.label==='utama' && r.x.minat===b.x.minat)
      assert.deepEqual(b.runs.map(({aksi,...t})=>t),prior.runs.filter(t=>t.scenario==='campuran' && p.ukuran.includes(t.size)))
    }
    added.rekam=raw
    continue
  }
  if (name==='asal') {
    const long=dest.rounds.at(-1).panjang
    for (const [i,b] of raw.entries()) for (const [j,t] of b.runs.entries()) {
      const {lakuBaru,...other}=t.detail
      assert.deepEqual({...t,detail:other},long[i].runs[j])
      const [,,,,sold,made]=t.baru.pekan.at(-1-p.pekan)
      assert.ok(whole(lakuBaru) && lakuBaru<=t.team.Builder.produksi-made)
      assert.ok(lakuBaru<=t.team.Builder.laku-sold && lakuBaru>=t.team.Builder.laku-made)
    }
  }
  if (!groups[name]) {dest.rounds.at(-1)[name]=raw;continue}
  const list=rank(raw,controls)
  for(const item of list) {
    const runs=raw.filter(b=>b.id===item.id).flatMap(b=>b.runs.filter(main))
    const checks=Object.keys(runs[0].checks)
    for (const k of checks) item[k]=pass(runs,t=>t.checks[k])
    item.laba=pass(runs,profit)
    item.jual=pass(runs,(t,i)=>match(t,controls[i]))
    item.risiko=pass(runs,warning)
    item.dua=pass(runs,(t,i)=>profit(t)&&match(t,controls[i]))
    item.kompromi=pass(runs,t=>t.checks.setara && t.checks.insentif)
    item.total=runs.length
  }
  dest.tables[name]=list
  if (recent) {
    const ids=name==='energi'?list.map(i=>i.id):[list[0].id]
    for(const id of ids) added.samples[id]=raw.filter(b=>b.id===id).flatMap(b=>b.runs.filter(main))
  } else if(name!=='awal') training.push(...list)
}
console.log('PASS',counts,'pilihan',training.length,'sehat',sum(training,r=>r.sehat))
for(const {raw} of output.rounds) for (const row of raw.filter(r=>r.label==='tanpa' && r.x.minat===a.minat[0])) {
  assert.deepEqual(row.runs,raw.find(b=>b.label==='tanpa' && b.id===row.id && b.x.minat===a.minat[1]).runs)
}
for(const {urai,validasi,frozen} of [...output.rounds,...added.rounds]) for(const row of urai.filter(b=>b.id==='KBP')) {
  const full=validasi.find(b=>b.label==='utama' && b.id===frozen[0].id && b.x.minat===row.x.minat)
  assert.deepEqual(row.runs,full.runs.filter(t=>t.scenario==='campuran' && p.ukuran.includes(t.size)))
}
const {evidence}=await import('./laporan.mjs')
const {morning}=await import('./pagi.mjs')
const full=morning(added)
console.log('PASS sesi kedua',added.counts)
for (const [name,body] of [['HASIL-BAHAN-MENTAH.md',full.report],['LOG-PUTARAN.md',evidence(output)+'\n'+full.evidence]]) {
  const suffix=name.startsWith('LOG')
  const old=()=>readFileSync(file(name),'utf8').replaceAll('\r','')
  if (process.argv.includes('--tulis')) {
    const pre=suffix?old().split('## Bukti dari arsip')[0].trimEnd()+'\n\n':''
    writeFileSync(file(name),pre+body)
  }
  assert.equal(suffix?old().slice(old().indexOf('## Bukti dari arsip')):old(),body,name)
}
console.log('PASS jadwal, pembekuan, neraca, pembelian, enam syarat, laporan PO dan tabel bukti.')
