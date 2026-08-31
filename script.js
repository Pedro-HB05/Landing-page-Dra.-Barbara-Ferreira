const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.nav');

function closeMenu(returnFocus = false) {
  menu.classList.remove('open');
  document.body.classList.remove('menu-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menu');
  if (returnFocus) menuButton.focus();
}

menuButton.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  document.body.classList.toggle('menu-open', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
});

document.querySelectorAll('.nav a').forEach((link) => {
  link.addEventListener('click', () => closeMenu());
});

document.querySelector('.brand').addEventListener('click', () => closeMenu());

document.addEventListener('click', (event) => {
  if (!document.body.classList.contains('menu-open')) return;
  if (!menu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && document.body.classList.contains('menu-open')) closeMenu(true);
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 1120) {
    closeMenu();
  }
});

const cards = [...document.querySelectorAll('.review-card')];
const track = document.querySelector('.review-track');
const dotsContainer = document.querySelector('.dots');
let currentReview = 0;
let autoPlay;

cards.forEach((_, index) => {
  const dot = document.createElement('button');
  dot.className = `dot${index === 0 ? ' active' : ''}`;
  dot.type = 'button';
  dot.setAttribute('aria-label', `Mostrar avaliação ${index + 1}`);
  dot.addEventListener('click', () => showReview(index));
  dotsContainer.appendChild(dot);
});

function showReview(index) {
  currentReview = (index + cards.length) % cards.length;
  track.style.transform = `translateX(-${currentReview * 100}%)`;
  document.querySelectorAll('.dot').forEach((dot, dotIndex) => {
    dot.classList.toggle('active', dotIndex === currentReview);
  });
  resetAutoPlay();
}

function resetAutoPlay() {
  clearInterval(autoPlay);
  autoPlay = setInterval(() => showReview(currentReview + 1), 6500);
}

document.querySelector('.prev').addEventListener('click', () => showReview(currentReview - 1));
document.querySelector('.next').addEventListener('click', () => showReview(currentReview + 1));
resetAutoPlay();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
document.getElementById('year').textContent = new Date().getFullYear();

const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');

document.querySelectorAll('.gallery-item').forEach((item) => {
  item.addEventListener('click', () => {
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = item.dataset.alt;
    lightbox.showModal();
  });
});

document.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});
