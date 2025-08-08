function showMessage() {
  alert("Welcome to Benard Boiwos's Portfolio!");
}

function changeBackground() {
  document.body.style.backgroundImage = "linear-gradient(to right, #141E30, #243B55)";
}

function showTime() {
  const now = new Date();
  const display = document.getElementById("time-display");
  display.textContent = "Current Time: " + now.toLocaleTimeString();
}

// Responsive navbar toggle
document.getElementById("menu-toggle").addEventListener("click", () => {
  document.getElementById("nav").querySelector("ul").classList.toggle("show");
});
