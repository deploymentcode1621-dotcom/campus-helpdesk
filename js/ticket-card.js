// Builds the ticket cards seen by students and staff

// The three allowed statuses
const STATUS_LIST = ["Open", "In Progress", "Resolved"];

// CSS class used to colour each status
const STATUS_CLASSES = {
  "Open": "open",
  "In Progress": "progress",
  "Resolved": "resolved"
};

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

// Three-step line showing how far the complaint has moved
function createProgressTrack(currentStatus) {
  const track = document.createElement("ol");
  track.className = "track";
  track.setAttribute("aria-hidden", "true"); // the badge already says the status

  const currentIndex = STATUS_LIST.indexOf(currentStatus);
  STATUS_LIST.forEach(function (status, index) {
    const stepClass = index <= currentIndex ? "done" : "";
    track.appendChild(createTextElement("li", stepClass, status));
  });
  return track;
}

// Build one ticket card
function createTicketCard(ticket) {
  const card = document.createElement("article");
  card.className = "ticket ticket-" + STATUS_CLASSES[ticket.status];

  const topRow = document.createElement("div");
  topRow.className = "ticket-top";
  topRow.appendChild(createTextElement("span", "ticket-id", formatTicketId(ticket.id)));
  topRow.appendChild(createTextElement("span", "badge " + STATUS_CLASSES[ticket.status], ticket.status));

  card.appendChild(topRow);
  card.appendChild(createTextElement("h3", "", ticket.title));
  card.appendChild(createTextElement("p", "ticket-info",
    ticket.category + " | Submitted on " + formatDate(ticket.created_at)));
  card.appendChild(createTextElement("p", "ticket-description", ticket.description));
  card.appendChild(createProgressTrack(ticket.status));

  return card;
}
