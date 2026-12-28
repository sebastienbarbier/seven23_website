(() => {
  const toggle = document.querySelector(".nav-toggle");
  const layer = document.querySelector(".nav-layer");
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
})();

/* Blocks appear softly, once, as they scroll into view. Only blocks below the
   screen are hidden, and only from here, so the page is complete without scripts.
   Articles and legal pages stay still: people are reading there. */
(() => {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (still.matches || !("IntersectionObserver" in window) || !Element.prototype.animate) return;

  const TEXT =
    ".band-intro .container, .split-copy, .aside-copy, .sealed, .founder > *, .ruled, .resource-card, .steps > *, .stack-text > *";
  const SHOT = ".shot";
  const EASE = "cubic-bezier(0.22, 0.7, 0.24, 1)";

  function appear(el) {
    const shot = el.matches(SHOT);
    const second = shot && el.matches(".phone-pair > :last-child");
    el.classList.remove("is-waiting");
    el.animate(
      [
        { opacity: 0, transform: `translateY(${shot ? 28 : 14}px)` },
        { opacity: 1, transform: "none" },
      ],
      { duration: shot ? 900 : 650, delay: second ? 160 : shot ? 80 : 0, easing: EASE, fill: "backwards" }
    );
    // The encrypted text arrives line by line.
    const code = el.matches(".sealed") && el.querySelector("code");
    if (code) {
      const lines = Math.max(1, Math.round(code.offsetHeight / parseFloat(getComputedStyle(code).lineHeight)));
      code.animate([{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], {
        duration: lines * 130,
        delay: 450,
        easing: `steps(${lines}, end)`,
        fill: "backwards",
      });
    }
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
        const passed = boundingClientRect.bottom < 0;
        if (!isIntersecting && !passed) return;
        observer.unobserve(target);
        // Already scrolled past, after a jump to a link: no animation to catch up.
        if (passed) target.classList.remove("is-waiting");
        else appear(target);
      });
    },
    { rootMargin: "0px 0px -8% 0px" }
  );

  const showAll = () => {
    observer.disconnect();
    document.querySelectorAll(".is-waiting").forEach((el) => el.classList.remove("is-waiting"));
  };

  document.querySelectorAll(`${TEXT}, ${SHOT}`).forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    if (el.parentElement.closest(".is-waiting")) return;
    el.classList.add("is-waiting");
    observer.observe(el);
  });
  window.addEventListener("beforeprint", showAll);
  still.addEventListener("change", showAll);
})();

/* The alt text is hidden while an image loads. Show it if the image cannot load. */
(() => {
  const broken = (img) => img.classList.add("is-broken");
  document.addEventListener("error", (event) => event.target.matches?.("img") && broken(event.target), true);
  document.querySelectorAll("img").forEach((img) => {
    if (img.complete && img.currentSrc && !img.naturalWidth) broken(img);
  });
})();
