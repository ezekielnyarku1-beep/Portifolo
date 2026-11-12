/*
  PORTFOLIO SETTINGS
  Fill in the empty strings below before publishing. Do not paste passwords or private keys.
*/
const portfolioConfig = {
  email: '', // Example: 'hello@example.com'
  github: '', // Example: 'https://github.com/your-username'
  linkedin: '', // Example: 'https://www.linkedin.com/in/your-name/'
};

const projects = {
  skillmate: {
    category: 'WEB APPLICATION / MARKETPLACE',
    title: 'Skillmate',
    summary: 'A campus-focused services marketplace where students can discover providers, explore services, and coordinate bookings.',
    focus: 'Service discovery, user flows, provider profiles, communication, booking experiences, and responsive interaction design.',
    stack: 'HTML, CSS, JavaScript, Supabase, Vercel.',
    url: 'https://skillmate-six.vercel.app/login.html'
  },
  lucy: {
    category: 'E-COMMERCE / BRAND EXPERIENCE',
    title: 'Lucy Perfumes',
    summary: 'A storefront for a perfume brand, balancing visual storytelling with accessible product browsing.',
    focus: 'Brand presentation, responsive merchandising layouts, storefront navigation, and integration planning.',
    stack: 'Web frontend, Firebase integration.',
    url: 'https://lucy-perfumes-ghana.vercel.app/'
  },
  healthwell: {
    category: 'WEB APPLICATION / INFORMATION TOOL',
    title: 'HealthWell',
    summary: 'A safety-oriented symptom-guide prototype designed to help users describe how they feel without presenting unvalidated diagnoses.',
    focus: 'Structured symptom selection, accessible interface patterns, user feedback, and emergency-sign guidance.',
    stack: 'HTML, CSS, JavaScript, Firebase Authentication.',
    url: ''
  },
  bigb: {
    category: 'E-COMMERCE / CUSTOM GIFTS',
    title: 'Big B Royale',
    summary: 'A custom-gifts storefront and catalogue concept supporting product exploration and WhatsApp-oriented ordering.',
    focus: 'Product categories, catalogue presentation, responsive shopping UI, and clear order paths.',
    stack: 'Next.js, TypeScript, Tailwind CSS.',
    url: ''
  },
  pathfinder: {
    category: 'WEB APPLICATION / TRACKING',
    title: 'Pathfinder',
    summary: 'A tracking-system web application created during practical development work.',
    focus: 'Organized information, tracking workflows, and functional web interface design.',
    stack: 'Web technologies; add verified stack details.',
    url: ''
  }
};

const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
menuButton.addEventListener('click', () => {
  const isOpening = mobileNav.hidden;
  mobileNav.hidden = !isOpening;
  menuButton.setAttribute('aria-expanded', String(isOpening));
  menuButton.setAttribute('aria-label', isOpening ? 'Close menu' : 'Open menu');
});
mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
  });
});

const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.project-card')];
filters.forEach(filter => filter.addEventListener('click', () => {
  filters.forEach(button => {
    const active = button === filter;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  const selected = filter.dataset.filter;
  cards.forEach(card => { card.hidden = selected !== 'all' && card.dataset.category !== selected; });
}));

const caseDialog = document.getElementById('case-dialog');
const dialogLive = document.getElementById('dialog-live');
const closeDialog = document.querySelector('.close-dialog');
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
closeDialog.addEventListener('click', () => caseDialog.close());
caseDialog.addEventListener('click', event => {
  if (event.target === caseDialog) caseDialog.close();
});

function configureExternalLink(id, url) {
  const link = document.getElementById(id);
  if (!url) {
    link.addEventListener('click', e => e.preventDefault());
    return;
  }
  let parsed;
  try { parsed = new URL(url); } catch { return; }
  if (parsed.protocol !== 'https:') return;
  link.href = parsed.href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  delete link.dataset.unconfigured;
}
configureExternalLink('github-link', portfolioConfig.github);
configureExternalLink('linkedin-link', portfolioConfig.linkedin);
if (portfolioConfig.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(portfolioConfig.email)) {
  const emailLink = document.getElementById('email-link');
  emailLink.textContent = portfolioConfig.email;
  emailLink.href = `mailto:${portfolioConfig.email}`;
  delete emailLink.dataset.unconfigured;
  document.getElementById('contact-help').textContent = 'Email is the best place to start.';
} else {
  document.getElementById('email-link').addEventListener('click', event => event.preventDefault());
}
document.getElementById('year').textContent = new Date().getFullYear();
