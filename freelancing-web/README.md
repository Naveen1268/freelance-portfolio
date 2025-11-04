# KV Creations — Single-Page Site

A responsive, light-themed, single-page website for poster design, photo/video editing, and simple web projects. Built with vanilla HTML, CSS, and JS.

## Structure
- `index.html` — sections: Home, About, Projects, Account
- `css/style.css` — light theme, responsive layout
- `js/main.js` — smooth scroll, mobile menu, form validation
- `assets/images/` — logo and showcase images
- `assets/videos/` — optional videos

All paths are relative; drop-in replacement of placeholder assets will work without code changes.

## Local Preview
Open `index.html` directly in your browser, or run a simple static server:

```bash
# Python 3
python -m http.server 5500
# then visit http://localhost:5500
```

## Deployment
### GitHub Pages
1. Commit and push this repo.
2. In GitHub → Settings → Pages:
   - Source: `Deploy from a branch`
   - Branch: `main` (or `master`) → `/root`
3. Save. Your site will be available at the GitHub Pages URL.

### Netlify
1. Drag-and-drop the repository folder onto the Netlify dashboard, or
2. Connect your Git provider and select this repo.
3. Build settings:
   - Build command: (leave empty)
   - Publish directory: `./`

### Vercel
1. Import the repo in Vercel.
2. Framework preset: `Other`.
3. Output directory: `./`.

## Replacing Assets
Replace placeholders in `assets/images/` and `assets/videos/` with your real files:
- `logo.png`
- `poster1.jpg`..`poster5.jpg`
- `website1.png`, `website2.png`
- `video1.mp4`..`video3.mp4` (optional)

Use the same filenames to avoid code changes.

## Contact Links
Update links in `index.html` footer:
- `mailto:hello@kvcreations.example`
- `https://wa.me/0000000000`

## Accessibility & SEO
- Semantic elements, alt text, labels, focus rings.
- Meta title and description included; add an Open Graph image if available.


