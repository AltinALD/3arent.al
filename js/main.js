/**
 * JOY RENT A CAR — Main JavaScript
 * Premium car rental website functionality
 */

const JOY_LOGO = 'assets/images/logo.svg';

function wikiCarImage(fileName) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName)}?width=800`;
}

const CARS_DATA = [
  { id: 1, name: 'Skoda Fabia', category: 'economy', transmission: 'Manual', fuel: 'Petrol', seats: 5, price: 22, available: true, image: wikiCarImage('2018 Skoda Fabia (NJ MY18.5) 81TSI hatchback (2018-10-01) 01.jpg') },
  { id: 2, name: 'Opel Corsa', category: 'economy', transmission: 'Manual', fuel: 'Petrol', seats: 5, price: 20, available: true, image: wikiCarImage('Opel Corsa F (2019 - 2022) (52052976136).jpg') },
  { id: 3, name: 'Skoda Octavia', category: 'sedan', transmission: 'Automatic', fuel: 'Diesel', seats: 5, price: 32, available: true, image: wikiCarImage('2020 Skoda Octavia SE L First Edition TDi Estate 2.0 Front.jpg') },
  { id: 4, name: 'Opel Astra', category: 'sedan', transmission: 'Automatic', fuel: 'Diesel', seats: 5, price: 30, available: true, image: wikiCarImage('Opel Astra L Sports Tourer Leonberg 2022 1X7A0421.jpg') },
  { id: 5, name: 'Volkswagen Polo', category: 'economy', transmission: 'Manual', fuel: 'Petrol', seats: 5, price: 25, available: true, image: wikiCarImage('2018 Volkswagen Polo 1.6 MSi Trendline (Brazil, front).jpg') },
  { id: 6, name: 'Opel Mokka', category: 'suv', transmission: 'Automatic', fuel: 'Petrol', seats: 5, price: 38, available: false, image: wikiCarImage('2021 Opel Mokka-e front view.jpg') },
  { id: 7, name: 'Renault Clio', category: 'economy', transmission: 'Manual', fuel: 'Petrol', seats: 5, price: 23, available: true, image: wikiCarImage('2019 Renault Clio Iconic Front.jpg') },
  { id: 8, name: 'Dacia Duster', category: 'suv', transmission: 'Manual', fuel: 'Diesel', seats: 5, price: 35, available: true, image: wikiCarImage('2024 Dacia Duster front.jpg') },
  { id: 9, name: 'Skoda Superb', category: 'luxury', transmission: 'Automatic', fuel: 'Diesel', seats: 5, price: 45, available: true, image: wikiCarImage('2022 Skoda Superb SE L 2.0 TDI (Front).jpg') },
  { id: 10, name: 'Ford Focus', category: 'sedan', transmission: 'Manual', fuel: 'Petrol', seats: 5, price: 28, available: true, image: wikiCarImage('Ford Focus 1.0 EcoBoost (2019) (52100795117).jpg') }
];

const TESTIMONIALS = [
  {
    text: 'Exceptional service from start to finish. Our Skoda Octavia was clean and waiting at the airport when we landed.',
    author: 'Marco Bianchi',
    role: 'Business Traveler, Italy',
    rating: 5
  },
  {
    text: 'Best car rental experience in the Balkans. Professional team, fair prices, and a stunning fleet.',
    author: 'Sarah Mitchell',
    role: 'Tourist, United Kingdom',
    rating: 5
  },
  {
    text: 'Booked via WhatsApp in minutes. The Dacia Duster was perfect for our family trip around North Macedonia.',
    author: 'Nikola Petrović',
    role: 'Local Client, Serbia',
    rating: 5
  },
  {
    text: '24/7 support saved our trip when we needed a late return. Truly premium service.',
    author: 'Elena Kostova',
    role: 'Airport Traveler, Bulgaria',
    rating: 5
  }
];

const GALLERY_IMAGES = CARS_DATA.map(c => c.image.replace('width=800', 'width=600'));

/* --- State --- */
let currentFilter = 'all';
let currentSlide = 0;
let selectedModalCar = null;
let slideInterval = null;

/* --- DOM Ready --- */
document.addEventListener('DOMContentLoaded', init);

function init() {
  hideLoader();
  initNavbar();
  initTheme();
  initMobileMenu();
  renderCars(CARS_DATA);
  populateCarSelect();
  initFilters();
  initBookingForm();
  initModal();
  initTestimonials();
  initGallery();
  initScrollReveal();
  initCounters();
  initLiveCarsCounter();
  setMinDates();
}

/* --- Page Loader --- */
function hideLoader() {
  const loader = document.getElementById('page-loader');
  setTimeout(() => loader?.classList.add('hidden'), 2000);
}

/* --- Navbar --- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 50);
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('nav-links')?.classList.remove('open');
      document.getElementById('hamburger')?.classList.remove('active');
    });
  });
}

/* --- Theme Toggle --- */
function initTheme() {
  const toggle = document.getElementById('theme-toggle');
  const html = document.documentElement;
  const saved = localStorage.getItem('joy-theme') || 'dark';
  html.setAttribute('data-theme', saved);
  updateThemeIcon(saved);

  toggle?.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('joy-theme', next);
    updateThemeIcon(next);
  });
}

function updateThemeIcon(theme) {
  const icon = document.querySelector('#theme-toggle i');
  if (icon) {
    icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  }
}

/* --- Mobile Menu --- */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks?.classList.toggle('open');
    const expanded = hamburger.classList.contains('active');
    hamburger.setAttribute('aria-expanded', expanded);
  });
}

/* --- Render Cars --- */
function renderCars(cars) {
  const grid = document.getElementById('cars-grid');
  if (!grid) return;

  if (cars.length === 0) {
    grid.innerHTML = '<p style="text-align:center;color:var(--text-muted);grid-column:1/-1;">No vehicles match this filter.</p>';
    return;
  }

  grid.innerHTML = cars.map((car, i) => `
    <article class="car-card ${car.available ? '' : 'unavailable'}" style="animation-delay:${i * 0.08}s" data-id="${car.id}">
      <div class="car-image-wrap">
        <img class="car-photo" src="${car.image}" alt="${car.name}" loading="lazy">
        <img class="car-card-logo" src="${JOY_LOGO}" alt="" width="120" height="29">
        <span class="car-badge ${car.available ? 'available' : 'unavailable'}">
          ${car.available ? 'Available' : 'Booked'}
        </span>
      </div>
      <div class="car-body">
        <h3 class="car-name">${car.name}</h3>
        <div class="car-specs">
          <span><i class="fas fa-cog"></i> ${car.transmission}</span>
          <span><i class="fas fa-gas-pump"></i> ${car.fuel}</span>
          <span><i class="fas fa-users"></i> ${car.seats} Seats</span>
        </div>
        <div class="car-footer">
          <div class="car-price">€${car.price}<small>/day</small></div>
          <button class="btn btn-primary" data-book-car="${car.id}" ${!car.available ? 'disabled' : ''}>
            Book Now
          </button>
        </div>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('[data-book-car]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.bookCar, 10);
      openBookingModal(id);
    });
  });
}

