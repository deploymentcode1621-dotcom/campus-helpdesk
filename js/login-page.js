// Sign-in page (index.html)

const loginView = byId("loginView");
const loginForm = byId("loginForm");
const emailInput = byId("emailInput");
const passwordInput = byId("passwordInput");
const loginButton = byId("loginButton");
const loginMessage = byId("loginMessage");

let isOpeningAccount = false;

async function signIn(event) {
  event.preventDefault();

  const emailOk = checkRequired(emailInput, "emailError", "Please enter your email.");
  const passwordOk = checkRequired(passwordInput, "passwordError", "Please enter your password.");
  if (!emailOk || !passwordOk) {
    return;
  }

  loginButton.disabled = true;
  showMessage(loginMessage, "Signing in...", "info");

  const { error } = await database.auth.signInWithPassword({
    email: emailInput.value.trim(),
    password: passwordInput.value
  });

  loginButton.disabled = false;

  if (error) {
    const wrongDetails = error.code === "invalid_credentials";
    showMessage(loginMessage, wrongDetails
      ? "Wrong email or password. Please try again."
      : "Could not sign in: " + error.message, "error");
    return;
  }

  // onAuthStateChange (below) opens the correct page
  passwordInput.value = "";
  loginMessage.hidden = true;
}

function startLoginPage() {
  loginForm.addEventListener("submit", signIn);
  byId("retryButton").addEventListener("click", function () {
    window.location.reload();
  });
  if (!connectDatabase()) {
    return;
  }

  database.auth.onAuthStateChange(function (event, session) {
    setTimeout(async function () {
      if (!session) {
        isOpeningAccount = false;
        hideAppMessage();
        loginView.hidden = false;
      } else if (!isOpeningAccount) {
        // Signed in: send the person to the page for their role
        isOpeningAccount = true;
        loginView.hidden = true;
        showAppMessage("Opening your account...", "info", false);
        const role = await findRole(session.user);
        if (role !== null) {
          goToPage(pageForRole(role));
        }
      }
    }, 0);
  });
}

startLoginPage();
