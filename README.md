# Kavadi Varshith Reddy: portfolio

**Live site: https://varshith271105.github.io** · [Text version](https://varshith271105.github.io/?view=text)

![3D lab](.github/screens/lab.jpg)

| Inside the lab | Text version | Project page |
| --- | --- | --- |
| ![A station in the lab](.github/screens/lab-station.jpg) | ![Spiral of projects](.github/screens/spiral.jpg) | ![Project page](.github/screens/project.jpg) |

<p>
  <img src=".github/screens/phone-lab.jpg" width="240" alt="3D lab on a phone">
  <img src=".github/screens/phone-text.jpg" width="240" alt="Text version on a phone">
</p>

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

Every push to `main` builds and publishes to GitHub Pages (`.github/workflows/deploy.yml`), at
https://varshith271105.github.io. The link preview image address in `index.html` is written in full,
so change it there if the domain changes.

## Where things live

- `src/data/profile.ts`: the facts shown on the site. The page title and descriptions are in `index.html`.
  A new project also needs a station in `src/v5/stations.ts` and an object in `src/v5/props.tsx` to appear in the 3D lab.
- `src/v5/`: the 3D lab.
- `src/reel/`: the text version.
- `src/shared/ContactForm.tsx`: the contact form. It opens Gmail or the visitor's email app; nothing is sent from the page.
- `public/projects/`: screenshots and diagrams.
- `DESIGN.md`: design notes.
