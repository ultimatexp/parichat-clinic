/* ============================================================
   SCRIPTS — คลินิกเด็กหมอปาริฉัตร
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---- Sticky Header Scroll Effect ----
  const header = document.getElementById('header');
  let lastScroll = 0;

  const handleScroll = () => {
    const currentScroll = window.scrollY;
    
    if (currentScroll > 50) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }

    lastScroll = currentScroll;
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  // ---- Mobile Navigation ----
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileNav = document.getElementById('mobileNav');

  hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('active');
    mobileNav.classList.toggle('active');
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
  });

  // Close mobile nav on link click
  document.querySelectorAll('.mobile-nav__link').forEach(link => {
    link.addEventListener('click', () => {
      hamburgerBtn.classList.remove('active');
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // ---- Scroll Animations (Intersection Observer) ----
  const animatedElements = document.querySelectorAll('[data-animate]');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
  };

  const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('animated');
        }, parseInt(delay));
        animationObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => {
    animationObserver.observe(el);
  });

  // ---- Back to Top Button ----
  const backToTopBtn = document.getElementById('backToTop');

  const checkBackToTop = () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', checkBackToTop, { passive: true });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ---- Active Nav Link Highlighting ----
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.header__link');

  const highlightNav = () => {
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('header__link--active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('header__link--active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNav, { passive: true });

  // ---- Smooth scroll for hash links ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ---- Clinic Open/Closed Status ----
  const updateClinicStatus = () => {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday
    const hour = now.getHours();
    const minute = now.getMinutes();
    const currentTime = hour * 60 + minute;

    let isOpen = false;

    // Monday(1), Wednesday(3), Thursday(4): 17:00-20:00
    if ([1, 3, 4].includes(day)) {
      isOpen = currentTime >= 17 * 60 && currentTime <= 20 * 60;
    }
    // Saturday(6), Sunday(0): 10:00-16:00
    else if ([0, 6].includes(day)) {
      isOpen = currentTime >= 10 * 60 && currentTime <= 16 * 60;
    }

    // Update floating card
    const statusCard = document.querySelector('.hero__floating-card--2');
    if (statusCard) {
      if (isOpen) {
        statusCard.innerHTML = '<span>🟢</span> เปิดรับผู้ป่วย';
        statusCard.style.borderLeft = '3px solid #22C55E';
      } else {
        statusCard.innerHTML = '<span>🔴</span> ปิดทำการ';
        statusCard.style.borderLeft = '3px solid #EF4444';
      }
    }

    // Highlight current day in hours table
    const dayMapping = {
      0: 6, // Sunday -> 7th row (index 6)
      1: 0, // Monday -> 1st row
      2: 1, // Tuesday -> 2nd row
      3: 2, // Wednesday -> 3rd row
      4: 3, // Thursday -> 4th row
      5: 4, // Friday -> 5th row
      6: 5, // Saturday -> 6th row
    };

    const rows = document.querySelectorAll('.hours__row');
    const currentRowIndex = dayMapping[day];
    rows.forEach((row, index) => {
      if (index === currentRowIndex) {
        row.style.background = 'rgba(255, 255, 255, 0.95)';
        row.style.boxShadow = '0 2px 10px rgba(232, 93, 117, 0.15)';
        row.style.borderLeft = '3px solid var(--pink-dark)';
      }
    });
  };

  updateClinicStatus();

  // ---- Count-up animation for numbers (if needed) ----
  const animateValue = (element, start, end, duration) => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      element.textContent = Math.floor(progress * (end - start) + start);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  };

  // ---- Load event - trigger animations ----
  window.addEventListener('load', () => {
    document.body.classList.add('loaded');
  });

  // ---- Console branding ----
  console.log(
    '%c💕 คลินิกเด็กหมอปาริฉัตร %c Dr. Parichat Pediatric Clinic',
    'background: #F9A8D4; color: #2A1E23; padding: 8px 12px; border-radius: 8px 0 0 8px; font-weight: bold; font-size: 14px;',
    'background: #93C5FD; color: #2A1E23; padding: 8px 12px; border-radius: 0 8px 8px 0; font-size: 14px;'
  );

});
