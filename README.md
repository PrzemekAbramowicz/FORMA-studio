# FORMA Studio

FORMA Studio is a Polish-language portfolio for a fictional Warsaw architecture and interior design practice. The editorial layout pairs natural-toned photography with case studies about the practical choices behind six residential and commercial concepts.

## Features

- Home, studio, services, portfolio, project, contact and privacy pages, plus a custom 404.
- Portfolio filters, six statically generated case studies and keyboard-accessible photo galleries with four reference images per project.
- Crossfades between pages, scroll reveals for images and text, and directional gallery transitions, with reduced-motion support.
- A demo contact form with React Hook Form and Zod. Validation runs in the browser, and entered information stays in the current page.
- Local WebP images and self-hosted Cormorant Garamond and Instrument Sans fonts, with page-level Open Graph metadata and a site-wide `noindex` directive.
- Static export with support for repository subpaths.

## Stack and structure

Next.js 16 App Router, React 19, strict TypeScript, Tailwind CSS 4, Motion, React Hook Form, Zod and Lucide. ESLint, Prettier, Playwright, axe-core and Lighthouse support verification.

| Location             | Responsibility                                                 |
| -------------------- | -------------------------------------------------------------- |
| `app/`               | Page routes, metadata, shared layout and design tokens         |
| `components/`        | Layout, page sections, project views and UI elements           |
| `data/`, `types/`    | Project records, photo metadata, service copy and shared types |
| `hooks/`, `lib/`     | Browser behavior, form schema, asset URLs and metadata         |
| `public/`            | Optimized photography, fonts, brand and sharing assets         |
| `scripts/`, `tests/` | Asset pipeline, static preview server and browser verification |

Pages and presentational sections render on the server at build time. Client components provide navigation state, motion, filtering, galleries and form validation. The export can be served entirely from files.

## Local development

Use Node.js 24 and npm.

```bash
npm ci
npm run dev
```

Open [the development server](http://127.0.0.1:3000). Optimized images and fonts are included. Run `npm run assets` after updating the source photography or fonts.

## Static export and deployment

The production build writes to `out/`. Use the same base path when building and serving it locally. This example uses PowerShell.

```powershell
$env:NEXT_PUBLIC_BASE_PATH = "/forma-studio"
$env:NEXT_PUBLIC_SITE_URL = "https://your-account.github.io"
npm.cmd run build
npm.cmd run preview
```

Open the export at [127.0.0.1:4173/forma-studio/](http://127.0.0.1:4173/forma-studio/). Leave `NEXT_PUBLIC_BASE_PATH` unset for a root deployment. `NEXT_PUBLIC_SITE_URL` is the origin used by share metadata.

Publish the contents of `out/` to your static host. Set the base path to match the site URL before building. [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports)

## Verification

```bash
npm run lint
npm run typecheck
npm run format:check
npx playwright install chromium
npm run build
npm test
```

The browser tests run against the production export by default, using the configured base path. Set `PLAYWRIGHT_DEV=1` to test against Next.js dev mode, `PLAYWRIGHT_CHANNEL=chrome` to use an installed Chrome, or `CAPTURE_SCREENSHOTS=1` to refresh the screenshots.

The static export under `/forma-studio/` passed 30 Playwright checks in Chrome. The suite covered 12 content routes, custom 404 responses, local assets, keyboard navigation, the project filters and lightbox, form validation, and automated axe-core checks. Motion tests included forward and back navigation, reduced motion and keyboard focus during gallery transitions. The layout was checked at 320, 375, 390, 768, 1024, 1440, 1920 and 2560 px. TypeScript, ESLint and Prettier also passed.

The local development server passed four checks covering the homepage, mobile navigation, project filters and case-study routing, and the contact form.

Lighthouse 13.7.0 measured the exported homepage locally on December 6, 2026.

| Profile | Performance | Accessibility | Best Practices |   LCP |   CLS |
| ------- | ----------: | ------------: | -------------: | ----: | ----: |
| Mobile  |          99 |           100 |            100 | 1.8 s | 0.019 |
| Desktop |         100 |           100 |            100 | 0.4 s | 0.009 |

## Screenshots

[Desktop, 1440 px](docs/screenshots/desktop.jpg) · [Mobile, 390 px](docs/screenshots/mobile.jpg)

## Licensing

The original code is [MIT licensed](LICENSE). The site and its case studies are fictional. Asset provenance and publication notes are kept locally in `ASSETS.md`. Font licenses are included in [`public/fonts/`](public/fonts/).
