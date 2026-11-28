<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="img/logo-white.png" />
    <source media="(prefers-color-scheme: light)" srcset="img/logo-navy.png" />
    <img src="img/logo-navy.png" alt="LASIK Reality" width="220" />
  </picture>
</p>

<p align="center"><strong>Exposing the reality of refractive surgery and fighting misinformation.</strong></p>

<p align="center">
  <img src="https://img.shields.io/badge/languages-EN%20%7C%20PT--BR-1a3a5c" alt="Languages: English and Portuguese" />
  <img src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/code-MIT-2ea44f" alt="Code license: MIT" />
  <img src="https://img.shields.io/badge/content-CC%20BY--NC%204.0-ef9421" alt="Content license: CC BY-NC 4.0" />
  <img src="https://img.shields.io/badge/status-in%20development-orange" alt="Status: in development" />
</p>

---

## About

**LASIK Reality** is a website about the side of LASIK surgery that rarely comes up in a pre-operative consultation: complications that can last for years, such as halos, starbursts, chronic dry eye, corneal ectasia and persistent pain.

The project was started by a LASIK patient living with post-operative complications. It combines that personal account with information drawn from reliable sources, so that anyone considering the procedure can make a **truly informed decision**.

## Goals

- **Inform.** Explain what LASIK is, what can go wrong and how often, in plain language for non-specialists.
- **Show, not just tell.** Help readers *see* what post-LASIK vision can look like, through interactive simulations and images.
- **Fight misinformation.** Balance marketing claims ("quick, painless, risk-free") with sourced facts.
- **Support patients.** Give people already dealing with complications a place to recognise their symptoms, find treatment options and know they are not alone.
- **Prepare future patients.** Offer practical tools, such as a printable list of questions to ask a surgeon.

> [!IMPORTANT]
> This site shares personal experience and research. **It is not medical advice.** Always consult a qualified eye-care professional.

## Features

- **English and Portuguese** with separate URLs (`/en/…`, `/pt/…`). The language is picked from the reader's saved choice or browser settings.
- **Interactive night-vision simulator.** Drag to compare normal vision with halos, starbursts and double vision, drawn entirely in SVG.
- **Glossary with inline explanations.** Medical terms in the text show a plain-language definition on hover or tap, plus a full glossary page.
- **Reading comfort.** A deliberately dim dark mode for light-sensitive readers and a text-size control for low-vision readers. Both are remembered.
- **Patient stories.** Accounts from other patients, each published only with their written consent.
- **Long-page helpers.** Reading progress bar, an "on this page" index, a back-to-top button and share buttons.
- **FAQ** and a printable **"questions to ask your surgeon"** checklist.
- **Pages:**
  - Learn: Complications, Treatments, Images, Glossary
  - Stories: My Story, Patient Stories
  - Resources: FAQ, Links
  - About and Contact (working contact form)
- **Search-engine ready.** Per-page titles and descriptions, sitemap, robots.txt and language alternates.
- **Responsive and accessible.** Mobile menu, keyboard-friendly components and reduced-motion support.

## Project status

🚧 **In development: structure and design phase.**

The layout, pages and interactive features are being built first. Most text is still **placeholder content** (shown as dashed boxes on the site). Before the site goes live, every piece of information will be written and **verified one by one** against reliable sources.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) **20.9 or later**
- npm (bundled with Node.js)

### Run locally

