import assert from 'node:assert/strict'
import {simulate,random} from '../builder-inti/model.mjs'
import old from '../minat-rendah/beku.json' with {type:'json'}
import frozen from '../builder-inti/beku.json' with {type:'json'}
import summary from '../builder-inti/ringkas.json' with {type:'json'}
import p from './parameter.json' with {type:'json'}
import {range,solo,attempts,sum} from './peluang.mjs'

const branches=['logam kristal','murni potong','pengikat ekstraktan','presisi industri','tambang bengkel']
function market(seed,size,minat) {
  const x={...old[0].x,minat,barang:'KBR',umur:10,expValue:1,gabung:0,adoptL:1,adoptK:1,
    loss:.5,sell:.8,mat:1,jatahMandiri:0,jatahProfesi:0,boss:0,karya:0,rumah:0,spesial:0,asal:5,
    umurBuilder:10,umurBlacksmith:10,jual:false,rekam:true,...frozen.K}
  const t=simulate({scenario:'campuran',seed,size,x})
  assert.equal(t.weeks.length,5)
  assert.equal(t.final.boss,0)
  const price=t.marketData.harga
  const prices=stage=>branches.map(pair=>{
    const lots=pair.split(' ').map(item=>price[item+'/'+stage]??[0,0,0,0])
    const volume=sum(lots.map(a=>a[2]))
    assert.ok(volume>0)
    return {volume,total:sum(lots.map(a=>a[3]))}
  })
  const [a,b]=['potong/dasar','pengikat/dasar'].map(k=>price[k])
  const recipe=a[3]/a[2]+b[3]/b[2]+p.energiResep*p.upah
  const batches=Math.min(t.team.Builder.akun,Math.floor(Math.min(a[2],b[2])*p.porsiPasokanTambahan))
  const sold=t.team.Builder.laku
  const gross=sum(Object.values(t.detail.items).map(d=>d[1]))
  const wallets=t.detail.accounts.map(row=>row.at(-1))
  return {seed,size,minat,lintas:prices('lintas'),L1:prices('L1'),recipe,batches,sold,gross,wallets,kit:t.baru.stats.K.beli}
}

export function markets(train) {
  const rows=[]
  for(const seed of train?[17,43]:frozen.benih)
    for(const size of ['sedang','besar']) for(const interest of [.25,.65])
      rows.push(market(seed,size,interest))
  if(!train) {
    assert.equal(rows.length,summary['utama/K'].N)
    assert.equal(sum(rows.map(r=>r.kit)),summary['utama/K'].jumlahK)
  }
  return rows
}

function cost(rows,stage,step) {
  const prices=branches.map((_,i)=>{
    const lots=rows.map(r=>r[stage][i])
    return sum(lots.map(a=>a.total))/sum(lots.map(a=>a.volume))
  })
  const used=sum(prices.slice(0,3)), tools=sum(prices.slice(3))
  const groups=p.mutu.map((_,i)=>{
    const full=tools*p.pengaliHarga[i], life=p.umur[i]
    const unit=used+full/life
    const win=solo(i,step)
    const count=attempts(win).expected
    const expense=unit+(i===2?p.kemah:0)
    let reach=1, sets=0
    for(let k=0;k<100;k++){
      if(k%life===0) sets+=reach
      reach*=1-win(k)
    }
    assert.ok(reach<1e-20)
    return {unit,full,expense,count,first:expense*count,cash:(expense-full/life)*count+sets*full}
  })
  const threshold=(groups[0].first/groups[1].count-used)*p.umur[1]/tools
  const shared=p.mutu.map((_,i)=>groups[i].unit*attempts(solo(i,step,false,1)).expected)
  const low=groups[0].unit
  const learned=solo(1,step,false,.8)
  const blind=solo(1,step,false,1/3)
  const learn={
    preview:attempts(learned).expected,
    afterLoss:attempts(k=>k?learned(k):blind(k)).expected,
    guess:attempts(blind).expected
  }
  const cheapFirst=[1,2].map(i=>{
    const win=solo(i,step)
    const later=groups[i].expense*attempts(k=>win(k+1)).expected
    const trials=[0,1/3].map(accuracy=>{
      const cheap=solo(0,step,false,accuracy)
      let prefix=0,reach=1
      return range(Math.ceil((p.maksimum-p.dasar)/step)).map(j=>{
        prefix+=reach*low
        reach*=1-cheap(j)
        return prefix+reach*groups[i].expense*attempts(k=>win(k+j+1)).expected
      })
    })
    return {direct:groups[i].first,miss:trials[0][0],guess:trials[1][0],
      cheapest:Math.min(...trials.flat()),guaranteedLoss:low+later}
  })
  return {stage,prices,used,tools,groups,threshold,shared,cheapFirst,learn}
}

