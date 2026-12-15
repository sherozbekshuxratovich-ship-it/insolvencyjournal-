# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev        # dev server on http://localhost:3000
npm run build      # production build (also type-checks)
npm run lint       # ESLint; `npx eslint <path>` for one file
npx tsc --noEmit   # type-check only
```

There is no test framework. `tsc` also reads generated route types in `.next/types`; errors there about missing routes mean the types are stale, so run a build or dev server to regenerate them.

## Architecture

Insolvency Journal (insolvencyjournal.uz) is a Next.js App Router site about insolvency law in Uzbekistan. There is no database: content is JSON in git, and the admin panel publishes by committing to GitHub.

### Two root layouts

There is no `src/app/layout.tsx`. `src/app/[locale]/layout.tsx` (public site) and `src/app/admin/layout.tsx` (admin) each render their own `<html>`, so global changes must be made in both. The admin is Uzbek only and sits outside next-intl.

`src/proxy.ts` (Next's replacement for `middleware.ts`) routes everything: it checks the session for `/admin` and `/api/admin`, passes other `/api` routes through, and hands the rest to next-intl. The admin API handlers do no auth checks themselves; they rely on this proxy.

### Publishing flow

1. The Tiptap editor (`src/app/admin/articles/new/NewArticleClient.tsx`, also used for editing) holds new images in memory as `blob:` URLs (`src/lib/upload-client.ts`). Drafts live in localStorage and drop those images.
2. `src/lib/publish-article.ts` uploads each image to `/api/admin/upload`, which creates a GitHub blob, then rewrites the `blob:` URLs to `/articles/<slug>/<file>`.
3. `/api/admin/articles` validates the article and uses `src/lib/github.ts` to write `content/articles/<slug>.json` and the images in a single commit, so only one deploy is triggered.

Consequences:
- Publishing, even from local dev, commits to the real `GITHUB_REPO` branch (default `main`). It does not touch the local working tree; pull to see the result.
- The API rebuilds the article JSON from a fixed list of fields. Any field not listed there, including hand-added `translations`, is lost when the article is edited in the admin. A new article field must be added to `src/lib/articles.ts`, `publish-article.ts`, the API route and `export-article.ts` (ZIP export).

### Content

`src/lib/articles.ts`, `legislation.ts` and `talim.ts` synchronously read every JSON file in `content/articles`, `content/legislation` and `content/talim`. Legislation and talim entries have no admin UI; edit the files by hand (PDFs go in `public/documents`). Statistics are hardcoded in `src/lib/analytics-data.ts`.

The practice test (`/talim/test`) reads all its questions from `content/savollar_banki.json`, the only source. Do not edit question texts; the owner replaces the whole file. Key everything by question `id` and derive counts, topics and levels from the data, never from constants. `src/lib/savollar.ts` validates the file and fails the build on bad data; selection and scoring live in `src/lib/quiz.ts`, which must stay client-safe.

Article categories are stored as the Uzbek strings in `CATEGORIES` (`src/lib/article-types.ts`), and the code compares them literally, including the `‘` and `’` characters. `Yangiliklar` and `Ekspert tahlili` have their own pages (`/yangiliklar`, `/tahlil`) and are left out of the general `/articles` list.

### i18n

Locales are `uz` (default), `en` and `ru`, always present in the URL.

- UI text is in `messages/{uz,en,ru}.json`, one namespace per page or component. Keep the keys identical in all three.
- Use `Link`, `useRouter` and `usePathname` from `@/i18n/navigation` on the public site, not the `next/*` versions.
- Pages and layouts under `[locale]` call `setRequestLocale(locale)` before using translations.
- Article text comes from the optional `translations.ru` / `translations.en` in its JSON. `localizeArticle` falls back to Uzbek field by field; `localizeCategory` translates category labels for display.

### SEO

Every public page sets `alternates: getAlternates(locale, path)` from `src/lib/seo.ts` in `generateMetadata` (canonical and hreflang; next-intl's own `Link` header is turned off). A new page also needs an entry in `src/app/sitemap.ts`; articles are added automatically. Articles without a translation show a notice on `ru`/`en` and point their canonical at the Uzbek page.

### Rendering and styling

- `cacheComponents` is enabled in `next.config.ts`. Runtime data such as `params` on non-prerendered routes must be awaited inside `<Suspense>`; see `src/app/admin/articles/[slug]/page.tsx`.
- Tailwind v4 runs through a Turbopack loader in `next.config.ts`; there is no PostCSS or Tailwind config file. Editor (`.ProseMirror`) and published article (`.article-body`) styles are in `src/app/globals.css`.

### Environment variables

- Admin: `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` (falls back to the password)
- Publishing: `GITHUB_TOKEN`, `GITHUB_REPO` (`owner/name`), `GITHUB_BRANCH` (default `main`)
- Contact form (Gmail SMTP): `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO` (defaults to `SMTP_USER`)

## Conventions

Admin UI text, API error messages, code comments and publish commit messages are in Uzbek (Latin script).
