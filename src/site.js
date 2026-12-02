// Site-wide settings.
export const SITE = {
  name: 'Vistalytics',
  url: 'https://vistalytics.ai',
  email: 'shaji@vistalytics.ai',
  calendlyUrl: 'https://calendly.com/shaji-vistalytics/30min',
  formEndpoint: 'https://formspree.io/f/mwlogdrb',                       // Formspree endpoint, e.g. 'https://formspree.io/f/abcdwxyz'. Blank = form opens an email instead.
  linkedin: 'https://www.linkedin.com/in/shajiobeidullah/',
  abn: '14 979 529 454',
};

// PREVIEW=1 builds links as "services.html" so the site works from any folder.
// Normal builds use clean URLs ("/services") for Vercel.
export const preview = import.meta.env.PREVIEW === '1' || process.env.PREVIEW === '1';
export function href(page, hash = '') {
  const h = hash ? `#${hash}` : '';
  if (page === 'home') return (preview ? 'index.html' : '/') + h;
  return (preview ? `${page}.html` : `/${page}`) + h;
}
export const asset = (p) => (preview ? `assets/${p}` : `/assets/${p}`);
export const bookHref = () => href('contact', 'book');
