const theme = document.querySelector("[data-theme-select]");
if (theme) {
  theme.value = document.documentElement.dataset.theme ?? "system";
  theme.closest("[data-theme-control]")?.removeAttribute("hidden");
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
