-- TASK-080. psql -v akhir='2027-02-01 00:00:00+07'. Batas akhir eksklusif.
-- Kode activity uji: 1 work, 2 produksi, 3 praktik, 4 titipan, 5 belanja pribadi.
-- Angka kode untuk data sintetis saja. Hanya baca satu jendela penuh, sebelum pemadatan.
with batas as (
  select :'akhir'::timestamptz as akhir, :'akhir'::timestamptz - interval '672 hours' as awal
), jual as materialized (
  select t.*, t.gross::double precision / t.qty as satuan,
         (t.at-o.opened_at between interval '0' and interval '15 seconds') as cepat
  from trade t cross join batas w
  left join offer o on t.via in (1,2) and o.closed_action_id=t.action_id and o.state=1
  where t.at>=w.awal and t.at<w.akhir
), patokan as (
  select kind_id,tier,quality,percentile_disc(0.5) within group(order by satuan) as median
  from jual group by kind_id,tier,quality
  having count(*)>=10 and count(distinct seller_id)>=3
), harga as (
  select j.*, median*qty as acuan, gross*2.0<=median*qty as murah
  from jual j left join patokan using(kind_id,tier,quality)
), arus as (
  select case when murah then seller_id else buyer_id end as asal,
         case when murah then buyer_id else seller_id end as tujuan,
         case when murah then acuan-gross else gross end as nilai,
         case when murah then 0 else gross end as bayar,
         murah or gross>=2*acuan as jauh,cepat
  from harga
), pasangan as materialized (
  select asal,tujuan,sum(nilai) as nilai,sum(bayar) as bayar,
         sum(nilai) filter(where jauh) as timpang,
         count(*) filter(where cepat) as segera,count(*) as n,
         sum(sum(nilai)) over(partition by asal) as keluar,
         sum(sum(nilai)) over(partition by tujuan) as masuk
  from arus group by asal,tujuan
), calon as (
  select p.*, coalesce(b.nilai,0) as balik, p.nilai-coalesce(b.nilai,0) as bersih,
         sum(p.nilai) over(partition by p.tujuan) as dukungan
  from pasangan p left join pasangan b on (b.asal,b.tujuan)=(p.tujuan,p.asal)
  where p.keluar>=80 and (p.nilai-coalesce(b.nilai,0))*100>=25*p.keluar
), saringan as materialized (
  select * from calon where dukungan*100>=5*masuk
), kegiatan as (
  select a.player_id as asal, count(*) filter(where command in (1,2,3)) as aksi,
         count(*) filter(where command=1) as kerja,
         count(distinct (received_at at time zone 'Asia/Jakarta')::date)
           filter(where command in (4,5)) as pribadi
  from activity a cross join batas w
  where a.received_at>=w.awal and a.received_at<w.akhir and result=0
    and a.player_id in (select asal from saringan)
  group by a.player_id
), bukti as (
  select s.*, k.aksi,k.kerja,k.pribadi,
         coalesce(aksi>=12 and kerja*100>=85*aksi and pribadi<=4,false) as h,
         coalesce(timpang*2>=nilai,false) as p, segera>=2 and segera*2>=n as j
  from saringan s left join kegiatan k using(asal)
), kasus as (
  select tujuan, count(*) as pemasok, max(dukungan) as dukungan, max(masuk) as masuk,
         count(*) filter(where h or p) as tinjau,
         count(*) filter(where h and p and balik*10<=nilai) as kuat,
         jsonb_agg(jsonb_build_object('akun',asal,'bayar',bayar,'diskon',nilai-bayar,
           'nilai',nilai,'balik',balik,'neto',bersih,'keluar',keluar,'work',kerja,'aksi',aksi,'hari_pribadi',pribadi,
           'harga_jauh',coalesce(timpang,0),'cepat',segera,'transaksi',n,
           'H',h,'P',p,'J',j,'searah',balik*10<=nilai) order by asal) as rincian
  from bukti group by tujuan
)
select u.id,case when kuat>=2 then 2 when tinjau>0 then 1 else 0 end as kelas,
       case when kuat>=2 then 'Kuat dugaan. Sedikitnya dua pemasok hampir hanya bekerja. Masing-masing memberi harga menyimpang dan menerima kembali paling banyak 10%.'
            when tinjau>0 then 'Perlu dilihat Owner. Ada pemasok yang hampir hanya bekerja atau harga menyimpang.'
            when pemasok>0 then 'Tampak bermain bersama. Arus terpusat tanpa bukti kegiatan atau harga yang cukup.'
            else 'Tampak bermain bersama. Arus belum melewati saringan.' end as alasan,
       coalesce(pemasok,0) as pemasok,dukungan,masuk,rincian
from player u cross join batas w left join kasus k on k.tujuan=u.id
where u.created_at<w.akhir
order by u.id;
