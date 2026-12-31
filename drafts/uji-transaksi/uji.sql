CREATE EXTENSION pg_stat_statements;
CREATE ROLE pengantar;
CREATE TABLE gate(id int primary key, off_now boolean default false);
INSERT INTO gate(id) VALUES (1),(2);
CREATE TABLE player(id int primary key, initial int, balance int check(balance>=0), frozen boolean default false);
CREATE TABLE offer(id int primary key, seller int, status text default 'open', winner text, expires timestamptz default 'infinity');
CREATE TABLE unit(id int primary key, package int references offer, owner_id int, reserved int);
CREATE TABLE attempt(id text primary key, claim text, received timestamptz, answer text);
CREATE TABLE rights(claim text primary key, answer text);
CREATE TABLE action(id text primary key references attempt, claim text, kind text, package int, buyer int, seller int, fee int);
CREATE TABLE ledger(tx text references action, account int, delta int not null, primary key(tx,account));
CREATE TABLE audit(id text not null, result text not null, at_time timestamptz default clock_timestamp());
CREATE TABLE outbox(id text primary key, created timestamptz default clock_timestamp(), holder text,
  lease timestamptz, tries int default 0, due timestamptz default now(), done boolean default false, failure text);
CREATE INDEX ready ON outbox(due) WHERE NOT done;
CREATE TABLE receipt(id text, holder text, delivered timestamptz default clock_timestamp());
GRANT SELECT, UPDATE ON outbox TO pengantar;
GRANT INSERT, SELECT ON receipt TO pengantar;
CREATE TABLE quota(account text, scope text, stamps timestamptz[], n int, primary key(account,scope));
CREATE UNLOGGED TABLE temporary_quota(LIKE quota INCLUDING ALL);
CREATE TABLE requests(seq bigserial, id text unique, account text, scope text, stamp timestamptz, ok boolean);
CREATE FUNCTION admit(k text, s text, req text, ephemeral boolean) RETURNS boolean LANGUAGE plpgsql AS $$
DECLARE
  a timestamptz[];
  t timestamptz;
  accepted boolean;
BEGIN
  IF ephemeral THEN
    INSERT INTO temporary_quota VALUES(k,s,'{}',0) ON CONFLICT DO NOTHING;
    SELECT stamps INTO a FROM temporary_quota WHERE account=k AND scope=s FOR UPDATE;
  ELSE
    INSERT INTO quota VALUES(k,s,'{}',0) ON CONFLICT DO NOTHING;
    SELECT stamps INTO a FROM quota WHERE account=k AND scope=s FOR UPDATE;
  END IF;
  t := clock_timestamp();
  a := ARRAY(SELECT x FROM unnest(a) x WHERE x>t-interval '10 seconds' ORDER BY x);
  accepted := cardinality(a)<5;
  IF accepted THEN a := array_append(a,t);
  ELSE INSERT INTO audit VALUES(req,'limit',t);
  END IF;
  IF ephemeral THEN UPDATE temporary_quota SET stamps=a,n=cardinality(a) WHERE account=k AND scope=s;
  ELSE UPDATE quota SET stamps=a,n=cardinality(a) WHERE account=k AND scope=s;
  END IF;
  INSERT INTO requests(id,account,scope,stamp,ok) VALUES(req,k,s,t,accepted);
  RETURN accepted;
END $$;
