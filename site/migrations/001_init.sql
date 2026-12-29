create table if not exists quote_requests (
  id text primary key,
  created_at timestamptz not null default now(),
  status text not null default 'new',
  from_district text not null,
  to_place text not null,
  to_kind text not null,
  move_date date not null,
  home_type text not null,
  rooms text not null,
  extras text not null default '',
  customer_name text not null,
  mobile text not null,
  lang text not null default 'ar',
  source_page text not null default '',
  assigned_movers text not null default '',
  admin_note text not null default '',
  constraint quote_status_chk check (status in ('new', 'sent_to_movers', 'won', 'lost')),
  constraint quote_to_kind_chk check (to_kind in ('district', 'city'))
);

create table if not exists mover_applications (
  id text primary key,
  created_at timestamptz not null default now(),
  status text not null default 'new',
  company_name text not null,
  cr_number text not null,
  contact_person text not null,
  mobile text not null,
  coverage text not null,
  services text not null,
  truck_count integer not null,
  photos_link text not null default '',
  lang text not null default 'ar',
  admin_note text not null default '',
  constraint mover_status_chk check (status in ('new', 'reviewing', 'approved', 'rejected')),
  constraint mover_trucks_chk check (truck_count >= 1 and truck_count <= 200)
);

create table if not exists submission_log (
  id bigserial primary key,
  ip_hash text not null,
  kind text not null,
  created_at timestamptz not null default now()
);

create index if not exists quote_requests_created_idx on quote_requests (created_at desc);
create index if not exists mover_applications_created_idx on mover_applications (created_at desc);
create index if not exists submission_log_ip_idx on submission_log (ip_hash, created_at desc);
