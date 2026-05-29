// THEME TOGGLE
const body = document.body;
const track = document.getElementById('toggleTrack');
const saved = localStorage.getItem('theme');

if (saved === 'light') {
  body.classList.add('light');
  if (track) track.classList.add('on');
}

if (track) {
  track.addEventListener('click', () => {
    body.classList.toggle('light');
    track.classList.toggle('on');
    localStorage.setItem('theme', body.classList.contains('light') ? 'light' : 'dark');
  });
}

// TOP HEADER SCROLL EFFECT - changes color when scrolling down
const topHeader = document.getElementById('topHeader');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    topHeader.classList.add('scrolled');
  } else {
    topHeader.classList.remove('scrolled');
  }
});

// FADE IN ON SCROLL
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// MOBILE MENU (for sidebar on mobile)
const mobileBtn = document.getElementById('mobileMenuBtn');
const sidebar = document.getElementById('sidebar');
const mobileNav = document.getElementById('mobileNav');

if (mobileBtn && sidebar) {
  mobileBtn.addEventListener('click', () => {
    sidebar.classList.toggle('active');
  });
}

// Mobile navigation toggle
if (mobileBtn && mobileNav) {
  mobileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mobileNav.classList.toggle('active');
  });
}

// Close mobile nav when clicking a link
document.querySelectorAll('.mobile-nav-link, .sidebar-nav a').forEach(link => {
  link.addEventListener('click', () => {
    sidebar?.classList.remove('active');
    mobileNav?.classList.remove('active');
  });
});

// PROFILE IMAGE MODAL
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');

window.openModal = function(imgSrc) {
  if (modal && modalImg) {
    modal.style.display = 'flex';
    modalImg.src = imgSrc;
    document.body.style.overflow = 'hidden';
  }
}

function closeModal() {
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

if (modal) {
  document.querySelector('.modal-close')?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}

// SCREENSHOT MODAL
const screenshotModal = document.getElementById('screenshotModal');
const fullImageModal = document.getElementById('fullImageModal');
const fullModalImg = document.getElementById('fullModalImage');

window.openScreenshotModal = function() {
  if (screenshotModal) {
    screenshotModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

function closeScreenshotModal() {
  if (screenshotModal) {
    screenshotModal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

window.openFullImage = function(imgSrc) {
  if (fullImageModal && fullModalImg) {
    fullModalImg.src = imgSrc;
    fullImageModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

function closeFullImageModal() {
  if (fullImageModal) {
    fullImageModal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

// Modal close buttons
document.querySelector('.screenshot-modal-close')?.addEventListener('click', closeScreenshotModal);
document.querySelector('.full-image-close')?.addEventListener('click', closeFullImageModal);

if (screenshotModal) {
  screenshotModal.addEventListener('click', (e) => {
    if (e.target === screenshotModal) closeScreenshotModal();
  });
}

if (fullImageModal) {
  fullImageModal.addEventListener('click', (e) => {
    if (e.target === fullImageModal) closeFullImageModal();
  });
}

// ESC key to close modals
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (screenshotModal?.style.display === 'flex') closeScreenshotModal();
    if (fullImageModal?.style.display === 'flex') closeFullImageModal();
    if (modal?.style.display === 'flex') closeModal();
  }
});

// CONTACT FORM
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    contactForm.reset();
  });
}

// ACTIVE NAV LINK ON SCROLL
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.top-nav .nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionBottom = sectionTop + section.offsetHeight;
    if (scrollY >= sectionTop && scrollY < sectionBottom) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// INITIAL CALL TO SET ACTIVE LINK ON PAGE LOAD
setTimeout(() => {
  const scrollEvent = new Event('scroll');
  window.dispatchEvent(scrollEvent);
}, 100);