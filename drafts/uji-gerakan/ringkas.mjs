import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const groups = new Map()
const read = s=>JSON.parse(readFileSync(new URL(s+'.json',import.meta.url)))
for(const file of ['laptop','ponsel']) {
  const {meta,data,errors} = read(file)
  assert.equal(meta.compositing,'enabled')
  assert.deepEqual(errors,[])
  for (const g of data) {
    const {key,env,rows:r} = g
    if (!groups.has(key)) groups.set(key,[])
    groups.get(key).push(g)
    assert.equal(env[3],key.endsWith('min'))
    assert.equal(env[0],key.includes('390')?390:1360)
    for (const x of Object.values(r)) {
      assert.ok(x.visible && x.dt.length)
      if (x.event) assert.ok(Number.isFinite(x.reply))
    }
    if (key.startsWith('situs')) {
      assert.deepEqual(r.beli.hits,['beli'])
      assert.equal(r.beli.proof[2],false)
      assert.equal(r.beli.proof[0].split('\n')[0],'2.184')
      assert.equal(r.beli.proof[3],10)
      assert.ok(g.bag.includes('Kristal potong ×12') && g.bag.includes('Kristal ×2'))
      assert.equal(r.hadiah.proof[0].split('\n')[0],'2.520')
      assert.ok(g.pending[0])
      assert.notEqual(r.saklar.proof[0],g.initial)
      assert.equal(r.cepat.proof[1],'tab-jual')
      assert.equal(r.cepat.focus,'tab-jual')
      assert.equal(r.tutup.focus,'k5')
      assert.ok(r.gulir.proof[0]>g.scroll0)
      assert.equal(r.usap.proof,'')
    } else {
      assert.deepEqual(r.awal.proof.slice(1),[4,13])
      assert.equal(r.tab.proof[1],5)
      assert.ok(r.buka.proof[1] && r.buka.proof[2]===2)
      assert.equal(r.tutup.proof[0],false)
      assert.equal(r.cepat.proof[0][1][0],'Uang')
      assert.equal(r.ulang.proof[0],true)
      assert.equal(r.grafik.proof[1],'translateX('+r.grafik.proof[0]+'px)')
    }
  }
}
const labels = {
  awal:'Pembukaan',sambut:'Judul sambutan',hadiah:'Hadiah, saldo, kabar',
  jeda:'Jeda kabar',usap:'Usap kabar',menu:'Menu dan isi',tab:'Tab dan isi',cepat:'Tiga tab cepat',
  kartu:'Sorot kartu',kilau:'Rincian dan kilatan',miring:'Gambar mengikuti kursor',tutup:'Tutup rincian',
  buka:'Buka rincian',beli:'Beli, tunggu, saldo, baris',saklar:'Saklar DM',gulir:'Tab sambil menggulir',
  lihat:'Sorot Lihat',tekan:'Tekan kartu',tombol:'Tekan Tutup',grafik:'Garis pandu dan keterangan',ulang:'Buka, tutup, buka cepat'
}
function quantile(array,p) {
  const x = array.slice().sort((a,b)=>a-b)
  return x[Math.ceil(p*x.length)-1]
}
const round = x=>x.toFixed(1).replace('.',',')
function range(values) {
  const l = round(Math.min(...values)),h = round(Math.max(...values))
  return l===h ? l : l+'–'+h
}
assert.equal(groups.size,8)
for (const [key,arr] of groups) {
  assert.deepEqual(arr.map(x=>x.i),[1,2,3])
  const [page,width,mode] = key.split('-')
  const title = page==='owner'?'Owner dengan penampil tiruan':'Situs'
  console.log('\n#### '+title+', '+width+' px, '+(mode?'gerak minimal':'gerak normal')+'\n')
  console.log('| Gerakan | p50 | p95 | >50 | TP | Respons |')
  console.log('|---|---:|---:|---:|---:|---:|')
  for (const id in arr[0].rows) {
    const samples = arr.map(g=>g.rows[id])
    const series = fn=>samples.map(fn)
    const fields = [labels[id],range(series(x=>quantile(x.dt,.5))),range(series(x=>quantile(x.dt,.95))),
      series(x=>x.dt.filter(t=>t>50).length).join('/'),series(x=>x.long.length).join('/'),
      samples[0].event ? range(series(x=>x.reply)) : 'n/a']
    console.log('| '+fields.join(' | ')+' |')
  }
}

console.log('\n### Halaman diam selama 30 detik\n')
console.log('| Sketsa | Lebar | Utas utama (%) | Chrome (% satu inti) | Terlihat dan tanpa input | Animasi aktif awal/akhir |')
console.log('|---|---:|---:|---:|---:|---:|')
for(const page of ['situs','owner']) {
  const {results} = read('diam-'+page)
  for(const small of [false,true]) {
    const rows=results.filter(r=>r.small===small)
    assert.equal(rows.length,3)
    assert.ok(rows.every(r=>r.seconds>=30))
    const values = k=>rows.map(r=>r[k].toFixed(3).replace('.',',')).join(' / ')
    const name = page==='situs'?'Situs':'Owner tiruan'
    const anim = rows.map(r=>r.before.anim+'/'+r.after.anim).join(', ')
    console.log('| '+[name,small?390:1360,values('main'),values('chrome'),rows.filter(r=>r.valid).length+'/3',anim].join(' | ')+' |')
  }
}