```bash
git clone https://github.com/joaoslaurino/lasik-reality.git
cd lasik-reality
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You will be redirected to `/en` or `/pt` depending on your browser language.

### Scripts

| Command         | Description                              |
| --------------- | ---------------------------------------- |
| `npm run dev`   | Start the development server             |
| `npm run build` | Create a production build                |
| `npm run start` | Serve the production build               |
| `npm run lint`  | Run ESLint                               |
| `npm run sources` | Fact-checking report: claims still needing a source or verification (`-- --strict` fails if any) |

### Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL of the deployed site (sitemap, robots.txt, share metadata). Not needed locally. |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Access key from [Web3Forms](https://web3forms.com) for the contact form. Without it, the form shows a "not connected" notice. |

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router) and [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- Fonts via `next/font` (Google Fonts)
- No UI or animation libraries: icons, simulator and animations are plain SVG and CSS

## Project structure

```
src/
├── app/
│   ├── [lang]/              # Every page, under /en or /pt
│   │   ├── layout.tsx       # Root layout: <html lang>, navbar, footer
│   │   ├── page.tsx         # Homepage
│   │   ├── about/  complications/  contact/  faq/  glossary/
│   │   ├── images/  links/  my-story/  treatments/
│   │   └── stories/         # Patient stories list + [slug] pages
│   ├── global-not-found.tsx # Site-wide 404 page
│   ├── sitemap.ts  robots.ts
│   ├── globals.css          # Theme colours (light/dark), fonts, animations
│   └── fonts.ts             # Font loading
├── components/              # Navbar, Footer, simulator, FAQ, glossary terms, …
├── contexts/                # Language context
├── data/
│   ├── pages.ts             # Page registry: titles, descriptions, menu structure
│   ├── claims.ts  sources.ts  # Behind-the-scenes fact-checking register
│   ├── stories.ts           # Patient stories (published only with consent)
│   └── complications.ts  faq.ts  glossary.ts
├── lib/                     # Metadata helpers, site URL, preference scripts
├── i18n.ts                  # Supported languages and path helpers
└── proxy.ts                 # Redirects un-prefixed URLs to /en or /pt
scripts/check-sources.mjs    # `npm run sources` report
public/                      # Static files (logos, images)
```

## Working on the site

### Languages

- **Text:** every page keeps its text in a `content = { en: {…}, pt: {…} }` object at the top of the file. Always update both languages.
- **Internal links:** import `Link` from `@/components/LangLink` and write paths without a language (`href="/my-story"`). The `/en` or `/pt` prefix is added automatically.

### Pages and menu

- **Registry:** every page's title, description and menu position live in `src/data/pages.ts`. The navbar, footer, browser-tab titles and sitemap all read from it.
- **Adding a page:** create the folder under `src/app/[lang]/` with a `page.tsx`, plus a `layout.tsx` containing `export const generateMetadata = metadataFor("<key>")`. Then register it in `pages.ts`.

### Fact-checking (behind the scenes)

Sources are not shown on the site, but every factual claim must be traceable:

1. **Record the claim** in `src/data/claims.ts`, with where it appears on the site.
2. **Add its sources** to `src/data/sources.ts` and link them from the claim.
3. **Mark it verified** once checked, with the `verifiedOn` date.
4. **Run `npm run sources`** to see what is still pending. Before launch, `npm run sources -- --strict` must pass.

### Patient stories

- **Where they live:** stories are in `src/data/stories.ts`.
- **Consent:** a story is only published if its `consent` field records the person's written permission (date and how it was given).

### Placeholders

- **Marking pending content:** wrap it in `<Placeholder>` (from `@/components/PageParts`).
- **Finding what is left:** search the codebase for `<Placeholder` and for `[` placeholders in the `data/` files.

### Glossary terms

- **Adding a term:** add it to `src/data/glossary.ts`.
- **Using it in text:** in any content string, write `[[id]]` or `[[id|text to show]]`, for example:

  ```ts
  "reshapes the [[cornea]] with an [[excimer-laser|excimer laser]]"
  ```

- **Rendering:** strings rendered with `<RichText text={…} />` turn these into terms with an inline explanation.

### Colours and dark mode

- **Use the semantic colours** (`bg-page`, `bg-surface`, `text-ink`, `text-muted`, `text-subtle`, `border-line`, `text-brand-ink`, `bg-brand`) instead of fixed greys. Both themes then work automatically.
- **Defining or adjusting colours:** this is done in `src/app/globals.css`.

### Images

- **Location:** put images in `public/` (for example `public/images/`).
- **Licences:** only use images you own, public-domain or Creative Commons images, or images used with written permission. Record the **source, author and licence** of every image so it can be checked before launch.

## Content principles

1. **Accuracy first.** Every claim must come from a reliable, citable source. Sources are tracked internally, even when not displayed.
2. **Plain language.** Write for readers with no medical background, and explain technical terms through the glossary.
3. **Honest, not alarmist.** The aim is informed consent, not fear.
4. **Respect for privacy.** Personal data is removed from exams and images, and other patients' stories are shared only with their permission.

## Roadmap

- [x] Share buttons (WhatsApp, social media)
- [x] Font size control for low-vision readers
- [x] Patient stories pages
- [x] Contact form (needs a Web3Forms key to go live)
- [ ] Medical disclaimer and privacy pages
- [ ] Myths vs. facts section
- [ ] Simulator based on real night-time photographs
- [ ] Real images of complications (with clear licensing)
- [ ] Social sharing preview image
- [ ] Write and verify all content
- [ ] Deploy

## Contributing

Suggestions, corrections and sources are welcome. Please [open an issue](https://github.com/joaoslaurino/lasik-reality/issues). Corrections backed by a reliable source are especially appreciated.

## License

- **Code:** [MIT License](LICENSE). You are free to reuse the source code.
- **Content:** [CC BY-NC 4.0](LICENSE-CONTENT.md). Texts, the personal story and original images may be shared and adapted with credit, for non-commercial purposes only.
- **Name and logo:** the "LASIK Reality" name and logo are not covered by either license. All rights reserved.

Third-party images and materials keep their own licenses, as credited where they appear.
