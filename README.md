# Ezekiel Nyarku — Developer Portfolio

A responsive, single-page, static portfolio site. Built in HTML, CSS, and JavaScript, so it can be deployed to Vercel, Netlify, Cloudflare Pages, or GitHub Pages without a framework or build step.

## Start

Open `index.html` in a browser, or run a local static server in this directory:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Make it yours — required before publishing

1. Open `script.js` and set `portfolioConfig.email`, `portfolioConfig.github`, and `portfolioConfig.linkedin` to your real public contact details. They are intentionally blank: this site does **not** invent your contact information.
2. Review the spelling of your name and all project descriptions in `index.html` / `script.js`.
3. Replace project mockups with real screenshots when available. Current graphics are illustrative and are labeled as such.
4. Check the two project URLs (Skillmate and Lucy Perfumes). They came from previously supplied project links, but could not be independently verified as accessible at creation time.
5. Supply working URLs for HealthWell, Big B Royale, and Pathfinder if you want "Live project" links for them. Do not link to a private or broken deployment.
6. Add real case-study details: your specific responsibilities, architecture decisions, challenges, and verified results. Do not fabricate performance statistics.
7. If you have an approved public CV, add a PDF to the folder and a link to it in the navigation or hero. Avoid adding private details.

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
