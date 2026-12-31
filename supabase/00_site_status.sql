-- אבן דרך 0: נתון לבדיקת החיבור. אפשר להריץ שוב בלי נזק.
create table if not exists public.site_status (
  id int primary key check (id = 1),
  message text not null
);

-- הטבלה סגורה: RLS פעיל ואין אף policy, אז אין גישה ישירה מהדפדפן
alter table public.site_status enable row level security;

insert into public.site_status (id, message)
values (1, 'האתר מחובר ל-Supabase')
on conflict (id) do update set message = excluded.message;

-- הדפדפן מקבל רק את ההודעה, דרך הפונקציה הזו
create or replace function public.get_site_status()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select message from public.site_status where id = 1;
$$;

revoke all on function public.get_site_status() from public;
grant execute on function public.get_site_status() to anon, authenticated;
