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
On Vercel the link preview image gets the live domain automatically. On another host, change `/og.png`
in `index.html` to the full address.

## Where things live

- `src/data/profile.ts`: the facts shown on the site. The page title and descriptions are in `index.html`.
  A new project also needs a station in `src/v5/stations.ts` and an object in `src/v5/props.tsx` to appear in the 3D lab.
- `src/v5/`: the 3D lab.
- `src/reel/`: the text version.
- `src/shared/ContactForm.tsx`: the contact form. It opens Gmail or the visitor's email app; nothing is sent from the page.
- `public/projects/`: screenshots and diagrams.
- `DESIGN.md`: design notes.
