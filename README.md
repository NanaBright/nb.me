# Bright Yanchirah — portfolio

A Next.js portfolio for Bright Yanchirah, full-stack software engineer. Deliberately plain: one column, text first, no photos.

## Run locally

```sh
npm ci
npm run dev
```

## Validate

```sh
npm run typecheck
npm run build
```

`npm run lint` is also available. The project retains its existing Next.js/Vercel setup.

## Content

- `lib/portfolio.ts`: profile, experience, selected projects, skills, and project write-ups.
- `lib/project-catalogue.json`: the full project list shown on `/projects`.
- `app/`: home (intro, experience, projects, skills, contact), `/projects`, `/projects/[slug]`, and `/cv`.
- `public/projects/`: screenshots of the public Slatetrends and M-HUB homepages, captured on 20 October 2026.
- `cv/cv-content.json`: editable CV content; see `cv/README.md` for generation and provenance.
- `app/opengraph-image.tsx`: social sharing image.
- `app/sitemap.ts` and `app/robots.ts`: crawl metadata.

The portfolio contains selected public work. Kwarleyz's specific systems and company website attribution are intentionally absent. The CV contains only a brief description of software development and IT operations.

The CV is `public/Bright_Yanchirah_Software_Engineer_CV.pdf`, shown on `/cv` with view and download buttons. To update it, replace that file. Old CV paths, `/resume`, `/about`, `/skills`, and `/contact` redirect (see `next.config.ts`).

No external font or third-party service is required to build the portfolio. Contact uses email links; there is no contact form.

## Hosting

Deploy using the existing Vercel project with `npm run build`. Local source changes do not deploy automatically until pushed or otherwise published through the hosting workflow.
