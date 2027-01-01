import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {lanjut,products} from './barang.mjs'
import {validasi} from './saring.mjs'
import {chance,sizes,solo} from '../boss/peluang.mjs'
import p from '../boss/parameter.json' with {type:'json'}
import boss from '../boss/beku.json' with {type:'json'}
const {step}=boss

function periksaBoss(){
  const ringkas=[]
  for(const n of sizes){
    // Mutu tiap anggota adalah rata-rata dua perlengkapan. Peluang bergantung pada jumlah mutu dan kekalahan.
    let mutu=new Map([[0,[]]])
    for(let i=0;i<n;i++){
      const berikut=new Map()
      for(const [jumlah,daftar] of mutu) for(const a of p.mutu) for(const b of p.mutu){
        const q=(a+b)/2
        berikut.set(jumlah+q,[...daftar,q])
      }
      mutu=berikut
    }
    const kekuatan=new Set()
    for(const daftar of mutu.values()) for(let benar=0;benar<=3;benar++){
      for(let kalah=0;kalah<=Math.ceil(n*(p.maksimum-p.dasar)/step);kalah++){
        const rentet=Array(n).fill(0)
        rentet[0]=kalah
        const v=chance(daftar,benar,false,rentet,step)*100*n
        assert.ok(Math.abs(v-Math.round(v))<1e-9)
        kekuatan.add(Math.round(v))
        if(Math.round(v)===p.maksimum*n) break
      }
    }
    let beda=0,maksBar=0
    for(const v of kekuatan){
      let menang=0
      for(let d=1;d<=100;d++){
        if(v>=n*d) menang++
        else {
          const bar=Math.floor(10*v/(n*d))
          assert.ok(bar>=0 && bar<10)
          maksBar=Math.max(maksBar,bar)
        }
      }
      assert.equal(menang,Math.floor(v/n))
      if(menang*n!==v) beda++
    }
    assert.equal(beda>0,n>1)
    ringkas.push({anggota:n,kekuatan:kekuatan.size,berubah:beda,maksBar})
  }
  for(const [i,v] of [.4,.7,.9].entries()) assert.ok(Math.abs(solo(i,step)(0)-v)<1e-12)
  assert.equal(chance([16,16],0,false,[3,0],step),.545)
  return ringkas
}

function periksaCerita(){
  const urutan=(...xs)=>()=>{assert.ok(xs.length);return xs.shift()}
  for(const t of [[3,4,6],[2,3,5],[3,6,12]]){
    const coba=(a,b,c,mode='lanjut')=>lanjut(t[0],t,mode,urutan(a,b,c))
    assert.equal(coba(0,0,0),t[2])
    assert.equal(coba(0,2/3,0),0)
    assert.equal(coba(0,0,3/5),0)
    assert.equal(coba(.5,0,0,'campur'),t[0])
    assert.equal(coba(.49,0,0,'campur'),t[2])
    assert.equal(coba(0,1,1,'pulang'),t[0])
    assert.equal(lanjut(1,t,'lanjut',urutan(0,0,0)),t[1]===6?4:1)
  }
  for(const sukses of [false,true]){
    const a={spec:{bahan:{logam:2}},rak:{K:1},usedK:0,playerXP:0,raw:{}}
    const ledger={'baru/K':{used:0},'logam/dasar':{gift:0}}
    const random=k=>k===48133?urutan(sukses?.54:.55):urutan(0)
    const uji={paksa:false,graf:[3,4,6],perilaku:'lanjut'}
    const barang=products({x:{risiko:3},random,seed:0,market:{'logam/dasar':[]},ledger,uji})
    barang.story(a)
    assert.equal(a.rak.K,0)
    assert.equal(ledger['baru/K'].used,1)
    assert.equal(barang.catat.lolosWork,+sukses)
    if(sukses) assert.equal(lanjut(3,uji.graf,uji.perilaku,urutan(0,.7,0)),0)
    assert.equal(a.raw['logam/dasar']??0,sukses?2:0)
    assert.equal(ledger['logam/dasar'].gift,barang.catat.bahanKit)
  }
}

periksaCerita()
console.table(periksaBoss())
const acuan=JSON.parse(readFileSync(new URL('hasil.json',import.meta.url)))
const ulang=await validasi()
assert.deepStrictEqual(ulang,acuan)
assert.equal(ulang.kombinasi.length,36)
for(const r of ulang.kombinasi){
  assert.equal(r.aman,r.perilaku==='pulang' || r.t[2]!==12)
  if(r.dasar==='3Semua'){
    const biasa=ulang.kombinasi.find(a=>a.dasar==='3Biasa' && a.t[2]===r.t[2] &&
      a.lingkup===r.lingkup && a.perilaku===r.perilaku)
    for(const j of ['acak','termurah']) assert.deepEqual(r[j],biasa[j])
  }
}
console.log('Identik untuk',ulang.pasarDihitung,'pasar unik. Pembanding TASK-074 cocok, 36 kombinasi diperiksa.')
