# scong

Source for [scong.ca](https://scong.ca), built with Next.js (App Router), React 19, TypeScript and Tailwind CSS 4, and deployed as a static export.

## Getting started

Node 26 LTS is recommended (see `.nvmrc`); Node 20.9+ is supported.

```bash
npm ci
npm run dev
```

## Scripts

| Script                            | What it does                                    |
| --------------------------------- | ----------------------------------------------- |
| `npm run dev`                     | Start the dev server                            |
| `npm run build`                   | Static export to `out/`                         |
| `npm start`                       | Serve `out/` locally                            |
| `npm run lint` / `typecheck`      | ESLint / TypeScript                             |
| `npm run format` / `format:check` | Prettier                                        |
| `npm test`                        | Unit tests (Vitest + Testing Library)           |
| `npm run test:e2e`                | Playwright smoke tests against the built `out/` |
| `npm run images`                  | Regenerate WebP variants from `assets/source/`  |

Run `npm run build` before `npm run test:e2e`. If Playwright's browser isn't downloaded, set `PW_CHROMIUM_PATH` to a local Chromium binary.

## TypeScript versions

`npm run typecheck` uses the native TypeScript 7 compiler, installed as `typescript7`. The `typescript` package is kept on 6.x because tools that use TypeScript's JS API, such as `typescript-eslint` (via `eslint-config-next`) and Next itself, don't support 7 yet. Once `typescript-eslint` supports TypeScript 7, drop `typescript7`, upgrade `typescript` and point `typecheck` back at `tsc`.

## Project layout

- `app/` — routes (`/`, `/company`, `/resume`), layout, metadata, robots and sitemap
- `components/` — shared UI
- `lib/` — site constants and the `next/image` loader
- `assets/source/` — original photos (not served)
- `public/images/` — generated responsive WebP variants (served)

## Images

A static host has no image optimizer, so originals live in `assets/source/` and `npm run images` writes 640/1280/1920/2560px WebP files to `public/images/`. `lib/image-loader.ts` picks the right one for `next/image`, so use `<Image src="hero" … />` with the base name. Add a new photo by dropping a JPG in `assets/source/` and running the script.

## Quality gates

CI (`.github/workflows/ci.yml`) runs format check, lint, typecheck, unit tests, build and e2e on every PR. A pre-commit hook runs lint-staged. Dependabot opens weekly dependency PRs.