/* --- Car Filters --- */
function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      const filtered = currentFilter === 'all'
        ? CARS_DATA
        : CARS_DATA.filter(c => c.category === currentFilter);
      renderCars(filtered);
    });
  });
}

/* --- Car Select Dropdown --- */
function populateCarSelect() {
  const select = document.getElementById('car-select');
  if (!select) return;

  CARS_DATA.filter(c => c.available).forEach(car => {
    const opt = document.createElement('option');
    opt.value = car.id;
    opt.textContent = `${car.name} — €${car.price}/day`;
    select.appendChild(opt);
  });

  select.addEventListener('change', updateBookingSummary);
}

/* --- Booking Form & Validation --- */
function initBookingForm() {
  const form = document.getElementById('booking-form');
  const fields = ['pickup-location', 'return-location', 'pickup-date', 'return-date', 'car-select', 'full-name', 'phone', 'email'];

  fields.forEach(id => {
    document.getElementById(id)?.addEventListener('input', updateBookingSummary);
    document.getElementById(id)?.addEventListener('change', updateBookingSummary);
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(form)) return;

    const car = CARS_DATA.find(c => c.id === parseInt(form.carSelect.value, 10));
    const days = getRentalDays(form.pickupDate.value, form.returnDate.value);
    showSuccessPopup(
      `Your ${car?.name || 'vehicle'} is reserved for ${days} day(s). We'll contact you shortly at ${form.email.value}.`
    );
    form.reset();
    document.getElementById('pickup-location').value = 'Skopje International Airport, Skopje, North Macedonia 1000';
    document.getElementById('return-location').value = 'Skopje International Airport, Skopje, North Macedonia 1000';
    updateBookingSummary();
  });
}

