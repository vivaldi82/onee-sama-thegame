import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { availableParallelism, freemem } from 'node:os'
import { Worker, parentPort, isMainThread } from 'node:worker_threads'
import { simulate, jobs, baseParams as p } from './model.mjs'

const file = name => new URL(name, import.meta.url)
const v = p.variasi
const grid = (key, values) => values.map(value => ({[key]:value}))
const byJob = (key, values, list = jobs) => list.flatMap(job => grid(key+job, values))
const basic = p.ukuran.map(size => ({size,scenario:'campuran'}))
const tests = p.ukuran.flatMap(size => p.skenario.map(scenario => ({size,scenario})))
for (const size of ['timpang','kosong']) tests.push({size,scenario:'campuran'})
const costs = [...grid('biaya',p.potongan),...grid('biayaMandiri',v.biayaMandiri)]
const prices = [...grid('skala',v.skala),...byJob('harga',v.relatif)]
const recipes = [...grid('pemakaianBaru',v.pemakaianBaru),...grid('bahanBuilder',v.bahanBuilder),
  ...grid('logam',v.logam),...byJob('hasil',v.hasil,jobs.filter(j => !p.profesi[j].jasa))]
const energy = [...grid('energiAlat',v.energiAlat),...byJob('energi',v.energiProfesi)]
const wages = grid('upah',Object.keys(p.upah))
const caps = grid('batas',p.batas)
const interest = ['boss','karya'].flatMap(k => grid(k,v.minat.map(n => p.akhir[k]*n)))
const sensitivity = [...interest,...['menang','targetQuest','perKarya','langkaBoss','langkaQuest',
  'tambahan','energiKarya','presence','stock','kasRendah'].flatMap(k => grid(k,v[k]))]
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
    console.log(name,best.i,JSON.stringify(best.x),best.penalty.toFixed(4),Object.values(best.checks).join('/'),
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
    assert.equal(new Set([...p.benih,...p.benihBaru]).size,p.benih.length+p.benihBaru.length)
    if (!process.argv.includes('--validasi')) {
      await batch('kontrol',[{boss:0,karya:0},{karya:0},{},...interest])
      let x = {}
      let stale = 0
      async function tune(name,changes) {
        const candidates = [{},...changes].map(d => ({...x,...d}))
        const best = await batch(name,candidates)
        stale = best.i ? 0 : stale+1
        x = best.x
        return best.sehat === basic.length*p.benih.length || stale >= 3
      }
      const sequence = [
        ['harga',grid('skala',v.skala)],['resep',recipes],['energi',energy],
        ['hargaProfesi',prices],['biaya',costs],['upah',wages],['event',caps],
        ['resep2',recipes],['energi2',energy],['harga2',prices],['biaya2',costs],
        ['upah2',wages],['event2',caps]
      ]
      for (const [name,changes] of sequence) if (await tune(name,changes)) break
      await batch('pilihan',[x])
      const variations = [...wages,...grid('biaya',p.potongan),...caps,...sensitivity,
        ...grid('pemakaianBaru',v.pemakaianBaru),...grid('skala',v.skala),
        ...grid('hasilAlchemy',[...v.hasil,p.profesi.Alchemy.hasil]),...grid('logam',v.logam),
        ...grid('bahanBuilder',v.bahanBuilder),...grid('energiAlat',v.energiAlat)]
      for (const [label,candidate] of [['A',x],['B',p.pembanding]]) {
        await batch('kepekaan'+label,variations.map(d => ({...candidate,...d})))
      }
      save('penalaan')
      raw.length = 0
      rounds.length = 0
    }
    if (!process.argv.includes('--penalaan')) {
      const training = JSON.parse(readFileSync(file('penalaan.json')))
      const last = training.rounds.find(r => r.name === 'pilihan')
      const x = last.options[0].x
      assert.deepEqual(p.pilihan,x)
      const y = p.pembanding
      await batch('validasi',[x,y,{boss:0,karya:0}],tests,p.benihBaru)
      const eventTests = tests.filter(t => ['campuran','harian'].includes(t.scenario) && p.ukuran.includes(t.size))
      await batch('eventAktif',[x,y].map(d => ({...d,batas:p.ujiLanjutan.batas})),eventTests,p.benihBaru)
      save('validasi')
    }
  } finally {
    await Promise.all(workers.map(w => w.terminate()))
  }
}
