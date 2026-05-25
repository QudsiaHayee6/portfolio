/* script.js
   Controls:
   - Mobile nav toggle (multiple navs on pages)
   - Back-to-top button(s)
   - Contact form client-side validation
   - Simple slideshow for projects
*/

/* ---------- NAVIGATION TOGGLE (works with multiple toggles/menus) ---------- */
document.querySelectorAll('.menu-toggle').forEach(btn => {
  btn.addEventListener('click', (e) => {
    // find the matching nav list in the same header (simpler than relying on ids)
    const header = e.currentTarget.closest('.navbar');
    const nav = header.querySelector('.nav-links');
    const expanded = nav.classList.toggle('active');
    e.currentTarget.setAttribute('aria-expanded', expanded ? 'true' : 'false');
  });
});

/* ---------- BACK TO TOP (shows/hides a button for each page instance) ---------- */
const showBackToTop = () => {
  const show = window.scrollY > 300;
  document.querySelectorAll('[id^="backToTop"]').forEach(btn => {
    btn.style.display = show ? 'block' : 'none';
  });
};

window.addEventListener('scroll', showBackToTop);
window.addEventListener('load', showBackToTop);

document.querySelectorAll('[id^="backToTop"]').forEach(btn => {
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

/* ---------- CONTACT FORM VALIDATION ---------- */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (ev) => {
    ev.preventDefault();
    // fields
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    // error spans
    const errName = document.getElementById('error-name');
    const errEmail = document.getElementById('error-email');
    const errMessage = document.getElementById('error-message');
    const formStatus = document.getElementById('formStatus');

    // reset
    errName.textContent = '';
    errEmail.textContent = '';
    errMessage.textContent = '';
    formStatus.textContent = '';

    let valid = true;

    if (!name.value.trim()) {
      errName.textContent = 'Please enter your name.';
      valid = false;
    }

    if (!email.value.trim()) {
      errEmail.textContent = 'Please enter your email.';
      valid = false;
    } else {
      // basic email regex (client-side only)
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(email.value.trim())) {
        errEmail.textContent = 'Please enter a valid email address.';
        valid = false;
      }
    }

    if (!message.value.trim()) {
      errMessage.textContent = 'Please write a message.';
      valid = false;
    }

    if (!valid) {
      formStatus.textContent = 'Please fix the errors above and try again.';
      formStatus.style.color = '#ffb4b4';
      return;
    }

    formStatus.style.color = '#b9f5d0';
    formStatus.textContent = 'Thanks! Your message is ready to be sent. (Form is currently client-side only.)';

    
  });
}

/* ---------- SIMPLE SLIDESHOW (projects) ---------- */
(function () {
  const slidesContainer = document.getElementById('slides');
  if (!slidesContainer) return;

  const slides = slidesContainer.querySelectorAll('img');
  let index = 0;
  const total = slides.length;

  // place images side-by-side via CSS flex, so translateX works
  const moveTo = (i) => {
    slidesContainer.style.transform = `translateX(-${i * 100}%)`;
  };

  document.getElementById('prevSlide').addEventListener('click', () => {
    index = (index - 1 + total) % total;
    moveTo(index);
  });

  document.getElementById('nextSlide').addEventListener('click', () => {
    index = (index + 1) % total;
    moveTo(index);
  });

  // auto-advance every 4.5s
  let auto = setInterval(() => {
    index = (index + 1) % total;
    moveTo(index);
  }, 4500);

  // pause on hover
  slidesContainer.addEventListener('mouseenter', () => clearInterval(auto));
  slidesContainer.addEventListener('mouseleave', () => {
    auto = setInterval(() => {
      index = (index + 1) % total;
      moveTo(index);
    }, 4500);
  });
})();
