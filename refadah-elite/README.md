# Refadah Elite — رفادة النخبة · Corporate Website

Bilingual (Arabic RTL / English LTR) corporate website for **Refadah Elite** — Partnerships, Programs & International Experiences Management.

```bash
npm run build                                  # generate dist/ (32 pages, no dependencies)
ADMIN_PASSWORD='change-me' npm start           # http://localhost:3000  ·  requests at /admin
npm test                                       # audits + forms + every page on phone & desktop (needs Playwright)
```

| Folder | Contents |
|---|---|
| `src/content/ar.js`, `src/content/en.js` | All page copy (edit here) |
| `src/data/` | Cities, forms, partners, case studies |
| `src/site.config.js` | Domain, contact details, social links, form endpoint |
| `src/lib/` | Page renderer, original SVG artwork, icons |
| `assets/` | CSS, JS, map and brand images |
| `server.js` | Static server, form API, admin page |
| `docs/` | Positioning study, sitemap, identity, image review, admin guide (Arabic) |

Start with **`docs/دليل-إدارة-الموقع.md`** (management guide).
