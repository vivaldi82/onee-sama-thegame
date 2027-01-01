import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {isMainThread,parentPort,workerData,Worker} from 'node:worker_threads'
import {simulate,random} from '../deteksi-akun/model.mjs'
import {pasar,jumlah,variasi} from '../deteksi-akun/pasar.mjs'
import {baca,kelas} from '../deteksi-akun/nilai.mjs'
import lama from '../deteksi-akun/beku.json' with {type:'json'}
import ekonomi from '../toko-onee-sama/beku.json' with {type:'json'}
import cfg from './beku.json' with {type:'json'}

export function baru(c){
  if(!c.passed) return 0
  const kuat=c.list.filter(r=>r.signs.hidup && r.signs.harga && 100*r.back<=cfg.backPercent*r.value)
  return kuat.length>=2?2:Math.min(1,kelas(c,'ringkas'))
}

const urut=n=>Array.from({length:n},(_,i)=>i)
const hari=86400
const total=arr=>arr.reduce((a,b)=>a+b,0)
const bulat=v=>+v.toFixed(5)
const rasio=(a,b)=>bulat(a*100/b)

export function buat({size,seed,mode,n,form='',kontrol=false,hariBeli=4}){
  const teman=mode==='teman', pelaku=mode==='balik12'
  const santai=form.includes('S'),cepat=form.includes('C')
  const acak=random(seed^0x84a17),jam=random(seed^0x51b40)
  const int=(r,a,b)=>a+Math.floor(r()*(b-a+1))
  const utama=pelaku?int(acak,0,size-1):0
  const ids=urut(n).map(i=>(utama+i+1)%size)
  const kelompok=teman?[urut(5),urut(5).map(i=>i+5)]:[[utama,...ids]]
  const anggota=new Set(kelompok.flat())
  const players=[],trades=[],label=Array(size).fill('umum')
  const kirim=Array(size).fill(0),balik=Array(size).fill(0)
  let day,orders,all
  const trial={
    join(a){
      const id=a.slot
      a.box=[];a.kept={}
      a.circle=!pelaku && (anggota.has(id) || teman && id===10)
      a.alt=pelaku?ids.includes(id):santai && anggota.has(id)
      if(a.circle) a.profile=2
      if(mode==='3' && a.circle) a.suka=0
      if(pelaku && id===utama) a.profile=1
      if(anggota.has(id)) label[id]=pelaku?(id===utama?'utama':'dummy'):'kelompok'
      if(teman && id===10) label[id]='pembanding'
      players.push({id,created:0,events:[]})
    },
    excluded(){return false},
    plan(active,d){
      all=active;day=d;orders=[]
      for(const a of all) a.demand=0
      const dow=(d-1)%7,week=Math.floor((d-1)/7)
      function pesan(i,j,q=1){
        all[j].demand+=q
        orders.push([all[i],all[j],q])
      }
      if(teman){
        if(dow<4) for(const [i,g] of kelompok.entries()){
          pesan(g[dow+1],g[0],i?4:1)
          pesan(g[dow+1],10)
        }
      }else if(pelaku){
        for(let i=0;i<n;i++) if(dow===6-i%5){
          const id=ids[(i+week)%n]
          pesan(id,utama)
          all[id].demand++
        }
      }else for(const [i,id] of ids.entries()) if(dow===3+i){
        pesan(id,utama)
        if((mode==='1' || mode==='4') && week===i) pesan(utama,id)
      }
    },
    action(a,cmd){
      const events=players[a.slot].events
      events.push([cmd,(day-1)*hari+43200+events.length*10])
    },
    sale(a,lot,d,g,reason){
      const b=lot.seller.slot,at=(d-1)*hari+75600+trades.length%7000
      const lag=reason==='sah'?(cepat && jam()<.85?int(jam,2,12):int(jam,3,600)):
        reason==='arah' && jam()<.85?int(jam,2,12):int(jam,5,7200)
      trades.push({a:a.slot,b,k:lot.k,g,q:lot.n,at,open:at-lag,used:['alat','praktik','titipan','resep'].includes(reason)})
      players[a.slot].events.push([6,at])
      players[b].events.push([7,at-lag])
    },
    execute({sell,belanjaToko,x}){
      if(kontrol) return
      if(santai && [2,9,16,23,27].slice(0,hariBeli).includes(day)){
        for(const id of anggota) belanjaToko(all[id],'koleksi',x.koleksi.harga)
      }
      if(mode==='3') for(const id of anggota){
        const a=all[id]
        if(!a.koleksi && a.cash>=300+x.koleksi.harga) belanjaToko(a,'koleksi',x.koleksi.harga)
      }
      for(const [a,b,q] of orders){
        const harga=b.box[0]?.price
        if(pelaku){
          const id=a.slot,bid=a.cash
          if(!a.unlocked || !b.unlocked || !(bid>harga*2) || !sell(a,b,bid,'arah')) continue
          kirim[id]+=bid
          const kembali=Math.round(kirim[id]*.12)-balik[id]
          if(kembali>a.box[0]?.price/2 && sell(b,a,kembali,'arah')) balik[id]+=kembali
        }else{
          const price=harga*(Number(mode)>=3?3:1)
          assert.ok(a.unlocked && b.unlocked && a.cash>=q*price && b.box.length>=q,
            JSON.stringify({seed,size,mode,n,form,day,a:a.slot,b:b.slot,cash:a.cash,price,q,stock:b.box.length}))
          for(let i=0;i<q;i++) assert.ok(sell(a,b,price,'sah'))
        }
      }
    },
    finish(active){
      const b=active[utama],cash=b.cash,shop=b.discretionary??0
      if(kontrol) return {cash,shop}
      for(const p of players){
        const energi=[0,0,0,0],pribadi=new Set()
        p.events.sort((a,b)=>a[1]-b[1])
        for(const [cmd,t] of p.events){
          if(cmd<=3) energi[Math.floor(t/(7*hari))]++
          if(cmd===4 || cmd===5) pribadi.add(Math.floor(t/hari))
        }
        assert.ok(energi.every(e=>e<=24))
        if(!anggota.has(p.id)) continue
        if(santai) assert.equal(pribadi.size,hariBeli)
        if(mode==='3') assert.ok(pribadi.size && p.events.some(([cmd])=>cmd===2))
      }
      if(teman) for(const [i,g] of kelompok.entries()) for(const id of g.slice(1)){
        const rows=trades.filter(t=>t.a===id)
        assert.equal(total(rows.map(t=>t.g))*(i?8:5),total(rows.filter(t=>t.b===g[0]).map(t=>t.g))*10)
      }
      return {players,trades,label,utama,cash,shop,kelompok,ids,kirim,balik}
    }
  }
  return simulate({size,seed,minat:cfg.practice,x:ekonomi.x,trial})
}

