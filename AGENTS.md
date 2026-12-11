# Working on Buklat

Buklat is an independent student guide for IT and Data Science freshies. Keep the
language practical, approachable, and separate from official academic requirements.

## Where changes belong

- Edit guide pages in `content/`. Before changing content, read
  [CONTRIBUTING.md](CONTRIBUTING.md) for sources, attribution, and editorial rules.
- The shared page context is in `scripts/build.mjs`. Navigation and browser state
  are in `app.js`; the shell and visual design are in `index.html` and `styles.css`.
- `pages.js` and `dist/` are generated. Change their sources and rebuild.
- Use Bun and preserve `bun.lock`. The browser application uses plain JavaScript.

## Design and compatibility

Use an editorial documentation layout: readable type, a persistent desktop sidebar,
an on-page contents list, simple linked lists, and restrained borders. Keep the
introduction focused on the student's next question. Reserve buttons for actions
and anchors for navigation.

Preserve page IDs, existing numbered section links, and the `larpees-*` storage
keys. Assets and links must work at `/` and at a GitHub Pages project path.
Keep keyboard focus, search, dark mode, track choice, saved checklists, and mobile
navigation working. Keep sample content visibly identified.

## Before finishing

Run `bun run check` and `bun run build`. For changes to interactions, layout,
generation, or paths, run `bun run test` and inspect the affected pages at desktop
and mobile widths. Report what passed and what remains unverified.

Publishing, deploying, and pushing require an explicit user request. Make only
the changes needed for the requested work; keep local tools and secrets ignored.
