import assert from 'node:assert/strict'
import settings from '../kegiatan/parameter.json' with {type:'json'}

export function projects({p,x,g,jobs,team,market,created,removed,detail,final,diagnosis,trials,
  rng,draw,spend,work,buy,change,account,mint,used,key,wages,people,join}) {
  const byJob=fn=>Object.fromEntries(jobs.map(j=>[j,fn(j)]))
  const owner=Object.fromEntries(jobs.flatMap(j=>p.profesi[j].cabang.map(i=>[i,j])))
  const inputs=byJob(j=>{
    const s=p.profesi[j]
    return [...Object.keys(s.bahan),s.alat].filter(Boolean)
  })
  const queue=byJob(()=>[])
  const open=byJob(()=>[])
  const balance=byJob(()=>0)
  let seq=0
  const price=x.hargaDasar*inputs.Builder.length+x.margin+x.biaya
  const first=g.tahap.indexOf('L1')
  const data={harga:price,ditolak:0,kurangKas:0,diminta:0,batal:0,diterima:{},belanja:byJob(()=>({})),lunas:0}
  const f=p.akhir
  const plan=settings.ASUMSI
  const credits=byJob(()=>0)
  for (const a of people) {
    a.deposit=0
    a.member=join()<x.kesediaan
  }
  function week(a) {
    a.practice=0
    a.show=0
    a.other=false
    a.project={works:false,delivered:false,remaining:x.kuota,sent:0}
  }
  function request(a,kind,n,done,via=inputs[a.job]) {
    if (!a.member && ['harian','mingguan','desa'].includes(kind)) {
      data.ditolak+=n
      return false
    }
    if (a.cash-n*price<p.kasRendah) {
      data.kurangKas+=n
      return false
    }
    change(a,-n*price)
    a.deposit+=n*price
    data.diminta+=n
    const group={left:n,done}
    for (let i=0;i<n;i++) {
      if (x.giliran && kind==='desa') {
        open[a.job].push({buyer:a,group,kind,seq:seq++})
        continue
      }
      const any=x.papan && x.papan!=='antre' && kind==='desa'
      const choices=(any ? Object.keys(owner) : via).filter(k=>owner[k]!==a.job && team[owner[k]].akun)
      if (!choices.length) {
        change(a,price)
        a.deposit-=price
        data.diminta--
        continue
      }
      const score=i=>x.papan==='balas' ? -credits[owner[i]] : queue[owner[i]].length
      const item=choices.reduce((u,v)=>score(u)<=score(v)?u:v)
      credits[a.job]++
      credits[owner[item]]--
      queue[owner[item]].push({buyer:a,item,group,kind})
    }
    return true
  }
  function hobby(a,practice) {
    if (a.fresh||a.only) return
    if (practice && a.tier===g.keahlian.length-1) return
    const field=practice?'practice':'show'
    if (a[field]>=x.hobi) return
    trials.peluang++
    if (a.interest>=x.minat) return
    trials.minat++
    const benefit=practice ? x.latihan*plan.latihan.nilaiEXP : (x.bahan+x.pameran)*plan.pameran.nilaiPoin
    if (benefit*a.value<price) {
      trials.mahal++
      return
    }
    if (request(a,practice?'latihan':'pameran',1,()=>{
      if (practice) trials.bonusEXP+=x.latihan
      else trials.skor+=x.bahan+x.pameran
      trials.beli++
      trials.harga+=price
      trials.manfaat+=benefit*a.value
    })) a[field]++
  }
  function finish(a,kind) {
    const masterpiece=kind==='karya'
    if (masterpiece && a.rare<f.perKarya) return false
    if (!request(a,kind,f.unit,()=>{
      final.habis+=f.unit
      final.belanja+=price*f.unit
      if (masterpiece) {
        assert.ok(a.rare>=f.perKarya)
        a.rare-=f.perKarya
        a.collection++
        final.karya++
        a.reserved=false
      } else {
        final.boss++
        if (draw()<Math.min(1,f.menang+f.tambahan*a.losses)) {
          final.menang++
          a.rare+=f.langkaBoss
          a.losses=0
        } else a.losses++
      }
    })) return false
    a[kind]=false
    if (masterpiece) a.reserved=true
    spend(a,masterpiece?f.energiKarya:p.energi)
    return true
  }
  function list(a,k,n,amount,test,profit,day) {
    const tier=g.keahlian[a.tier]
    created[k]+=n
    a.stats.produksi+=n
    if (diagnosis[k]) {
      diagnosis[k].dibuat+=n
      diagnosis[k].tingkat[tier][0]+=n
    }
    for (let i=0;i<n;i++) market[k].push({seller:a,price:amount,gain:profit,test,tier,day})
  }
  function start(a,day) {
    const [one,two]=a.spec.cabang.map(i=>key(i,0))
    const stock=market[one].length+market[two].length
    if (a.unlocked && stock>=x.stokAwal*a.stats.akun*x.unitDasar) return false
    for (let i=0;i<x.unitDasar;i++) {
      const k=market[one].length<=market[two].length ? one : two
      list(a,k,1,x.hargaDasar,null,x.unitDasar*(x.hargaDasar-x.biaya),day)
    }
    if (!a.unlocked) {
      mint(a,'quest',p.langkahQuest[1])
      a.unlocked=true
    }
    return true
  }
  function make(a,stage,day) {
    let line=queue[a.job]
    if (x.giliran&&!line.length) {
      let best
      for (const j of jobs) if (j!==a.job && open[j].length) {
        const score=x.giliran==='jumlah' ? balance[j] : x.giliran==='nilai' ? team[j].kas : 0
        if (best===undefined||score>best||score===best&&open[j][0].seq<line[0].seq) {
          best=score
          line=open[j]
        }
      }
    }
    const need=inputs[a.job].map(i=>key(i,0))
    const test=stage===a.target ? a.test : null
    const cost=x.hargaDasar*need.length
    if (!line.length || !need.every(k=>market[k].length) || a.cash<cost) {
      if (test) account(test)[line.length?'masukan':'stokPenuh']++
      return false
    }
    const {buyer,item=a.spec.cabang[a.stats.tercapai%a.spec.cabang.length],group,kind}=line.shift()
    balance[a.job]++
    balance[buyer.job]--
    const out=key(item,stage)
    for (const k of need) {
      buy(a,k,0)
      removed[k]++
    }
    if (test) {
      test.energi+=p.energi
      test.biaya+=cost
      const row=account(test)
      row.bahan+=cost
      row.dibuat++
      row.pesanan++
    }
    const margin=price-cost-x.biaya-wages[a.tier]*p.energi
    assert.ok(margin>0 && buyer.job!==a.job && buyer.deposit>=price)
    list(a,out,1,price,test,margin,day)
    buyer.deposit-=price
    change(buyer,price)
    buy(buyer,out,stage)
    removed[out]++
    used(out,1,kind)
    data.lunas++
    data.diterima[kind]=(data.diterima[kind]??0)+1
    const report=data.belanja[buyer.job]
    report[kind]=(report[kind]??0)+price
    if (--group.left===0) group.done()
    return true
  }
  function action(a,day,workRate) {
    if (a.unlocked && (a.only||a.cash<p.kasRendah||rng()<workRate)) {
      work(a)
      hobby(a,true)
      return
    }
    if (a.karya&&!a.reserved&&finish(a,'karya')) return
    if (a.boss&&finish(a,'boss')) return
    if (x.giliran && !a.only && a.project.remaining && (!x.bertahap||a.project.sent+a.project.remaining===x.kuota)) {
      const q=a.project
      const next=Math.min(q.remaining,x.cicil)
      if (request(a,'desa',next,()=>{
        q.sent+=next
        if (q.sent===x.kuota) {
          q.delivered=true
          if (q.works) {
            a.rare+=f.langkaQuest
            final.quest++
          }
        }
      })) q.remaining-=next
      else if (!a.member) q.remaining=0
    }
    if (!a.other) {
      if (x.papan&&!x.giliran) {
        const project=a.project
        request(a,'desa',x.kuota,()=>{
          project.delivered=true
          if (project.works) {
            a.rare+=f.langkaQuest
            final.quest++
          }
        })
      }
      if (a.house && a.job!=='Builder') request(a,'rumah',1,()=>{a.home++;detail.rumah++},p.profesi.Builder.cabang)
      if (a.buff && a.buff!==a.job) request(a,'spesial',1,()=>{data.bonus=(data.bonus??0)+1},p.profesi[a.buff].cabang)
      a.other=true
    }
    const exam=a.exam&&(!x.papan||a.proof)
    let wanted=exam ? Math.max(a.target,first) : a.target
    if (!a.unlocked) wanted=0
    else if (!exam) {
      if (rng()<p.peluangDasar) wanted=0
      else if (wanted>1 && rng()>=p.peluangTahapTertinggi) wanted=1+Math.floor(rng()*(wanted-1))
    }
    if (wanted) a.stats.niat++
    const stage=wanted&&make(a,wanted,day) ? wanted : 0
    if (!stage&&!start(a,day)) return
    spend(a)
    a.stats.energi+=p.energi
    a.stats.tahap[stage]++
    a.graph=true
    if (stage) a.stats.tercapai++
    if (stage===a.target) a.proof=true
    if (++a.daily===x.harian) {
      if (x.papan) detail.harian++
      else request(a,'harian',x.unitHarian,()=>detail.harian++)
    }
    if (++a.season===x.musim) {
      a.rare+=x.langkaMusim
      detail.musim++
    }
    if (stage && ++a.works===f.targetQuest) {
      a.project.works=true
      const award=()=>{
        a.rare+=f.langkaQuest
        final.quest++
      }
      if (!x.papan) request(a,'mingguan',x.paket,award)
      else if (a.project.delivered) award()
    }
    if (stage && exam) {
      detail.ujian[a.tier]++
      a.tier++
      a.target=g.pembanding[a.tier]
      a.test=a.stats.uji[g.keahlian[a.tier]]??={energi:0,terima:0,biaya:0}
      a.exam=false
    }
    hobby(a,false)
  }
  function audit(last) {
    const lines=[...Object.values(queue),...Object.values(open)].flat()
    const deposit=people.reduce((s,a)=>s+a.deposit,0)
    assert.equal(deposit,lines.length*price)
    assert.equal(data.lunas+lines.length,data.diminta)
    assert.equal(final.habis,final.boss+final.karya)
    assert.equal(trials.beli,(data.diterima.latihan??0)+(data.diterima.pameran??0))
    assert.ok(trials.manfaat+1e-8>=trials.harga)
    if (last) for (const {buyer} of lines) {
      change(buyer,price)
      buyer.deposit-=price
      data.batal++
    }
    assert.ok(people.every(a=>last ? a.deposit===0 : a.deposit>=0))
  }
  return {week,act:action,audit,data}
}
