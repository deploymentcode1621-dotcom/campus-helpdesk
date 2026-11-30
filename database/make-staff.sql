-- Give staff access to ONE account.
-- First create the user in Authentication > Users, then change the email below and run.

insert into public.staff (user_id)
select id from auth.users where email = 'staff@example.com'
on conflict (user_id) do nothing;

-- Check the result: the staff email must appear in this list
select u.email, s.added_at
from public.staff s
join auth.users u on u.id = s.user_id;
