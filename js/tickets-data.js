// Downloads tickets from the database (used by both views)

let tickets = [];          // tickets received from the database
let ticketsLoaded = false; // true after a successful download
let latestLoad = 0;        // lets us ignore replies that arrive too late

// Download tickets. Row Level Security decides which ones are returned.
// messageBox shows progress and errors; showTickets redraws the page.
async function loadTickets(messageBox, showTickets) {
  const loadNumber = ++latestLoad;
  showMessage(messageBox, "Loading tickets...", "info");

  const { data, error } = await database
    .from("tickets")
    .select("id, title, category, description, status, created_at")
    .order("id", { ascending: false })
    .abortSignal(AbortSignal.timeout(TIME_LIMIT));

  // Ignore this reply if a newer request replaced it
  if (loadNumber !== latestLoad) {
    return;
  }

  if (error) {
    showMessage(messageBox, "Could not load tickets. Check your internet connection and press Refresh." +
      (ticketsLoaded ? " The list shown may be out of date." : ""), "error");
    return;
  }

  tickets = data;
  ticketsLoaded = true;
  messageBox.hidden = true;
  showTickets();
}
