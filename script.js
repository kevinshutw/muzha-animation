/* ==========================================================================
   Muzha Animation Studio — Shared Vanilla ES6+ Interactions
   All page-specific selectors include existence guards for zero console errors.
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Mobile Hamburger Menu Toggle (All Pages)
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const siteNav = document.getElementById('site-nav');

  if (menuToggle && siteNav) {
    const closeNav = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('is-open');
      document.body.classList.remove('nav-open');
    };

    const toggleNav = () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      siteNav.classList.toggle('is-open', !isExpanded);
      document.body.classList.toggle('nav-open', !isExpanded);
    };

    menuToggle.addEventListener('click', toggleNav);

    siteNav.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('click', (event) => {
      if (
        siteNav.classList.contains('is-open') &&
        !siteNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeNav();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
        closeNav();
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && siteNav.classList.contains('is-open')) {
        closeNav();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Category Filter Bar (works.html)
     ------------------------------------------------------------------------ */
  const filterGroup = document.getElementById('works-filter');
  const worksGrid = document.getElementById('works-grid');
  const worksCount = document.getElementById('works-count');

  if (filterGroup && worksGrid) {
    const filterButtons = Array.from(filterGroup.querySelectorAll('[data-filter]'));
    const projectCards = Array.from(worksGrid.querySelectorAll('[data-category]'));
    const totalCount = projectCards.length;

    const applyFilter = (selectedFilter) => {
      let visibleCount = 0;

      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category');
        const matches = selectedFilter === 'all' || cardCategory === selectedFilter;
        card.classList.toggle('is-hidden', !matches);
        if (matches) {
          visibleCount += 1;
        }
      });

      filterButtons.forEach((btn) => {
        const isActive = btn.getAttribute('data-filter') === selectedFilter;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });

      if (worksCount) {
        const noun = visibleCount === 1 ? 'project' : 'projects';
        worksCount.textContent = `Showing ${visibleCount} of ${totalCount} ${noun}`;
      }
    };

    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const filterValue = button.getAttribute('data-filter') || 'all';
        applyFilter(filterValue);
      });
    });

    // Initialize count cleanly on load
    applyFilter('all');
  }

  /* ------------------------------------------------------------------------
     3. Project Detail Notes Modal (works.html)
     ------------------------------------------------------------------------ */
  const projectModal = document.getElementById('project-modal');

  if (projectModal && worksGrid) {
    const modalImage = document.getElementById('modal-image');
    const modalCategory = document.getElementById('modal-category');
    const modalYear = document.getElementById('modal-year');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalRole = document.getElementById('modal-role');
    const modalDuration = document.getElementById('modal-duration');
    const modalFormat = document.getElementById('modal-format');
    const modalClose = document.getElementById('modal-close');
    const modalDismiss = document.getElementById('modal-dismiss');

    let lastFocusedElement = null;

    const openModalFromCard = (card, triggerEl) => {
      if (!card) return;
      lastFocusedElement = triggerEl || card.querySelector('[data-open-project]') || null;

      if (modalImage) {
        modalImage.src = card.dataset.image || '';
        modalImage.alt = card.dataset.alt || card.dataset.title || '';
      }
      if (modalCategory) modalCategory.textContent = card.dataset.categoryLabel || '';
      if (modalYear) modalYear.textContent = card.dataset.year || '';
      if (modalTitle) modalTitle.textContent = card.dataset.title || '';
      if (modalDescription) modalDescription.textContent = card.dataset.notes || '';
      if (modalRole) modalRole.textContent = card.dataset.role || '—';
      if (modalDuration) modalDuration.textContent = card.dataset.duration || '—';
      if (modalFormat) modalFormat.textContent = card.dataset.format || '—';

      projectModal.hidden = false;
      requestAnimationFrame(() => {
        projectModal.classList.add('is-open');
      });
      document.body.classList.add('modal-open');

      if (modalClose) modalClose.focus();
    };

    const closeModal = () => {
      projectModal.classList.remove('is-open');
      document.body.classList.remove('modal-open');

      window.setTimeout(() => {
        if (!projectModal.classList.contains('is-open')) {
          projectModal.hidden = true;
        }
      }, 280);

      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }

      if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    };

    worksGrid.querySelectorAll('[data-open-project]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const card = trigger.closest('.work-card');
        if (card) openModalFromCard(card, trigger);
      });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalDismiss) modalDismiss.addEventListener('click', closeModal);

    projectModal.addEventListener('click', (event) => {
      if (event.target === projectModal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && projectModal.classList.contains('is-open')) {
        closeModal();
      }
    });

    // Support direct links from index.html and in-page hash navigation (e.g., works.html#tea-room)
    const openFromHash = () => {
      const targetId = window.location.hash.replace('#', '');
      if (!targetId) return;
      const targetCard = document.getElementById(targetId);
      if (targetCard && targetCard.classList.contains('work-card')) {
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        openModalFromCard(targetCard, targetCard.querySelector('[data-open-project]'));
      }
    };

    openFromHash();
    window.addEventListener('hashchange', openFromHash);
  }

  /* ------------------------------------------------------------------------
     4. FAQ Accordion (about.html)
     ------------------------------------------------------------------------ */
  const faqAccordion = document.getElementById('faq-accordion');

  if (faqAccordion) {
    const faqTriggers = faqAccordion.querySelectorAll('.faq-trigger');

    faqTriggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        if (!item) return;

        const isCurrentlyOpen = item.classList.contains('is-open');
        item.classList.toggle('is-open', !isCurrentlyOpen);
        trigger.setAttribute('aria-expanded', String(!isCurrentlyOpen));
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Client-Side Contact Form Validation (contact.html)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const confirmationPanel = document.getElementById('form-confirmation');
  const confirmationSummary = document.getElementById('confirmation-summary');
  const resetFormBtn = document.getElementById('reset-form-btn');

  if (contactForm) {
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const scopeInput = document.getElementById('contact-scope');
    const messageInput = document.getElementById('contact-message');

    const errorMap = {
      name: document.getElementById('error-name'),
      email: document.getElementById('error-email'),
      scope: document.getElementById('error-scope'),
      message: document.getElementById('error-message'),
    };

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    let hasAttemptedSubmit = false;

    const setFieldError = (input, key, message) => {
      const errorEl = errorMap[key];
      if (!input || !errorEl) return;

      if (message) {
        input.setAttribute('aria-invalid', 'true');
        errorEl.textContent = message;
      } else {
        input.setAttribute('aria-invalid', 'false');
        errorEl.textContent = '';
      }
    };

    const validateField = (key) => {
      if (key === 'name' && nameInput) {
        const val = nameInput.value.trim();
        if (!val) {
          setFieldError(nameInput, 'name', 'Please enter your name.');
          return false;
        }
        if (val.length < 2) {
          setFieldError(nameInput, 'name', 'Name should be at least 2 characters.');
          return false;
        }
        setFieldError(nameInput, 'name', '');
        return true;
      }

      if (key === 'email' && emailInput) {
        const val = emailInput.value.trim();
        if (!val) {
          setFieldError(emailInput, 'email', 'Please enter your email address.');
          return false;
        }
        if (!emailPattern.test(val)) {
          setFieldError(emailInput, 'email', 'Please enter a valid email address (e.g., name@studio.com).');
          return false;
        }
        setFieldError(emailInput, 'email', '');
        return true;
      }

      if (key === 'scope' && scopeInput) {
        if (!scopeInput.value) {
          setFieldError(scopeInput, 'scope', 'Please select a project scope.');
          return false;
        }
        setFieldError(scopeInput, 'scope', '');
        return true;
      }

      if (key === 'message' && messageInput) {
        const val = messageInput.value.trim();
        if (!val) {
          setFieldError(messageInput, 'message', 'Please include a short description of your project or inquiry.');
          return false;
        }
        if (val.length < 12) {
          setFieldError(messageInput, 'message', 'Please share a bit more detail (at least 12 characters).');
          return false;
        }
        setFieldError(messageInput, 'message', '');
        return true;
      }

      return true;
    };

    const fieldEntries = [
      ['name', nameInput],
      ['email', emailInput],
      ['scope', scopeInput],
      ['message', messageInput],
    ];

    fieldEntries.forEach(([key, input]) => {
      if (!input) return;
      input.addEventListener('blur', () => {
        if (hasAttemptedSubmit || input.value.trim().length > 0) {
          validateField(key);
        }
      });
      input.addEventListener('input', () => {
        if (hasAttemptedSubmit || input.getAttribute('aria-invalid') === 'true') {
          validateField(key);
        }
      });
      input.addEventListener('change', () => {
        if (hasAttemptedSubmit || key === 'scope') {
          validateField(key);
        }
      });
    });

    const renderSummaryLine = (parent, label, value) => {
      const p = document.createElement('p');
      const strong = document.createElement('strong');
      strong.textContent = `${label}: `;
      p.appendChild(strong);
      p.appendChild(document.createTextNode(value));
      parent.appendChild(p);
    };

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      hasAttemptedSubmit = true;

      const results = [
        validateField('name'),
        validateField('email'),
        validateField('scope'),
        validateField('message'),
      ];

      if (results.includes(false)) {
        const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (confirmationSummary) {
        confirmationSummary.textContent = '';
        renderSummaryLine(confirmationSummary, 'Name', nameInput.value.trim());
        renderSummaryLine(confirmationSummary, 'Email', emailInput.value.trim());
        renderSummaryLine(confirmationSummary, 'Scope', scopeInput.value);
        renderSummaryLine(confirmationSummary, 'Message', messageInput.value.trim());
      }

      contactForm.hidden = true;
      if (confirmationPanel) {
        confirmationPanel.classList.add('is-visible');
        confirmationPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    if (resetFormBtn && confirmationPanel) {
      resetFormBtn.addEventListener('click', () => {
        contactForm.reset();
        hasAttemptedSubmit = false;
        fieldEntries.forEach(([key, input]) => {
          setFieldError(input, key, '');
        });
        confirmationPanel.classList.remove('is-visible');
        contactForm.hidden = false;
        if (nameInput) nameInput.focus();
      });
    }
  }
})();
