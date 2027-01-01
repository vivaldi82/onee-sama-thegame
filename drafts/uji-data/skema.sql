-- Spesifikasi DDL Phase 6 untuk OS-DB-001. Bukan migrasi dan bukan kode produk.
-- "@" memuat judul kelompok, keterangan tabel dan rujukan. Komentar kolom menjadi isi OS-DB-001 lewat buat-spesifikasi.mjs.

--# Acuan
--@ economy_version | Versi parameter ekonomi yang berlaku. Angkanya sendiri berada di konfigurasi terpusat menurut Economy Design Document. | FR-144, SEC-006, RULEBOOK §5.6
create table economy_version (
  id smallint primary key, -- Nomor versi
  config_hash bytea not null unique, -- Sidik isi konfigurasi, untuk memastikan proses memakai angka yang sama
  active_from timestamptz not null default now() -- Mulai berlaku
);
--@ item_kind | Daftar jenis barang rilis pertama. Diisi lewat migrasi, bukan oleh pemain atau panel. | FR-030, FR-047, FR-051, FR-053, FR-079
create table item_kind (
  id smallint primary key, -- ID jenis
  code text not null unique, -- Kode tetap yang dipakai Message Catalogue dan Economy Design Document
  class smallint not null check (class between 1 and 5), -- 1 bahan, 2 barang habis pakai, 3 perlengkapan, 4 struktur, 5 barang tambahan Builder
  profession smallint check (profession between 1 and 5), -- Profesi pembuat. Kosong bila hanya diterbitkan sistem
  branch smallint check (branch between 1 and 2), -- Cabang produksi
  stage smallint not null check (stage between 1 and 3), -- 1 dasar, 2 lintas profesi, 3 lanjutan
  is_unit boolean not null generated always as (class >= 3) stored, -- Benar bila setiap unit punya baris sendiri (FR-024)
  unique (id, is_unit)
);
--@ ledger_kind | Jenis baris uang dan golongannya. Jenis yang tidak terdaftar ditolak. | FR-005, FR-021, FR-143, FR-160, SEC-006
create table ledger_kind (
  id smallint primary key, -- Kode jenis, daftar di §4.1
  code text not null unique, -- Kode tetap
  flow smallint not null check (flow between 0 and 3) -- 0 bukan perpindahan, 1 pemain ke pemain, 2 sistem ke pemain, 3 pemain ke sistem
);
--@ server | Server Discord yang pernah disetujui Owner. | FR-001, FR-013, FR-154
create table server (
  id smallint generated always as identity primary key, -- ID internal yang dicatat pada setiap aksi Discord
  discord_id bigint not null unique, -- ID server di Discord
  name text not null, -- Nama saat terakhir dilihat
  approved_at timestamptz, -- Waktu persetujuan terakhir
  revoked_at timestamptz, -- Terisi bila persetujuan dicabut
  created_at timestamptz not null default now(), -- Waktu dibuat
  updated_at timestamptz not null default now() -- Waktu diubah
);

