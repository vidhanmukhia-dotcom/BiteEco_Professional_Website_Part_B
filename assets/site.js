
/* =========================================================
   BITEECO - MAIN WEBSITE JAVASCRIPT
   Academic marketplace prototype
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* =======================================================
     1. GOOGLE ANALYTICS 4 EVENT TRACKING
     ======================================================= */

  const GA_ID = 'G-ZBELQB819M';

  window.biteEcoAnalytics = {
    track(eventName, parameters = {}) {
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, {
          ...parameters,
          page_title: document.title,
          page_location: window.location.href
        });
      }
    }
  };


  /* =======================================================
     2. MOBILE NAVIGATION
     ======================================================= */

  const menuToggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.navlinks');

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

      window.biteEcoAnalytics.track('navigation_toggle', {
        navigation_state: isOpen ? 'open' : 'closed'
      });

    });

    navigation.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeNavigation);
    });

    document.addEventListener('click', event => {

      if (
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeNavigation();
      }

    });

    document.addEventListener('keydown', event => {

      if (event.key === 'Escape') {
        closeNavigation();
      }

    });

  }


  /* =======================================================
     3. AUTOMATIC COPYRIGHT YEAR
     ======================================================= */

  const currentYear = new Date().getFullYear();

  document.querySelectorAll(
    '#current-year, [data-current-year]'
  ).forEach(element => {
    element.textContent = currentYear;
  });


  /* =======================================================
     4. ACCESSIBLE FORM STATUS HELPER
     ======================================================= */

  function showStatus(element, message, success = true) {

    if (!element) return;

    element.textContent = message;

    element.classList.remove(
      'success',
      'error',
      'is-success',
      'is-error'
    );

    element.classList.add(
      success ? 'success' : 'error'
    );

    element.setAttribute('role', 'status');
    element.setAttribute('aria-live', 'polite');

  }


  /* =======================================================
     5. FOOD LISTING SEARCH AND FILTER
     ======================================================= */

  const offerList = document.getElementById('offer-list');

  if (offerList) {

    const filterForm = document.getElementById('offer-filter-form');

    const searchInput = document.getElementById('offer-search');

    const foodType = document.getElementById('food-type');

    const areaSelect = document.getElementById('area');

    const offerStatus = document.getElementById('offer-status');

    const noResults = document.getElementById('no-results');

    const filterButton = document.getElementById('filter-btn');

    const resetButtons = [
      document.getElementById('reset-filter'),
      document.getElementById('reset-filter-again')
    ].filter(Boolean);

    const offers = Array.from(
      offerList.querySelectorAll('.offer')
    );

    function filterOffers() {

      const searchTerm = searchInput
        ? searchInput.value.trim().toLowerCase()
        : '';

      const selectedType = foodType
        ? foodType.value.toLowerCase()
        : 'all';

      const selectedArea = areaSelect
        ? areaSelect.value.toLowerCase()
        : 'all';

      let visibleCount = 0;

      offers.forEach(offer => {

        const category = (
          offer.dataset.category || ''
        ).toLowerCase();

        const area = (
          offer.dataset.area || ''
        ).toLowerCase();

        const searchableText = (
          offer.dataset.search ||
          offer.textContent ||
          ''
        ).toLowerCase();

        const matchesSearch =
          !searchTerm ||
          searchableText.includes(searchTerm);

        const matchesType =
          selectedType === 'all' ||
          selectedType === '' ||
          category === selectedType;

        const matchesArea =
          selectedArea === 'all' ||
          selectedArea === '' ||
          area === selectedArea;

        const isVisible =
          matchesSearch &&
          matchesType &&
          matchesArea;

        offer.hidden = !isVisible;

        if (isVisible) {
          visibleCount++;
        }

      });

      if (noResults) {
        noResults.hidden = visibleCount !== 0;
      }

      if (offerStatus) {

        showStatus(
          offerStatus,
          `${visibleCount} illustrative offer${visibleCount === 1 ? '' : 's'} found.`,
          true
        );

      }

      window.biteEcoAnalytics.track('food_filter', {
        search_term: searchTerm || 'none',
        food_category: selectedType,
        selected_area: selectedArea,
        visible_offers: visibleCount
      });

    }

    if (filterForm) {

      filterForm.addEventListener('submit', event => {
        event.preventDefault();
        filterOffers();
      });

    }

    if (filterButton && !filterForm) {
      filterButton.addEventListener('click', filterOffers);
    }

    if (searchInput) {

      searchInput.addEventListener('input', filterOffers);

    }

    if (foodType) {
      foodType.addEventListener('change', filterOffers);
    }

    if (areaSelect) {
      areaSelect.addEventListener('change', filterOffers);
    }

    resetButtons.forEach(button => {

      button.addEventListener('click', () => {

        if (searchInput) searchInput.value = '';

        if (foodType) foodType.value = 'all';

        if (areaSelect) areaSelect.value = 'all';

        filterOffers();

        window.biteEcoAnalytics.track('food_filter_reset');

      });

    });

    // Initial listing state
    offers.forEach(offer => {
      offer.hidden = false;
    });

    if (noResults) {
      noResults.hidden = true;
    }

  }


  /* =======================================================
     6. DEMONSTRATION FOOD SELECTION
     ======================================================= */

  document.querySelectorAll('.reserve').forEach(button => {

    button.addEventListener('click', () => {

      const offer = button.closest('.offer');

      const offerName = offer
        ? (
            offer.querySelector('h3')?.textContent ||
            'Example food offer'
          ).trim()
        : 'Example food offer';

      const feedback = offer
        ? offer.querySelector('.selection-feedback')
        : null;

      const message =
        'Demonstration only: this offer has not been reserved or purchased.';

      if (feedback) {
        showStatus(feedback, message, true);
      } else {
        window.alert(message);
      }

      window.biteEcoAnalytics.track('offer_selection_demo', {
        offer_name: offerName
      });

    });

  });


  /* =======================================================
     7. BUSINESS ENQUIRY FORM
     ======================================================= */

  const businessForm = document.getElementById('business-form');

  if (businessForm) {

    businessForm.addEventListener('submit', event => {

      event.preventDefault();

      if (!businessForm.reportValidity()) return;

      const status = document.getElementById('biz-status');

      showStatus(
        status,
        'Demonstration complete. Your business enquiry has not been sent or stored.',
        true
      );

      window.biteEcoAnalytics.track('business_enquiry_demo', {
        enquiry_type: 'business_interest'
      });

      businessForm.reset();

    });

  }


  /* =======================================================
     8. CONTACT FORM
     ======================================================= */

  const contactForm = document.getElementById('contact-form');

  if (contactForm) {

    contactForm.addEventListener('submit', event => {

      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      const status = document.getElementById('contact-status');

      const reason = document.getElementById(
        'contact-reason'
      )?.value || 'unspecified';

      showStatus(
        status,
        'Demonstration complete. Your message has not been sent or stored.',
        true
      );

      window.biteEcoAnalytics.track('contact_form_demo', {
        enquiry_category: reason
      });

      contactForm.reset();

    });

  }


  /* =======================================================
     9. ACCOUNT SIGN-IN DEMONSTRATION
     ======================================================= */

  const accountForm = document.getElementById('account-form');

  if (accountForm) {

    accountForm.addEventListener('submit', event => {

      event.preventDefault();

      if (!accountForm.reportValidity()) return;

      const status = document.getElementById('account-status');

      showStatus(
        status,
        'Demonstration complete. No account was created and no login took place.',
        true
      );

      window.biteEcoAnalytics.track('account_demo_attempt', {
        interaction_type: 'demo_sign_in'
      });

      accountForm.reset();

    });

  }


  /* =======================================================
     10. NEWSLETTER DEMONSTRATION FORMS
     ======================================================= */

  document.querySelectorAll(
    '#newsletter-form, .newsletter-form'
  ).forEach(form => {

    form.addEventListener('submit', event => {

      event.preventDefault();

      if (!form.reportValidity()) return;

      const status =
        form.querySelector('.form-status') ||
        form.querySelector('[role="status"]');

      showStatus(
        status,
        'Thank you for trying the demonstration. No subscription has been created.',
        true
      );

      window.biteEcoAnalytics.track('newsletter_signup_demo');

      form.reset();

    });

  });


  /* =======================================================
     11. FAQ ACCORDION
     ======================================================= */

  document.querySelectorAll('.faq-question').forEach(button => {

    button.addEventListener('click', () => {

      const answerId = button.getAttribute('aria-controls');

      let answer = answerId
        ? document.getElementById(answerId)
        : null;

      // Fallback: use the next sibling if no ID is supplied
      if (!answer) {
        answer = button.nextElementSibling;
      }

      if (!answer) return;

      const isExpanded =
        button.getAttribute('aria-expanded') === 'true';

      button.setAttribute(
        'aria-expanded',
        String(!isExpanded)
      );

      answer.hidden = isExpanded;

      const indicator = button.querySelector('span');

      if (indicator) {
        indicator.textContent = isExpanded ? '+' : '−';
      }

      window.biteEcoAnalytics.track('faq_interaction', {
        question: button.textContent.trim(),
        interaction: isExpanded ? 'collapse' : 'expand'
      });

    });

  });


  /* =======================================================
     12. CHATBOT ELEMENTS
     ======================================================= */

  const chatLauncher = document.getElementById('chat-launcher');

  const chatPanel = document.getElementById('chat-panel');

  const chatClose = document.getElementById('chat-close');

  const chatForm = document.getElementById('chat-form');

  const chatInput = document.getElementById('chat-input');

  const chatMessages = document.getElementById('chat-messages');


  /* =======================================================
     13. CHATBOT OPEN AND CLOSE
     ======================================================= */

  function openChat() {

    if (!chatPanel) return;

    chatPanel.hidden = false;

    if (chatLauncher) {
      chatLauncher.setAttribute('aria-expanded', 'true');
    }

    if (chatInput) {
      chatInput.focus();
    }

    window.biteEcoAnalytics.track('chatbot_open');

  }

  function closeChat() {

    if (!chatPanel) return;

    chatPanel.hidden = true;

    if (chatLauncher) {
      chatLauncher.setAttribute('aria-expanded', 'false');
      chatLauncher.focus();
    }

  }

  if (chatLauncher && chatPanel) {

    chatLauncher.addEventListener('click', () => {

      if (chatPanel.hidden) {
        openChat();
      } else {
        closeChat();
      }

    });

  }

  if (chatClose) {
    chatClose.addEventListener('click', closeChat);
  }

  document.addEventListener('keydown', event => {

    if (
      event.key === 'Escape' &&
      chatPanel &&
      !chatPanel.hidden
    ) {
      closeChat();
    }

  });


  /* =======================================================
     14. CHATBOT MESSAGE DISPLAY
     ======================================================= */

  function addChatMessage(message, sender = 'bot') {

    if (!chatMessages) return;

    const messageElement = document.createElement('div');

    messageElement.className =
      sender === 'user'
        ? 'chat-message user-message'
        : 'chat-message bot-message';

    // textContent prevents user input being interpreted as HTML
    messageElement.textContent = message;

    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;

  }


  /* =======================================================
     15. SCRIPTED CHATBOT RESPONSES
     ======================================================= */

  function getChatbotResponse(question) {

    const text = question.toLowerCase();

    if (
      text.includes('hello') ||
      text.includes('hi') ||
      text.includes('hey')
    ) {

      return 'Hello! Welcome to BiteEco. I can answer basic questions about food listings, the marketplace concept and sustainability.';

    }

    if (
      text.includes('what is biteeco') ||
      text.includes('about biteeco') ||
      text.includes('what is bite eco')
    ) {

      return 'BiteEco is an academic marketplace concept exploring how Manchester food businesses could make suitable surplus food available to local consumers at reduced prices.';

    }

    if (
      text.includes('food') ||
      text.includes('offer') ||
      text.includes('listing') ||
      text.includes('meal')
    ) {

      return 'You can explore the example food listings on our Find Food page. Please remember that the displayed offers are illustrative and cannot be purchased or reserved.';

    }

    if (
      text.includes('price') ||
      text.includes('cheap') ||
      text.includes('discount') ||
      text.includes('affordable')
    ) {

      return 'BiteEco aims to explore more affordable access to surplus food. Prices displayed on the website are examples for the academic prototype.';

    }

    if (
      text.includes('business') ||
      text.includes('restaurant') ||
      text.includes('cafe') ||
      text.includes('partner')
    ) {

      return 'Restaurants, cafés and food retailers could be potential partners in a future BiteEco service. Visit the Businesses page to explore the proposed partnership journey.';

    }

    if (
      text.includes('sustainability') ||
      text.includes('environment') ||
      text.includes('waste')
    ) {

      return 'BiteEco focuses on food waste awareness and responsible consumption. The current prototype does not measure food saved or environmental impact. Visit our Sustainability page to learn more.';

    }

    if (
      text.includes('reserve') ||
      text.includes('book') ||
      text.includes('order') ||
      text.includes('payment') ||
      text.includes('buy')
    ) {

      return 'Real reservations, orders and payments are not available in this academic prototype. The food selection buttons only demonstrate a possible future interaction.';

    }

    if (
      text.includes('account') ||
      text.includes('login') ||
      text.includes('password') ||
      text.includes('sign in')
    ) {

      return 'The Account page demonstrates a possible sign-in interface. It does not create accounts or authenticate users. Please do not enter a real password.';

    }

    if (
      text.includes('contact') ||
      text.includes('email') ||
      text.includes('support') ||
      text.includes('help')
    ) {

      return 'Visit the Contact or Support page for project information and the demonstration enquiry form. The example email addresses are placeholders, not monitored addresses.';

    }

    if (
      text.includes('real') ||
      text.includes('prototype') ||
      text.includes('demo') ||
      text.includes('live')
    ) {

      return 'BiteEco is currently an academic website prototype. Its listings, forms, account interface and scripted assistant demonstrate proposed features rather than a live marketplace service.';

    }

    return 'Thank you for your question. I can provide basic information about BiteEco, food listings, business participation, accounts and sustainability. Try asking about one of these topics.';

  }


  /* =======================================================
     16. CHATBOT FORM SUBMISSION
     ======================================================= */

  if (chatForm && chatInput) {

    chatForm.addEventListener('submit', event => {

      event.preventDefault();

      const question = chatInput.value.trim();

      if (!question) return;

      addChatMessage(question, 'user');

      const response = getChatbotResponse(question);

      addChatMessage(response, 'bot');

      window.biteEcoAnalytics.track('chatbot_message', {
        message_topic: 'general_enquiry'
      });

      chatInput.value = '';

      chatInput.focus();

    });

  }


  /* =======================================================
     17. OUTBOUND LINK TRACKING
     ======================================================= */

  document.querySelectorAll('a[href]').forEach(link => {

    link.addEventListener('click', () => {

      const destination = link.href;

      if (
        destination.startsWith('http') &&
        !destination.includes(window.location.hostname)
      ) {

        window.biteEcoAnalytics.track('outbound_link_click', {
          link_url: destination,
          link_text: link.textContent.trim()
        });

      }

    });

  });


  /* =======================================================
     18. UTM CAMPAIGN TRACKING
     ======================================================= */

  const urlParameters = new URLSearchParams(
    window.location.search
  );

  const campaignSource = urlParameters.get('utm_source');

  const campaignMedium = urlParameters.get('utm_medium');

  const campaignName = urlParameters.get('utm_campaign');

  if (
    campaignSource ||
    campaignMedium ||
    campaignName
  ) {

    window.biteEcoAnalytics.track('campaign_landing', {
      campaign_source: campaignSource || 'not_set',
      campaign_medium: campaignMedium || 'not_set',
      campaign_name: campaignName || 'not_set'
    });

  }


  /* =======================================================
     19. INITIAL ACCESSIBILITY STATUS
     ======================================================= */

  document.querySelectorAll('.form-status').forEach(status => {

    if (!status.hasAttribute('role')) {
      status.setAttribute('role', 'status');
    }

    if (!status.hasAttribute('aria-live')) {
      status.setAttribute('aria-live', 'polite');
    }

  });


  /* =======================================================
     20. INITIALISE CHAT PANEL
     ======================================================= */

  if (chatPanel) {
    chatPanel.hidden = true;
  }

  if (chatLauncher) {
    chatLauncher.setAttribute('aria-expanded', 'false');
  }


  /* =======================================================
     21. INITIAL PAGE VIEW EVENT
     ======================================================= */

  window.biteEcoAnalytics.track('biteeco_page_ready', {
    page_name: document.title
  });

  console.log('BiteEco website JavaScript initialised.');

});


