(function () {
  const button = document.querySelector(".theme-toggle");

  if (!button) return;

  const moon = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5
      8.5 8.5 0 1 0 20.5 15.5Z"/>
    </svg>`;

  const sun = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4"/>
      <path d="M12 2v2 M12 20v2 M4.93 4.93l1.42 1.42
      M17.65 17.65l1.42 1.42 M2 12h2 M20 12h2
      M4.93 19.07l1.42-1.42 M17.65 6.35l1.42-1.42"/>
    </svg>`;

  const darkMode = localStorage.getItem("lecture-theme") === "dark";

  function applyTheme(dark) {
    document.documentElement.classList.toggle("lecture-dark", dark);

    button.innerHTML = dark ? sun : moon;
    button.setAttribute(
      "aria-label",
      dark ? "Activer le mode clair" : "Activer le mode sombre"
    );
    button.setAttribute(
      "title",
      dark ? "Activer le mode clair" : "Activer le mode sombre"
    );
  }

  applyTheme(darkMode);

  button.addEventListener("click", function () {
    const isDark = !document.documentElement.classList.contains("lecture-dark");
    localStorage.setItem("lecture-theme", isDark ? "dark" : "light");
    applyTheme(isDark);
  });
})();
