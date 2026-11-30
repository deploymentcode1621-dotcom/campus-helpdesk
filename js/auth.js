// Who is signed in, which page they may use, and logging out

// Name used to keep unsent complaint text in this browser tab
const DRAFT_KEY = "campusHelpdeskDraft";

let currentUser = null; // the signed-in account

// Move to another page without adding to the Back button history
function goToPage(pageName) {
  window.location.replace("./" + pageName);
}

function pageForRole(role) {
  return role === "staff" ? "staff.html" : "student.html";
}

// Ask the database whether this account is in the staff table.
// Returns "staff", "student", or null if the check failed.
async function findRole(user) {
  const { data, error } = await database
    .from("staff")
    .select("user_id")
    .eq("user_id", user.id)
    .abortSignal(AbortSignal.timeout(TIME_LIMIT));

  if (error) {
    showAppMessage("Could not check your account. Check your internet connection and try again. " +
      "(Teacher: make sure database/setup.sql was run.)", "error", true);
    return null;
  }
  return data.length > 0 ? "staff" : "student";
}

// Used by student.html and staff.html.
// The page content stays hidden until the database confirms the role.
function startProtectedPage(requiredRole, showPage) {
  byId("logoutButton").addEventListener("click", logOut);
  byId("retryButton").addEventListener("click", function () {
    window.location.reload();
  });
  if (!connectDatabase()) {
    return;
  }

  // Runs on page load, sign in, log out and session changes
  database.auth.onAuthStateChange(function (event, session) {
    // setTimeout lets Supabase finish its own work before we query the database
    setTimeout(async function () {
      if (!session) {
        goToPage("index.html");
        return;
      }
      if (currentUser) {
        // A different account signed in using another tab
        if (currentUser.id !== session.user.id) {
          window.location.reload();
        }
        return;
      }

      currentUser = session.user;
      byId("accountEmail").textContent = currentUser.email;
      byId("accountBar").hidden = false;

      const role = await findRole(currentUser);
      if (role === null) {
        return;
      }
      if (role !== requiredRole) {
        goToPage(pageForRole(role));
        return;
      }
      byId("roleLabel").textContent = role === "staff" ? "Staff" : "Student";
      hideAppMessage();
      showPage();
    }, 0);
  });
}

function removeDraft() {
  try {
    sessionStorage.removeItem(DRAFT_KEY);
  } catch (error) {
    // Storage is blocked, so there is nothing to remove
  }
}

async function logOut() {
  if (!database) {
    return;
  }
  byId("logoutButton").disabled = true;
  // "local" logs out this device only
  const { error } = await database.auth.signOut({ scope: "local" });
  byId("logoutButton").disabled = false;

  if (error) {
    showAppMessage("Could not log out. Check your internet connection and try again.", "error", false);
    return;
  }
  removeDraft();
  goToPage("index.html");
}

// If the Back button restores an old copy of the page, load it again
window.addEventListener("pageshow", function (event) {
  if (event.persisted) {
    window.location.reload();
  }
});
