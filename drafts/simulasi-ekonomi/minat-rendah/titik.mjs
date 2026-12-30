import assert from 'node:assert/strict'
import {load,c,pick,five,cash,old,markets} from './rencana.mjs'
import {pass} from '../bahan-mentah/rencana.mjs'

export function curve() {
  const moves=[]
  for(let i=0;i<4;i++) {
    const rows=load('titik'+i)
    for (const [j,b] of rows.entries()) {
      if (b.id==='A') continue
      const a=rows.find(v=>v.id==='A'&&v.x.minat===b.x.minat&&v.runs[0].seed===b.runs[0].seed&&v.runs[0].size===b.runs[0].size)
      assert.ok(a && rows[j].runs.length===1)
      const t=b.runs[0],u=a.runs[0]
      moves.push({at:b.x.minat,key:t.seed+t.size,t,u})
    }
  }
  moves.sort((u,v)=>u.at-v.at)
  const result=[], state=new Map(), reference=load('rapuh')
  for (const at of [...new Set(moves.map(m=>m.at).concat(c.minat))].sort((u,v)=>u-v)) {
    for(const m of moves.filter(m=>m.at===at)) state.set(m.key,m)
    const s=[...state.values()]
    assert.equal(s.length,old.length*markets.length)
    if(c.minat.includes(at)) for(const id of ['Y15','A']) {
      for(const t of pick(reference,id,at)) assert.deepEqual(t,state.get(t.seed+t.size)[id==='A'?'u':'t'])
    }
    result.push({at,healthy:pass(s,m=>m.t.sehat),joint:pass(s,m=>five(m.t,m.u)),
      strict:pass(s,m=>five(m.t,m.u)&&cash(m.t,m.u))})
  }
  return result
}
