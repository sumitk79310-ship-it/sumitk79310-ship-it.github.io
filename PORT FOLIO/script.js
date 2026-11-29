const roles = ['Aspiring AI Engineer', 'Generative AI Enthusiast', 'Agentic AI Developer', 'Software Developer', 'Tech Explorer'];
const roleNode = document.querySelector('.typed-role');
let roleIndex = 0;
if (roleNode) window.setInterval(() => {
  roleNode.classList.add('role-changing');
  window.setTimeout(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleNode.textContent = roles[roleIndex];
    roleNode.classList.remove('role-changing');
  }, 220);
}, 2600);

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Open navigation');
}));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
document.querySelector('#year').textContent = new Date().getFullYear();

// A quiet constellation adds depth without competing with the content.
const canvas = document.createElement('canvas');
canvas.className = 'particle-canvas';
canvas.setAttribute('aria-hidden', 'true');
document.body.prepend(canvas);
const ctx = canvas.getContext('2d');
let particles = [];
let width = 0;
let height = 0;
let frame = 0;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function resizeCanvas() {
  const scale = Math.min(window.devicePixelRatio || 1, 1.5);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * scale;
  canvas.height = height * scale;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  particles = Array.from({ length: Math.min(46, Math.floor(width / 28)) }, () => ({
    x: Math.random() * width, y: Math.random() * height,
    radius: Math.random() * 1.25 + 0.35, drift: (Math.random() - 0.5) * 0.12,
    phase: Math.random() * Math.PI * 2
  }));
}
function drawParticles() {
  ctx.clearRect(0, 0, width, height);
  particles.forEach((particle) => {
    particle.phase += 0.012;
    if (!reducedMotion) particle.y -= 0.08;
    particle.x += particle.drift;
    if (particle.y < -3) particle.y = height + 3;
    if (particle.x < -3) particle.x = width + 3;
    if (particle.x > width + 3) particle.x = -3;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(133, 204, 255, ${0.16 + (Math.sin(particle.phase) + 1) * 0.12})`;
    ctx.fill();
  });
  if (!reducedMotion) frame = window.requestAnimationFrame(drawParticles);
}
resizeCanvas();
drawParticles();
window.addEventListener('resize', () => {
  resizeCanvas();
  if (reducedMotion) { window.cancelAnimationFrame(frame); drawParticles(); }
}, { passive: true });
