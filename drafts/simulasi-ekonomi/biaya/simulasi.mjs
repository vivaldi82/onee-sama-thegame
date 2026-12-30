import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { availableParallelism, freemem } from 'node:os'
import { Worker, parentPort, isMainThread } from 'node:worker_threads'
import { baseParams as p,g } from '../lanjutan/model.mjs'
import prior from '../permintaan/parameter.json' with {type:'json'}
import config from './parameter.json' with {type:'json'}
import d from '../kegiatan/beku.json' with {type:'json'}
const a=config.ASUMSI
import { simulate } from './model.mjs'
import { plan } from '../struktur/biaya.mjs'

const file = name => new URL(name, import.meta.url)
import previous from '../kegiatan/parameter.json' with {type:'json'}
import { grid, sample, neighbors, choose, reserve } from './pilih.mjs'
const baseline = d[0]
const basic = p.ukuran.map(size => ({size,scenario:'campuran'}))
const tests = p.ukuran.flatMap(size => p.skenario.map(scenario => ({size,scenario})))
for (const size of ['timpang','kosong']) tests.push({size,scenario:'campuran'})
const sum = a => a.reduce((s,n) => s+n,0)
function summary(runs) {
  const mean = fn => sum(runs.map(fn))/runs.length
  return {
    gagal:sum(runs.map(r=>r.failed)), proporsi:Object.fromEntries(Object.keys(p.profesi).map(job=>{
      const rows=runs.flatMap(t=>Object.entries(t.team[job].uji).map(([tier,v])=>v.neto===null || v.neto<=p.upah[t.wage][g.keahlian.indexOf(tier)]))
      return [job,rows.filter(Boolean).length/rows.length]
    })),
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
    const old=new Set([...p.benih,...p.benihBaru,...plan.benihValidasi,...prior.ASUMSI.benihValidasi,...previous.ASUMSI.benihValidasi])
    assert.equal(new Set(a.benihValidasi.filter(n=>!old.has(n))).size,a.benihValidasi.length)
    if (!process.argv.includes('--validasi')) {
      await batch('diagnosis',a.pekan.flatMap(pekan=>a.modal.map(modal=>({...baseline,pekan,modal}))),basic,previous.ASUMSI.benihValidasi)
      save('diagnosis')
      raw.length=rounds.length=0
    }
    if (!process.argv.includes('--validasi') && !process.argv.includes('--diagnosis')) {
      await batch('kontrol',[baseline])
      const tools=grid(false)
      await batch('alat',sample([baseline],tools,a.sampelAlat))
      await batch('alatLokal',neighbors(reserve(rounds),tools))
      const all=grid(true)
      await batch('semua',sample(reserve(rounds),all,a.sampelSemua))
      await batch('semuaLokal',neighbors(reserve(rounds),all))
      const frozen=choose(rounds)
      for (const [i,x] of frozen.entries()) {
        await batch('rentang'+i, Object.entries({upah:Object.keys(p.upah),biaya:p.potongan,batas:p.batas})
          .flatMap(([key,list])=>list.filter(v=>v!==x[key]).map(v=>({...x,[key]:v}))))
      }
      save('penalaan')
      writeFileSync(file('beku.json'),JSON.stringify(frozen,null,2)+'\n')
      raw.length=0
      rounds.length=0
    }
    if (!process.argv.includes('--penalaan') && !process.argv.includes('--diagnosis')) {
      const training=JSON.parse(readFileSync(file('penalaan.json')))
      const frozen=JSON.parse(readFileSync(file('beku.json')))
      assert.deepEqual(frozen,choose(training.rounds))
      const variants=a.minat.flatMap(minat=>[baseline,...frozen].map(x=>({...x,minat})))
      await batch('validasi',variants,tests,a.benihValidasi)
      const eventTests=tests.filter(t=>['campuran','harian'].includes(t.scenario) && p.ukuran.includes(t.size))
      await batch('eventAktif',variants.map(x=>({...x,batas:p.ujiLanjutan.batas})),eventTests,a.benihValidasi)
      save('validasi')
    }
  } finally {
    await Promise.all(workers.map(w=>w.terminate()))
  }
}
