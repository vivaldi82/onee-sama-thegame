import { spawn } from 'node:child_process'
import { createServer } from 'node:http'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { once } from 'node:events'
import { setTimeout as wait } from 'node:timers/promises'
export {wait}

function connect(url) {
  const ws = new WebSocket(url)
  let id = 0
  const pending = new Map()
  const errors = []
  ws.onmessage = e => {
    const m = JSON.parse(e.data)
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description)
    if (!pending.has(m.id)) return
    pending.get(m.id)(m)
    pending.delete(m.id)
  }
  async function call(method, params = {}) {
    if (!ws.readyState) await once(ws,'open')
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(Error(method + ' timeout')), 15000)
      pending.set(++id, m => {
        clearTimeout(timer)
        if (m.error) reject(Error(JSON.stringify(m.error)))
        else resolve(m.result)
      })
      ws.send(JSON.stringify({id,method,params}))
    })
  }
  return {call, errors}
}

export async function run(test, layout='normal') {
  const assets = {
    '/situs':'../situs-pemain/situs-pemain.html',
    '/owner':'../dashboard-owner/ringkasan.dc.html',
    '/support.js':'penampil.js'
  }
  const http = createServer((req, res) => {
    if (!Object.hasOwn(assets, req.url)) return res.writeHead(404).end()
    const type = req.url.endsWith('.js') ? 'text/javascript' : 'text/html'
    res.writeHead(200, {'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store',
      'Content-Security-Policy':"default-src 'self' 'unsafe-inline' 'unsafe-eval' data:"})
    res.end(readFileSync(new URL(assets[req.url], import.meta.url)))
  })
  http.listen(0,'127.0.0.1')
  await once(http,'listening')
  const base = 'http://127.0.0.1:'+http.address().port
  const dir = mkdtempSync(join(tmpdir(),'onee076-'))
  const win = layout==='normal' ? ['--window-size=1400,825'] :
    ['--window-size=530,'+(layout==='phone'?805:380),'--window-position=998,'+(layout==='lower'?410:0)]
  const child = spawn(join(process.env.ProgramFiles,'Google/Chrome/Application/chrome.exe'),
    ['--user-data-dir='+dir,'--remote-debugging-port=0','--no-first-run','--no-default-browser-check',
     '--disable-background-networking','--disable-sync',...win,'about:blank'],{stdio:'ignore'})
  const closed = once(child,'exit')
  let browser
  try {
    let port, path
    for (let i=0;i<100 && !port;i++) {
      await wait(100)
      try { [port,path] = readFileSync(join(dir,'DevToolsActivePort'),'utf8').trim().split(/\r?\n/) } catch {}
    }
    if (!port) throw Error('CDP tidak tersedia')
    browser = connect('ws://127.0.0.1:'+port+path).call
    const tabs = await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()
    const {call,errors} = connect(tabs.find(t=>t.type==='page' && t.url==='about:blank').webSocketDebuggerUrl)
    const js = async expression => {
      const r = await call('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true})
      if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description || expression)
      return r.result.value
    }
    await call('Runtime.enable')
    await call('Performance.enable')
    await call('Page.enable')
    await call('Page.bringToFront')
    await js('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true))))')
    const {gpu} = await browser('SystemInfo.getInfo')
    const meta = {chrome:(await browser('Browser.getVersion')).product, gpu:gpu.auxAttributes.glRenderer,
      compositing:gpu.featureStatus.gpu_compositing, screen:await js('[screen.width,screen.height,devicePixelRatio]')}
    console.log(meta)
    if (!meta.compositing.startsWith('enabled')) throw Error('GPU mati')
    async function load(page, small, reduce=false) {
      await call('Emulation.setCPUThrottlingRate',{rate:small?4:1})
      await call('Emulation.setDeviceMetricsOverride',{width:small?390:1360,height:small?650:680,
        deviceScaleFactor:small?2:0,mobile:small && page==='situs',scale:['upper','lower'].includes(layout) ? 0.32 : 1})
      await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:reduce?'reduce':'no-preference'}]})
      await call('Page.navigate',{url:base+'/'+page})
      for(let i=0;i<60;i++) {
        await wait(40)
        if (await js("document.readyState==='complete' && !!document.querySelector('#gulir h1,.intro .kpi')")) return
        if (errors.length) break
      }
      throw Error(errors.join('\n') || 'Halaman belum siap '+page)
    }
    await test({call,browser,js,meta,load,errors})
    if (errors.length) throw Error(errors.join('\n'))
  } finally {
    http.close()
    if (browser) await browser('Browser.close').catch(()=>{})
    else if (child.exitCode===null) child.kill()
    await Promise.race([closed,wait(2000)])
    if (child.exitCode!==null) rmSync(dir,{recursive:true,force:true,maxRetries:5})
  }
}
