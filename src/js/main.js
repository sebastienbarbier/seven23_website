(() => {
  const toggle = document.querySelector(".nav-toggle");
  const layer = document.querySelector(".nav-layer");
  const header = document.querySelector(".site-header");
  let hideTimer = 0;
  let openToken = 0;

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
      const first = layer.querySelector("a");
      first?.focus();
      return;
    }

    layer.classList.remove("is-open");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    hideTimer = window.setTimeout(
      () => {
        layer.hidden = true;
      },
      reduceMotion ? 0 : 240
    );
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
  window.matchMedia("(min-width: 980px)").addEventListener("change", (event) => {
    if (event.matches) setOpen(false);
  });

  function onScroll() {
    header?.classList.toggle("is-stuck", window.scrollY > 12);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();
