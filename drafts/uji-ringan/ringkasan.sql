create table akun(id int primary key, saldo bigint);
insert into akun select g, 1000 from generate_series(1,500) g;
create table ledger(id bigserial primary key, akun int, jumlah int, sumber smallint, waktu timestamptz);
insert into ledger(akun,jumlah,sumber,waktu) select 1+(random()*499)::int,(random()*200-100)::int,(random()*12)::int, timestamptz '2026-10-02'+ (g/100000.0)*interval '1 day' from generate_series(1,9000000) g;
create index on ledger using brin(waktu); create index on ledger(waktu); vacuum analyze;
\timing on
select sum(saldo) from akun;
select sumber,sum(jumlah) filter(where jumlah>0),sum(jumlah) filter (where jumlah<0),count(distinct akun) from ledger where waktu>='2026-12-30' and waktu<'2026-12-31' group by 1 \g /dev/null
select sumber,sum(jumlah),count(distinct akun) from ledger where waktu>='2026-12-24' and waktu<'2026-12-31' group by 1 \g /dev/null
select date_trunc('day',waktu),sumber,sum(jumlah),count(distinct akun) from ledger group by 1,2 \g /dev/null
