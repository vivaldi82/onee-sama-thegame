process.env.NODE_ENV='production';
const r=require('module').createRequire('/tmp/ukur/web/x.js');const R=r('react'),{renderToString}=r('react-dom/server');
require('http').createServer((q,s)=>{s.setHeader('content-type','text/html');s.end('<!DOCTYPE html>'+renderToString(R.createElement('main',null,R.createElement('h1',null,'Pasar'),R.createElement('ul',null,Array.from({length:50},(_,i)=>R.createElement('li',{key:i},'Paket '+i,R.createElement('button',null,'Beli')))))))}).listen(3102);
