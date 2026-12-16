// Portfolio interactions - deliberately kept simple and beginner-friendly.
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');
const themeToggle = document.querySelector('.theme-toggle');
const backTop = document.querySelector('.back-top');

menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', open);
});
navItems.forEach(link => link.addEventListener('click', () => navLinks.classList.remove('open')));

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  themeToggle.textContent = document.body.classList.contains('light') ? '☾' : '☼';
});

// Hero typing effect.
const phrase = 'BCA 1st-Year · Full Stack AI Student';
const typing = document.getElementById('typing');
let letter = 0;
function typeText() {
  if (letter < phrase.length) { typing.textContent += phrase.charAt(letter++); setTimeout(typeText, 55); }
}
typeText();

// Reveal sections and highlight the matching navigation link while scrolling.
const reveals = document.querySelectorAll('.reveal');
const sections = document.querySelectorAll('main section[id], header[id]');
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) entry.target.classList.add('visible');
}), { threshold: 0.12 });
reveals.forEach(item => observer.observe(item));

const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  navItems.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
}), { rootMargin: '-40% 0px -52% 0px' });
sections.forEach(section => sectionObserver.observe(section));

window.addEventListener('scroll', () => backTop.classList.toggle('show', window.scrollY > 550));
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Achievement category filter.
const tabs = document.querySelectorAll('.tab');
const achievementCards = document.querySelectorAll('.achievement-card');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(item => item.classList.remove('active'));
  tab.classList.add('active');
  const category = tab.dataset.filter;
  achievementCards.forEach(card => {
    card.style.display = category === 'all' || card.dataset.category === category ? 'flex' : 'none';
  });
}));

// Certificate placeholder preview.
const modal = document.getElementById('certificateModal');
document.querySelectorAll('.cert-button').forEach(button => button.addEventListener('click', () => {
  modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
}));
document.querySelector('.modal-close').addEventListener('click', closeModal);
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
function closeModal() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); }

// Front-end validation only: this form does not send data to a server.
const form = document.getElementById('contactForm');
const formStatus = document.querySelector('.form-status');
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.checkValidity()) { formStatus.textContent = 'Please complete every field with a valid email address.'; return; }
  formStatus.textContent = 'This demo form is ready, but needs a backend or form service to send messages.';
});
