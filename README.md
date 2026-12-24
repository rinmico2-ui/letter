# A Little Something For You ♡

A minimalist, interactive digital letter — a wax-sealed envelope that opens
to reveal a heartfelt note on elegant stationery. Frontend-only: React,
Tailwind CSS, Framer Motion, and Lucide icons. No backend, no APIs.

## Run it

```bash
npm install
npm run dev      # local development
npm run build    # production build into dist/
```

To share it, deploy the `dist/` folder anywhere static sites live
(e.g. drag it onto Vercel Drop, or run `npx serve dist`).

## Make it yours

All of the wording lives in one place:

**`src/content/letter.ts`**

Change the heading, greeting, paragraphs, signature, envelope text, or the
final line there — save, and the site updates everywhere. You can add or
remove paragraphs freely.

## How it works

- `src/components/Envelope.tsx` — the 3D envelope, wax seal, and flap/letter
  choreography for opening and folding back.
- `src/components/LetterCard.tsx` — the reading view: textured paper, gold
  stationery border, signature, and the "Fold this letter" button.
- `src/components/Background.tsx` — soft ambient light, paper grain, and
  gently drifting particles.
- `src/App.tsx` — the sealed → opening → reading → closing state flow,
  with repeat-click protection and keyboard/touch-friendly controls.
