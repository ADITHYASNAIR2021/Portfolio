# Portfolio refresh, December 2026

## Design and maintenance

The homepage opens on the Kerala backwaters. Keep the skyline, portrait and greeting separate so they can reflow on phones. The avatar comes from the approved v4 headshot, which remains in About. The project illustrations are covers. Only the dated website captures on VidyaPath and Malabar Coast show the actual products. See [illustrations](./illustrations.md) for the prompts and assets.

The [MotionSites portfolio gallery](https://motionsites.ai/templates/portfolio) informed the emphasis on one portrait and oversized type. The site uses its own artwork, Satoshi, Fraunces, Caveat and Noto Sans Malayalam. Next serves the fonts locally. CSS controls the colours, spacing, entrance motion and reduced-motion behaviour in `src/app/globals.css`. Keep the name legible at the smallest width, leave room above the hair and check the position of the houseboat on phones.

Caveat and Noto Sans Malayalam are small subsets in `src/fonts`. Caveat holds only the letters in “Hello, I’m Adithya S Nair” at weights 600 to 700, and Noto Sans Malayalam holds only “നമസ്കാരം” at weight 550. To use either font for other text, rebuild it with `fontTools.varLib.instancer` and `fontTools.subset` from the matching `@fontsource-variable` package.

## Content

- Copy the current résumé to both `../Resume/Adithya_S_Nair_Resume.pdf` and `public/Adithya_S_Nair_Resume.pdf`. The December file describes VidyaPath as a study app with textbook retrieval, citation checks and an offline reading mode.
- Keep CodrantLabs as AI Consultant per Adithya’s preferred wording. The PDF uses Technical Consultant for the June 2026 engagement.
- SPARE remains a homepage section. Its status is accepted at PCCDA 2026. Keep the data fraction, model comparison and evaluation metric together.
- Use `src/content/story.ts` for the profile, projects, research, experience, skills and FAQ. Project records generate the case studies at `/work/[slug]`. The longer biography and community text live in `src/components/PortfolioExperience.tsx`.
- Keep post dates and summaries in `src/content/blog.ts`. Update modification dates when content changes. The sitemap and the optional plain-text overview at `/llms.txt` use the same data.
- Keep visible facts, structured data and links in sync. Follow [Google’s search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). Check indexing in Search Console after a public release.

## Regression checks

Build and lint from the app root. Check the homepage at 320, 390, 700, 701, 820, 900, 901, 1280 and 1440 pixels. Test menu dismissal, focus return, section jumps, keyboard navigation of skill tabs, FAQ expansion and the links back from projects. Check journal headings and article contents links. Test reduced motion and verify that content is visible without animation.

Check all seven public pages against the sitemap, including their canonical addresses, JSON-LD and social images. Verify the résumé bytes against the supplied PDF. The application root for Vercel remains `portfolio`.

## Interactive story

The [Alpine Tower Ride](https://motionsites.ai/design/alpine-tower-ride) and [Arbor](https://motionsites.ai/design/fernhollow) examples informed the scroll journey and layered scenery. The miniatures are original Three.js geometry in `src/components/journey/models.ts`. The chapter copy and fallback images render as HTML. The browser loads Lenis and GSAP ScrollTrigger on demand, keeping touch scrolling native. Framer Motion springs drive the reading indicator and pointer response. The WebGL renderer sleeps when out of view or idle.

Check all three chapter links, reverse scrolling, repeated navbar jumps, history navigation and the static presentation with reduced motion, a short landscape viewport, WebGL disabled or JavaScript disabled. The three transparent WebP stills in `public/images/*-model.webp` are front views rendered from the models.
