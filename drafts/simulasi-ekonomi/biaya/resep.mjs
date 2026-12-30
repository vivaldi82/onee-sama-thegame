import assert from 'node:assert/strict'
import { settings, g } from '../lanjutan/model.mjs'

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
      const expense = cost(s.bahan,level)+(maker ? (maker.harga[level]+repair(maker))/life(maker.umur) : 0)
      const price = markup(s,quote(expense,s.hasil,s.energi,w.at(-1)))
      s.harga.push(price)
      const net = (s.hasil*(price-fee)-expense)/s.energi
      assert.ok(net>w.at(-1))
      ;(margins[job] ??= []).push(net)
    }
  }
  return {p,life,repair,supplier,quote,margins}
}

export const markup = (s,price) => price+Math.round(price*s.tambahan)
