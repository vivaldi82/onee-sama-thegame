const u=process.argv[2];const l=[];const N=5000,C=20;let i=0;
await Promise.all(Array.from({length:C},async()=>{while(i++<N){const t=performance.now();const r=await fetch(u);await r.text();l.push(performance.now()-t)}}));
l.sort((a,b)=>a-b);console.log(u,'p50',l[N/2|0].toFixed(1),'p95',l[N*.95|0].toFixed(1),'ms');
