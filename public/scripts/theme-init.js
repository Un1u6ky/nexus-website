try {
  const theme = localStorage.getItem("nexus-theme");
  if (theme === "light" || theme === "dark")
    document.documentElement.dataset.theme = theme;
} catch {}
