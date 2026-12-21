# Adithya S Nair — Portfolio

A personal portfolio covering AI engineering, research, consulting, and community work. Built with Next.js 16, React 19, TypeScript, and Tailwind CSS.

## Local development

From this directory:

```sh
npm ci
npm run dev
```

Production checks:

```sh
npm run lint
npm run build
npm run start
```

The workspace root also forwards `dev`, `build`, `start`, and `lint` to this app.

## Content

- `src/content/story.ts`: profile, projects, research, experience, skills, community, and FAQ.
- `src/content/blog.ts`: journal metadata.
- `src/app/blog/`: article pages.
- `public/Adithya_S_Nair_Resume.pdf`: downloadable current resume.
- `public/images/adithya-headshot-v4.webp`: selected portrait; master in `../output/adithya-headshot-preview-v4.png`.
- `docs/portfolio-refresh.md`: design decisions, validation, and cleanup notes.

## Deployment

Production site: [adithyasnair.vercel.app](https://adithyasnair.vercel.app/).

The repository is connected to Vercel. Releases on the production branch are built and deployed through that integration. Keep the app root configured as `portfolio`.

## Search and AI discovery

The app generates /robots.txt and /sitemap.xml from src/app/robots.ts and src/app/sitemap.ts. The sitemap contains canonical HTML pages and the public résumé. Keep modification dates aligned with meaningful edits to the respective content.

The HTML profile and article bylines use the identity in src/content/identity.ts. The public /profile.json, /llms.txt and /llms-full.txt routes use src/content/discovery.ts. These alternate representations allow fetching but request no separate search listing. /feed.xml lists essays and links back to their canonical pages.

Run `npm run check:seo -- http://localhost:3000` against a local production build. Run `npm run check:seo` to test the deployed website. The check reads unhydrated HTML, validates canonical and structured data relationships, checks the sitemap, images, PDF and feeds, and compares responses using several crawler user-agent strings. Search Console reports actual Google indexing status.
