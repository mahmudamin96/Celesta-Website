import { team, cases, articles } from '../data/site.js'; import { tools } from '../data/tools.js'; import { servicePages } from '../data/services.js';
export const GET = ({ site }) => {
  const p = ['/', '/about-us/', '/services/', '/case-studies/', '/insights/', '/insights/resources/', '/insights/market-dashboard/', '/tools/', '/events/', '/book-a-consultation/', '/work-with-celesta/', '/contact-us/', '/community/', '/privacy-policy/', ...team.map((x) => `/about-us/${x.slug}/`), ...Object.keys(servicePages).map((x) => `/services/${x}/`), ...cases.map((x) => `/case-studies/${x.slug}/`), ...articles.map((x) => `/insights/${x.slug}/`), ...tools.map((x) => `/tools/${x.slug}/`)];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${p.map((u) => `<url><loc>${new URL(u, site).href}</loc></url>`).join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
};
