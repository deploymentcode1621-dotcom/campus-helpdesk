# Two-device test

Use the live link on both devices.

| # | Device | Action | Expected result | Pass? |
|---|---|---|---|---|
| 1 | Phone | Sign in as `student1` | Student page with **My Tickets** | |
| 2 | Phone | Submit a fictional complaint | "Complaint saved!" with a ticket ID; status **Open**. Write the ID down | |
| 3 | Laptop | Sign in as `staff` | Staff page shows that ticket ID | |
| 4 | Laptop | Press **Resolved** on it | Message says it is marked Resolved | |
| 5 | Phone | Refresh the page | Same ticket shows **Resolved** | |
| 6 | Phone | Log out, sign in as `student2` | The ticket from student1 is **not** visible | |
| 7 | Phone | Turn on airplane mode, fill in the form, submit | Error shown, text stays, no ticket ID | |
| 8 | Phone | Turn airplane mode off, submit again | Saved with a ticket ID, listed once | |
| 9 | Phone (as student) | Change `student.html` in the address bar to `staff.html` | Sent back to the student page | |

Date tested: ________  Phone and browser: ________  Laptop and browser: ________

For tests 7 and 8, do not refresh the page while offline. Complete all tests before sharing the link.
