(function () {
const button = document.querySelector(".theme-toggle");

if (!button) return;

const darkMode = localStorage.getItem("lecture-theme") === "dark";

function applyTheme(dark) {
document.documentElement.classList.toggle("lecture-dark", dark);

button.textContent = dark ? "☼" : "☾";
button.setAttribute(
  "aria-label",
  dark ? "Activer le mode clair" : "Activer le mode sombre"
);
button.setAttribute("title", dark ? "Activer le mode clair" : "Activer le mode sombre");

}

applyTheme(darkMode);

button.addEventListener("click", function () {
const isDark = !document.documentElement.classList.contains("lecture-dark");

localStorage.setItem("lecture-theme", isDark ? "dark" : "light");
applyTheme(isDark);

});
})();
