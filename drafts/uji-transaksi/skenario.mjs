import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {lab} from './lab.mjs'
import {races,broken} from './lomba.mjs'
import {nodeCrash,dbCrash,messages,failures} from './pulih.mjs'
import {gates,weeks} from './gerbang.mjs'
import {deadlines} from './waktu.mjs'
import {limits} from './kuota.mjs'

const tests=[broken,races,nodeCrash,dbCrash,messages,gates,deadlines,weeks,failures,limits]
const selected=process.argv.slice(2)
const out={}
const file=new URL('skenario.json',import.meta.url)
function report(key,result) {
  console.log(key,JSON.stringify(result))
  out[key]=result
}

await lab(async env=>{
  await env.sql('alter table audit add column seq bigserial')
  await env.sql('create index ix_audit on audit(id)')
  await env.sql('create table week(id int primary key, opener text, base bigint)')
  for(const test of tests) {
    if(selected.length&&!selected.includes(test.name))continue
    console.log(test.name,new Date().toISOString())
    await test(env,report)
  }
  if(!Object.keys(out).length)throw Error('Nama uji tidak dikenal')
})
const previous=selected.length&&existsSync(file)?JSON.parse(readFileSync(file,'utf8')):{}
writeFileSync(file,JSON.stringify({...previous,...out},null,2)+'\n')
