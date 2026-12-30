import assert from 'node:assert/strict'
import config from './parameter.json' with {type:'json'}
const cfg=config.ASUMSI

export function products({x,p,g,jobs,random,seed,keys,market,people,team,flow,created,removed,basket,consume,
  spend,buy,mint,wages,account,marketData,day,history,change}) {
  const fee=x.biaya
  const kinds=[...x.barang]
  const rng=Object.fromEntries(Object.entries(cfg.acak).map(([k,v])=>[k,random(seed^v)]))
  const stats=Object.fromEntries(['K','B','P'].map(k=>[k,{
    cek:0, tolak:0, kas:0, kosong:0, beli:0, bayar:0, nilai:0, nyata:0, biaya:0, energi:0,
    menang:0, minimal:null, pembeli:0, pulih:0, dibuat:0, upah:0
  }]))
  const data={stats,pekan:[],cerita:0,dasarB:0,bonusB:0,lakuB:0,penuh:0,aktif:0}
  const offer={}
  const demand={}
  const orders={B:[],P:[]}
  const attempts={}
  if (x.antre) data.pesanan={masuk:0,kirim:0,batal:0}
  const unit=k=>k==='K'?x.unitK:1
  const price=k=>x['harga'+k]
  for (const k of kinds) {
    const key='baru/'+k
    keys.push(key)
    market[key]=[]
    created[key]=removed[key]=0
    history[key]=[]
    offer[k]=market[key]
    demand[k]=-Infinity
  }
  flow.cerita=0
  for (const job of jobs) team[job].baru={K:0,B:0,P:0,hadiah:0,dasar:0,bonus:0,hasil:0}
  for (const a of people) {
    a.dekor=rng.dekorasi()<x.dekorasi
    a.nilaiP=cfg.nilaiP[0]+rng.dekorasi()*(cfg.nilaiP[1]-cfg.nilaiP[0])
    a.rak={K:0,B:x.penuh?x.maksB:0,P:0}
    a.hasil={K:0,B:0,P:0}
    a.produced=a.received=a.carry=0
  }
  function purchase(a,k,value) {
    if (x.antre && k!=='K' && orders[k].some(o=>o.a===a)) return
    const s=stats[k]
    s.cek++
    if (!(value>price(k))) {s.tolak++;return false}
    if (a.cash<price(k)+p.kasRendah) {s.kas++;return false}
    const pos=offer[k].findIndex(o=>o.seller!==a)
    if (pos<0) {
      if (x.antre && k!=='K') {
        change(a,-price(k))
        orders[k].push({a,value,until:day()+x.antre})
        data.pesanan.masuk++
      } else {
        demand[k]=day()
        s.kosong++
      }
      return
    }
    deliver(a,k,value,pos)
  }
  function deliver(a,k,value,pos) {
    const s=stats[k]
    assert.equal(offer[k][pos].price,price(k))
    buy(a,'baru/'+k,1,pos)
    a.rak[k]++
    a.stats.baru[k]++
    s.beli++
    s.bayar+=price(k)
    s.nilai+=value
    s.minimal=Math.min(s.minimal??Infinity,value-price(k))
    if (k==='K') removed['baru/K']++
    else a.held['baru/'+k]=a.rak[k]
    if (k==='P') {
      stats.P.nyata+=value
      a.hasil.P+=value
    }
  }
  function shop(a) {
    if (!a.unlocked || a.only) return
    if (kinds.includes('B') && a.rak.B<x.maksB && a.produced) {
      const future=a.produced*cfg.pekanProyeksi*g.hariSeminggu/day()
      purchase(a,'B',Math.floor(future/x.interval)*a.received/a.produced)
    }
    if (kinds.includes('P') && a.dekor && a.rak.P<x.koleksi) {
      const value=a.nilaiP-cfg.susutP*a.rak.P
      purchase(a,'P',value)
    }
  }
  function story(a,wage) {
    if (rng.cerita()>=x.cerita) return
    data.cerita++
    const odds=cfg.petunjuk[Math.floor(rng.petunjuk()*cfg.petunjuk.length)]
    const roll=rng.risiko()
    // Pilihan aman tanpa barang setidaknya sebaik risiko biasa dalam EXP.
    assert.ok(cfg.tanpaK*cfg.expRisiko<=cfg.expAman && odds*cfg.expRisiko>=cfg.expAman)
    const before=a.rak.K
    if (kinds.includes('K')) purchase(a,'K',odds*x.hadiah)
    if (a.rak.K===before) return
    stats.K.upah+=wage
    if (roll>=odds) return
    mint(a,'cerita',x.hadiah)
    a.hasil.K+=x.hadiah
    a.stats.baru.hadiah+=x.hadiah
    stats.K.nyata+=x.hadiah
    stats.K.menang++
  }
  function make(a,step) {
    if (a.job!=='Builder' || a.available<x.energiBaru) return false
    const k=kinds.find(k=>(!x.giliran || attempts[k]!==step) && (x.antre && k!=='K' ? orders[k].some(o=>o.a!==a)
      : demand[k]>=day()-1 && offer[k].length<x.stokBaru))
    if (!k) return false
    const cart=basket(a,a.spec.bahan,0)
    const cost=cart && cart.price+cart.orders.reduce((s,o)=>s+o.own*(a.cost[o.k]??0),0)
    const n=unit(k)
    if (cart && (price(k)-fee)*n<=cost+x.energiBaru*wages[a.tier]) return false
    attempts[k]=step
    a.stats.niat++
    if (!cart || cart.price>a.cash) return false
    consume(a,cart,0,'baru')
    spend(a,x.energiBaru)
    a.graph=true
    a.stats.tercapai++
    a.stats.energi+=x.energiBaru
    a.stats.tahap[1]++
    const test=a.target===1?a.test:null
    if (test) {
      test.biaya+=cost
      test.energi+=x.energiBaru
      const row=account(test)
      row.dibuat+=n
      row.bahan+=cost
    }
    stats[k].biaya+=cost
    stats[k].energi+=x.energiBaru
    stats[k].dibuat+=n
    a.stats.produksi+=n
    created['baru/'+k]+=n
    const gain=((price(k)-fee)*n-cost)/x.energiBaru-wages[a.tier]
    assert.ok(gain>0 && price(k)>fee)
    marketData.quotes++
    for (let i=0;i<n;i++) offer[k].push({seller:a,price:price(k),gain,test})
    demand[k]=-Infinity
    if (x.antre && k!=='K') {
      const pos=orders[k].findIndex(o=>o.a!==a)
      const [order]=orders[k].splice(pos,1)
      change(order.a,price(k))
      deliver(order.a,k,order.value,0)
      data.pesanan.kirim++
    }
    return true
  }
  function escrow() {
    if (!x.antre) return 0
    let held=0
    for (const [k,line] of Object.entries(orders)) {
      while (line.length && (line[0].until<=day()+1 || day()+1===p.pekan*g.hariSeminggu)) {
        const {a}=line.shift()
        change(a,price(k))
        stats[k].kosong++
        data.pesanan.batal++
      }
      held+=line.length*price(k)
    }
    return held
  }
  function bonus(a,n) {
    a.produced+=n
    if (!a.rak.B) return 0
    a.carry+=n*a.rak.B
    const extra=Math.floor(a.carry/x.interval)
    a.carry%=x.interval
    data.dasarB+=n
    data.bonusB+=extra
    a.stats.baru.dasar+=n
    a.stats.baru.bonus+=extra
    return extra
  }
  function sale(lot,net) {
    if (!lot.graph) return
    const a=lot.seller
    if (!lot.extra) {a.received+=net;return}
    a.hasil.B+=net
    a.stats.baru.hasil+=net
    data.lakuB++
    stats.B.nyata+=net
  }
  function week() {
    data.penuh=people.filter(a=>a.rak.B===x.maksB).length
    data.aktif=people.filter(a=>a.produced).length
    data.pekan.push([stats.K.beli,stats.B.beli,stats.P.beli,data.penuh,team.Builder.laku,team.Builder.produksi])
  }
  function audit() {
    assert.equal(flow.cerita,stats.K.nyata)
    assert.equal(stats.K.nyata,stats.K.menang*x.hadiah)
    assert.ok(data.lakuB<=data.bonusB)
    for (const k of kinds) {
      const s=stats[k]
      assert.equal(s.cek,s.kas+s.tolak+s.kosong+s.beli)
      assert.equal(s.beli+offer[k].length,created['baru/'+k])
      assert.ok(!s.beli || s.minimal>0)
    }
    for (const a of people) {
      assert.ok(a.rak.B<=x.maksB && a.rak.P<=x.koleksi)
      for (const k of kinds) if (a.rak[k] && !(x.penuh && k==='B')) {
        stats[k].pembeli++
        if (a.hasil[k]>price(k)*a.rak[k]) stats[k].pulih++
      }
    }
    if (x.penuh) assert.equal(stats.B.beli,0)
    if (x.antre) assert.equal(data.pesanan.masuk,data.pesanan.kirim+data.pesanan.batal)
    return data
  }
  return {shop,story,make,bonus,sale,week,audit,escrow}
}