--# Akun
--@ player | Keadaan permainan satu akun, termasuk saldo. Baris ini adalah kunci utama semua aksi akun itu. | FR-001, FR-002, FR-011, FR-012, FR-019, FR-034, FR-040, FR-041, FR-058, FR-059, FR-060, FR-069, FR-074, FR-079, FR-109, FR-160, CR-021, CR-025
create table player (
  id integer generated always as identity primary key, -- ID internal
  coins bigint not null default 0 check (coins >= 0), -- Saldo bebas
  held bigint not null default 0 check (held >= 0), -- Uang yang disisihkan untuk permintaan aktif
  exp bigint not null default 0 check (exp >= 0), -- EXP pemain
  job_ready_at timestamptz not null default '-infinity', -- Akhir jeda bersama
  profession_since timestamptz, -- Aktivasi profesi terakhir, dasar JEDA_PINDAH
  energy_day date not null default '-infinity', -- Hari WIB untuk energy_day_used
  energy_week date not null default '-infinity', -- Senin WIB untuk energy_week_used
  shop_day date not null default '-infinity', -- Hari WIB untuk shop_used
  study_day date not null default '-infinity', -- Hari WIB bekal belajar terakhir dibeli. Paling banyak satu per hari
  collect_day date not null default '-infinity', -- Hari WIB untuk collect_used
  last_job_day date not null default '-infinity', -- Hari pekerjaan graf atau work terakhir, syarat hadiah tujuh hari
  energy_day_used integer not null default 0 check (energy_day_used >= 0), -- Energi terpakai pada energy_day
  energy_week_used integer not null default 0 check (energy_week_used >= 0), -- Energi terpakai pada energy_week
  shop_used integer not null default 0 check (shop_used >= 0), -- Unit Toko terbeli pada shop_day
  collect_used integer not null default 0 check (collect_used >= 0), -- Benda koleksi terbeli pada collect_day
  work_count integer not null default 0 check (work_count >= 0), -- Hitungan work untuk praktik
  quest_pick integer, -- Permintaan pekerjaan Onee-sama yang dipilih. Kosong sebelum pernah memilih. Pilihan yang sudah berakhir dibiarkan dan diabaikan
  workshop_level smallint not null default 0 check (workshop_level >= 0), -- Tingkat bengkel pribadi
  profession smallint check (profession between 1 and 5), -- Profesi aktif. Kosong sebelum pilihan pertama
  first_profession smallint check (first_profession between 1 and 5), -- Pilihan pertama, tidak pernah berubah
  quiet_bonus boolean not null default false, -- Hak BONUS_AWAL yang ditetapkan saat pilihan pertama
  title smallint, -- Gelar yang ditampilkan
  cosmetics smallint[] not null default '{}', -- Kosmetik yang sedang dipakai
  created_at timestamptz not null default now(), -- Waktu akun dikenal
  check ((profession is null) = (first_profession is null))
) with (fillfactor = 70);
--@ player_identity | Data yang mengenali orangnya. Terpisah supaya dapat dihapus atau disamarkan tanpa menyentuh saldo dan riwayat (OQ-009a). | FR-001, FR-010, FR-084, FR-151, FR-157
create table player_identity (
  player_id integer primary key references player, -- Akun
  discord_id bigint unique, -- ID pengguna Discord. Kosong hanya setelah penghapusan identitas
  name text not null, -- Nama tampilan. Nama yang sama diperbolehkan
  avatar text, -- Kode gambar profil Discord
  language smallint not null default 1 check (language in (1,2)), -- 1 Indonesia, 2 Inggris
  notify boolean not null default true, -- Pemberitahuan lewat DM
  updated_at timestamptz not null default now() -- Waktu diubah
);
create index player_identity_name on player_identity (lower(name) text_pattern_ops);
--@ player_profession | Kemajuan akun pada satu profesi. | FR-012, FR-043, FR-068, FR-070, FR-071
create table player_profession (
  player_id integer not null references player, -- Akun
  profession smallint not null check (profession between 1 and 5), -- Profesi
  license smallint not null default 1 check (license between 1 and 2), -- 1 Beginner, 2 Intermediate
  exp bigint not null default 0 check (exp >= 0), -- Seluruh EXP, termasuk kelebihan di atas batas level
  gate_on date, -- Hari pertama mencapai level 25
  cap_on date, -- Hari pertama mencapai level 50
  primary key (player_id, profession)
);
--@ player_right | Hak sekali seumur akun. Kunci utamanya mencegah pemberian kedua. | FR-013, FR-016, FR-041, FR-070, FR-102, FR-106, FR-107, FR-108, FR-109, FR-123, FR-159, FR-160
create table player_right (
  player_id integer not null references player, -- Akun
  kind smallint not null check (kind between 1 and 7), -- 1 langkah pemula, 2 hadiah tujuh hari, 3 bonus awal, 4 lulus ujian, 5 pencapaian, 6 gelar, 7 kosmetik
  ref smallint not null, -- Nomor langkah, hari, profesi, gelar atau kosmetik
  day date not null, -- Hari WIB saat hak dipakai
  action_id bigint not null, -- Aksi yang memberi hak
  primary key (player_id, kind, ref)
);
create unique index player_right_seven on player_right (player_id, day) where kind = 2;
--@ daily_quest | Target harian per akun. Haknya tidak hangus. | FR-103, FR-104
create table daily_quest (
  player_id integer not null references player, -- Akun
  day date not null, -- Hari WIB
  jobs smallint not null default 0 check (jobs >= 0), -- Pekerjaan yang dihitung
  profession smallint check (profession between 1 and 5), -- Profesi aktif ketika target tercapai. Kosong sebelum tercapai
  claim_action_id bigint, -- Aksi klaim. Kosong bila belum diambil
  primary key (player_id, day),
  check (claim_action_id is null or profession is not null)
);
--@ errand | Titipan Onee-sama untuk satu akun pada satu hari. Baris dibuat saat pemain pertama kali melihat atau menyerahkannya hari itu. Barang yang diserahkan tercatat di item_move dengan nomor aksi klaim. | FR-159, CR-021
create table errand (
  player_id integer not null references player, -- Akun
  day date not null, -- Hari WIB
  profession smallint not null check (profession between 1 and 5), -- Profesi pembuat barang yang diminta
  stage smallint not null check (stage between 1 and 3), -- Tahap barang yang diminta, sama dengan item_kind.stage
  remaining smallint[] not null, -- Profesi yang belum mendapat giliran setelah hari ini. Baris berikutnya melanjutkan isi ini
  claim_action_id bigint unique, -- Aksi penyerahan. Kosong bila belum diserahkan
  primary key (player_id, day)
);
--@ collectible | Benda koleksi milik akun beserta tingkatnya. Benda dan set bulanannya didaftarkan di konfigurasi. Setiap kenaikan tercatat di activity dengan ref nomor benda. | FR-159, FR-160, CR-021
create table collectible (
  player_id integer not null references player, -- Akun
  item smallint not null, -- Nomor benda. Tidak dipakai ulang oleh set lain
  level smallint not null default 1 check (level > 0), -- Tingkat. Batas TINGKAT_KOLEKSI diperiksa aplikasi
  primary key (player_id, item)
);
--@ workshop_group | Hitungan bengkel dan perawatan per kelompok hasil. | FR-034, FR-054, FR-055, FR-057
create table workshop_group (
  player_id integer not null references player, -- Akun
  kind_id smallint not null references item_kind, -- Jenis, cabang dan tahap
  tier smallint not null default 0 check (tier between 0 and 3), -- Tingkat lanjutan. 0 bila bukan lanjutan
  remainder integer not null default 0 check (remainder >= 0), -- Sisa menuju unit tambahan berikutnya
  upkeep integer not null default 0 check (upkeep >= 0), -- Hitungan menuju AMBANG_RAWAT
  ready boolean not null default false, -- Paket perawatan sudah diaktifkan
  primary key (player_id, kind_id, tier)
);

