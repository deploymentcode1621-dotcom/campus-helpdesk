# One-time Supabase setup

### Step 1: Create the Supabase project
1. Go to supabase.com and sign up.
2. Click **New project**. Enter a name and a strong database password (keep it private). Choose a region near you, such as Mumbai.
3. If asked about the **Data API**, keep it enabled. Wait until the project is ready.

### Step 2: Set up the database
1. Extract the ZIP and open `database/setup.sql` in any text editor.
2. In Supabase, open **SQL Editor** and start a new query.
3. Copy the **whole file**, paste it, and click **Run**.
4. If Supabase warns about a destructive operation, confirm it (the script resets permissions and policies, not your data). You should see **Success. No rows returned**.

### Step 3: Turn off public sign-up
1. Open **Authentication → Sign In / Providers**.
2. Turn **Allow new users to sign up** off and save.
3. Leave the **Email** provider enabled.

Only accounts that you create can now sign in.

### Step 4: Create accounts and the first staff member
1. Open **Authentication → Users**.
2. Click **Add user → Create new user**.
3. Enter an email and a password, tick **Auto Confirm User**, and create it.
4. Create at least these three for testing: `staff@example.com`, `student1@example.com`, `student2@example.com`. Choose your own passwords. Fictional emails work because no email is sent.
5. Create one account for each student, each with a different password.

Now give the first staff account its access:

1. Open `database/make-staff.sql` and copy all of it.
2. Paste it into a new query in **SQL Editor**. Change `staff@example.com` if needed.
3. Click **Run**. Your staff email must appear in the result. If no row appears, the email did not match.

To remove staff access, run `database/remove-staff.sql` the same way. After a change, that person should refresh the page. Every account **not** in the staff list is a student.

### Step 5: Add your project details to `js/config.js`
1. In Supabase, click **Connect** at the top, or open **Settings → API Keys**.
2. Copy the **Project URL** (like `https://abcdefgh.supabase.co`).
3. Copy the **Publishable key** (starts with `sb_publishable_`).
4. Open `js/config.js` in a text editor, replace the two placeholder texts (keep the quotation marks), and save.

> **Never** put a **secret** key (`sb_secret_...`), the `service_role` key or your database password in any website file. If a secret key is ever uploaded, delete or rotate it in Supabase immediately. Removing it from GitHub is not enough.

The publishable key is designed to be public. The security rules in `database/setup.sql` protect the data, so do not disable Row Level Security.
