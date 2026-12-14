-- Contact/booking form submissions. Visitors can only insert (never read,
-- update or delete each other's messages) — reading is done with the
-- service role, outside the anon key the site ships to the browser.
create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table contact_messages enable row level security;

create policy "Anyone can submit a contact message"
  on contact_messages for insert
  to anon
  with check (true);