function policy(i,step,unit,price,known,value) {
  const plain=solo(i,step,false,p.akurasi[i],known)
  const camp=solo(i,step,true,p.akurasi[i],known)
  const cap=Math.ceil((p.maksimum-p.dasar)/step)
  let future=unit/plain(cap)
  const rows=[]
  for(let k=cap;k>=0;k--){
    const benefit=(camp(k)-plain(k))*(value??future)
    const buy=benefit>price+1e-10
    const expected=unit+(buy?price:0)+(1-(buy?camp(k):plain(k)))*future
    rows[k]={benefit,buy,expected,plain:plain(k),camp:camp(k)}
    future=expected
  }
  return rows
}

function demand(rows,groups,step,seed,fights,price=p.kemah,known=0,value=null) {
  const rules=groups.map(({unit},i)=>policy(i,step,unit,price,known,value))
  const byGroup=[0,0,0]
  const rng=random(seed)
  let potential=0,units=0,made=0,net=0,events=0,withheld=0,capacity=0
  const markets=[]
  for(const r of rows) {
    const people=r.wallets.map(cash=>({cash,order:rng()})).sort((a,b)=>a.order-b.order)
      .slice(0,Math.round(r.wallets.length*p.bagianPeserta))
    for(const [j,a] of people.entries()) {
      a.i=(events/fights+j)%3
      a.loss=0
    }
    const limit=r.batches*p.hasilResep
    capacity+=limit
    let sold=0
    for(let turn=0;turn<fights;turn++){
      const waiting=[]
      for(const a of people) {
        const rule=rules[a.i][Math.min(a.loss,rules[a.i].length-1)]
        const draw=rng()
        events++
        if(!rule.buy || a.cash<price+p.cadangan) {
          if(rule.buy) withheld++
          a.loss=draw<rule.plain?0:a.loss+1
          continue
        }
        assert.ok(rule.benefit>price)
        potential++
        waiting.push({a,draw,rule})
      }
      for(const {a,draw,rule} of waiting){
        const gets=sold<limit && (price-1)*p.hasilResep>r.recipe
        if(gets){
          sold++
          byGroup[a.i]++
          a.cash-=price
        }
        a.loss=draw<(gets?rule.camp:rule.plain)?0:a.loss+1
      }
    }
    const batches=Math.ceil(sold/p.hasilResep)
    assert.ok(batches<=r.batches)
    made+=batches*p.hasilResep
    net+=sold*(price-1)-batches*r.recipe
    units+=sold
    markets.push(sold)
  }
  const base=sum(rows.map(r=>r.sold)), revenue=sum(rows.map(r=>r.gross))
  assert.equal(units,sum(byGroup))
  return {fights,price,known,value,events,potential,withheld,capacity,units,made,byGroup,
    base,withCamp:base+units,revenue,gross:revenue+units*price,net,markets,
    firstBenefit:rules.map(s=>s[0].benefit)}
}

export function economy(rows,step,seed) {
  const costs=['lintas','L1'].map(stage=>cost(rows,stage,step))
  const {groups}=costs[0]
  const run=(...args)=>demand(rows,groups,step,seed,...args)
  const main=p.lagaLimaPekan.map(n=>run(n))
  const sensitivity=[run(5,3),run(5,4),run(5,2,1),run(5,2,3),run(5,2,0,0),run(5,2,0,60)]
  return {costs,main,sensitivity,markets:rows.map(({wallets,...rest})=>({...rest,people:wallets.length}))}
}
