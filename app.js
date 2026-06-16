document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('mainNavbar');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll();

  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // Trigger when section occupies the sweet spot of the screen
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));

  // 3. Scroll Reveal Animations
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserverOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px', // Trigger slightly before element enters view
    threshold: 0.15
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target); // Animates only once
      }
    });
  }, revealObserverOptions);

  revealElements.forEach(el => revealObserver.observe(el));

  // 4. Menu Filtering with Premium Transition Animations
  const filterButtons = document.querySelectorAll('.filter-btn');
  const menuCards = document.querySelectorAll('.menu-item-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Update active button state
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filter = button.dataset.filter;

      // Animate filtered items
      menuCards.forEach(card => {
        // Start transition out (fade & shrink)
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95) translateY(10px)';
        card.style.transition = 'opacity 0.25s ease, transform 0.25s ease';

        setTimeout(() => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = 'flex';
            // Trigger transition in (fade & grow)
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1) translateY(0)';
            }, 30);
          } else {
            card.style.display = 'none';
          }
        }, 250);
      });
    });
  });

  // Initialize display properties for menu cards to ensure transition works
  menuCards.forEach(card => {
    card.style.opacity = '1';
    card.style.transform = 'scale(1) translateY(0)';
  });

  // 5. Reservation Form Enhancements & Submission
  const reservationForm = document.getElementById('reservationForm');
  const dateInput = document.getElementById('resDate');
  const reservationToast = document.getElementById('reservationToast');

  // Set min date to today to prevent reservations in the past
  const today = new Date();
  const yyyy = today.getFullYear();
  let mm = today.getMonth() + 1;
  let dd = today.getDate();

  if (mm < 10) mm = '0' + mm;
  if (dd < 10) dd = '0' + dd;

  const minDate = `${yyyy}-${mm}-${dd}`;
  dateInput.min = minDate;

  reservationForm.addEventListener('submit', (event) => {
    event.preventDefault();
    
    if (!reservationForm.checkValidity()) {
      event.stopPropagation();
      reservationForm.classList.add('was-validated');
      return;
    }

    // Form is valid: Simulate server request with visual loading feedback
    const submitBtn = document.getElementById('btn-submit-reservation');
    const originalText = submitBtn.textContent;
    
    // Set loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Enviando Solicitação...';

    setTimeout(() => {
      // Restore button state
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;

      // Show Toast Notification
      const bsToast = new bootstrap.Toast(reservationToast);
      bsToast.show();

      // Reset Form and Validation states
      reservationForm.reset();
      reservationForm.classList.remove('was-validated');
    }, 1500); // 1.5 second artificial delay
  });

  // 6. Smooth scroll for internal anchor links (enhancement over native CSS behavior)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        // Close mobile navbar collapse menu if open
        const navbarCollapse = document.getElementById('navbarContent');
        if (navbarCollapse.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
          if (bsCollapse) {
            bsCollapse.hide();
          } else {
            // Fallback
            document.getElementById('nav-toggle-btn').click();
          }
        }

        const headerOffset = 85;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
});