--# Barang
--@ lot | Satu hasil penerbitan barang bertumpuk. Menyimpan asal yang tidak berubah saat tumpukan dipecah, digabung atau dijual. | FR-024, FR-027, FR-028, FR-032, FR-056, FR-077, FR-143
create table lot (
  id bigint generated always as identity primary key, -- ID asal
  action_id bigint not null, -- Aksi yang menerbitkan
  made_at timestamptz not null, -- Waktu terbit
  maker_id integer references player, -- Pembuat. Kosong untuk Toko dan hadiah
  qty integer not null check (qty > 0), -- Jumlah saat terbit
  kind_id smallint not null references item_kind, -- Jenis
  tier smallint not null default 0 check (tier between 0 and 3), -- Tingkat lanjutan
  maker_profession smallint check (maker_profession between 1 and 5), -- Profesi pembuat saat itu
  source smallint not null check (source between 1 and 5), -- 1 produksi, 2 Toko, 3 hadiah, 4 cerita, 5 koreksi
  is_unit boolean not null default false check (not is_unit), -- Penjaga supaya jenis per unit tidak masuk tumpukan
  foreign key (kind_id, is_unit) references item_kind (id, is_unit),
  unique (id, kind_id),
  check ((maker_id is null) = (maker_profession is null))
);
create index lot_made on lot using brin (made_at);
--@ stack | Bagian lot yang dipegang satu akun dalam satu keadaan. Pemain melihat baris yang asal dan ikatannya sama sebagai satu tumpukan. | FR-007, FR-023, FR-024, FR-025, FR-048, FR-156
create table stack (
  id bigint generated always as identity primary key, -- ID untuk urutan kunci
  lot_id bigint not null, -- Asal
  owner_id integer not null references player, -- Pemilik
  qty integer not null check (qty > 0), -- Jumlah. Baris dihapus saat habis
  offer_id bigint, -- Penawaran yang menyisihkan barang ini
  kind_id smallint not null, -- Salinan dari lot, dijaga kunci asing
  bound smallint not null default 0 check (bound in (0,1)), -- 0 bebas, 1 bahan kit terikat
  locked boolean not null default false, -- Dikunci pemain
  sold boolean not null default false, -- Sudah pernah diserahkan ke pemain lain atau permintaan
  foreign key (lot_id, kind_id) references lot (id, kind_id),
  check (offer_id is null or (bound = 0 and not locked))
) with (fillfactor = 85);
create unique index stack_same on stack (owner_id, kind_id, lot_id, bound, locked, sold, coalesce(offer_id, 0));
create index stack_offer on stack (offer_id) where offer_id is not null;
create index stack_lot on stack (lot_id);
--@ unit | Satu perlengkapan, struktur atau barang tambahan Builder. Barisnya tetap ada setelah habis supaya seri dan pembuatnya tercatat. | FR-008, FR-023, FR-024, FR-026, FR-030, FR-032, FR-034, FR-035, FR-036, FR-075, FR-077, FR-087, FR-156, FR-159
create table unit (
  id bigint generated always as identity primary key, -- ID unit
  action_id bigint not null, -- Aksi yang menerbitkan
  made_at timestamptz not null, -- Waktu terbit
  gone_at timestamptz, -- Waktu habis atau terpakai. Umur alat dihitung dari made_at
  offer_id bigint, -- Penawaran yang menyisihkan unit ini
  maker_id integer references player, -- Pembuat. Kosong untuk Toko dan hadiah
  owner_id integer references player, -- Pemilik. Kosong setelah unit habis
  serial integer check (serial > 0), -- Nomor seri per jenis. Hanya buatan pemain
  durability integer check (durability >= 0), -- Sisa daya tahan. Kosong untuk barang tambahan Builder
  kind_id smallint not null, -- Jenis
  tier smallint not null default 0 check (tier between 0 and 3), -- Tingkat lanjutan
  quality smallint check (quality > 0), -- Mutu. Kosong untuk barang tambahan Builder
  maker_profession smallint check (maker_profession between 1 and 5), -- Profesi pembuat saat itu
  source smallint not null check (source between 1 and 5), -- Sama dengan lot.source
  bound smallint not null default 0 check (bound between 0 and 2), -- 0 bebas, 1 alat awal sederhana, 2 ruang belajar permanen
  locked boolean not null default false, -- Dikunci pemain
  sold boolean not null default false, -- Sama dengan stack.sold
  used boolean not null default false, -- Pernah terpakai. Tidak pernah kembali ke false
  is_unit boolean not null default true check (is_unit), -- Penjaga supaya bahan tidak menjadi unit
  foreign key (kind_id, is_unit) references item_kind (id, is_unit),
  unique (kind_id, serial),
  check (serial is null or maker_id is not null),
  check ((gone_at is null) = (owner_id is not null)),
  check ((maker_id is null) = (maker_profession is null)),
  check (durability is distinct from 0 or owner_id is null),
  check (offer_id is null or (bound = 0 and not locked and owner_id is not null))
) with (fillfactor = 85);
create index unit_owner on unit (owner_id, kind_id) where owner_id is not null;
create index unit_offer on unit (offer_id) where offer_id is not null;
create index unit_made on unit using brin (made_at);
--@ serial_counter | Nomor seri berikutnya untuk tiap jenis. Barisnya dikunci paling akhir supaya nomor berurutan tanpa celah. | FR-030
create table serial_counter (
  kind_id smallint primary key references item_kind, -- Jenis
  next integer not null default 1 check (next > 0) -- Nomor berikutnya
);

