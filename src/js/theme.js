/* Light and dark theme. The head sets data-theme before the first paint, from the
   choice of the visitor or else from the system. This file switches it, with a circle
   that opens from the button, like shellui.com. */
(() => {
  const root = document.documentElement;
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const button = document.querySelector(".theme-toggle");

  const stored = () => {
    try {
      return localStorage.getItem("theme");
    } catch {
      return null;
    }
  };

  // Dark screenshots follow the system by default. Follow the chosen theme instead.
  function syncImages(theme) {
    const media = theme === (system.matches ? "dark" : "light") ? "(prefers-color-scheme: dark)" : theme === "dark" ? "all" : "not all";
    document.querySelectorAll("source[data-dark]").forEach((source) => {
      if (source.media !== media) source.media = media;
    });
  }

  function apply(theme) {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#141416" : "#ffffff";
    button?.setAttribute("aria-label", theme === "dark" ? "Switch to the light theme" : "Switch to the dark theme");
    syncImages(theme);
  }

  // Load the visible screenshots of the next theme first, so they change with the page.
  function prepare(theme) {
    const jobs = [...document.querySelectorAll("picture:has(source[data-dark])")]
      .filter((picture) => {
        const box = picture.getBoundingClientRect();
        return box.width && box.bottom > 0 && box.top < window.innerHeight;
      })
      .map((picture) => {
        const source = picture.querySelector(theme === "dark" ? "source[data-dark]" : "source:not([data-dark])");
        const image = new Image();
        image.sizes = source.sizes;
        image.srcset = source.srcset;
        return image.decode().catch(() => {});
      });
    return Promise.race([Promise.all(jobs), new Promise((done) => window.setTimeout(done, 300))]);
  }

  const next = () => (root.dataset.theme === "dark" ? "light" : "dark");

  apply(root.dataset.theme === "dark" ? "dark" : "light");
  button?.addEventListener("pointerenter", () => prepare(next()));

  button?.addEventListener("click", async (event) => {
    const theme = next();
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Private windows can refuse storage: the choice then lasts for this page.
    }
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply(theme);
      return;
    }
    // A click from the keyboard has no position: open from the middle of the button.
    const box = button.getBoundingClientRect();
    const x = event.detail ? event.clientX : box.left + box.width / 2;
    const y = event.detail ? event.clientY : box.top + box.height / 2;
    root.style.setProperty("--x", `${x}px`);
    root.style.setProperty("--y", `${y}px`);
    await prepare(theme);
    document.startViewTransition(() => apply(theme));
  });

  system.addEventListener("change", () => apply(stored() || (system.matches ? "dark" : "light")));
  window.addEventListener("storage", (event) => {
    if (event.key === "theme" && event.newValue) apply(event.newValue);
  });
})();
