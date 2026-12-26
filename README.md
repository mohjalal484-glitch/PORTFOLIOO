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
- **AWS S3 + CloudFront** — Automated via `.github/workflows/deploy-aws.yml` on every push to `main`.

## Auto-Deploy to AWS with GitHub Actions

In your GitHub repository, go to **Settings → Secrets and variables → Actions → New repository secret** and add:

| Secret | Required | Example |
| :--- | :--- | :--- |
| `AWS_ACCESS_KEY_ID` | Yes | IAM user access key (S3 sync + optional CloudFront invalidation) |
| `AWS_SECRET_ACCESS_KEY` | Yes | IAM user secret key |
| `AWS_REGION` | Yes | `ap-south-1` |
| `S3_BUCKET` | Yes | `my-portfolio-bucket-name` |
| `CLOUDFRONT_DISTRIBUTION_ID` | Optional | `E123456789ABCD` |

Once added, every push to `main` (or manual run from the **Actions** tab) updates your S3 bucket and invalidates CloudFront automatically.
