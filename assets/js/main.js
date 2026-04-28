/* ═══════════════════════════════════════════════════════════════
   TRAILORS — BESPOKE TAILORING
   Main JavaScript
   Modules:
   1. navInit()          — Scroll-aware navbar + mobile burger
   2. themeToggle()      — Light/dark mode switching
   3. heroAnimations()   — Bento count-up on load
   4. servicesHover()    — Service card interactions
   5. galleryFilter()    — Portfolio category filtering
   6. statsCountUp()     — Scroll-triggered number animation
   7. testimonialsSlider() — Testimonials carousel
   8. bookingForm()      — Form submission handler
   9. revealOnScroll()   — Universal scroll reveal
   10. init()            — Bootstrap all modules
═══════════════════════════════════════════════════════════════ */

'use strict';


/* ═══════════════════════════════════════════
   1. NAV INIT
   - Adds .scrolled class to navbar on scroll
   - Mobile burger toggle
═══════════════════════════════════════════ */
function navInit() {
  const navbar    = document.getElementById('navbar');
  const burger    = document.getElementById('navBurger');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!navbar) return;

  // Scroll-aware class
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Burger toggle
  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      document.body.style.overflow = isOpen ? 'hidden' : '';
      // Animate burger spans
      burger.classList.toggle('active', isOpen);
    });

    // Close on link click
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
        burger.classList.remove('active');
      });
    });
  }
}


/* ═══════════════════════════════════════════
   2. THEME TOGGLE
   - Light/dark mode switching with localStorage
   - System preference detection
═══════════════════════════════════════════ */
function themeToggle() {
  const themeToggleBtn = document.getElementById('themeToggle');
  if (!themeToggleBtn) return;

  // Get saved theme or default to dark
  const savedTheme = localStorage.getItem('theme');
  const systemPrefers = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  const currentTheme = savedTheme || systemPrefers;

  // Apply initial theme
  document.documentElement.setAttribute('data-theme', currentTheme);

  // Toggle theme on button click
  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    // Update theme
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });

  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      const newTheme = e.matches ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', newTheme);
    }
  });
}


/* ═══════════════════════════════════════════
   3. HERO ANIMATIONS
   - Animates bento card count-up numbers on load
═══════════════════════════════════════════ */
function heroAnimations() {
  // Animate bento big numbers on page load
  const bentoNumbers = document.querySelectorAll('.hero-bento [data-count]');

  bentoNumbers.forEach(el => {
    const target   = parseInt(el.dataset.count, 10);
    const suffix   = target >= 1000 ? 'K' : '+';
    const display  = target >= 1000 ? Math.round(target / 1000) : target;
    const duration = 1600;
    const start    = performance.now();

    const animate = (now) => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current  = Math.round(eased * display);

      if (target >= 1000) {
        el.textContent = current + 'K';
      } else {
        el.textContent = current + '+';
      }

      if (progress < 1) requestAnimationFrame(animate);
      else el.textContent = display + suffix;
    };

    // Delay slightly after page load
    setTimeout(() => requestAnimationFrame(animate), 600);
  });
}


/* ═══════════════════════════════════════════
   3. SERVICES HOVER
   - Enhanced tilt effect on service cards
═══════════════════════════════════════════ */
function servicesHover() {
  const cards = document.querySelectorAll('.service-card');

  cards.forEach((card, i) => {
    // Staggered reveal delay
    card.classList.add('reveal', `reveal-delay-${(i % 4) + 1}`);

    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const cx     = rect.width  / 2;
      const cy     = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -4;
      const rotateY = ((x - cx) / cx) *  4;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}


/* ═══════════════════════════════════════════
   4. GALLERY FILTER
   - Filter buttons show/hide gallery items by category
═══════════════════════════════════════════ */
function galleryFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      galleryItems.forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        if (match) {
          item.classList.remove('hidden');
          item.style.animation = 'fadeUp 0.4s ease forwards';
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
}


/* ═══════════════════════════════════════════
   5. STATS COUNT-UP
   - Triggers number animation when stats section enters viewport
═══════════════════════════════════════════ */
function statsCountUp() {
  const statNumbers = document.querySelectorAll('.stats .stat-number');

  if (!statNumbers.length) return;

  let animated = false;

  const animate = () => {
    if (animated) return;

    statNumbers.forEach(el => {
      const target   = parseInt(el.dataset.count, 10);
      const duration = 2000;
      const start    = performance.now();

      const tick = (now) => {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased    = 1 - Math.pow(1 - progress, 3);
        const current  = Math.round(eased * target);

        // Format number with commas if needed
        el.textContent = current.toLocaleString();

        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target.toLocaleString() + (el.dataset.suffix || '');
      };

      requestAnimationFrame(tick);
    });

    animated = true;
  };

  // IntersectionObserver for scroll trigger
  const statsSection = document.querySelector('.stats');
  if (!statsSection) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animate();
        observer.disconnect();
      }
    });
  }, { threshold: 0.4 });

  observer.observe(statsSection);
}


