import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { availableParallelism, freemem } from 'node:os'
import { Worker, parentPort, isMainThread } from 'node:worker_threads'
import { baseParams as p } from '../lanjutan/model.mjs'
import prior from '../permintaan/parameter.json' with {type:'json'}
import config from './parameter.json' with {type:'json'}
import d from '../permintaan/beku.json' with {type:'json'}
const a=config.ASUMSI
import { simulate } from './model.mjs'
import { plan } from '../struktur/biaya.mjs'

const file = name => new URL(name, import.meta.url)
const baseline = {...d[0],rutin:true,minat:a.minat}
const basic = p.ukuran.map(size => ({size,scenario:'campuran'}))
const tests = p.ukuran.flatMap(size => p.skenario.map(scenario => ({size,scenario})))
for (const size of ['timpang','kosong']) tests.push({size,scenario:'campuran'})
const sum = a => a.reduce((s,n) => s+n,0)
function summary(runs) {
  const mean = fn => sum(runs.map(fn))/runs.length
  return {
    n:runs.length, beli:sum(runs.map(r=>r.trials?.beli??0)), sehat:runs.filter(r => r.sehat).length,
    penalty:mean(r => r.penalty), drift:mean(r => r.drift), spread:mean(r => r.spread),
    defects:mean(r => r.defects), failed:mean(r => r.failed/r.pairs),
    checks:Object.fromEntries(Object.keys(runs[0].checks).map(k => [k,runs.filter(r => r.checks[k]).length]))
  }
}
const rank = (a,b) => b.sehat-a.sehat || a.penalty-b.penalty

if (!isMainThread) {
  parentPort.on('message', task => {

    const run = simulate(task)
    assert.deepEqual(run,simulate(task))
    parentPort.postMessage(run)
  })
} else {
  const limit = Math.max(1,Math.min(6,availableParallelism()-2,Math.floor(freemem()/2**29)-1))
  const workers = Array.from({length:limit},() => new Worker(new URL(import.meta.url)))
  const raw = []
  const rounds = []
  async function batch(name, configs, scenarios=basic, seeds=p.benih) {
    const tasks = configs.flatMap((x,i) => scenarios.flatMap(s => seeds.map(seed => ({...s,seed,x,i}))))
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
    const old=new Set([...p.benih,...p.benihBaru,...plan.benihValidasi,...prior.ASUMSI.benihValidasi])
    assert.equal(new Set(a.benihValidasi.filter(n=>!old.has(n))).size,a.benihValidasi.length)
    const names=['latihan','album','pameran','gabungan']
    const eligible = round => round.options.filter(o=>o.beli>0).sort(rank)[0]
    const choose = data => names.map(name=>eligible(data.find(r=>r.name===name))).sort(rank).slice(0,2).map(o=>o.x)
    if (!process.argv.includes('--validasi')) {
      await batch('kontrol',[d[0],baseline])
      await batch('latihan',a.latihan.bonus.map(latihan=>({...baseline,latihan})))
      await batch('album',a.album.bonus.map(album=>({...baseline,album})))
      await batch('pameran',a.pameran.bahan.flatMap(bahan=>a.pameran.bonus.map(pameran=>({...baseline,bahan,pameran}))))
      const {bahan}=eligible(rounds.at(-1)).x
      await batch('gabungan',a.latihan.bonus.filter(Boolean).flatMap(latihan=>
        a.pameran.bonus.filter(Boolean).map(pameran=>({...baseline,latihan,bahan,pameran}))))
      const frozen=choose(rounds)
      for (const [i,x] of frozen.entries()) {
        await batch('minat'+i,a.ujiMinat.map(minat=>({...x,minat})))
        await batch('umur'+i,a.umur.map(pemakaianBaru=>({...x,pemakaianBaru})))
        await batch('rentang'+i, Object.entries({upah:Object.keys(p.upah),biaya:p.potongan,batas:p.batas})
          .flatMap(([key,list])=>list.filter(v=>v!==x[key]).map(v=>({...x,[key]:v}))))
      }
      save('penalaan')
      writeFileSync(file('beku.json'),JSON.stringify(frozen,null,2)+'\n')
      raw.length=0
      rounds.length=0
    }
    if (!process.argv.includes('--penalaan')) {
      const training=JSON.parse(readFileSync(file('penalaan.json')))
      const frozen=JSON.parse(readFileSync(file('beku.json')))
      assert.deepEqual(frozen,choose(training.rounds))
      const variants=[d[0],baseline,...frozen]
      await batch('validasi',variants,tests,a.benihValidasi)
      const eventTests=tests.filter(t=>['campuran','harian'].includes(t.scenario) && p.ukuran.includes(t.size))
      await batch('eventAktif',variants.map(x=>({...x,batas:p.ujiLanjutan.batas})),eventTests,a.benihValidasi)
      save('validasi')
    }
  } finally {
    await Promise.all(workers.map(w=>w.terminate()))
  }
}
