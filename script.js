const typingTarget = document.querySelector('.typing');

const typingLines = [
  'Data Administrator // Backend Programmer',
  'SEO Analyst // Aspiring Fullstack Developer',
  'Cyberpunk Portfolio Interface Initialized'
];

let lineIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  if (!typingTarget) return;

  const currentLine = typingLines[lineIndex];

  if (!deleting) {
    charIndex += 1;
    typingTarget.textContent = currentLine.slice(0, charIndex);

    if (charIndex === currentLine.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    charIndex -= 1;
    typingTarget.textContent = currentLine.slice(0, charIndex);

    if (charIndex === 0) {
      deleting = false;
      lineIndex = (lineIndex + 1) % typingLines.length;
    }
  }

  setTimeout(typeLoop, deleting ? 38 : 70);
}

function activateNavHighlight() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav a');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.id;

        navLinks.forEach((link) => {
          const isActive = link.getAttribute('href') === `#${activeId}`;
          link.style.color = isActive ? 'var(--cyan)' : '';
          link.style.textShadow = isActive ? '0 0 12px rgba(0, 255, 255, 0.7)' : '';
        });
      });
    },
    {
      threshold: 0.35,
      rootMargin: '-10% 0px -30% 0px'
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function activateParallaxGlow() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  window.addEventListener('pointermove', (event) => {
    const x = (event.clientX / window.innerWidth) * 100;
    const y = (event.clientY / window.innerHeight) * 100;

    hero.style.background = `
      radial-gradient(circle at ${x}% ${y}%, rgba(0,255,255,0.10), transparent 24%),
      radial-gradient(circle at ${100 - x}% ${100 - y}%, rgba(255,0,255,0.09), transparent 20%),
      linear-gradient(180deg, rgba(6, 10, 20, 0.92), rgba(6, 10, 20, 0.78))
    `;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  typeLoop();
  activateNavHighlight();
  activateParallaxGlow();
});
