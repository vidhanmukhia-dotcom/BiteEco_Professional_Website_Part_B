
/* =========================================================
   BITEECO — SHARED INTERACTION SCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  /* Mobile navigation */
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".navlinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
      });
    });
  }

  /* Accessible status feedback */
  function showStatus(element, message, type = "success") {
    if (!element) return;

    element.textContent = message;
    element.classList.remove("error", "info");

    if (type === "error") element.classList.add("error");
    if (type === "info") element.classList.add("info");

    element.setAttribute("role", "status");
    element.setAttribute("aria-live", "polite");
  }

  /* Food offer filtering and sorting */
  const searchInput = document.getElementById("offer-search");
  const typeSelect = document.getElementById("food-type");
  const areaSelect = document.getElementById("area");
  const sortSelect = document.getElementById("offer-sort");
  const filterButton = document.getElementById("filter-btn");
  const resetButton = document.getElementById("reset-filter");
  const offerStatus = document.getElementById("offer-status");
  const offerList = document.getElementById("offer-list");
  const noResults = document.getElementById("no-results");

  function filterOffers() {
    if (!offerList) return;

    const searchTerm = (searchInput?.value || "").trim().toLowerCase();
    const selectedType = typeSelect?.value || "";
    const selectedArea = areaSelect?.value || "";
    const cards = [...offerList.querySelectorAll(".offer")];

    let visibleCount = 0;

    cards.forEach(card => {
      const searchableText = (
        card.dataset.search || card.textContent
      ).toLowerCase();

      const matchesSearch =
        !searchTerm || searchableText.includes(searchTerm);

      const matchesType =
        !selectedType || card.dataset.type === selectedType;

      const matchesArea =
        !selectedArea || card.dataset.area === selectedArea;

      const visible = matchesSearch && matchesType && matchesArea;

      card.hidden = !visible;

      if (visible) visibleCount++;
    });

    /* Sort only the visible offer cards */
    const sortMode = sortSelect?.value || "default";

    const sortedCards = [...cards].sort((a, b) => {
      if (sortMode === "price-low") {
        return Number(a.dataset.price || 0) -
               Number(b.dataset.price || 0);
      }

      if (sortMode === "price-high") {
        return Number(b.dataset.price || 0) -
               Number(a.dataset.price || 0);
      }

      return Number(a.dataset.order || 0) -
             Number(b.dataset.order || 0);
    });

    sortedCards.forEach(card => offerList.appendChild(card));

    if (offerStatus) {
      showStatus(
        offerStatus,
        `${visibleCount} illustrative offer${visibleCount === 1 ? "" : "s"} found.`
      );
    }

    if (noResults) {
      noResults.hidden = visibleCount !== 0;
    }
  }

  [searchInput, typeSelect, areaSelect, sortSelect].forEach(control => {
    if (!control) return;

    control.addEventListener("input", filterOffers);
    control.addEventListener("change", filterOffers);
  });

  if (filterButton) {
    filterButton.addEventListener("click", filterOffers);
  }

  if (resetButton) {
    resetButton.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      if (typeSelect) typeSelect.value = "";
      if (areaSelect) areaSelect.value = "";
      if (sortSelect) sortSelect.value = "default";

      filterOffers();

      showStatus(
        offerStatus,
        "Filters have been cleared. All illustrative offers are displayed."
      );
    });
  }

  /* Demonstration offer selection */
  document.querySelectorAll(".reserve").forEach(button => {
    button.addEventListener("click", () => {
      const offerName = button.dataset.offer || "This offer";

      showStatus(
        offerStatus || document.getElementById("selection-status"),
        `${offerName} selected. This is a prototype demonstration only; no reservation, collection slot or payment has been created.`,
        "info"
      );

      button.textContent = "Selected for demonstration";
      button.disabled = true;
      button.setAttribute("aria-pressed", "true");
    });
  });

  /* Reusable client-side form validation */
  function attachDemoForm(formId, statusId, message) {
    const form = document.getElementById(formId);
    const status = document.getElementById(statusId);

    if (!form || !status) return;

    form.addEventListener("submit", event => {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();

        showStatus(
          status,
          "Please complete the required fields correctly before continuing.",
          "error"
        );

        return;
      }

      showStatus(status, message, "info");
      form.reset();
    });
  }

  attachDemoForm(
    "business-form",
    "biz-status",
    "Thank you for completing the demonstration form. This prototype is not connected to a business registration service, so your details have not been sent."
  );

  attachDemoForm(
    "contact-form",
    "contact-status",
    "Thank you for testing the contact form. This is a demonstration only; your message has not been transmitted."
  );

  attachDemoForm(
    "account-form",
    "account-status",
    "This is a demonstration interface. Authentication is not connected, and no account has been created or accessed."
  );

  /* Article reading progress, where the progress bar exists */
  const progressBar = document.getElementById("reading-progress");

  if (progressBar) {
    const updateProgress = () => {
      const article = document.querySelector(".article");
      if (!article) return;

      const articleTop = article.offsetTop;
      const articleHeight = article.offsetHeight;
      const available = Math.max(
        1,
        articleHeight - window.innerHeight
      );

      const progress = Math.min(
        100,
        Math.max(0, ((window.scrollY - articleTop) / available) * 100)
      );

      progressBar.style.width = `${progress}%`;
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  /* Current year in the footer */
  document.querySelectorAll("[data-current-year]").forEach(element => {
    element.textContent = new Date().getFullYear();
  });

  /* Mark the current page in navigation */
  const currentPage = location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".navlinks a").forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });

});

