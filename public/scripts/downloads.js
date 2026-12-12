const navigatorInfo = navigator;
const ua = navigator.userAgent;
const platform = navigatorInfo.userAgentData?.platform || navigator.platform;
const detected = /Android/i.test(ua)
  ? "android"
  : /iPhone|iPad|iPod/i.test(ua) ||
      (/Mac/i.test(platform) && navigator.maxTouchPoints > 1)
    ? "ios"
    : /Windows|Win32|Win64/i.test(platform)
      ? "windows"
      : /macOS|Mac/i.test(platform)
        ? "macos"
        : /Linux/i.test(platform)
          ? "linux"
          : undefined;
if (detected) {
  document.getElementById(detected)?.classList.add("detected");
  document
    .querySelector(`[data-recommended="${detected}"]`)
    ?.removeAttribute("hidden");
  document
    .querySelector(`[data-platform-link="${detected}"]`)
    ?.classList.add("detected");
}
document.querySelectorAll("[data-architecture]").forEach((select) => {
  select.closest("label")?.removeAttribute("hidden");
  select.addEventListener("change", () => {
    select
      .closest("section")
      ?.querySelectorAll("[data-arch]")
      .forEach((row) => {
        row.hidden = Boolean(
          select.value &&
          row.dataset.arch !== select.value &&
          row.dataset.arch !== "Universal",
        );
      });
  });
});
