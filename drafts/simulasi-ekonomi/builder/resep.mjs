import assert from 'node:assert/strict'
import { settings, g } from '../lanjutan/model.mjs'
import config from './parameter.json' with {type:'json'}
const {empat} = config.ASUMSI

function merge(p,x) {
  const {ganti,struktur,bahanJasa,rumah,tanpaAlat,pengganti}=empat.susunan[x.induk]
  const jobs=p.profesi
  const host=jobs[x.induk]
  const branch=jobs.Builder
  delete jobs.Builder
  branch.cabang=[struktur]
  branch.bahan=host.bahan
  branch.alat=host.alat
  branch.bahanJasa=bahanJasa
  branch.rumah=rumah
  branch.induk=x.induk
  host.cabang=host.cabang.map(i=>i===ganti ? struktur : i)
  const buyer=jobs[tanpaAlat]
  delete buyer.alat
  buyer.bahan[pengganti]=empat.unitPengganti
  p.hadiahBuilder=pengganti
  p.pasar=structuredClone(empat.pasar)
  const pos=Object.keys(jobs).indexOf(x.induk)
  const skew=p.pasar.timpang
  ;[skew[pos],skew[skew.length-1]]=[skew.at(-1),skew[pos]]
  p.pasar.kosong.splice(pos,0,0)
  if (x.balik) for (const size of ['kecil','sedang']) p.pasar[size].reverse()
  return branch
}

function graph(jobs) {
  const buyers=Object.fromEntries(Object.keys(jobs).map(j=>[j,new Set()]))
  const owner=Object.fromEntries(Object.entries(jobs).flatMap(([j,s])=>s.cabang.map(i=>[i,j])))
  for (const [job,s] of Object.entries(jobs)) {
    assert.equal(s.cabang.length,2)
    const inputs=[...Object.keys(s.bahan),s.alat].filter(Boolean)
    assert.equal(inputs.length,2)
    assert.equal(new Set(inputs.map(i=>owner[i])).size,2)
    for (const i of inputs) {
      assert.notEqual(owner[i],job)
      buyers[owner[i]].add(job)
    }
  }
  for (const [job,list] of Object.entries(buyers)) {
    assert.equal(list.size,2)
    const seen=new Set([job])
    for (const j of seen) for (const next of buyers[j]) seen.add(next)
    assert.equal(seen.size,Object.keys(jobs).length)
  }
}

export function design(x) {
  const p = settings(x)
  p.pekan = x.pekan ?? p.pekan
  for (const [job,s] of Object.entries(p.profesi)) {
    s.umur = x['umur'+job] ?? p.alat.pemakaianBaru
    s.tambahan = x['tambahan'+job] ?? 0
    if (x['input'+job]) s.bahan[Object.keys(s.bahan)[0]]=x['input'+job]
  }
  const t = p.alat
  const self = (1 + (x.aus ? 0 : t.jatahProfesi)) * t.jatahMandiri
  const life = n => n*(1+t.jatahProfesi)+self*t.tambahanMandiri
  const repair = s => self*t.biayaMandiri + t.jatahProfesi*s.jasa
  const structure=x.induk ? merge(p,x) : p.profesi.Builder
  graph(p.profesi)
  const recipes=Object.entries(p.profesi)
  if (x.induk) recipes.push(['Builder',structure])
  const specs = recipes.map(([,s])=>s)
  const supplier = Object.fromEntries(specs.flatMap(s => s.cabang.map(i => [i,s])))
  const w = p.upah[x.upah]
  const fee = x.biaya
  const cost = (b,l) => Object.entries(b).reduce((v,[i,n]) => v+n*supplier[i].harga[l],0)
  const quote = (expense,units,energy,wage) => fee + Math.floor((expense+energy*wage)/units)+1
  for (const s of specs) s.harga = [quote(0,s.hasil,s.energi,w.at(-1))]
  for (const s of specs) if (s.jasa) {
    const maxCost = Object.entries(s.bahanJasa).reduce((v,[item,n]) => {
      const price = supplier[item].harga[0]
      return v+n*(price+(x.tetap ? 0 : Math.round(price*x.premi)))
    },0)
    s.jasa = quote(maxCost,1,p.energi,w.at(-1))
  }
  const margins = {}
  for (let level=0; level<g.tahap.length-1; level++) {
    for (const [job,s] of recipes) {
      const maker = supplier[s.alat]
      const expense = cost(s.bahan,level)+(maker ? (maker.harga[level]+repair(maker))/life(maker.umur) : 0)
      const price = markup(s,quote(expense,s.hasil,s.energi,w.at(-1)))
      s.harga.push(price)
      const net = (s.hasil*(price-fee)-expense)/s.energi
      assert.ok(net>w.at(-1))
      ;(margins[job] ??= []).push(net)
    }
  }
  return {p,life,repair,supplier,quote,margins,structure}
}

export const markup = (s,price) => price+Math.round(price*s.tambahan)