function validateForm(form) {
  let valid = true;
  const rules = {
    pickupLocation: { required: true, min: 3 },
    returnLocation: { required: true, min: 3 },
    pickupDate: { required: true, type: 'date' },
    returnDate: { required: true, type: 'date', after: 'pickupDate' },
    carSelect: { required: true },
    fullName: { required: true, min: 2 },
    phone: { required: true, pattern: /^[\d\s+()-]{8,}$/ },
    email: { required: true, type: 'email' }
  };

  clearErrors(form);

  for (const [name, rule] of Object.entries(rules)) {
    const input = form.elements[name];
    if (!input) continue;
    const value = input.value.trim();
    let error = '';

    if (rule.required && !value) error = 'This field is required.';
    else if (rule.min && value.length < rule.min) error = `Minimum ${rule.min} characters.`;
    else if (rule.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Enter a valid email.';
    else if (rule.pattern && !rule.pattern.test(value)) error = 'Enter a valid phone number.';
    else if (rule.type === 'date' && value) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (new Date(value) < today) error = 'Date cannot be in the past.';
    }
    else if (rule.after && form.elements[rule.after]?.value) {
      if (new Date(value) <= new Date(form.elements[rule.after].value)) {
        error = 'Return date must be after pickup date.';
      }
    }

    if (error) {
      valid = false;
      showFieldError(input, error);
    }
  }

  return valid;
}

function showFieldError(input, msg) {
  input.classList.add('error');
  const err = document.createElement('span');
  err.className = 'error-msg';
  err.textContent = msg;
  input.parentElement?.appendChild(err);
}

function clearErrors(form) {
  form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
  form.querySelectorAll('.error-msg').forEach(el => el.remove());
}

/* --- Dynamic Booking Summary --- */
function updateBookingSummary() {
  const summary = document.getElementById('booking-summary');
  if (!summary) return;

  const pickup = document.getElementById('pickup-location')?.value;
  const ret = document.getElementById('return-location')?.value;
  const pickupDate = document.getElementById('pickup-date')?.value;
  const returnDate = document.getElementById('return-date')?.value;
  const carId = document.getElementById('car-select')?.value;
  const name = document.getElementById('full-name')?.value;

  if (!pickupDate || !returnDate || !carId) {
    summary.innerHTML = '<h4>Booking Summary</h4><p class="summary-empty">Fill in the form to see your summary.</p>';
    return;
  }

  const car = CARS_DATA.find(c => c.id === parseInt(carId, 10));
  const days = getRentalDays(pickupDate, returnDate);
  const total = car ? car.price * days : 0;

  summary.innerHTML = `
    <h4>Booking Summary</h4>
    <div class="summary-row"><span>Vehicle</span><span>${car?.name || '—'}</span></div>
    <div class="summary-row"><span>Pickup</span><span>${pickup || '—'}</span></div>
    <div class="summary-row"><span>Return</span><span>${ret || '—'}</span></div>
    <div class="summary-row"><span>Dates</span><span>${formatDate(pickupDate)} → ${formatDate(returnDate)}</span></div>
    <div class="summary-row"><span>Duration</span><span>${days} day(s)</span></div>
    ${name ? `<div class="summary-row"><span>Guest</span><span>${name}</span></div>` : ''}
    <div class="summary-row summary-total"><span>Estimated Total</span><span>€${total}</span></div>
  `;
}

function getRentalDays(start, end) {
  const diff = new Date(end) - new Date(start);
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  return days > 0 ? days : 1;
}

function formatDate(str) {
  return new Date(str).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function setMinDates() {
  const today = new Date().toISOString().split('T')[0];
  ['pickup-date', 'return-date', 'modal-pickup', 'modal-return'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.min = today;
  });
}

/* --- Booking Modal --- */
function initModal() {
  document.querySelectorAll('[data-close-modal]').forEach(el => {
    el.addEventListener('click', closeBookingModal);
  });

  document.getElementById('modal-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('modal-name');
    const phone = document.getElementById('modal-phone');
    const pickup = document.getElementById('modal-pickup');
    const ret = document.getElementById('modal-return');

    if (!name?.value.trim() || !phone?.value.trim() || !pickup?.value || !ret?.value) {
      alert('Please fill in all fields.');
      return;
    }
    if (new Date(ret.value) <= new Date(pickup.value)) {
      alert('Return date must be after pickup date.');
      return;
    }

    const car = CARS_DATA.find(c => c.id === selectedModalCar);
    const days = getRentalDays(pickup.value, ret.value);
    closeBookingModal();
    showSuccessPopup(
      `Your ${car?.name} is reserved for ${days} day(s). We'll call you at ${phone.value} to confirm.`
    );
    e.target.reset();
  });

  document.getElementById('success-close')?.addEventListener('click', () => {
    document.getElementById('success-popup')?.classList.remove('open');
  });
}

