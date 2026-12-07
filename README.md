# Ezekiel Nyarku — Developer Portfolio

A responsive, single-page, static portfolio site. Built in HTML, CSS, and JavaScript, so it can be deployed to Vercel, Netlify, Cloudflare Pages, or GitHub Pages without a framework or build step.

## Start

Open `index.html` in a browser, or run a local static server in this directory:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Editing

- Projects, contact links, and text all live in `index.html`.
- Project screenshots are in `assets/shots/` (1440 × 900 JPEGs of each live site). Retake them when a project changes.
- The live site is served by GitHub Pages from the `main` branch: https://ezekielnyarku1-beep.github.io/Portifolo/

## Deployment on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. For a static site, select **Other** if prompted for framework, leave build command blank, and use the repository root as the output directory. (If importing a larger repository, configure root to this folder.)
4. Deploy. Configure a custom domain later if desired.

## Key features

- Mobile-ready design and collapsible navigation
- Project filters and accessible native-dialog project case studies
- Dedicated sections for projects, about, skills, approach, and contact
- Respect for reduced-motion preference
- Semantic headings, skip link, clear focus states, and descriptive controls
- No tracking, analytics, credentials, or backend requirements

## Notes

The site imports Google Fonts but includes system-font fallbacks. Remove the `@import` line in `styles.css` if offline fonts are preferred.

The interface is original and is designed as a starting point that should be polished with verified project evidence and contact information before presenting it to employers or clients.