/* ═══════════════════════════════════════════
   6. TESTIMONIALS CAROUSEL
   - Side-by-side carousel with fade transitions
════════════════════════════════════════════ */
function testimonialsSlider() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.querySelector('.testimonial-controls .prev');
  const nextBtn = document.querySelector('.testimonial-controls .next');

  if (!slides.length) return;

  let currentIndex = 0;

  const goToSlide = (index) => {
    // Remove active class from current slide
    slides[currentIndex].classList.remove('active');
    
    // Calculate new index
    currentIndex = (index + slides.length) % slides.length;
    
    // Add active class to new slide
    slides[currentIndex].classList.add('active');
  };

  prevBtn && prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextBtn && nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

  // Auto-advance every 6 seconds
  let autoplay = setInterval(() => goToSlide(currentIndex + 1), 6000);

  const carousel = document.querySelector('.testimonial-carousel');
  if (carousel) {
    carousel.addEventListener('mouseenter', () => clearInterval(autoplay));
    carousel.addEventListener('mouseleave', () => {
      autoplay = setInterval(() => goToSlide(currentIndex + 1), 6000);
    });
  }

  // Touch swipe support
  let startX = 0;
  carousel && carousel.addEventListener('touchstart', e => { 
    startX = e.touches[0].clientX; 
  }, { passive: true });
  
  carousel && carousel.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) {
      dx > 0 ? goToSlide(currentIndex - 1) : goToSlide(currentIndex + 1);
    }
  });
}

/* ═══════════════════════════════════════════
   6B. BENTO REVIEWS ROTATION
   - 4-second interval rotation of testimonial content in hero bento card
════════════════════════════════════════════ */
function bentoReviewsRotation() {
  const bentoCard = document.querySelector('.bento-reviews');
  if (!bentoCard) return;

  // Testimonial data to cycle through
  const testimonials = [
    {
      name: 'Sarah Thompson',
      role: '3 months ago',
      image: 'assets/images/pro.jpeg',
      text: 'A year ago I was struggling to keep up with my clothing needs. Mugisha & Family helped me achieve a perfect fit and today I feel confident and elegant in every outfit.'
    },
    {
      name: 'Mrs. Kiconco',
      role: 'Headteacher, Kabwohe Primary School',
      image: 'assets/images/pro.jpeg',
      text: 'Mugisha & Family Tailors have been supplying our school uniforms for 5 years. The quality is consistently excellent, and the uniforms withstand daily wear from our active students.'
    },
    {
      name: 'Mr. Okello',
      role: 'Nytil Products Representative',
      image: 'assets/images/pro.jpeg',
      text: 'As Nytil\'s regional representative, I can confidently say Mugisha & Family are one of our most reliable distributors in Sheema Municipality. High standards in both fabric and service.'
    }
  ];

  let currentIndex = 0;
  const avatarsContainer = bentoCard.querySelector('.bento-avatars');
  const statElement = bentoCard.querySelector('.bento-stat');

  // Update function
  const updateTestimonial = () => {
    const testimonial = testimonials[currentIndex];
    
    // Update avatars with current testimonial client
    const avatarHTML = `
      <img src="${testimonial.image}" alt="${testimonial.name}">
      <img src="${testimonials[(currentIndex + 1) % testimonials.length].image}" alt="${testimonials[(currentIndex + 1) % testimonials.length].name}">
      <img src="${testimonials[(currentIndex + 2) % testimonials.length].image}" alt="${testimonials[(currentIndex + 2) % testimonials.length].name}">
      <span class="avatar-more">+${1297 + currentIndex}</span>
    `;
    
    avatarsContainer.innerHTML = avatarHTML;
    
    // Update stat with testimonial context
    const reviewText = currentIndex === 0 ? '1,300+ five-star reviews' : 
                      currentIndex === 1 ? '5+ years of school partnerships' : 
                      'Official Nytil distributor';
    statElement.textContent = reviewText;
    
    // Move to next testimonial
    currentIndex = (currentIndex + 1) % testimonials.length;
  };

  // Initial update
  updateTestimonial();

  // Set 4-second interval
  const rotation = setInterval(updateTestimonial, 4000);

  // Pause on hover
  bentoCard.addEventListener('mouseenter', () => clearInterval(rotation));
  bentoCard.addEventListener('mouseleave', () => {
    updateTestimonial();
    setInterval(updateTestimonial, 4000);
  });
}