function satu(seed){
  const tabel={},contoh={},hash=createHash('sha256')
  function catat(k,nilai,extra={}){
    const row=tabel[k]??={n:0}
    row.n++
    for(const [i,m] of cfg.methods.entries()){
      const cls=nilai[i]
      row[m]??=[0,0,0]
      row[m][cls]++
    }
    for(const [key,v] of Object.entries(extra)){
      if(key.startsWith('min')) row[key]=Math.min(row[key]??v,v)
      else if(key.startsWith('max')) row[key]=Math.max(row[key]??v,v)
      else row[key]=(row[key]??0)+v
    }
  }
  function run(opts){
    const {mode,n,size,form,hariBeli}=opts
    const banding=hariBeli===5,pelaku=cfg.modes.includes(mode)
    const pasarUji=variasi.includes(mode)?pasar:buat
    const m=pasarUji(opts)
    const cases=baca(m.players,m.trades,cfg.rule)
    const nilai=cases.map(c=>[kelas(c,'ringkas'),kelas(c,'dua'),baru(c)])
    hash.update(JSON.stringify([opts,nilai,m.cash,m.shop,m.trades.length]))
    for(const [i,v] of nilai.entries()){
      assert.ok(v[2]<=v[1] && v[1]<=v[0] && !!v[0]===!!v[2])
      if(m.label[i]==='umum' && !banding){
        catat('akun/umum',v)
        catat('umum/'+size,v)
      }
    }
    function bukti(key,id){
      const c=cases[id]
      if(c.passed && !contoh[key]) contoh[key]={seed,size,n,id,kelas:nilai[id],pemasok:c.list}
    }
    if(pelaku){
      const kontrol=pasarUji({...opts,kontrol:true})
      const v=nilai[m.utama],saldo=m.cash-kontrol.cash,hasil=saldo+m.shop-kontrol.shop
      const extra={saldo,hasil,lolos:v[2]?0:hasil}
      if(mode==='balik12'){
        const bagian=m.ids.filter(i=>m.kirim[i]>0).map(i=>rasio(m.balik[i],m.kirim[i]))
        const c=cases[m.utama]
        const relasi=c.list.filter(r=>m.ids.includes(r.src))
        Object.assign(extra,{dummy:n,membayar:bagian.length,kembali:bagian.filter(p=>p>10).length,
          dekat12:bagian.filter(p=>p>=11 && p<=13).length,
          kirim:total(m.kirim),balik:total(m.balik),tersaring:relasi.length,
          lewat10:relasi.filter(r=>r.back*10>r.value).length})
        if(bagian.length) Object.assign(extra,{minBalik:Math.min(...bagian),maxBalik:Math.max(...bagian)})
      }
      if(mode.startsWith('samar')) Object.assign(extra,{luar:m.external,bayar:m.paid})
      for(const k of [mode,mode+'/'+n,mode+'/'+n+'/'+size]) catat('pelaku/'+k,v,extra)
      if(n>=2) catat('pelaku/'+mode+'/2+',v,extra)
      if(n===4) bukti(mode,m.utama)
      hash.update(JSON.stringify([kontrol,extra]))
      return
    }
    for(const [index,g] of m.kelompok.entries()){
      const jenis=mode==='teman'?['teman50','teman80'][index]:banding?'5b':mode
      const key=[jenis,g.length,form].join('/')
      const duaArah=mode==='1' || mode==='4'
      const nilaiGrup=cfg.methods.map((_,i)=>Math.max(...(duaArah?g:[g[0]]).map(id=>nilai[id][i])))
      const extra={}
      if(duaArah){
        const p=g.slice(1).map(id=>{
          const beli=(a,b)=>total(m.trades.filter(t=>t.a===a && t.b===b).map(t=>t.g))
          const maju=beli(id,g[0]),mundur=beli(g[0],id)
          assert.ok(maju && mundur && mundur*10>maju)
          return rasio(mundur,maju)
        })
        Object.assign(extra,{minBalik:Math.min(...p),maxBalik:Math.max(...p),jumlahPersen:total(p),pasang:p.length})
      }
      const c=cases[g[0]]
      if(c.passed){
        const relasi=c.list.filter(r=>g.includes(r.src))
        Object.assign(extra,{tersaring:relasi.length,cepat:relasi.filter(r=>r.signs.jeda).length,
          lewat10:relasi.filter(r=>r.back*10>r.value).length})
        if(duaArah) assert.equal(extra.tersaring,extra.lewat10)
      }
      catat('kelompok/'+key,nilaiGrup,extra)
      catat('pasar/'+key+'/'+size,nilaiGrup,extra)
      for(const id of g){
        catat('anggota/'+key,nilai[id])
        catat('akun/'+jenis,nilai[id])
        if(!banding) catat('akun/'+(mode==='teman'?'teman':mode==='5'?'batas':'keluarga'),nilai[id])
      }
      bukti(jenis+'/'+form,g[0])
    }
  }
  for(const size of cfg.sizes){
    for(const mode of cfg.modes) for(const n of cfg.dummy) run({size,seed,mode,n})
    for(const mode of ['1','2','3','4','5']) for(const n of cfg.members){
      for(const form of cfg.forms[mode]) run({size,seed,mode,n:n-1,form})
      if(mode==='5') run({size,seed,mode,n:n-1,form:'S',hariBeli:5})
    }
    for(const form of cfg.forms.teman50) run({size,seed,mode:'teman',n:4,form})
  }
  return {tabel,contoh,hash:hash.digest('hex')}
}

