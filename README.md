# Campus Helpdesk & Complaint Tracker (Online)

**TY BCA Project No. 116.** HTML, CSS and JavaScript on GitHub Pages, with Supabase for sign-in and the database.

- Students sign in, submit complaints and see **only their own** tickets.
- Staff sign in, see **all** tickets and set Open, In Progress or Resolved.
- Data is saved online, so it works across phones and laptops.

Use **fictional information** only. There is nothing to install and no build step.

## Start here
1. [Set up Supabase](docs/SETUP-SUPABASE.md) (one time)
2. [Publish on GitHub Pages](docs/PUBLISH-GITHUB.md)
3. [Run the two-device test](docs/TWO-DEVICE-TEST.md)
4. [Viva notes](docs/VIVA-NOTES.md)

## Folder structure

```
index.html                 Sign-in page
student.html               Student page
staff.html                 Staff page
README.md
css/
  base.css                 Colours and basic setup
  header.css               Header, account area, notice
  layout.css               Page layout and cards
  forms.css                Inputs, buttons, messages, search
  tickets.css              Ticket cards and status colours
  staff.css                Counts and status buttons
  responsive.css           Footer and screen sizes
js/
  config.js                YOU EDIT THIS: project URL and public key
  helpers.js               Small shared functions
  supabase-client.js       Database connection
  auth.js                  Roles, page protection, logout
  ticket-card.js           Builds a ticket card
  tickets-data.js          Downloads tickets
  login-page.js            Sign in
  student-page.js          Submit and search
  staff-page.js            Counts and status changes
database/
  setup.sql                Tables and Row Level Security (run once)
  make-staff.sql           Give an account staff access
  remove-staff.sql         Remove staff access
docs/                      Setup, publishing, testing and viva guides
```

The pages load the official Supabase library (version 2.116.0) from the jsDelivr CDN.

## Troubleshooting

| Problem | What to check |
|---|---|
| "Setup needed" | `js/config.js` still has placeholder text on GitHub |
| "Wrong email or password" | Check the user in Authentication → Users |
| "Email not confirmed" | Create the user again with **Auto Confirm User** ticked |
| "Could not check your account" | Run `database/setup.sql`; check the URL, key and internet |
| Staff sees the student page | Run `database/make-staff.sql`, then refresh |
| Nothing loads after many days | Free projects can pause after about 7 days of low activity. Open the Supabase dashboard and click **Resume project** before class |
| Old page still showing | Wait a few minutes and refresh again |

## Good to know
- On a shared computer, press **Log out** after use. Otherwise the browser stays signed in.
- Deleting a user in Supabase also deletes that user's tickets.
- The list shows the newest tickets up to the Supabase row limit (1000 by default). Staff counts cover only those.
- To clear test tickets, delete rows in **Table Editor → tickets**.
- Staff accounts only manage tickets; they cannot submit them.
- The list updates when you press **Refresh** or reload the page.
