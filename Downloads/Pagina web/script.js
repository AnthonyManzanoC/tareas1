// Toggle menú
const menuBtn = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
menuBtn.addEventListener('click', () => navMenu.classList.toggle('hidden'));

// Scroll reveal básico
const faders = document.querySelectorAll('.fade-up');
const appearOnScroll = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
      appearOnScroll.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

faders.forEach(el => {
  el.style.animationPlayState = 'paused';
  appearOnScroll.observe(el);
});

// Formulario
document.getElementById('contactForm')
  .addEventListener('submit', e => {
    e.preventDefault();
    alert('¡Gracias! Te responderé pronto.');
    e.target.reset();
  });
