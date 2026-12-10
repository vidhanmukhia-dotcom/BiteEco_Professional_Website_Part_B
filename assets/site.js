
document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       1. MOBILE NAVIGATION
    ===================================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".navlinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        // Close mobile navigation after selecting a link
        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            });

        });

    }


    /* =====================================================
       2. ACTIVE NAVIGATION LINK
    ===================================================== */

    const currentPage = window.location.pathname.split("/").pop()
        || "index.html";

    document.querySelectorAll(".navlinks a").forEach(link => {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {

            link.classList.add("active");

            link.setAttribute("aria-current", "page");

        }

    });


    /* =====================================================
       3. REUSABLE STATUS MESSAGE FUNCTION
    ===================================================== */

    function showMessage(element, message, type = "info") {

        if (!element) return;

        element.textContent = message;

        element.classList.remove(
            "success",
            "error",
            "info"
        );

        element.classList.add(type);

        element.setAttribute("role", "status");

        element.setAttribute("aria-live", "polite");

    }


    /* =====================================================
       4. FOOD SEARCH AND FILTERING
    ===================================================== */

    const searchInput = document.getElementById("offer-search");
    const foodType = document.getElementById("food-type");
    const areaSelect = document.getElementById("area");
    const filterButton = document.getElementById("filter-btn");
    const resetButton = document.getElementById("reset-filter");
    const resetAgain = document.getElementById("reset-filter-again");
    const sortSelect = document.getElementById("sort-offers");

    const offerStatus = document.getElementById("offer-status");
    const offerList = document.getElementById("offer-list");
    const noResults = document.getElementById("no-results");

    const offerCards = offerList
        ? Array.from(offerList.querySelectorAll(".offer"))
        : [];


    function runFilter() {

        if (!offerList) return;

        const searchTerm = searchInput
            ? searchInput.value.trim().toLowerCase()
            : "";

        const selectedType = foodType
            ? foodType.value
            : "";

        const selectedArea = areaSelect
            ? areaSelect.value
            : "";

        let visibleCount = 0;

        offerCards.forEach(card => {

            const searchableText = (
                card.dataset.search
                || card.textContent
                || ""
            ).toLowerCase();

            const cardType = card.dataset.type || "";
            const cardArea = card.dataset.area || "";

            const matchesSearch =
                !searchTerm ||
                searchableText.includes(searchTerm);

            const matchesType =
                !selectedType ||
                cardType === selectedType;

            const matchesArea =
                !selectedArea ||
                cardArea === selectedArea;

            const shouldDisplay =
                matchesSearch &&
                matchesType &&
                matchesArea;

            card.hidden = !shouldDisplay;

            if (shouldDisplay) {
                visibleCount++;
            }

        });


        // Display the number of matching offers
        if (offerStatus) {

            showMessage(
                offerStatus,
                `Showing ${visibleCount} illustrative food offer${visibleCount === 1 ? "" : "s"}.`,
                "info"
            );

        }


        // Display a helpful message when no offers match
        if (noResults) {

            noResults.hidden = visibleCount !== 0;

        }

    }


    /* =====================================================
       5. FILTER BUTTON
    ===================================================== */

    if (filterButton) {

        filterButton.addEventListener("click", runFilter);

    }


    /* =====================================================
       6. LIVE SEARCH
    ===================================================== */

    if (searchInput) {

        searchInput.addEventListener("input", runFilter);

    }


    /* =====================================================
       7. FILTER DROPDOWNS
    ===================================================== */

    [foodType, areaSelect].forEach(select => {

        if (select) {

            select.addEventListener("change", runFilter);

        }

    });


    /* =====================================================
       8. RESET ALL FILTERS
    ===================================================== */

    function resetFilters() {

        if (searchInput) {
            searchInput.value = "";
        }

        if (foodType) {
            foodType.value = "";
        }

        if (areaSelect) {
            areaSelect.value = "";
        }

        if (sortSelect) {
            sortSelect.value = "";
        }

        offerCards.forEach(card => {

            card.hidden = false;

        });

        if (noResults) {

            noResults.hidden = true;

        }

        if (offerStatus) {

            showMessage(
                offerStatus,
                `All ${offerCards.length} illustrative food offers are displayed.`,
                "success"
            );

        }

        sortOffers();

    }


    if (resetButton) {

        resetButton.addEventListener("click", resetFilters);

    }


    /* =====================================================
       9. SECOND RESET BUTTON
       Used inside the no-results message
    ===================================================== */

    if (resetAgain && resetButton) {

        resetAgain.addEventListener("click", () => {

            resetButton.click();

        });

    }


    /* =====================================================
       10. SORT FOOD OFFERS
    ===================================================== */

    function sortOffers() {

        if (!offerList || !sortSelect) return;

        const sortValue = sortSelect.value;

        const sortedCards = [...offerCards];

        if (sortValue === "price-low") {

            sortedCards.sort((a, b) => {

                return Number(a.dataset.price || 0) -
                    Number(b.dataset.price || 0);

            });

        }

        else if (sortValue === "price-high") {

            sortedCards.sort((a, b) => {

                return Number(b.dataset.price || 0) -
                    Number(a.dataset.price || 0);

            });

        }

        else if (sortValue === "name") {

            sortedCards.sort((a, b) => {

                const nameA = (
                    a.dataset.name || a.textContent
                ).toLowerCase();

                const nameB = (
                    b.dataset.name || b.textContent
                ).toLowerCase();

                return nameA.localeCompare(nameB);

            });

        }

        sortedCards.forEach(card => {

            offerList.appendChild(card);

        });

    }


    if (sortSelect) {

        sortSelect.addEventListener("change", sortOffers);

    }


    /* =====================================================
       11. DEMONSTRATION RESERVATION BUTTONS
    ===================================================== */

    document.querySelectorAll(".reserve").forEach(button => {

        button.addEventListener("click", () => {

            const offerName =
                button.dataset.offer || "This food offer";

            if (offerStatus) {

                showMessage(
                    offerStatus,
                    `${offerName} selected. This is a demonstration only: no reservation or payment has been created.`,
                    "info"
                );

            }

        });

    });


    /* =====================================================
       12. BUSINESS INTEREST FORM
    ===================================================== */

    const businessForm = document.getElementById("business-form");
    const businessStatus = document.getElementById("biz-status");

    if (businessForm) {

        businessForm.addEventListener("submit", event => {

            event.preventDefault();

            if (!businessForm.checkValidity()) {

                businessForm.reportValidity();

                return;

            }

            showMessage(
                businessStatus,
                "Thank you for your interest. This demonstration form is not connected to a submission service, so your details have not been sent.",
                "success"
            );

            businessForm.reset();

        });

    }


    /* =====================================================
       13. CONTACT FORM
    ===================================================== */

    const contactForm = document.getElementById("contact-form");
    const contactStatus = document.getElementById("contact-status");

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            if (!contactForm.checkValidity()) {

                contactForm.reportValidity();

                return;

            }

            showMessage(
                contactStatus,
                "Thank you for preparing a message. This demonstration form is not connected to an email service, so your message has not been sent.",
                "success"
            );

            contactForm.reset();

        });

    }


    /* =====================================================
       14. DEMONSTRATION ACCOUNT FORM
    ===================================================== */

    const accountForm = document.getElementById("account-form");
    const accountStatus = document.getElementById("account-status");

    if (accountForm) {

        accountForm.addEventListener("submit", event => {

            event.preventDefault();

            if (!accountForm.checkValidity()) {

                accountForm.reportValidity();

                return;

            }

            showMessage(
                accountStatus,
                "This is a demonstration account interface. Authentication is not connected and no account has been created.",
                "info"
            );

            accountForm.reset();

        });

    }


    /* =====================================================
       15. FAQ ACCORDION
       Works with elements using .faq-question
    ===================================================== */

    document.querySelectorAll(".faq-question").forEach(question => {

        question.addEventListener("click", () => {

            const answer = question.nextElementSibling;

            if (!answer) return;

            const isExpanded =
                question.getAttribute("aria-expanded") === "true";

            question.setAttribute(
                "aria-expanded",
                String(!isExpanded)
            );

            answer.hidden = isExpanded;

        });

    });


    /* =====================================================
       16. BLOG READING PROGRESS
    ===================================================== */

    const readingProgress =
        document.getElementById("reading-progress");

    if (readingProgress) {

        function updateReadingProgress() {

            const scrollableHeight =
                document.documentElement.scrollHeight -
                window.innerHeight;

            const progress = scrollableHeight > 0
                ? (window.scrollY / scrollableHeight) * 100
                : 0;

            readingProgress.style.width =
                `${Math.min(100, Math.max(0, progress))}%`;

        }

        window.addEventListener(
            "scroll",
            updateReadingProgress,
            { passive: true }
        );

        updateReadingProgress();

    }


    /* =====================================================
       17. CURRENT YEAR IN FOOTER
    ===================================================== */

    const currentYear = document.getElementById("current-year");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


    /* =====================================================
       18. NEWSLETTER DEMONSTRATION FORM
    ===================================================== */

    const newsletterForm =
        document.getElementById("newsletter-form");

    const newsletterStatus =
        document.getElementById("newsletter-status");

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", event => {

            event.preventDefault();

            if (!newsletterForm.checkValidity()) {

                newsletterForm.reportValidity();

                return;

            }

            showMessage(
                newsletterStatus,
                "Thank you for your interest. Newsletter subscriptions are not connected in this demonstration.",
                "info"
            );

            newsletterForm.reset();

        });

    }


    /* =====================================================
       19. BACK TO TOP BUTTON
    ===================================================== */

    const backToTop = document.getElementById("back-to-top");

    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* =====================================================
       20. INITIALISE FOOD OFFER DISPLAY
    ===================================================== */

    if (offerList) {

        runFilter();

    }

});


