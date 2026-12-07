/*
  PORTFOLIO SETTINGS
  Fill these in before publishing. Do not paste passwords or private keys.
  Any link left empty stays hidden on the page.
*/
const portfolioConfig = {
  email: '', // Example: 'hello@example.com'
  github: 'https://github.com/ezekielnyarku1-beep',
  linkedin: '', // Example: 'https://www.linkedin.com/in/your-name/'
};

const projects = {
  teams: {
    kind: 'Full-stack web app, project tracking',
    title: 'Overview Teams',
    summary: 'A web app for tracking project work: teams, issues, projects, and progress, with an audit log and archived items that can be restored.',
    focus: 'Role-based access with three levels (super admins, admins, members), team and project management, labels and cycles, and a tested database layer with separate development and test databases.',
    stack: 'React and Vite on the front end; Node.js, Express, and Prisma on the back end; Neon Postgres and Neon Auth.',
    url: 'https://teamflow-dun-ten.vercel.app'
  },
  skillmate: {
    kind: 'Web app, campus marketplace',
    title: 'Skillmate',
    summary: 'A campus-focused services marketplace where students can discover providers, explore services, and coordinate bookings.',
    focus: 'Service discovery, user flows, provider profiles, communication, booking experiences, and responsive interaction design.',
    stack: 'HTML, CSS, JavaScript, Supabase, Vercel.',
    url: 'https://skillmate-six.vercel.app/login.html'
  },
  lucy: {
    kind: 'Online store, fragrance brand',
    title: 'Lucy Perfumes',
    summary: 'A storefront for a perfume brand, balancing visual storytelling with accessible product browsing.',
    focus: 'Brand presentation, responsive product layouts, storefront navigation, and integration planning.',
    stack: 'Web frontend, Firebase integration.',
    url: 'https://lucy-perfumes-ghana.vercel.app/'
  },
  healthwell: {
    kind: 'Prototype, health information',
    title: 'HealthWell',
    summary: 'A safety-first symptom check-in. People pick where they feel unwell on a front and back body map, choose symptoms from a searchable library, and answer follow-up questions one at a time. It deliberately gives no diagnosis or treatment advice.',
    focus: 'A three-step selection flow across nine body regions, a configurable follow-up question engine, and privacy by design: symptom answers stay in page memory and are never saved or sent anywhere.',
    stack: 'HTML, CSS, JavaScript, Firebase Authentication.',
    url: ''
  },
  bigb: {
    kind: 'Online store, personalised gifts',
    title: 'Big B Royale',
    summary: 'A storefront for a Ghanaian gift brand selling personalised gifts, watches, jewellery, and home essentials, with a three-step ordering flow through WhatsApp.',
    focus: 'A photo hero that crossfades and can be paused, swiped, or used by keyboard; a shop with categories and live catalogue prices; account sign-up and password recovery; and reduced-motion support.',
    stack: 'Next.js App Router, TypeScript, Tailwind CSS 4, Supabase.',
    url: 'https://royal-b.vercel.app'
  },
  pathfinder: {
    kind: 'Web app, tracking system',
    title: 'Pathfinder',
    summary: 'A tracking system built during practical project work. Staff sign in to a shared dashboard, and supervisors and administrators get their own sign-in that checks their role first.',
    focus: 'Account creation, sign-in, and password reset; role-based access for technicians, supervisors, and admins; and a data-backed dashboard, plus an optional PostgreSQL API with JWT authentication.',
    stack: 'HTML and JavaScript, Firebase Authentication and Firestore, Node.js, PostgreSQL.',
    url: 'https://pathfinder-app-kohl.vercel.app'
  }
};

/* Case study dialog: borrows the colours of the project that opened it */
const caseDialog = document.getElementById('case-dialog');
const dialogLive = document.getElementById('dialog-live');
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
  const item = projects[button.dataset.project];
  if (!item) return;
  const shop = button.closest('.shop');
  caseDialog.style.setProperty('--bg', shop.style.getPropertyValue('--bg'));
  caseDialog.style.setProperty('--fg', shop.style.getPropertyValue('--fg'));
  document.getElementById('dialog-category').textContent = item.kind;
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

/* Contact links: shown only once configured */
function showLink(id, url) {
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
showLink('github-link', portfolioConfig.github);
showLink('linkedin-link', portfolioConfig.linkedin);
if (portfolioConfig.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(portfolioConfig.email)) {
  const emailLink = document.getElementById('email-link');
  emailLink.textContent = portfolioConfig.email;
  emailLink.href = `mailto:${portfolioConfig.email}`;
  emailLink.hidden = false;
}

document.getElementById('year').textContent = new Date().getFullYear();

/* Show which section you're in */
const navLinks = [...document.querySelectorAll('.site-header nav a')];
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(a => {
        if (a.getAttribute('href') === `#${entry.target.id}`) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['work', 'about', 'contact'].forEach(id => spy.observe(document.getElementById(id)));
}
