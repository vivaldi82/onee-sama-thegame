import assert from 'node:assert/strict'
import config from '../barang-builder/parameter.json' with {type:'json'}
import local from '../bahan-mentah/parameter.json' with {type:'json'}
const cfg={...config.ASUMSI,...local.ASUMSI}

export function products({x,p,g,jobs,random,seed,keys,market,people,team,flow,created,removed,basket,consume,
  spend,buy,wages,account,marketData,day,history,change,sales,publish}) {
  const fee=x.biaya
  const kinds=[...x.barang]
  const rng=Object.fromEntries(Object.entries(cfg.acak).map(([k,v])=>[k,random(seed^v)]))
  const stats=Object.fromEntries(['K','B','P','R','L'].map(k=>[k,{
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
  for (const job of jobs) team[job].baru={L:0,K:0,B:0,P:0,R:0,hadiah:0,dasar:0,bonus:0,hasil:0}
  for (const a of people) {
    a.dekor=rng.dekorasi()<x.dekorasi
    a.nilaiP=cfg.nilaiP[0]+rng.dekorasi()*(cfg.nilaiP[1]-cfg.nilaiP[0])
    a.rak={L:0,K:0,B:x.penuh?x.maksB:0,P:0,R:0}
    a.hasil={L:0,K:0,B:0,P:0,R:0}
    a.raw={}
    a.lines={}
    a.untilL=0
    a.produced=a.received=a.carry=a.inputs=a.inputCost=a.labor=a.tune=0
  }
  function purchase(a,k,value) {
    if (x.antre && orders[k] && orders[k].some(o=>o.a===a)) return
    const s=stats[k]
    s.cek++
    if (!(value>price(k))) {s.tolak++;return false}
    if (a.cash<price(k)+p.kasRendah) {s.kas++;return false}
    const pos=offer[k].findIndex(o=>o.seller!==a)
    if (pos<0) {
      if (x.antre && orders[k]) {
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
    if (k==='R') {
      const line=Object.values(a.lines).find(v=>v.n>=27&&!v.ready)
      assert.ok(line)
      line.ready=true
    }
    if(k==='L') a.untilL=day()+x.days
    a.stats.baru[k]++
    s.beli++
    s.bayar+=price(k)
    s.nilai+=value
    s.minimal=Math.min(s.minimal??Infinity,value-price(k))
    if (k==='K' || k==='R' || k==='L' || k==='B') removed['baru/'+k]++
    else a.held['baru/'+k]=a.rak[k]
    if (k==='P') {
      stats.P.nyata+=value
      a.hasil.P+=value
    }
  }
  function stall(a) {
    if(!kinds.includes('L') || a.accepts>=x.adoptL || day()<a.untilL || !a.queue.length) return
    let benefit=0
    for(const {k,lot} of a.queue.slice(0,x.plus)){
      const recent=history[k].slice(-20).filter(t=>day()-t<=7).length
      const chance=Math.min(1,recent*Math.min(x.days,7)/(7*(market[k].length+1)))
      benefit+=chance*(lot.price-fee)*x.loss
    }
    purchase(a,'L',benefit)
  }
  function shop(a) {
    if (!a.unlocked || a.only) return
    stall(a)
    if (kinds.includes('B') && a.produced) {
      const [n,value]=x.bengkel==='bahan' ? [a.inputs,a.inputCost] :
        x.bengkel==='energi' ? [a.labor,a.labor*wages[a.tier]] : [a.produced,a.received]
      const future=n*cfg.pekanProyeksi*g.hariSeminggu/day()
      if (n && a.rak.B<x.maksB) purchase(a,'B',Object.values(a.lines).reduce((s,v)=>s+Math.floor(v.total*future/n/x.interval),0)*value/n)
      if (n && kinds.includes('R') && a.rak.B===x.maksB && Object.values(a.lines).some(v=>v.n>=27&&!v.ready))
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
    const old=['Blacksmith','Jewelcraft'].includes(a.job)
    if(!old && !x.form || a.acceptsK>=x.adoptK) return
    const before=a.rak.K
    const mode=old?'input':x.form
    const n=old?2:x.amount
    const inputs=Object.keys(a.spec.bahan)
    const item=mode==='own'?a.spec.cabang[a.rak.K%2]:inputs[a.rak.K%inputs.length]
    const k=item+'/dasar'
    const held=a.raw[k]??0
    const price=market[k].find(o=>o.seller!==a)?.price??sales[k].at(-1)??0
    const expected=mode==='own'?Math.max(0,price-fee)*x.sell:
      mode==='exp'||held ? 0 : price
    const exp=mode==='exp'?x.expWin:cfg.expRisiko
    const value=odds*n*expected*(x.useRate??1)+(mode==='exp'?(odds*exp-cfg.expAman)*a.playerValue():0)
    purchase(a,'K',value)
    if(a.rak.K===before) return
    a.expGain+=(roll<odds?exp:0)-cfg.expAman
    stats.K.upah+=wage
    if(roll>=odds || mode==='exp') return
    stats.K.menang++
    data.sumber[k]=(data.sumber[k]??0)+n
    created[k]+=n
    a.stats.baru.hadiah+=n
    if(mode==='input') a.raw[k]=held+n
    else {
      assert.ok(mode==='own' && price>fee)
      data.dijual+=n
      for(let i=0;i<n;i++) publish(a,k,{seller:a,price,gift:true})
    }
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
      a.saved++
      data.tersedia++
      data.replaced??={}
      data.replaced[k]=(data.replaced[k]??0)+1
    }
  }
  function resale(a,net) {
    assert.ok(x.jual && net>0)
    a.hasil.K+=net
    stats.K.nyata+=net
    data.terjual++
    data.terima+=net
  }
  function make(a,step) {
    if (a.job!=='Builder' || a.available<x.energiBaru) return false
    if(a.queue.some(o=>o.k.startsWith('baru/'))) return false
    const k=kinds.find(k=>(!x.giliran || attempts[k]!==step) && (x.antre && orders[k] ? orders[k].some(o=>o.a!==a)
      : demand[k]>=day()-1 && offer[k].length<x.stokBaru))
    if (!k) return false
    const inputs=k==='L'?{potong:x.mat,pengikat:x.mat}:a.spec.bahan
    const cart=basket(a,inputs,0,true)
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
      publish(a,'baru/'+k,lot)
    }
    demand[k]=-Infinity
    if (x.antre && orders[k]) {
      for (let i=0;i<n;i++) {
        const pos=orders[k].findIndex(o=>o.a!==a)
        if (pos<0 || !offer[k].some(o=>o.seller===a)) break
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
  function bonus(a,n,out) {
    a.produced+=n
    const line=a.lines[out]??={total:0,carry:0,n:0,ready:false}
    line.total+=n
    if(!a.rak.B) return 0
    line.carry+=n
    line.n+=n
    let extra=Math.floor(line.carry/x.interval)
    line.carry%=x.interval
    a.fromR=line.ready && !extra
    if(a.fromR) {line.ready=false;extra++;line.n=0}
    data.dasarB+=n
    data.bonusB+=extra
    a.stats.baru.dasar+=n
    a.stats.baru.bonus+=extra
    return extra
  }
  function credit(a,v,r) {
    const k=r?'R':'B'
    a.hasil[k]+=v
    a.stats.baru.hasil+=v
    stats[k].nyata+=v
  }
  function saveInput(){return 0}
  function saveEnergy(){return 0}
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
    assert.equal(data.dipakai+data.dijual+people.reduce((s,a)=>s+Object.values(a.raw).reduce((v,n)=>v+n,0),0),Object.values(data.sumber).reduce((s,n)=>s+n,0))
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
    assert.equal(stats.K.nyata,people.reduce((s,a)=>s+a.hasil.K,0))
    return data
  }
  return {stall,shop,story,make,bonus,sale,week,audit,escrow,useRaw,resale,saveInput,saveEnergy}
}
