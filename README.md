# Bright Yanchirah — portfolio

A Next.js portfolio for Bright Yanchirah, full-stack software engineer, at https://www.brightyanchirah.dev. Text first, with sequence diagrams and engineering decisions taken from the real projects.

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
- `components/sequence.tsx`: the step-through sequence diagram. Its content is the `flow` field of a project in `lib/portfolio.ts`.
- `app/fonts/`: IBM Plex Sans and Mono, self-hosted (SIL Open Font License).
- `app/`: home (intro, diagram, projects, decisions, experience, skills, contact), `/projects`, `/projects/[slug]`, and `/cv`.
- `public/projects/`: screenshots of the public Slatetrends and M-HUB homepages, captured on 20 October 2026, and FlowStock Pro with a demo shop’s data.
- `cv/cv-content.json`: editable CV content; see `cv/README.md` for generation and provenance.
- `app/opengraph-image.tsx`: social sharing image.
- `app/sitemap.ts` and `app/robots.ts`: crawl metadata.

The portfolio contains selected public work. Kwarleyz's specific systems and company website attribution are intentionally absent. The site and CV describe that role only in general terms: type of system, stack, and level of ownership.

The CV is `public/Bright_Yanchirah_Software_Engineer_CV.pdf`, shown on `/cv` with view and download buttons. To update it, replace that file. Old CV paths, `/resume`, `/about`, `/skills`, and `/contact` redirect (see `next.config.ts`).

No external font or third-party service is required to build the portfolio. Contact uses email links; there is no contact form.

## Hosting

Deploy using the existing Vercel project with `npm run build`. Local source changes do not deploy automatically until pushed or otherwise published through the hosting workflow.
