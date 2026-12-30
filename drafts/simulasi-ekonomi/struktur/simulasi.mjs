import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { availableParallelism, freemem } from 'node:os'
import { Worker, parentPort, isMainThread } from 'node:worker_threads'
import { simulate as legacy, baseParams as p, settings } from '../lanjutan/model.mjs'
import { simulate } from './model.mjs'
import { design, capacity, plan as a } from './biaya.mjs'

const file = name => new URL(name, import.meta.url)
const baseline = [{boss:0,karya:0},p.pilihan,p.pembanding]
const basic = p.ukuran.map(size => ({size,scenario:'campuran'}))
const tests = p.ukuran.flatMap(size => p.skenario.map(scenario => ({size,scenario})))
for (const size of ['timpang','kosong']) tests.push({size,scenario:'campuran'})
const sum = a => a.reduce((s,n) => s+n,0)
function summary(runs) {
  const mean = fn => sum(runs.map(fn))/runs.length
  return {
    n:runs.length, sehat:runs.filter(r => r.sehat).length,
    penalty:mean(r => r.penalty), drift:mean(r => r.drift), spread:mean(r => r.spread),
    defects:mean(r => r.defects), failed:mean(r => r.failed/r.pairs),
    checks:Object.fromEntries(Object.keys(runs[0].checks).map(k => [k,runs.filter(r => r.checks[k]).length]))
  }
}
const rank = (a,b) => b.sehat-a.sehat || a.penalty-b.penalty

