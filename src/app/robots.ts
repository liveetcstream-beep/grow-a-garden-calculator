import { MetadataRoute } from 'next'

// SEO-tool crawlers that burn Vercel ISR Reads / CDN Requests without
// sending real visitors. Googlebot, Bingbot and other search engines
// stay allowed via the wildcard rule below.
const BLOCKED_BOTS = [
  'AhrefsBot',
  'SemrushBot',
  'MJ12bot',
  'DotBot',
  'PetalBot',
  'BLEXBot',
  'DataForSeoBot',
  'Serpstatbot',
  'MegaIndex',
  'SEOkicks',
  'LinkpadBot',
  'Sogou web spider',
  'Exabot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: BLOCKED_BOTS,
        disallow: '/',
      },
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
    ],
    sitemap: 'https://growagardencalcs.com/sitemap.xml',
  }
}
