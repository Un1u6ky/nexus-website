const theme = document.querySelector("[data-theme-select]");
if (theme) {
  theme.value = document.documentElement.dataset.theme ?? "system";
  theme.closest("[data-theme-control]")?.removeAttribute("hidden");
  theme.addEventListener("pointerdown", () => {
    theme.setAttribute("data-pointer-focus", "");
  });
  for (const event of ["blur", "keydown"]) {
    theme.addEventListener(event, () => {
      theme.removeAttribute("data-pointer-focus");
    });
  }
  theme.addEventListener("change", () => {
    if (theme.value === "system") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = theme.value;
    try {
      localStorage.setItem("nexus-theme", theme.value);
    } catch {}
  });
}
document.querySelectorAll("[data-language]").forEach((link) => {
  link.addEventListener("click", () => {
    try {
      localStorage.setItem("nexus-language", link.dataset.language ?? "en");
    } catch {}
  });
});

if (location.pathname === "/") {
  try {
    if (localStorage.getItem("nexus-language") === "ru") {
      const russianHome = document.querySelector('[data-language="ru"]');
      if (russianHome) {
        const destination = new URL(russianHome.href);
        destination.search = location.search;
        destination.hash = location.hash;
        location.replace(destination);
      }
    }
  } catch {
    // The English page remains available when storage is disabled.
  }
}