function openBookingModal(carId) {
  selectedModalCar = carId;
  const car = CARS_DATA.find(c => c.id === carId);
  document.getElementById('modal-car-name').textContent = car ? `${car.name} — €${car.price}/day` : '';
  document.getElementById('booking-modal')?.classList.add('open');
  document.body.style.overflow = 'hidden';

  const select = document.getElementById('car-select');
  if (select) select.value = carId;
  updateBookingSummary();
}

function closeBookingModal() {
  document.getElementById('booking-modal')?.classList.remove('open');
  document.body.style.overflow = '';
}

/* --- Success Popup --- */
function showSuccessPopup(message) {
  const popup = document.getElementById('success-popup');
  const msgEl = document.getElementById('success-message');
  if (msgEl) msgEl.textContent = message;
  popup?.classList.add('open');
}

/* --- Testimonials Slider --- */
function initTestimonials() {
  const slider = document.getElementById('testimonial-slider');
  const dotsContainer = document.getElementById('slider-dots');
  if (!slider) return;

  slider.innerHTML = TESTIMONIALS.map((t, i) => `
    <div class="testimonial-slide ${i === 0 ? 'active' : ''}" data-index="${i}">
      <div class="testimonial-stars">${'★'.repeat(t.rating)}</div>
      <p class="testimonial-text">"${t.text}"</p>
      <p class="testimonial-author">${t.author}</p>
      <p class="testimonial-role">${t.role}</p>
    </div>
  `).join('');

  dotsContainer.innerHTML = TESTIMONIALS.map((_, i) =>
    `<button class="slider-dot ${i === 0 ? 'active' : ''}" data-slide="${i}" aria-label="Slide ${i + 1}"></button>`
  ).join('');

  document.getElementById('prev-slide')?.addEventListener('click', () => goToSlide(currentSlide - 1));
  document.getElementById('next-slide')?.addEventListener('click', () => goToSlide(currentSlide + 1));
  dotsContainer.querySelectorAll('.slider-dot').forEach(dot => {
    dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.slide, 10)));
  });

  slideInterval = setInterval(() => goToSlide(currentSlide + 1), 6000);
  slider.addEventListener('mouseenter', () => clearInterval(slideInterval));
  slider.addEventListener('mouseleave', () => {
    slideInterval = setInterval(() => goToSlide(currentSlide + 1), 6000);
  });
}

function goToSlide(index) {
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.slider-dot');
  if (!slides.length) return;

  currentSlide = ((index % slides.length) + slides.length) % slides.length;

  slides.forEach((s, i) => s.classList.toggle('active', i === currentSlide));
  dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}

/* --- Gallery --- */
function initGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  grid.innerHTML = CARS_DATA.map((car) => `
    <a class="gallery-item" href="https://www.instagram.com/jooyrentacar/" target="_blank" rel="noopener" aria-label="View ${car.name} on Instagram">
      <img src="${car.image.replace('width=800', 'width=600')}" alt="${car.name}" loading="lazy">
      <img class="gallery-logo" src="${JOY_LOGO}" alt="" width="90" height="22">
      <div class="gallery-overlay"><i class="fab fa-instagram"></i></div>
    </a>
  `).join('');
}

/* --- Scroll Reveal --- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => observer.observe(el));
}

/* --- Animated Counters --- */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => {
    if (c.id !== 'cars-today') observer.observe(c);
  });
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target.toLocaleString();
  }
  requestAnimationFrame(update);
}

/* --- Live Cars Available Counter --- */
function initLiveCarsCounter() {
  const el = document.getElementById('cars-today');
  if (!el) return;

  const available = CARS_DATA.filter(c => c.available).length;
  el.dataset.target = available;

  setInterval(() => {
    const fluctuation = Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0;
    const count = Math.max(1, available + fluctuation);
    el.textContent = count;
    el.style.transform = 'scale(1.1)';
    setTimeout(() => { el.style.transform = ''; }, 200);
  }, 8000);

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      animateCounter(el);
      observer.disconnect();
    }
  }, { threshold: 0.5 });
  observer.observe(el);
}
