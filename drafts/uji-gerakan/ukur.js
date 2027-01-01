// Pengamat yang dimuat CDP sebelum dokumen. Tidak memanggil aksi internal sketsa.
(() => {
  const q = s => document.querySelector(s)
  const now = () => performance.now()
  const long = []
  new PerformanceObserver(l => long.push(...l.getEntries())).observe({type:'longtask'})
  let m, last
  const focus = () => {
    const el = document.activeElement
    return el.id || el.dataset.a || el.className || el.tagName
  }
  const label = a => a.animationName || a.transitionProperty ||
    (a.effect.pseudoElement || a.effect.target?.classList[0] || 'WAAPI')
  function record() {
    for(const a of document.getAnimations()) {
      if (a.playState !== 'running' && a.playState !== 'paused') continue
      const k = label(a)
      m.motion[k] = Math.max(m.motion[k] || 0, a.effect.getTiming().duration)
    }
  }
  function frame(t) {
    if (m?.start != null) {
      if (last != null && t > last) m.dt.push(t-last)
      if (m.dt.length===1 || m.dt.length===5 || m.dt.length===14) record()
      if (!m.late && t-m.start>735) {
        m.late = true
        record()
        m.shifted = document.getAnimations().filter(a=>a.effect.target?.matches('#rak li')).length
      }
    }
    last = t
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
  function arm(event) {
    m = {event,dt:[],motion:{},visible:!document.hidden,front:document.hasFocus(),hits:[]}
    if (!event) m.start = now()
  }
  function start(e) {
    if (m?.event !== e.type) return
    if (e.type==='click') {
      const b = e.target.closest('button')
      m.hits.push(b?.id || b?.dataset.a || b?.className || e.target.tagName)
    }
    if (m.start != null) return
    const row = m
    row.start = e.timeStamp
    requestAnimationFrame(()=>setTimeout(()=>row.reply=now()-row.start,0))
  }
  for (const k of ['click','pointermove','pointerdown','wheel','change']) {
    addEventListener(k,start,{capture:true,passive:true})
  }
  addEventListener('visibilitychange',()=>{if(m) m.visible=false})
  addEventListener('blur',()=>{if(m) m.front=false})
  function end() {
    const r = m
    record()
    m = null
    if (r.start == null) throw Error('Masukan tidak diterima: '+r.event)
    r.long = long.filter(x=>x.startTime+x.duration>=r.start).map(x=>Math.round(x.duration))
    r.elapsed = now()-r.start
    delete r.start
    r.dt = r.dt.map(t=>+t.toFixed(1))
    r.focus = focus()
    r.front &&= document.hasFocus()
    r.visible &&= !document.hidden
    r.remaining = document.getAnimations().filter(a=>a.playState==='running').map(label)
    return r
  }
  function point(s, fx=.5, fy=.5) {
    const e = [...document.querySelectorAll(s)].find(e=>e.getClientRects().length)
    if(!e) throw Error('Tidak tampil '+s+' '+q('h1')?.innerText)
    e.scrollIntoView({block:'center',inline:'center',behavior:'instant'})
    const r = e.getBoundingClientRect()
    const x = r.left+r.width*fx, y = r.top+r.height*fy
    const hit = document.elementFromPoint(x,y)
    if (!e.contains(hit)) throw Error('Terhalang '+s+' '+x+','+y+' '+hit?.outerHTML.slice(0,90))
    return {x,y,w:r.width,h:r.height}
  }
  function nav() {
    const active = [...document.querySelectorAll('[aria-current=page],[role=tab][aria-selected=true],main .pil[aria-pressed=true]')].filter(e=>e.offsetWidth)
    return active.map(e=>[e.innerText,getComputedStyle(e,'::before').translate,getComputedStyle(e,'::before').scale])
  }
  window.uji = {arm,end,point,nav,focus,q}
  addEventListener('DOMContentLoaded',()=>{arm(null)},{once:true})
})()