--# Riwayat
--@ activity | Satu baris untuk setiap percobaan di Discord, situs, aplikasi Owner dan pekerja, termasuk baca dan penolakan. ID-nya menjadi nomor transaksi bersama. | FR-074, FR-148, FR-149, FR-161, SEC-005, SEC-006, NFR-008
create table activity (
  id bigint generated always as identity primary key, -- ID aksi
  received_at timestamptz not null, -- Waktu penerimaan pertama
  ref bigint, -- Aksi asal bila ini pengulangan, atau ID sasaran menurut command. Pada produksi dan praktik: permintaan Onee-sama yang menerima hitungannya
  player_id integer, -- Pelaku. Kosong untuk pekerja dan pengunjung yang belum dikenal
  target_id integer, -- Akun sasaran, bila ada
  server_id smallint, -- Server asal. Wajib untuk channel 1
  channel smallint not null check (channel between 1 and 4), -- 1 Discord, 2 situs, 3 aplikasi Owner, 4 pekerja
  command smallint not null, -- Kode command, halaman atau pekerjaan
  result smallint not null, -- 0 berhasil, 1 pengulangan, selain itu kode penolakan
  economy_version smallint not null, -- Versi ekonomi yang dipakai
  energy smallint not null default 0 check (energy >= 0), -- Energi yang terpakai
  detail jsonb, -- Hasil undian, alasan dan nilai sebelum serta sesudah tindakan panel. Tanpa rahasia dan isi obrolan
  check (channel <> 1 or server_id is not null)
);
create index activity_player on activity (player_id, received_at);
create index activity_time on activity using brin (received_at);
--@ ledger | Seluruh perubahan uang. Hanya bertambah. | FR-005, FR-017, FR-018, FR-020, FR-021, FR-044, FR-143, FR-145, FR-160, SEC-006, SEC-007
create table ledger (
  action_id bigint not null, -- Nomor transaksi bersama
  at timestamptz not null, -- Waktu PostgreSQL setelah baris player terkunci
  coins_delta bigint not null, -- Perubahan saldo bebas
  held_delta bigint not null, -- Perubahan uang yang disisihkan
  coins_after bigint not null check (coins_after >= 0), -- Saldo bebas sesudahnya
  held_after bigint not null check (held_after >= 0), -- Sisihan sesudahnya
  player_id integer not null references player, -- Akun
  line smallint not null, -- Urutan baris dalam aksi
  kind smallint not null references ledger_kind, -- Jenis
  profession smallint, -- Profesi aktif akun saat kejadian
  primary key (action_id, line),
  check (coins_delta <> 0 or held_delta <> 0),
  check (kind not in (1,2) or coins_delta + held_delta = 0)
);
create index ledger_player on ledger (player_id, at desc, action_id desc, line desc);
create index ledger_time on ledger using brin (at);
--@ item_move | Seluruh perubahan kepemilikan, jumlah, ikatan dan daya tahan barang. Hanya bertambah. | FR-018, FR-023, FR-026, FR-036, FR-049, FR-083, FR-087, FR-120, FR-143, FR-146, FR-159, SEC-006
create table item_move (
  action_id bigint not null, -- Nomor transaksi bersama
  at timestamptz not null, -- Waktu PostgreSQL setelah baris player terkunci
  lot_id bigint, -- Asal, untuk barang bertumpuk
  unit_id bigint, -- Unit, untuk barang per unit
  from_id integer, -- Akun yang melepas. Kosong bila barang terbit
  to_id integer, -- Akun yang menerima. Kosong bila barang keluar dari permainan
  qty integer not null check (qty > 0), -- Jumlah unit, atau poin daya tahan untuk reason 4
  line smallint not null, -- Urutan baris dalam aksi
  reason smallint not null check (reason between 1 and 9), -- 1 terbit, 2 terpakai, 3 berpindah, 4 aus, 5 diikat, 6 diserahkan ke Onee-sama, 7 habis daya tahannya, 8 koreksi masuk, 9 koreksi keluar
  first_sale boolean not null default false, -- Penyerahan pertama bagian ini ke pihak lain
  primary key (action_id, line),
  check (num_nonnulls(lot_id, unit_id) = 1),
  check (from_id is not null or to_id is not null)
);
create index item_move_lot on item_move (lot_id) where lot_id is not null;
create index item_move_unit on item_move (unit_id) where unit_id is not null;
create index item_move_time on item_move using brin (at);
--@ history_pack | Riwayat lama yang sudah dipadatkan. Satu baris memuat satu jenis riwayat untuk satu hari dan sekelompok akun. | SEC-005, NFR-008
create table history_pack (
  source smallint not null check (source between 1 and 3), -- 1 activity, 2 ledger, 3 item_move
  day date not null, -- Hari WIB
  part smallint not null, -- Nomor kelompok dalam hari itu
  first_player integer, -- Akun terkecil dalam kelompok
  last_player integer, -- Akun terbesar dalam kelompok
  first_id bigint not null, -- ID terkecil
  last_id bigint not null, -- ID terbesar
  row_count integer not null check (row_count > 0), -- Jumlah catatan
  codec smallint not null, -- Versi susunan kolom dan kompresi
  checksum bytea not null, -- SHA-256 isi sebelum dikompresi
  body bytea not null, -- Isi terkompresi
  packed_at timestamptz not null default now(), -- Waktu dipadatkan
  primary key (source, day, part)
);
alter table history_pack alter column body set storage external;
--@ command_total | Pemakaian command yang barisnya sudah dipadatkan. Jumlah sepanjang waktu ialah nilai ini ditambah baris yang masih ada di activity. | FR-149, SEC-005
create table command_total (
  player_id integer not null references player, -- Akun
  command smallint not null, -- Kode command
  uses bigint not null check (uses > 0), -- Jumlah pemakaian
  primary key (player_id, command)
);

