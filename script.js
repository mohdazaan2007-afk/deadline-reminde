const API = "http://localhost:4000/deadlines";
const btn = document.getElementById("submitBtn");

btn.addEventListener("click", submitDeadline);

async function submitDeadline() {
  const task = document.getElementById("task").value.trim();
  const deadline = document.getElementById("deadline").value;

  if (!task || !deadline) {
    alert("Please fill all fields");
    return;
  }

  btn.innerText = "Saving...";
  btn.classList.add("clicked");

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task, deadline })
  });

  showThankYou(task, deadline);
}

function showThankYou(task, deadline) {
  document.getElementById("formPage").style.display = "none";
  document.getElementById("thankPage").style.display = "block";
  document.getElementById("taskName").innerText = "📘 Task: " + task;

  updateCountdown(deadline);
  setInterval(() => updateCountdown(deadline), 1000);

  btn.innerText = "Set Deadline";
  btn.classList.remove("clicked");
}

function updateCountdown(deadline) {
  const now = new Date();
  const due = new Date(deadline);
  const diff = due - now;

  const display = document.getElementById("timeLeft");

  if (diff <= 0) {
    display.innerText = "❌ Deadline Passed!";
    display.className = "late";
    return;
  }

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  display.innerText = `⏳ Time Left: ${hours}h ${minutes}m ${seconds}s`;

  if (hours <= 24) display.className = "soon";
  else display.className = "safe";
}

function goBack() {
  document.getElementById("formPage").style.display = "block";
  document.getElementById("thankPage").style.display = "none";
  document.getElementById("task").value = "";
  document.getElementById("deadline").value = "";
}
