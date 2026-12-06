# FORMA Studio

A Polish-language portfolio site for a fictional architecture and interior design studio in Warsaw. It presents six residential and commercial concepts, the studio’s design process, and a project inquiry form. The case studies and photographs are marked as examples. The form validates entries locally in the browser.

## Tech stack

<p>
  <img src="https://api.iconify.design/logos/nextjs-icon.svg" alt="" height="22" align="middle" />&nbsp;<strong>Next.js 16</strong> (App Router, static export)&emsp;
  <img src="https://api.iconify.design/logos/react.svg" alt="" height="22" align="middle" />&nbsp;<strong>React 19</strong>&emsp;
  <img src="https://api.iconify.design/logos/typescript-icon.svg" alt="" height="22" align="middle" />&nbsp;<strong>TypeScript 6</strong>&emsp;
  <img src="https://api.iconify.design/logos/tailwindcss-icon.svg" alt="" height="22" align="middle" />&nbsp;<strong>Tailwind CSS 4</strong>
</p>
<p>
  <img src="https://api.iconify.design/lucide/move.svg?color=%238c927a" alt="" height="22" align="middle" />&nbsp;<strong>Motion 15</strong>&emsp;
  <img src="https://api.iconify.design/simple-icons/reacthookform.svg?color=%23ec5990" alt="" height="22" align="middle" />&nbsp;<strong>React Hook Form</strong>&emsp;
  <img src="https://api.iconify.design/simple-icons/zod.svg?color=%234224b0" alt="" height="22" align="middle" />&nbsp;<strong>Zod</strong>&emsp;
  <img src="https://api.iconify.design/simple-icons/sharp.svg?color=%2399cc00" alt="" height="22" align="middle" />&nbsp;<strong>Sharp</strong>&emsp;
  <img src="https://api.iconify.design/simple-icons/lucide.svg?color=%23f56565" alt="" height="22" align="middle" />&nbsp;<strong>Lucide</strong>
</p>
<p>
  <img src="https://api.iconify.design/logos/playwright.svg" alt="" height="22" align="middle" />&nbsp;<strong>Playwright</strong>&emsp;
  <img src="https://api.iconify.design/lucide/accessibility.svg?color=%236f91c5" alt="" height="22" align="middle" />&nbsp;<strong>axe-core</strong>&emsp;
  <img src="https://api.iconify.design/logos/eslint.svg" alt="" height="22" align="middle" />&nbsp;<strong>ESLint</strong>&emsp;
  <img src="https://api.iconify.design/logos/prettier.svg" alt="" height="22" align="middle" />&nbsp;<strong>Prettier</strong>
</p>

## Preview

[Live site](https://forma-studio-mu-nine.vercel.app/)

![Desktop preview of FORMA Studio](docs/screenshots/desktop-preview.png)

[Full desktop page](docs/screenshots/desktop.jpg) · [Mobile preview](docs/screenshots/mobile-preview.png) · [Full mobile page](docs/screenshots/mobile.jpg)

## Project structure

| Directory         | Responsibility                                                          |
| ----------------- | ----------------------------------------------------------------------- |
| `app/`            | Static routes, shared layout, metadata and global styles                |
| `components/`     | Page sections, project filters, galleries and reusable UI               |
| `data/`, `types/` | Studio information, service descriptions, project data and shared types |
| `hooks/`, `lib/`  | Browser behavior, form schema, asset URLs and metadata helpers          |
| `images/`         | Source photography for the asset pipeline                               |
| `public/`         | Responsive WebP photography, fonts and brand assets                     |
| `scripts/`        | Asset generation and local static preview server                        |
| `tests/`          | TypeScript browser suite and screenshot capture                         |

## Local development

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
npm run typecheck
npm run lint
npm run format:check
npx playwright install chromium
npm run build
npm test
npm run preview
```

Set `PLAYWRIGHT_CHANNEL=chrome` to test with an installed Chrome. Playwright uses the static export by default, so build it before running tests. Set `PLAYWRIGHT_DEV=1` to use the development server. Set `CAPTURE_SCREENSHOTS=1` to capture full pages in `docs/screenshots/` and viewport previews in `output/playwright/`.

To reproduce the repository-path build, use the same environment for the build and preview tests. This example uses PowerShell.

```powershell
$env:NEXT_PUBLIC_BASE_PATH='/forma-studio'
npm.cmd run build
npm.cmd test
```

Run `npm run assets` after updating the source photography or fonts.

## Static hosting

Set `NEXT_PUBLIC_SITE_URL` to the final site origin before running `npm run build`, then publish the contents of `out/` to a static host. The origin and base path determine the absolute Open Graph image URLs.

Local builds default to the root path. Set `NEXT_PUBLIC_BASE_PATH` to the deployment subpath for a site hosted in a repository directory. The site uses `noindex` because it is a portfolio demonstration.

See the [Next.js static export guide](https://nextjs.org/docs/app/guides/static-exports) and the [Next.js base path reference](https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath).

## Accessibility and performance

The static pages use semantic headings, a skip link, visible focus states and descriptive image text. Interactive features include a keyboard-accessible mobile menu, project filters, a photo gallery with arrow-key navigation and focus restoration, and inline form errors. Page transitions, scroll reveals and gallery animations follow the system’s reduced-motion preference.

Sharp generates responsive WebP photos and a JPEG social preview. The site reserves image dimensions, prioritizes the hero and defers the remaining photography. Cormorant Garamond and Instrument Sans are self-hosted as variable WOFF2 fonts with Latin and Latin Extended subsets.

## Verification

- TypeScript, ESLint, Prettier and the production build passed.
- Playwright in Chrome passed four development-server checks and 30 checks against the production preview under `/forma-studio/`, including the two screenshot captures.
- Layout checks covered 320, 375, 390, 768, 1024, 1440, 1920 and 2560 px. Browser checks covered 12 content routes, custom 404 responses, keyboard navigation, reduced motion, page transitions, the gallery, filters, form validation, asset URLs and console errors.
- axe-core reported zero violations in the tested pages and gallery state.

Lighthouse 13.7.0 measured the local production preview in Chrome on December 6, 2026.

| Profile | Performance | Accessibility | Best practices | SEO |
| ------- | ----------: | ------------: | -------------: | --: |
| Mobile  |          99 |           100 |            100 |   — |
| Desktop |         100 |           100 |            100 |   — |

Mobile LCP was 1.8 s and desktop LCP was 0.4 s in those runs. The scores are from the repository-path preview. The audit covered performance, accessibility and best practices.

## License

The original project code is MIT-licensed. Font licenses are included in [public/fonts/](public/fonts/). The supplied photography is used as reference imagery, with credits and outstanding licensing notes kept in the local `ASSETS.md` file. [Project license](LICENSE)
