import assert from 'node:assert/strict'
import config from '../barang-builder/parameter.json' with {type:'json'}
import local from './parameter.json' with {type:'json'}
const cfg={...config.ASUMSI,...local.ASUMSI}

export function products({x,p,g,jobs,random,seed,keys,market,people,team,flow,created,removed,basket,consume,
  spend,buy,wages,account,marketData,day,history,change,sales}) {
  const fee=x.biaya
  const kinds=[...x.barang]
  const rng=Object.fromEntries(Object.entries(cfg.acak).map(([k,v])=>[k,random(seed^v)]))
  const stats=Object.fromEntries(['K','B','P','R'].map(k=>[k,{
    cek:0, tolak:0, kas:0, kosong:0, beli:0, bayar:0, nilai:0, nyata:0, biaya:0, energi:0,
    menang:0, minimal:null, pembeli:0, pulih:0, dibuat:0, upah:0
  }]))
  const data={stats,pekan:[],cerita:0,dasarB:0,bonusB:0,lakuB:0,penuh:0,aktif:0,
    sumber:{},dipakai:0,tersedia:0,dijual:0,terjual:0,terima:0}
  const offer={}
  const demand={}
  const orders={B:[],P:[],R:[]}
  const attempts={}
  if (x.antre) data.pesanan={masuk:0,kirim:0,batal:0}
  const unit=k=>x['unit'+k]??1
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
  for (const job of jobs) team[job].baru={K:0,B:0,P:0,R:0,hadiah:0,dasar:0,bonus:0,hasil:0}
  for (const a of people) {
    a.dekor=rng.dekorasi()<x.dekorasi
    a.nilaiP=cfg.nilaiP[0]+rng.dekorasi()*(cfg.nilaiP[1]-cfg.nilaiP[0])
    a.rak={K:0,B:x.penuh?x.maksB:0,P:0,R:0}
    a.hasil={K:0,B:0,P:0,R:0}
    a.raw={}
    a.produced=a.received=a.carry=a.inputs=a.inputCost=a.labor=a.tune=0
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
    if (k==='R') a.ready=true
    a.stats.baru[k]++
    s.beli++
    s.bayar+=price(k)
    s.nilai+=value
    s.minimal=Math.min(s.minimal??Infinity,value-price(k))
    if (k==='K' || k==='R') removed['baru/'+k]++
    else a.held['baru/'+k]=a.rak[k]
    if (k==='P') {
      stats.P.nyata+=value
      a.hasil.P+=value
    }
  }
  function shop(a) {
    if (!a.unlocked || a.only) return
    if (kinds.includes('B') && a.produced) {
      const [n,value]=x.bengkel==='bahan' ? [a.inputs,a.inputCost] :
        x.bengkel==='energi' ? [a.labor,a.labor*wages[a.tier]] : [a.produced,a.received]
      const future=n*cfg.pekanProyeksi*g.hariSeminggu/day()
      if (n && a.rak.B<x.maksB) purchase(a,'B',Math.floor(future/x.interval)*value/n)
      if (n && kinds.includes('R') && a.rak.B===x.maksB && a.tune>=(x.arah?cfg.jasaRingan[x.interval]:cfg.layanan) && !a.ready)
        purchase(a,'R',value/n)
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
    if (!kinds.includes('K')) return
    const list=cfg.bahanK.map(item=>item+'/dasar')
    const own=k=>k.split('/')[0] in a.spec.bahan
    const k=x.jenis==='sendiri' ? list.find(own) :
      list.sort((u,v)=>market[u].length-market[v].length || sales[v].length-sales[u].length)[0]
    if (!k) return
    const held=a.raw[k]??0
    const price=market[k].find(o=>o.seller!==a)?.price??sales[k].at(-1)??0
    const expected=own(k) ? (held ? 0 : price) : x.jual && sales[k].length ? Math.max(0,price-fee) : 0
    purchase(a,'K',odds*x.jumlah*expected)
    if (a.rak.K===before) return
    stats.K.upah+=wage
    if (roll>=odds) return
    data.sumber[k]=(data.sumber[k]??0)+x.jumlah
    created[k]+=x.jumlah
    a.stats.baru.hadiah+=x.jumlah
    if (own(k)) a.raw[k]=held+x.jumlah
    else {
      assert.ok(x.jual && price>fee)
      data.dijual+=x.jumlah
      const pos=market[k].findIndex(o=>o.price>price)
      market[k].splice(pos<0 ? market[k].length : pos,0,...Array(x.jumlah).fill({seller:a,price,gift:true}))
    }
    stats.K.menang++
  }
  function useRaw(a,k,n) {
    assert.ok(a.raw[k]>=n && k.endsWith('/dasar'))
    a.raw[k]-=n
    data.dipakai+=n
    let cash=a.cash
    for (const lot of market[k].slice(0,n)) {
      if (lot.seller===a || lot.price>cash) break
      cash-=lot.price
      a.hasil.K+=lot.price
      stats.K.nyata+=lot.price
      data.tersedia++
    }
  }
  function resale(a,net) {
    assert.ok(x.jual && net>0)
    data.terjual++
    data.terima+=net
  }
  function make(a,step) {
    if (a.job!=='Builder' || a.available<x.energiBaru) return false
    const k=kinds.find(k=>(!x.giliran || attempts[k]!==step) && (x.antre && k!=='K' ? orders[k].some(o=>o.a!==a)
      : demand[k]>=day()-1 && offer[k].length<x.stokBaru))
    if (!k) return false
    const cart=basket(a,a.spec.bahan,0)
    const cost=cart && cart.price+cart.orders.reduce((s,o)=>s+o.own*(a.cost[o.k]??0),0)
    const n=unit(k)
    if (x.arah && !cart) {
      if (a.retry>day()) return false
      a.retry=day()+x.selang
      if (x.batasPesan) attempts[k]=step
    }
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
    for (let i=0;i<n;i++) {
      const lot={seller:a,price:price(k),gain,test}
      if (x.asal) lot.week=Math.floor(day()/g.hariSeminggu)
      offer[k].push(lot)
    }
    demand[k]=-Infinity
    if (x.antre && k!=='K') {
      for (let i=0;i<n;i++) {
        const pos=orders[k].findIndex(o=>o.a!==a)
        if (pos<0) break
        const [order]=orders[k].splice(pos,1)
        change(order.a,price(k))
        deliver(order.a,k,order.value,offer[k].findIndex(o=>o.seller===a))
        data.pesanan.kirim++
      }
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
  function improve(a,n) {
    if (!a.rak.B) return 0
    a.carry+=n*a.rak.B
    if (a.rak.B===x.maksB) a.tune+=n
    let extra=Math.floor(a.carry/x.interval)
    a.carry%=x.interval
    a.fromR=a.ready && !extra
    if (a.fromR) {a.ready=false;extra++;a.tune=0}
    data.dasarB+=n
    data.bonusB+=extra
    a.stats.baru.dasar+=n
    a.stats.baru.bonus+=extra
    return extra
  }
  function bonus(a,n) {
    a.produced+=n
    return x.bengkel==='unit'?improve(a,n):0
  }
  function credit(a,v,r) {
    const k=r?'R':'B'
    a.hasil[k]+=v
    a.stats.baru.hasil+=v
    stats[k].nyata+=v
  }
  function saveInput(a,cart) {
    if (x.bengkel!=='bahan') return 0
    const o=cart.orders.find(o=>o.qty>o.own+o.gift)
    if (!o) return 0
    const value=market[o.k][o.qty-o.own-o.gift-1].price
    a.inputs++
    a.inputCost+=value
    if (!improve(a,1)) return 0
    o.qty--
    cart.price-=value
    credit(a,value,a.fromR)
    return value
  }
  function saveEnergy(a,n) {
    if (x.bengkel!=='energi') return 0
    a.labor+=n
    const saved=improve(a,n)
    if (saved) credit(a,saved*wages[a.tier],a.fromR)
    return saved
  }
  function sale(lot,net) {
    if (!lot.graph) return
    const a=lot.seller
    if (!lot.extra) {a.received+=net;return}
    credit(a,net,lot.fromR)
    data.lakuB++
  }
  function week() {
    data.penuh=people.filter(a=>a.rak.B===x.maksB).length
    data.aktif=people.filter(a=>a.produced).length
    data.pekan.push([stats.K.beli,stats.B.beli,stats.P.beli,data.penuh,team.Builder.laku,team.Builder.produksi])
  }
  function audit() {
    assert.equal(Object.values(data.sumber).reduce((s,n)=>s+n,0),stats.K.menang*x.jumlah)
    assert.equal(data.dipakai+data.dijual+people.reduce((s,a)=>s+Object.values(a.raw).reduce((v,n)=>v+n,0),0),stats.K.menang*x.jumlah)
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
  return {shop,story,make,bonus,sale,week,audit,escrow,useRaw,resale,saveInput,saveEnergy}
}
