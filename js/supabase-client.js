// Connects the website to your Supabase project

// Stop waiting for the internet after 15 seconds
const TIME_LIMIT = 15000;

let database = null; // the Supabase connection

// Returns a problem description, or an empty text if js/config.js looks right
function checkSettings() {
  if (typeof SUPABASE_URL !== "string" || typeof SUPABASE_PUBLIC_KEY !== "string" ||
      SUPABASE_URL.startsWith("PASTE_") || SUPABASE_PUBLIC_KEY.startsWith("PASTE_")) {
    return "Setup needed: add your Project URL and publishable key to js/config.js (see docs/SETUP-SUPABASE.md).";
  }
  if (isSecretKey(SUPABASE_PUBLIC_KEY)) {
    return "Stopped: js/config.js contains a SECRET key. Remove it, revoke it in Supabase, " +
      "and use the publishable key.";
  }
  if (!SUPABASE_URL.startsWith("https://")) {
    return "The Project URL in js/config.js must start with https://";
  }
  return "";
}

// Detects new secret keys and old "service_role" keys
function isSecretKey(key) {
  if (key.startsWith("sb_secret_")) {
    return true;
  }
  try {
    const middlePart = key.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(middlePart)).role === "service_role";
  } catch (error) {
    return false; // not an old-style key
  }
}

// Creates the connection. Returns true if it worked.
function connectDatabase() {
  const settingsProblem = checkSettings();
  if (settingsProblem) {
    showAppMessage(settingsProblem, "error", false);
    return false;
  }
  if (!window.supabase) {
    showAppMessage("Could not load the Supabase library. Check your internet connection " +
      "and refresh the page.", "error", false);
    return false;
  }

  try {
    database = window.supabase.createClient(SUPABASE_URL.trim(), SUPABASE_PUBLIC_KEY.trim());
  } catch (error) {
    showAppMessage("The settings in js/config.js are not valid. Check the Project URL and key.", "error", false);
    return false;
  }
  return true;
}
