function openMenu() {
  document.getElementById("sideMenu").style.width = "280px";
}

function closeMenu() {
  document.getElementById("sideMenu").style.width = "0";
}
function goToDashboard() {
  // Example role (later this comes from login)
  const userRole = localStorage.getItem("role");

  if (userRole === "admin") {
    window.location.href = "dashboard/admin/index.html";
  } else {
    window.location.href = "dashboard/customer/index.html";
  }
}
function openDemo() {
  document.getElementById("demoModal").style.display = "flex";
}

function closeDemo() {
  document.getElementById("demoModal").style.display = "none";
}
function toggleChat() {
  const chatBox = document.getElementById("chatBox");
  chatBox.style.display =
    chatBox.style.display === "flex" ? "none" : "flex";
}

function sendMessage() {
  const input = document.getElementById("chatInput");
  const message = input.value.trim();
  const chatBody = document.getElementById("chatBody");

  if (message === "") return;

  // User message
  const userMsg = document.createElement("p");
  userMsg.className = "user-msg";
  userMsg.innerText = message;
  chatBody.appendChild(userMsg);

  input.value = "";
  chatBody.scrollTop = chatBody.scrollHeight;

  // Auto reply (demo)
  setTimeout(() => {
    const botMsg = document.createElement("p");
    botMsg.className = "bot-msg";
    botMsg.innerText = "Thank you! Our team will contact you soon 😊";
    chatBody.appendChild(botMsg);
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 800);
}
/* ================= DARK MODE ================= */
function toggleTheme() {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
}

window.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }
});
