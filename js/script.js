// Mobile navigation
const button = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  button.setAttribute('aria-expanded', String(open));
  button.textContent = open ? 'Close' : 'Menu';
}

button.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    button.focus();
  }
});
