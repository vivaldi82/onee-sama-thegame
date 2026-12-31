import {createRequire} from 'module';import path from 'path';
const [dir,...m]=process.argv.slice(2);const r=createRequire(path.resolve(dir)+'/x.js');
const t=performance.now();for(const x of m)r(x);const e=performance.now()-t;
await new Promise(r=>setTimeout(r,1500));globalThis.gc?.();
console.log(m.join('+')||'node kosong',(process.memoryUsage().rss/1048576).toFixed(0)+' MB rss',e.toFixed(0)+' ms');
