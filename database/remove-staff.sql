-- Remove staff access from ONE account (it becomes a student account).
-- Change the email below and run.

delete from public.staff
where user_id = (select id from auth.users where email = 'staff@example.com');
