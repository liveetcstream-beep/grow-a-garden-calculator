import { MetadataRoute } from 'next'

// Allowlist: only Google, Bing and Ahrefs may crawl the site.
// Every other bot is blocked — SEO-tool crawlers were burning Vercel
// ISR Reads / CDN Requests without sending real visitors.
// Google-InspectionTool is Google's own Search Console live-test crawler.
const ALLOWED_BOTS = [
  'Googlebot',
  'Google-InspectionTool',
  'Bingbot',
  'AhrefsBot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: ALLOWED_BOTS,
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
      {
        userAgent: '*',
        disallow: '/',
      },
    ],
    sitemap: 'https://growagardencalcs.com/sitemap.xml',
  }
}
