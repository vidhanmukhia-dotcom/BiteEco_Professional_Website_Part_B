
/* =========================================================
   BITE ECO - SITE JAVASCRIPT
   Part C: Analytics, UX and Marketing Technology
   GA4 Measurement ID: G-ZBELQB819M
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* =======================================================
     1. GOOGLE ANALYTICS 4 EVENT TRACKING
     ======================================================= */

  const GA_ID = 'G-ZBELQB819M';

  /**
   * Sends an event to GA4 if the Google tag is available.
   * The event is not sent if GA4 has not loaded.
   */
  function trackEvent(eventName, parameters = {}) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, {
        ...parameters,
        page_title: document.title,
        page_location: window.location.href
      });
    }
  }

  // Expose a small analytics helper for future page components.
  window.biteEcoAnalytics = {
    track: trackEvent
  };

  /* =======================================================
     2. MOBILE NAVIGATION
     ======================================================= */

  const menuToggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector(
    '.navlinks, .nav-links'
  );

  function closeNavigation() {
    if (!menuToggle || !navigation) return;

    navigation.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  }

  if (menuToggle && navigation) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('open');

      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation menu' : 'Open navigation menu'
      );

      trackEvent('navigation_menu_toggle', {
        menu_state: isOpen ? 'opened' : 'closed'
      });
    });

    navigation.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        closeNavigation();

        trackEvent('navigation_link_click', {
          link_text: link.textContent.trim(),
          link_url: link.href
        });
      });
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' &&
          navigation.classList.contains('open')) {
        closeNavigation();
        menuToggle.focus();
      }
    });

    document.addEventListener('click', event => {
      if (
        navigation.classList.contains('open') &&
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeNavigation();
      }
    });
  }

  /* =======================================================
     3. CURRENT YEAR
     ======================================================= */

  const currentYear = new Date().getFullYear();

  document.querySelectorAll(
    '[data-current-year], #current-year'
  ).forEach(element => {
    element.textContent = currentYear;
  });

  /* =======================================================
     4. FOOD SEARCH AND FILTERING
     ======================================================= */

  const offerList = document.querySelector('#offer-list');
  const searchInput = document.querySelector('#offer-search');
  const foodType = document.querySelector('#food-type');
  const areaSelect = document.querySelector('#area');

  const filterForm = document.querySelector('#offer-filter-form');
  const filterButton = document.querySelector('#filter-btn');
  const resetButton = document.querySelector('#reset-filter');
  const resetAgainButton = document.querySelector('#reset-filter-again');

  const offerStatus = document.querySelector('#offer-status');
  const noResults = document.querySelector('#no-results');

  const offerCards = offerList
    ? Array.from(offerList.querySelectorAll('.offer'))
    : [];

  function normalise(value) {
    return String(value || '').trim().toLowerCase();
  }

  function updateOfferResults() {
    if (!offerList) return;

    const searchTerm = normalise(searchInput?.value);
    const selectedType = normalise(foodType?.value);
    const selectedArea = normalise(areaSelect?.value);

    let visibleCount = 0;

    offerCards.forEach(card => {
      const searchableText = normalise(
        (card.dataset.search || '') + ' ' + card.textContent
      );

      const category = normalise(card.dataset.category);
      const area = normalise(card.dataset.area);

      const matchesSearch =
        !searchTerm || searchableText.includes(searchTerm);

      const matchesType =
        !selectedType ||
        selectedType === 'all' ||
        category === selectedType;

      const matchesArea =
        !selectedArea ||
        selectedArea === 'all' ||
        area === selectedArea;

      const isVisible =
        matchesSearch && matchesType && matchesArea;

      card.hidden = !isVisible;

      if (isVisible) visibleCount++;
    });

    if (noResults) {
      noResults.hidden = visibleCount !== 0;
    }

    if (offerStatus) {
      offerStatus.textContent =
        visibleCount === 1
          ? '1 illustrative food offer found.'
          : `${visibleCount} illustrative food offers found.`;

      offerStatus.setAttribute('role', 'status');
      offerStatus.setAttribute('aria-live', 'polite');
    }

    return visibleCount;
  }

  if (filterForm) {
    filterForm.addEventListener('submit', event => {
      event.preventDefault();

      const count = updateOfferResults();

      trackEvent('food_offer_search', {
        search_term: searchInput?.value || '',
        food_type: foodType?.value || 'all',
        food_area: areaSelect?.value || 'all',
        results_count: count
      });
    });
  }

  if (filterButton && !filterForm) {
    filterButton.addEventListener('click', () => {
      const count = updateOfferResults();

      trackEvent('food_offer_search', {
        search_term: searchInput?.value || '',
        food_type: foodType?.value || 'all',
        food_area: areaSelect?.value || 'all',
        results_count: count
      });
    });
  }

  // Live filtering while typing or changing dropdowns.
  [searchInput, foodType, areaSelect].forEach(element => {
    if (!element) return;

    element.addEventListener('input', updateOfferResults);
    element.addEventListener('change', updateOfferResults);
  });

  function resetFilters() {
    if (searchInput) searchInput.value = '';
    if (foodType) foodType.value = 'all';
    if (areaSelect) areaSelect.value = 'all';

    updateOfferResults();

    if (searchInput) searchInput.focus();

    trackEvent('food_filters_reset');
  }

  [resetButton, resetAgainButton].forEach(button => {
    if (button) {
      button.addEventListener('click', resetFilters);
    }
  });

  if (offerList) {
    updateOfferResults();
  }

  /* =======================================================
     5. FOOD OFFER SELECTION
     ======================================================= */

  document.querySelectorAll('.reserve').forEach(button => {
    button.addEventListener('click', () => {
      const offer = button.closest('.offer');

      const offerName =
        offer?.querySelector('h3')?.textContent.trim() ||
        'Selected food offer';

      const message =
        'This is an academic demonstration. No reservation, ' +
        'payment or food collection has been made.';

      const feedback =
        offer?.querySelector('.selection-feedback') ||
        document.querySelector('#selection-status') ||
        offerStatus;

      if (feedback) {
        feedback.textContent = `${offerName}: ${message}`;
        feedback.setAttribute('role', 'status');
        feedback.setAttribute('aria-live', 'polite');
      }

      trackEvent('illustrative_offer_selected', {
        offer_name: offerName
      });
    });
  });

  /* =======================================================
     6. BUSINESS ENQUIRY FORM
     ======================================================= */

  const businessForm = document.querySelector('#business-form');
  const businessStatus = document.querySelector('#biz-status');

  if (businessForm) {
    businessForm.addEventListener('submit', event => {
      event.preventDefault();

      if (!businessForm.reportValidity()) return;

      if (businessStatus) {
        businessStatus.textContent =
          'Thank you for your interest in BiteEco. ' +
          'This academic prototype does not transmit or store ' +
          'your information. No enquiry has been sent.';
        businessStatus.setAttribute('role', 'status');
        businessStatus.setAttribute('aria-live', 'polite');
      }

      trackEvent('business_demo_form_completed', {
        form_name: 'business_enquiry'
      });

      businessForm.reset();
    });
  }

  /* =======================================================
     7. CONTACT FORM
     ======================================================= */

  const contactForm = document.querySelector('#contact-form');
  const contactStatus = document.querySelector('#contact-status');

  if (contactForm) {
    contactForm.addEventListener('submit', event => {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      if (contactStatus) {
        contactStatus.textContent =
          'Thank you for completing the contact form. ' +
          'This is a demonstration only; your message ' +
          'has not been transmitted or stored.';
        contactStatus.setAttribute('role', 'status');
        contactStatus.setAttribute('aria-live', 'polite');
      }

      trackEvent('contact_demo_form_completed', {
        form_name: 'contact'
      });

      contactForm.reset();
    });
  }

  /* =======================================================
     8. ACCOUNT DEMONSTRATION FORM
     ======================================================= */

  const accountForm = document.querySelector('#account-form');
  const accountStatus = document.querySelector('#account-status');

  if (accountForm) {
    accountForm.addEventListener('submit', event => {
      event.preventDefault();

      if (!accountForm.reportValidity()) return;

      if (accountStatus) {
        accountStatus.textContent =
          'This is a demonstration interface only. ' +
          'No account has been created and no authentication ' +
          'has taken place. Do not enter a real password.';
        accountStatus.setAttribute('role', 'status');
        accountStatus.setAttribute('aria-live', 'polite');
      }

      trackEvent('account_demo_form_completed', {
        form_name: 'account_demo'
      });

      accountForm.reset();
    });
  }

  /* =======================================================
     9. NEWSLETTER DEMONSTRATION FORM
     ======================================================= */

  const newsletterForm =
    document.querySelector('#newsletter-form');

  const newsletterStatus =
    document.querySelector('#newsletter-status');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', event => {
      event.preventDefault();

      if (!newsletterForm.reportValidity()) return;

      if (newsletterStatus) {
        newsletterStatus.textContent =
          'Thank you for your interest in BiteEco. ' +
          'This prototype does not store email addresses ' +
          'or send newsletters. You have not been subscribed.';
        newsletterStatus.setAttribute('role', 'status');
        newsletterStatus.setAttribute('aria-live', 'polite');
      }

      trackEvent('newsletter_demo_form_completed', {
        form_name: 'newsletter_demo'
      });

      newsletterForm.reset();
    });
  }

  /* =======================================================
     10. FAQ ACCORDION
     ======================================================= */

  document.querySelectorAll('.faq-question').forEach(button => {
    const answerId = button.getAttribute('aria-controls');

    const answer = answerId
      ? document.getElementById(answerId)
      : button.nextElementSibling;

    if (!answer) return;

    button.setAttribute(
      'aria-expanded',
      String(!answer.hidden)
    );

    button.addEventListener('click', () => {
      const currentlyOpen =
        button.getAttribute('aria-expanded') === 'true';

      // Close other FAQ answers in the same FAQ list.
      const parent = button.closest('.faq-list') || document;

      parent.querySelectorAll('.faq-question').forEach(otherButton => {
        if (otherButton === button) return;

        const otherId = otherButton.getAttribute('aria-controls');
        const otherAnswer = otherId
          ? document.getElementById(otherId)
          : otherButton.nextElementSibling;

        otherButton.setAttribute('aria-expanded', 'false');

        if (otherAnswer) otherAnswer.hidden = true;
      });

      button.setAttribute(
        'aria-expanded',
        String(!currentlyOpen)
      );

      answer.hidden = currentlyOpen;

      trackEvent('faq_interaction', {
        faq_question: button.textContent.trim(),
        faq_action: currentlyOpen ? 'closed' : 'opened'
      });
    });
  });

  /* =======================================================
     11. INTERNAL AND EXTERNAL LINK INTERACTIONS
     ======================================================= */

  document.querySelectorAll('a[href]').forEach(link => {
    link.addEventListener('click', () => {
      const url = new URL(link.href, window.location.href);

      // Track outbound links only.
      if (url.origin !== window.location.origin) {
        trackEvent('outbound_link_click', {
          link_url: link.href,
          link_text: link.textContent.trim()
        });
      }
    });
  });

  /* =======================================================
     12. BITE ECO CUSTOMER ASSISTANT
     Scripted academic prototype - not a live AI service.
     ======================================================= */

  const chatLauncher = document.querySelector('#chat-launcher');
  const chatPanel = document.querySelector('#chat-panel');
  const chatClose = document.querySelector('#chat-close');
  const chatForm = document.querySelector('#chat-form');
  const chatInput = document.querySelector('#chat-input');
  const chatMessages = document.querySelector('#chat-messages');

  function addChatMessage(message, sender = 'assistant') {
    if (!chatMessages) return;

    const messageElement = document.createElement('div');

    messageElement.className =
      sender === 'user'
        ? 'chat-message user'
        : 'chat-message';

    messageElement.textContent = message;

    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function getAssistantResponse(question) {
    const query = normalise(question);

    if (
      query.includes('price') ||
      query.includes('cheap') ||
      query.includes('discount') ||
      query.includes('cost')
    ) {
      return 'BiteEco is designed to help customers discover ' +
        'affordable surplus food offers. Visit Find Food to ' +
        'explore the illustrative listings and prices.';
    }

    if (
      query.includes('how') ||
      query.includes('work') ||
      query.includes('buy')
    ) {
      return 'The proposed BiteEco journey is to discover an ' +
        'offer, review its details, and follow the business’s ' +
        'collection instructions. Online ordering and payments ' +
        'are not available in this academic prototype.';
    }

    if (
      query.includes('collect') ||
      query.includes('collection') ||
      query.includes('pickup') ||
      query.includes('pick up')
    ) {
      return 'Collection details in the current listings are ' +
        'illustrative only. No real food collection can be ' +
        'booked through this prototype.';
    }

    if (
      query.includes('business') ||
      query.includes('restaurant') ||
      query.includes('partner')
    ) {
      return 'Food businesses interested in the proposed ' +
        'marketplace can explore the Businesses page. ' +
        'The enquiry form is a demonstration and does not ' +
        'send or store information.';
    }

    if (
      query.includes('waste') ||
      query.includes('sustain') ||
      query.includes('environment')
    ) {
      return 'BiteEco aims to support food-waste reduction by ' +
        'helping businesses make suitable surplus food visible ' +
        'to consumers. Actual environmental savings have not ' +
        'been measured by this prototype.';
    }

    if (
      query.includes('safe') ||
      query.includes('allergen') ||
      query.includes('ingredient')
    ) {
      return 'Please check ingredients, allergens, storage and ' +
        'food-safety information directly with the food business. ' +
        'This prototype does not verify live product information.';
    }

    if (
      query.includes('contact') ||
      query.includes('help') ||
      query.includes('support')
    ) {
      return 'Visit the Support or Contact page for project ' +
        'information. These forms are demonstration-only and ' +
        'do not transmit messages.';
    }

    return 'I can help with BiteEco’s proposed marketplace, ' +
      'food offers, collection process, sustainability and ' +
      'business participation. What would you like to know?';
  }

  if (chatLauncher && chatPanel) {
    chatLauncher.addEventListener('click', () => {
      const willOpen = chatPanel.hidden;

      chatPanel.hidden = !willOpen;
      chatLauncher.setAttribute('aria-expanded', String(willOpen));

      if (willOpen && chatInput) {
        chatInput.focus();
      }

      trackEvent('assistant_opened', {
        assistant_type: 'scripted_prototype'
      });
    });
  }

  if (chatClose && chatPanel) {
    chatClose.addEventListener('click', () => {
      chatPanel.hidden = true;

      if (chatLauncher) {
        chatLauncher.setAttribute('aria-expanded', 'false');
        chatLauncher.focus();
      }

      trackEvent('assistant_closed');
    });
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener('submit', event => {
      event.preventDefault();

      const question = chatInput.value.trim();

      if (!question) {
        chatInput.focus();
        return;
      }

      addChatMessage(question, 'user');

      trackEvent('assistant_message_sent', {
        assistant_type: 'scripted_prototype',
        message_category: 'customer_enquiry'
      });

      const response = getAssistantResponse(question);

      addChatMessage(response, 'assistant');

      trackEvent('assistant_response_displayed', {
        assistant_type: 'scripted_prototype'
      });

      chatInput.value = '';
      chatInput.focus();
    });
  }

  /* =======================================================
     13. UTM CAMPAIGN ATTRIBUTION
     ======================================================= */

  const campaignParameters = new URLSearchParams(
    window.location.search
  );

  const utmSource = campaignParameters.get('utm_source');
  const utmMedium = campaignParameters.get('utm_medium');
  const utmCampaign = campaignParameters.get('utm_campaign');

  if (utmSource || utmMedium || utmCampaign) {
    trackEvent('biteeco_campaign_landing', {
      campaign_source: utmSource || '(not set)',
      campaign_medium: utmMedium || '(not set)',
      campaign_name: utmCampaign || '(not set)'
    });
  }

  /* =======================================================
     14. PAGE INITIALISATION
     ======================================================= */

  // Make feedback containers accessible to assistive technology.
  document.querySelectorAll(
    '.form-status, .status, .selection-feedback'
  ).forEach(element => {
    element.setAttribute('aria-live', 'polite');
  });

  // Ensure hidden chatbot starts closed.
  if (chatPanel && !chatPanel.hasAttribute('hidden')) {
    chatPanel.hidden = true;
  }

  console.info(
    'BiteEco website initialised. GA4 tracking helper available.'
  );

});


