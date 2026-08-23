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
      return;
    }

    layer.classList.remove("is-open");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    hideTimer = window.setTimeout(
      () => {
        layer.hidden = true;
      },
      reduceMotion ? 0 : 280
    );
  }

  toggle?.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });
  layer?.querySelectorAll("[data-nav-close]").forEach((el) => {
    el.addEventListener("click", () => setOpen(false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
  window.matchMedia("(min-width: 900px)").addEventListener("change", (event) => {
    if (event.matches) setOpen(false);
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const devices = document.getElementById("devices");
  if (devices) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      devices.classList.remove("hidden");
      devices.classList.add("show");
    } else {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("hidden");
            entry.target.classList.add("show");
            observer.disconnect();
          }
        });
      });
      observer.observe(devices);
    }
  }

  const reveals = document.querySelectorAll(".js-reveal");
  if (reveals.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-inview"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-inview");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      reveals.forEach((el) => revealObserver.observe(el));
    }
  }
})();