--# Jual beli
--@ offer | Satu paket yang dijual pemain. | FR-003, FR-004, FR-020, FR-077, FR-078, FR-117
create table offer (
  id bigint generated always as identity primary key, -- ID penawaran
  price bigint not null check (price > 0), -- Harga seluruh paket sebelum potongan
  opened_at timestamptz not null, -- Awal masa penawaran
  due_at timestamptz not null, -- Tenggat sebelum ditambah lama jeda
  closed_action_id bigint, -- Aksi yang menutup. Pada penjualan sama dengan nomor transaksi
  seller_id integer not null references player, -- Penjual
  qty integer not null check (qty > 0), -- Jumlah unit
  kind_id smallint not null references item_kind, -- Jenis
  tier smallint not null default 0 check (tier between 0 and 3), -- Tingkat lanjutan
  quality smallint, -- Mutu. Kosong untuk barang tanpa mutu
  state smallint not null default 0 check (state between 0 and 4), -- 0 aktif, 1 terjual, 2 ditarik, 3 kedaluwarsa, 4 ditutup karena blokir permanen
  check ((state = 0) = (closed_action_id is null)),
  check (due_at > opened_at)
);
create index offer_browse on offer (kind_id, tier, id) where state = 0;
create index offer_seller on offer (seller_id) where state = 0;
create index offer_due on offer (due_at) where state = 0;
create index offer_time on offer using brin (opened_at);
alter table stack add foreign key (offer_id) references offer;
alter table unit add foreign key (offer_id) references offer;
--@ trade | Ringkasan satu jual beli antarpemain yang selesai. Dasar harga acuan dan dashboard. | FR-018, FR-020, FR-083, FR-085, FR-143, FR-161, SEC-006
create table trade (
  action_id bigint primary key, -- Nomor transaksi bersama
  at timestamptz not null, -- Waktu selesai
  gross bigint not null check (gross > 0), -- Harga sebelum potongan
  fee bigint not null check (fee >= 0), -- Potongan. Persentase tetap dari gross, dibulatkan ke atas (CR-021)
  seller_id integer not null references player, -- Penerima uang
  buyer_id integer not null references player, -- Pembayar
  qty integer not null check (qty > 0), -- Jumlah unit
  kind_id smallint not null references item_kind, -- Jenis
  tier smallint not null default 0, -- Tingkat lanjutan
  quality smallint not null default 0 check (quality >= 0), -- Mutu. 0 bila tanpa mutu, supaya indeks harga terpakai
  via smallint not null check (via between 1 and 3), -- 1 pasar, 2 pasar untuk praktik, 3 permintaan pemain
  check (seller_id <> buyer_id),
  check (fee < gross)
);
create index trade_price on trade (kind_id, tier, quality, at desc) where via in (1,2);
create index trade_time on trade using brin (at);
--@ buy_request | Permintaan barang oleh pemain. Bayarannya berada di player.held. | FR-009, FR-020, FR-082, FR-083, FR-117
create table buy_request (
  id bigint generated always as identity primary key, -- ID permintaan
  pay bigint not null check (pay > 0), -- Bayaran yang disisihkan
  opened_at timestamptz not null, -- Awal masa permintaan
  due_at timestamptz not null, -- Tenggat sebelum ditambah lama jeda
  closed_action_id bigint, -- Aksi yang menutup
  player_id integer not null references player, -- Peminta
  qty integer not null check (qty > 0), -- Jumlah unit
  kind_id smallint not null references item_kind, -- Jenis
  tier smallint not null default 0 check (tier between 0 and 3), -- Tingkat lanjutan
  min_quality smallint, -- Mutu minimal
  state smallint not null default 0 check (state between 0 and 4), -- Sama dengan offer.state. 1 berarti dipenuhi
  check ((state = 0) = (closed_action_id is null)),
  check (due_at > opened_at)
);
create index buy_request_browse on buy_request (kind_id, id) where state = 0;
create index buy_request_player on buy_request (player_id) where state = 0;
create index buy_request_due on buy_request (due_at) where state = 0;
--@ week | Anggaran permintaan Onee-sama untuk satu pekan. Baris dibuat oleh permintaan pertama pekan itu. Tanpa baris berarti anggarannya belum terpakai (ADR-017). | FR-086, FR-155, CR-021
create table week (
  start date primary key check (extract(isodow from start) = 1), -- Senin WIB
  opened_at timestamptz not null, -- Waktu permintaan pertama pekan itu
  quest_budget bigint not null check (quest_budget >= 0), -- ANGGARAN_ONEE_SAMA yang berlaku
  quest_reserved bigint not null default 0, -- Hadiah uang yang sudah diperhitungkan
  action_id bigint not null, -- Aksi yang membuat baris ini
  economy_version smallint not null references economy_version, -- Versi acuan yang dipakai
  check (quest_reserved between 0 and quest_budget)
);
--@ onee_quest | Permintaan Onee-sama. | FR-021, FR-086, FR-087, FR-155
create table onee_quest (
  id integer generated always as identity primary key, -- ID permintaan
  opened_at timestamptz not null, -- Waktu dipasang
  due_at timestamptz not null, -- Tenggat sebelum ditambah lama jeda
  reward_coins bigint not null default 0 check (reward_coins >= 0), -- Uang per pemenuh
  action_id bigint not null, -- Aksi pemasangan
  closed_action_id bigint, -- Aksi penutupan
  week_start date not null references week, -- Pekan yang menanggung anggaran
  goal_qty integer not null check (goal_qty > 0), -- Jumlah unit atau pekerjaan per pemenuh
  quota integer not null check (quota > 0), -- KUOTA_PEMENUH
  filled integer not null default 0, -- Pemenuh yang sudah selesai
  reward_qty integer check (reward_qty > 0), -- Jumlah hadiah barang
  goal_kind smallint references item_kind, -- Jenis barang. Kosong bila yang diminta pekerjaan
  goal_tier smallint, -- Tingkat lanjutan
  goal_quality smallint, -- Mutu minimal
  reward_kind smallint references item_kind, -- Hadiah barang
  reward_quality smallint, -- Mutu hadiah alat
  reward_right smallint check (reward_right in (6,7)), -- Hadiah gelar atau kosmetik, sama dengan player_right.kind
  reward_ref smallint, -- Nomor gelar atau kosmetik
  state smallint not null default 0 check (state between 0 and 3), -- 0 aktif, 1 kuota penuh, 2 kedaluwarsa, 3 dibatalkan
  check (filled between 0 and quota),
  check ((state = 0) = (closed_action_id is null)),
  check (reward_coins > 0 or reward_kind is not null or reward_right is not null),
  check ((reward_kind is null) = (reward_qty is null)),
  check ((reward_right is null) = (reward_ref is null))
);
create index onee_quest_due on onee_quest (due_at) where state = 0;
alter table player add foreign key (quest_pick) references onee_quest;
--@ onee_quest_player | Kemajuan dan pemenuhan satu akun. Kunci utamanya membatasi satu hadiah per akun. | FR-074, FR-087
create table onee_quest_player (
  quest_id integer not null references onee_quest, -- Permintaan
  player_id integer not null references player, -- Akun
  progress integer not null default 0 check (progress >= 0), -- Pekerjaan yang sudah dihitung
  done_action_id bigint, -- Aksi pemenuhan. Kosong bila belum selesai
  primary key (quest_id, player_id)
);
--@ week_reward | Barang yang diterbitkan sebagai hadiah Onee-sama per pekan. | FR-087
create table week_reward (
  week_start date not null check (extract(isodow from week_start) = 1), -- Senin WIB pekan pemberian. Tidak merujuk week, supaya pemenuhan tidak bergantung pada baris anggaran
  kind_id smallint not null references item_kind, -- Jenis
  qty integer not null check (qty > 0), -- Unit terbit
  primary key (week_start, kind_id)
);

--# Cerita
--@ story_order | Urutan cerita acak milik satu akun untuk satu profesi dan kelompok. | FR-045, CR-018
create table story_order (
  player_id integer not null references player, -- Akun
  profession smallint not null check (profession between 1 and 5), -- Profesi
  grp smallint not null check (grp between 0 and 2), -- 0 work, 1 dan 2 cabang
  last smallint, -- Cerita terakhir yang muncul
  remaining smallint[] not null, -- Cerita tersisa menurut urutan
  primary key (player_id, profession, grp)
);
--@ story | Cerita yang muncul dan penyelesaiannya. | FR-007, FR-045, FR-046
create table story (
  action_id bigint primary key, -- Aksi yang memunculkan
  opened_at timestamptz not null, -- Waktu muncul
  due_at timestamptz not null, -- Tenggat sebelum ditambah lama jeda
  closed_action_id bigint, -- Aksi yang menutup
  message_id bigint, -- Pesan umum di Discord yang perlu diperbarui
  channel_id bigint, -- Channel pesan itu
  player_id integer not null references player, -- Akun
  story smallint not null, -- Nomor cerita
  profession smallint not null check (profession between 1 and 5), -- Profesi asal
  grp smallint not null check (grp between 0 and 2), -- Kelompok asal
  state smallint not null default 0 check (state between 0 and 3), -- 0 terbuka, 1 dijawab, 2 bonus aman otomatis, 3 bonus aman ditahan karena akun dibatasi (CR-007)
  check ((state in (0,3)) = (closed_action_id is null))
);
create index story_player on story (player_id) where state in (0,3);
create index story_due on story (due_at) where state = 0;

