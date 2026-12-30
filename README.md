# Portfolio

The portfolio site of Muhammad Zahidullah, a software engineer building Flutter and Firebase apps.

Built with Next.js, React, TypeScript and Tailwind CSS, with AI assistance. It is exported as plain files and published on GitHub Pages.

## Run it

Needs Node.js 22 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Check it

```bash
npm run build
npm run typecheck
npm test
```

`npm test` checks the built site: links, images, titles, the sitemap and a few claims that must stay accurate.

## Change it

| To change | Edit |
|---|---|
| Introduction, skills, about, contact | `src/content/site.ts` |
| Projects and case studies | `src/content/projects.ts` |
| Colors and fonts | `src/app/globals.css`, `src/app/fonts.ts` |
| Page layout | `src/app/page.tsx`, `src/app/projects/[slug]/page.tsx` |

**Add screenshots:** put WebP files in `public/images/` and list them under the project's `screenshots`.

**Add a CV:** put the PDF in `public/` and set `cv` in `src/content/site.ts`, for example `"/cv.pdf"`.

**Add "What I learned":** fill in `reflection` for a project. The two sections appear by themselves.

## Fonts

Young Serif, Hanken Grotesk, Noto Nastaliq Urdu and Amiri, all under the SIL Open Font License. License texts are in `src/app/fonts/licenses/`.
