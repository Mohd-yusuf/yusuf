document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  const backToTop = document.getElementById("backToTop");
  if (year) year.textContent = new Date().getFullYear();

  const updateBackToTop = () => {
    if (backToTop) backToTop.classList.toggle("show", window.scrollY > 420);
  };
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Collapse the Bootstrap mobile menu after choosing a section.
  document.querySelectorAll(".navbar .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      const menu = document.getElementById("mainNav");
      if (menu && menu.classList.contains("show") && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });
});
