// Staff page (staff.html)

const staffList = byId("staffList");
const staffEmpty = byId("staffEmpty");
const staffMessage = byId("staffMessage");

// Build the three status buttons used by staff
function createStatusControl(ticket) {
  const group = document.createElement("div");
  group.className = "status-control";
  group.id = "status-" + ticket.id;
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", "Change status of " + formatTicketId(ticket.id));

  STATUS_LIST.forEach(function (status) {
    const button = createTextElement("button", STATUS_CLASSES[status], status);
    button.type = "button";
    button.setAttribute("aria-pressed", status === ticket.status);

    button.addEventListener("click", function () {
      if (status !== ticket.status) {
        changeStatus(ticket.id, status, group);
      }
    });
    group.appendChild(button);
  });

  return group;
}

// Staff list: every ticket with status buttons
function showStaffTickets() {
  staffList.textContent = "";
  tickets.forEach(function (ticket) {
    const card = createTicketCard(ticket);
    card.appendChild(createStatusControl(ticket));
    staffList.appendChild(card);
  });

  staffEmpty.hidden = !ticketsLoaded || tickets.length > 0;
  staffEmpty.textContent = "No complaints have been submitted yet.";
  showCounts();
}

// Count how many tickets have the given status
function countByStatus(status) {
  if (!ticketsLoaded) {
    return "-";
  }
  return tickets.filter(function (ticket) {
    return ticket.status === status;
  }).length;
}

function showCounts() {
  byId("openCount").textContent = countByStatus("Open");
  byId("progressCount").textContent = countByStatus("In Progress");
  byId("resolvedCount").textContent = countByStatus("Resolved");
}

function refreshTickets() {
  loadTickets(staffMessage, showStaffTickets);
}

// ----- Change a status -----

async function changeStatus(ticketId, newStatus, group) {
  const buttons = group.querySelectorAll("button");
  buttons.forEach(function (button) {
    button.disabled = true;
  });
  showMessage(staffMessage, "Saving " + formatTicketId(ticketId) + "...", "info");

  // .select().single() makes sure that exactly one row was really changed
  const { data, error } = await database
    .from("tickets")
    .update({ status: newStatus })
    .eq("id", ticketId)
    .select("id, status")
    .abortSignal(AbortSignal.timeout(TIME_LIMIT))
    .single();

  buttons.forEach(function (button) {
    button.disabled = false;
  });

  if (error) {
    showMessage(staffMessage, "Could not confirm the change to " + formatTicketId(ticketId) +
      ". Press Refresh to see the saved status, then try again.", "error");
    return;
  }

  const ticket = tickets.find(function (item) {
    return item.id === data.id;
  });
  if (ticket) {
    ticket.status = data.status;
    showStaffTickets();
    // Keep keyboard focus on the selected button after redrawing
    document.querySelector("#status-" + ticketId + ' [aria-pressed="true"]').focus();
  }
  showMessage(staffMessage, formatTicketId(data.id) + " is now marked " + data.status + ".", "success");
}

// ----- Start the page -----

document.querySelector(".refresh-button").addEventListener("click", refreshTickets);

startProtectedPage("staff", function () {
  byId("staffView").hidden = false;
  refreshTickets();
});
