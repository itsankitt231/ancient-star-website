
  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Testimonial dots
  const dots = document.querySelectorAll('.t-dot');
  const testimonials = [
    {
      quote: "Pt. Rajan ji's Kundali reading was extraordinarily accurate. He predicted my career transition down to the month. Ancient Star Astrology is a rare gem — deeply rooted in authentic Vedic tradition.",
      author: "Amar Singh",
      role: "Business Owner, Lucknow"
    },
    {
      quote: "I consulted for Vastu corrections on my new shop. Within three months of implementing the changes, my business turnover doubled. Pt. Rajan ji's guidance is truly life-changing.",
      author: "Priya Sharma",
      role: "Entrepreneur, Gorakhpur"
    },
    {
      quote: "The Hastrekha reading opened my eyes to patterns I had been living unconsciously. Understanding my life path number through numerology brought tremendous clarity and peace.",
      author: "Dr. Vikram Tiwari",
      role: "Physician, Greater Noida"
    }
  ];

  let currentTestimonial = 0;

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      currentTestimonial = i;
      updateTestimonial();
    });
  });

  function updateTestimonial() {
    const t = testimonials[currentTestimonial];
    const card = document.querySelector('.testimonial-content');
    card.style.opacity = '0';
    setTimeout(() => {
      card.querySelector('blockquote').textContent = `"${t.quote}"`;
      card.querySelector('.testimonial-author').textContent = t.author;
      card.querySelector('.testimonial-role').textContent = t.role;
      card.style.opacity = '1';
    }, 200);
    dots.forEach((d, i) => d.classList.toggle('active', i === currentTestimonial));
  }

  document.querySelector('.testimonial-content').style.transition = 'opacity 0.3s';

  setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    updateTestimonial();
  }, 5000);

  // Scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeUp 0.7s ease forwards';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.service-card, .update-card, .count-item, .stat-item').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });

  // Swiper Initialization
  const updatesSwiper = new Swiper('.updates-swiper', {
    slidesPerView: 1,
    spaceBetween: 28,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
      },
      900: {
        slidesPerView: 3,
      }
    }
  });

