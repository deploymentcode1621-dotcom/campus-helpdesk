// Small functions used by more than one page

// Short helper to find an element by its id
function byId(id) {
  return document.getElementById(id);
}

// Show a message with a style: "success", "error" or "info"
function showMessage(element, text, type) {
  element.textContent = text;
  element.className = "message " + type;
  element.hidden = false;
}

// Message at the top of the page, with an optional "Try again" button
function showAppMessage(text, type, canRetry) {
  showMessage(byId("appMessage"), text, type);
  byId("retryButton").hidden = !canRetry;
  byId("appMessageArea").hidden = false;
}

function hideAppMessage() {
  byId("appMessageArea").hidden = true;
}

// Create an element and put plain text inside it.
// textContent shows typed HTML as ordinary text, so it never runs.
function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

// Database number 1001 is shown as CH-1001
function formatTicketId(id) {
  return "CH-" + id;
}

// For example "30 Nov 2026"
function formatDate(dateText) {
  return new Date(dateText).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

// Check one field. Shows an error under it if it is empty.
function checkRequired(input, errorId, errorText) {
  const isEmpty = input.value.trim() === "";
  byId(errorId).textContent = isEmpty ? errorText : "";
  input.classList.toggle("invalid", isEmpty);
  input.setAttribute("aria-invalid", isEmpty);
  return !isEmpty;
}
