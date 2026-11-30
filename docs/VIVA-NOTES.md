# Viva notes
## Which file does what?
- `index.html` + `js/login-page.js`: sign in
- `student.html` + `js/student-page.js`: submit, list and search
- `staff.html` + `js/staff-page.js`: counts and status changes
- `js/auth.js`: role check, page protection and logout
- `js/ticket-card.js`, `js/tickets-data.js`, `js/helpers.js`: shared code
- `database/setup.sql`: tables and security rules

## Key ideas
1. **Authentication** checks who you are: `signInWithPassword()`.
2. **Authorization** decides what you may do: the `staff` table and Row Level Security policies.
3. **Row Level Security (RLS)** is checked by the database, so changing the JavaScript in a browser does not give extra access.
4. Students may insert only the title, category, description and a request code. The database sets the owner, status and ticket number.
5. `async` and `await` wait for the database to reply.
6. The ticket ID is shown only after the insert returns the saved row.
7. `request_id` is unique per student, so retrying the same text cannot save it twice.
8. `textContent` shows typed HTML as plain text.
9. Ticket numbers are unique but may skip a number after a failed save.
10. Anyone can download the HTML of `staff.html`, but without a staff account the database returns no other students' tickets and rejects status changes.
