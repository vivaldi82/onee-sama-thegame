import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {baseParams as p,g} from '../lanjutan/model.mjs'
import original from '../parameter.json' with {type:'json'}
import {a,balanced,groups,schedule,seeds,levels,freeze,sum,mean,rank} from './rencana.mjs'
import {simulate} from './model.mjs'
import {report} from './laporan.mjs'
import archive from './beku1.json' with {type:'json'}
const {frozen}=archive

const file=name=>new URL(name,import.meta.url)
const read=name=>readFileSync(file(name),'utf8').replaceAll('\r\n','\n')
const load=name=>JSON.parse(gunzipSync(readFileSync(file(name+'.json.gz'))))
const vals=Object.values
const plus=v=>v
const ratio=(n,d)=>d?n/d:0
const rule=original.ASUMSI.sehatSebelumUji
assert.deepEqual(rule,p.sehatSebelumUji)
const key=t=>t.size+'/'+t.seed
const count=t=>sum(t.proyek.orang,r=>r[1])
function audit(t,x) {
  const {flow:f,team,payments:m,detail:d,proyek:q,final:z}=t
  const jobs=x.peran==='tiga'?a.tiga:p.profesi
  const sizes=(x.peran==='tiga'?a.peran.tiga:p.pasar)[t.size]
  assert.deepEqual(Object.keys(team),Object.keys(jobs))
  assert.deepEqual(vals(team).map(v=>v.akun),sizes.map(n=>n+(t.scenario==='ganda'?p.akunTambahanPerProfesi:0)))
  assert.equal(t.people,sum(vals(team),v=>v.akun))
  assert.equal(t.owners,sum(sizes,plus))
  const end=t.weeks.at(-1),base=t.weeks[p.pekanPembuka-1]
  assert.equal(t.weeks.length,p.pekan)
  assert.ok([...vals(f),...t.weeks,...vals(team).map(j=>j.saldo)].every(v=>v>=0&&Number.isSafeInteger(v)))
  assert.equal(end,t.start+f.work+f.quest+f.hadiah+f.event-f.pasar-f.mandiri-f.rumah-(f.pindah??0))
  assert.equal(end,sum(vals(team),j=>j.saldo))
  assert.equal(f.work,sum(vals(team),j=>j.upah))
  assert.equal(sum(vals(team),j=>j.kas)+f.pasar+f.mandiri+f.rumah+(f.pindah??0),0)
  assert.equal(f.pasar,(m.pasarAkun+m.jasa)*x.biaya)
  assert.equal(sum(vals(team),j=>j.laku)+t.marketData.soldOpening,m.pasarAkun)
  assert.equal(sum(vals(t.goods),row=>row[3]),m.pasarAkun)
  for(const [made,used,left,sold,initial] of vals(t.goods)) {
    assert.equal(made+initial-used,left)
    assert.ok(left>=0&&used>=0&&sold>=0&&sold<=made+initial)
  }
  assert.equal(z.sisa,d.musim*x.langkaMusim+z.quest*p.akhir.langkaQuest+z.menang*p.akhir.langkaBoss-z.karya*p.akhir.perKarya)
  assert.ok(z.sisa>=0&&z.menang<=z.boss&&z.boss<=z.minatBoss&&z.karya<=z.minatKarya)
  assert.equal(t.committed,sum(t.events,e=>e[2]*e[3]))
  assert.equal(f.event,sum(t.events,e=>e[1]*e[3]))
  assert.ok(f.event<=t.committed&&t.events.every(([,n,k,v])=>n<=k&&k*v<=x.batas))
  assert.equal(t.drift,(end-base)/base)
  assert.equal(t.share,ratio(m.pasarOrang,m.jumlah))
  const wages=p.upah[x.upah],cash=[]
  let goods=true,failed=0,pairs=0
  for(const [j,v] of Object.entries(team)) {
    cash.push(ratio(v.kas,v.energi))
    const branches=jobs[j].cabang.every(i=>g.tahap.some(l=>t.goods[i+'/'+l]?.[3]>0))
    goods&&=branches&&ratio(v.laku,v.produksi)>=rule.lakuMin&&ratio(v.tercapai,v.niat)>=rule.terpenuhiMin
    for(const [grade,b] of Object.entries(v.uji)) {
      const row=t.rincian[j+'/'+grade]
      assert.equal(b.terima,row.bruto-row.potongan)
      assert.equal(row.dibuat,row.laku+row.sisa.length)
      assert.ok(Math.abs(b.biaya-row.bahan-row.alat)<1e-7)
      assert.equal(b.neto,b.energi?(b.terima-b.biaya)/b.energi:null)
      if(b.neto===null||b.neto<=wages[g.keahlian.indexOf(grade)]) failed++
      pairs++
    }
  }
  assert.equal(pairs,t.pairs)
  assert.equal(failed,t.failed)
  assert.equal(t.spread,Math.max(...cash)-Math.min(...cash))
  assert.deepEqual(t.checks,{
    uang:Math.abs(t.drift)<=rule.driftMaks,event:t.committed<=rule.porsiEventMaks*base,
    pasar:t.share>=rule.porsiPasarMin,barang:goods,
    setara:t.spread<=rule.selisihMaks*mean(wages,plus),insentif:failed===0
  })
  assert.equal(t.sehat,vals(t.checks).every(Boolean))
  if(x.bantuan) {
    assert.ok((d.bantuan??0)<=t.people*p.pekan*a.bantuan.maksPerPekan*a.bantuan.perPenjualan)
    assert.equal(f.quest,t.people*sum(p.langkahQuest,plus)+(d.bantuan??0))
  }
  if(!q) return
  assert.equal(q.diminta,q.lunas+q.batal)
  assert.equal(q.lunas,sum(vals(q.diterima),plus))
  assert.equal(q.harga,x.hargaDasar*2+x.biaya+x.margin)
  assert.equal(t.trials.beli,(q.diterima.latihan??0)+(q.diterima.pameran??0))
  assert.ok(t.trials.manfaat+1e-8>=t.trials.harga)
  if(!x.bursa) return
  assert.equal(m.pasarAkun,3*q.lunas+2*d.rumah)
  assert.equal(m.jasa,d.rumah)
  assert.equal(f.rumah,d.rumah*x.biayaRumah)
  assert.equal(f.pindah??0,d.pindah*(x.pindah??0))
  assert.equal(q.lunas,sum(vals(team),j=>j.tercapai)+(q.diterima.spesial??0))
  assert.equal(q.orang.length,t.people)
  assert.equal(sum(q.orang,r=>r[2]),end)
  assert.equal(sum(q.orang,r=>r[3]),q.diterima.desa??0)
  assert.equal(sum(q.orang,r=>r[4]),z.quest)
  assert.equal(sum(q.orang,r=>r[5]),sum(d.ujian,plus))
  assert.ok(q.orang.every(r=>r[2]>=0&&(r[1]||!r[3])))
  assert.equal(sum(vals(q.pelanggan),plus),count(t))
  assert.equal(sum(vals(t.diagnosis),r=>r.laku),team.Builder.laku)
  assert.equal(sum(vals(t.diagnosis),r=>r.dibuat),team.Builder.produksi)
  assert.equal(z.habis,(z.boss+z.karya)*Object.keys(jobs).length)
}

