# bagel-portfolio
# manasa / bagel.os

A portfolio site where the links live on a 3D bagel. The bagel tilts with the cursor, spins when dragged, and every file icon opens its own blog post or photo.

**Stack:** React (CRA + craco), Tailwind, three.js / react-three-fiber, framer-motion. Fully static: no backend, no database, free to host.

## Edit your content
- **Posts and photos:** `frontend/src/data/content.js` (the file explains the format at the top)
- **Your own images:** drop them in `frontend/public/images/` and refer to them as `"/images/my-photo.jpg"`
- **About page text:** `frontend/src/pages/About.jsx`
- **Folder names, colours, textures:** `frontend/src/lib/topics.js`

## Run it locally
```bash
cd frontend
npm install --legacy-peer-deps
npm start
```

## Deploy free on GitHub Pages
1. Push this repo to GitHub on the `main` branch.
2. On GitHub: **Settings, Pages, Source, GitHub Actions**.
3. Push any change (or run the workflow from the Actions tab). The site appears at `https://<username>.github.io/<repo-name>/`.

## Or deploy on Vercel / Netlify
Import the repo, set the root directory to `frontend`, build command `npm install --legacy-peer-deps && npm run build`, output directory `build`.

Links use `#/` (for example `/#/blog`) so that refreshing a page works on any static host.