function rangkum(rows){
  const tabel={},contoh={},syarat={}
  for(const row of rows){
    for(const [k,v] of Object.entries(row.contoh)) contoh[k]??=v
    for(const [key,r] of Object.entries(row.tabel)){
      const t=tabel[key]??={}
      for(const [k,v] of Object.entries(r)){
        if(Array.isArray(v)) t[k]=v.map((x,i)=>x+(t[k]?.[i]??0))
        else if(k.startsWith('min')) t[k]=Math.min(t[k]??v,v)
        else if(k.startsWith('max')) t[k]=Math.max(t[k]??v,v)
        else t[k]=(t[k]??0)+v
      }
    }
  }
  for(const [key,t] of Object.entries(tabel)){
    const [jenis,pola,n,size]=key.split('/')
    for(const m of cfg.methods) assert.equal(total(t[m]),t.n)
    const [bebas,lihat,kuat]=t.baru
    if(jenis==='pelaku'){
      Object.assign(t,{rcPekan:bulat(t.hasil/(4*t.n)),saldoPekan:bulat(t.saldo/(4*t.n)),rcLolos:bebas?bulat(t.lolos/(4*bebas)):null})
      if(t.kirim) t.persenBalik=rasio(t.balik,t.kirim)
      if(t.luar) t.persenLuar=rasio(t.luar,t.luar+t.bayar)
      if(size && +n>=2 && ['polos','wajar'].includes(pola)){
        const kena=kuat+(pola==='wajar'?lihat:0)
        syarat[key]={kena,n:t.n,lulus:kena*10>=9*t.n}
      }
    }
    if(jenis==='kelompok'){
      assert.ok(t.n>=100)
      if(t.pasang) t.rerataBalik=bulat(t.jumlahPersen/t.pasang)
    }
    if(jenis==='kelompok' && !pola.startsWith('5') || jenis==='umum' || key==='akun/umum'){
      syarat[key]={kuat,n:t.n,lulus:kuat*100<=t.n}
    }
    if(jenis==='akun' || jenis==='anggota') t.tinjauPer1000=bulat(1000*lihat/t.n)
  }
  for(const [k,forms] of Object.entries(cfg.forms)) for(const f of forms){
    for(const n of k.startsWith('teman')?[5]:cfg.members) assert.equal(tabel['kelompok/'+[k,n,f].join('/')].n,rows.length*2)
  }
  assert.equal(Object.keys(syarat).length,12+39+8+3)
  return {beku:cfg,urutan:['bersama','tinjau','kuat'],lulus:Object.values(syarat).every(s=>s.lulus),
    syarat,tabel,contoh,hash:rows.map(r=>r.hash)}
}

