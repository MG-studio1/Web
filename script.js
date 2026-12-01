const pages = Array.from(document.querySelectorAll(".page"));
const navigationButtons = Array.from(document.querySelectorAll(".nav-button"));
const header = document.querySelector(".site-header");
const shareButton = document.querySelector(".share-action");
const shareFeedback = document.querySelector(".share-feedback");
const shareSheet = document.querySelector(".share-sheet");
const nativeShareOption = shareSheet.querySelector('[data-share="native"]');
const copyShareOption = shareSheet.querySelector('[data-share="copy"]');
const closeShareSheetButton = shareSheet.querySelector(".share-sheet-close");
let lastScrollY = window.scrollY;
let shareFeedbackTimeout;

function showShareFeedback(message) {
  shareFeedback.textContent = message;
  shareFeedback.hidden = false;
  window.clearTimeout(shareFeedbackTimeout);
  shareFeedbackTimeout = window.setTimeout(() => {
    shareFeedback.hidden = true;
  }, 3000);
}

async function copyPageLink() {
  if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
    window.prompt("Copy this link to share:", window.location.href);
    return;
  }

  try {
    await navigator.clipboard.writeText(window.location.href);
    showShareFeedback("Link copied to clipboard.");
  } catch (error) {
    console.error("Could not copy the page link.", error);
    showShareFeedback("Could not copy the link. Copy it from your address bar.");
  }
}

async function sharePage() {
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({
        title: document.title,
        text: "Check out mgstudios.",
        url: window.location.href
      });
      return;
    } catch (error) {
      if (error && error.name === "AbortError") {
        return;
      }

      console.error("Native sharing failed; falling back to link copy.", error);
    }
  }

  await copyPageLink();
}

shareButton.addEventListener("click", () => {
  if (typeof shareSheet.showModal === "function") {
    shareSheet.showModal();
  } else {
    sharePage();
  }
});

nativeShareOption.addEventListener("click", async () => {
  shareSheet.close();
  await sharePage();
});

copyShareOption.addEventListener("click", async () => {
  shareSheet.close();
  await copyPageLink();
});

closeShareSheetButton.addEventListener("click", () => {
  shareSheet.close();
});

shareSheet.addEventListener("click", (event) => {
  if (event.target === shareSheet) {
    shareSheet.close();
  }
});

shareSheet.addEventListener("close", () => {
  shareButton.focus();
});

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