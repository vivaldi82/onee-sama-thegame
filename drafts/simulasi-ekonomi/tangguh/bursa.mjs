import assert from 'node:assert/strict'
import settings from '../kegiatan/parameter.json' with {type:'json'}

export function assign(p,x,policy) {
  p.mingguan=x.mingguan
  if (x.peran==='tiga') {
    p.profesi=structuredClone(policy.tiga)
    p.pasar=structuredClone(policy.peran.tiga)
    for (const name of Object.keys(p.profesi)) Object.assign(p.profesi[name],{energi:p.energi})
  }
}

export function board({p,x,g,jobs,team,market,created,removed,detail,final,diagnosis,trials,
  rng,draw,spend,work,buy,change,account,mint,used,key,wages,people,pay,record,flow,step,join}) {
  const each=fn=>Object.fromEntries(jobs.map(j=>[j,fn(j)]))
  const needs=each(j=>[...Object.keys(p.profesi[j].bahan),p.profesi[j].alat].filter(Boolean))
  const owner=Object.fromEntries(jobs.flatMap(j=>p.profesi[j].cabang.map(k=>[k,j])))
  for (const j of jobs) {
    const from=needs[j].map(k=>owner[k])
    assert.ok(!from.includes(j)&&new Set(from).size===2)
    assert.equal(jobs.filter(v=>needs[v].some(k=>owner[k]===j)).length,2)
  }
  const f=p.akhir
  const plan=settings.ASUMSI
  const first=g.tahap.indexOf('L1')
  const top=g.tahap.indexOf('L3')
  const price=x.hargaDasar*needs.Builder.length+x.biaya+x.margin
  const data={harga:price,diminta:0,lunas:0,batal:0,diterima:{},belanja:each(()=>({})),kurangKas:0,
    pelanggan:each(()=>0),siap:0,dana:0,menunggu:0,pengiriman:0,naik:0}
  const active=people.filter(a=>!a.only)
  for (const a of people) {
    a.member=join()<x.kesediaan&&!a.only
    a.deposit=0
    a.senior=a.tier===g.keahlian.length-1&&!a.only
    a.projects=0
    a.quest=0
    a.promo=0
    a.progress=0
  }
  if(x.alokasi) {
    // Pemesan mengisi tempat profesi secara bergiliran. Slot keahlian dan jumlah akun tidak berubah.
    const slots=each(j=>active.filter(a=>a.job===j).sort((a,b)=>b.tier-a.tier))
    const counts=each(()=>0)
    const members=active.filter(a=>a.member)
    const pick=slots=>jobs.filter(j=>slots[j].length).reduce((u,v)=>
      counts[u]/team[u].akun<=counts[v]/team[v].akun?u:v)
    const ordered=[]
    for(const a of members) {
      const j=pick(slots)
      ordered.push(slots[j].shift())
      counts[j]++
    }
    ordered.push(...Object.values(slots).flat())
    const traits=members.concat(active.filter(a=>!a.member)).map(({member,interest,value})=>({member,interest,value}))
    ordered.forEach((a,i)=>Object.assign(a,traits[i]))
  }
  for(const a of active) if(a.member) data.pelanggan[a.job]++
  const open=each(()=>[])
  const specific=each(()=>[])
  let seq=0
  function request(a,kind,job,done,out,stage) {
    if (a.cash<price+p.kasRendah) {
      data.kurangKas++
      return false
    }
    change(a,-price)
    a.deposit+=price
    data.diminta++
    const line=job?specific[job]:open[a.job]
    line.push({buyer:a,kind,done,seq:seq++,time:step(),out,stage})
    return true
  }
  function switchDay(day) {
    if(!x.jedaGanti||day<x.jedaGanti||!jobs.some(j=>!data.pelanggan[j])) return
    const eligible=a=>a.senior&&a.cash>=x.pindah&&day>=(a.cooldown??0)&&!a.bossOrder&&!a.karyaOrder
    const donors=people.filter(a=>eligible(a)&&a.member)
    const clients=people.filter(a=>eligible(a)&&!a.member&&!data.pelanggan[a.job])
    const ratio=a=>a.stats.kas/Math.max(1,a.stats.energi)
    donors.sort((u,v)=>ratio(u)-ratio(v))
    clients.sort((u,v)=>ratio(v)-ratio(u))
    for (const b of clients) {
      if(data.pelanggan[b.job]) continue
      const a=donors.shift()
      if(!a||ratio(a)>=ratio(b)) break
      const from=a.job,to=b.job
      data.pelanggan[from]--
      data.pelanggan[to]++
      for(const t of [a,b]) {
        const role=t===a?to:from
        change(t,-x.pindah)
        record(x.pindah)
        t.stats.kas-=x.pindah
        flow.pindah=(flow.pindah??0)+x.pindah
        t.job=role
        t.spec=p.profesi[role]
        t.stats=team[role]
        t.test=t.stats.uji[g.keahlian[t.tier]]??={energi:0,terima:0,biaya:0}
        t.cooldown=day+x.jedaGanti
        detail.pindah++
      }
    }
    for(const j of jobs) for(const item of open[j].slice()) if(item.buyer.job!==j) {
      open[j].splice(open[j].indexOf(item),1)
      open[item.buyer.job].push(item)
    }
  }
  function week(a) {
    a.practice=0
    a.show=0
    a.other=false
    a.limit=a.member?Math.ceil(team[a.job].akun*x.kuota/data.pelanggan[a.job]):0
    a.orders=0
    a.usedBoss=false
    a.usedArt=false
  }
  function hobby(a,practice) {
    if (a.fresh||a.only||practice&&a.tier===g.keahlian.length-1) return
    const field=practice?'practice':'show'
    if (a[field]>=x.hobi) return
    trials.peluang++
    if (a.interest>=x.minat) return
    trials.minat++
    const benefit=practice?x.latihan*plan.latihan.nilaiEXP:(x.bahan+x.pameran)*plan.pameran.nilaiPoin
    if (benefit*a.value<price) {
      trials.mahal++
      return
    }
    if (request(a,practice?'latihan':'pameran',null,(_,amount)=>{
      if (practice) trials.bonusEXP+=x.latihan
      else trials.skor+=x.bahan+x.pameran
      trials.beli++
      trials.harga+=amount
      trials.manfaat+=benefit*a.value
    })) a[field]++
  }
  const users=Object.fromEntries(Object.keys(owner).map(i=>[i,team[jobs.find(j=>needs[j].includes(i))].akun]))
  function start(a,day) {
    const [one,two]=a.spec.cabang.map(i=>key(i,0))
    const limit=Math.ceil(x.stokAwal*a.stats.akun*x.unitDasar)
    const [u,v]=x.cabang?a.spec.cabang.map(i=>users[i]):[1,1]
    if(a.unlocked&&(x.cabang?Math.min(market[one].length/Math.max(1,u),market[two].length/Math.max(1,v))>=limit/(u+v):market[one].length+market[two].length>=limit)) return false
    for(let i=0;i<x.unitDasar;i++) {
      const k=market[one].length*v<=market[two].length*u?one:two
      list(a,k,x.hargaDasar,null,x.unitDasar*(x.hargaDasar-x.biaya),day)
    }
    if(!a.unlocked) {
      mint(a,'quest',p.langkahQuest[1])
      a.unlocked=true
    }
    return true
  }
  function list(a,k,amount,test,gain,day) {
    const tier=g.keahlian[a.tier]
    created[k]++
    a.stats.produksi++
    if(diagnosis[k]) {
      diagnosis[k].dibuat++
      diagnosis[k].tingkat[tier][0]++
    }
    market[k].push({seller:a,producer:a.stats,price:amount,gain,test,tier,day})
  }
  function bundle(a,kind) {
    if(a[kind+'Order']) return
    const exam=kind==='exam'
    const full=exam||x.akhirPenuh
    const n=full?jobs.length:1
    if(a.cash<price*n+p.kasRendah) return
    const box=a[kind+'Order']={left:n,goods:[],paid:0}
    for (const j of full?jobs:[null]) {
      const item=kind==='karya'&&needs[a.job].find(k=>owner[k]===j)
      assert.ok(request(a,kind,j,(k,amount)=>{
        box.paid+=amount
        box.left--
        box.goods.push(k)
        a.held[k]=(a.held[k]??0)+1
      },item||null,exam?first:1))
    }
  }
  function finish(a,kind) {
    const art=kind==='karya'
    const exam=kind==='exam'
    if (art&&a.rare<f.perKarya) return false
    bundle(a,kind)
    const box=a[kind+'Order']
    if(!box||box.left) return false
    if(!exam) final.belanja+=box.paid
    for (const k of box.goods) {
      a.held[k]--
      removed[k]++
      used(k,1,kind)
      if(!exam) final.habis++
    }
    a[kind+'Order']=null
    if(exam) return true
    a[kind]=false
    if(art) {
      a.rare-=f.perKarya
      a.collection++
      final.karya++
    } else {
      final.boss++
      if(draw()<Math.min(1,f.menang+f.tambahan*a.losses)) {
        final.menang++
        a.rare+=f.langkaBoss
        a.losses=0
      } else a.losses++
    }
    spend(a,art?f.energiKarya:p.energi)
    return true
  }
  const other=(a,k)=>market[k].findIndex(lot=>lot.seller!==a)
  function service(a) {
    const house=a.house&&x.rumahPenuh
    if(house&&a.cash>=price+x.biayaRumah+p.kasRendah) {
      const b=people.find(t=>t.job==='Builder'&&t!==a&&!t.only&&t.unlocked&&!t.busy&&t.available>=p.energi&&t.cash>=needs.Builder.length*x.hargaDasar)
      const list=needs.Builder.map(k=>key(k,0))
      if(b&&list.every(k=>other(b,k)>=0)) {
        for(const k of list) {
          buy(b,k,0,other(b,k))
          removed[k]++
        }
        spend(b)
        b.stats.energi+=p.energi
        pay(a,b,price,true)
        change(a,-x.biayaRumah)
        a.stats.kas-=x.biayaRumah
        flow.rumah+=x.biayaRumah
        record(x.biayaRumah)
        a.home++
        a.house=false
        detail.rumah++
      }
    }
    if(a.other) return
    a.other=true
    if(!x.rumahPenuh&&a.house) request(a,'rumah','Builder',()=>{a.home++;detail.rumah++})
    if(a.buff) {
      const j=a.buff
      request(a,'spesial',j,()=>{
        if(x.spesialPenuh) {
          a.active=j
          a.until=step()+x.durasi
          detail.aktif[j]++
        }
      })
    }
  }
  function match(a,stage,exam) {
    const j=a.job
    const index=specific[j].findIndex(o=>o.buyer!==a&&(!o.stage||stage>=o.stage)&&
      (!exam||!o.out||!a.evidence.has(o.out))&&!(exam&&o.kind==='spesial'&&x.spesialPenuh))
    if(index>=0) return specific[j].splice(index,1)[0]
    const cand=jobs.filter(k=>open[k].length&&(k!==j||x.sama&&open[k].some(o=>o.buyer!==a)))
    if(!cand.length) return
    const score=k=>team[k].kas/(x.pilihan==='tetap'?1:x.pilihan==='rasio'?Math.max(team[k].energi,1):team[k].akun)
    const first=cand.reduce((u,v)=>score(u)>score(v)||score(u)===score(v)&&open[u][0].seq<open[v][0].seq?u:v)
    return open[first].splice(open[first].findIndex(o=>o.buyer!==a),1)[0]
  }
  function make(a,stage,day,exam) {
    const listIn=needs[a.job].map(i=>key(i,0))
    const cost=x.hargaDasar*listIn.length
    if(!listIn.every(k=>other(a,k)>=0)||a.cash<cost) return 0
    const offer=match(a,stage,exam)
    if(!offer) return 0
    const {buyer,out,kind,done}=offer
    const buff=kind==='spesial'&&x.spesialPenuh
    const item=out||(exam?a.spec.cabang.find(i=>!a.evidence.has(i)):a.spec.cabang[a.stats.tercapai%a.spec.cabang.length])
    const k=buff?'spesial/'+a.job:key(item,stage)
    const test=!buff&&stage===a.target?a.test:null
    for(const i of listIn) {
      buy(a,i,0,other(a,i))
      removed[i]++
    }
    if(test) {
      test.energi+=p.energi
      test.biaya+=cost
      const row=account(test)
      row.bahan+=cost
      row.dibuat++
      row.pesanan++
    }
    const wage=wages[a.tier]*p.energi
    const amount=x.lebih?Math.min(price,cost+x.biaya+wage+x.lebih):price
    list(a,k,amount,test,amount-cost-x.biaya-wage,day)
    assert.ok(buyer.deposit>=price&&buyer!==a)
    buyer.deposit-=price
    change(buyer,price)
    buy(buyer,k,stage)
    if(!offer.stage) {
      removed[k]++
      used(k,1,kind)
    }
    data.lunas++
    data.menunggu+=step()-offer.time
    data.diterima[kind]=(data.diterima[kind]??0)+1
    const bill=data.belanja[buyer.job]
    bill[kind]=(bill[kind]??0)+amount
    done(k,amount)
    if(exam) a.evidence.add(item)
    return buff?-1:stage
  }
  function promote(a) {
    detail.ujian[a.tier]++
    a.promo++
    a.exam=false
    a.tier++
    a.target=g.pembanding[a.tier]
    a.test=a.stats.uji[g.keahlian[a.tier]]??={energi:0,terima:0,biaya:0}
  }
  function order(a) {
    const n=x.pilihan==='prioritas'?a.limit:Math.min(a.limit,a.orders+x.cicil)
    while(a.orders<n&&(!x.cabang||a.deposit<x.cicil*price)&&request(a,'desa',null,()=>a.projects++)) a.orders++
  }
  function act(a,day,rate) {
    if(x.tetapDesa&&a.unlocked) order(a)
    if (a.unlocked&&(a.only||a.cash<p.kasRendah||rng()<rate)) {
      work(a)
      hobby(a,true)
      return
    }
    if(a.unlocked) {
      service(a)
      if(a.karya&&finish(a,'karya')) return
      if(a.boss&&finish(a,'boss')) return
      if(!x.tetapDesa) order(a)
    }
    if(a.awaitExam&&finish(a,'exam')) {
      promote(a)
      a.awaitExam=false
    }
    const exam=a.exam&&a.proof&&!a.awaitExam
    let wanted=exam?Math.max(a.target,first):a.target
    if (!a.unlocked) wanted=0
    else if(!exam) {
      if(rng()<p.peluangDasar) wanted=0
      else if(wanted>1&&rng()>=p.peluangTahapTertinggi) wanted=1+Math.floor(rng()*(wanted-1))
    }
    if(wanted) a.stats.niat++
    const level=wanted?make(a,wanted,day,exam):0
    if(!level&&!start(a,day)) {
      if(x.alih) work(a)
      return
    }
    spend(a)
    a.stats.energi+=p.energi
    if(level<0) return
    a.stats.tahap[level]++
    a.graph=true
    if(level) a.stats.tercapai++
    if(level===a.target) {a.proof=true;a.progress++}
    if(++a.daily===x.harian) detail.harian++
    if(++a.season===x.musim) {
      a.rare+=x.langkaMusim
      detail.musim++
    }
    if(level&&++a.works===f.targetQuest) {
      a.rare+=f.langkaQuest
      final.quest++
      a.quest++
    }
    if(level&&exam&&(!x.ujianPenuh||a.tier!==g.keahlian.indexOf('Intermediate')||a.evidence.size===a.spec.cabang.length)) {
      if(x.ujianPenuh&&level===top) a.awaitExam=true
      else promote(a)
    }
    hobby(a,false)
  }
  function audit(last) {
    if(x.jedaGanti) for(const j of jobs) {
      assert.equal(data.pelanggan[j],active.filter(a=>a.member&&a.job===j).length)
      assert.equal(team[j].akun,people.filter(a=>a.job===j).length)
    }
    const lines=[...Object.values(open),...Object.values(specific)].flat()
    const deposit=people.reduce((s,a)=>s+a.deposit,0)
    assert.equal(deposit,lines.length*price)
    assert.equal(data.lunas+lines.length,data.diminta)
    assert.equal(final.habis,(final.boss+final.karya)*(x.akhirPenuh?jobs.length:1))
    assert.equal(trials.beli,(data.diterima.latihan??0)+(data.diterima.pameran??0))
    assert.ok(trials.manfaat+1e-8>=trials.harga)
    if(last) {
      for(const {buyer} of lines) {
        change(buyer,price)
        buyer.deposit-=price
        data.batal++
      }
      data.orang=people.map(a=>[a.job,+a.member,a.cash,a.projects,a.quest,a.promo,a.progress])
    }
    assert.ok(people.every(a=>a.deposit>=0&&(!last||!a.deposit)&&(a.member||!a.projects)))
  }
  return {act,week,audit,data,switchDay}
}
