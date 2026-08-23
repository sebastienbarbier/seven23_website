(() => {
  const toggle = document.querySelector(".nav-toggle");
  const drawer = document.querySelector(".nav-drawer");
  const backdrop = document.querySelector(".nav-backdrop");
  const closeBtn = document.querySelector(".nav-close");

  function setOpen(open) {
    if (!drawer || !toggle || !backdrop) return;
    drawer.hidden = !open;
    backdrop.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("nav-open", open);
  }

  toggle?.addEventListener("click", () => setOpen(true));
  closeBtn?.addEventListener("click", () => setOpen(false));
  backdrop?.addEventListener("click", () => setOpen(false));

  const devices = document.getElementById("devices");
  if (devices && "IntersectionObserver" in window) {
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
})();
