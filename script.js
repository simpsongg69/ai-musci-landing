// Smooth scroll
document.addEventListener('click', function(e) {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href');
  if (!id || id === '#') return;
  const el = document.querySelector(id);
  if (el) {
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

// FAQ toggle
document.querySelectorAll('.qa .question').forEach(q => {
  q.addEventListener('click', () => {
    q.parentElement.classList.toggle('active');
  });
});

// Particles
const bg = document.getElementById('background');
for (let i = 0; i < 80; i++) {
  const p = document.createElement('div');
  p.classList.add('particle');
  const size = Math.random() * 2 + 0.5;
  p.style.width = `${size}px`;
  p.style.height = `${size}px`;
  p.style.left = `${Math.random() * 100}%`;
  p.style.top = `${Math.random() * 100}%`;
  p.style.animationDuration = `${8 + Math.random() * 10}s`;
  p.style.animationDelay = `${Math.random() * 6}s`;
  bg.appendChild(p);
}

// Neon logo
const logo = document.getElementById('neon-logo');
logo.innerHTML = `
<defs>
  <radialGradient id="g" cx="50%" cy="50%" r="50%">
    <stop offset="0%" stop-color="#67e8f9" stop-opacity=".8"/>
    <stop offset="70%" stop-color="#22d3ee" stop-opacity=".25"/>
    <stop offset="100%" stop-color="transparent"/>
  </radialGradient>
</defs>
<circle cx="100" cy="100" r="70" fill="url(#g)" stroke="#22d3ee" stroke-width="1.5"/>
<path d="M20 100 Q 40 80, 60 100 T 100 100 T 140 100 T 180 100" fill="none" stroke="#67e8f9" stroke-width="2" stroke-linecap="round">
  <animate attributeName="d" dur="6s" repeatCount="indefinite" values="
    M20 100 Q 40 80, 60 100 T 100 100 T 140 100 T 180 100;
    M20 100 Q 40 120, 60 100 T 100 100 T 140 100 T 180 100;
    M20 100 Q 40 80, 60 100 T 100 100 T 140 100 T 180 100
  " />
</path>
`;

// Hero logo parallax
const heroLogo = document.getElementById('neon-logo');
window.addEventListener('scroll', () => {
  const scroll = window.scrollY;
  heroLogo.style.transform = `translateY(${scroll * -0.08}px) scale(${1 + scroll * 0.0008})`;
});