--# Moderasi
--@ staff | Hak staf. Rilis pertama hanya berisi Owner. | FR-119, FR-147, SEC-001
create table staff (
  id smallint generated always as identity primary key, -- ID pengangkatan
  player_id integer not null references player, -- Akun
  role smallint not null check (role = 1), -- 1 Owner. Peran lain ditambahkan lewat migrasi saat fiturnya dibuat
  granted_at timestamptz not null default now(), -- Mulai berlaku
  revoked_at timestamptz -- Akhir berlaku
);
create unique index staff_active on staff (player_id, role) where revoked_at is null;
--@ case_file | Keluhan, banding dan dugaan pelanggaran. | FR-115, FR-116, FR-118, FR-123, FR-158, FR-161
create table case_file (
  id integer generated always as identity primary key, -- Nomor kasus
  created_at timestamptz not null default now(), -- Waktu diajukan
  updated_at timestamptz not null default now(), -- Waktu diubah
  player_id integer not null references player, -- Akun yang bersangkutan
  sanction_id integer, -- Sanksi yang dibanding
  kind smallint not null check (kind between 1 and 4), -- 1 keluhan, 2 banding, 3 dugaan pelanggaran, 4 dugaan akun ganda dari pemeriksaan harian
  state smallint not null default 0 check (state between 0 and 2), -- 0 menunggu, 1 diterima atau terbukti, 2 ditolak
  body text not null check (length(body) <= 4000), -- Penjelasan pelapor. Hanya dibaca staf berwenang
  decision text, -- Alasan keputusan
  decided_action_id bigint, -- Aksi keputusan
  check ((state = 0) = (decided_action_id is null)),
  check ((kind = 2) = (sanction_id is not null))
);
create index case_open on case_file (created_at) where state = 0;
create index case_player on case_file (player_id);
create unique index case_suspect on case_file (player_id) where kind = 4 and state = 0;
--@ suspicion | Bukti kasus dugaan akun ganda sebagaimana saat diperiksa. Satu baris untuk tiap kasus jenis 4. Tanpa ambang. | FR-161
create table suspicion (
  case_id integer primary key references case_file, -- Kasus. Akun penerimanya ada di case_file.player_id
  net bigint not null, -- Nilai bersih yang diterima dari semua pemasok, untuk urutan daftar
  level smallint not null check (level in (1,2)), -- 1 perlu dilihat, 2 kuat dugaan. Tertinggi selama kasus terbuka
  evidence jsonb not null check (jsonb_typeof(evidence) = 'object' and evidence <> '{}') -- Satu isi per ID akun pemasok: jendela yang diperiksa dan seluruh hitungannya
);
--@ sanction | Pembekuan, penangguhan dan blokir. Beberapa baris dapat berlaku bersamaan, satu untuk tiap putusan. | FR-115, FR-116, FR-117, FR-152, FR-158, FR-161
create table sanction (
  id integer generated always as identity primary key, -- ID sanksi
  starts_at timestamptz not null, -- Mulai berlaku
  ends_at timestamptz, -- Akhir otomatis. Kosong untuk pembekuan dan blokir permanen
  lifted_at timestamptz, -- Dicabut lebih awal
  action_id bigint not null, -- Aksi pemberian
  player_id integer not null references player, -- Akun
  case_id integer references case_file, -- Kasus dasar
  kind smallint not null check (kind between 1 and 3), -- 1 pembekuan pemeriksaan, 2 penangguhan, 3 blokir permanen
  annulled boolean not null default false, -- Banding dikabulkan, sehingga tidak dihitung sebagai pelanggaran
  check ((kind = 2) = (ends_at is not null)),
  check (ends_at is null or ends_at > starts_at)
);
create index sanction_player on sanction (player_id);
create unique index sanction_case on sanction (case_id, player_id) where kind in (2,3) and not annulled;
alter table case_file add foreign key (sanction_id) references sanction;
--@ correction | Selisih terbukti dan pemulihannya. Satu selisih hanya dapat dipulihkan sekali. | FR-006, FR-120, FR-123, FR-145, FR-146
create table correction (
  id integer generated always as identity primary key, -- ID selisih
  coins bigint, -- Selisih uang. Positif menambah, negatif mengurangi
  origin_action_id bigint not null, -- Transaksi yang menimbulkan selisih
  lot_id bigint, -- Asal barang bertumpuk yang dipulihkan
  unit_id bigint, -- Unit yang dipulihkan
  applied_action_id bigint unique, -- Aksi pemulihan. Kosong bila belum dijalankan
  case_id integer not null references case_file, -- Kasus
  player_id integer not null references player, -- Akun
  qty integer check (qty <> 0), -- Selisih jumlah barang
  reverses_id integer references correction, -- Koreksi keliru yang disesuaikan
  check (num_nonnulls(coins, lot_id, unit_id) = 1),
  check ((lot_id is null and unit_id is null) = (qty is null)),
  check (coins <> 0)
);
create unique index correction_coins on correction (player_id, origin_action_id, coalesce(reverses_id, 0)) where coins is not null;
create unique index correction_item on correction (player_id, origin_action_id, coalesce(lot_id, 0), coalesce(unit_id, 0), coalesce(reverses_id, 0)) where coins is null;