/* ═══════════════════════════════════════════
   6C. PARTNERSHIPS CAROUSEL
   - School partnerships carousel with slide transitions
════════════════════════════════════════════ */
function partnershipsCarousel() {
  const slides = document.querySelectorAll('.partnership-slide');
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');

  if (!slides.length) return;

  let index = 0;

  function showSlide(i) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[i].classList.add('active');
  }

  prevBtn && prevBtn.addEventListener('click', () => {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
  });

  nextBtn && nextBtn.addEventListener('click', () => {
    index = (index + 1) % slides.length;
    showSlide(index);
  });

  // Auto-advance every 8 seconds
  let autoplay = setInterval(() => {
    index = (index + 1) % slides.length;
    showSlide(index);
  }, 8000);

  const carousel = document.querySelector('.partnership-carousel');
  if (carousel) {
    carousel.addEventListener('mouseenter', () => clearInterval(autoplay));
    carousel.addEventListener('mouseleave', () => {
      autoplay = setInterval(() => {
        index = (index + 1) % slides.length;
        showSlide(index);
      }, 8000);
    });
  }
}


/* ═══════════════════════════════════════════
   7. BOOKING FORM
   - Form validation + success state
═══════════════════════════════════════════ */
function bookingForm() {
  const form    = document.getElementById('bookingForm');
  const success = document.getElementById('bookingSuccess');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const span = btn.querySelector('span');
    span.textContent = 'Sending...';
    btn.disabled = true;

    // Simulate async submission (replace with real fetch/API call)
    setTimeout(() => {
      form.style.display = 'none';
      success.style.display = 'block';
    }, 1200);
  });
}


/* ═══════════════════════════════════════════
   8. REVEAL ON SCROLL
   - Adds .visible to .reveal elements as they enter viewport
═══════════════════════════════════════════ */
function revealOnScroll() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  elements.forEach(el => observer.observe(el));

  // Also add reveal class to section titles and labels automatically
  document.querySelectorAll('.section-title, .section-label, .stat-item, .testimonial-card, .footer-col').forEach((el, i) => {
    el.classList.add('reveal');
    if (i % 4 !== 0) el.classList.add(`reveal-delay-${(i % 3) + 1}`);
    observer.observe(el);
  });
}


/* ═══════════════════════════════════════════
   ABOUT MODULE
   - Parallax tilt on image cards
   - Process step hover glow
   - Animated thread line draw on scroll
═══════════════════════════════════════════ */
function aboutInit() {
  const aboutSection = document.querySelector('.about');
  if (!aboutSection) return;

  /* ── Image parallax on mouse move ── */
  const mainImg = aboutSection.querySelector('.about-img-main');
  if (mainImg) {
    aboutSection.addEventListener('mousemove', (e) => {
      const rect = aboutSection.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      mainImg.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 3}deg)`;
    });
    aboutSection.addEventListener('mouseleave', () => {
      mainImg.style.transform = '';
    });
  }

  /* ── Process steps — staggered entrance ── */
  const steps = aboutSection.querySelectorAll('.process-step');
  const processObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        steps.forEach((step, i) => {
          setTimeout(() => {
            step.style.opacity = '1';
            step.style.transform = 'translateY(0)';
          }, i * 120);
        });
        processObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });

  // Set initial hidden state for steps
  steps.forEach(step => {
    step.style.opacity = '0';
    step.style.transform = 'translateY(28px)';
    step.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  const processWrap = aboutSection.querySelector('.about-process-wrap');
  if (processWrap) processObserver.observe(processWrap);

  /* ── Value pills hover tracking ── */
  const pills = aboutSection.querySelectorAll('.value-pill');
  pills.forEach(pill => {
    pill.addEventListener('mouseenter', () => {
      pill.style.borderColor = 'rgba(192,160,98,0.4)';
      pill.style.background  = 'rgba(192,160,98,0.05)';
    });
    pill.addEventListener('mouseleave', () => {
      pill.style.borderColor = '';
      pill.style.background  = '';
    });
  });

  /* ── Badge spin on hover ── */
  const badge = aboutSection.querySelector('.about-badge');
  if (badge) {
    badge.addEventListener('mouseenter', () => {
      badge.style.transform = 'scale(1.08) rotate(5deg)';
      badge.style.transition = 'transform 0.4s ease';
    });
    badge.addEventListener('mouseleave', () => {
      badge.style.transform = '';
    });
  }
}


/* ═══════════════════════════════════════════
   10. INIT — Bootstrap All Modules
═══════════════════════════════════════════ */
function init() {
  navInit();
  themeToggle();
  heroAnimations();
  aboutInit();
  servicesHover();
  galleryFilter();
  statsCountUp();
  testimonialsSlider();
  bentoReviewsRotation();
  partnershipsCarousel();
  bookingForm();
  revealOnScroll();

  console.log('%c✦ Trailors — Bespoke Tailoring Loaded', 'color: #c0a062; font-family: serif; font-size: 14px;');
}

// Run after DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}