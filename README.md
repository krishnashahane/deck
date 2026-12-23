# DECK

**Local-first slides, built for teams.**

DECK is a secure, collaborative presentation editor that runs in the browser. Design slides on a precise canvas, animate them, present with a full presenter view, edit together in real time, and open and save PowerPoint (`.pptx`) files — all without your work ever being held hostage by a server.

**[Try the live demo →](https://deck-silk-beta.vercel.app)** (local mode: your presentations stay in your browser)

---

## Why DECK

- **Local-first.** Every presentation is a CRDT document saved to IndexedDB on every change, with automatic snapshots that restore your work if browser storage is wiped. Works offline and survives crashes and reloads.
- **Collaborative when you want it.** Add the optional server for accounts, sharing, roles, comments, version history and live multi-user editing over authenticated WebSockets.
- **Interoperable.** `.pptx` / `.potx` import and `.pptx` export, with an explicit import report — nothing is dropped silently.
- **Secure by design.** Hostile-file defences, a strict Content Security Policy, CSRF protection, server-side authorisation, scrypt-hashed passwords, TOTP MFA and an audit log.

## Features

| Area | What you get |
|---|---|
| **Slides** | Create, duplicate, reorder (drag & drop, multi-select), hide, sections, speaker notes, outline view, full-screen slide sorter |
| **Content** | Rich text, 14 shapes, smart connectors, images (crop, mask, alt text), tables, 7 chart types with a data editor, LaTeX equations, video/audio, web and slide links |
| **Arrange** | Group, align, distribute, z-order, lock, rotate, smart guides with spacing labels, snapping, grid, zoom & pan |
| **Editing** | Deck-wide find & replace (⌘F / ⇧⌘H) with one-step undo, format painter, right-click menus |
| **Design** | 8 themes, 9 layout masters, brand kits, gradient and image backgrounds, shadows, 7 ready-made templates, 5 bundled open-licence fonts |
| **Motion** | Entrance, exit, emphasis and motion-path animations with a timeline editor; fade, push, wipe, cover, zoom, split, flip and smart-move transitions |
| **Presenting** | Full-screen show, presenter view (notes, next slide, timers), laser pointer, pen, black/white screen, recording to WebM |
| **Files** | Export to `.pptx`, PDF/print and native `.deck`; import `.pptx`, `.potx` and `.deck` |
| **Teams** *(server)* | Real-time co-editing with presence, comments & replies, versions, owner/editor/commenter/viewer roles, expiring share links |
| **AI assistant** | On-device helpers out of the box; an optional server-side provider for outlines, rewrites, speaker notes and deck reviews — consent-gated, returned as reviewable proposals |

**Not yet supported:** native Keynote (`.key`) read/write (use `.pptx` to move between apps), font embedding in exported `.pptx`, S3 object storage (assets live inside documents), and tuned right-to-left text layout. Element-by-element file-format behaviour is documented in [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md).

## Quick start

**Requirements:** Node.js ≥ 22.19. PostgreSQL ≥ 14 is only needed for the optional server.

```bash
git clone https://github.com/krishnashahane/deck.git
cd deck
npm install
npm run dev:web           # editor on http://localhost:5173
```

That is all you need for local mode — everything works except accounts, sharing and the server-side AI provider.

### With the collaboration server

```bash
createdb deck                                  # any PostgreSQL ≥ 14 you control
export DATABASE_URL=postgres://USER@localhost:5432/deck
npm run dev:server        # API + sync on http://localhost:8787
npm run dev:web           # editor on http://localhost:5173 (proxies /api and /sync)
```

The database schema is created automatically on start-up.

## Deployment

- **Static (local-first) build** — what the live demo runs: `VITE_DECK_STATIC=1 npm run build`, then serve `apps/web/dist`. The included `vercel.json` sets this up, including security headers.
- **Full server** — Node + PostgreSQL, directly or with the included `Dockerfile` and `docker-compose.yml`.

Configuration variables, production checks and Docker instructions are in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). In production the server refuses to start on missing or insecure settings rather than falling back to development defaults.

## Testing

```bash
npm test                  # unit + integration tests (needs a deck_test PostgreSQL database)
npm run test:e2e          # Playwright end-to-end tests in Chromium (run `npx playwright install chromium` once)
npm run typecheck
npm run audit             # npm dependency audit
```

By default tests use `postgres://deck@localhost:5439/deck_test`; set `DECK_TEST_DATABASE_URL` to use another database.

Current results: **69 unit/integration tests** and **13 end-to-end tests** pass.

## Project layout

| Path | Contents |
|---|---|
| `packages/core` | Document model, Yjs binding, themes, layouts, templates, animation sequencing, geometry/snapping, `.pptx` import/export, file-security primitives |
| `apps/web` | React + Vite editor, renderer, slideshow, presenter view, AI assistant UI |
| `apps/server` | Express + PostgreSQL API, authentication, RBAC, sharing, comments, versions, Yjs sync server, AI proxy |
| `e2e` | Playwright end-to-end tests |
| `scripts` | Interoperability helpers |
| `docs` | Architecture, security, compatibility, deployment and interoperability notes |

## Documentation

- [Architecture](docs/ARCHITECTURE.md) — how the editor, document model, sync and file formats fit together
- [Security](docs/SECURITY.md) — threat model and the defences in place
- [Compatibility](docs/COMPATIBILITY.md) — element-by-element `.pptx` behaviour
- [Deployment](docs/DEPLOYMENT.md) — configuration, production and Docker
- [Interoperability notes](docs/REVERSE-ENGINEERING.md) — how `.key` interoperability was approached

## Licences of bundled assets

Fonts: Inter, Space Grotesk, Fraunces, Playfair Display and JetBrains Mono — SIL Open Font License 1.1. Icons are original to DECK.
