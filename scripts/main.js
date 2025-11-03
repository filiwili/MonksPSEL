// JS

//MOBILE MENU
function setupMobileMenu() {
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
  const backContainer = document.querySelector('.back-container');
  const mobileCategories = document.querySelectorAll('.mobile-categories a');

  function openMenu() {
    if (mobileMenuToggle) {
      mobileMenuToggle.classList.add('active');
      mobileMenuToggle.setAttribute('aria-expanded', 'true');
      mobileMenuToggle.setAttribute('aria-label', 'Fechar menu de categorias');
      
      const spans = mobileMenuToggle.querySelectorAll('span');
      if (spans[0]) spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
      if (spans[1]) spans[1].style.opacity = '0';
      if (spans[2]) spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
    }
    
    if (mobileMenuOverlay) mobileMenuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    if (mobileMenuToggle) {
      mobileMenuToggle.classList.remove('active');
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
      mobileMenuToggle.setAttribute('aria-label', 'Abrir menu de categorias');
      
      const spans = mobileMenuToggle.querySelectorAll('span');
      if (spans[0]) spans[0].style.transform = 'none';
      if (spans[1]) spans[1].style.opacity = '1';
      if (spans[2]) spans[2].style.transform = 'none';
    }
    
    if (mobileMenuOverlay) mobileMenuOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (mobileMenuToggle && mobileMenuOverlay) {
    mobileMenuToggle.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      isExpanded ? closeMenu() : openMenu();
    });

    if (backContainer) {
      backContainer.addEventListener('click', closeMenu);
      backContainer.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          closeMenu();
        }
      });
    }

    mobileCategories.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 1024) closeMenu();
      });
    });

    document.addEventListener('click', (e) => {
      if (window.innerWidth < 1024 && 
          mobileMenuOverlay.classList.contains('active') &&
          !mobileMenuOverlay.contains(e.target) && 
          !mobileMenuToggle.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenuOverlay.classList.contains('active')) {
        closeMenu();
      }
    });
  }

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024 && mobileMenuOverlay && mobileMenuOverlay.classList.contains('active')) {
      closeMenu();
    }
  });
}

// FORMS
function setupFormValidation() {
  const form = document.getElementById("secure-form");
  if (!form) return;

  const num1 = document.getElementById("num1");
  const num2 = document.getElementById("num2");
  const answer = document.getElementById("answer");
  const message = document.getElementById("validation-message");

  const n1 = Math.floor(Math.random() * 900) + 100;
  const n2 = Math.floor(Math.random() * 900) + 100;
  const correctSum = n1 + n2;

  if (num1) num1.textContent = n1;
  if (num2) num2.textContent = n2;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (parseInt(answer.value) === correctSum) {
      if (message) {
        message.textContent = "✅ Resposta correta!";
        message.className = "correct";
      }
      console.log("Formulário validado com sucesso!");
    } else {
      if (message) {
        message.textContent = "❌ Resposta incorreta. Tente novamente.";
        message.className = "incorrect";
      }
    }
  });
}

// SCROLL
function setupScrollAnimations() {
  const fadeElements = document.querySelectorAll(".fade-in");

  const observer = new IntersectionObserver((entries, observerInstance) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observerInstance.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  fadeElements.forEach(el => observer.observe(el));
}

// SMOOTH SCROLL
function setupSmoothScroll() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const offsetTop = targetElement.offsetTop - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  });
}

//  TAG INTERACTIONS 
function setupTagInteractions() {
  const tags = document.querySelectorAll('.tag');
  
  tags.forEach(tag => {
    tag.addEventListener('click', function() {
      console.log('Tag clicked:', this.textContent);
    });
  });
}

// NAVBAR SCROLL BEHAVIOR
function setupNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  const heroSection = document.getElementById('hero');
  let lastScrollY = window.scrollY;
  let ticking = false;

  function updateNavbarBackground() {
    if (!heroSection) return;
    
    const heroRect = heroSection.getBoundingClientRect();
    const isInHero = heroRect.top >= 0 && heroRect.bottom <= window.innerHeight;
    
    if (isInHero || window.scrollY === 0) {
      document.body.classList.remove('scrolled');
    } else {
      document.body.classList.add('scrolled');
    }
  }

  function updateNavbarScroll() {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      navbar.classList.add('hidden');
    } else {
      navbar.classList.remove('hidden');
    }
    
    updateNavbarBackground();
    lastScrollY = currentScrollY;
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(updateNavbarScroll);
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('scroll', updateNavbarBackground);
  updateNavbarBackground();
}

// TYPING EFFECT
function initTypingEffect() {
  const heroTitle = document.querySelector('.hero-title');
  if (!heroTitle) return;

  const text = heroTitle.textContent;
  heroTitle.textContent = '';
  
  const cursor = document.createElement('span');
  cursor.className = 'typing-cursor';
  
  let i = 0;
  const typeWriter = () => {
    if (i < text.length) {
      heroTitle.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 100);
    } else {
      heroTitle.appendChild(cursor);
    }
  };

  setTimeout(typeWriter, 1000);
}

//  INITIALIZATION 
document.addEventListener('DOMContentLoaded', function() {
  setupMobileMenu();
  setupFormValidation();
  setupScrollAnimations();
  setupSmoothScroll();
  setupTagInteractions();
  setupNavbarScroll();
  initTypingEffect();
});