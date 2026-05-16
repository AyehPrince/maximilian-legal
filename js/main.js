// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ── MOBILE NAV ──
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.navbar__links');

const overlay = document.createElement('div');
overlay.classList.add('nav-overlay');
document.body.appendChild(overlay);

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
  overlay.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  });
});

overlay.addEventListener('click', () => {
  navToggle.classList.remove('open');
  navLinks.classList.remove('open');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
});

// ── CONTACT FORM ──
// ── CONTACT FORM ──
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = contactForm.querySelector('button[type="submit"]');
  const formWrap = document.querySelector('.contact__form-wrap');

  // Swap form for success message
  formWrap.innerHTML = `
    <div class="form-success">
      <div class="form-success__icon">✓</div>
      <h3>Message Received</h3>
      <p>Thank you for reaching out to Maximilian Legal. A member of our team will be in touch with you shortly.</p>
      <button class="btn btn--ghost" id="formReset">Send Another Message</button>
    </div>
  `;

  // Reset back to form if they click send another
  document.getElementById('formReset').addEventListener('click', () => {
    location.reload();
  });
});

// ── AUTO YEAR ──
document.getElementById('year').textContent = new Date().getFullYear();

// ── SCROLL REVEAL ──
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach(el => revealObserver.observe(el));