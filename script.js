const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const greetBtn = document.getElementById("greet-btn");
const demoMessage = document.getElementById("demo-message");
const clickCount = document.getElementById("click-count");
const yearEl = document.getElementById("year");

const messages = [
  "Bravo ! Ta première page est bien en ligne sur GitHub 🎉",
  "Super départ ! Tu peux maintenant personnaliser chaque section.",
  "Chaque petit projet te fait progresser en développement web 🚀",
  "HTML, CSS et JavaScript fonctionnent parfaitement ensemble !",
  "N'hésite pas à essayer le mode sombre avec le bouton en haut à droite 🌙"
];

let count = 0;

function applyTheme(theme) {
  if (theme === "dark") {
    root.setAttribute("data-theme", "dark");
    themeToggle.textContent = "☀️";
  } else {
    root.removeAttribute("data-theme");
    themeToggle.textContent = "🌙";
  }
}

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  applyTheme(savedTheme);
} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  applyTheme("dark");
}

themeToggle.addEventListener("click", () => {
  const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("theme", nextTheme);
});

greetBtn.addEventListener("click", () => {
  count += 1;
  clickCount.textContent = String(count);
  demoMessage.textContent = messages[(count - 1) % messages.length];
});

yearEl.textContent = `© ${new Date().getFullYear()}`;