--# Operasi
--@ receipt | Kunci percobaan yang mengubah data. Pengulangan membaca hasil pertama. | FR-004, FR-051, FR-060, FR-078, NFR-004, SEC-006
create table receipt (
  key text primary key, -- d: ID interaksi, s: ID permintaan situs atau aplikasi Owner, j: nama pekerjaan dan sasarannya
  action_id bigint not null, -- Aksi pertama
  received_at timestamptz not null, -- Waktu penerimaan pertama
  reply jsonb -- Hasil yang ditampilkan ulang
);
create index receipt_time on receipt using brin (received_at);
--@ draft | Pratinjau atau pengajuan yang menunggu tombol konfirmasi. Tombol hanya membawa ID ini. | FR-006, FR-026, FR-078, FR-120, SEC-004
create table draft (
  id uuid primary key, -- ID pengajuan
  created_at timestamptz not null default now(), -- Waktu dibuat
  expires_at timestamptz not null, -- Batas pemakaian
  player_id integer not null references player, -- Satu-satunya akun yang boleh memakainya
  command smallint not null, -- Kode aksi yang akan dijalankan
  payload jsonb not null, -- Sasaran, jumlah dan harga yang disetujui
  reason text, -- Alasan. Wajib untuk aplikasi Owner
  used_action_id bigint, -- Aksi yang berhasil memakainya. Penolakan membiarkannya kosong
  reply jsonb -- Hasil yang ditampilkan bila tombol ditekan lagi
);
create index draft_expiry on draft (expires_at);
--@ rate_limit | Lima waktu terakhir per akun dan hitungan. | SEC-009
create table rate_limit (
  player_id integer not null references player, -- Akun
  counter smallint not null check (counter in (1,2)), -- 1 pemain, 2 panel
  hits timestamptz[] not null, -- Paling banyak lima waktu, terbaru di akhir
  primary key (player_id, counter),
  check (cardinality(hits) between 1 and 5)
) with (fillfactor = 50);
--@ outbox | Pesan yang akan dikirim ke Discord. | FR-084, SEC-007
create table outbox (
  id bigint generated always as identity primary key, -- ID pesan
  action_id bigint not null, -- Aksi penyebab
  created_at timestamptz not null default now(), -- Waktu dibuat
  next_at timestamptz not null default now(), -- Waktu percobaan berikutnya
  lease_until timestamptz, -- Batas pengerjaan
  lease_token uuid, -- Tanda pengambil terakhir
  sent_at timestamptz, -- Waktu terkirim
  player_id integer references player, -- Penerima DM
  channel_id bigint, -- Channel tujuan
  message smallint not null, -- Kode Message Catalogue
  attempts smallint not null default 0, -- Jumlah percobaan
  state smallint not null default 0 check (state between 0 and 3), -- 0 menunggu, 1 terkirim, 2 gagal, 3 tidak dikirim karena pemberitahuan mati
  payload jsonb not null, -- Isian pesan
  error text, -- Alasan gagal terakhir
  check (num_nonnulls(player_id, channel_id) = 1)
);
create index outbox_due on outbox (next_at) where state = 0;
--@ switch | Maintenance dan tombol fitur. | FR-150, FR-153
create table switch (
  feature smallint primary key, -- 0 seluruh permainan, selain itu kode fitur
  closed boolean not null default false, -- Sedang ditutup
  changed_at timestamptz not null default now(), -- Waktu berubah
  action_id bigint -- Aksi perubahan
);
--@ pause | Selang saat tenggat berhenti. | FR-059, FR-150, FR-153, CR-017
create table pause (
  id integer generated always as identity primary key, -- ID selang
  from_at timestamptz not null, -- Awal
  until_at timestamptz, -- Akhir. Kosong selama masih berlangsung
  feature smallint not null references switch, -- 0 berlaku untuk semua fitur
  cause smallint not null check (cause between 1 and 3), -- 1 maintenance, 2 tombol fitur, 3 layanan mati
  check (until_at > from_at)
);
create unique index pause_open on pause (feature) where until_at is null;
create index pause_until on pause (until_at);
--@ heartbeat | Satu baris sinyal hidup bot. | NFR-005, CR-017
create table heartbeat (
  one boolean primary key default true check (one), -- Penjaga satu baris
  seen_at timestamptz not null -- Sinyal terakhir
) with (fillfactor = 20);
--@ site_session | Sesi pemain di situs. | FR-009, SEC-002, SEC-005
create table site_session (
  token_hash bytea primary key, -- SHA-256 token. Token aslinya tidak disimpan
  created_at timestamptz not null default now(), -- Waktu masuk
  expires_at timestamptz not null, -- Akhir sesi
  revoked_at timestamptz, -- Waktu keluar atau dicabut
  player_id integer not null references player -- Akun
);
create index site_session_player on site_session (player_id);
--@ owner_session | Sesi aplikasi Owner, terpisah dari sesi pemain. | FR-147, SEC-011
create table owner_session (
  token_hash bytea primary key, -- SHA-256 token
  created_at timestamptz not null default now(), -- Waktu masuk
  expires_at timestamptz not null, -- Akhir sesi
  revoked_at timestamptz, -- Waktu keluar atau dicabut
  pin_ok_at timestamptz, -- PIN terakhir yang benar pada sesi ini
  staff_id smallint not null references staff -- Hak yang dipakai
);
--@ owner_pin | PIN aplikasi Owner. Batas percobaan ditetapkan di Phase 9. | SEC-011
create table owner_pin (
  staff_id smallint primary key references staff, -- Pemilik PIN
  pin_hash text not null, -- Hash PIN
  failed smallint not null default 0 check (failed >= 0), -- Salah berturut-turut
  locked_until timestamptz, -- Akhir kunci
  updated_at timestamptz not null default now() -- Waktu diubah
);

--# Ringkasan dashboard
--@ day_money | Uang per hari dan jenis. | FR-143
create table day_money (
  day date not null, -- Hari WIB
  kind smallint not null references ledger_kind, -- Jenis ledger
  total bigint not null, -- Jumlah coins_delta ditambah held_delta
  moved bigint not null, -- Jumlah nilai positif, dipakai untuk pemain ke pemain
  actions integer not null, -- Banyaknya transaksi berbeda
  primary key (day, kind)
);
--@ day_player | Akun, profesi aktif dan penerimaan per hari. | FR-041, FR-044, FR-143
create table day_player (
  day date not null, -- Hari WIB
  player_id integer not null references player, -- Akun
  profession smallint not null, -- Profesi aktif saat kejadian
  worked boolean not null, -- Pernah bekerja pada hari dan profesi itu
  income bigint not null default 0, -- Uang dari pemain lain dan Onee-sama
  primary key (day, profession, player_id)
);
--@ day_price | Penjualan pasar per hari. | FR-143
create table day_price (
  day date not null, -- Hari WIB
  kind_id smallint not null references item_kind, -- Jenis
  tier smallint not null, -- Tingkat lanjutan
  quality smallint not null, -- Mutu. 0 bila tanpa mutu
  gross bigint not null, -- Jumlah harga sebelum potongan
  units bigint not null, -- Jumlah unit
  sales integer not null, -- Jumlah pembelian
  primary key (day, kind_id, tier, quality)
);
--@ day_energy | Pemakaian energi per hari dan jenis aksi. | FR-058, FR-143
create table day_energy (
  day date not null, -- Hari WIB
  command smallint not null, -- Kode aksi
  energy integer not null, -- Energi terpakai
  actions integer not null, -- Aksi berhasil
  players integer not null, -- Akun berbeda
  primary key (day, command)
);
--@ day_close | Keadaan saat hari berakhir. | FR-143, CR-020
create table day_close (
  day date primary key, -- Hari WIB
  money bigint not null, -- Jumlah saldo bebas dan sisihan semua akun
  top_money bigint not null, -- Saldo 10% akun aktif terkaya, jumlah akunnya dibulatkan ke atas (CR-020)
  active_money bigint not null, -- Saldo bebas dan sisihan semua akun aktif, termasuk akun yang dibekukan (ECO-211)
  median bigint not null, -- Saldo tengah akun aktif
  p90 bigint not null, -- Saldo persentil 90 akun aktif
  active integer not null, -- Akun aktif 7 hari
  mismatches integer not null, -- Hasil pencocokan malam. 0 berarti semua cocok
  computed_at timestamptz not null -- Waktu hitung
);

