let history = JSON.parse(localStorage.getItem("history")) || [];

// PAGE SWITCH
function showPage(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
  document.getElementById(page).classList.remove("hidden");

  if (page === "history") loadHistory();
}

// BORROW
function borrowItem() {
  const item = document.getElementById("item").value;

  if (item === "Select Item") {
    alert("Please select an item");
    return;
  }

  const record = {
    name: item,
    date: new Date().toLocaleString(),
    status: "Pending"
  };

  history.push(record);
  localStorage.setItem("history", JSON.stringify(history));

  alert("Borrowed successfully!");
}

// LOAD HISTORY
function loadHistory() {
  const container = document.getElementById("historyList");
  container.innerHTML = "";

  history.forEach((h, i) => {
    const div = document.createElement("div");
    div.className = "history-card";

    div.innerHTML = `
      <b>${h.name}</b>
      <span class="status ${h.status === 'Pending' ? 'pending' : 'returned'}">
        ${h.status}
      </span>
      <p>${h.date}</p>

      ${
        h.status === "Pending"
          ? `<button onclick="markReturned(${i})">Mark as Returned</button>`
          : `<button onclick="removeItem(${i})">Remove</button>`
      }
    `;

    container.appendChild(div);
  });
}

// RETURN
function markReturned(i) {
  history[i].status = "Returned";
  localStorage.setItem("history", JSON.stringify(history));
  loadHistory();
}

// REMOVE
function removeItem(i) {
  history.splice(i, 1);
  localStorage.setItem("history", JSON.stringify(history));
  loadHistory();
}

// LOGOUT
function logout() {
  alert("Logged out");
} 