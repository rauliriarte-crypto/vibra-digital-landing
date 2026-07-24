const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const glow = document.querySelector('.cursor-glow');

window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 20));

toggle.addEventListener('click', () => {
  const open = toggle.classList.toggle('active');
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  toggle.classList.remove('active'); nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
}));

window.addEventListener('pointermove', event => {
  glow.style.transform = `translate(${event.clientX - 210}px, ${event.clientY - 210}px)`;
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const message = event.currentTarget.querySelector('.form-message');
  message.textContent = 'Gracias. Tu marca ya dio el primer paso para encontrar su frecuencia.';
  event.currentTarget.reset();
});

// Animated frequency field in the hero.
const canvas = document.getElementById('frequencyCanvas');
const ctx = canvas.getContext('2d');
let width = 0, height = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), time = 0;

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  width = rect.width; height = rect.height;
  canvas.width = width * dpr; canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function wave(yBase, amplitude, frequency, speed, color, opacity, thickness = 1) {
  ctx.beginPath();
  for (let x = -20; x <= width + 20; x += 4) {
    const envelope = Math.sin((x / width) * Math.PI);
    const y = yBase + Math.sin(x * frequency + time * speed) * amplitude * envelope
      + Math.sin(x * frequency * .43 - time * speed * .6) * amplitude * .35;
    x === -20 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.strokeStyle = color.replace('ALPHA', opacity);
  ctx.lineWidth = thickness;
  ctx.stroke();
}

function draw() {
  ctx.clearRect(0, 0, width, height);
  const grad = ctx.createRadialGradient(width * .55, height * .45, 0, width * .55, height * .45, width * .65);
  grad.addColorStop(0, 'rgba(18,22,32,.08)'); grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad; ctx.fillRect(0,0,width,height);

  for (let i = 0; i < 18; i++) {
    const p = i / 17;
    wave(height * (.28 + p * .43), 40 + p * 42, .018 + p * .004, 1.05 + p * .25,
      i < 9 ? 'rgba(0,157,255,ALPHA)' : 'rgba(255,106,0,ALPHA)', .08 + Math.abs(.5-p)*.09, i === 8 || i === 9 ? 1.6 : .7);
  }

  // Vertical scan particles
  for (let i = 0; i < 42; i++) {
    const x = (i * 79.2 + time * 8) % (width + 60) - 30;
    const y = height * .52 + Math.sin(i * 1.7 + time) * height * .23;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255,106,0,.45)' : 'rgba(0,157,255,.35)';
    ctx.beginPath(); ctx.arc(x, y, i % 5 === 0 ? 1.5 : .8, 0, Math.PI * 2); ctx.fill();
  }
  time += .012;
  requestAnimationFrame(draw);
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) draw(); else draw();
