(() => {
  const KEY = "seven23-theme";
  const toggle = document.querySelector(".nav-toggle");
  const layer = document.querySelector(".nav-layer");
  let hideTimer = 0;
  let openToken = 0;

  function systemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#11519a" : "#186db7");
    document.querySelectorAll(".theme-toggle").forEach((button) => {
      const dark = theme === "dark";
      button.setAttribute("aria-pressed", String(dark));
      button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
      const label = button.querySelector(".theme-toggle-label");
      if (label) label.textContent = dark ? "Dark" : "Light";
    });
  }

  applyTheme(document.documentElement.dataset.theme || systemTheme());

  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(KEY, next);
      } catch (error) {
        /* keep the choice for this visit */
      }
      applyTheme(next);
    });
  });

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    let stored = null;
    try {
      stored = localStorage.getItem(KEY);
    } catch (error) {
      stored = null;
    }
    if (stored !== "light" && stored !== "dark") applyTheme(systemTheme());
  });

  function setOpen(open) {
    if (!layer || !toggle) return;
    const token = ++openToken;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("nav-open", open);
    layer.setAttribute("aria-hidden", String(!open));
    window.clearTimeout(hideTimer);
    if (open) {
      layer.hidden = false;
      requestAnimationFrame(() => {
        if (token !== openToken) return;
        layer.classList.add("is-open");
      });
      layer.querySelector("a")?.focus();
      return;
    }
    layer.classList.remove("is-open");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    hideTimer = window.setTimeout(() => {
      layer.hidden = true;
    }, reduceMotion ? 0 : 240);
  }

  toggle?.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });
  layer?.querySelectorAll("[data-nav-close], .nav-sheet a").forEach((el) => {
    el.addEventListener("click", () => setOpen(false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
  window.matchMedia("(min-width: 896px)").addEventListener("change", (event) => {
    if (event.matches) setOpen(false);
  });
})();
