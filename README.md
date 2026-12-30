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
| Contact details, services, skills | `src/content/site.ts` |
| Introduction and page text | `src/app/page.tsx` and the `page.tsx` in each folder of `src/app/` |
| Projects and case studies | `src/content/projects.ts` |
| Colors and fonts | `src/app/globals.css`, `src/app/fonts.ts` |

**Add screenshots:** put WebP files in `public/images/` and list them under the project's `screenshots`.

**Add a CV:** put the PDF in `public/` and set `cv` in `src/content/site.ts`, for example `"/cv.pdf"`.

**Add "What I learned":** fill in `reflection` for a project. The two sections appear by themselves.

The contact form has no server. It opens the visitor's own email app with the message filled in.

## Fonts and icons

Hanken Grotesk, Noto Nastaliq Urdu and Amiri are under the SIL Open Font License; see `src/app/fonts/licenses/`. Icons are from Lucide and Simple Icons; see `licenses/icons.txt`.
