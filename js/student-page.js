// Student page (student.html)

const complaintForm = byId("complaintForm");
const titleInput = byId("titleInput");
const categoryInput = byId("categoryInput");
const descriptionInput = byId("descriptionInput");
const submitButton = byId("submitButton");
const formMessage = byId("formMessage");

const searchInput = byId("searchInput");
const studentList = byId("studentList");
const studentEmpty = byId("studentEmpty");
const studentListMessage = byId("studentListMessage");

let pendingRequest = null; // remembers an unconfirmed submission for retry

// Student list, filtered by the search box
function showStudentTickets() {
  const searchText = searchInput.value.trim().toUpperCase();
  const matchingTickets = tickets.filter(function (ticket) {
    return formatTicketId(ticket.id).includes(searchText);
  });

  studentList.textContent = ""; // remove old cards
  matchingTickets.forEach(function (ticket) {
    studentList.appendChild(createTicketCard(ticket));
  });

  // Empty-state message (not shown if the download failed)
  studentEmpty.hidden = !ticketsLoaded || matchingTickets.length > 0;
  if (tickets.length === 0) {
    studentEmpty.textContent = "You have no complaints yet. Submit your first one using the form.";
  } else {
    studentEmpty.textContent = "No ticket found for that ID. Check the ID or press Clear.";
  }
}

function refreshTickets() {
  loadTickets(studentListMessage, showStudentTickets);
}

// ----- Unsent text -----
// Kept in this browser tab only, so a refresh or expired sign-in does not lose it.
// Tickets themselves are always stored online.

function saveDraft() {
  const draft = {
    owner: currentUser.id,
    title: titleInput.value,
    category: categoryInput.value,
    description: descriptionInput.value,
    pendingRequest: pendingRequest
  };
  try {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch (error) {
    // Storage is blocked: the text stays on screen only
  }
}

function restoreDraft() {
  try {
    const draft = JSON.parse(sessionStorage.getItem(DRAFT_KEY));
    // Never show one person's unsent text to another person
    if (draft && draft.owner === currentUser.id) {
      titleInput.value = draft.title;
      categoryInput.value = draft.category;
      descriptionInput.value = draft.description;
      pendingRequest = draft.pendingRequest;
    } else {
      removeDraft();
    }
  } catch (error) {
    // No usable draft
  }
}

function clearComplaintForm() {
  complaintForm.reset();
  pendingRequest = null;
  removeDraft();
  formMessage.hidden = true;
  [titleInput, categoryInput, descriptionInput].forEach(function (input) {
    input.classList.remove("invalid");
    input.removeAttribute("aria-invalid");
  });
  byId("titleError").textContent = "";
  byId("categoryError").textContent = "";
  byId("descriptionError").textContent = "";
}

// ----- Submit a complaint -----

async function submitComplaint(event) {
  event.preventDefault(); // stop the page from reloading
  if (submitButton.disabled) {
    return;
  }

  // Step 1: validate all three fields
  const titleOk = checkRequired(titleInput, "titleError", "Please enter a title.");
  const categoryOk = checkRequired(categoryInput, "categoryError", "Please select a category.");
  const descriptionOk = checkRequired(descriptionInput, "descriptionError", "Please enter a description.");

  if (!titleOk || !categoryOk || !descriptionOk) {
    showMessage(formMessage, "Complaint not submitted. Please fill in the marked fields.", "error");
    return;
  }

  const complaint = {
    title: titleInput.value.trim(),
    category: categoryInput.value,
    description: descriptionInput.value.trim()
  };

  // Step 2: keep the same request code when retrying the same text
  const complaintText = JSON.stringify(complaint);
  if (!pendingRequest || pendingRequest.text !== complaintText) {
    pendingRequest = { id: createRequestId(), text: complaintText };
  }
  const requestId = pendingRequest.id;
  saveDraft(); // remember the text and request code until saving is confirmed
  const userId = currentUser.id;

  // Step 3: lock the form while saving
  setFormBusy(true);
  showMessage(formMessage, "Saving your complaint...", "info");

  const savedTicket = await saveComplaint(complaint, requestId, userId);
  setFormBusy(false);

  // Step 4: on failure, keep the text so the student can retry
  if (!savedTicket) {
    showMessage(formMessage, "We could not confirm that your complaint was saved. " +
      "Your text is still here. Check your internet connection and press Submit Complaint again.", "error");
    return;
  }

  // Step 5: the database confirmed it, so now show the ticket ID
  clearComplaintForm();
  searchInput.value = "";
  showMessage(formMessage, "Complaint saved! Your ticket ID is " +
    formatTicketId(savedTicket.id) + ". Status: " + savedTicket.status + ".", "success");
  refreshTickets();
}

// Returns the saved ticket, or null if saving could not be confirmed
async function saveComplaint(complaint, requestId, userId) {
  try {
    const { data, error } = await database
      .from("tickets")
      .insert({ request_id: requestId, ...complaint })
      .select("id, status")
      .abortSignal(AbortSignal.timeout(TIME_LIMIT))
      .single();

    if (!error) {
      return data;
    }

    // Code 23505 means "already saved": an earlier attempt did reach the database
    if (error.code === "23505") {
      const earlier = await database
        .from("tickets")
        .select("id, status")
        .eq("student_id", userId)
        .eq("request_id", requestId)
        .abortSignal(AbortSignal.timeout(TIME_LIMIT))
        .single();
      return earlier.error ? null : earlier.data;
    }
  } catch (problem) {
    console.error(problem);
  }
  return null;
}

// A random ID in the standard UUID format
function createRequestId() {
  return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, function (digit) {
    const random = crypto.getRandomValues(new Uint8Array(1))[0];
    return (Number(digit) ^ (random & (15 >> (Number(digit) / 4)))).toString(16);
  });
}

function setFormBusy(isBusy) {
  titleInput.disabled = isBusy;
  categoryInput.disabled = isBusy;
  descriptionInput.disabled = isBusy;
  submitButton.disabled = isBusy;
}

// ----- Start the page -----

complaintForm.addEventListener("submit", submitComplaint);
complaintForm.addEventListener("input", saveDraft);
searchInput.addEventListener("input", showStudentTickets);
document.querySelector(".refresh-button").addEventListener("click", refreshTickets);

byId("clearSearchButton").addEventListener("click", function () {
  searchInput.value = "";
  showStudentTickets();
});

startProtectedPage("student", function () {
  byId("studentView").hidden = false;
  restoreDraft();
  refreshTickets();
});