if (!isMainThread) {
  parentPort.on('message', task => {
    const runModel = task.old ? legacy : simulate
    const run = runModel(task)
    assert.deepEqual(run,runModel(task))
    parentPort.postMessage(run)
  })
} else {
  const limit = Math.max(1,Math.min(6,availableParallelism()-2,Math.floor(freemem()/2**29)-1))
  const workers = Array.from({length:limit},() => new Worker(new URL(import.meta.url)))
  const raw = []
  const rounds = []
  async function batch(name, configs, scenarios=basic, seeds=p.benih) {
    const tasks = configs.flatMap((x,i) => scenarios.flatMap(s => seeds.map(seed => ({...s,seed,x,i,old:name==='lama'}))))
    let next = 0
    const results = []
    await Promise.all(workers.map(worker => new Promise((resolve,reject) => {
      function send() {
        if (next >= tasks.length) {
          worker.off('error',reject)
          return resolve()
        }
        const id = next++
        worker.once('message',r => {
          results[id] = r
          send()
        })
        worker.postMessage(tasks[id])
      }
      worker.once('error',reject)
      send()
    })))
    const options = configs.map((x,i) => {
      const runs = results.filter((_,idx) => tasks[idx].i === i)
      raw.push({name,i,x,runs})
      return {i,x,...summary(runs)}
    })
    const best = options.slice().sort(rank)[0]
    rounds.push({name,options,best:best.i})
    console.log(name,best.i,best.penalty.toFixed(4),Object.values(best.checks).join('/'),
      'cacat',best.defects.toFixed(2),'gagal',best.failed.toFixed(2),'beda',best.spread.toFixed(2))
    return best
  }
  function save(name) {
    const n = sum(raw.map(b => b.runs.length))
    writeFileSync(file(name+'.json.gz'),gzipSync(JSON.stringify(raw),{level:1}))
    writeFileSync(file(name+'.json'),JSON.stringify({n,rounds},null,2)+'\n')
    console.log('PASS',n,'uji x 2, neraca harian, nonnegatif, determinisme, pekerja',limit)
  }
  try {
    const old = new Set([...p.benih,...p.benihBaru])
    assert.equal(new Set(a.benihValidasi.filter(n=>!old.has(n))).size,a.benihValidasi.length)
    if (!process.argv.includes('--validasi')) {
      const capacityTests = {}
      for (const [label,params] of Object.entries({awal:settings({}),A:settings(p.pilihan),biaya:design(a.awal).p})) {
        const t = params.alat
        const life = (t.pemakaianBaru+t.jatahMandiri*t.tambahanMandiri)*(1+t.jatahProfesi)
        capacityTests[label] = Object.fromEntries(p.ukuran.map(size=>[size,capacity(params,size,life)]))
      }
      writeFileSync(file('kelayakan.json'),JSON.stringify(capacityTests,null,2)+'\n')
      await batch('lama',baseline)
      const compare = x => [{tetap:true,adaptif:false},{premi:0,adaptif:false},{adaptif:false},{premi:0,adaptif:true},{adaptif:true},{modal:1}]
        .map(d=>({...x,...d}))
      await batch('perilaku',compare(a.awal))
      const search = a.pencarian
      let state = search.benih
      const draw = arr => {
        state = (Math.imul(1664525,state)+1013904223)>>>0
        return arr[Math.floor(state/2**32*arr.length)]
      }
      const keys = Object.keys(a.ruang)
      const start = {...a.awal}
      const defaults = design(start).p
      for (const k of keys) {
        if (k.startsWith('hasil')) start[k] = defaults.profesi[k.slice(5)].hasil
        if (k.startsWith('energi') && k!=='energiAlat') start[k] = defaults.profesi[k.slice(6)].energi
        start[k] ??= defaults.alat[k]
        assert.ok(a.ruang[k].includes(start[k]),k)
      }
      const seen = new Set()
      const unique = (n,generate) => {
        const items = []
        while (items.length<n) {
          const x = generate()
          const id = JSON.stringify(x)
          if (seen.has(id)) continue
          seen.add(id)
          items.push(x)
        }
        return items
      }
      const grid = unique(search.sampel,()=>({...start,...Object.fromEntries(keys.map(k=>[k,draw(a.ruang[k])]))}))
      const coarse = await batch('gabungan',[start,...grid].flatMap(x=>[x,{...x,adaptif:false}]))
      let elite = rounds.at(-1).options.slice().sort(rank).slice(0,search.elite)
      let stale = 0
      for (let i=0;i<search.putaran && stale<search.stagnasi;i++) {
        const options = unique(search.tetangga,()=>{
          const x = {...draw(elite).x}
          const first = draw(keys)
          for (const k of [first,draw(keys.filter(k=>k!==first))]) {
            const vals = a.ruang[k]
            x[k] = draw(vals.filter((v,j)=>Math.abs(j-vals.indexOf(x[k]))===1))
          }
          return x
        })
        const best = await batch('lokal'+i,options)
        stale = rank(best,elite[0])<0 ? 0 : stale+1
        elite = [...elite,...rounds.at(-1).options].sort(rank).slice(0,search.elite)
      }
      let win = elite[0]
      console.log('gabungan ke lokal',coarse.penalty,win.penalty)
      const variants = (x,space) => Object.entries(space).flatMap(([k,list])=>list.filter(v=>v!==x[k]).map(v=>({...x,[k]:v})))
      stale = 0
      for (let i=0;stale<search.stagnasi;i++) {
        const local = variants(win.x,{...a.ruang,adaptif:[true,false]})
        const block = local.filter((_,j)=>j%search.stagnasi===stale)
        const best = await batch('akhir'+i,block)
        if (rank(best,win)<0) { win=best; stale=0 }
        else stale++
      }
      const x = win.x
      const selected = design(x)
      const life = selected.life(selected.p.alat.pemakaianBaru)
      capacityTests.kandidat = Object.fromEntries(p.ukuran.map(size=>[size,capacity(selected.p,size,life)]))
      writeFileSync(file('kelayakan.json'),JSON.stringify(capacityTests,null,2)+'\n')
      await batch('pilihan',[x])
      await batch('perilakuAkhir',compare(x))
      await batch('rentang',variants(x,{upah:Object.keys(p.upah),biaya:p.potongan,batas:p.batas}))
      await batch('kepekaan',variants(x,{...a.kepekaan,...(x.adaptif ? {} : {cadangan:[],stock:p.variasi.stock})}))
      await batch('aturan',[{luwes:true},{aus:true}].map(d=>({...x,...d})))
      await batch('enam',[{...x,enam:true}])
      await batch('rotasi',a.rotasiKecil.map((_,rotasi)=>({...x,enam:true,rotasi})),basic.slice(0,1))
      save('penalaan')
      raw.length = 0
      rounds.length = 0
    }
    if (!process.argv.includes('--penalaan')) {
      const training = JSON.parse(readFileSync(file('penalaan.json')))
      const frozen = JSON.parse(readFileSync(file('beku.json')))
      const options = name => training.rounds.find(r=>r.name===name).options
      const winner = options('pilihan')[0]
      const alt = options('aturan').slice().sort(rank)[0]
      assert.deepEqual(frozen,[winner.x,...(rank(alt,winner)<0 ? [alt.x] : [])])
      await batch('lama',baseline,tests,a.benihValidasi)
      await batch('validasi',frozen,tests,a.benihValidasi)
      const eventTests = tests.filter(t=>['campuran','harian'].includes(t.scenario) && p.ukuran.includes(t.size))
      await batch('eventAktif',frozen.map(x=>({...x,batas:p.ujiLanjutan.batas})),eventTests,a.benihValidasi)
      save('validasi')
    }
  } finally {
    await Promise.all(workers.map(w => w.terminate()))
  }
}