export async function hitung(){
  assert.deepEqual(cfg.rule,lama.rule)
  assert.deepEqual(cfg.dummy,jumlah)
  assert.deepEqual(cfg.modes,[...variasi,'balik12'])
  assert.deepEqual(cfg.sizes,[50,100])
  assert.equal(new Set(cfg.seeds).size,cfg.seeds.length)
  assert.ok(cfg.seeds.length>=50 && cfg.seeds.every(s=>![...lama.seeds,...lama.latihan,...ekonomi.seeds].includes(s)))
  const workers=6
  const parts=await Promise.all(urut(workers).map(i=>new Promise((resolve,reject)=>{
    const w=new Worker(new URL(import.meta.url),{workerData:cfg.seeds.filter((_,j)=>j%workers===i)})
    w.once('message',resolve).once('error',reject)
    w.once('exit',code=>{if(code) reject(Error('worker '+code))})
  })))
  return rangkum(cfg.seeds.map((_,i)=>parts[i%workers][Math.floor(i/workers)]))
}

if(!isMainThread) parentPort.postMessage(workerData.map(satu))
else if(import.meta.main){
  assert.equal(process.argv[2],'--simpan')
  const hasil=await hitung()
  writeFileSync(new URL('hasil.json',import.meta.url),JSON.stringify(hasil,null,2)+'\n',{flag:'wx'})
  console.log('Jumlah syarat',Object.keys(hasil.syarat).length,'lulus',hasil.lulus)
}
