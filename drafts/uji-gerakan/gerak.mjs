import {run,wait} from './chrome.mjs'
import {readFileSync,writeFileSync} from 'node:fs'

const [,,filter] = process.argv
if(!['1360','390'].includes(filter)) throw Error('Pilih 1360 atau 390')
await run(async ({js,call,load,meta,errors})=>{
  await call('Page.addScriptToEvaluateOnNewDocument',{source:readFileSync(new URL('ukur.js',import.meta.url),'utf8')})
  const data = []
  const small = filter==='390'
  const out = new URL(small?'ponsel.json':'laptop.json',import.meta.url)
  const save = () => writeFileSync(out,JSON.stringify({meta,data,errors})+'\n')
  const point = (s,x=.5,y=.5)=>js('uji.point('+JSON.stringify(s)+','+x+','+y+')')
  const mouse = (type,{x,y},button='none',rest={})=>call('Input.dispatchMouseEvent',
    {type,x,y,button,clickCount:button==='none'?0:1,...rest})
  const move = p=>mouse('mouseMoved',p)
  const down = p=>mouse('mousePressed',p,'left')
  const up = p=>mouse('mouseReleased',p,'left')
  const touch = (type,{x,y})=>call('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]})
  const touchMode = enabled=>call('Emulation.setTouchEmulationEnabled',{enabled})
  const menu = id=>'[data-menu] [data-v="'+id+'"]'
  const eco = 'nav .pil:nth-child(2)'
  const tab = i=>'main .pil:nth-child('+i+')'
  for (const page of ['situs','owner']) for(const reduce of [false,true]) {
    const key = page+(small?'-390':'-1360')+(reduce?'-min':'')
    let excluded = 0
    for(let i=1;i<=3;i++) {
      const group = {key,i,rows:{}}
      data.push(group)
      try {
        const rows = group.rows
        const touchscreen = small && page==='situs'
        const delay = (ms)=>wait(reduce ? Math.min(200,ms) : ms)
        const press = async p=>{
          if (touchscreen) {await touch('touchStart',p);await touch('touchEnd',p)}
          else {await down(p);await up(p)}
        }
        const click = async s=>press(await point(s))
        const go = async (s,ms=400)=>{await click(s);await delay(ms)}
        const check = async exp=>js('(()=>{const {q,nav,focus}=uji;return '+exp+'})()')
        async function finish(id,proof='nav()') {
          const r = await js('uji.end()').catch(e=>{throw Error(id+' '+e.message)})
          rows[id] = r
          r.proof = await check(proof)
          if (errors.length) throw Error(errors.join('\n'))
          if (!r.visible || !r.dt.length) throw Error('Sampel tidak sah '+id+': '+JSON.stringify(r))
        }
        async function measure(id,event,act,ms,proof) {
          await js('uji.arm('+JSON.stringify(event)+')')
          await act()
          await delay(ms)
          await finish(id,proof)
        }
        async function tap(id,s,ms,proof) {
          const p = await point(s)
          await measure(id,'click',()=>press(p),ms,proof)
        }
        async function hover(id,s) {
          await move({x:2,y:2})
          const p = await point(s,.28)
          await measure(id,'pointermove',async ()=>{
            for(let j=0;j<=6;j++) {
              await move({x:p.x+p.w*.07*j,y:p.y})
              await wait(18)
            }
          },300,'(()=>{const a=q('+JSON.stringify(s)+');return [a.matches(":hover"),a.style.getPropertyValue("--mx"),getComputedStyle(a,"::after").opacity,getComputedStyle(a).translate,a.style.getPropertyValue("--ry")]})()')
        }
        const close = async()=>tap('tutup','.tutup',215,'[!!q(".lembar"),focus()]')
        console.log(key,i)
        await touchMode(touchscreen)
        await load(page,small,reduce)
        await delay(740)
        group.env = await js('[innerWidth,innerHeight,devicePixelRatio,matchMedia("(prefers-reduced-motion: reduce)").matches,document.documentElement.scrollWidth]')
        await finish('awal','[q("h1").innerText,document.querySelectorAll(".kpi").length,document.querySelectorAll(".day").length]')
        if(page==='situs') {
          await measure('sambut','change',()=>js('document.querySelector("#keadaan").value="tamu";document.querySelector("#keadaan").dispatchEvent(new Event("change"))'),800,
            '[q("h1").innerText,getComputedStyle(q("h1 .k")).animationName]')
          await go('#saldo button',580)
          const saldo = 'q("#saldo").innerText'
          await tap('hadiah','.sapa [data-a=tujuh]',1160,'['+saldo+',q("#toast").innerText,!!q("[data-a=tujuh]"),document.querySelectorAll(".kelopak").length]')
          if(small) await touchMode(false)
          const toast = await point('#toast',.4,.16)
          const timer = 'document.getAnimations().filter(a=>a.effect.target===q("#toast")).map(a=>[a.playState,a.currentTime])'
          await measure('jeda','pointermove',()=>move(toast),150,timer)
          await wait(65)
          rows.jeda.again = await check(timer)
          await move({x:2,y:2})
          await wait(80)
          rows.jeda.resume = await check(timer)
          if(small) await touchMode(true)
          await measure('usap','pointerdown',async()=>{
            if (small) await touch('touchStart',toast)
            else await down(toast)
            for(let j=1;j<=5;j++) {
              const p = {x:toast.x,y:toast.y+j*10}
              if (small) await touch('touchMove',p)
              else await mouse('mouseMoved',p,'left',{buttons:1})
              await wait(12)
              if(j===5) {
                rows.jeda.drag=await check('q("#toast").style.translate')
                if (small) await touch('touchEnd',p)
                else await up(p)
              }
            }
          },230,'q("#toast").innerText')
          if (small) await wait(360)
          await tap('menu',menu('pasar'),420)
          await tap('tab','#tab-minta',410)
          await measure('cepat','click',async()=>{
            for(const s of ['#tab-milik','#tab-minta','#tab-jual']) {await click(s);await wait(38)}
          },420,'[nav(),q("#panel").getAttribute("aria-labelledby")]')
          if (small) await touchMode(false)
          await hover('kartu','#k5')
          if (small) await touchMode(true)
          await tap('kilau','#k5',1130,'[q(".lembar").ariaLabel,!!q(".kilau")]')
          if (small) await touchMode(false)
          await hover('miring','.besar')
          if (small) await touchMode(true)
          await close()
          await tap('buka','#k1',350,'[q(".lembar").ariaLabel,q(".bayar").innerText]')
          const buy = await point('[data-a=beli]')
          await measure('beli','click',async()=>{
            await press(buy)
            for(let j=0;j<2;j++){await wait(55);await press(buy)}
            group.pending=await check('[q("[data-a=beli]")?.disabled,q("[data-a=beli]")?.textContent,focus()]')
            await wait(560)
          },reduce?240:645,'['+saldo+',q(".lembar")?.innerText,!!q("#k1"),document.querySelectorAll("#rak li").length]')
          await go('.tutup',210)
          group.afterBuy = await check('focus()')
          await go(menu('tas'))
          group.bag = await check('q("#gulir").innerText.split("\\n").filter((s,i,a)=>/Sena|Potong|Kristal/i.test(s)||/Sena|Potong|Kristal/i.test(a[i-1])).slice(0,12)')
          await go(menu('profil'))
          await go('[data-a=atur]',350)
          group.initial = await check('q(".saklar").ariaChecked')
          await tap('saklar','.saklar',365,'[q(".saklar").ariaChecked,getComputedStyle(q(".saklar i"),"::before").translate]')
          await go('.tutup',210)
          await go(menu('pasar'))
          await go('#tab-minta')
          const back = await point('#tab-jual')
          await measure('gulir','click',async()=>{
            await press(back)
            const p = {x:small?190:630,y:small?580:510}
            group.scroll0 = await check('q("#gulir").scrollTop')
            if (small) await touch('touchStart',p)
            for(let j=1;j<=6;j++){
              if(small) await touch('touchMove',{x:p.x,y:p.y-38*j})
              else await mouse('mouseWheel',p,'none',{deltaX:0,deltaY:60})
              if(j===3) group.overlap=await check('[q("#gulir").scrollTop,document.getAnimations().filter(a=>a.playState==="running").length]')
              await wait(16)
            }
            if(small) await touch('touchEnd',p)
          },340,'[q("#gulir").scrollTop,nav()]')
        } else {
          if (small) await touchMode(false)
          await hover('lihat','.see')
          await hover('kartu','.kpi')
          const p = await point('.kpi')
          await measure('tekan','pointerdown',()=>down(p),275,'getComputedStyle(q(".kpi")).scale')
          await measure('buka','click',()=>up(p),635,'[q(".drawer")?.ariaLabel,!!q(".ukur"),document.querySelectorAll(".batang").length,!!q(".drawer")?.contains(document.activeElement)]')
          const c = await point('.drawer button')
          await measure('tombol','pointerdown',()=>down(c),270,'getComputedStyle(q(".drawer button")).scale')
          await measure('tutup','click',()=>up(c),205,'[!!q(".drawer"),focus()]')
          const a = await point('.day:nth-last-of-type(10) .hit')
          const b = await point('.day:nth-last-of-type(3) .hit')
          await measure('grafik','pointermove',async()=>{
            for (const f of [a,b,a,b]) {await move(f);await wait(52)}
          },240,'[q(".day:hover")?.dataset.x,q(".pandu").style.transform,getComputedStyle(q(".pandu")).transform,q(".day:hover") && getComputedStyle(q(".day:hover .tip")).opacity]')
          await tap('menu',eco,420)
          await tap('tab',tab(4),510,'[nav(),document.querySelectorAll(".grow>div").length]')
          await measure('cepat','click',async()=>{
            for(const n of [2,3,1]) {await click(tab(n));await wait(40)}
          },415,'[nav(),q("main h2")?.innerText]')
          await go('nav .pil')
          const k = await point('.kpi')
          await measure('ulang','click',async()=>{
            await press(k)
            await wait(58)
            await click('.drawer button')
            await wait(42)
            await click('.kpi')
          },660,'[!!q(".drawer"),q(".drawer")?.ariaLabel,focus()]')
        }
        save()
      } catch(e) {
        if (!e.message.startsWith('Sampel tidak sah') || ++excluded>2) throw e
        console.log('Ulang karena visibilitas',key,i)
        data.pop()
        i--
        await js('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true))))')
      }
    }
  }
},filter==='390'?'phone':'normal')
