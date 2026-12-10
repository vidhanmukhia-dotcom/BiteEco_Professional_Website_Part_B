
document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. MOBILE NAVIGATION
  // ==========================================

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.navlinks');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');

      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation menu' : 'Open navigation menu'
      );
    });
  }

  // ==========================================
  // 2. FOOD SEARCH AND FILTERING
  // ==========================================

  const searchInput = document.getElementById('offer-search');
  const foodType = document.getElementById('food-type');
  const area = document.getElementById('area');

  const filterForm = document.getElementById('offer-filter-form');
  const filterButton = document.getElementById('filter-btn');
  const resetButton = document.getElementById('reset-filter');
  const resetAgain = document.getElementById('reset-filter-again');

  const status = document.getElementById('offer-status');
  const offerList = document.getElementById('offer-list');
  const noResults = document.getElementById('no-results');

  const selectionStatus = document.getElementById('selection-status');

  const offers = Array.from(
    document.querySelectorAll('#offer-list .offer')
  );

  function normalise(value) {
    return String(value || '').trim().toLowerCase();
  }

  function runFilter() {

    if (!status || !offerList) return;

    const keyword = normalise(searchInput?.value);
    const selectedType = normalise(foodType?.value);
    const selectedArea = normalise(area?.value);

    let visibleCount = 0;

    offers.forEach(card => {

      const searchableContent = normalise(
        (card.dataset.search || '') + ' ' + card.textContent
      );

      const cardType = normalise(card.dataset.type);
      const cardArea = normalise(card.dataset.area);

      const matchesKeyword =
        !keyword || searchableContent.includes(keyword);

      const matchesType =
        !selectedType || cardType === selectedType;

      const matchesArea =
        !selectedArea || cardArea === selectedArea;

      const matches =
        matchesKeyword && matchesType && matchesArea;

      card.hidden = !matches;

      if (matches) {
        visibleCount++;
      }

    });

    // Update result count.

    status.textContent =
      `Showing ${visibleCount} illustrative offer${visibleCount === 1 ? '' : 's'}.`;

    // Show an appropriate empty state.

    if (noResults) {
      noResults.hidden = visibleCount !== 0;
    }

    offerList.hidden = visibleCount === 0;

    // Clear previous selection message when filtering.

    if (selectionStatus) {
      selectionStatus.hidden = true;
      selectionStatus.textContent = '';
    }

    // Update button text.

    if (filterButton) {
      filterButton.textContent = 'Search offers';
    }

  }

  // Submit the search form.

  if (filterForm) {
    filterForm.addEventListener('submit', event => {
      event.preventDefault();
      runFilter();
    });
  }

  // Search as the user types.

  if (searchInput) {
    searchInput.addEventListener('input', runFilter);
  }

  // Automatically update category and area filters.

  [foodType, area].forEach(control => {

    if (control) {
      control.addEventListener('change', runFilter);
    }

  });

  // ==========================================
  // 3. CLEAR FILTERS
  // ==========================================

  function clearFilters() {

    if (searchInput) searchInput.value = '';

    if (foodType) foodType.value = '';

    if (area) area.value = '';

    if (selectionStatus) {
      selectionStatus.hidden = true;
      selectionStatus.textContent = '';
    }

    runFilter();

    if (searchInput) {
      searchInput.focus();
    }

  }

  if (resetButton) {
    resetButton.addEventListener('click', clearFilters);
  }

  if (resetAgain) {
    resetAgain.addEventListener('click', clearFilters);
  }

  // ==========================================
  // 4. OFFER SELECTION FEEDBACK
  // ==========================================

  document.querySelectorAll('.reserve').forEach(button => {

    button.addEventListener('click', () => {

      const offerName =
        button.dataset.offer || 'Example food offer';

      if (selectionStatus) {

        selectionStatus.textContent =
          `${offerName} selected as a demonstration. ` +
          'This selection does not create a reservation, payment or order.';

        selectionStatus.hidden = false;

        selectionStatus.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest'
        });

      }

    });

  });

  // ==========================================
  // 5. BUSINESS INTEREST FORM
  // ==========================================

  const businessForm = document.getElementById('business-form');
  const businessStatus = document.getElementById('biz-status');

  if (businessForm && businessStatus) {

    businessForm.addEventListener('submit', event => {

      event.preventDefault();

      businessStatus.textContent =
        'Thank you for your interest in BiteEco. ' +
        'This is a demonstration form and your information has not been sent or stored.';

      businessForm.reset();

    });

  }

  // ==========================================
  // 6. CONTACT FORM
  // ==========================================

  const contactForm = document.getElementById('contact-form');
  const contactStatus = document.getElementById('contact-status');

  if (contactForm && contactStatus) {

    contactForm.addEventListener('submit', event => {

      event.preventDefault();

      contactStatus.textContent =
        'Thank you for your enquiry. This demonstration form is not connected to a messaging service. Your message has not been sent.';

      contactForm.reset();

    });

  }

  // ==========================================
  // 7. ACCOUNT DEMONSTRATION FORM
  // ==========================================

  const accountForm = document.getElementById('account-form');
  const accountStatus = document.getElementById('account-status');

  if (accountForm && accountStatus) {

    accountForm.addEventListener('submit', event => {

      event.preventDefault();

      accountStatus.textContent =
        'Account demonstration only. Authentication and account creation are not connected.';

      accountForm.reset();

    });

  }

  // ==========================================
  // 8. NEWSLETTER DEMONSTRATION
  // ==========================================

  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterStatus = document.getElementById('newsletter-status');

  if (newsletterForm && newsletterStatus) {

    newsletterForm.addEventListener('submit', event => {

      event.preventDefault();

      newsletterStatus.textContent =
        'Thank you for your interest! This demonstration newsletter does not send or store subscriptions.';

      newsletterForm.reset();

    });

  }

  // ==========================================
  // 9. CURRENT YEAR
  // ==========================================

  document.querySelectorAll('[data-current-year]').forEach(element => {

    element.textContent = new Date().getFullYear();

  });

  // ==========================================
  // 10. INITIALISE FOOD LISTINGS
  // ==========================================

  if (offers.length > 0) {
    runFilter();
  }

});


