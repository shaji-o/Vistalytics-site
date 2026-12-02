# Vistalytics website

Astro static site. Six pages: Home, Services, About, Contact, Privacy, Terms.

## Run locally
    npm install
    npm run dev        # http://localhost:4321

## Settings live in src/site.js
- `email`: shaji@vistalytics.ai
- `calendlyUrl`: Calendly event link, embedded on the Contact page
- `linkedin`: LinkedIn profile URL
- `formEndpoint`: Formspree endpoint (e.g. `https://formspree.io/f/abcdwxyz`). Left blank, the enquiry form opens an email instead.
- `url`: the live domain, used for canonical links, the sitemap and social share tags.

## SEO and analytics
- `src/pages/sitemap.xml.js` builds `/sitemap.xml`. Add any new page to its list.
- `public/robots.txt` points search engines to the sitemap.
- `public/assets/og-image.png` (1200x630) is the image shown when a link is shared on LinkedIn, Slack, etc.
- Vercel Web Analytics is loaded in `src/layouts/Base.astro`. Turn it on in the Vercel project's Analytics tab.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel, "Add New Project", import the repo. Framework preset: Astro. No settings to change.
3. In the project's Domains settings, add vistalytics.ai and follow the DNS instructions at your registrar.

`vercel.json` turns on clean URLs, so pages live at /services, /about and so on.

## Preview build
`PREVIEW=1 npm run build -- --outDir dist-preview` builds a copy with relative links that opens from any folder.
