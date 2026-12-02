import type { APIRoute } from 'astro';
import { withBase } from '../utils/format';

export const GET: APIRoute = ({ site }) => {
  const sitemapPath = withBase('/sitemap.xml');
  const sitemapUrl = site ? new URL(sitemapPath, site).toString() : sitemapPath;

  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
