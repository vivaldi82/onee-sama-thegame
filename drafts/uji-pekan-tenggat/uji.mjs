import assert from 'node:assert/strict'
import {setTimeout as sleep} from 'node:timers/promises'
import {actor,lab} from '../uji-transaksi/lab.mjs'

const bersama='select pg_advisory_xact_lock_shared(64)'
const eksklusif='select pg_advisory_xact_lock(64)'
const hasil=(p,kode)=>p.catch(e=>{
  if(e.code===kode)return e.code
  throw e
})

await lab(async ({cfg,sql})=>{
  const sesi=['lama','aksi','pekerja','situs','bot','panel'].map(n=>actor(cfg,'uji064-'+n,1))
  const [lama,aksi,pekerja,situs,bot,panel]=sesi.map(s=>s.query)
  await Promise.all(sesi.map(s=>s.query('select 1')))
  await sql(`
    create schema u64;
    create table u64.jam(ms int);
    insert into u64.jam values (0);
    create table u64.dompet(id int primary key, saldo int);
    create table u64.pekan(id int primary key, pembuka int, tarif int);
    create table u64.energi(pekan int primary key, harian int, mingguan int);
    create table u64.sinyal(ms int);
    create table u64.jeda(r int4range);
    create table u64.paket(id int primary key, batas int, status text default 'ada');
  `)
  const jam=ms=>sql('update u64.jam set ms=$1',ms)
  async function mulai(q) {
    await q('begin isolation level read committed')
    return (await q('select ms from u64.jam'))[0].ms
  }
  async function tunggu(q,penghalang,minMs=0) {
    const akhir=performance.now()+1500
    while(performance.now()<akhir) {
      const [r]=await sql(`select b.pid=any(pg_blocking_pids(a.pid))
        and clock_timestamp()-a.query_start >= $3::int*interval '1 millisecond' as menunggu
        from pg_stat_activity a, pg_stat_activity b
        where a.application_name=$1 and b.application_name=$2`, 'uji064-'+q,'uji064-'+penghalang,minMs)
      if(r?.menunggu)return
      await sleep(5)
    }
    assert.fail(q+' tidak teramati menunggu '+penghalang)
  }

  const periode=`select (date_trunc('week',timestamp '2026-12-28 00:00' +
    $1::int * interval '1 millisecond') = timestamp '2026-12-28')::int as id`
  const pekan=async (q,ms)=>(await q(periode,ms))[0].id
  async function awal() {
    await sql(`truncate u64.dompet,u64.pekan,u64.energi;
      insert into u64.dompet values(1,59),(2,40);
      insert into u64.pekan values(0,99,0);
      insert into u64.energi values(0,1,1),(1,3,6)`)
    await jam(-1000)
  }
  const tambah='update u64.dompet set saldo=saldo+1 where id=1'
  const hitung=`insert into u64.pekan
    select 1,m,case when 100*m >= 100*100 then 2 else 0 end
    from (select sum(saldo)::int m from u64.dompet) d`
  async function buka(q,periksa=true) {
    await mulai(q)
    await q(eksklusif)
    if(periksa && (await q('select 1 from u64.pekan where id=1')).length) {
      await q('commit')
      return 'sudah'
    }
    const r=await hasil(q(hitung),'23505')
    if(r==='23505') {
      await q('rollback')
      return r
    }
    await q('commit')
    return 'buka'
  }
  async function masuk(q,terima) {
    const sekarang=await mulai(q)
    await q(bersama)
    const id=await pekan(q,(await q('select ms from u64.jam'))[0].ms)
    const [row]=await q('select * from u64.pekan where id=$1',id)
    if(!row)await q('rollback')
    return {terima:terima??sekarang,row}
  }
  const pembuka=()=>sql('select pembuka,tarif from u64.pekan where id=1')
  for(const gabung of [true,false]) {
    await awal()
    await masuk(lama)
    await lama(tambah)
    await jam(0)
    const pertama=await masuk(aksi)
    assert.equal(pertama.row,undefined)
    async function satuPernyataan() {
      await mulai(aksi)
      await aksi('with g as materialized ('+eksklusif+') '+hitung+' where exists (select 1 from g)')
      await aksi('commit')
    }
    const pending=gabung?satuPernyataan():buka(aksi)
    await tunggu('aksi','lama')
    await lama('commit')
    await pending
    const {row}=await masuk(aksi,pertama.terima)
    await aksi('commit')
    assert.deepEqual(row,{id:1,pembuka:gabung?99:100,tarif:gabung?0:2})
    console.log('1',gabung?'kunci dan SUM serentak':'SUM sesudah kunci',row)
  }

  for(const mode of ['penerimaan','penyelesaian','terpisah']) {
    await awal()
    await sql(tambah)
    const terima=await mulai(aksi)
    await jam(0)
    await mulai(pekerja)
    await pekerja(eksklusif)
    const antre=aksi(bersama)
    await tunggu('aksi','pekerja')
    await pekerja(hitung)
    await pekerja('commit')
    await antre
    const asal=await pekan(aksi,terima)
    const aktif=await pekan(aksi,(await aksi('select ms from u64.jam'))[0].ms)
    const [{tarif}]=await aksi('select tarif from u64.pekan where id=$1',mode==='penerimaan'?asal:aktif)
    await aksi('select id from u64.dompet order by id for update')
    await aksi('update u64.dompet set saldo=saldo+case id when 1 then -10 else 10-$1::int end',tarif)
    await aksi('update u64.energi set harian=harian-1,mingguan=mingguan-1 where pekan=$1',
      mode==='penyelesaian'?aktif:asal)
    await aksi('commit')
    const energi=await sql('select harian,mingguan from u64.energi order by pekan')
    const [{total}]=await sql('select sum(saldo)::int total from u64.dompet')
    assert.deepEqual(await pembuka(),[{pembuka:100,tarif:2}])
    assert.equal(total,mode==='penerimaan'?100:98)
    assert.deepEqual(energi,mode==='penyelesaian'?
      [{harian:1,mingguan:1},{harian:2,mingguan:5}]:[{harian:0,mingguan:0},{harian:3,mingguan:6}])
    console.log('2',mode,{tarif,energi,total,pembuka:100})
  }

  for(const periksa of [false,true]) {
    await awal()
    await masuk(lama)
    await lama(tambah)
    await jam(0)
    const pemohon=[aksi,situs,pekerja,bot]
    const awalAksi=await Promise.all([masuk(aksi),masuk(situs)])
    assert.ok(awalAksi.every(a=>!a.row))
    const antre=pemohon.map(q=>buka(q,periksa))
    await Promise.all(['aksi','situs','pekerja','bot'].map(n=>tunggu(n,'lama')))
    await lama('commit')
    const r=await Promise.all(antre)
    assert.equal(r.filter(x=>x==='buka').length,1)
    assert.equal(r.filter(x=>x===(periksa?'sudah':'23505')).length,3)
    assert.deepEqual(await pembuka(),[{pembuka:100,tarif:2}])
    for(const [i,q] of [aksi,situs].entries()) {
      const retry=await masuk(q,awalAksi[i].terima)
      assert.equal(retry.row.tarif,2)
      await q('commit')
    }
    console.log('3',periksa?'periksa ulang':'tanpa pemeriksaan ulang',r)
  }

  for(const tetapTertahan of [false,true]) {
    await awal()
    await masuk(lama)
    await lama(tambah)
    await jam(0)
    const t0=performance.now()
    const pembukaan=hasil(buka(pekerja),'55P03')
    await tunggu('pekerja','lama',100)
    const pemain=masuk(aksi)
    await tunggu('aksi','pekerja')
    assert.equal(await pembukaan,'55P03')
    const lewat=Math.round(performance.now()-t0)
    const tertunda=await pemain
    assert.equal(tertunda.row,undefined)
    assert.deepEqual(await pembuka(),[])
    await jam(2100)
    const ulang=hasil(buka(aksi),'55P03')
    await tunggu('aksi','lama')
    if(tetapTertahan) {
      assert.equal(await ulang,'55P03')
      assert.deepEqual(await pembuka(),[])
      assert.deepEqual(await sql('select sum(saldo)::int total from u64.dompet'),[{total:99}])
      await lama('commit')
      console.log('4',lewat,'ms, pembuka 55P03, pemain menjadi pembuka lalu 55P03')
    } else {
      await lama('commit')
      assert.equal(await ulang,'buka')
      const lanjut=await masuk(aksi,tertunda.terima)
      assert.equal(lanjut.terima,0)
      assert.equal(lanjut.row.pembuka,100)
      await aksi('commit')
      console.log('4',lewat,'ms, pembuka 55P03, pemain rollback lalu buka',lanjut)
    }
  }

  await sql(`
    create function u64.sisa(batas int, saat int) returns int language sql stable as $$
      with rentang as (
        select r from u64.jeda
        union all
        select int4range(s.ms,j.ms) from u64.sinyal s, u64.jam j where j.ms-s.ms>60000
      ), gabungan as (
        select unnest(range_agg(r * int4range(-10000,saat))) as jeda from rentang
      )
      select batas-saat+coalesce(sum(upper(jeda)-lower(jeda)),0)::int from gabungan
    $$`)
  async function reset(...batas) {
    await sql('truncate u64.sinyal,u64.jeda,u64.paket; insert into u64.sinyal values(0)')
    await sql('insert into u64.paket(id,batas) select ord,b from unnest($1::int[]) with ordinality as x(b,ord)',batas)
    await jam(0)
  }
  const bacaSinyal='select ms from u64.sinyal for share'
  async function simpan(stempel) {
    await bot('select ms from u64.sinyal for update')
    const waktu=stempel??(await bot('select ms from u64.jam'))[0].ms
    await bot('insert into u64.jeda select int4range(ms,$1) from u64.sinyal where $1-ms>60000',waktu)
    await bot('update u64.sinyal set ms=$1',waktu)
  }
  async function sinyal(ms) {
    await jam(ms)
    await mulai(bot)
    await simpan()
    await bot('commit')
  }
  const cek=`select p.id,p.status,u64.sisa(p.batas,j.ms) sisa,
    u64.sisa(p.batas,s.ms)<=0 pasti from u64.paket p,u64.sinyal s,u64.jam j order by p.id`
  async function putuskan(q,saat,peran) {
    const [p]=await q(`select p.status,u64.sisa(p.batas,$1) sisa,u64.sisa(p.batas,s.ms)<=0 pasti
      from u64.paket p,u64.sinyal s where p.id=1 for update of p`,saat)
    if(p.status!=='ada')return p.status
    if(p.sisa>0 && peran!=='situs')return 'tunggu'
    if(p.sisa<=0 && !p.pasti)return 'tolak sementara'
    const status=p.sisa>0?'terjual':'kembali'
    await q('update u64.paket set status=$1 where id=1',status)
    return status
  }
  async function selesaikan(konfirmasi=true) {
    await mulai(pekerja)
    await pekerja(bersama)
    await pekerja(bacaSinyal)
    const r=await pekerja(`update u64.paket p set status='kembali' from u64.sinyal s,u64.jam j
      where status='ada' and u64.sisa(batas,j.ms)<=0 and ($1 or u64.sisa(batas,s.ms)<=0)
      returning p.id`,!konfirmasi)
    await pekerja('commit')
    return r.map(x=>x.id).sort()
  }
  for(const konfirmasi of [false,true]) {
    await reset(-1,0,1)
    await jam(2)
    const awal=await selesaikan(konfirmasi)
    assert.deepEqual(awal,konfirmasi?[1,2]:[1,2,3])
    await jam(60001)
    const mati=await sql(cek)
    assert.deepEqual(mati.map(p=>p.sisa),[-1,0,1])
    await sinyal(61000)
    const pulih=await sql(cek)
    assert.deepEqual(pulih,mati)
    assert.equal(pulih[2].status,konfirmasi?'ada':'kembali')
    await jam(61001)
    assert.deepEqual(await selesaikan(),[])
    await sinyal(61002)
    assert.deepEqual(await selesaikan(),konfirmasi?[3]:[])
    assert.deepEqual(await selesaikan(),[])
    console.log('5',konfirmasi?'dengan sinyal':'tanpa konfirmasi',{awal,pulih})
  }

  async function beli(kunci) {
    const saat=await mulai(situs)
    await situs(bersama)
    if(kunci)await situs(bacaSinyal)
    const r=await putuskan(situs,saat,'situs')
    await situs('commit')
    return r
  }
  for(const saat of [59999,60000,60001]) {
    for(const urutan of ['situs dahulu','bot belum commit','bot dahulu']) {
      await reset(1000)
      await jam(saat)
      if(urutan!=='situs dahulu') {
        await mulai(bot)
        await simpan()
        if(urutan==='bot dahulu')await bot('commit')
      }
      const r=await beli(false)
      if(urutan==='bot belum commit')await bot('commit')
      if(urutan==='situs dahulu')await sinyal(saat)
      const harap=saat>60000?'terjual':urutan==='bot dahulu'?'kembali':'tolak sementara'
      assert.equal(r,harap)
      const [p]=await sql(cek)
      assert.equal(p.status,r==='tolak sementara'?'ada':r)
      assert.equal(p.sisa,saat>60000?1000:1000-saat)
      console.log('6',saat,urutan,r,p.sisa)
    }
  }
  for(const pulih of [60000,61000]) {
    for(const kunci of [false,true]) {
      await reset(1000)
      await jam(pulih)
      await mulai(bot)
      await simpan()
      await jam(pulih===60000?60001:62001)
      const pembelian=beli(kunci)
      if(kunci)await tunggu('situs','bot')
      else await pembelian
      await bot('commit')
      const r=await pembelian
      const [p]=await sql(cek)
      assert.equal(p.sisa,pulih===60000?-59001:-1)
      assert.equal(r,kunci?(pulih===60000?'kembali':'tolak sementara'):'terjual')
      assert.equal(p.status,kunci?(pulih===60000?'kembali':'ada'):'terjual')
      console.log('6',pulih,'sinyal tertahan',kunci?'FOR SHARE':'tanpa kunci',r,p)
    }
  }
  for(const stempelAwal of [true,false]) {
    await reset(1000)
    await jam(60000)
    const mulaiBot=await mulai(bot)
    await jam(60001)
    const saat=await mulai(situs)
    await situs(bersama)
    await situs(bacaSinyal)
    const tulis=simpan(stempelAwal?mulaiBot:undefined)
    await tunggu('bot','situs')
    assert.equal(await putuskan(situs,saat,'situs'),'terjual')
    await situs('commit')
    await tulis
    await bot('commit')
    const [p]=await sql(cek)
    assert.equal(p.sisa,stempelAwal?-59001:1000)
    console.log('6','situs memegang kunci, stempel',stempelAwal?'awal':'setelah kunci',p)
  }

  for(const sejakKlik of [true,false]) {
    await reset(1000)
    await jam(999)
    const klik=await mulai(panel)
    await sinyal(1000)
    const saat=await mulai(pekerja)
    await pekerja(bersama)
    const antre=panel(eksklusif)
    await tunggu('panel','pekerja')
    await pekerja(bacaSinyal)
    assert.equal(await putuskan(pekerja,saat,'pekerja'),'kembali')
    await jam(1001)
    await pekerja('commit')
    await antre
    const mulaiJeda=sejakKlik?klik:(await panel('select ms from u64.jam'))[0].ms
    await panel('insert into u64.jeda values(int4range($1,null))',mulaiJeda)
    await panel('commit')
    await jam(2000)
    await mulai(panel)
    await panel(eksklusif)
    await panel('update u64.jeda set r=int4range(lower(r),(select ms from u64.jam)) where upper_inf(r)')
    await panel('commit')
    const [p]=await sql(cek)
    assert.equal(p.status,'kembali')
    assert.equal(p.sisa,sejakKlik?1:-1)
    assert.equal(p.pasti,!sejakKlik)
    assert.deepEqual(await selesaikan(),[])
    console.log('7',sejakKlik?'sejak klik':'setelah gerbang',p)
  }
  await Promise.all(sesi.map(s=>s.stop()))
})