function check(name,raw,training=false) {
  const plan=schedule(name,training?null:frozen)
  assert.deepEqual(raw.map(({runs,...v})=>v),plan.flatMap(([label,list])=>list.map(v=>({label,...v}))))
  for(const {runs,x,label} of raw) {
    let i=0
    for(const market of plan.find(row=>row[0]===label)[2]) for(const seed of seeds(training?0:1)) {
      const points=label==='batas'?levels(market.size,seed):[x.kesediaan]
      for(const [n,k] of points.entries()) {
        const t=runs[i++]
        assert.equal(t.seed,seed)
        assert.equal(t.scenario,market.scenario)
        assert.equal(t.size,market.size)
        if(label==='batas') {
          assert.equal(t.kesediaan,k)
          assert.equal(count(t),n)
        }
        audit(t,x)
      }
    }
    assert.equal(i,runs.length)
  }
  return sum(raw,b=>b.runs.length)
}

let train=0
for(const name of Object.keys(groups)) {
  const raw=load(name)
  train+=check(name,raw,true)
  const {id,main,other}=rank(raw)[0]
  console.log(name,id,main,other)
}
assert.deepEqual(frozen,freeze(load('rotasi'),load('harga')))
const validation=load('validasi1')
const tests=check('validasi1',validation)
const sweep=load('batas')
const limits=check('batas',sweep)
const controls=load('../builder-60/validasi1').filter(b=>b.label==='utama'&&['A','M0'].includes(b.id))
const prior=load('../builder-60/kesediaan').filter(b=>b.x.kesediaan===0.9)
let repeat=0
for(const b of [...controls,...prior,...load('harga').filter(b=>b.id==='H17')]) {
  for(const r of b.runs.filter(balanced)) {
    assert.equal(JSON.stringify(simulate({...r,x:b.x})),JSON.stringify(r))
    repeat++
  }
}
console.log({train,tests,limits,repeat})
const {summary,record}=report(validation,sweep,prior,controls,frozen)
const marker='## Bukti validasi TASK-029'
const before=read('LOG-PUTARAN.md').split(marker)[0].trimEnd()
const output={'HASIL-AKHIR.md':summary,'LOG-PUTARAN.md':before+'\n\n'+record}
for(const [name,value] of Object.entries(output)) {
  if(process.argv.includes('--tulis')) writeFileSync(file(name),value)
  assert.ok(read(name)===value,'Angka atau teks berbeda di '+name)
}
console.log('PASS. Susunan pemesan, ambang, neraca, pembekuan, kontrol, log dan ringkasan cocok.')
