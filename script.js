/*
  PORTFOLIO SETTINGS
  Fill these in before publishing. Do not paste passwords or private keys.
  Any link left empty is simply hidden on the page.
*/
const portfolioConfig = {
  email: '', // Example: 'hello@example.com'
  github: 'https://github.com/ezekielnyarku1-beep',
  linkedin: '', // Example: 'https://www.linkedin.com/in/your-name/'
};

const projects = {
  skillmate: {
    category: 'Web application / Marketplace',
    title: 'Skillmate',
    summary: 'A campus-focused services marketplace where students can discover providers, explore services, and coordinate bookings.',
    focus: 'Service discovery, user flows, provider profiles, communication, booking experiences, and responsive interaction design.',
    stack: 'HTML, CSS, JavaScript, Supabase, Vercel.',
    url: 'https://skillmate-six.vercel.app/login.html'
  },
  lucy: {
    category: 'E-commerce / Brand experience',
    title: 'Lucy Perfumes',
    summary: 'A storefront for a perfume brand, balancing visual storytelling with accessible product browsing.',
    focus: 'Brand presentation, responsive merchandising layouts, storefront navigation, and integration planning.',
    stack: 'Web frontend, Firebase integration.',
    url: 'https://lucy-perfumes-ghana.vercel.app/'
  },
  healthwell: {
    category: 'Web application / Information tool',
    title: 'HealthWell',
    summary: 'A safety-oriented symptom-guide prototype designed to help users describe how they feel without presenting unvalidated diagnoses.',
    focus: 'Structured symptom selection, accessible interface patterns, user feedback, and emergency-sign guidance.',
    stack: 'HTML, CSS, JavaScript, Firebase Authentication.',
    url: ''
  },
  bigb: {
    category: 'E-commerce / Custom gifts',
    title: 'Big B Royale',
    summary: 'A custom-gifts storefront and catalogue concept supporting product exploration and WhatsApp-oriented ordering.',
    focus: 'Product categories, catalogue presentation, responsive shopping UI, and clear order paths.',
    stack: 'Next.js, TypeScript, Tailwind CSS.',
    url: ''
  },
  pathfinder: {
    category: 'Web application / Tracking',
    title: 'Pathfinder',
    summary: 'A tracking-system web application created during practical development work.',
    focus: 'Organized information, tracking workflows, and functional web interface design.',
    stack: 'Web technologies.',
    url: ''
  }
};

/* ---------- Header: shadow on scroll ---------- */
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- Mobile menu ---------- */
const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
function setMenu(open) {
  mobileNav.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuButton.addEventListener('click', () => setMenu(mobileNav.hidden));
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !mobileNav.hidden) setMenu(false); });

/* ---------- Project filters ---------- */
const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.project')];
filters.forEach(filter => filter.addEventListener('click', () => {
  filters.forEach(button => {
    const active = button === filter;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  const selected = filter.dataset.filter;
  cards.forEach(card => {
    card.hidden = selected !== 'all' && card.dataset.category !== selected;
    card.classList.add('in');
  });
}));

/* ---------- Case study dialog ---------- */
const caseDialog = document.getElementById('case-dialog');
const dialogLive = document.getElementById('dialog-live');
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
  const item = projects[button.dataset.project];
  if (!item) return;
  document.getElementById('dialog-category').textContent = item.category;
  document.getElementById('dialog-title').textContent = item.title;
  document.getElementById('dialog-summary').textContent = item.summary;
  document.getElementById('dialog-focus').textContent = item.focus;
  document.getElementById('dialog-stack').textContent = item.stack;
  if (item.url) {
    dialogLive.href = item.url;
    dialogLive.hidden = false;
  } else {
    dialogLive.hidden = true;
    dialogLive.removeAttribute('href');
  }
  caseDialog.showModal();
}));
document.querySelector('.case-close').addEventListener('click', () => caseDialog.close());
caseDialog.addEventListener('click', e => { if (e.target === caseDialog) caseDialog.close(); });

/* ---------- Contact links (hidden until configured) ---------- */
function configureExternalLink(id, url) {
  if (!url) return;
  let parsed;
  try { parsed = new URL(url); } catch { return; }
  if (parsed.protocol !== 'https:') return;
  const link = document.getElementById(id);
  link.href = parsed.href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.hidden = false;
}
configureExternalLink('github-link', portfolioConfig.github);
configureExternalLink('linkedin-link', portfolioConfig.linkedin);
if (portfolioConfig.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(portfolioConfig.email)) {
  const emailLink = document.getElementById('email-link');
  emailLink.textContent = portfolioConfig.email;
  emailLink.href = `mailto:${portfolioConfig.email}`;
  emailLink.hidden = false;
}

/* ---------- Footer year + Ghana local time ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
const clock = document.getElementById('clock');
const timeFmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Accra' });
const tick = () => { clock.textContent = timeFmt.format(new Date()); };
tick();
setInterval(tick, 30000);

/* ---------- Scroll reveal ---------- */
const revealEls = document.querySelectorAll('.reveal');
document.querySelectorAll('.hero-title .line').forEach((el, i) => el.style.setProperty('--d', `${i * 0.09}s`));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in'));
}
