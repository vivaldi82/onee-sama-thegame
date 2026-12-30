import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {readFileSync,writeFileSync} from 'node:fs'
import {schedule,file,load,train,c,pick,parts,A,Y} from './rencana.mjs'
import {verify} from './audit.mjs'
import {shortlist} from './nilai.mjs'
import {simulate} from './model.mjs'
import {a,pass,mean} from '../bahan-mentah/rencana.mjs'
import {curve} from './titik.mjs'
import frozen from './beku.json' with {type:'json'}

assert.deepEqual(frozen,shortlist().slice(0,2))
const ids=[A,Y,...frozen].map(b=>b.id)
const stages=['rapuh','titik0','titik1','titik2','titik3',...Object.keys(train),'lama']
const n=stages.length
if(!process.argv.includes('--awal')) for(const part of parts) for(const id of ids) {
  if(part==='peka'&&id==='A') continue
  stages.push(part+'-'+id)
}
let cases=0, held=0
for (const [index,name] of stages.entries()) {
  if(process.argv.includes('--ulang')) execFileSync(process.execPath,[fileURLToPath(file('simulasi.mjs')),name,'--cocok'],
    {stdio:'inherit',windowsHide:true})
  const rows=load(name), specs=schedule(name,frozen)
  assert.equal(rows.length,specs.length)
  for(const [i,b] of rows.entries()) {
    const {tasks,...rest}=specs[i],{runs,...config}=b
    assert.deepEqual(config,rest)
    assert.equal(runs.length,tasks.length)
    for(const [j,t] of runs.entries()) {
      const {size,scenario,seed}=t
      assert.deepEqual({size,scenario,seed},tasks[j])
      assert.equal(c.validasi.includes(seed),index>=n)
      verify(t,b.x)
      cases++
      if(index>=n) held++
      if(!i&&!j) {
        const task={size,scenario,seed,x:b.x}
        const r=simulate(task)
        assert.deepEqual(r,simulate(task))
        delete r.need
        delete r.demandFloor
        if(r.trials) delete r.trials.buku
        assert.deepEqual(JSON.parse(JSON.stringify(r)),t)
      }
    }
  }
}
const points=curve()
const first=points.find(v=>v.healthy>=c.minimum)
assert.ok(points.filter(v=>v.at>=first.at).every(v=>v.healthy>=c.minimum))
assert.equal(points.find(v=>v.joint>=c.minimum).at,first.at)
assert.equal(Math.max(...points.map(v=>v.strict)),5)
assert.equal(points[points.indexOf(first)-1].healthy,17)
const prior=load('../bahan-mentah/validasi-4')
for(const id of [A.id,Y.id]) for(const m of a.minat) {
  assert.deepEqual(pick(load('rapuh'),id,m),pick(prior,id,m))
}
const baseline=load('rapuh')
const matrix=c.sketsa.map(s=>c.minat.map(m=>pass(pick(baseline,Y.id,m,s===1?'utama':'sketsa'+s),t=>t.sehat)))
assert.deepEqual(matrix,[[2,7,10,16,19],[0,3,7,11,13],[0,0,2,6,10],[0,0,0,0,3]])
const low=['utama','sketsa0.25'].map(k=>pick(baseline,Y.id,c.minat[0],k))
assert.deepEqual(low.map(r=>[mean(r,t=>t.flow.work/t.people),100*mean(r,t=>t.drift)].map(n=>n.toFixed(1))),
  [['110.9','18.4'],['152.6','29.7']])
const last=load('saring'), ladder=load('tangga')
for(const id of c.seleksi.map(i=>'T'+i)) for(const m of a.minat) {
  assert.deepEqual(pick(last,id,m),pick(ladder,id,m))
}
console.log(stages.length+' arsip, '+cases+' kasus termasuk '+held+' validasi. Neraca, nonnegativitas, enam syarat, pembekuan dan uji ulang sampel setiap arsip cocok.')
console.log('Y15 = TASK-031. Titik pertama 18/20:',first.at,'dari',points.length,'titik.')
if(held) {
  const {report}=await import('./laporan.mjs')
  const {summary,evidence}=report(frozen,points,matrix)
  const log=file('LOG-PUTARAN.md'), target=file('HASIL-PAGI.md')
  const before=readFileSync(log,'utf8').split('## Bukti validasi')[0].trimEnd()
  const full=before+'\n\n## Bukti validasi\n\n'+evidence.trim()+'\n'
  if(process.argv.includes('--tulis')) {
    writeFileSync(target,summary.trim()+'\n')
    writeFileSync(log,full)
  }
  assert.equal(readFileSync(target,'utf8').replaceAll('\r\n','\n'),summary.trim()+'\n')
  assert.equal(readFileSync(log,'utf8').replaceAll('\r\n','\n'),full.replaceAll('\r\n','\n'))
  console.log('Angka laporan dan bukti cocok dengan arsip.')
}
