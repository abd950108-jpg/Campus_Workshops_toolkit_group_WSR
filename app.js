const workshops = [
  { id: "W1", title: "HTML Basics", category: "Web", fee: 500, capacity: 10, booked: 6 },
  { id: "W2", title: "CSS Layout", category: "Web", fee: 700, capacity: 12, booked: 12 },
  { id: "W3", title: "Bootstrap Start", category: "Web", fee: 800, capacity: 10, booked: 4 },
  { id: "W4", title: "Excel Skills", category: "Data", fee: 600, capacity: 15, booked: 5 },
  { id: "W5", title: "Access Basics", category: "Data", fee: 650, capacity: 12, booked: 9 },
  { id: "W6", title: "AI Literacy", category: "AI", fee: 400, capacity: 20, booked: 10 }
];

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const tableBody = document.getElementById("workshopTableBody");
const workshopSelect = document.getElementById("workshopSelect");
const bookingForm = document.getElementById("bookingForm");
const studentNameInput = document.getElementById("studentName");
const quantityInput = document.getElementById("quantityInput");
const bookingMessage = document.getElementById("bookingMessage");

function populateWorkshopSelect() {
  workshopSelect.innerHTML = "";
  workshops.forEach((w) => {
    const option = document.createElement("option");
    option.value = w.id;
    option.textContent = `${w.id} - ${w.title} (PKR ${w.fee})`;
    workshopSelect.appendChild(option);
  });
}

function renderWorkshops() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filtered = workshops.filter((w) => {
    const matchesTitle = w.title.toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategory === "All" || w.category === selectedCategory;
    return matchesTitle && matchesCategory;
  });

  tableBody.innerHTML = "";
  if (filtered.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 8;
    cell.textContent = "No matching workshops found.";
    row.appendChild(cell);
    tableBody.appendChild(row);
    return;
  }

  filtered.forEach((w) => {
    const available = w.capacity - w.booked;
    const statusText = available === 0 ? "Sold out" : "Available";
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${w.id}</td>
      <td>${w.title}</td>
      <td>${w.category}</td>
      <td>${w.fee}</td>
      <td>${w.capacity}</td>
      <td>${w.booked}</td>
      <td>${available}</td>
      <td class="${available === 0 ? "status-sold-out" : ""}">${statusText}</td>
    `;
    tableBody.appendChild(row);
  });
}

function showMessage(text, isError) {
  bookingMessage.className = isError ? "alert alert-danger mt-3" : "alert alert-success mt-3";
  bookingMessage.textContent = text;
}

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = studentNameInput.value.trim();
  const workshopId = workshopSelect.value;
  const rawQty = quantityInput.value.trim();

  if (!name) {
    showMessage("Rejected: Name cannot be blank.", true);
    return;
  }

  if (!rawQty) {
    showMessage("Rejected: Quantity cannot be empty.", true);
    return;
  }

  if (!/^-?\d+$/.test(rawQty)) {
    showMessage("Rejected: Quantity must be a whole integer.", true);
    return;
  }

  const quantity = Number(rawQty);
  if (quantity <= 0) {
    showMessage("Rejected: Quantity must be a positive integer (1 or more).", true);
    return;
  }

  const selected = workshops.find((w) => w.id === workshopId);
  const available = selected.capacity - selected.booked;

  if (available === 0) {
    showMessage("Rejected: No seats available for this workshop.", true);
    return;
  }

  if (quantity > available) {
    showMessage(`Rejected: Quantity (${quantity}) is above available seats (${available}).`, true);
    return;
  }

  const total = selected.fee * quantity;
  showMessage(`Accepted: ${name} — ${selected.id} (${selected.title}) × ${quantity}. Total: PKR${total}`, false);
});

searchInput.addEventListener("input", renderWorkshops);
categoryFilter.addEventListener("change", renderWorkshops);

populateWorkshopSelect();
renderWorkshops();
