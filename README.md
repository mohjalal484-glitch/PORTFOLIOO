# Cloud & DevOps Engineer — Static Portfolio

A fast, zero-build static portfolio website designed with a modern bento grid, subtle atmospheric gradients, dark/light themes, and interactive case-study modals.

## Files

- `index.html` — Page structure and accessible semantic markup
- `styles.css` — Bento grid layout, subtle gradients, glass surfaces, dark/light theme tokens, responsive breakpoints
- `data.js` — **The only file you need to edit** to customize your name, bio, metrics, projects, stack, experience, certifications, and links
- `app.js` — Dynamic rendering, category filters, case-study modal, live timezone clock, copy-email toast, theme toggle, and spotlight hover effects

## Customize in 2 Minutes

Open `data.js` and edit `window.PORTFOLIO_DATA`:

1. Update `profile` (`name`, `monogram`, `role`, `location`, `timezone`, `email`, `resumeUrl`, `socials`).
2. Swap your impact numbers in `metrics`.
3. Replace `projects` with your real Cloud / DevOps / SRE case studies.
4. Update `stack`, `experience`, and `certifications`.

Refresh `index.html` in your browser to see your changes immediately.

## Preview Locally

You can open `index.html` directly, or run a tiny local static server with Python:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy Anywhere (Free)

Since there is no build step, upload the folder directly to:

- **GitHub Pages** — Push to a repo, enable Pages on `main` / root folder.
- **Cloudflare Pages** — Connect the repo (build command empty, output directory `/`).
- **Netlify** — Drag and drop this folder into Netlify Drop.
- **AWS S3 + CloudFront** — Sync the four files to a private bucket behind CloudFront with OAC.
