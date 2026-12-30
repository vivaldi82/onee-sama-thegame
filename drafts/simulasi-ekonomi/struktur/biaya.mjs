import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { settings, g } from '../lanjutan/model.mjs'

export const { ASUMSI: plan } = JSON.parse(readFileSync(new URL('parameter.json',import.meta.url)))
export function design(x) {
  const p = settings(x)
  if (x.enam) {
    p.profesi.Perakit = structuredClone(plan.Perakit)
    p.profesi.Blacksmith.bahan = {pelat:p.profesi.Blacksmith.bahan.logam}
    const b = p.profesi.Builder.bahan
    p.profesi.Builder.bahan = {panel:b.potong,pengikat:b.pengikat}
    Object.assign(p.pasar,plan.enam)
    if (x.rotasi !== undefined) p.pasar.kecil = plan.rotasiKecil[x.rotasi]
  }
  const t = p.alat
  const self = (1 + (x.aus ? 0 : t.jatahProfesi)) * t.jatahMandiri
  const life = n => n*(1+t.jatahProfesi)+self*t.tambahanMandiri
  const repair = s => self*t.biayaMandiri + t.jatahProfesi*s.jasa
  const specs = Object.values(p.profesi)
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
    for (const [job,s] of Object.entries(p.profesi)) {
      const maker = supplier[s.alat]
      const expense = cost(s.bahan,level)+(maker ? (maker.harga[level]+repair(maker))/life(t.pemakaianBaru) : 0)
      const price = quote(expense,s.hasil,s.energi,w.at(-1))
      s.harga.push(price)
      const net = (s.hasil*(price-fee)-expense)/s.energi
      assert.ok(net>w.at(-1))
      ;(margins[job] ??= []).push(net)
    }
  }
  return {p,life,repair,supplier,quote,margins}
}

// Kebutuhan minimum bersyarat, satu contoh per kelompok, masukan tepat satu tahap di bawah.
export function capacity(p,size,cycle) {
  const entries = Object.entries(p.profesi)
  const buyers = {}
  const result = {}
  for (const [j,[job,s]] of entries.entries()) {
    const n = p.pasar[size][j]
    const tiers = new Set(Array.from({length:n},(_,i) => size==='kecil' ? (i ? g.keahlian.length-1 : 0) : i%g.keahlian.length))
    const actions = g.tahap.map((_,l) => [...tiers].filter(i => g.pembanding[i]===l).length)
    result[job] = {n,actions,energy:0,limit:n*p.pekan*p.mingguan}
    for (const item of s.cabang) buyers[item] = job
  }
  for (let l=g.tahap.length-1;l>0;l--) {
    const need = {}
    for (const [job,s] of entries) {
      const count = result[job].actions[l]
      for (const [i,n] of Object.entries(s.bahan)) need[i] = n*count
      if (s.alat) need[s.alat] = Math.ceil(count/cycle)
    }
    const batches = {}
    for (const [item,n] of Object.entries(need)) {
      const job = buyers[item]
      batches[job] = (batches[job]??0)+Math.ceil(n/p.profesi[job].hasil)
    }
    for (const [job,r] of Object.entries(result)) r.actions[l-1] = Math.max(r.actions[l-1],batches[job])
  }
  for (const [job,r] of Object.entries(result)) r.energy = r.actions.reduce((a,b)=>a+b,0)*p.profesi[job].energi
  return result
}
