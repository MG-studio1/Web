const pages = Array.from(document.querySelectorAll(".page"));
const navigationButtons = Array.from(document.querySelectorAll(".nav-button"));
const header = document.querySelector(".site-header");
let lastScrollY = window.scrollY;

navigationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const nextPage = document.getElementById(button.dataset.page);

    if (!nextPage || nextPage.classList.contains("is-active")) {
      return;
    }

    pages.forEach((page) => {
      page.hidden = page !== nextPage;
      page.classList.toggle("is-active", page === nextPage);
    });

    navigationButtons.forEach((navButton) => {
      const selected = navButton === button;
      navButton.classList.toggle("is-selected", selected);

      if (selected) {
        navButton.setAttribute("aria-current", "page");
      } else {
        navButton.removeAttribute("aria-current");
      }
    });
  });

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY <= 0 || currentScrollY < lastScrollY) {
      header.classList.remove("hide");
    } else if (currentScrollY > lastScrollY) {
      header.classList.add("hide");
    }

    lastScrollY = currentScrollY;
  }, { passive: true });
});