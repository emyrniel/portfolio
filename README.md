# Dani -- Portfolio

React + TypeScript + Vite + Tailwind + Framer Motion. Six pages: Home, About, Academic, Projects, Qualities, Contact.

## Run
```
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/ (works on GitHub Pages / Netlify)
```

## Edit content
All text, links and lists are in `src/lib/data.ts` (set your real LinkedIn URL there).

## Living portrait
`src/lib/faceEngine.ts` drives the WebGL face from pictures in `public/face/`.
Only `rest.png` (your cut-out photo) exists, so the face stretches, ripples, leans and plays the
fly / hand acts but does not change expression. To add expressions, put 1024x1024 transparent PNGs
aligned with `rest.png` in `public/face/` (e.g. `closed.png`, `half.png`, `left.png`, `kiss.png`)
and add their names to `FACES` at the top of `faceEngine.ts`.
