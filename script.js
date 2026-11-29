const pages = Array.from(document.querySelectorAll(".page"));
const navigationButtons = Array.from(document.querySelectorAll(".nav-button"));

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
});