insert into ledger_kind values
 (1,'hold',0),(2,'release',0),(3,'correction',0),
 (10,'offer_pay',1),(11,'offer_income',1),(12,'request_pay',1),(13,'request_income',1),
 (20,'work_wage',2),(21,'newbie_step',2),(22,'seven_day',2),(23,'onee_reward',2),
 (30,'offer_fee',3),(31,'request_fee',3),(32,'shop_goods',3),(33,'cosmetic',3),(34,'profession_switch',3),
 (35,'study',3),(36,'collectible',3),(37,'decoration',3);
insert into switch (feature) values (0);
insert into heartbeat (seen_at) values (now());

--# Fungsi
create function paused(f smallint, a timestamptz, b timestamptz) returns interval stable language sql as $$
  select coalesce(sum(upper(r) - lower(r)), interval '0')
  from (select range_agg(tstzrange(from_at, coalesce(until_at, 'infinity'))) as m
        from pause where feature in (0, f) and from_at < b and coalesce(until_at, 'infinity') > a) x,
       unnest(x.m * tstzmultirange(tstzrange(a, greatest(a, b)))) r $$;
create function is_due(f smallint, opened timestamptz, due timestamptz, t timestamptz) returns boolean stable language sql as $$
  select t - opened - paused(f, opened, t) >= due - opened $$;
create function balance_at(p integer, t timestamptz) returns table (coins bigint, held bigint) stable language sql as $$
  select c, h from (
    (select 1 as pick, coins_after as c, held_after as h from ledger where player_id = p and at <= t order by at desc, action_id desc, line desc limit 1)
    union all
    (select 2, coins_after - coins_delta, held_after - held_delta from ledger where player_id = p and at > t order by at, action_id, line limit 1)
    union all
    (select 3, player.coins, player.held from player where id = p)) x order by pick limit 1 $$;
create function pack_history(src smallint, d date, prt smallint, p_from integer, p_to integer, n integer, enc smallint, sum256 bytea, data bytea)
returns void language plpgsql security definer set search_path = public, pg_temp as $$
declare
  t0 timestamptz := d::timestamp at time zone 'Asia/Jakarta';
  t1 timestamptz := (d + 1)::timestamp at time zone 'Asia/Jakarta';
  got integer; lo bigint; hi bigint;
begin
  if d > (now() at time zone 'Asia/Jakarta')::date - 35 then raise exception 'riwayat % belum boleh dipadatkan', d; end if;
  if src = 1 then
    with gone as (delete from activity where received_at >= t0 and received_at < t1 and coalesce(player_id, 0) between p_from and p_to returning id, player_id, command),
         tally as (insert into command_total select player_id, command, count(*) from gone where player_id is not null group by 1, 2 order by 1, 2
                   on conflict (player_id, command) do update set uses = command_total.uses + excluded.uses)
    select count(*), min(id), max(id) into got, lo, hi from gone;
  elsif src = 2 then
    with gone as (delete from ledger where at >= t0 and at < t1 and player_id between p_from and p_to returning action_id)
    select count(*), min(action_id), max(action_id) into got, lo, hi from gone;
  elsif src = 3 then
    with gone as (delete from item_move where at >= t0 and at < t1 and coalesce(from_id, to_id) between p_from and p_to returning action_id)
    select count(*), min(action_id), max(action_id) into got, lo, hi from gone;
  else raise exception 'sumber % belum didukung', src;
  end if;
  if got <> n then raise exception 'jumlah catatan berbeda: % di tabel, % di paket', got, n; end if;
  insert into history_pack (source, day, part, first_player, last_player, first_id, last_id, row_count, codec, checksum, body)
  values (src, d, prt, p_from, p_to, lo, hi, n, enc, sum256, data);
end $$;

--# Hak akses
do $$ declare r text; begin
  foreach r in array array['game_bot','game_site','game_admin'] loop
    if not exists (select from pg_roles where rolname = r) then execute format('create role %I nologin', r); end if;
  end loop;
end $$;
revoke all on all tables in schema public from public;
revoke execute on function pack_history from public;
grant usage on schema public to game_bot, game_site, game_admin;
grant usage on sequence activity_id_seq to game_bot, game_site, game_admin;
grant select on all tables in schema public to game_bot, game_admin;
grant insert on all tables in schema public to game_bot, game_admin;
grant update, delete on all tables in schema public to game_bot, game_admin;
revoke update, delete on activity, ledger, item_move, history_pack, trade, lot, player_right from game_bot, game_admin;
revoke insert, update, delete on item_kind, ledger_kind, history_pack, command_total from game_bot, game_admin;
revoke all on owner_session, owner_pin from game_bot;
revoke insert, update, delete on staff, server, switch, correction from game_bot;
grant update (name, updated_at) on server to game_bot;
grant execute on function pack_history to game_bot;
grant select on all tables in schema public to game_site;
revoke select on owner_session, owner_pin, case_file, suspicion, correction, history_pack, outbox from game_site;
grant insert on activity, ledger, item_move, trade, lot, unit, player_right, errand, collectible, receipt, draft, outbox, offer, buy_request, stack,
  player, player_identity, player_profession, daily_quest, onee_quest_player, workshop_group, rate_limit, site_session, week_reward to game_site;
grant update on player, player_identity, player_profession, daily_quest, errand, collectible, onee_quest, onee_quest_player, workshop_group, rate_limit,
  site_session, week_reward, offer, buy_request, stack, unit, receipt, draft, serial_counter, story to game_site;
grant delete on stack, draft to game_site;
