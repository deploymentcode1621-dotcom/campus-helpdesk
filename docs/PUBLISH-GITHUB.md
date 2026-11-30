# Publish on GitHub Pages

Finish [the Supabase setup](SETUP-SUPABASE.md) first, including `js/config.js`.

1. Extract `campus-helpdesk-online.zip` on a computer.
2. Sign in at github.com. Create a **new Public repository** (recommended), or open your existing one.
3. Click **uploading an existing file**, or **Add file → Upload files**.
4. Open the extracted folder, select **everything inside it** (including the folders `css`, `js`, `database` and `docs`), and drag it onto the page. Drag from a desktop browser so folders are kept.
5. Before committing, check that names look like `js/config.js` and `css/base.css`.
6. Click **Commit changes** to the `main` branch.
7. Open **Settings → Pages**.
8. Choose **Deploy from a branch → main → /(root)** and click **Save**.
9. Wait a few minutes, then open `https://YOUR-USERNAME.github.io/YOUR-REPO/`

Share that link. It opens the sign-in page.

**Reusing the old repository?** After uploading, delete the old root files `app.js` and `style.css` (open each file, use the **...** menu, then **Delete file**).

**Changing a setting later:** open `js/config.js` on GitHub, click the pencil icon, edit, and commit.
