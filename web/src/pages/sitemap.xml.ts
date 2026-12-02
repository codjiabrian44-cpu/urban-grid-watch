import type { APIRoute } from 'astro';
import { ROUTES, getRouteFor } from '../data/site';

const escapeXml = (str: string): string =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://codjiabrian44-cpu.github.io');
  const lastmod = new Date().toISOString().split('T')[0];

  const urlEntries = ROUTES.flatMap((pair) => {
    const frUrl = new URL(getRouteFor(pair.key, 'fr'), origin).toString();
    const enUrl = new URL(getRouteFor(pair.key, 'en'), origin).toString();
    const priority = pair.key === 'home' ? '1.0' : '0.8';

    const alternates = [
      `    <xhtml:link rel="alternate" hreflang="fr" href="${escapeXml(frUrl)}" />`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(enUrl)}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(frUrl)}" />`,
    ].join('\n');

    return [frUrl, enUrl].map((loc) =>
      [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        '    <changefreq>monthly</changefreq>',
        `    <priority>${priority}</priority>`,
        alternates,
        '  </url>',
      ].join('\n'),
    );
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urlEntries,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
