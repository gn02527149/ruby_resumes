(() => {
  function revealHeadings() {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    if (!motionPreference.matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;

        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    });

    for (const heading of document.querySelectorAll("[data-scroll-reveal]")) {
      if (heading.getBoundingClientRect().top >= window.innerHeight) {
        observer.observe(heading);
      }
    }
  }

  function trackArtwork() {
    const hero = document.querySelector(".hero-inner");
    if (!hero) return;

    const desktopMotion = window.matchMedia(
      "(min-width: 45.01rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    function updateArtwork() {
      frame = 0;
      const { left, top, width, height } = hero.getBoundingClientRect();
      const x = (pointerX - left) / width - .5;
      const y = (pointerY - top) / height - .5;

      hero.style.setProperty("--art-x", `${x * 36}px`);
      hero.style.setProperty("--art-y", `${y * 22}px`);
      hero.style.setProperty("--glow-x", `${60 + x * 50}%`);
      hero.style.setProperty("--glow-y", `${50 + y * 55}%`);
      hero.classList.add("is-pointer-active");
    }

    function resetArtwork() {
      window.cancelAnimationFrame(frame);
      frame = 0;
      hero.classList.remove("is-pointer-active");
      hero.style.removeProperty("--art-x");
      hero.style.removeProperty("--art-y");
    }

    hero.addEventListener("pointermove", event => {
      if (!desktopMotion.matches || event.pointerType !== "mouse") return;

      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(updateArtwork);
    });
    hero.addEventListener("pointerleave", resetArtwork);
    hero.addEventListener("pointercancel", resetArtwork);
    desktopMotion.addEventListener("change", resetArtwork);
  }

  revealHeadings();
  trackArtwork();
})();
