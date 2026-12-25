# Ayush Dubey — Portfolio Website

A React + Vite portfolio website inspired by clean systems-engineer dossiers, featuring:

- **Dual Theme System**
  - **Dark Mode:** Obsidian Black & Deep Crimson Red
  - **Light Mode:** Editorial Off-White & Cobalt Blue
- **Interactive Hanging Light Bulb Toggle** — Pull the cord or click the Edison bulb to swing, flicker, and cast a radial illumination wave across the page. (Supports custom bulb images via `bulbOnSrc` / `bulbOffSrc` props in `src/components/LightBulbToggle.jsx`.)
- **Featured Systems (`SYS-01`, `SYS-02`)** with category filters and an interactive architecture breakdown modal.
- **Capabilities, Technical Stack, Engineering Notes, Education, Certifications & Contact Form.**

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Free Deployment on GitHub Pages

This repo includes `.github/workflows/deploy.yml` and relative asset paths (`base: './'` in `vite.config.js`), so it deploys automatically to GitHub Pages with zero extra config:

1. Create a new **public** GitHub repository (for example, `portfolio` or `ayushdubey2005.github.io`).
2. Push this project to the `main` branch:
   ```bash
   git remote add origin https://github.com/ayushdubey2005/<REPO_NAME>.git
   git push -u origin main
   ```
3. In your GitHub repository, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Wait ~1 minute for the workflow to finish. Your public link will be:
   - `https://ayushdubey2005.github.io/<REPO_NAME>/` (or `https://ayushdubey2005.github.io/` if named `ayushdubey2005.github.io`).

## Alternative Free Deployment (Vercel / Netlify)

1. Import this GitHub repository in **Vercel** or **Netlify**.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Click **Deploy** to get an instant public URL.
