# Lakshya Khandelwal — Portfolio

Responsive React, TypeScript, Vite and Tailwind portfolio. Run `npm install`, then `npm run dev`; create a production bundle with `npm run build`.

## Personalise the portfolio

- Central content (personal information, education, skills, projects, experience, achievements and links): `src/data/portfolio.ts`.
- Add the real resume as `public/resume.pdf`. The download buttons point to `/resume.pdf`; no resume was included in the supplied files.
- Project repositories and demos not verified in the brief are intentionally left blank. Update the `github` and `live` fields for each project in `src/data/portfolio.ts` when those URLs are available; the interface indicates missing links without making them clickable.
- The contact form validates fields and opens a prefilled `mailto:` message. It does not send or claim delivery from the website. Configure an email service separately if direct form delivery is desired.
