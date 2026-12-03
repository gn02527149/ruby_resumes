(() => {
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
})();
