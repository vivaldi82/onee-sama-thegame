import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { availableParallelism, freemem } from 'node:os'
import { Worker, parentPort, isMainThread } from 'node:worker_threads'
import { baseParams as p } from '../lanjutan/model.mjs'
import { simulate as legacy } from '../struktur/model.mjs'
import config from './parameter.json' with {type:'json'}
import c from '../struktur/beku.json' with {type:'json'}
const a=config.ASUMSI
import { simulate } from './model.mjs'
import { plan } from '../struktur/biaya.mjs'

const file = name => new URL(name, import.meta.url)
const baseline = {...c[0],...a.dasar}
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
    const tasks = configs.flatMap((x,i) => scenarios.flatMap(s => seeds.map(seed => ({...s,seed,x,i,old:name==='C'}))))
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
    const old = new Set([...p.benih,...p.benihBaru,...plan.benihValidasi])
    assert.equal(new Set(a.benihValidasi.filter(n=>!old.has(n))).size,a.benihValidasi.length)
    const variants = (x,space) => Object.entries(space).flatMap(([k,list])=>list.filter(v=>v!==x[k]).map(v=>({...x,[k]:v})))
    if (!process.argv.includes('--validasi')) {
      await batch('C',c)
      await batch('perilaku',a.mode.map(mode=>({...baseline,mode})))
      let win=rounds.at(-1).options.find(o=>o.x.mode===baseline.mode)
      for (let i=0;;i++) {
        const best=await batch('cari'+i,variants(win.x,a.ruang))
        if (rank(best,win)>=0) break
        win=best
      }
      const x=win.x
      await batch('pilihan',[x])
      await batch('rentang',variants(x,{upah:Object.keys(p.upah),biaya:p.potongan,batas:p.batas}))
      await batch('kepekaan',variants(x,a.peka))
      await batch('serah',[{...x,serah:true,batas:a.penyerahan.batas}])
      let alt=await batch('aturan',Object.keys(a.usulan).map(aturan=>({...x,aturan})))
      for (let i=0;;i++) {
        const best=await batch('usulan'+i,variants(alt.x,a.ruang))
        if (rank(best,alt)>=0) break
        alt=best
      }
      await batch('pilihanAturan',[alt.x])
      await batch('rentangAturan',variants(alt.x,{upah:Object.keys(p.upah),biaya:p.potongan,batas:p.batas}))
      await batch('pekaAturan',variants(alt.x,a.peka))
      await batch('umur', [x,alt.x].flatMap(v=>a.ruang.pemakaianBaru.map(pemakaianBaru=>({...v,pemakaianBaru}))))
      save('penalaan')
      writeFileSync(file('beku.json'),JSON.stringify([x,alt.x],null,2)+'\n')
      raw.length=0
      rounds.length=0
    }
    if (!process.argv.includes('--penalaan')) {
      const training=JSON.parse(readFileSync(file('penalaan.json')))
      const frozen=JSON.parse(readFileSync(file('beku.json')))
      const best = name => training.rounds.find(r=>r.name===name).options.slice().sort(rank)[0].x
      assert.deepEqual(frozen,[best('pilihan'),best('pilihanAturan')])
      await batch('C',c,tests,a.benihValidasi)
      await batch('validasi',frozen,tests,a.benihValidasi)
      const eventTests=tests.filter(t=>['campuran','harian'].includes(t.scenario) && p.ukuran.includes(t.size))
      await batch('eventAktif',frozen.map(x=>({...x,batas:p.ujiLanjutan.batas})),eventTests,a.benihValidasi)
      save('validasi')
    }
  } finally {
    await Promise.all(workers.map(w=>w.terminate()))
  }
}
