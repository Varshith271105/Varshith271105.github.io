# Kavadi Varshith Reddy: portfolio

Two views of the same work, built with Vite, React, TypeScript and Three.js (React Three Fiber).

- **3D lab** (`/`): a night lab on a round platform, one object per project.
- **Text version** (`/?view=text`): a spiral of cards that opens into project pages.

## Run

```bash
npm install
npm run dev        # http://localhost:5173  (add ?skipintro to skip the loader)
npm run typecheck
npm run lint
npm run build      # outputs dist/
npm run preview
```

## Deploy

`dist/` is fully static. On Vercel or Netlify: build command `npm run build`, output directory `dist`.
After the first deploy, make the social image absolute: in `index.html` change `/og.png` to
`https://<your-domain>/og.png` (both `og:image` and `twitter:image`).

## Where things live

- `src/data/profile.ts`: every fact shown on the site.
- `src/v5/`: the 3D lab.
- `src/reel/`: the text version.
- `src/shared/ContactForm.tsx`: the contact form. It opens Gmail or the visitor's email app; nothing is sent from the page.
- `public/projects/`: screenshots and diagrams.
- `DESIGN.md`: design notes.
