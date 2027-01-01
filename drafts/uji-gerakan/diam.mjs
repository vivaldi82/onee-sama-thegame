import {run,wait} from './chrome.mjs'
import {writeFileSync} from 'node:fs'

async function idle(page) {
await run(async ({call,browser,js,load,meta})=>{
    const results = []
    async function snapshot() {
      const {metrics} = await call('Performance.getMetrics')
      const {processInfo} = await browser('SystemInfo.getProcessInfo')
      const {TaskDuration,Timestamp} = Object.fromEntries(metrics.map(x=>[x.name,x.value]))
      return {TaskDuration,Timestamp,processInfo}
    }
    for(const small of [false,true]) {
      await load(page,small)
      await wait(1500)
      await js('window.changes=[]; for(const e of ["blur","focus","visibilitychange","animationstart","transitionrun","pointerdown","pointermove","keydown","wheel"]) addEventListener(e,()=>changes.push(e))')
      const state = '({focus:document.hasFocus(),visible:!document.hidden,anim:document.getAnimations().filter(x=>x.playState==="running").length})'
      let retries = 0
      for(let i=1;i<=3;i++) {
        const before = await js('changes.length=0;'+state)
        const a = await snapshot()
        await wait(30000)
        const b = await snapshot()
        const seconds = b.Timestamp-a.Timestamp
        const pct = t=>+(100*t/seconds).toFixed(3)
        let dt = 0
        for(const p of b.processInfo) {
          const old = a.processInfo.find(q=>q.id===p.id)
          if (old) dt+=p.cpuTime-old.cpuTime
        }
        const after = await js(state)
        const changes = await js('changes')
        const valid = before.visible && after.visible && !changes.some(e=>['visibilitychange','pointerdown','pointermove','keydown','wheel'].includes(e))
        if (!valid && retries++<1 && after.visible) {
          console.log('Mengulang sampel diam',page,small,i,before,after,changes.slice(0,3))
          await wait(1500)
          i--
          continue
        }
        const row = {page,small,i,valid,seconds:+seconds.toFixed(3),before,after,changes,
          main:pct(b.TaskDuration-a.TaskDuration),chrome:pct(dt)}
        results.push(row)
        console.log(page,small,i,row.main,row.chrome,after,changes.length)
        writeFileSync(new URL('diam-'+page+'.json',import.meta.url),JSON.stringify({meta,results},null,2)+'\n')
      }
    }
},page==='situs'?'upper':'lower')
}
const jobs = await Promise.allSettled(['situs','owner'].map(idle))
for (const job of jobs) if (job.status==='rejected') throw job.reason
